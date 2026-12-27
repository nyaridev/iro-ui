//! Badge: a small label that marks something's kind or state. Pair a status tone with a word, never color alone.
//! Mirrors `web/src/components/badge/Badge.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Icon, el, row, text};

use super::glyph;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// The badge's tint; `Neutral` by default.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum BadgeTone {
    #[default]
    Neutral,
    Accent,
    Success,
    Warning,
    Danger,
    Info,
    Action,
}

impl BadgeTone {
    fn name(self) -> &'static str {
        match self {
            BadgeTone::Neutral => "neutral",
            BadgeTone::Accent => "accent",
            BadgeTone::Success => "success",
            BadgeTone::Warning => "warning",
            BadgeTone::Danger => "danger",
            BadgeTone::Info => "info",
            BadgeTone::Action => "action",
        }
    }
}

/// A small tinted label.
pub struct Badge {
    label: String,
    tone: BadgeTone,
    icon: Option<&'static Icon>,
}

impl Badge {
    pub fn new(label: impl Into<String>) -> Badge {
        Badge {
            label: label.into(),
            tone: BadgeTone::default(),
            icon: None,
        }
    }

    pub fn tone(mut self, t: BadgeTone) -> Badge {
        self.tone = t;
        self
    }

    /// An icon before the text, in the tone's color.
    pub fn icon(mut self, i: &'static Icon) -> Badge {
        self.icon = Some(i);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        badge(within.computed(), &self.label, self.tone, self.icon)
    }
}

/// A badge inside `parent` (a tab's count, a chip's).
pub(crate) fn badge(parent: &Rc<Computed>, label: &str, tone: BadgeTone, icon: Option<&'static Icon>) -> El {
    let svg = Node::new(&["svg", "iro-icon", "iro-glyph"]);
    let mut node = Node::new(&["span", "iro-badge"]).attr("data-tone", Some(tone.name()));
    if icon.is_some() {
        node = node.has(svg);
    }
    let l = Looks::shown(parent, node);
    let mut e = decorate(row(), &l);
    // A style's mark before the word (clean's status dot).
    let before = Looks::of(&l.rest, l.rest.node().pseudo("before"));
    if before.rest.get("content").is_some() {
        e = e.child(decorate(el(), &before));
    }
    if let Some(i) = icon {
        e = e.child(glyph(&l, &["svg", "iro-icon", "iro-glyph"], i, 12.0));
    }
    e.child(text(label.to_string()).font(font(&l.rest)).color(ink(&l.rest, "color")))
}
