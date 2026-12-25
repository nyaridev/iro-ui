//! The state of the media pages: Image, ImageStrip, PlaceholderArt, ImageCarousel, ImageCompare, FallbackFace, MediaCard. What's done in one column shows in all of them.

use iro_ui::rune::Tx;

#[derive(Default)]
pub struct State {
    // Image
    /// The waiting picture has been loaded.
    pub load: bool,
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}
