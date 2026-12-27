//! The list SingleSelect, MultiSelect, NativeSelect and Autocomplete open under their field (`shared/popup.css`):
//! the popup's surface, its option rows (a check slot where the style puts it, an icon, the label, a hint at the
//! end) and the headings of groups; and the focus look the fields share.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, ScrollSpec, col, row, text};

use super::glyph;
use crate::icons;
use crate::paint::{Looks, color, decorate, font, ink};

/// What one row shows and the states it's in.
#[derive(Clone, Copy, Default)]
pub(crate) struct Row<'a> {
    pub label: &'a str,
    pub icon: Option<&'static Icon>,
    pub hint: Option<&'a str>,
    pub selected: bool,
    pub highlighted: bool,
    pub disabled: bool,
    /// MultiSelect's row that clears every pick (`data-clear`).
    pub clear: bool,
    /// Whether it has a check slot (Autocomplete's rows don't).
    pub slot: bool,
}

/// The popup under a field: its look, the values its rows descend from, and the surface element.
pub(crate) struct Surface {
    pub popup: Looks,
    pub rows: Rc<Computed>,
    pub el: El,
}

/// The popup in `within` (the field's values), at least `width` wide (`--anchor-width`). `names` are the popup's
/// classes; when they hold `iro-popup-list` the popup is the list itself (SingleSelect), else the list is inside it.
/// Past the style's height, or the window's edge, it scrolls.
pub(crate) fn surface(within: &Rc<Computed>, names: &[&'static str], width: f32, multiple: bool) -> Surface {
    let positioner = within.child(Node::new(&["div", "iro-positioner"]).style("--anchor-width", format!("{width}px")));
    let popup = Looks::of(&positioner, Node::new(names).flag("data-multiple", multiple));
    let inside = !names.contains(&"iro-popup-list");
    let rows = if inside {
        popup.rest.child(Node::new(&["div", "iro-popup-list"]))
    } else {
        popup.rest.clone()
    };
    let px = |p: &str| rows.length(p, 0.0).unwrap_or(0.0);
    // A list inside the popup is the anchor's width, and the popup's border goes around it.
    let border = |p: &str| popup.rest.length(p, 0.0).unwrap_or(0.0);
    let edges = if inside {
        border("border-left-width") + border("border-right-width")
    } else {
        0.0
    };
    let el = decorate(col(), &popup)
        .min_w(rows.length("min-width", 0.0).unwrap_or(width).max(width) + edges)
        .pt(px("padding-top"))
        .pr(px("padding-right"))
        .pb(px("padding-bottom"))
        .pl(px("padding-left"))
        .max_h(rows.length("--iro-popup-max-height", 0.0).unwrap_or(f32::MAX))
        .min_h(0.0)
        .shrink()
        .scroll(ScrollSpec::default());
    Surface { popup, rows, el }
}

/// The values of a group's rows: under `.iro-popup-group`, which indents them when it has a heading.
pub(crate) fn group(rows: &Rc<Computed>, labelled: bool) -> Rc<Computed> {
    let mut g = Node::new(&["div", "iro-popup-group"]);
    if labelled {
        g = g.has(Node::new(&["div", "iro-popup-label"]));
    }
    rows.child(g)
}

/// The value of `attr` on the box or the nearest ancestor that has it.
fn attr_above(c: &Computed, attr: &str) -> Option<String> {
    let mut at = Some(c);
    while let Some(n) = at {
        if let Some((_, v)) = n.node().attrs.iter().find(|(k, _)| *k == attr) {
            return Some(v.clone());
        }
        at = n.parent().map(|p| &**p);
    }
    None
}

/// The style a computed box is drawn in (`data-iro-style` on its root).
fn style_of(c: &Computed) -> Option<String> {
    attr_above(c, "data-iro-style")
}

/// A group's heading. A later group sits apart from the one before it.
pub(crate) fn group_label(group: &Rc<Computed>, g: &str, later: bool) -> El {
    let l = Looks::of(group, Node::new(&["div", "iro-popup-label"]));
    let mut e = decorate(row(), &l).child(text(g.to_string()).font(font(&l.rest)).color(ink(&l.rest, "color")));
    if later {
        // shortcut: `.iro-popup-group + .iro-popup-group` is a sibling rule the cascade doesn't take; its room is
        // set here from the same tokens (and clean's own values) until it does.
        let gap = group.length("--iro-group-gap", 0.0).unwrap_or(0.0);
        let rule = group.length("--iro-group-rule", 0.0).unwrap_or(0.0);
        let (margin, pad) = if style_of(group).as_deref() == Some("clean") {
            (group.length("--iro-space-1", 0.0).unwrap_or(4.0), 0.0)
        } else {
            (gap * 1.5, gap)
        };
        let mut wrap = col().mt(margin).pt(pad);
        if rule > 0.0 {
            wrap = wrap
                .border_sides([rule, 0.0, 0.0, 0.0], ink(group, "--iro-line"))
                .border_layout();
        }
        e = wrap.child(e);
    }
    e
}

/// One option row in `parent` (the list's values, or a group's).
pub(crate) fn option(parent: &Rc<Computed>, r: &Row<'_>) -> El {
    let node = |highlighted: bool| {
        Node::new(&["div", "iro-option"])
            .flag("data-selected", r.selected)
            .flag("data-highlighted", highlighted)
            .flag("data-disabled", r.disabled)
            .flag("data-clear", r.clear)
            .state(Ps::Disabled, r.disabled)
    };
    let l = Looks::of(parent, node(r.highlighted));
    let lit = parent.child(node(true));
    let mut e = decorate(row(), &l);
    // Base UI's highlight: the row under the pointer or the keys.
    let fill = ink(&lit, "background-color");
    if !r.disabled && fill.a > 0.0 {
        e = e.hover_fill(fill).focus_highlight(fill);
    }
    let mut slot_el = None;
    if r.slot {
        let slot = l.part(Node::new(&["span", "iro-option-slot"]));
        let mut s = decorate(row(), &slot);
        if r.selected {
            let check = slot.part(Node::new(&["span", "iro-option-check"]));
            s = s.child(decorate(row(), &check).child(glyph(
                &check,
                &["svg", "iro-icon", "iro-glyph"],
                &icons::CHECK,
                14.0,
            )));
        }
        slot_el = Some((s, slot.rest.number("order").unwrap_or(0.0) > 0.0));
    }
    // The check comes first unless the style orders it last (`--iro-option-check-order`).
    if let Some((s, false)) = slot_el.take_if(|(_, last)| !*last) {
        e = e.child(s);
    }
    if let Some(i) = r.icon {
        let icon = l.part(Node::new(&["span", "iro-option-icon"]));
        e = e.child(decorate(row(), &icon).child(glyph(&icon, &["svg", "iro-icon"], i, 16.0)));
    }
    let label = l.part(Node::new(&["span", "iro-option-label"]));
    let words = text(r.label.to_string())
        .font(font(&label.rest))
        .color(ink(&label.rest, "color"))
        .truncate();
    e = e.child(decorate(row(), &label).min_w(0.0).child(words));
    if let Some(h) = r.hint {
        let end = l.part(Node::new(&["span", "iro-option-end"]));
        e = e.child(
            decorate(row(), &end).child(text(h.to_string()).font(font(&end.rest)).color(ink(&end.rest, "color"))),
        );
    }
    if let Some((s, _)) = slot_el {
        e = e.child(s);
    }
    // shortcut: MultiSelect's picked fill is a gradient short of the row by `--iro-picked-gap` (kept whole by the
    // sync); it's drawn here as a fill with that gap under it until the cascade takes gradients.
    if attr_above(parent, "data-multiple").is_some() && r.selected && !r.clear {
        let picked = l.rest.color(if r.highlighted {
            "--iro-picked-active"
        } else {
            "--iro-picked"
        });
        let gap = l.rest.length("--iro-picked-gap", 0.0).unwrap_or(0.0);
        let height = l.rest.length("min-height", 0.0).unwrap_or(30.0);
        if let Some(p) = picked.filter(|p| p.a > 0.0) {
            e = e.fill(color(p)).min_h(height - gap);
            return col().pb(gap).child(e);
        }
    }
    e
}

/// A glyph turned over when its CSS says so (an open field's chevron).
pub(crate) fn rotated(glyph: El, part: &Computed) -> El {
    match part.get("transform").as_deref() {
        Some(t) if t.contains("rotate(180deg)") => glyph.rotate(std::f32::consts::PI),
        _ => glyph,
    }
}

/// A field's keyboard focus (`:focus-visible`): its focused edge and the ring its last shadow draws.
pub(crate) fn field_focus(mut el: El, l: &Looks) -> El {
    if let Some(edge) = l.focus.color("border-top-color") {
        el = el.focus_border(color(edge));
    }
    let ring = l
        .focus
        .get("box-shadow")
        .and_then(|v| iro_style::value::shadows(&v, l.focus.current()))
        .and_then(|s| s.into_iter().rev().find(|s| !s.inset && s.spread > 0.0));
    match ring {
        Some(r) => el.focus_ring(r.spread, 0.0, color(r.color)),
        None => el.no_focus_ring(),
    }
}
