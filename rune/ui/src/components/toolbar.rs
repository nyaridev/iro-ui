//! Toolbar: a row of tool buttons (an editor's bold and italic, a canvas's tools) that the keyboard reaches as one
//! stop: Tab enters, the arrow keys move between buttons. Its parts, ToolbarButton and the separator, live here
//! because they only work inside it. Mirrors `web/src/components/toolbar/Toolbar.tsx`.

use iro_style::Node;
use rune::{El, Icon, Orientation, Tx, col, el, row};

use super::{Button, IconButton, IconSize, Size, Variant};
use crate::Within;
use crate::paint::{Looks, decorate};

type Press = Box<dyn FnOnce(El) -> El>;

/// A button in a Toolbar: icon-only with a tooltip, or with text beside its icon.
pub struct ToolbarButton {
    key: String,
    icon: &'static Icon,
    label: String,
    text: Option<String>,
    active: bool,
    disabled: bool,
    press: Option<Press>,
}

impl ToolbarButton {
    /// `label` says what it does: the accessible name, and the tooltip of an icon-only button.
    pub fn new(key: impl Into<String>, icon: &'static Icon, label: impl Into<String>) -> ToolbarButton {
        ToolbarButton {
            key: key.into(),
            icon,
            label: label.into(),
            text: None,
            active: false,
            disabled: false,
            press: None,
        }
    }

    /// Text beside the icon; left out, the button is icon-only.
    pub fn text(mut self, t: impl Into<String>) -> ToolbarButton {
        self.text = Some(t.into());
        self
    }

    /// On, for toggles like bold.
    pub fn active(mut self, on: bool) -> ToolbarButton {
        self.active = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> ToolbarButton {
        self.disabled = on;
        self
    }

    pub fn on_press<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> ToolbarButton {
        self.press = Some(Box::new(move |e: El| {
            e.chain_on_press(move |s: &mut S, _: &mut Tx| f(s))
        }));
        self
    }

    fn build(self, bar: &Looks) -> El {
        // shortcut: a disabled tool leaves the arrow keys' reach (the web keeps it there, `aria-disabled`), and an
        // icon-only tool's tooltip leaves out its shortcut; keep them once IconButton can.
        let e = match self.text {
            Some(t) => Button::new(t)
                .key(self.key)
                .icon(self.icon)
                .size(Size::Sm)
                .variant(Variant::Ghost)
                .pressed(self.active)
                .disabled(self.disabled)
                .build(&bar.rest)
                .label(self.label),
            None => IconButton::new(self.icon, self.label)
                .key(self.key)
                .size(IconSize::Sm)
                .active(self.active)
                .disabled(self.disabled)
                .build(&bar.rest),
        };
        match self.press {
            Some(p) if !self.disabled => p(e),
            _ => e,
        }
    }
}

/// One part of a toolbar: a tool, or a line between groups of tools.
pub enum ToolbarItem {
    Button(ToolbarButton),
    Separator,
}

/// A row of tools reached as one keyboard stop.
pub struct Toolbar {
    label: String,
    vertical: bool,
    items: Vec<ToolbarItem>,
}

impl Toolbar {
    /// `label` says what the tools are for: "Text formatting".
    pub fn new(label: impl Into<String>) -> Toolbar {
        Toolbar {
            label: label.into(),
            vertical: false,
            items: Vec::new(),
        }
    }

    /// Stands it up: the tools run down, and ↑ ↓ move between them.
    pub fn vertical(mut self, on: bool) -> Toolbar {
        self.vertical = on;
        self
    }

    pub fn button(mut self, b: ToolbarButton) -> Toolbar {
        self.items.push(ToolbarItem::Button(b));
        self
    }

    pub fn separator(mut self) -> Toolbar {
        self.items.push(ToolbarItem::Separator);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let orientation = if self.vertical { "vertical" } else { "horizontal" };
        let bar = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-toolbar"]).attr("data-orientation", Some(orientation)),
        );
        let sep = bar.part(Node::new(&["div", "iro-toolbar-separator"]));
        let items = self.items.into_iter().map(|item| match item {
            ToolbarItem::Button(b) => b.build(&bar),
            ToolbarItem::Separator => {
                let line = decorate(el(), &sep).self_stretch().a11y_hidden();
                if self.vertical { line.h(1.0) } else { line.w(1.0) }
            }
        });
        let body = if self.vertical { col() } else { row().flex_wrap() };
        decorate(body, &bar)
            .items_center()
            .role("toolbar")
            .label(self.label)
            .orientation(if self.vertical {
                Orientation::Vertical
            } else {
                Orientation::Horizontal
            })
            .focus_group()
            .children(items)
    }
}
