//! The state of the content pages: DataTable, Pagination, ListItem, Timeline, PickerField, SyntaxText, SyntaxEditor, FloatingBar, Spinner, Tooltip. What's done in one column shows in all of them.

use iro_ui::rune::Tx;

#[derive(Default)]
pub struct State {}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
