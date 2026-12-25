//! What the foundation pages remember between frames, and the figure they all draw: a sample over its name and what
//! it's for (`kit.css`'s `lab-token`).

use std::collections::HashMap;

use iro_ui::Node;
use iro_ui::rune::{El, TextEdit, col};
use iro_ui::style::Look;

use super::display::words;

/// The foundation pages' state.
pub struct State {
    /// The sample under the pointer, by key: a motion track whose dot it sends across, a button it lifts.
    pub hovered: Option<String>,
    /// The Base page's plain input, one per column.
    pub plain: Vec<TextEdit>,
    /// How many times each Motion page demo has been replayed, by key: a new count plays it again.
    pub rounds: HashMap<String, u32>,
}

impl Default for State {
    fn default() -> State {
        State {
            hovered: None,
            plain: (0..crate::MAX_COLUMNS).map(|_| TextEdit::new("")).collect(),
            rounds: HashMap::new(),
        }
    }
}

/// A `figure.lab-token`: `visual`, then its name in code and what it's for, small and muted.
pub fn figure(look: &Look, visual: El, name: &str, about: &str) -> El {
    let caption = look
        .root()
        .child(Node::new(&["figure", "lab-token"]))
        .child(Node::new(&["figcaption"]));
    let code = caption.child(Node::new(&["code"]));
    let small = caption.child(Node::new(&["small"]));
    col().min_w(0.0).child(visual).child(
        col()
            .mt(caption.length("margin-top", 0.0).unwrap_or(4.0))
            .child(words(&code, name).wrap())
            .child(words(&small, about).wrap()),
    )
}
