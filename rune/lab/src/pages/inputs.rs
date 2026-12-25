//! The state of the input pages: NumberField, ScrubField, ButtonGroup, MultiSegmented, InlineInput, CopyButton,
//! OtpField, ColorPicker, DropZone and WindowDrop. What's done in one column shows in all of them; what each column
//! types into is its own.

use iro_ui::headless::NumberFieldState;
use iro_ui::{ScrubState, Style};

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
        }
    }
}
