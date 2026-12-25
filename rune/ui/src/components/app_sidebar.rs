//! AppSidebar: an app's main navigation down the side: a header (the brand, a workspace switcher), sections of pages
//! with icons and counts, and a footer (the account, a usage meter). It can fold to its icons, each then naming its
//! page as a tooltip. On a phone, put it in a Sheet. Mirrors `web/src/components/app-sidebar/AppSidebar.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Current, El, Icon, col, el, row, text};

use super::{IconButton, IconSize, Part, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// A page in the sidebar: its id (`current` matches it), name, icon and a count or badge at the row's end.
#[derive(Clone, Debug)]
pub struct AppSidebarItem {
    pub id: String,
    pub label: String,
    pub icon: &'static Icon,
    pub badge: Option<String>,
}

impl AppSidebarItem {
    pub fn new(id: impl Into<String>, label: impl Into<String>, icon: &'static Icon) -> AppSidebarItem {
        AppSidebarItem {
            id: id.into(),
            label: label.into(),
            icon,
            badge: None,
        }
    }

    pub fn badge(mut self, b: impl Into<String>) -> AppSidebarItem {
        self.badge = Some(b.into());
        self
    }
}

/// A group of pages under a small heading, hidden while folded.
#[derive(Clone, Debug)]
pub struct AppSidebarSection {
    pub title: Option<String>,
    pub items: Vec<AppSidebarItem>,
}

impl AppSidebarSection {
    pub fn new(items: Vec<AppSidebarItem>) -> AppSidebarSection {
        AppSidebarSection { title: None, items }
    }

    pub fn title(mut self, t: impl Into<String>) -> AppSidebarSection {
        self.title = Some(t.into());
        self
    }
}

type Go<S> = Rc<dyn Fn(&mut S, &str)>;
type Fold<S> = Rc<dyn Fn(&mut S, bool)>;

struct Wiring<S> {
    go: Go<S>,
    fold: Option<Fold<S>>,
}

trait Wire {
    fn item(&self, e: El, id: String) -> El;
    fn fold(&self, b: IconButton, collapsed: bool) -> Option<IconButton>;
}

impl<S: 'static> Wire for Wiring<S> {
    fn item(&self, e: El, id: String) -> El {
        let go = self.go.clone();
        e.on_press(move |s: &mut S| go(s, &id))
    }

    fn fold(&self, b: IconButton, collapsed: bool) -> Option<IconButton> {
        let fold = self.fold.clone()?;
        Some(b.on_press(move |s: &mut S| fold(s, !collapsed)))
    }
}

/// An app's side navigation that can fold to its icons.
pub struct AppSidebar<'a> {
    key: String,
    sections: &'a [AppSidebarSection],
    current: Option<String>,
    collapsed: bool,
    header: Option<Part<'a>>,
    footer: Option<Part<'a>>,
    label: String,
    collapse_label: String,
    wire: Option<Box<dyn Wire + 'a>>,
}

impl<'a> AppSidebar<'a> {
    pub fn new(key: impl Into<String>, sections: &'a [AppSidebarSection]) -> AppSidebar<'a> {
        AppSidebar {
            key: key.into(),
            sections,
            current: None,
            collapsed: false,
            header: None,
            footer: None,
            label: "Main".into(),
            collapse_label: "Fold the sidebar".into(),
            wire: None,
        }
    }

    /// The id of the page showing.
    pub fn current(mut self, id: impl Into<String>) -> AppSidebar<'a> {
        self.current = Some(id.into());
        self
    }

