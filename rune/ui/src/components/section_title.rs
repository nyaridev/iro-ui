//! SectionTitle: the small heading above a group of settings or a list, with an optional icon before it and actions
//! at its end. Mirrors `web/src/components/section-title/SectionTitle.tsx`.

use iro_style::{Computed, Node};
use rune::{El, Icon, TextCase, row, text};

use super::{Button, glyph};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A section's heading row: `SectionTitle::new("History")`.
pub struct SectionTitle {
    label: String,
    icon: Option<&'static Icon>,
    level: u8,
    actions: Vec<Button>,
}

impl SectionTitle {
    pub fn new(label: impl Into<String>) -> SectionTitle {
        SectionTitle {
            label: label.into(),
            icon: None,
            level: 3,
            actions: Vec::new(),
        }
    }

    pub fn icon(mut self, i: &'static Icon) -> SectionTitle {
        self.icon = Some(i);
        self
    }

    /// The heading level (default 3), for screen readers.
    pub fn level(mut self, level: u8) -> SectionTitle {
        self.level = level.clamp(2, 4);
        self
    }

    /// Buttons at the end of the row ("Reset"), in its look and numbered among its children, so the style can line
    /// the last one up with the content's end.
    pub fn actions(mut self, buttons: impl IntoIterator<Item = Button>) -> SectionTitle {
        self.actions.extend(buttons);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-section-title"]));
        let mut e = decorate(row(), &l);
        if let Some(i) = self.icon {
            let wrap = l.part(Node::new(&["span", "iro-section-title-icon"]));
            e = e.child(decorate(row(), &wrap).child(glyph(&wrap, &["svg", "iro-icon", "iro-glyph"], i, 14.0)));
        }
        let tag = ["h2", "h3", "h4"][usize::from(self.level - 2)];
        let h = Looks::of(&l.rest, Node::new(&[tag, "iro-section-title-text"]));
        e = e.child(decorate(row(), &h).child(words(&h.rest, &self.label)).role("heading"));
        let first = usize::from(self.icon.is_some()) + 1;
        let n = first + self.actions.len();
        for (i, b) in self.actions.into_iter().enumerate() {
            e = e.child(b.nth(first + i, n).build(&l.rest));
        }
        e
    }
}

/// Text in its look's font and color, capitalized as `text-transform` asks.
pub(crate) fn words(c: &Computed, s: &str) -> El {
    let t = text(s.to_string()).font(font(c)).color(ink(c, "color"));
    if c.is("text-transform", "uppercase") {
        t.text_case(TextCase::Uppercase)
    } else {
        t
    }
}
