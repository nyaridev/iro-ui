//! Select: pick one option from a list you can type into. Opening empties the field (the pick stays as its
//! placeholder) so typing starts a search: it keeps the options whose label has every word typed and marks the first,
//! so Enter picks it. ↑ ↓ move, Esc closes. Options can sit under groups. Mirrors
//! `web/src/components/select/Select.tsx` and the shared popup rows (`shared/popup.css`).
//!
//! Rune's combobox puts its search field in the popup; here the popup opens over the field, its search field exactly
//! where the field's text is, so the field takes the typing as on the web.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, Tx, col, row, text, text_input};
use rune_headless::{
    Combobox, ComboboxFilter, ComboboxOption, ComboboxOptionState, ComboboxState, FloatingPlacement, Placement,
};

use super::{Size, glyph};
use crate::paint::{Looks, color, decorate, font, ink};
use crate::{Within, icons};

/// The list's distance from the field (`Select.tsx`'s `OFFSET`).
const OFFSET: f32 = 4.0;

/// One option: its id, the label it shows, and the group it sits under. SingleSelect and MultiSelect also draw its
/// icon and hint.
#[derive(Clone, Debug)]
pub struct SelectOption {
    pub value: String,
    pub label: String,
    pub group: Option<String>,
    pub disabled: bool,
    /// Drawn before the label, in the list and (SingleSelect) in the field once picked.
    pub icon: Option<&'static Icon>,
    /// A short note at the row's end: a size, a count. Typing doesn't match it.
    pub hint: Option<String>,
}

// Icons are compared by which one they are: Rune's icons have no equality of their own.
impl PartialEq for SelectOption {
    fn eq(&self, o: &SelectOption) -> bool {
        let icons = match (self.icon, o.icon) {
            (Some(a), Some(b)) => std::ptr::eq(a, b),
            (a, b) => a.is_none() && b.is_none(),
        };
        icons
            && (&self.value, &self.label, &self.group, self.disabled, &self.hint)
                == (&o.value, &o.label, &o.group, o.disabled, &o.hint)
    }
}

impl Eq for SelectOption {}

impl SelectOption {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> SelectOption {
        SelectOption {
            value: value.into(),
            label: label.into(),
            group: None,
            disabled: false,
            icon: None,
            hint: None,
        }
    }

    pub fn group(mut self, g: impl Into<String>) -> SelectOption {
        self.group = Some(g.into());
        self
    }

    pub fn disabled(mut self, on: bool) -> SelectOption {
        self.disabled = on;
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> SelectOption {
        self.icon = Some(i);
        self
    }

    pub fn hint(mut self, h: impl Into<String>) -> SelectOption {
        self.hint = Some(h.into());
        self
    }
}

/// Whether `label` has every word of `query` (`options.ts`'s `matchesAllWords`).
pub(crate) fn matches_all_words(label: &str, query: &str) -> bool {
    let label = label.to_lowercase();
    query.to_lowercase().split_whitespace().all(|w| label.contains(w))
}

/// What `build` hands the combobox once the app's state type is known.
struct Parts {
    key: String,
    options: Vec<ComboboxOption>,
    value: Option<String>,
    name: String,
    disabled: bool,
    invalid: bool,
    trigger: El,
    search: El,
    surface: El,
    list: El,
    empty: El,
    gap: f32,
    render: Box<dyn Fn(ComboboxOptionState<'_>) -> El>,
}

type Wire<'a> = Box<dyn FnOnce(Parts, &mut Vec<El>) -> El + 'a>;

/// A searchable dropdown that picks one option. The app keeps its open state and query in a `ComboboxState`.
pub struct Select<'a> {
    key: String,
    options: &'a [SelectOption],
    value: Option<&'a str>,
    state: &'a ComboboxState,
    placeholder: Option<String>,
    label: Option<String>,
    empty: String,
    size: Size,
    invalid: bool,
    disabled: bool,
    width: f32,
    fit: bool,
    wire: Option<Wire<'a>>,
}

impl<'a> Select<'a> {
    pub fn new(key: impl Into<String>, options: &'a [SelectOption], state: &'a ComboboxState) -> Select<'a> {
        Select {
            key: key.into(),
            options,
            value: None,
            state,
            placeholder: None,
            label: None,
            empty: "No matches".into(),
            size: Size::Md,
            invalid: false,
            disabled: false,
            width: 240.0,
            fit: false,
            wire: None,
        }
    }

