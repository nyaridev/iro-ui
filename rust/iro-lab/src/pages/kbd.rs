//! The Kbd page: single keys, caps on the action fill, and a shortcut in a sentence, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, div, px};
use iro_ui::{IroExt, Kbd};

use super::kit::{row, stack};

// ── Constants ─────────────────────────────
/// The fill's gap and padding on the web page.
const FILL_GAP: f32 = 4.;
const FILL_PAD_Y: f32 = 4.;
const FILL_PAD_X: f32 = 8.;
/// The space between words in the sentence's row.
const WORD_GAP: f32 = 4.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let t = cx.tokens();
    let on_fill = div()
        .flex()
        .gap(px(FILL_GAP))
        .py(px(FILL_PAD_Y))
        .px(px(FILL_PAD_X))
        .text_color(t.on_action)
        .bg(t.action)
        .rounded(t.radius_md)
        .child(Kbd::new("Ctrl").on_fill(true))
        .child(Kbd::new("Enter").on_fill(true));
    stack()
        .child(
            row()
                .child(Kbd::new("Ctrl"))
                .child(Kbd::new("Enter"))
                .child(on_fill),
        )
        .child(row().children(["Esc", "Enter", "↑", "K"].map(Kbd::new)))
        .child(
            div()
                .flex()
                .items_center()
                .gap(px(WORD_GAP))
                .child("Open the palette with")
                .child(Kbd::new("Ctrl"))
                .child(Kbd::new("K"))
                .child("."),
        )
        .into_any_element()
}
