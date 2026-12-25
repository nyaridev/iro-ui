//! The state of the content pages: DataTable, Pagination, ListItem, Timeline, PickerField, SyntaxText, SyntaxEditor, FloatingBar, Spinner, Tooltip. What's done in one column shows in all of them.

use iro_ui::rune::{TextEdit, Tx};

use super::syntax_editor;

pub struct State {
    // SyntaxEditor: each column's prompt (Rune routes focus by an edit's identity), the box's height, the submits
    pub prompts: Vec<TextEdit>,
    pub prompt_height: Option<f32>,
    pub submitted: usize,
    // PickerField: how many times one was pressed
    pub opened: usize,
}

impl Default for State {
    fn default() -> State {
        State {
            prompts: (0..crate::MAX_COLUMNS)
                .map(|_| TextEdit::new(syntax_editor::SAMPLE).with_return_inserts_newline(true))
                .collect(),
            prompt_height: Some(syntax_editor::HEIGHT),
            submitted: 0,
            opened: 0,
        }
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
