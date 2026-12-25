//! The state of the chat pages: Prose, Citation, Sources, Message, Attachment, BranchPicker, Conversation, PromptInput, Suggestions, Marker. What's done in one column shows in all of them.

use iro_ui::HoverCardState;
use iro_ui::rune::{TextEdit, Tx};

pub struct State {
    /// Each column's citation cards: Citation's two, then Sources' two.
    pub cards: Vec<[HoverCardState; 4]>,
    /// Sources: whether the folded one and the open one are open.
    pub sources: [bool; 2],
    /// BranchPicker: the version the message shows, and the picker kept at its first.
    pub versions: [usize; 2],
    /// Conversation: how many messages it holds, and whether each column's reader has scrolled up from the newest.
    pub messages: usize,
    pub away: [bool; crate::MAX_COLUMNS],
    /// PromptInput: each column's two boxes, what was sent, whether notes.md is still attached, the mode, and
    /// whether the second box's answer streams.
    pub prompts: Vec<[TextEdit; 2]>,
    pub sent: Vec<String>,
    pub notes: bool,
    pub mode: String,
    pub answering: bool,
    /// Suggestions: the text last picked.
    pub picked: String,
    /// Attachment: which of the removable files are still there.
    pub files: [bool; 3],
}

impl Default for State {
    fn default() -> State {
        State {
            cards: vec![Default::default(); crate::MAX_COLUMNS],
            sources: [false, true],
            files: [true; 3],
            picked: String::new(),
            prompts: (0..crate::MAX_COLUMNS)
                .map(|_| [TextEdit::new(""), TextEdit::new("And the costs?")])
                .collect(),
            sent: Vec::new(),
            notes: true,
            mode: "ask".into(),
            answering: true,
            messages: 4,
            away: [false; crate::MAX_COLUMNS],
            versions: [2, 0],
        }
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
