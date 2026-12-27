//! CountBubble: a small count in a bubble (unread, failed, waiting). Past `max` it reads "99+"; at zero it isn't
//! drawn. Mirrors `web/src/components/count-bubble/CountBubble.tsx`.

use iro_style::Node;
use rune::{El, row, text};

use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A count bubble: `CountBubble::new(3)`.
pub struct CountBubble {
    count: i64,
    max: i64,
    accent: bool,
    corner: bool,
}

impl CountBubble {
    pub fn new(count: i64) -> CountBubble {
        CountBubble {
            count,
            max: 99,
            accent: false,
            corner: false,
        }
    }

    /// The largest number shown before "+" (default 99).
    pub fn max(mut self, max: i64) -> CountBubble {
        self.max = max;
        self
    }

    /// The accent tone, for plain counts; danger (the default) is for things that need a look.
    pub fn accent(mut self, on: bool) -> CountBubble {
        self.accent = on;
        self
    }

    /// Sits on the top-right corner of what holds it: put both in a `stack()`, the bubble last.
    pub fn corner(mut self, on: bool) -> CountBubble {
        self.corner = on;
        self
    }

    /// Nothing when the count is zero or less.
    pub fn build(self, within: &impl Within) -> Option<El> {
        if self.count <= 0 {
            return None;
        }
        let node = Node::new(&["span", "iro-count-bubble"])
            .attr("data-tone", Some(if self.accent { "accent" } else { "danger" }))
            .flag("data-corner", self.corner);
        let l = Looks::shown(within.computed(), node);
        let shown = if self.count > self.max {
            format!("{}+", self.max)
        } else {
            self.count.to_string()
        };
        let mut e = decorate(row(), &l).child(text(shown).font(font(&l.rest)).color(ink(&l.rest, "color")));
        if self.corner {
            let at = |side| l.rest.length(side, 0.0);
            e = e.pin(None, at("top"), at("right"), None).paint_order(1);
        }
        Some(e)
    }
}
