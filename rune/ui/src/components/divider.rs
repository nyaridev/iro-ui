//! Divider: a hairline between groups, across or (`vertical`) between items in a row. Mirrors
//! `web/src/components/divider/Divider.tsx` (Base UI's separator).

use iro_style::Node;
use rune::{El, el};

use crate::Within;
use crate::paint::{Looks, decorate};

/// A 1 px line in the style's line color.
pub struct Divider {
    vertical: bool,
}

impl Divider {
    pub fn new() -> Divider {
        Divider { vertical: false }
    }

    /// Between items in a row, as tall as the row.
    pub fn vertical() -> Divider {
        Divider { vertical: true }
    }

    pub fn build(self, within: &impl Within) -> El {
        let vertical = self.vertical;
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-divider"]).attr(
                "data-orientation",
                Some(if vertical { "vertical" } else { "horizontal" }),
            ),
        );
        // `align-self: stretch` with `flex: none`: across its column, or as tall as its row.
        decorate(el(), &l)
            .self_stretch()
            .role("separator")
            .orientation(if vertical {
                rune::Orientation::Vertical
            } else {
                rune::Orientation::Horizontal
            })
    }
}

impl Default for Divider {
    fn default() -> Divider {
        Divider::new()
    }
}
