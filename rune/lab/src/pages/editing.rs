//! The state of the editing pages: CropBox, ImageFramer, MaskPainter, SpeechInput. What's done in one column shows in all of them.

use iro_ui::headless::NumberFieldState;
use iro_ui::rune::{Color, El, Pixels, Shape, TextEdit, Tx, el};
use iro_ui::{CropBoxState, CropRect, ImageFrame, ImageFramerState, MaskPainterState};

use crate::MAX_COLUMNS;

pub struct State {
    // CropBox: the crop, its shape ("free" or "square"), the smallest width and height, and each column's two boxes
    // and two fields
    pub rect: CropRect,
    pub shape: String,
    pub min: [Option<f64>; 2],
    pub crops: Vec<CropBoxState>,
    pub typing: Vec<NumberFieldState>,
    // ImageFramer: the frame, the canvas ("wide" or "tall"), and each column's framer
    pub frame: ImageFrame,
    pub canvas: String,
    pub framers: Vec<ImageFramerState>,
    // MaskPainter: the mask and its view (one for every column), whether anything is painted, and the last saved mask
    pub mask: MaskPainterState,
    pub painted: bool,
    pub saved: Option<Pixels>,
    // SpeechInput: each column's notes, the height picked with their grip, and whether each of the page's four
    // microphones listens
    pub notes: Vec<TextEdit>,
    pub notes_height: Option<f32>,
    pub listening: [bool; 4],
}

impl Default for State {
    fn default() -> State {
        State {
            rect: CropRect::new(56.0, 80.0, 400.0, 400.0),
            shape: "free".into(),
            min: [Some(384.0), Some(448.0)],
            crops: vec![CropBoxState::default(); MAX_COLUMNS * 2],
            typing: (0..MAX_COLUMNS * 2).map(|_| NumberFieldState::default()).collect(),
            frame: ImageFrame::default(),
            canvas: "wide".into(),
            framers: vec![ImageFramerState::default(); MAX_COLUMNS],
            mask: MaskPainterState::new(SAMPLE_SIZE[0] as usize, SAMPLE_SIZE[1] as usize),
            painted: false,
            saved: None,
            notes: (0..MAX_COLUMNS).map(|_| TextEdit::default()).collect(),
            notes_height: None,
            listening: [false; 4],
        }
    }
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(_s: &mut State, _clock: f64, _tx: &mut Tx) -> bool {
    false
}

/// The pictures' size: the sample's.
pub const SAMPLE_SIZE: [f32; 2] = [512.0, 640.0];

/// The pages' sample: a dusk scene with a moon (`SAMPLE` in `CropBox.lab.tsx`; data, not UI color), stretched to the
/// element it fills.
/// shortcut: drawn as a shape here, where the web shows it as an `<img>`; take Image once it comes over.
pub fn sample() -> El {
    let shape = Shape::new()
        .rect([0.0, 0.0, 512.0, 640.0], Color::srgb(0x28324f))
        .fill_svg(
            "M250 200 A80 80 0 1 0 410 200 A80 80 0 1 0 250 200 Z",
            Color::srgb(0xfde7a8),
        )
        .fill_svg("M0 480 Q256 360 512 480 V640 H0 Z", Color::srgb(0x141a2c))
        .view_box(512.0, 640.0);
    el().shape(shape)
}
