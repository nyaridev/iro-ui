//! Breadcrumbs: the path to the page showing, each step a link back up. A long path folds its middle into a ⋯ menu.
//! The last step is the current page and isn't a link. Mirrors `web/src/components/breadcrumbs/Breadcrumbs.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Current, El, Icon, row, text};

use super::{IconButton, IconSize, Menu, MenuAction, MenuEntry, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// One step: its name (unique within the path), an icon before it, and whether pressing it goes there.
#[derive(Clone, Debug)]
pub struct BreadcrumbItem {
    pub label: String,
    pub icon: Option<&'static Icon>,
    pub link: bool,
}

impl BreadcrumbItem {
    /// A step that goes back up when pressed.
    pub fn new(label: impl Into<String>) -> BreadcrumbItem {
        BreadcrumbItem {
            label: label.into(),
            icon: None,
            link: true,
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> BreadcrumbItem {
        self.icon = Some(i);
        self
    }

    /// A step shown as plain text, that can't be pressed.
    pub fn text(mut self) -> BreadcrumbItem {
        self.link = false;
        self
    }
}

/// Splits `count` steps so at most `max` show (at least two): the first, then the folded middle, then the rest
/// (`fold.ts`). Returns the folded range.
fn fold(count: usize, max: usize) -> std::ops::Range<usize> {
    let keep = max.max(2);
    if count <= keep { 0..0 } else { 1..count - keep + 1 }
}

type Toggle<S> = Rc<dyn Fn(&mut S, bool)>;
type Go<S> = Rc<dyn Fn(&mut S, usize)>;

/// What `build` hands the app's handlers once its state type is known.
struct Wiring<S> {
    toggle: Toggle<S>,
    go: Go<S>,
}

trait Wire {
    fn link(&self, e: El, index: usize) -> El;
    fn menu<'m>(&self, m: Menu<'m>, labels: Rc<[String]>, folded: std::ops::Range<usize>) -> Menu<'m>;
}

impl<S: 'static> Wire for Wiring<S> {
    fn link(&self, e: El, index: usize) -> El {
        let go = self.go.clone();
        e.on_press(move |s: &mut S| go(s, index))
    }

    fn menu<'m>(&self, m: Menu<'m>, labels: Rc<[String]>, folded: std::ops::Range<usize>) -> Menu<'m> {
        let (toggle, go) = (self.toggle.clone(), self.go.clone());
        m.on_choose(
            move |s: &mut S, open| toggle(s, open),
            move |s: &mut S, label: &str| {
                if let Some(i) = folded.clone().find(|&i| labels[i] == label) {
                    go(s, i);
                }
            },
        )
    }
}

/// The path to the current page, with the middle folded when it's long.
pub struct Breadcrumbs<'a> {
    key: String,
    items: &'a [BreadcrumbItem],
    max: usize,
    more_label: String,
    more_open: bool,
    wire: Option<Box<dyn Wire + 'a>>,
}

impl<'a> Breadcrumbs<'a> {
    /// `items` run from the top down; the last is the page showing.
    pub fn new(key: impl Into<String>, items: &'a [BreadcrumbItem]) -> Breadcrumbs<'a> {
        Breadcrumbs {
            key: key.into(),
            items,
            max: 4,
            more_label: "Show the hidden steps".into(),
            more_open: false,
            wire: None,
        }
    }

    /// How many steps show before the middle folds into a menu (default 4).
    pub fn max(mut self, n: usize) -> Breadcrumbs<'a> {
        self.max = n;
        self
    }

