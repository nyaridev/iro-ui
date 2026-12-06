//! The Spinner page: the spinner at a few text sizes and colors, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Hsla, Pixels, Window, div};
use iro_ui::{IroExt, Spinner};

use super::kit::row;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let t = cx.tokens();
    let sized = |size: Pixels, color: Hsla| {
        div()
            .text_size(size)
            .text_color(color)
            .child(Spinner::new().label("Loading"))
    };
    row()
        .child(sized(t.text_xs, t.fg))
        .child(sized(t.text_sm, t.fg))
        .child(sized(t.text_xl, t.accent_ink))
        .child(sized(t.text_3xl, t.fg_3))
        .into_any_element()
}
