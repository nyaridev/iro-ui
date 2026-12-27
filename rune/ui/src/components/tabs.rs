//! Tabs: a row of tabs with an indicator that flies to the picked one; ← → pick the next tab. Looks: `Line` over a
//! panel, `Pill` in a tray, `Nav` without one (a header's), `Chip` as separate chips that wrap, and `Folder` as book
//! tabs joined to the panel under them. Mirrors `web/src/components/tabs/Tabs.tsx` (Base UI's tabs).
//!
//! The web measures where the indicator goes; here the picked tab holds it, and Rune flies it from the last one
//! (`matched`). A tab's checkbox and menu chevron sit in a layer over the list, as on the web, since the tablist may
//! hold only tabs. A row too wide for its place scrolls sideways: the mouse wheel or a drag moves it, the side it
//! goes on past fades out, and the picked tab glides into view.

use std::cell::Cell;
use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, Tx, col, el, row};
use rune_headless::TabItem;

use super::badge::{BadgeTone, badge};
use super::chip::words;
use super::{Checkbox, Menu, MenuEntry, Part, glyph};
use crate::paint::{Looks, anim, decorate, ink, transition};
use crate::{Within, headless, icons};

/// How far a row's fade reaches into the side it goes on past.
const FADE: f32 = 32.0;

/// How the tabs look.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum TabsVariant {
    /// Underlined, over a panel.
    #[default]
    Line,
    /// In a tray: a switcher in a header.
    Pill,
    /// Without a tray: an app's or a site's navigation.
    Nav,
    /// Separate chips that wrap.
    Chip,
    /// Book tabs joined to the panel under them.
    Folder,
}

impl TabsVariant {
    fn name(self) -> &'static str {
        match self {
            TabsVariant::Line => "line",
            TabsVariant::Pill => "pill",
            TabsVariant::Nav => "nav",
            TabsVariant::Chip => "chip",
            TabsVariant::Folder => "folder",
        }
    }
}

/// One tab.
#[derive(Clone, Debug, Default)]
pub struct Tab {
    pub value: String,
    pub label: String,
    pub icon: Option<&'static Icon>,
    /// After the label: a count or a status.
    pub badge: Option<(String, BadgeTone)>,
    pub disabled: bool,
    /// A checkbox before the label that turns what the tab shows on or off (a pass, a layer).
    pub checked: Option<bool>,
    /// The checkbox's name; "Use <label>" when left out.
    pub check_label: Option<String>,
    /// A chevron after the label that opens these entries; the tab itself still switches with one click.
    pub menu: Vec<MenuEntry>,
    /// The chevron's name (default "More").
    pub menu_label: Option<String>,
    /// What stops this tab's job from running: its tooltip, and chip tabs turn red.
    pub problem: Option<String>,
}

impl Tab {
    pub fn new(value: impl Into<String>, label: impl Into<String>) -> Tab {
        Tab {
            value: value.into(),
            label: label.into(),
            ..Tab::default()
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> Tab {
        self.icon = Some(i);
        self
    }

    pub fn badge(mut self, text: impl Into<String>, tone: BadgeTone) -> Tab {
        self.badge = Some((text.into(), tone));
        self
    }

    pub fn disabled(mut self, on: bool) -> Tab {
        self.disabled = on;
        self
    }

    pub fn checked(mut self, on: bool) -> Tab {
        self.checked = Some(on);
        self
    }

    pub fn check_label(mut self, l: impl Into<String>) -> Tab {
        self.check_label = Some(l.into());
        self
    }

    pub fn menu(mut self, entries: Vec<MenuEntry>, label: impl Into<String>) -> Tab {
        self.menu = entries;
        self.menu_label = Some(label.into());
        self
    }

    pub fn problem(mut self, p: Option<impl Into<String>>) -> Tab {
        self.problem = p.map(Into::into);
        self
    }
}

type CheckWire = Rc<dyn Fn(Checkbox, &str, bool) -> Checkbox>;
type MenuWire<'a> = Rc<dyn Fn(Menu<'a>, &str) -> Menu<'a> + 'a>;

/// Tabs with a flying indicator, and the picked tab's panel when given.
pub struct Tabs<'a> {
    key: String,
    tabs: &'a [Tab],
    value: &'a str,
    variant: TabsVariant,
    label: Option<String>,
    pick: Option<Box<dyn FnOnce(headless::Tabs) -> headless::Tabs>>,
    check: Option<CheckWire>,
    menu_open: Option<&'a str>,
    menu: Option<MenuWire<'a>>,
    panel: Option<Part<'a>>,
}

