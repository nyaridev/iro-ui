//! The Tooltip page: a tooltip on every side, IconButton's own with a shortcut, and a disabled one, as on the web
//! Lab.

// ── Dependencies ──────────────────────────
use iro_ui::button::Variant;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window};
use iro_ui::icon_button::Variant as IconVariant;
use iro_ui::tooltip::Side;
use iro_ui::{Button, IconButton, IconName, Tooltip};

use super::kit::row;

// ── Constants ─────────────────────────────
const SIDES: [(Side, &str); 4] = [
    (Side::Top, "top"),
    (Side::Right, "right"),
    (Side::Bottom, "bottom"),
    (Side::Left, "left"),
];

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, _: &mut App) -> AnyElement {
    row()
        .child(
            Tooltip::new("unload", "Unload models from VRAM")
                .side(Side::Bottom)
                .child(Button::new("hover", "Hover me")),
        )
        .children(SIDES.map(|(side, name)| {
            Tooltip::new(name, format!("Opens on the {name}"))
                .side(side)
                .child(Button::new(name, name))
        }))
        .child(
            IconButton::new("profile", IconName::Plus, "New profile")
                .shortcut("Ctrl N")
                .variant(IconVariant::Secondary),
        )
        .child(
            Tooltip::new("never", "Disabled tooltips never open")
                .disabled(true)
                .child(Button::new("none", "No tooltip").variant(Variant::Ghost)),
        )
        .into_any_element()
}
