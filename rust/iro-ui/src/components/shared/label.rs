//! The text beside a checkbox or radio (its label and a muted line under it) and how far the box drops to center on
//! the label's first line.

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{Div, Pixels, SharedString, div, px};

use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
/// The box height the first line centers on, `calc((1lh - 16px) / 2)` in checkbox.css and radio-group.css, kept
/// even where the box is larger.
const ALIGN_BOX: f32 = 16.;

// ── Public API ────────────────────────────
/// The box's top margin in a row of `text-sm` at the style's leading.
pub(crate) fn box_drop(t: &Tokens) -> Pixels {
    (t.text_sm * t.leading - px(ALIGN_BOX)) / 2.
}

/// The label, with `description` under it in `fg-3` at `text-xs`.
pub(crate) fn label_text(
    label: SharedString,
    description: Option<SharedString>,
    t: &Tokens,
) -> Div {
    div()
        .flex()
        .flex_col()
        .child(label)
        .when_some(description, |text, description| {
            text.child(
                div()
                    .text_color(t.fg_3)
                    .text_size(t.text_xs)
                    .child(description),
            )
        })
}
