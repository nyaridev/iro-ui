//! ListItem: one row of a list (a setting, a member, a file), with an icon or avatar, a title and a line under it, a
//! detail at the end and its buttons. With `on_press` the row is a button; its own buttons stay outside it, or, with
//! `stretched`, the button lies under the content so chips and links in the title and description stay clickable.
//! Mirrors `web/src/components/list-item/ListItem.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, IntoPressHandler, col, el, row, text};

use super::{Part, glyph};
use crate::paint::{Looks, anim, decorate, font, ink, own_focus_ring, transition};
use crate::{Within, headless, icons};

/// A list row: `ListItem::new("Notifications").icon(&icons::BELL).description("Mentions and replies").build(look)`.
pub struct ListItem<'a> {
    title: String,
    title_end: Option<Part<'a>>,
    description: Option<String>,
    description_more: Option<Part<'a>>,
    icon: Option<&'static Icon>,
    start: Option<Part<'a>>,
    meta: Option<String>,
    meta_part: Option<Part<'a>>,
    actions: Option<Part<'a>>,
    selected: bool,
    stretched: bool,
    expanded: Option<bool>,
    wrap: bool,
    disabled: bool,
    follows: Option<bool>,
    key: Option<String>,
    press: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
}

impl<'a> ListItem<'a> {
    pub fn new(title: impl Into<String>) -> ListItem<'a> {
        ListItem {
            title: title.into(),
            title_end: None,
            description: None,
            description_more: None,
            icon: None,
            start: None,
            meta: None,
            meta_part: None,
            actions: None,
            selected: false,
            stretched: false,
            expanded: None,
            wrap: false,
            disabled: false,
            follows: None,
            key: None,
            press: None,
        }
    }

    /// After the title, on its line: a badge, a count.
    pub fn title_end(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ListItem<'a> {
        self.title_end = Some(Box::new(f));
        self
    }

    /// A line under the title.
    pub fn description(mut self, d: impl Into<String>) -> ListItem<'a> {
        self.description = Some(d.into());
        self
    }

    /// More under the description, a line of its own when the row wraps: chips, links.
    pub fn description_more(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ListItem<'a> {
        self.description_more = Some(Box::new(f));
        self
    }

    /// An icon before the text.
    pub fn icon(mut self, i: &'static Icon) -> ListItem<'a> {
        self.icon = Some(i);
        self
    }

    /// Before the text, in place of an icon: an avatar.
    pub fn start(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ListItem<'a> {
        self.start = Some(Box::new(f));
        self
    }

    /// After the text: a time, a count.
    pub fn meta(mut self, m: impl Into<String>) -> ListItem<'a> {
        self.meta = Some(m.into());
        self
    }

    /// After the text, in place of words: a badge.
    pub fn meta_part(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ListItem<'a> {
        self.meta_part = Some(Box::new(f));
        self
    }

    /// At the end of the row, outside the row's button: a switch, a menu.
    pub fn actions(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ListItem<'a> {
        self.actions = Some(Box::new(f));
        self
    }

    /// Marks the row picked (`aria-pressed` when it's a button).
    pub fn selected(mut self, on: bool) -> ListItem<'a> {
        self.selected = on;
        self
    }

    /// With `on_press`, the row's button lies under the content instead of around it, so buttons and chips in the
    /// title and description stay pressable. The button is named by the title.
    pub fn stretched(mut self, on: bool) -> ListItem<'a> {
        self.stretched = on;
        self
    }

    /// For a row that opens more under it: a chevron in front that turns when open, and `aria-expanded`.
    pub fn expanded(mut self, open: bool) -> ListItem<'a> {
        self.expanded = Some(open);
        self
    }

    /// Lets the title and description wrap instead of cutting them off.
    pub fn wrap(mut self, on: bool) -> ListItem<'a> {
        self.wrap = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> ListItem<'a> {
        self.disabled = on;
        self
    }

    /// It comes after another row of the list: a hairline between them. `selected` says whether that row is picked,
    /// which some styles hide the line beside.
    pub fn follows(mut self, selected: bool) -> ListItem<'a> {
        self.follows = Some(selected);
        self
    }

    /// The key of the row's button, for tests and focus.
    pub fn key(mut self, k: impl Into<String>) -> ListItem<'a> {
        self.key = Some(k.into());
        self
    }

    /// Makes the row a button.
    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> ListItem<'a> {
        self.press = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let button = self.press.is_some();
        let under = button && self.stretched;
        let mut node = Node::new(&["div", "iro-list-item"])
            .flag("data-selected", self.selected)
            .flag("data-disabled", self.disabled)
            .flag("data-stretched", under)
            .flag("data-wrap", self.wrap);
        node.prev = self
            .follows
            .map(|picked| Box::new(Node::new(&["div", "iro-list-item"]).flag("data-selected", picked)));
        let (selected, disabled) = (self.selected, self.disabled);
        let main_name = if under {
            "iro-list-item-hit"
        } else {
            "iro-list-item-main"
        };
        let button_node = |main: &'static str| {
            Node::new(&["button", main])
                .attr("aria-pressed", button.then(|| selected.to_string()))
                .state(Ps::Disabled, disabled)
        };
        // The row lights up while its button is under the pointer (`:has(> button:hover)`), not by its own hover.
        let parent = within.computed();
        let hover_node = node
            .clone()
            .has(button_node(main_name).state(Ps::Hover, !disabled && button));
        let l = Looks {
            rest: parent.child(node.clone()),
            hover: parent.child(hover_node.clone()),
            active: parent.child(hover_node.state(Ps::Active, true)),
            focus: parent.child(node.clone()),
            group: false,
        };

        let main_node = if button && !under {
            button_node("iro-list-item-main")
        } else {
            Node::new(&["div", "iro-list-item-main"])
        };
        // The content's own hover (a button's), inside the row's: what's in it follows both.
        let lit = main_node.clone().state(Ps::Hover, !disabled && button && !under);
        let m = Looks {
            rest: l.rest.child(main_node.clone()),
            hover: l.hover.child(lit.clone()),
            active: l.active.child(lit.state(Ps::Active, true)),
            focus: l.rest.child(main_node.clone()),
            group: false,
        };
        let mut content = decorate(row(), &m).min_w(0.0);
        if let Some(open) = self.expanded {
            content = content.child(chevron(&m, open));
        }
        let start_l = m.part(Node::new(&["span", "iro-list-item-start"]));
        let start = match (self.start.take(), self.icon) {
            (Some(f), _) => Some(f(&start_l.rest)),
            (None, Some(i)) => Some(glyph(&start_l, &["svg", "iro-icon"], i, 18.0)),
            _ => None,
        };
        if let Some(s) = start {
            content = content.child(decorate(row(), &start_l).items_center().child(s));
        }
        content = content.child(self.text_column(&m));
        let meta_l = m.part(Node::new(&["span", "iro-list-item-meta"]));
        let meta = match (self.meta_part, &self.meta) {
            (Some(f), _) => Some(f(&meta_l.rest)),
            (None, Some(s)) => Some(words(&meta_l, s)),
            _ => None,
        };
        if let Some(meta) = meta {
            content = content.child(decorate(row(), &meta_l).items_center().child(meta));
        }

        let mut root = decorate(row(), &l);
        if self.follows.is_some() {
            root = root.child(hairline(&l));
        }
        let expanded = self.expanded;
        let pressable = |b: El,
                         own: Node,
                         press: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
                         key: Option<String>| {
            let mut b = own_focus_ring(b, &l.rest, own);
            if let Some(k) = key {
                b = b.key(k);
            }
            let mut b = headless::Button::new(b).disabled(disabled);
            if button {
                b = b.pressed(selected);
            }
            if let Some(open) = expanded {
                b = b.expanded(open);
            }
            if let Some(press) = press {
                b = press(b);
            }
            b.build()
        };
        if under {
            let hit_node = button_node("iro-list-item-hit");
            let hit = decorate(el(), &Looks::of(&l.rest, hit_node.clone()))
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                .label(self.title.clone());
            root = root
                .child(pressable(hit, hit_node, self.press, self.key))
                .child(content.grow(1.0));
        } else if button {
            let content = content.grow(1.0).label(self.title.clone());
            root = root.child(pressable(content, main_node, self.press, self.key).grow(1.0));
        } else {
            root = root.child(content.grow(1.0));
        }
        if let Some(f) = self.actions {
            let a = Looks::of(&l.rest, Node::new(&["div", "iro-list-item-actions"]));
            root = root.child(decorate(row(), &a).child(f(&a.rest)));
        }
        root
    }

    /// The title and the line under it: cut off with an ellipsis, or wrapping.
    fn text_column(&mut self, m: &Looks) -> El {
        let t = m.part(Node::new(&["span", "iro-list-item-text"]));
        let gap = t.rest.length("row-gap", 0.0).unwrap_or(0.0);
        let mut column = col().grow(1.0).min_w(0.0).gap(gap);
        let title_l = t.part(Node::new(&["span", "iro-list-item-title"]));
        let mut title = words(&title_l, &self.title);
        title = if self.wrap { title.wrap() } else { title.truncate() };
        let title = match self.title_end.take() {
            Some(f) => {
                let gap = title_l.rest.length("column-gap", 0.0).unwrap_or(0.0).max(4.0);
                let mut line = row().gap(gap).items_center().child(title).child(f(&title_l.rest));
                if self.wrap {
                    line = line.flex_wrap();
                }
                line
            }
            None => title,
        };
        column = column.child(title);
        let d = t.part(Node::new(&["span", "iro-list-item-description"]));
        let more = self.description_more.take().map(|f| f(&d.rest));
        if self.description.is_some() || more.is_some() {
            let gap = d.rest.length("row-gap", 0.0).unwrap_or(0.0);
            let mut lines = col().gap(gap).items_start().min_w(0.0);
            if let Some(s) = &self.description {
                let line = words(&d, s);
                lines = lines.child(if self.wrap { line.wrap() } else { line.truncate() });
            }
            if let Some(more) = more {
                lines = lines.child(more);
            }
            column = column.child(lines);
        }
        column
    }
}

