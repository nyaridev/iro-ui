//! NavigationMenu: a site's top navigation, where some items open a panel of links (with a line about each) and
//! others are plain links. Pointing at an item opens its panel, and moving to another moves to its panel; a press pins
//! it open until a press elsewhere. Mirrors `web/src/components/navigation-menu/NavigationMenu.tsx`.

use std::rc::Rc;
use std::time::Duration;

use iro_style::{Computed, Node};
use rune::{Align, Current, El, Icon, Key, KeyEvent, Side, Tx, col, row, text};
use rune_headless::{FloatingPlacement, Placement};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// The panel's distance from its item (`NavigationMenu.tsx`'s `OFFSET`).
const OFFSET: f32 = 8.0;
/// Base UI's waits before a panel opens on hover and closes after the pointer leaves.
const OPEN_DELAY: Duration = Duration::from_millis(50);
const CLOSE_DELAY: Duration = Duration::from_millis(150);

/// A link in a panel: its name, a line under it and an icon before it.
#[derive(Clone, Debug)]
pub struct NavigationLink {
    pub label: String,
    pub description: Option<String>,
    pub icon: Option<&'static Icon>,
}

impl NavigationLink {
    pub fn new(label: impl Into<String>) -> NavigationLink {
        NavigationLink {
            label: label.into(),
            description: None,
            icon: None,
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> NavigationLink {
        self.description = Some(d.into());
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> NavigationLink {
        self.icon = Some(i);
        self
    }
}

/// Builds a panel of your own in the panel's look.
type Build = Box<dyn FnOnce(&Rc<Computed>) -> El>;

enum Panel {
    None,
    Links(Vec<NavigationLink>),
    Content(Build),
}

/// An item in the bar: a plain link, or one that opens a panel of links or of your own.
pub struct NavigationItem {
    label: String,
    current: bool,
    panel: Panel,
}

impl NavigationItem {
    /// A plain link.
    pub fn link(label: impl Into<String>) -> NavigationItem {
        NavigationItem {
            label: label.into(),
            current: false,
            panel: Panel::None,
        }
    }

    /// An item whose panel holds `links`, two across when there are more than three.
    pub fn links(label: impl Into<String>, links: Vec<NavigationLink>) -> NavigationItem {
        NavigationItem {
            label: label.into(),
            current: false,
            panel: Panel::Links(links),
        }
    }

    /// An item whose panel is your own, built in the panel's look.
    pub fn content(label: impl Into<String>, build: impl FnOnce(&Rc<Computed>) -> El + 'static) -> NavigationItem {
        NavigationItem {
            label: label.into(),
            current: false,
            panel: Panel::Content(Box::new(build)),
        }
    }

    /// Marks the item of the page showing.
    pub fn current(mut self, on: bool) -> NavigationItem {
        self.current = on;
        self
    }
}

/// Which panel is open and what holds it: the pointer on its item or on it, or a press. The app keeps it.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct NavigationMenuState {
    pub item: Option<usize>,
    pub trigger: bool,
    pub panel: bool,
    pub pinned: bool,
}

impl NavigationMenuState {
    /// The item whose panel shows.
    pub fn open(&self) -> Option<usize> {
        self.item.filter(|_| self.trigger || self.panel || self.pinned)
    }

    pub fn close(&mut self) {
        *self = NavigationMenuState::default();
    }

    fn point(&mut self, item: usize, on: bool) {
        if on {
            if self.item != Some(item) {
                *self = NavigationMenuState::default();
            }
            self.item = Some(item);
            self.trigger = true;
        } else if self.item == Some(item) {
            self.trigger = false;
        }
    }

    fn press(&mut self, item: usize) {
        if self.open() == Some(item) && self.pinned {
            self.close();
        } else {
            self.item = Some(item);
            self.pinned = true;
        }
    }

    /// Moves a pinned panel to `item`: pointing along the bar while one is pinned.
    fn pin(&mut self, item: usize) {
        *self = NavigationMenuState {
            item: Some(item),
            pinned: true,
            ..NavigationMenuState::default()
        };
    }
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut NavigationMenuState>;
type Go<S> = Rc<dyn Fn(&mut S, &str)>;

struct Wiring<S> {
    lens: Lens<S>,
    go: Go<S>,
}

trait Wire {
    fn trigger(&self, e: El, index: usize) -> El;
    fn link(&self, e: El, label: String) -> El;
    fn panel(&self, e: El) -> El;
    fn hint(&self, h: headless::HoverCard) -> headless::HoverCard;
    fn pinned(&self, p: headless::Popover) -> headless::Popover;
    fn cover(&self, e: El, index: usize) -> El;
}

impl<S: 'static> Wire for Wiring<S> {
    fn trigger(&self, e: El, index: usize) -> El {
        let (hover, press, keys) = (self.lens.clone(), self.lens.clone(), self.lens.clone());
        e.hover_delays(OPEN_DELAY, CLOSE_DELAY)
            .on_hover_change(move |s: &mut S, on, _: &mut Tx| hover(s).point(index, on))
            .on_press(move |s: &mut S| press(s).press(index))
            .on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
                match k.key {
                    Key::Down => keys(s).pin(index),
                    Key::Escape if keys(s).open().is_some() => keys(s).close(),
                    _ => return false,
                }
                true
            })
    }

