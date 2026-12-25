//! Menu: a list of actions that opens from a trigger, with icons, shortcuts, headings and separators; ↑ ↓ move,
//! Enter acts, Esc closes. Mirrors `web/src/components/menu/` (Base UI's menu) and the shared popup rows.
//! shortcut: headings and separators are disabled rows of Rune's menu, which the keys skip; shortcuts show as text
//! until Kbd comes over.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, Tx, col, row, text};
use rune_headless::{FloatingPlacement, ListboxItemState, MenuItem, Placement};

use super::{Wire, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// The menu's distance from its trigger (`Menu.tsx`'s `OFFSET`).
const OFFSET: f32 = 4.0;

/// One action in a menu.
#[derive(Clone, Debug, Default)]
pub struct MenuAction {
    /// The text, and the action's id when it's chosen. Unique within one menu.
    pub label: String,
    pub icon: Option<&'static Icon>,
    /// Shown on the right, as a reminder (`Ctrl D`); it doesn't bind the key.
    pub shortcut: Option<String>,
    /// Destructive: shown in the danger color.
    pub danger: bool,
    pub disabled: bool,
    /// One choice of several (a mode): a check at the end marks the current one.
    pub checked: Option<bool>,
}

impl MenuAction {
    pub fn new(label: impl Into<String>) -> MenuAction {
        MenuAction {
            label: label.into(),
            ..MenuAction::default()
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> MenuAction {
        self.icon = Some(i);
        self
    }

    pub fn shortcut(mut self, s: impl Into<String>) -> MenuAction {
        self.shortcut = Some(s.into());
        self
    }

    pub fn danger(mut self, on: bool) -> MenuAction {
        self.danger = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> MenuAction {
        self.disabled = on;
        self
    }

    pub fn checked(mut self, on: bool) -> MenuAction {
        self.checked = Some(on);
        self
    }
}

/// An action, a small heading over the actions after it, or a line between groups.
#[derive(Clone, Debug)]
pub enum MenuEntry {
    Action(MenuAction),
    Heading(String),
    Separator,
}

/// A menu that opens from `trigger`. The app keeps whether it's open.
pub struct Menu<'a> {
    key: String,
    entries: &'a [MenuEntry],
    open: bool,
    trigger: El,
    width: Option<f32>,
    wire: Option<Wire<'a, headless::Menu, El>>,
}

impl<'a> Menu<'a> {
    pub fn new(key: impl Into<String>, entries: &'a [MenuEntry], open: bool, trigger: El) -> Menu<'a> {
        Menu {
            key: key.into(),
            entries,
            open,
            trigger,
            width: None,
            wire: None,
        }
    }

    /// Its width in points; left out, as wide as its longest row.
    pub fn width(mut self, w: f32) -> Menu<'a> {
        self.width = Some(w);
        self
    }

    /// `toggle` opens and closes it (the trigger's press, Esc, a press outside, a choice); `choose` gets the chosen
    /// action's label.
    pub fn on_choose<S: 'static>(
        mut self,
        toggle: impl Fn(&mut S, bool) + Clone + 'static,
        choose: impl Fn(&mut S, &str) + 'static,
    ) -> Menu<'a> {
        let open = self.open;
        self.wire = Some(Box::new(move |m, trigger| {
            let (t1, t2) = (toggle.clone(), toggle.clone());
            let m = m
                .on_close(move |s: &mut S| t1(s, false))
                .on_choose(move |s: &mut S, _, id: &str| {
                    t2(s, false);
                    choose(s, id);
                });
            (m, trigger.chain_on_press(move |s: &mut S, _: &mut Tx| toggle(s, !open)))
        }));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let positioner = within
            .computed()
            .child(Node::new(&["div", "iro-positioner", "iro-positioner-gap"]));
        let mut popup = Node::new(&["div", "iro-popup", "iro-popup-list", "iro-menu"]);
        if let Some(w) = self.width {
            popup = popup
                .style("width", format!("{w}px"))
                .style("max-width", format!("{w}px"));
        }
        let l = Looks::of(&positioner, popup);
        let surface = decorate(col(), &l);
        // Icons show only when every action has one, so labels line up.
        let with_icons = self
            .entries
            .iter()
            .all(|e| !matches!(e, MenuEntry::Action(a) if a.icon.is_none()));
        let items = self.entries.iter().enumerate().map(|(i, e)| match e {
            MenuEntry::Action(a) => {
                let item = MenuItem::new(a.label.clone(), a.label.clone()).disabled(a.disabled);
                match a.checked {
                    Some(c) => item.radio(c),
                    None => item,
                }
            }
            MenuEntry::Heading(h) => MenuItem::new(format!("heading-{i}"), h.clone()).disabled(true),
            MenuEntry::Separator => MenuItem::new(format!("separator-{i}"), "").disabled(true),
        });
        let entries: Rc<[MenuEntry]> = Rc::from(self.entries);
        let rows = l.rest.clone();
        let mut m = headless::Menu::new(self.key)
            .open(self.open)
            .floating(FloatingPlacement::new(Placement::BottomStart).gap(OFFSET))
            .container(surface)
            .items(items)
            .render_item(move |st| row_of(&rows, &entries, &st, with_icons));
        let mut trigger = self.trigger;
        if let Some(wire) = self.wire {
            (m, trigger) = wire(m, trigger);
        }
        m.trigger(trigger).build_anchored(layer)
    }
}

/// One row: an action, a heading or a separator.
fn row_of(list: &Rc<Computed>, entries: &[MenuEntry], st: &ListboxItemState<'_>, with_icons: bool) -> El {
    match &entries[st.index] {
        MenuEntry::Separator => decorate(col(), &Looks::of(list, Node::new(&["div", "iro-popup-separator"]))),
        MenuEntry::Heading(h) => {
            let l = Looks::of(list, Node::new(&["div", "iro-popup-label"]));
            decorate(row(), &l).child(text(h.clone()).font(font(&l.rest)).color(ink(&l.rest, "color")))
        }
        MenuEntry::Action(a) => {
            let node = |lit: bool| {
                Node::new(&["div", "iro-option"])
                    .flag("data-highlighted", lit)
                    .flag("data-danger", a.danger)
                    .flag("data-disabled", a.disabled)
                    .state(Ps::Disabled, a.disabled)
            };
            let l = Looks::of(list, node(st.active));
            let lit = list.child(node(true));
            let mut e = decorate(row(), &l);
            let fill = ink(&lit, "background-color");
            if !a.disabled && fill.a > 0.0 {
                e = e.focus_highlight(fill);
            }
            if with_icons && let Some(i) = a.icon {
                let lead = l.part(Node::new(&["span", "iro-option-slot", "iro-option-lead"]));
                e = e.child(decorate(row(), &lead).child(glyph(&lead, &["svg", "iro-icon"], i, 16.0)));
            }
            let label = l.part(Node::new(&["span", "iro-option-label"]));
            e = e.child(
                decorate(row(), &label).child(
                    text(a.label.clone())
                        .font(font(&label.rest))
                        .color(ink(&label.rest, "color")),
                ),
            );
            if let Some(s) = &a.shortcut {
                let end = l.part(Node::new(&["span", "iro-option-end"]));
                e = e.child(
                    decorate(row(), &end).child(text(s.clone()).font(font(&end.rest)).color(ink(&end.rest, "color"))),
                );
            }
            if a.checked == Some(true) {
                let check = l.part(Node::new(&["span", "iro-option-check"]));
                e = e.child(decorate(row(), &check).child(glyph(
                    &check,
                    &["svg", "iro-icon", "iro-glyph"],
                    &icons::CHECK,
                    14.0,
                )));
            }
            e
        }
    }
}