/// The chevron of a row that opens, turning a quarter when open.
fn chevron(m: &Looks, open: bool) -> El {
    let c = m.part(Node::new(&["span", "iro-list-item-chevron"]).flag("data-open", open));
    let turn = c
        .rest
        .get("rotate")
        .and_then(|r| r.strip_suffix("deg")?.trim().parse::<f32>().ok());
    let size = c.rest.font_size();
    decorate(row(), &c)
        .items_center()
        .justify_center()
        .child(glyph(
            &c,
            &["svg", "iro-icon", "iro-glyph"],
            &icons::CHEVRON_RIGHT,
            size,
        ))
        .rotate(turn.unwrap_or(0.0).to_radians())
        .rotate_motion(anim(transition(&c.rest, "rotate")))
        .a11y_hidden()
}

/// The hairline over a row that follows another (`::before`), hidden where the style hides it beside a picked or
/// lit row.
fn hairline(l: &Looks) -> El {
    let before = |c: &Rc<Computed>| c.child(c.node().pseudo("before"));
    let (rest, hover) = (before(&l.rest), before(&l.hover));
    let px = |p: &str| rest.length(p, 0.0);
    let top = px("top").unwrap_or(-3.0);
    let mut line = el()
        .h(px("height").unwrap_or(1.0))
        .fill(ink(&rest, "background-color"))
        .pin(px("left"), Some(top), px("right"), None);
    let (o, lit) = (
        rest.number("opacity").unwrap_or(1.0),
        hover.number("opacity").unwrap_or(1.0),
    );
    // shortcut: the line doesn't hide while the row before it is under the pointer, only when it's picked; hide it
    // then too once Rune lights a part from its sibling's hover.
    if lit != o {
        line = line.opacity(1.0).group_opacity(o, lit);
    } else if o < 1.0 {
        line = line.opacity(o);
    }
    line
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