impl<'a> Tabs<'a> {
    pub fn new(key: impl Into<String>, tabs: &'a [Tab], value: &'a str) -> Tabs<'a> {
        Tabs {
            key: key.into(),
            tabs,
            value,
            variant: TabsVariant::default(),
            label: None,
            pick: None,
            check: None,
            menu_open: None,
            menu: None,
            panel: None,
        }
    }

    pub fn variant(mut self, v: TabsVariant) -> Tabs<'a> {
        self.variant = v;
        self
    }

    /// What the tabs switch between, for screen readers.
    pub fn label(mut self, l: impl Into<String>) -> Tabs<'a> {
        self.label = Some(l.into());
        self
    }

    /// A press or an arrow key picks a tab: `f` gets its value.
    pub fn on_pick<S: 'static>(mut self, f: impl Fn(&mut S, &str) + 'static) -> Tabs<'a> {
        let key = self.key.clone();
        self.pick = Some(Box::new(move |t| {
            t.on_select_tx(move |s: &mut S, _, id: &str, tx: &mut Tx| {
                f(s, id);
                center(tx, &key, id);
            })
        }));
        self
    }

    /// A tab's checkbox was pressed: `f` gets the tab's value and whether it's now on.
    pub fn on_check<S: 'static>(mut self, f: impl Fn(&mut S, &str, bool) + 'static) -> Tabs<'a> {
        let f = Rc::new(f);
        self.check = Some(Rc::new(move |c: Checkbox, value: &str, on: bool| {
            let (f, value) = (f.clone(), value.to_string());
            c.on_toggle(move |s: &mut S| f(s, &value, on))
        }));
        self
    }

    /// The tabs' menus: `open` is the value of the tab whose menu is open; `toggle` opens and closes one, `choose`
    /// gets the tab's value and the chosen action's label.
    pub fn on_menu<S: 'static>(
        mut self,
        open: Option<&'a str>,
        toggle: impl Fn(&mut S, &str, bool) + Clone + 'static,
        choose: impl Fn(&mut S, &str, &str) + Clone + 'static,
    ) -> Tabs<'a> {
        self.menu_open = open;
        self.menu = Some(Rc::new(move |m: Menu<'a>, value: &str| {
            let (toggle, choose) = (toggle.clone(), choose.clone());
            let (v1, v2) = (value.to_string(), value.to_string());
            m.on_choose(
                move |s: &mut S, on| toggle(s, &v1, on),
                move |s: &mut S, id: &str| choose(s, &v2, id),
            )
        }));
        self
    }

    /// The picked tab's panel, drawn in the panel's look.
    pub fn panel(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Tabs<'a> {
        self.panel = Some(Box::new(f));
        self
    }

    pub fn build(mut self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let n = self.tabs.len();
        let picked = self.tabs.iter().position(|t| t.value == self.value);
        let problem = picked.is_some_and(|i| self.tabs[i].problem.is_some());
        let mut root = Node::new(&["div", "iro-tabs"])
            .attr("data-variant", Some(self.variant.name()))
            .flag("data-problem", problem);
        if picked == Some(0) {
            root = root.has(tab_node(&self.tabs[0], true, 0, n));
        }
        let root = Looks::of(within.computed(), root);
        let bar = root.part(Node::new(&["div", "iro-tabs-bar"]));
        let list = bar.part(Node::new(&["div", "iro-tabs-list"]));
        let indicator = list.part(Node::new(&["span", "iro-tabs-indicator"]));
        let folder = self.variant == TabsVariant::Folder;

        let mut t = headless::Tabs::new(self.key.clone()).tablist(list_box(&list, self.variant));
        if let Some(i) = picked {
            t = t.selected(i);
        }
        if let Some(l) = &self.label {
            t = t.label(l.clone());
        }
        for (i, tab) in self.tabs.iter().enumerate() {
            let active = picked == Some(i);
            let l = Looks::of(&list.rest, tab_node(tab, active, i, n));
            let mut visual = decorate(row(), &l).key(tab_key(&self.key, &tab.value));
            if let Some(hover) = hover_layer(&l) {
                visual = visual.child(hover);
            }
            if !folder {
                // Every tab has the place, picked or not: without it the icon and the label would each move one along
                // as the pick changes, and turn into each other on the way.
                let mut place = el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)).inert();
                if active {
                    // Drawn before the other tabs, so the mark passes under their labels on its way.
                    visual = visual.paint_order(-1);
                    place = place.child(mark(&indicator, &l.rest, self.variant, &self.key));
                }
                visual = visual.child(place);
            }
            visual = content(visual, &l, tab);
            if let Some(p) = &tab.problem {
                visual = visual.help(p.clone());
            }
            t = t.tab(
                TabItem::new(tab.value.clone(), tab.label.clone())
                    .disabled(tab.disabled)
                    .trigger(visual),
            );
        }
        if let Some(p) = self.pick.take() {
            t = p(t);
        }
        // The extras lie over the list and scroll with it.
        let mut lists = col().w_full().child(t.build_tablist());
        if self.tabs.iter().any(|t| t.checked.is_some() || !t.menu.is_empty()) {
            lists = lists.child(self.extras(&bar, &list, picked, layer));
        }
        let mut bar_el = decorate(row(), &bar).child(lists);
        if self.variant != TabsVariant::Chip {
            let (scroller, tab) = (scroller_key(&self.key), tab_key(&self.key, self.value));
            bar_el = bar_el
                .key(scroller.clone())
                .scroll_x()
                .scroll_x_wheel(true)
                .scroll_mouse_drag(true)
                .scroll_edge_fade(FADE)
                .scroll_margin(FADE)
                .on_mount_any(move |tx| {
                    tx.live_only();
                    tx.scroll_into_view_in(scroller.clone(), tab.clone());
                });
        }
        // The picked folder tab covers the panel's top line under it.
        let mut e = decorate(col(), &root).child(bar_el.paint_order(1));
        if let Some(f) = self.panel {
            let panel = root.part(Node::new(&["div", "iro-tabs-panel"]));
            e = e.child(decorate(col(), &panel).role("tabpanel").child(f(&panel.rest)));
        }
        e
    }

    /// The layer over the list: a hidden copy of each tab, so each extra lands on its own tab, wrapped chips
    /// included, with the tab's checkbox and menu chevron over its padding.
    fn extras(&self, bar: &Looks, list: &Looks, picked: Option<usize>, layer: &mut Vec<El>) -> El {
        let n = self.tabs.len();
        // `visibility: hidden` on the web: it takes the list's room but paints none of it.
        let extras = Looks::of(
            &bar.rest,
            Node::new(&["div", "iro-tabs-list", "iro-tabs-extras"])
                .style("background-color", "transparent")
                .style("border-top-color", "transparent")
                .style("border-right-color", "transparent")
                .style("border-bottom-color", "transparent")
                .style("border-left-color", "transparent")
                .style("box-shadow", "none"),
        );
        list_box(&extras, self.variant)
            .pin(Some(0.0), Some(0.0), Some(0.0), None)
            .children(self.tabs.iter().enumerate().map(|(i, tab)| {
                let active = picked == Some(i);
                let l = Looks::of(&list.rest, tab_node(tab, active, i, n));
                let copy = content(decorate(row(), &l), &l, tab).opacity(0.0).inert().a11y_hidden();
                if tab.checked.is_none() && tab.menu.is_empty() {
                    return copy;
                }
                let wrap = Looks::of(&extras.rest, Node::new(&["span", "iro-tab-wrap"]));
                let mut w = decorate(row(), &wrap).child(copy);
                if let Some(on) = tab.checked {
                    let check = wrap.part(Node::new(&["span", "iro-tab-check"]));
                    let left = check.rest.length("left", 0.0).unwrap_or(0.0);
                    let name = tab.check_label.clone().unwrap_or_else(|| format!("Use {}", tab.label));
                    let mut c = Checkbox::new(on)
                        .key(format!("{}-{}-check", self.key, tab.value))
                        .aria_label(name);
                    if let Some(wire) = &self.check {
                        c = wire(c, &tab.value, !on);
                    }
                    w = w.child(
                        col()
                            .pin(Some(left), Some(0.0), None, Some(0.0))
                            .justify_center()
                            .child(c.build(&check.rest)),
                    );
                }
                if !tab.menu.is_empty() {
                    w = w.child(self.chevron(&wrap, tab, layer));
                }
                w
            }))
    }

    /// The chevron that opens a tab's menu.
    fn chevron(&self, wrap: &Looks, tab: &'a Tab, layer: &mut Vec<El>) -> El {
        let b = Looks::of(&wrap.rest, Node::new(&["button", "iro-tab-menu"]));
        let right = b.rest.length("right", 0.0).unwrap_or(0.0);
        let name = tab.menu_label.clone().unwrap_or_else(|| "More".into());
        let face = decorate(row(), &b)
            .key(format!("{}-{}-menu", self.key, tab.value))
            .child(glyph(&b, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 12.0));
        let trigger = headless::Button::new(face).label(name).build();
        let open = self.menu_open == Some(tab.value.as_str());
        let mut m = Menu::new(format!("{}-{}-entries", self.key, tab.value), &tab.menu, open, trigger);
        if let Some(wire) = &self.menu {
            m = wire(m, &tab.value);
        }
        col()
            .pin(None, Some(0.0), Some(right), Some(0.0))
            .justify_center()
            .child(m.build(&wrap.rest, layer))
    }
}

