//! A placeholder page until the first components arrive (R4).

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, div, px};

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, _: &mut App) -> AnyElement {
    div()
        .flex()
        .flex_col()
        .gap(px(8.))
        .child(div().text_size(px(20.)).child("iro-ui"))
        .child("The Rust Design Lab. Components arrive from R4; tokens and icons from R2 and R3.")
        .into_any_element()
}
