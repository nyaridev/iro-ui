//! Menubar: a desktop app's row of menus (File, Edit, View). Press one to open it; then pointing at another, or ← →,
//! moves to its menu. The rows are Menu's (`menu::list_popup`). Mirrors `web/src/components/menubar/Menubar.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{Align, El, Key, KeyEvent, Side, Tx, row, text};
use rune_headless::{FloatingPlacement, Placement, content_key};

use super::MenuEntry;
use super::menu::{list_popup, opened};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

const OFFSET: f32 = 4.0;
const POPUP: [&str; 3] = ["div", "iro-popup", "iro-popup-list"];

/// One menu in the bar: its name there (unique within it) and its rows.
#[derive(Clone, Debug)]
pub struct MenubarMenu {
    pub label: String,
    pub entries: Vec<MenuEntry>,
}

impl MenubarMenu {
    pub fn new(label: impl Into<String>, entries: Vec<MenuEntry>) -> MenubarMenu {
        MenubarMenu {
            label: label.into(),
            entries,
        }
    }
}

type SetOpen<S> = Rc<dyn Fn(&mut S, Option<usize>)>;
type Choose<S> = Rc<dyn Fn(&mut S, usize, &str)>;

/// What `build` hands the app's handlers once its state type is known.
struct Wiring<S> {
    set: SetOpen<S>,
    choose: Choose<S>,
}

trait Wire {
    /// Opens and closes menu `index` from its trigger, its rows, Esc and a press outside.
    fn menu(
        &self,
        m: rune_headless::Menu,
        trigger: El,
        index: usize,
        shown: bool,
        key: &str,
    ) -> (rune_headless::Menu, El);
    /// ← → on the open menu `index` of `count` move to the menu beside it.
    fn arrows(&self, popup: El, index: usize, count: usize) -> El;
    /// While another menu is open, pointing at or pressing `cover` (over menu `index`'s trigger) opens that one.
    fn cover(&self, cover: El, index: usize, key: &str) -> El;
}

impl<S: 'static> Wire for Wiring<S> {
    fn menu(
        &self,
        m: rune_headless::Menu,
        trigger: El,
        index: usize,
        shown: bool,
        key: &str,
    ) -> (rune_headless::Menu, El) {
        let (close, pick, choose, press) = (
            self.set.clone(),
            self.set.clone(),
            self.choose.clone(),
            self.set.clone(),
        );
        let m = m
            .on_close(move |s: &mut S| close(s, None))
            .on_choose(move |s: &mut S, _, id: &str| {
                pick(s, None);
                choose(s, index, id);
            });
        let popup = content_key(key);
        let trigger = trigger.on_press(move |s: &mut S, tx: &mut Tx| {
            press(s, if shown { None } else { Some(index) });
            if !shown {
                opened(tx, &popup);
            }
        });
        (m, trigger)
    }

    fn arrows(&self, popup: El, index: usize, count: usize) -> El {
        let set = self.set.clone();
        popup.on_key(move |s: &mut S, k: &KeyEvent, _: &mut Tx| {
            let to = match k.key {
                Key::Right => (index + 1) % count,
                Key::Left => (index + count - 1) % count,
                _ => return false,
            };
            set(s, Some(to));
            true
        })
    }

    fn cover(&self, cover: El, index: usize, key: &str) -> El {
        let (hover, press) = (self.set.clone(), self.set.clone());
        let (over, down) = (content_key(key), content_key(key));
        cover
            // On a move, not on entering: a cover that turns up under a resting pointer (after ← →) takes nothing.
            .on_pointer_move_local(move |s: &mut S, _, tx| {
                hover(s, Some(index));
                opened(tx, &over);
            })
            .on_press(move |s: &mut S, tx: &mut Tx| {
                press(s, Some(index));
                opened(tx, &down);
            })
    }
}

/// A row of menus. The app keeps which one is open.
pub struct Menubar<'a> {
    key: String,
    menus: &'a [MenubarMenu],
    open: Option<usize>,
    label: String,
    wire: Option<Box<dyn Wire + 'a>>,
}

