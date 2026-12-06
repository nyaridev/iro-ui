//! The Panel page: plain and info panels, and one holding a SectionTitle and Dividers, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Variant};
use iro_ui::divider::Orientation;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, px};
use iro_ui::panel::Tone;
use iro_ui::{Button, Divider, IconName, IroExt, Panel, SectionTitle};

use super::kit::{row, stack};

// ── Constants ─────────────────────────────
const WIDTH: f32 = 560.;
const INNER_WIDTH: f32 = 420.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let muted = cx.tokens().fg_2;
    stack()
        .w(px(WIDTH))
        .child(
            Panel::new()
                .self_stretch()
                .text_color(muted)
                .child("A panel: border, hairline highlight, large corners"),
        )
        .child(
            Panel::new()
                .tone(Tone::Info)
                .self_stretch()
                .text_color(muted)
                .child("Panel tone=\"info\": what came from somewhere else"),
        )
        .child(
            Panel::new().w(px(INNER_WIDTH)).child(
                stack()
                    .items_stretch()
                    .child(
                        SectionTitle::new("Export").icon(IconName::Info).action(
                            Button::new("reset", "Reset")
                                .size(Size::Small)
                                .variant(Variant::Ghost),
                        ),
                    )
                    .child("Files are saved next to the project.")
                    .child(Divider::new())
                    .child(
                        row()
                            .child("Left")
                            .child(Divider::new().orientation(Orientation::Vertical))
                            .child("Right"),
                    ),
            ),
        )
        .into_any_element()
}