    /// The ⋯ button's accessible name.
    pub fn more_label(mut self, l: impl Into<String>) -> Breadcrumbs<'a> {
        self.more_label = l.into();
        self
    }

    /// Whether the ⋯ menu is open.
    pub fn more_open(mut self, open: bool) -> Breadcrumbs<'a> {
        self.more_open = open;
        self
    }

    /// `toggle` opens and closes the ⋯ menu; `go` gets the index of the step pressed or picked from it.
    pub fn on_change<S: 'static>(
        mut self,
        toggle: impl Fn(&mut S, bool) + 'static,
        go: impl Fn(&mut S, usize) + 'static,
    ) -> Breadcrumbs<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            toggle: Rc::new(toggle),
            go: Rc::new(go),
        }));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let nav = Looks::of(within.computed(), Node::new(&["nav", "iro-breadcrumbs"]));
        let ol = nav.part(Node::new(&["ol"]));
        let last = self.items.len().saturating_sub(1);
        let folded = fold(self.items.len(), self.max);
        let mut steps: Vec<El> = Vec::new();
        let mut index = 0;
        while index < self.items.len() {
            let li = ol.part(Node::new(&["li"]));
            let mut e = decorate(row(), &li);
            if !steps.is_empty() {
                let sep = li.part(Node::new(&["span", "iro-breadcrumbs-separator"]));
                let chevron = glyph(&sep, &["svg", "iro-glyph"], &icons::CHEVRON_RIGHT, 12.0);
                e = e.child(decorate(row(), &sep).a11y_hidden().child(chevron));
            }
            if folded.contains(&index) {
                let entries: Vec<MenuEntry> = self.items[folded.clone()]
                    .iter()
                    .map(|i| {
                        let mut a = MenuAction::new(i.label.clone());
                        if let Some(icon) = i.icon {
                            a = a.icon(icon);
                        }
                        MenuEntry::Action(a)
                    })
                    .collect();
                let more = IconButton::new(&icons::MORE_HORIZONTAL, self.more_label.clone())
                    .key(format!("{}-more", self.key))
                    .size(IconSize::Sm)
                    .tooltip(false)
                    .build(&li.rest);
                let mut menu = Menu::new(format!("{}-menu", self.key), &entries, self.more_open, more);
                if let Some(w) = &self.wire {
                    let labels: Rc<[String]> = self.items.iter().map(|i| i.label.clone()).collect();
                    menu = w.menu(menu, labels, folded.clone());
                }
                steps.push(e.child(menu.build(&li.rest, layer)));
                index = folded.end;
                continue;
            }
            steps.push(e.child(self.step(&li, index, index == last)));
            index += 1;
        }
        let list = decorate(row(), &ol).flex_wrap().children(steps);
        decorate(row(), &nav)
            .role("navigation")
            .label("Breadcrumbs")
            .child(list)
    }

    fn step(&self, li: &Looks, index: usize, current: bool) -> El {
        let item = &self.items[index];
        let link = item.link && !current;
        let class = match (current, link) {
            (true, _) => "iro-breadcrumbs-current",
            (false, true) => "iro-breadcrumbs-link",
            (false, false) => "iro-breadcrumbs-text",
        };
        let s = li.part(Node::new(&[if link { "button" } else { "span" }, class]));
        let mut e = decorate(row(), &s).key(format!("{}-{index}", self.key));
        if let Some(i) = item.icon {
            let em = s.rest.font_size() * 1.1;
            e = e.child(glyph(&s, &["svg"], i, em).w(em).h(em));
        }
        e = e.child(words(&s, &item.label));
        if current {
            return e.label(item.label.clone()).current(Current::Page);
        }
        if !link {
            return e;
        }
        // shortcut: cobalt's hover underline isn't drawn (Rune text has no underline here); add it when it does.
        e = e.focusable(true).role("link").label(item.label.clone());
        match &self.wire {
            Some(w) => w.link(e, index),
            None => e,
        }
    }
}

/// A step's text, following the step's hover and press.
fn words(s: &Looks, label: &str) -> El {
    let rest: &Rc<Computed> = &s.rest;
    let mut t = text(label.to_string()).font(font(rest)).color(ink(rest, "color"));
    let (hover, press) = (ink(&s.hover, "color"), ink(&s.active, "color"));
    if hover != ink(rest, "color") {
        t = t.group_color(hover);
    }
    if press != hover {
        t = t.press_color(press);
    }
    t
}

#[cfg(test)]
mod tests {
    use super::fold;

    #[test]
    fn a_long_path_keeps_its_first_step_and_the_last_ones() {
        assert_eq!(fold(6, 4), 1..3);
        assert_eq!(fold(4, 4), 0..0);
        assert_eq!(fold(4, 3), 1..2);
        assert_eq!(fold(5, 1), 1..4);
    }
}