    fn link(&self, e: El, label: String) -> El {
        let (lens, go) = (self.lens.clone(), self.go.clone());
        e.on_press(move |s: &mut S| {
            lens(s).close();
            go(s, &label);
        })
    }

    fn panel(&self, e: El) -> El {
        let lens = self.lens.clone();
        e.hover_delays(Duration::ZERO, CLOSE_DELAY)
            .on_hover_change(move |s: &mut S, on, _: &mut Tx| lens(s).panel = on)
    }

    fn hint(&self, h: headless::HoverCard) -> headless::HoverCard {
        let lens = self.lens.clone();
        h.on_escape(move |s: &mut S, _: &mut Tx| lens(s).close())
    }

    fn pinned(&self, p: headless::Popover) -> headless::Popover {
        let lens = self.lens.clone();
        p.on_close(move |s: &mut S| lens(s).close())
    }

    fn cover(&self, e: El, index: usize) -> El {
        let (hover, press) = (self.lens.clone(), self.lens.clone());
        // On a move, not on entering: a cover that turns up under a resting pointer takes nothing.
        e.on_pointer_move(move |s: &mut S, _| hover(s).pin(index))
            .on_press(move |s: &mut S| press(s).pin(index))
    }
}

/// A top navigation bar whose items can open panels of links.
pub struct NavigationMenu {
    key: String,
    state: NavigationMenuState,
    items: Vec<NavigationItem>,
    label: String,
    wire: Option<Box<dyn Wire>>,
}

impl NavigationMenu {
    pub fn new(key: impl Into<String>, state: NavigationMenuState) -> NavigationMenu {
        NavigationMenu {
            key: key.into(),
            state,
            items: Vec::new(),
            label: "Main".into(),
            wire: None,
        }
    }

    pub fn item(mut self, item: NavigationItem) -> NavigationMenu {
        self.items.push(item);
        self
    }

    /// Names the navigation for screen readers (default "Main").
    pub fn label(mut self, l: impl Into<String>) -> NavigationMenu {
        self.label = l.into();
        self
    }

