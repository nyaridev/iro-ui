//! The state of the input pages: NumberField, ScrubField, ButtonGroup, MultiSegmented, InlineInput, CopyButton,
//! OtpField, ColorPicker, DropZone and WindowDrop. What's done in one column shows in all of them; what each column
//! types into is its own.

use iro_ui::headless::NumberFieldState;
use iro_ui::rune::TextEdit;
use iro_ui::{CopyState, ScrubState, Style};

/// The NumberField page's numbers, in the order it shows them.
pub const NUMBERS: [Option<f64>; 8] = [
    Some(1024.0),
    Some(0.0001),
    Some(1.0),
    Some(28.0),
    Some(7.5),
    Some(0.35),
    Some(0.0),
    Some(8.0),
];

/// The InlineInput page's texts: the box's lines and its disabled one, the name its title and bar share, the
/// title, and the page's lines.
pub const INLINE: [&str; 10] = [
    "silver cloak",
    "# a comment",
    "__colors__ armor",
    "disabled line",
    "Anime",
    "My project",
    "Buy groceries",
    "Call the dentist",
    "# a comment",
    "Disabled",
];
pub const INLINE_NAME: usize = 4;
pub const INLINE_TITLE: usize = 5;

/// How many ScrubFields the page shows.
pub const SCRUBS: usize = 6;

pub struct State {
    pub numbers: [Option<f64>; 8],
    /// Each column's typing in each number field: column × field.
    pub typing: Vec<NumberFieldState>,
    /// The ScrubField page's zoom, opacity, width and strength.
    pub scrubs: [f64; 4],
    /// Each column's typing in each scrub field: column × field.
    pub scrubbing: Vec<ScrubState>,
    /// The ButtonGroup page's view toggle, and its invite link.
    pub view: &'static str,
    pub invite: TextEdit,
    /// The CopyButton page's buttons, which show their check in every column.
    pub copies: [CopyState; 4],
    /// The MultiSegmented page's picks.
    pub kinds: Vec<String>,
    /// The InlineInput page's texts (`INLINE`).
    pub inline: Vec<TextEdit>,
}

impl Default for State {
    fn default() -> State {
        let columns = Style::ALL.len();
        State {
            numbers: NUMBERS,
            typing: (0..columns * NUMBERS.len())
                .map(|_| NumberFieldState::empty())
                .collect(),
            scrubs: [100.0, 0.35, 1024.0, 5.5],
            scrubbing: vec![ScrubState::default(); columns * SCRUBS],
            view: "list",
            invite: TextEdit::new("https://example.com/invite/7f3k"),
            copies: [CopyState::default(); 4],
            kinds: vec!["images".to_string()],
            inline: INLINE.map(TextEdit::new).to_vec(),
        }
    }
}

/// For the Lab's `poll`: ends what's timed on these pages; true when something changed.
pub fn poll(s: &mut State, clock: f64) -> bool {
    let mut changed = false;
    for c in &mut s.copies {
        changed |= c.poll(clock);
    }
    changed
}
