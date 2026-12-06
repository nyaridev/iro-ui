//! The Divider page: a divider across a stack and between items in a row, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::Divider;
use iro_ui::divider::Orientation;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, px};

use super::kit::{row, stack};

// ── Constants ─────────────────────────────
const WIDTH: f32 = 360.;
const ROW_HEIGHT: f32 = 24.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, _: &mut App) -> AnyElement {
    let vertical = || Divider::new().orientation(Orientation::Vertical);
    stack()
        .items_stretch()
        .w(px(WIDTH))
        .child("Above")
        .child(Divider::new())
        .child("Below")
        .child(
            row()
                .h(px(ROW_HEIGHT))
                .child("Left")
                .child(vertical())
                .child("Middle")
                .child(vertical())
                .child("Right"),
        )
        .into_any_element()
}
