//! The state of the chooser pages: SingleSelect, MultiSelect, NativeSelect, TagInput, Autocomplete, Calendar,
//! DatePicker, RangeCalendar and TimeField.

use iro_ui::AutocompleteState;
use iro_ui::headless::{ComboboxState, DatePickerState, SelectState, TimeFieldState};
use iro_ui::paint;
use iro_ui::rune::{El, TextEdit, text};
use iro_ui::style::Look;

use super::{autocomplete, calendar, date_picker, multi_select, native_select, single_select, tag_input, time_field};

pub struct State {
    // SingleSelect: each column's open states, and the picks.
    pub singles: Vec<SelectState>,
    pub kind: Option<String>,
    pub sort: Option<String>,
    pub view: Option<String>,
    pub sized: Option<String>,
    // MultiSelect
    pub multis: Vec<ComboboxState>,
    pub types: Vec<String>,
    pub languages: Vec<String>,
    pub kinds: Vec<String>,
    // NativeSelect
    pub natives: Vec<SelectState>,
    pub country: String,
    pub zone: String,
    // TagInput: the text being typed in each field, and the tags.
    pub tag_edits: Vec<Vec<TextEdit>>,
    pub tags: Vec<String>,
    pub emails: Vec<String>,
    pub topics: Vec<String>,
    pub archived: Vec<String>,
    // Autocomplete: each column's fields.
    pub autos: Vec<AutocompleteState>,
    // Calendar and RangeCalendar: each column's.
    pub calendars: Vec<DatePickerState>,
    pub ranges: Vec<DatePickerState>,
    // DatePicker: each column's calendars, and whether each is open.
    pub dates: Vec<DatePickerState>,
    pub dates_open: Vec<bool>,
    // TimeField: each column's fields, and whether each list is open.
    pub times: Vec<TimeFieldState>,
    pub times_open: Vec<bool>,
}

/// The Lab's `h3` (`lab/kit.css`): small muted capitals, 24 above and 8 below.
pub fn h3(look: &Look, words: &str) -> El {
    let root = look.root();
    let mut style = paint::font(root);
    style.size = root.length("--iro-text-xs", 0.0).unwrap_or(12.0);
    // The browser draws an `h3` bold.
    style.weight = 700.0;
    // `line-height: normal`, which Geist sets at one and a half.
    style.line_height = style.size * 1.5;
    style.tracking = style.size * 0.08;
    text(words.to_uppercase())
        .font(style)
        .color(paint::ink(root, "--iro-fg-3"))
        .mt(24.0)
        .mb(8.0)
}

/// One open state for each of a page's `count` controls in every column.
fn each<T: Default>(count: usize) -> Vec<T> {
    (0..count * crate::MAX_COLUMNS).map(|_| T::default()).collect()
}

fn strings(v: &[&str]) -> Vec<String> {
    v.iter().map(|s| s.to_string()).collect()
}

impl Default for State {
    fn default() -> State {
        State {
            singles: each(single_select::COUNT),
            kind: Some("all".into()),
            sort: None,
            view: Some("grid".into()),
            sized: Some("images".into()),
            multis: each(multi_select::COUNT),
            types: strings(&["jpeg", "png"]),
            languages: strings(&["en", "ja"]),
            kinds: Vec::new(),
            natives: each(native_select::COUNT),
            country: "pt".into(),
            zone: "cet".into(),
            tag_edits: (0..crate::MAX_COLUMNS)
                .map(|_| vec![TextEdit::default(); tag_input::COUNT])
                .collect(),
            tags: strings(&["design", "research", "q4"]),
            emails: Vec::new(),
            topics: strings(&["ui", "docs"]),
            archived: strings(&["archived"]),
            autos: each(autocomplete::COUNT),
            calendars: (0..crate::MAX_COLUMNS).flat_map(|_| calendar::calendars()).collect(),
            ranges: (0..crate::MAX_COLUMNS).flat_map(|_| calendar::ranges()).collect(),
            dates: (0..crate::MAX_COLUMNS).flat_map(|_| date_picker::pickers()).collect(),
            dates_open: each(date_picker::COUNT),
            times: (0..crate::MAX_COLUMNS).flat_map(|_| time_field::fields()).collect(),
            times_open: each(time_field::COUNT),
        }
    }
}