fn tab_key(key: &str, value: &str) -> String {
    format!("{key}-{value}")
}

fn scroller_key(key: &str) -> String {
    format!("{key}-scroller")
}

/// Glides the row of the tabs keyed `key` until tab `value` stands in its middle, or as near as the row goes. Rune's own
/// `scroll_center_in` only glides down a list.
fn center(tx: &mut Tx, key: &str, value: &str) {
    let scroller = scroller_key(key);
    let (tab, view) = (Rc::new(Cell::new(None)), Rc::new(Cell::new(None)));
    let (to_tab, to_view) = (tab.clone(), view.clone());
    tx.read_layout_erased(tab_key(key, value), move |_, rect, _| to_tab.set(rect));
    tx.read_layout_erased(scroller.clone(), move |_, rect, _| to_view.set(rect));
    tx.read_scroll_offset_erased(scroller.clone(), move |_, at, tx| {
        if let (Some([x, _, w, _]), Some([left, _, room, _]), Some(at)) = (tab.get(), view.get(), at) {
            tx.scroll_to(scroller, centered(x - left + at.offset[0], w, room, at.max[0]), 0.0);
        }
    });
}

/// How far a row `room` wide scrolls, `max` at most, to have a tab `w` wide that starts at `x` in its middle.
fn centered(x: f32, w: f32, room: f32, max: f32) -> f32 {
    (x + w / 2.0 - room / 2.0).clamp(0.0, max.max(0.0))
}