    /// Where its state lives in the app's state, and what a link does when pressed: `go` gets its label (an item's
    /// for a plain link, a panel link's for one in a panel).
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut NavigationMenuState + 'static,
        go: impl Fn(&mut S, &str) + 'static,
    ) -> NavigationMenu {
        self.wire = Some(Box::new(Wiring::<S> {
            lens: Rc::new(state),
            go: Rc::new(go),
        }));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let nav = Looks::of(within.computed(), Node::new(&["nav", "iro-navigation-menu"]));
        let list = nav.part(Node::new(&["ul", "iro-navigation-menu-list"]));
        let positioner = nav
            .rest
            .child(Node::new(&["div", "iro-positioner", "iro-navigation-menu-positioner"]));
        let open = self.state.open();
        let pinned = self.state.pinned && open.is_some();
        let mut entries = Vec::with_capacity(self.items.len());
        let mut panels = Vec::new();
        for (i, item) in self.items.into_iter().enumerate() {
            let li = list.part(Node::new(&["li", "iro-navigation-menu-item"]));
            let key = format!("{}-{i}", self.key);
            if matches!(item.panel, Panel::None) {
                entries.push(decorate(row(), &li).child(self_link(&li, &item, key, self.wire.as_deref())));
                continue;
            };
            let shown = open == Some(i);
            let mut trigger = trigger(&li, &item, shown);
            if let Some(w) = &self.wire {
                trigger = w.trigger(trigger, i);
            }
            if pinned && !shown {
                panels.push((i, item.label.clone()));
            }
            let floating = FloatingPlacement::new(Placement::Bottom).gap(OFFSET);
            let panel = shown.then(|| {
                let p = panel(&positioner, item.panel, &key, self.wire.as_deref());
                match &self.wire {
                    Some(w) => w.panel(p),
                    None => p,
                }
            });
            let anchor = if pinned && shown {
                let mut p = headless::Popover::new(key).modal(false).open(true).floating(floating);
                if let Some(w) = &self.wire {
                    p = w.pinned(p);
                }
                if let Some(panel) = panel {
                    p = p.content(panel);
                }
                p.trigger(trigger).build(layer)
            } else {
                let mut h = headless::HoverCard::new(key).open(shown).floating(floating);
                if let Some(w) = &self.wire {
                    h = w.hint(h);
                }
                if let Some(panel) = panel {
                    h = h.content(panel);
                }
                h.trigger(trigger).build(layer)
            };
            entries.push(decorate(row(), &li).child(anchor));
        }
        // A pinned panel's scrim covers the bar, so the other items are drawn again above it, over themselves:
        // pointing at one moves the panel there.
        if let Some(w) = &self.wire {
            for (j, label) in panels {
                let li = list.part(Node::new(&["li", "iro-navigation-menu-item"]));
                let item = NavigationItem::link(label);
                let height = li
                    .part(Node::new(&["button", "iro-navigation-menu-trigger"]))
                    .rest
                    .length("height", 0.0)
                    .unwrap_or(0.0);
                let cover = trigger(&li, &item, false)
                    .key(format!("{}-{j}-cover", self.key))
                    .anchored(format!("{}-{j}-trigger", self.key), Side::Bottom, Align::Start, -height)
                    .anchored_flip(false)
                    .anchored_shift(false)
                    .a11y_hidden()
                    .focusable(false);
                layer.push(w.cover(cover, j));
            }
        }
        let bar = decorate(row(), &list).flex_wrap().items_center().children(entries);
        decorate(row(), &nav).role("navigation").label(self.label).child(bar)
    }
}

/// An item that opens a panel: its name and a chevron that turns over while the panel shows.
fn trigger(li: &Looks, item: &NavigationItem, shown: bool) -> El {
    let t = li.part(
        Node::new(&["button", "iro-navigation-menu-trigger"])
            .flag("data-popup-open", shown)
            .flag("data-current", item.current),
    );
    let icon = t.part(Node::new(&["span", "iro-navigation-menu-icon"]));
    let chevron = if shown {
        &icons::CHEVRON_UP
    } else {
        &icons::CHEVRON_DOWN
    };
    let em = t.rest.font_size();
    decorate(row(), &t)
        .items_center()
        .child(words(&t, &item.label))
        .child(decorate(row(), &icon).child(glyph(&icon, &["svg", "iro-icon", "iro-glyph"], chevron, em)))
}

/// A plain link in the bar.
fn self_link(li: &Looks, item: &NavigationItem, key: String, wire: Option<&dyn Wire>) -> El {
    let t = li.part(Node::new(&["a", "iro-navigation-menu-trigger"]).flag("data-active", item.current));
    let mut e = decorate(row(), &t)
        .key(key)
        .items_center()
        .focusable(true)
        .role("link")
        .label(item.label.clone())
        .child(words(&t, &item.label));
    if item.current {
        e = e.current(Current::Page);
    }
    match wire {
        Some(w) => w.link(e, item.label.clone()),
        None => e,
    }
}

