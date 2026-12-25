//! The state of the input pages: NumberField, ScrubField, ButtonGroup, MultiSegmented, InlineInput, CopyButton,
//! OtpField, ColorPicker, DropZone, WindowDrop and InheritField. What's done in one column shows in all of them; what each column
//! types into is its own.

use iro_ui::headless::NumberFieldState;
use iro_ui::rune::TextEdit;
use iro_ui::{ColorState, CopyState, DropState, OtpState, ScrubState, WindowDropState};

use super::drop_zone;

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
    pub invite: Vec<TextEdit>,
    /// The CopyButton page's buttons, which show their check in every column.
    pub copies: [CopyState; 4],
    /// The MultiSegmented page's picks.
    pub kinds: Vec<String>,
    /// The InlineInput page's texts (`INLINE`).
    pub inline: Vec<Vec<TextEdit>>,
    /// The InheritField page: whether Steps and Sampler have their own values, the steps with each column's typing
    /// in them, and the sampler.
    pub own: [bool; 2],
    pub steps: Option<f64>,
    pub steps_typing: Vec<NumberFieldState>,
    pub sampler: Vec<TextEdit>,
    /// The OtpField page's codes in each column, and the one last filled in there.
    pub otp: [[OtpState; 3]; 4],
    pub otp_done: [Option<String>; 4],
    /// The DropZone page's zones in each column, and the names of the files dropped last.
    pub drops: [[DropState; drop_zone::COUNT]; 4],
    pub dropped: Vec<String>,
    /// The WindowDrop page in each column: its drags, whether its button shows the overlay, and the files dropped last.
    pub windows: [WindowDropState; 4],
    pub window_open: [bool; 4],
    pub window_dropped: Vec<String>,
    /// The ColorPicker page: each column's three pickers, and the two colors picked.
    pub colors: [[ColorState; 3]; 4],
    pub label_color: String,
    pub accent_color: String,
}

impl Default for State {
    fn default() -> State {
        let columns = crate::MAX_COLUMNS;
        State {
            numbers: NUMBERS,
            typing: (0..columns * NUMBERS.len())
                .map(|_| NumberFieldState::empty())
                .collect(),
            scrubs: [100.0, 0.35, 1024.0, 5.5],
            scrubbing: vec![ScrubState::default(); columns * SCRUBS],
            view: "list",
            invite: (0..crate::MAX_COLUMNS)
                .map(|_| TextEdit::new("https://example.com/invite/7f3k"))
                .collect(),
            copies: [CopyState::default(); 4],
            kinds: vec!["images".to_string()],
            inline: (0..crate::MAX_COLUMNS)
                .map(|_| INLINE.map(TextEdit::new).to_vec())
                .collect(),
            own: [false, true],
            steps: Some(14.0),
            steps_typing: (0..columns).map(|_| NumberFieldState::empty()).collect(),
            sampler: (0..crate::MAX_COLUMNS).map(|_| TextEdit::new("Euler a")).collect(),
            otp: std::array::from_fn(|_| [OtpState::default(), OtpState::new("1234"), OtpState::default()]),
            otp_done: Default::default(),
            drops: Default::default(),
            dropped: Vec::new(),
            windows: Default::default(),
            window_open: [false; 4],
            window_dropped: Vec::new(),
            colors: Default::default(),
            label_color: "#2a78d6".into(),
            accent_color: "#6250d6".into(),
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