    /// Folds it to its icons.
    pub fn collapsed(mut self, on: bool) -> AppSidebar<'a> {
        self.collapsed = on;
        self
    }

    pub fn header(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> AppSidebar<'a> {
        self.header = Some(Box::new(f));
        self
    }

    pub fn footer(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> AppSidebar<'a> {
        self.footer = Some(Box::new(f));
        self
    }

    /// Names the navigation for screen readers (default "Main").
    pub fn label(mut self, l: impl Into<String>) -> AppSidebar<'a> {
        self.label = l.into();
        self
    }

    /// The fold button's accessible name (default "Fold the sidebar").
    pub fn collapse_label(mut self, l: impl Into<String>) -> AppSidebar<'a> {
        self.collapse_label = l.into();
        self
    }

    /// `go` gets the id of the page pressed. With no fold button: see `on_change_folding`.
    pub fn on_change<S: 'static>(mut self, go: impl Fn(&mut S, &str) + 'static) -> AppSidebar<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            go: Rc::new(go),
            fold: None,
        }));
        self
    }

    /// `on_change`, plus a fold button at the bottom whose press `fold` gets (true to fold).
    pub fn on_change_folding<S: 'static>(
        mut self,
        go: impl Fn(&mut S, &str) + 'static,
        fold: impl Fn(&mut S, bool) + 'static,
    ) -> AppSidebar<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            go: Rc::new(go),
            fold: Some(Rc::new(fold)),
        }));
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let (header, footer) = (self.header.take(), self.footer.take());
        let nav = Looks::of(
            within.computed(),
            Node::new(&["nav", "iro-app-sidebar"]).flag("data-collapsed", self.collapsed),
        );
        let mut bar = decorate(col(), &nav)
            .key(self.key.clone())
            .clip_rounded(0.0)
            .role("navigation")
            .label(self.label.clone());
        if let Some(header) = header {
            let h = nav.part(Node::new(&["div", "iro-app-sidebar-header"]));
            bar = bar.child(decorate(row(), &h).items_center().child(header(&h.rest)));
        }
        let s = nav.part(Node::new(&["div", "iro-app-sidebar-sections"]));
        // shortcut: the sections don't scroll when they run past the sidebar's height; they're clipped. Scroll them
        // once a long sidebar needs it.
        let sections = self.sections.iter().map(|section| self.section(&s, section));
        bar = bar.child(decorate(col(), &s).grow(1.0).children(sections));
        let fold = self.wire.as_ref().and_then(|w| {
            let b = IconButton::new(&icons::SIDEBAR, self.collapse_label.clone())
                .key(format!("{}-fold", self.key))
                .size(IconSize::Sm)
                .active(self.collapsed)
                .class("iro-app-sidebar-fold");
            w.fold(b, self.collapsed)
        });
        if footer.is_some() || fold.is_some() {
            let f = nav.part(Node::new(&["div", "iro-app-sidebar-footer"]));
            let mut foot = decorate(col(), &f);
            if let Some(footer) = footer {
                foot = foot.child(footer(&f.rest));
            }
            if let Some(b) = fold {
                foot = foot.child(row().child(b.build(&f.rest)));
            }
            bar = bar.child(foot);
        }
        bar
    }

    fn section(&self, sections: &Looks, section: &AppSidebarSection) -> El {
        let title_node = Node::new(&["span", "iro-app-sidebar-title"]);
        let mut node = Node::new(&["div", "iro-app-sidebar-section"]);
        if section.title.is_some() {
            node = node.has(title_node.clone());
        }
        let sec = sections.part(node.clone());
        let mut e = decorate(col(), &sec);
        // Clean's folded sections keep a short line where their heading was (`::before`).
        let before = sec.rest.child(node.pseudo("before"));
        if before.get("content").is_some() && before.number("opacity").is_none_or(|o| o > 0.0) {
            let line = decorate(el(), &Looks::of(&sec.rest, node.pseudo("before"))).absolute(
                before.length("left", 0.0).unwrap_or(0.0),
                before.length("top", 0.0).unwrap_or(0.0),
            );
            e = e.child(line);
        }
        if let Some(t) = &section.title {
            let title = sec.part(title_node);
            if !title.rest.is("display", "none") {
                let words = text(t.clone()).font(font(&title.rest)).color(ink(&title.rest, "color"));
                e = e.child(decorate(row(), &title).child(words));
            }
        }
        let ul = sec.part(Node::new(&["ul"]));
        let rows = section.items.iter().map(|item| {
            let li = ul.part(Node::new(&["li"]));
            decorate(col(), &li).child(self.item(&li, item))
        });
        e.child(decorate(col(), &ul).children(rows))
    }

    fn item(&self, li: &Looks, item: &AppSidebarItem) -> El {
        let current = self.current.as_deref() == Some(item.id.as_str());
        let r = li.part(Node::new(&["button", "iro-app-sidebar-item"]).attr("aria-current", current.then_some("page")));
        let icon = r.part(Node::new(&["span", "iro-app-sidebar-icon"]));
        let w = icon.rest.length("width", 0.0).unwrap_or(18.0);
        let mut e = decorate(row(), &r)
            .key(format!("{}-{}", self.key, item.id))
            .items_center()
            .w_full()
            .focusable(true)
            .role("button")
            .label(item.label.clone())
            .child(decorate(row(), &icon).w(w).justify_center().child(glyph(
                &icon,
                &["svg", "iro-icon"],
                item.icon,
                w,
            )));
        let label = r.part(Node::new(&["span", "iro-app-sidebar-label"]));
        // Folded, cobalt takes the label out of sight (kept as the row's name), clean only fades it.
        if !(self.collapsed && label.rest.is("position", "absolute")) {
            e = e.child(
                decorate(row(), &label)
                    .grow(1.0)
                    .shrink()
                    .child(words(&label, &item.label).truncate()),
            );
        }
        if let Some(b) = &item.badge {
            let badge = r.part(Node::new(&["span", "iro-app-sidebar-badge"]));
            if !badge.rest.is("display", "none") {
                e = e.child(decorate(row(), &badge).child(words(&badge, b)));
            }
        }
        if current {
            e = e.current(Current::Page);
        }
        if self.collapsed {
            // shortcut: Rune's own tooltip (`help`), not Tooltip's look, until Tooltip comes over.
            e = e.help(item.label.clone());
        }
        match &self.wire {
            Some(w) => w.item(e, item.id.clone()),
            None => e,
        }
    }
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
