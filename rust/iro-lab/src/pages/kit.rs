//! The web Lab's page helpers (`lab/kit.css`): a stack of rows, a wrapping row, and a quiet hint line.

// ── Dependencies ──────────────────────────
use iro_ui::IroExt;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{App, Div, SharedString, div, px};

// ── Constants ─────────────────────────────
/// `.lab-stack` and `.lab-row`'s gap.
const GAP: f32 = 12.;

// ── Public API ────────────────────────────
/// `.lab-stack`: rows one under another, each as wide as its content.
pub fn stack() -> Div {
    div().flex().flex_col().items_start().gap(px(GAP))
}

/// `.lab-row`: items side by side, wrapping, centered on one line.
pub fn row() -> Div {
    div().flex().flex_wrap().items_center().gap(px(GAP))
}

/// `.lab-hint`: a quiet line naming the rows under it.
pub fn hint(text: impl Into<SharedString>, cx: &App) -> Div {
    let tokens = cx.tokens();
    // A paragraph on the web: 1em margins above and below.
    div()
        .my(tokens.text_2xs)
        .text_color(tokens.fg_3)
        .text_size(tokens.text_2xs)
        .child(text.into())
}