/// A tab as the cascade sees it.
fn tab_node(tab: &Tab, active: bool, i: usize, n: usize) -> Node {
    Node::new(&["button", "iro-tab"])
        .flag("data-active", active)
        .flag("data-disabled", tab.disabled)
        .flag("data-problem", tab.problem.is_some())
        .flag("data-checkable", tab.checked.is_some())
        .flag("data-menu", !tab.menu.is_empty())
        .state(Ps::Disabled, tab.disabled)
        .nth(i, n)
}

/// The list's box, as the real list and its extras layer share it: room, gaps and wrapping.
fn list_box(l: &Looks, variant: TabsVariant) -> El {
    let e = decorate(row(), l);
    if variant == TabsVariant::Chip { e.flex_wrap() } else { e }
}

/// A tab's icon, label, badge and the style's mark after them (clean's red dot on a chip with a problem).
fn content(mut e: El, l: &Looks, tab: &Tab) -> El {
    if let Some(i) = tab.icon {
        e = e.child(glyph(l, &["svg", "iro-icon"], i, 16.0));
    }
    e = e.child(words(l, &l.rest, &tab.label));
    if let Some((text, tone)) = &tab.badge {
        e = e.child(badge(&l.rest, text, *tone, None));
    }
    let after = Looks::of(&l.rest, l.rest.node().pseudo("after"));
    if after.rest.get("content").is_some() {
        e = e.child(decorate(el(), &after));
    }
    e
}

