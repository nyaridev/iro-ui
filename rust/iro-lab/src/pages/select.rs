//! The Select page: BlomboUI's grouped Select, then Select flat and grouped, with icons and hints, at every size,
//! inside a Field, invalid and disabled, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, SharedString, Window, px};
use iro_ui::select::Size;
use iro_ui::{Field, IconName, Select, SelectOption};

use super::kit::{kept, stack};

// ── Constants ─────────────────────────────
/// The page's width: `maxWidth: 360`.
const WIDTH: f32 = 360.;

// ── Private helpers ───────────────────────
/// The fonts, the last one disabled.
fn fonts() -> Vec<SelectOption> {
    vec![
        SelectOption::new("sans", "Sans serif"),
        SelectOption::new("serif", "Serif"),
        SelectOption::new("mono", "Monospace"),
        SelectOption::new("rounded", "Rounded"),
        SelectOption::new("script", "Handwriting").disabled(true),
    ]
}

/// Places to save to, in two groups, with icons and hints.
fn places() -> Vec<SelectOption> {
    let place = |value, label, group, icon, hint| {
        SelectOption::new(value, label)
            .group(group)
            .icon(icon)
            .hint(hint)
    };
    vec![
        place(
            "computer",
            "This computer",
            "Local",
            IconName::CheckCircle,
            "120 GB free",
        ),
        place(
            "external",
            "External drive",
            "Local",
            IconName::CheckCircle,
            "1.8 TB free",
        ),
        place(
            "cloud",
            "Cloud drive",
            "Online",
            IconName::Info,
            "Not connected",
        ),
        place(
            "team",
            "Team drive",
            "Online",
            IconName::Info,
            "Not connected",
        ),
    ]
}

/// Image formats in three groups, one with a hint.
fn formats() -> Vec<SelectOption> {
    vec![
        SelectOption::new("png", "PNG").group("Lossless"),
        SelectOption::new("jpeg", "JPEG").group("Lossy"),
        SelectOption::new("webp", "WebP").group("Lossy"),
        SelectOption::new("avif", "AVIF")
            .group("Next generation")
            .hint("slow"),
    ]
}

/// A Select over `options` that keeps its pick in `value`.
fn select(
    id: &'static str,
    options: Vec<SelectOption>,
    value: &Entity<SharedString>,
    cx: &App,
) -> Select {
    let set = value.clone();
    Select::new(id)
        .options(options)
        .value(value.read(cx).clone())
        .on_change(move |picked, _, cx| {
            set.update(cx, |value, cx| (*value, _) = (picked, cx.notify()))
        })
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let font = kept("select-font", SharedString::from("sans"), window, cx);
    let place = kept("select-place", SharedString::from("computer"), window, cx);
    let format = kept("select-format", SharedString::from("webp"), window, cx);
    stack()
        .items_stretch()
        .w(px(WIDTH))
        .child(Field::new("Select (grouped)").child(
            select("format", formats(), &format, cx).accessibility_label("Select (grouped)"),
        ))
        .child(
            Field::new("Font")
                .child(select("font", fonts(), &font, cx).accessibility_label("Font")),
        )
        .child(
            Field::new("Save to")
                .hint("Type \"drive\" to filter.")
                .child(
                    select("place", places(), &place, cx)
                        .placeholder("Pick a place")
                        .accessibility_label("Save to"),
                ),
        )
        .child(
            select("small", fonts(), &font, cx)
                .size(Size::Small)
                .accessibility_label("Small"),
        )
        .child(
            select("large", fonts(), &font, cx)
                .size(Size::Large)
                .accessibility_label("Large"),
        )
        .child(
            Select::new("invalid")
                .options(fonts())
                .invalid(true)
                .placeholder("Invalid")
                .accessibility_label("Invalid"),
        )
        .child(
            Select::new("disabled")
                .options(fonts())
                .value("sans")
                .disabled(true)
                .accessibility_label("Disabled"),
        )
        .into_any_element()
}
