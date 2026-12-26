//! Menu: a list of actions that opens from a trigger, with icons, shortcuts, headings and separators; ↑ ↓ move,
//! Enter acts, Esc closes. Mirrors `web/src/components/menu/` (Base UI's menu) and the shared popup rows.
//! shortcut: headings and separators are disabled rows of Rune's menu, which the keys skip.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, Key, KeyHandler, Tx, col, el, row, text};
use rune_headless::{FloatingPlacement, ListboxItemState, MenuItem, Placement, content_key};

use super::{Kbd, Wire, glyph};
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
        let (open, popup) = (self.open, content_key(&self.key));
        self.wire = Some(Box::new(move |m, trigger| {
            let (t1, t2) = (toggle.clone(), toggle.clone());
            let m = m
                .on_close(move |s: &mut S| t1(s, false))
                .on_choose(move |s: &mut S, _, id: &str| {
                    t2(s, false);
                    choose(s, id);
                });
            let press = move |s: &mut S, tx: &mut Tx| {
                toggle(s, !open);
                if !open {
                    opened(tx, &popup);
                }
            };
            (m, trigger.chain_on_press(press))
        }));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let positioner = within
            .computed()
            .child(Node::new(&["div", "iro-positioner", "iro-positioner-gap"]));
        let mut m = popup(&positioner, self.key, self.entries, self.width)
            .open(self.open)
            .floating(FloatingPlacement::new(Placement::BottomStart).gap(OFFSET));
        let mut trigger = self.trigger;
        if let Some(wire) = self.wire {
            (m, trigger) = wire(m, trigger);
        }
        m.trigger(trigger).build_anchored(layer)
    }
}

/// Call it as the menu whose list is keyed `popup` opens. Rune starts a menu on its first row, which is right from the
/// keyboard. From the mouse no row is picked yet: the list itself takes the keys, so ↓ goes to the first row and Enter
/// does nothing before that.
pub(crate) fn opened(tx: &mut Tx, popup: &str) {
    if !tx.by_keys() {
        tx.focus(popup, false);
    }
}

/// The popup's surface and its rows, as a headless menu not yet opened or placed: shared by Menu, ContextMenu and
/// Menubar, as `MenuEntries` is on the web.
pub(crate) fn popup(
    positioner: &Rc<Computed>,
    key: String,
    entries: &[MenuEntry],
    width: Option<f32>,
) -> headless::Menu {
    list_popup(
        positioner,
        &["div", "iro-popup", "iro-popup-list", "iro-menu"],
        key,
        entries,
        width,
    )
}

/// `popup` with its own classes: Menubar's menus aren't `.iro-menu`, so they keep the list's narrower minimum.
pub(crate) fn list_popup(
    positioner: &Rc<Computed>,
    classes: &[&'static str],
    key: String,
    entries: &[MenuEntry],
    width: Option<f32>,
) -> headless::Menu {
    let mut popup = Node::new(classes);
    if let Some(w) = width {
        popup = popup
            .style("width", format!("{w}px"))
            .style("max-width", format!("{w}px"));
    }
    let l = Looks::of(positioner, popup);
    // While the list itself has focus (`opened`) no row is picked, where Rune's Enter would take the first.
    let own = [format!("{key}-menu"), content_key(&key)];
    let surface = decorate(col(), &l)
        .focusable(true)
        .no_focus_ring()
        .on_key_preview_handler(KeyHandler::any(move |k, tx| {
            let act = k.key == Key::Enter || matches!(&k.key, Key::Text(t) if t == " ");
            act && tx.focused().is_some_and(|f| own.iter().any(|o| o == f))
        }));
    // Icons show only when every action has one, so labels line up.
    let with_icons = entries
        .iter()
        .all(|e| !matches!(e, MenuEntry::Action(a) if a.icon.is_none()));
    let items = entries.iter().enumerate().map(|(i, e)| match e {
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
    let entries: Rc<[MenuEntry]> = Rc::from(entries);
    let rows = l.rest.clone();
    headless::Menu::new(key)
        .container(surface)
        .items(items)
        .render_item(move |st| row_of(&rows, &entries, &st, with_icons))
}

/// A key cap (`Kbd`) in its parent's look.
pub(crate) fn kbd(parent: &Looks, keys: &str) -> El {
    Kbd::new(keys).build(&parent.rest)
}

/// A shortcut at a row's end: the style shows it as plain text or as a key cap (`--iro-shortcut-text`,
/// `--iro-shortcut-key`).
pub(crate) fn shortcut(end: &Looks, keys: &str) -> El {
    let plain = end.part(Node::new(&["span", "iro-shortcut-text"]));
    let mut e = decorate(row(), end);
    if !plain.rest.is("display", "none") {
        e = e.child(
            text(keys.to_string())
                .font(font(&plain.rest))
                .color(ink(&plain.rest, "color")),
        );
    }
    if !end.rest.child(Node::new(&["kbd", "iro-kbd"])).is("display", "none") {
        e = e.child(kbd(end, keys));
    }
    e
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
            // Not `st.active`, which is the first row even while none has focus: the row with focus lights itself.
            let l = Looks::of(list, node(false));
            let lit = list.child(node(true));
            let mut e = decorate(row(), &l);
            let fill = ink(&lit, "background-color");
            if !a.disabled && fill.a > 0.0 {
                e = e.focus_highlight(fill);
            }
            let mut start = Vec::new();
            if with_icons && let Some(i) = a.icon {
                let lead = l.part(Node::new(&["span", "iro-option-slot", "iro-option-lead"]));
                start.push(decorate(row(), &lead).child(glyph(&lead, &["svg", "iro-icon"], i, 16.0)));
            }
            let mut end = Vec::new();
            if let Some(s) = &a.shortcut {
                end.push(shortcut(&l.part(Node::new(&["span", "iro-option-end"])), s));
            }
            if a.checked == Some(true) {
                let check = l.part(Node::new(&["span", "iro-option-check"]));
                end.push(decorate(row(), &check).child(glyph(
                    &check,
                    &["svg", "iro-icon", "iro-glyph"],
                    &icons::CHECK,
                    14.0,
                )));
            }
            // With something at the end, the label keeps its text's width and a spacer takes the free room: Rune
            // sizes a `flex: 1` box from 0 when it measures a menu as wide as its rows, which would leave the label
            // out. The gaps become margins, so the spacer adds none.
            let grows = if end.is_empty() { "1" } else { "0" };
            let label = l.part(Node::new(&["span", "iro-option-label"]).style("flex-grow", grows));
            start.push(
                decorate(row(), &label).child(
                    text(a.label.clone())
                        .font(font(&label.rest))
                        .color(ink(&label.rest, "color")),
                ),
            );
            if end.is_empty() {
                return e.children(start);
            }
            let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
            let spaced = |(i, part): (usize, El)| if i == 0 { part } else { part.ml(gap) };
            e.gap(0.0)
                .children(start.into_iter().enumerate().map(spaced))
                .child(el().grow(1.0))
                .children(end.into_iter().map(|part| part.ml(gap)))
        }
    }
}
