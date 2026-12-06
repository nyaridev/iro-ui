//! The SectionTitle page: plain, with an icon, and with an action, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Variant};
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, px};
use iro_ui::{Button, IconName, SectionTitle};

use super::kit::stack;

// ── Constants ─────────────────────────────
const WIDTH: f32 = 360.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, _: &mut App) -> AnyElement {
    stack()
        .items_stretch()
        .w(px(WIDTH))
        .child(SectionTitle::new("Recent"))
        .child(SectionTitle::new("File details").icon(IconName::Info))
        .child(
            SectionTitle::new("History").action(
                Button::new("clear", "Clear")
                    .size(Size::Small)
                    .variant(Variant::Ghost),
            ),
        )
        .into_any_element()
}