/// The style's layer under the pointer (`.iro-tab::before`), shown while the tab is hovered.
fn hover_layer(l: &Looks) -> Option<El> {
    let rest = l.rest.child(l.rest.node().pseudo("before"));
    if rest.get("content").is_none() || rest.is("display", "none") {
        return None;
    }
    let hover = l.hover.child(l.hover.node().pseudo("before"));
    let (from, to) = (
        rest.number("opacity").unwrap_or(1.0),
        hover.number("opacity").unwrap_or(1.0),
    );
    let at = |side: &str| rest.length(side, 0.0).unwrap_or(0.0);
    let r = rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    Some(
        el().pin(Some(at("left")), Some(at("top")), Some(at("right")), Some(at("bottom")))
            .fill(ink(&rest, "background-color"))
            .radius(r)
            .group_opacity(from, to)
            .group_motion(anim(transition(&hover, "opacity")), anim(transition(&rest, "opacity"))),
    )
}

/// The indicator, in the picked tab: a line under it, or a raised pill behind its content.
fn mark(indicator: &Looks, tab: &Rc<Computed>, variant: TabsVariant, key: &str) -> El {
    let mut e = decorate(el(), indicator);
    e = if variant == TabsVariant::Line {
        let inset = indicator.rest.length("--iro-tab-line-inset", 0.0).unwrap_or(0.0);
        e.pin(Some(inset), None, Some(inset), Some(-1.0))
    } else {
        // Over the tab's border box: the list's padding box is where the web places it.
        let b = if tab.is("border-top-style", "none") {
            0.0
        } else {
            tab.length("border-top-width", 0.0).unwrap_or(0.0)
        };
        e.pin(Some(-b), Some(-b), Some(-b), Some(-b))
    };
    e.matched(format!("{key}-indicator"))
        .matched_motion(anim(transition(&indicator.rest, "left")))
        .matched_in_place()
        .a11y_hidden()
}

#[cfg(test)]
mod tests {
    use super::centered;

    #[test]
    fn a_tab_is_centered_as_far_as_the_row_scrolls() {
        assert_eq!(centered(200.0, 100.0, 300.0, 500.0), 100.0);
        assert_eq!(
            centered(0.0, 100.0, 300.0, 500.0),
            0.0,
            "the first one stays at the start"
        );
        assert_eq!(centered(700.0, 100.0, 300.0, 500.0), 500.0, "the last one at the end");
        assert_eq!(centered(200.0, 100.0, 300.0, 0.0), 0.0, "a row that fits stays put");
    }
}