    /// The picked option's value.
    pub fn value(mut self, v: Option<&'a str>) -> Select<'a> {
        self.value = v;
        self
    }

    /// Where its state lives in the app's state, and what to do with a pick. Without it, it only shows its value.
    pub fn on_choose<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut ComboboxState + 'static,
        choose: impl Fn(&mut S, &str, &mut Tx) + 'static,
    ) -> Select<'a> {
        let snapshot = self.state;
        self.wire = Some(Box::new(move |p: Parts, layer: &mut Vec<El>| {
            let words = ComboboxFilter::predicate(|o: &ComboboxOption, q: &str| matches_all_words(&o.label, q));
            let render = p.render;
            Combobox::new(p.key, snapshot, &p.options, state)
                .label(p.name)
                .current(p.value.as_deref())
                .disabled(p.disabled)
                .invalid(p.invalid)
                .filter_mode(words)
                .floating(FloatingPlacement::new(Placement::BottomStart).gap(p.gap).flip(false))
                .trigger(p.trigger)
                .search_input(p.search)
                .surface(p.surface)
                .list_container(p.list)
                .empty_content(p.empty)
                .render_option(render)
                .on_choose(choose)
                .build(layer)
        }));
        self
    }

    pub fn placeholder(mut self, p: impl Into<String>) -> Select<'a> {
        self.placeholder = Some(p.into());
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> Select<'a> {
        self.label = Some(l.into());
        self
    }

    /// Shown when typing matches nothing.
    pub fn empty_text(mut self, t: impl Into<String>) -> Select<'a> {
        self.empty = t.into();
        self
    }

    pub fn size(mut self, s: Size) -> Select<'a> {
        self.size = s;
        self
    }

    pub fn invalid(mut self, on: bool) -> Select<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> Select<'a> {
        self.disabled = on;
        self
    }

    /// Its width in points (default 240), which its list opens at least as wide as. Rune doesn't size an overlay to
    /// its anchor yet, so the list takes it from here (the web reads the field's own width).
    pub fn width(mut self, w: f32) -> Select<'a> {
        self.width = w;
        self.fit = false;
        self
    }

    /// As wide as its value, as a field with `width: auto` is; its list opens at least as wide as its longest
    /// option.
    pub fn fit(mut self) -> Select<'a> {
        self.fit = true;
        self
    }

    /// The field in place, and its list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.state.is_open() && !self.disabled && self.wire.is_some();
        let picked = self.options.iter().find(|o| Some(o.value.as_str()) == self.value);
        let input = Node::new(&["input", "iro-select-input"])
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        let field = Node::new(&["div", "iro-select"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-popup-open", open)
            .flag("data-disabled", self.disabled)
            .has(input.clone())
            .style(
                "width",
                if self.fit {
                    "auto".into()
                } else {
                    format!("{}px", self.width)
                },
            );
        let l = Looks::of(within.computed(), field.clone());
        // `:focus-within`: the focused edge (on the field, which takes focus), its fill and the ring around it,
        // from a pointer or a key, as the web's text input inside the field is always focus-visible.
        let focused = within.computed().child(field.state(Ps::FocusWithin, true));
        let shown = l.part(input);
        let placeholder_ink = ink(&shown.rest.child(shown.rest.node().pseudo("placeholder")), "color");
        // shortcut: a fitted field's list and search field take a width from its longest option at an average
        // letter's width, since a Rune view can't measure text; measure it when Rune can.
        let width = if self.fit {
            let longest = self.options.iter().map(|o| o.label.chars().count()).max().unwrap_or(0);
            let lead = if self.options.iter().any(|o| o.icon.is_some()) {
                2.0
            } else {
                0.0
            };
            (longest as f32 + lead) * font(&shown.rest).size * 0.6 + 48.0
        } else {
            self.width
        };
        // The picked option's icon leads the field, as on the web. While open the search glass lies over it, or
        // before the text, unless the look hides the glass (the Lab's pickers do) or keeps the icon showing.
        let lead_part = l.part(Node::new(&["span", "iro-select-lead"]));
        let search_icon = l.part(Node::new(&["span", "iro-select-search"]));
        let glass_shown = open && !search_icon.rest.is("display", "none");
        let glass = || {
            decorate(row(), &search_icon).child(glyph(
                &search_icon,
                &["svg", "iro-icon", "iro-glyph"],
                &icons::SEARCH,
                14.0,
            ))
        };
        let lead = picked.and_then(|o| o.icon).map(|i| {
            // 14 wide, or as wide as its look says (a Lab picker's 12-point swatch), the icon centered in it.
            let w = lead_part.rest.length("width", 14.0).unwrap_or(14.0);
            let hang = (w - 14.0) / 2.0;
            let slot = decorate(row(), &lead_part).w(w).h(14.0);
            if !lead_part.rest.is("visibility", "hidden") {
                slot.child(glyph(&lead_part, &["svg", "iro-icon"], i, 14.0).ml(hang).mr(hang))
            } else if glass_shown {
                slot.child(glass().ml(hang).mr(hang))
            } else {
                slot
            }
        });

        // The field: the pick, or while open the search field over it.
        // Growing to what it's given, as a field with `min-width: 100%` does (a Lab picker's), and as wide as its
        // value where nothing gives it more.
        let mut trigger = decorate(row(), &l).no_focus_ring().grow(1.0);
        if let Some(under) = focused_fill(&l.rest, &focused) {
            trigger = trigger.child(under);
        }
        let has_lead = lead.is_some();
        if let Some(lead) = lead {
            trigger = trigger.child(lead);
        }
        let (words, color) = match picked {
            Some(o) => (o.label.clone(), ink(&shown.rest, "color")),
            None => (self.placeholder.clone().unwrap_or_default(), placeholder_ink),
        };
        if open && glass_shown && !has_lead {
            trigger = trigger.child(glass());
        }
        // While open the search field draws the pick over its place; the pick stays, unseen, so a fitted field keeps
        // its width.
        let words = text(words).font(font(&shown.rest)).truncate().grow(1.0).min_w(0.0);
        trigger = trigger.child(if open {
            words.color(rune::Color::TRANSPARENT).a11y_hidden()
        } else {
            words.color(color)
        });
        let chevron = l.part(Node::new(&["button", "iro-select-icon"]));
        let svg = chevron.rest.child(Node::new(&["svg", "iro-icon", "iro-glyph"]));
        trigger = trigger.child(decorate(row(), &chevron).child(super::popup_rows::rotated(
            glyph(&chevron, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 15.0),
            &svg,
        )));
        let name = self.label.clone().or(self.placeholder.clone()).unwrap_or_default();
        let Some(wire) = self.wire else {
            return trigger
                .role("combobox")
                .label(name)
                .disabled(self.disabled)
                .focusable(!self.disabled);
        };

        // The search field, over the field's text: its left after the padding, the picked icon and the room the
        // input keeps for the glass, its right before the chevron.
        let px = |c: &Computed, p: &str| c.length(p, 0.0).unwrap_or(0.0);
        let height = l.rest.length("height", 0.0).unwrap_or(32.0);
        let border = px(&l.rest, "border-left-width");
        let gap = px(&l.rest, "column-gap");
        let glass = search_icon.rest.length("width", 0.0).unwrap_or(14.0);
        let lead_room = if has_lead {
            14.0 + px(&lead_part.rest, "margin-right") + gap
        } else if glass_shown {
            // The input makes room for the glass by its padding on the web (`1.1em` and a gap).
            px(&shown.rest, "padding-left").max(glass + gap)
        } else {
            0.0
        };
        let left = border + px(&l.rest, "padding-left") + lead_room;
        let right = border + px(&l.rest, "padding-right") + chevron.rest.length("width", 0.0).unwrap_or(24.0) + gap;
        let hint = picked
            .map(|o| o.label.clone())
            .or(self.placeholder.clone())
            .unwrap_or_default();
        // One line, centered in the field as the field centers its own text.
        let style = font(&shown.rest);
        let line = if style.line_height > 0.0 {
            style.line_height
        } else {
            style.size * 1.25
        };
        let search = text_input(self.state.search(), style)
            .single_line()
            .key("search")
            .w((width - left - right).max(0.0))
            .h(line)
            .mt((height - line) / 2.0)
            .mb((height - line) / 2.0)
            .ml(left)
            .color(ink(&shown.rest, "color"))
            .selection_color(ink(&shown.rest, "--iro-selection"))
            .caret_color(ink(&shown.rest, "color"))
            .placeholder(hint, placeholder_ink)
            .no_focus_ring();

        // The list, under the field: the popup's surface with the list's padding inside it.
        let mut positioner = Node::new(&["div", "iro-positioner"]);
        positioner = positioner.style("--anchor-width", format!("{}px", width));
        let positioner = l.rest.child(positioner);
        let popup = Looks::of(&positioner, Node::new(&["div", "iro-popup"]));
        let rows = popup.rest.child(Node::new(&["div", "iro-popup-list"]));
        let list = decorate(col(), &popup)
            .mt(OFFSET)
            .min_w(rows.length("min-width", 0.0).unwrap_or(width))
            .pt(px(&rows, "padding-top"))
            .pr(px(&rows, "padding-right"))
            .pb(px(&rows, "padding-bottom"))
            .pl(px(&rows, "padding-left"));
        let empty_node = Looks::of(&popup.rest, Node::new(&["div", "iro-popup-empty"]));
        let empty = decorate(row(), &empty_node).child(
            text(self.empty.clone())
                .font(font(&empty_node.rest))
                .color(ink(&empty_node.rest, "color")),
        );

        // Which options show, for the group labels: a label before the first shown option of each group.
        let groups: Vec<Option<String>> = self.options.iter().map(|o| o.group.clone()).collect();
        let query = self.state.search().text.clone();
        let shown_groups: Vec<Option<String>> = self
            .options
            .iter()
            .filter(|o| query.trim().is_empty() || matches_all_words(&o.label, &query))
            .map(|o| o.group.clone())
            .collect();
        let rows_rc = rows.clone();
        let extras: Vec<(Option<&'static Icon>, Option<String>)> =
            self.options.iter().map(|o| (o.icon, o.hint.clone())).collect();
        let render = Box::new(move |o: ComboboxOptionState<'_>| {
            let group = groups.get(o.option_index).cloned().flatten();
            let first = o.index == 0 || shown_groups.get(o.index - 1).cloned().flatten() != group;
            let (icon, hint) = extras.get(o.option_index).cloned().unwrap_or_default();
            option(&rows_rc, &o, icon, hint.as_deref(), group.filter(|_| first).as_deref())
        });
        let parts = Parts {
            key: self.key,
            options: self
                .options
                .iter()
                .map(|o| ComboboxOption::new(o.value.clone(), o.label.clone()).disabled(o.disabled))
                .collect(),
            value: self.value.map(str::to_string),
            name,
            disabled: self.disabled,
            invalid: self.invalid,
            trigger: super::field_ring::focused_edge(&l.rest, &focused, trigger),
            search,
            surface: col().w(width),
            list,
            empty,
            gap: -height,
            render,
        };
        super::field_ring::ring_around(&l.rest, &focused, wire(parts, layer))
    }
}