/// The open panel: the popup surface around the item's links or its own content.
fn panel(positioner: &Rc<Computed>, panel: Panel, key: &str, wire: Option<&dyn Wire>) -> El {
    let popup = Looks::of(
        positioner,
        Node::new(&["div", "iro-popup", "iro-navigation-menu-popup"]),
    );
    let viewport = popup.part(Node::new(&["div", "iro-navigation-menu-viewport"]));
    let content = viewport.part(Node::new(&["div", "iro-navigation-menu-content"]));
    let body = match panel {
        Panel::Links(links) => link_list(&content, &links, key, wire),
        Panel::Content(build) => build(&content.rest),
        Panel::None => row(),
    };
    // shortcut: the panel doesn't glide or resize between items, nor its links slide in; it swaps at once.
    decorate(col(), &popup).child(decorate(col(), &viewport).child(decorate(col(), &content).child(body)))
}

/// The links, in rows of one or two (`data-columns`), each as wide as the grid's track.
fn link_list(content: &Looks, links: &[NavigationLink], key: &str, wire: Option<&dyn Wire>) -> El {
    let columns = if links.len() > 3 { 2 } else { 1 };
    let ul =
        content.part(Node::new(&["ul", "iro-navigation-menu-links"]).attr("data-columns", Some(&columns.to_string())));
    let track = track(&ul.rest).unwrap_or(240.0);
    let gap = ul.rest.length("row-gap", 0.0).unwrap_or(2.0);
    let col_gap = ul.rest.length("column-gap", 0.0).unwrap_or(gap);
    let rows = links.chunks(columns).enumerate().map(|(r, chunk)| {
        let cells = chunk.iter().enumerate().map(|(c, link)| {
            let li = ul.part(Node::new(&["li"]));
            let e = link_row(&li, link, format!("{key}-link-{}", r * columns + c)).w(track);
            let e = match wire {
                Some(w) => w.link(e, link.label.clone()),
                None => e,
            };
            decorate(row(), &li).child(e)
        });
        row().gap(col_gap).children(cells)
    });
    decorate(col(), &ul).gap(gap).children(rows)
}

/// `minmax(0, 15rem)`'s upper bound: the width each column of links takes.
fn track(ul: &Rc<Computed>) -> Option<f32> {
    let grid = ul.get("grid-template-columns")?;
    let args = grid.rsplit("minmax(").next()?.split(')').next()?;
    let max = args.split(',').nth(1)?;
    iro_style::value::dim(max).map(|d| d.px(ul.font_size(), 0.0))
}

fn link_row(li: &Looks, link: &NavigationLink, key: String) -> El {
    let a = li.part(Node::new(&["a", "iro-navigation-menu-link"]));
    let mut e = decorate(row(), &a)
        .key(key)
        .items_start()
        .focusable(true)
        .role("link")
        .label(link.label.clone());
    if let Some(i) = link.icon {
        let span = a.part(Node::new(&["span", "iro-navigation-menu-link-icon"]));
        let w = span.rest.length("width", 0.0).unwrap_or(32.0);
        let h = span.rest.length("height", 0.0).unwrap_or(32.0);
        let g = glyph(&span, &["svg", "iro-icon"], i, 16.0);
        e = e.child(
            decorate(row(), &span)
                .w(w)
                .h(h)
                .items_center()
                .justify_center()
                .child(g),
        );
    }
    let text_part = a.part(Node::new(&["span", "iro-navigation-menu-link-text"]));
    let count = if link.description.is_some() { 2 } else { 1 };
    let label = text_part.part(Node::new(&["span", "iro-navigation-menu-link-label"]).nth(0, count));
    let mut t = decorate(col(), &text_part)
        .shrink()
        .child(decorate(row(), &label).child(words(&label, &link.label)));
    if let Some(d) = &link.description {
        let desc = text_part.part(Node::new(&["span", "iro-navigation-menu-link-description"]).nth(1, count));
        t = t.child(decorate(row(), &desc).child(words(&desc, d).wrap()));
    }
    e.child(t)
}

/// Text in a part's look, following the hover and press of the row it's in.
fn words(part: &Looks, s: &str) -> El {
    let rest = &part.rest;
    let mut t = text(s.to_string()).font(font(rest)).color(ink(rest, "color"));
    let (hover, press) = (ink(&part.hover, "color"), ink(&part.active, "color"));
    if hover != ink(rest, "color") {
        t = t.group_color(hover);
    }
    if press != hover {
        t = t.press_color(press);
    }
    t
}
