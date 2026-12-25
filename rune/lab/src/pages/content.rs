//! The state of the content pages: DataTable, Pagination, ListItem, Timeline, PickerField, SyntaxText, SyntaxEditor, FloatingBar, Spinner, Tooltip. What's done in one column shows in all of them.

use iro_ui::headless::ComboboxState;
use iro_ui::rune::{TextEdit, Tx};
use iro_ui::{DataTableSort, SortDirection};

use super::{data_table, list_item, syntax_editor};

pub struct State {
    // SyntaxEditor: each column's prompt (Rune routes focus by an edit's identity), the box's height, the submits
    pub prompts: Vec<TextEdit>,
    pub prompt_height: Option<f32>,
    pub submitted: usize,
    // PickerField: how many times one was pressed
    pub opened: usize,
    // ListItem: the two switches, the picked file, the open project and the picked tag
    pub notify: bool,
    pub quiet: bool,
    pub file: String,
    pub open: Option<String>,
    pub tag: Option<String>,
    // Pagination: the long list's page and size, the short list's page; each column's two rows-per-page selects
    // (Pagination's at `c * 2`, DataTable's at `c * 2 + 1`)
    pub page: usize,
    pub page_size: usize,
    pub short: usize,
    pub size_opens: Vec<ComboboxState>,
    // DataTable: the services' sort, picks, page and page size; the open jobs; the small table's sort
    pub services_sort: Option<DataTableSort>,
    pub picked: Vec<String>,
    pub table_page: usize,
    pub table_size: usize,
    pub jobs_open: Vec<String>,
    pub small_sort: Option<DataTableSort>,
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
            notify: true,
            quiet: false,
            file: list_item::FILES[0].into(),
            open: Some("Harbor".into()),
            tag: None,
            page: 12,
            page_size: 10,
            short: 1,
            size_opens: (0..crate::MAX_COLUMNS * 2).map(|_| ComboboxState::default()).collect(),
            services_sort: data_table::first_sort(),
            picked: vec!["SVC-2048".into()],
            table_page: 1,
            table_size: 5,
            jobs_open: vec!["nightly-import".into(), "run-49".into()],
            small_sort: Some(DataTableSort::new("name", SortDirection::Asc)),
        }
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
