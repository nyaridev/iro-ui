//! FloatingBar: the bar that floats at the bottom of the window while things are picked, so the list never moves
//! under the pointer between clicks: a count, then its buttons. `inline` keeps it where it's placed. Mirrors
//! `web/src/components/floating-bar/FloatingBar.tsx`.
//! shortcut: floating, it shows at once, without clean's rise into focus (keyframes the cascade doesn't read yet);
//! play it once it does.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, row};

use crate::Within;
use crate::paint::{Looks, decorate};

/// A raised bar at the bottom middle of the window, or in place with `inline`:
/// `FloatingBar::new().inline(true).build(look, layer, |c| vec![…])`.
#[derive(Default)]
pub struct FloatingBar {
    inline: bool,
    label: Option<String>,
}

impl FloatingBar {
    pub fn new() -> FloatingBar {
        FloatingBar::default()
    }

    /// Stay in place instead of floating at the bottom of the window.
    pub fn inline(mut self, on: bool) -> FloatingBar {
        self.inline = on;
        self
    }

    /// What the bar is for, for screen readers ("Picked images").
    pub fn label(mut self, l: impl Into<String>) -> FloatingBar {
        self.label = Some(l.into());
        self
    }

    /// The bar holding what `content` gives: in place when inline (returned), else in `layer` (and `None`).
    pub fn build(
        self,
        within: &impl Within,
        layer: &mut Vec<El>,
        content: impl FnOnce(&Rc<Computed>) -> Vec<El>,
    ) -> Option<El> {
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-floating-bar"]).flag("data-inline", self.inline),
        );
        let mut bar = decorate(row(), &l).flex_wrap().children(content(&l.rest));
        // Clean's `border-radius: calc(…)` stays one value in the cascade, not four corners.
        if let Some(r) = l.rest.length("border-radius", 0.0) {
            bar = bar.radius(r);
        }
        if let Some(label) = self.label {
            bar = bar.role("toolbar").label(label);
        }
        if self.inline {
            return Some(bar);
        }
        // Fixed at the window's bottom middle: placed in a window-sized box, as a toast is.
        let bottom = l.rest.length("bottom", 0.0).unwrap_or(20.0);
        layer.push(
            row()
                .absolute(0.0, 0.0)
                .w_full()
                .h_full()
                .items_end()
                .justify_center()
                .pb(bottom)
                .px(16.0)
                .child(bar),
        );
        None
    }
}
