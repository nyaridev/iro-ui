//! Marker: a line across the conversation with a label in the middle: a checkpoint to go back to, "Earlier messages
//! summarized", a new day. It can carry an action (Restore). Mirrors `web/src/components/marker/Marker.tsx`.
//! shortcut: a new one shows at once; its label's fade and its lines drawing outward (`iro-marker-draw`, keyframes
//! the cascade doesn't read) wait until the cascade reads keyframes.

use iro_style::Node;
use rune::{El, Icon, el, row, text};

use super::{Button, glyph};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A labelled line across a conversation: `Marker::new("Checkpoint").icon(&icons::FLAG).action(button)`.
pub struct Marker {
    label: String,
    icon: Option<&'static Icon>,
    action: Option<Button>,
}

impl Marker {
    pub fn new(label: impl Into<String>) -> Marker {
        Marker {
            label: label.into(),
            icon: None,
            action: None,
        }
    }

    /// Before the label.
    pub fn icon(mut self, i: &'static Icon) -> Marker {
        self.icon = Some(i);
        self
    }

    /// After the label: a small ghost button.
    pub fn action(mut self, b: Button) -> Marker {
        self.action = Some(b);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["div", "iro-marker"]);
        let l = Looks::of(within.computed(), node.clone());
        let line = |side| decorate(el(), &Looks::of(&l.rest, node.clone().pseudo(side))).min_w(0.0);
        let label = l.part(Node::new(&["span", "iro-marker-label"]));
        let mut words = decorate(row(), &label);
        if let Some(icon) = self.icon {
            words = words.child(glyph(&label, &["svg", "iro-icon"], icon, 14.0));
        }
        words = words.child(
            text(self.label)
                .font(font(&label.rest))
                .color(ink(&label.rest, "color"))
                .single_line(),
        );
        // Built inside the label, where clean pulls a ghost button's padding back to its words.
        if let Some(b) = self.action {
            words = words.child(b.build(&label.rest));
        }
        decorate(row(), &l)
            .child(line("before"))
            .child(words)
            .child(line("after"))
    }
}
