//! TreeRow: one row of a file or folder tree: indent, a chevron for folders, an icon, the label, an unsaved-changes
//! dot, muted meta at the end, and actions that show on hover or focus. `large()` is a roomier sidebar row. Mirrors
//! `web/src/components/tree-row/TreeRow.tsx`.

use iro_style::Node;
use rune::{Current, Effect, El, Icon, IntoPressHandler, Transition, el, row, text};

use super::{IconButton, glyph};
use crate::paint::{Looks, anim, decorate, font, ink, own_focus_ring, transition};
use crate::{Within, headless, icons};

/// A tree row: `TreeRow::new("fantasy.txt").depth(1).icon(&icons::FILE_TEXT).selected(true).on_press(…)`.
pub struct TreeRow {
    label: String,
    depth: usize,
    icon: Option<&'static Icon>,
    open: Option<bool>,
    selected: bool,
    dirty: bool,
    meta: Option<String>,
    actions: Vec<IconButton>,
    large: bool,
    key: Option<String>,
    press: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
}

impl TreeRow {
    pub fn new(label: impl Into<String>) -> TreeRow {
        TreeRow {
            label: label.into(),
            depth: 0,
            icon: None,
            open: None,
            selected: false,
            dirty: false,
            meta: None,
            actions: Vec::new(),
            large: false,
            key: None,
            press: None,
        }
    }

    /// How deep it sits: 0 for the top level.
    pub fn depth(mut self, d: usize) -> TreeRow {
        self.depth = d;
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> TreeRow {
        self.icon = Some(i);
        self
    }

    /// A folder, open or shut; files leave it out.
    pub fn open(mut self, open: bool) -> TreeRow {
        self.open = Some(open);
        self
    }

    pub fn selected(mut self, on: bool) -> TreeRow {
        self.selected = on;
        self
    }

    /// Unsaved changes: a dot after the label.
    pub fn dirty(mut self, on: bool) -> TreeRow {
        self.dirty = on;
        self
    }

    /// Muted text at the end: a count, a size.
    pub fn meta(mut self, m: impl Into<String>) -> TreeRow {
        self.meta = Some(m.into());
        self
    }

    /// Small buttons at the end, shown on hover and focus.
    pub fn actions(mut self, buttons: impl IntoIterator<Item = IconButton>) -> TreeRow {
        self.actions = buttons.into_iter().collect();
        self
    }

    /// The roomier sidebar row.
    pub fn large(mut self) -> TreeRow {
        self.large = true;
        self
    }

    /// The key of the row's button, for tests and focus.
    pub fn key(mut self, k: impl Into<String>) -> TreeRow {
        self.key = Some(k.into());
        self
    }

    /// A press on the row: opens a file, or opens and shuts a folder.
    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> TreeRow {
        self.press = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["div", "iro-tree-row"])
            .attr("data-size", Some(if self.large { "lg" } else { "md" }))
            .flag("data-selected", self.selected)
            .style("--tree-depth", self.depth.to_string());
        let l = Looks::of(within.computed(), node);
        let main_node = Node::new(&["button", "iro-tree-row-main"]);
        let m = l.part(main_node.clone());
        let c = &m.rest;

        let chevron_l = m.part(Node::new(&["span", "iro-tree-row-chevron"]).flag("data-open", self.open == Some(true)));
        let mut chevron = decorate(row(), &chevron_l)
            .items_center()
            .justify_center()
            .a11y_hidden();
        if self.open.is_some() {
            let turn = chevron_l
                .rest
                .get("rotate")
                .and_then(|r| r.strip_suffix("deg")?.trim().parse::<f32>().ok());
            chevron = chevron
                .child(glyph(
                    &chevron_l,
                    &["svg", "iro-icon", "iro-glyph"],
                    &icons::CHEVRON_RIGHT,
                    12.0,
                ))
                .rotate(turn.unwrap_or(0.0).to_radians())
                .rotate_motion(anim(transition(&chevron_l.rest, "rotate")));
        }
        let mut content = decorate(row(), &m).grow(1.0).self_stretch().min_w(0.0).child(chevron);
        if let Some(i) = self.icon {
            let slot = m.part(Node::new(&["span", "iro-tree-row-icon"]));
            let em = slot.rest.font_size();
            content = content.child(
                decorate(row(), &slot)
                    .items_center()
                    .justify_center()
                    .child(glyph(&slot, &["svg", "iro-icon"], i, em))
                    .a11y_hidden(),
            );
        }
        // The label and its dot keep together; the meta goes to the end (`margin-left: auto`).
        let label_l = m.part(Node::new(&["span", "iro-tree-row-label"]));
        let mut name = row()
            .grow(1.0)
            .min_w(0.0)
            .items_center()
            .gaps(0.0, c.length("column-gap", 0.0).unwrap_or(0.0))
            .child(words(&label_l, &self.label).truncate());
        if self.dirty {
            let dot = m.part(Node::new(&["span", "iro-tree-row-dirty"]));
            name = name.child(
                decorate(el(), &dot)
                    .role("img")
                    .label("Unsaved changes")
                    .help("Unsaved changes"),
            );
        }
        content = content.child(name);
        if let Some(meta) = &self.meta {
            let ml = m.part(Node::new(&["span", "iro-tree-row-meta"]));
            content = content.child(decorate(row(), &ml).child(words(&ml, meta)));
        }
        content = own_focus_ring(content, &l.rest, main_node);
        if let Some(k) = self.key {
            content = content.key(k);
        }
        let mut b = headless::Button::new(content);
        if let Some(open) = self.open {
            b = b.expanded(open);
        }
        if let Some(press) = self.press {
            b = press(b);
        }
        let mut main = b.build();
        if self.selected {
            main = main.current(Current::True);
        }

        let mut root = decorate(row(), &l).child(main);
        if !self.actions.is_empty() {
            let a = l.part(Node::new(&["span", "iro-tree-row-actions"]));
            let shown = a.hover.number("opacity").unwrap_or(1.0);
            let mut actions = decorate(row(), &a).items_center();
            for button in self.actions {
                actions = actions.child(button.build(&a.rest));
            }
            if let Some(rest) = a.rest.number("opacity").filter(|o| *o < 1.0) {
                actions = actions.opacity(1.0).group_opacity(rest, shown);
            }
            root = root.child(actions);
        }
        // shortcut: clean's rows inside a folder come into focus but don't grow from no height as it opens; add the
        // height once Rune animates an inserted row's height from zero.
        let focus_in = l.rest.get("animation").is_some_and(|a| a.contains("clean-tree-focus"));
        if focus_in && self.depth > 0 {
            let enter = Effect {
                opacity: 0.0,
                blur: 4.0,
                ..Effect::IDENTITY
            };
            root = root
                .transition(Transition {
                    insertion: enter,
                    ..Transition::opacity()
                })
                .transition_motion(anim(transition(&l.rest, "color")), anim(transition(&l.rest, "color")));
        }
        root
    }
}

/// Text in its part's font and color, following the row's hover.
fn words(l: &Looks, s: &str) -> El {
    let rest = ink(&l.rest, "color");
    let mut t = text(s.to_string()).font(font(&l.rest)).color(rest);
    let hover = ink(&l.hover, "color");
    if hover != rest {
        t = t.group_color(hover);
    }
    t
}
