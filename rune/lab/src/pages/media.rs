//! The state of the media pages: Image, ImageStrip, PlaceholderArt, ImageCarousel, ImageCompare, FallbackFace, MediaCard. What's done in one column shows in all of them.

use std::collections::HashMap;

use iro_ui::rune::Tx;
use iro_ui::{ImageCarouselState, ImageCompareDialogState, ImageCompareMode, ImageCompareState, ImageStripState};

pub struct State {
    // Image
    /// The waiting picture has been loaded.
    pub load: bool,
    // ImageStrip
    /// The long strip's picture and the short one's.
    pub strip: usize,
    pub looped: usize,
    /// Each strip's scroll, by column and which strip: every column scrolls its own.
    pub strips: HashMap<(usize, u8), ImageStripState>,
    // ImageCarousel
    /// Each column's carousel: its picture, what was clicked open and its strip's scroll.
    pub carousels: HashMap<usize, ImageCarouselState>,
    // ImageCompare
    /// The page's box: its way (the slider first) and where its line is; and the dialog's.
    pub compare: ImageCompareState,
    pub compare_mode: ImageCompareMode,
    pub compare_dialog: ImageCompareDialogState,
}

impl Default for State {
    fn default() -> State {
        State {
            load: false,
            strip: 3,
            looped: 0,
            strips: HashMap::new(),
            carousels: HashMap::new(),
            compare: ImageCompareState::default(),
            compare_mode: ImageCompareMode::Slider,
            compare_dialog: ImageCompareDialogState::default(),
        }
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