/// An option row: a check slot for the picked one, then the label, lit while highlighted; under a group's label when
/// it's the group's first.
fn option(
    list: &Rc<Computed>,
    o: &ComboboxOptionState<'_>,
    icon: Option<&'static Icon>,
    hint: Option<&str>,
    group: Option<&str>,
) -> El {
    // Base UI's highlight: the row the keyboard or the pointer is on, the picked one when the list opens.
    let row_el = super::popup_rows::option(
        list,
        &super::popup_rows::Row {
            label: &o.option.label,
            icon,
            hint,
            selected: o.selected,
            highlighted: o.active,
            disabled: o.option.disabled,
            clear: false,
            slot: true,
        },
    );
    match group {
        Some(g) => col().child(group_label(list, g)).child(row_el),
        None => row_el,
    }
}

/// The field's fill while focused, where it differs from its fill at rest (a Lab picker's turns from none to the
/// field's): a ring as deep as half the field, inside its edge, on a layer under the field's content. Rune changes
/// no fill on pointer focus, but draws a visual child's ring for any focus with `focus_ring_always`.
fn focused_fill(rest: &Computed, focused: &Computed) -> Option<El> {
    let fill = focused.color("background-color")?;
    if fill.a <= 0.0 || rest.color("background-color") == Some(fill) {
        return None;
    }
    let edge = rest.length("border-top-width", 0.0).unwrap_or(0.0);
    let depth = rest.length("height", 0.0).unwrap_or(32.0) / 2.0;
    let corner = (rest.length("border-top-left-radius", 0.0).unwrap_or(0.0) - edge).max(0.0);
    Some(
        rune::el()
            .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .inert()
            .focus_ring(depth, -depth, color(fill))
            .focus_ring_radius(corner)
            .focus_ring_always(),
    )
}

fn group_label(list: &Rc<Computed>, g: &str) -> El {
    let group = list.child(Node::new(&["div", "iro-popup-group"]));
    let l = Looks::of(&group, Node::new(&["div", "iro-popup-label"]));
    decorate(row(), &l).child(text(g.to_string()).font(font(&l.rest)).color(ink(&l.rest, "color")))
}