impl<'a> Menubar<'a> {
    /// `open` is the index of the open menu, if one is.
    pub fn new(key: impl Into<String>, menus: &'a [MenubarMenu], open: Option<usize>) -> Menubar<'a> {
        Menubar {
            key: key.into(),
            menus,
            open,
            label: "Menu bar".into(),
            wire: None,
        }
    }

    /// Names the bar for screen readers (default "Menu bar").
    pub fn label(mut self, l: impl Into<String>) -> Menubar<'a> {
        self.label = l.into();
        self
    }

    /// `set` gets the menu to open, or None to close; `choose` gets the menu's index and the chosen action's label.
    pub fn on_change<S: 'static>(
        mut self,
        set: impl Fn(&mut S, Option<usize>) + 'static,
        choose: impl Fn(&mut S, usize, &str) + 'static,
    ) -> Menubar<'a> {
        self.wire = Some(Box::new(Wiring::<S> {
            set: Rc::new(set),
            choose: Rc::new(choose),
        }));
        self
    }

    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let bar = Looks::of(within.computed(), Node::new(&["div", "iro-menubar"]));
        let positioner = bar
            .rest
            .child(Node::new(&["div", "iro-positioner", "iro-positioner-gap"]));
        let count = self.menus.len();
        let mut menus = Vec::with_capacity(count);
        for (i, menu) in self.menus.iter().enumerate() {
            let shown = self.open == Some(i);
            let mut m = list_popup(&positioner, &POPUP, self.menu_key(i), &menu.entries, None)
                .label(menu.label.clone())
                .open(shown)
                .floating(FloatingPlacement::new(Placement::BottomStart).gap(OFFSET));
            let mut trigger = trigger(&bar, &menu.label, shown).key(format!("{}-{i}", self.key));
            if let Some(w) = &self.wire {
                (m, trigger) = w.menu(m, trigger, i, shown, &self.menu_key(i));
            }
            let before = layer.len();
            menus.push(m.trigger(trigger).build_anchored(layer));
            if let (true, Some(w)) = (shown && layer.len() > before, &self.wire) {
                let popup = layer.pop().expect("the open menu's layer");
                let covers = self.covers(&bar, i, w.as_ref());
                layer.push(w.arrows(popup, i, count));
                layer.extend(covers);
            }
        }
        decorate(row(), &bar)
            .items_center()
            .role("menubar")
            .label(self.label)
            .focus_group()
            .children(menus)
    }

    /// The open menu is modal and its scrim covers the bar, so the other triggers are drawn again above it, over
    /// themselves and exempt from the modal: pointing at one moves to its menu, as a desktop's menu bar does.
    fn covers(&self, bar: &Looks, open: usize, w: &dyn Wire) -> Vec<El> {
        let height = bar
            .part(Node::new(&["button", "iro-menubar-trigger"]))
            .rest
            .length("height", 0.0)
            .unwrap_or(0.0);
        let others = self.menus.iter().enumerate().filter(|(j, _)| *j != open);
        others
            .map(|(j, menu)| {
                let cover = trigger(bar, &menu.label, false)
                    .key(format!("{}-cover", self.menu_key(j)))
                    .anchored(
                        format!("{}-trigger", self.menu_key(j)),
                        Side::Bottom,
                        Align::Start,
                        -height,
                    )
                    .anchored_flip(false)
                    .anchored_shift(false)
                    .a11y_hidden();
                w.cover(cover, j, &self.menu_key(j)).focusable(false).modal_exempt(true)
            })
            .collect()
    }

    fn menu_key(&self, i: usize) -> String {
        format!("{}-{i}-menu", self.key)
    }
}

/// A menu's button in the bar, its text following the button's hover.
fn trigger(bar: &Looks, label: &str, shown: bool) -> El {
    let t = bar.part(Node::new(&["button", "iro-menubar-trigger"]).flag("data-popup-open", shown));
    let words = text(label.to_string()).font(font(&t.rest)).color(ink(&t.rest, "color"));
    let hover = ink(&t.hover, "color");
    let words = if hover != ink(&t.rest, "color") {
        words.group_color(hover)
    } else {
        words
    };
    decorate(row(), &t).items_center().child(words)
}
