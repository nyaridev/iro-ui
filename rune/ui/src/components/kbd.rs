//! Kbd: a keyboard key, for shortcuts in menus, tooltips and help text. Mirrors
//! `web/src/components/kbd/Kbd.tsx`.

use iro_style::Node;
use rune::{El, row, text};

use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A key cap: `Kbd::new("Ctrl")`.
pub struct Kbd {
    key: String,
    on_fill: bool,
}

impl Kbd {
    pub fn new(key: impl Into<String>) -> Kbd {
        Kbd {
            key: key.into(),
            on_fill: false,
        }
    }

    /// On a filled button (the main action): drawn in that button's text color.
    pub fn on_fill(mut self, on: bool) -> Kbd {
        self.on_fill = on;
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::shown(
            within.computed(),
            Node::new(&["kbd", "iro-kbd"]).flag("data-on-fill", self.on_fill),
        );
        decorate(row(), &l).child(text(self.key).font(font(&l.rest)).color(ink(&l.rest, "color")))
    }
}
