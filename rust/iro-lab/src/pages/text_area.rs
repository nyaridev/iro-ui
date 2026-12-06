//! The TextArea page: BlomboUI's two rows (growing, and a fixed height), then text areas growing with their text,
//! mono, fixed, invalid and disabled, as on the web Lab. The web's resize grip has no Rust twin yet, and its first
//! two rows share one value where these keep one each (one state draws in one place).

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, px};
use iro_ui::{Field, TextArea};

use super::kit::{area, hint, stack};

// ── Constants ─────────────────────────────
/// The page's box: `maxWidth: 420`.
const WIDTH: f32 = 420.;
/// The fixed row's height: `style={{ height: 80 }}`.
const FIXED: f32 = 80.;
const SETTINGS: &str = "{\n  \"theme\": \"dark\",\n  \"fontSize\": 14,\n  \"autosave\": true\n}";
const NOTES: &str =
    "Meeting notes: agree on the timeline, share the draft by Friday, book a room for next week";

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let caption = area("area-caption", "Notes about this", "", window, cx);
    let fixed_caption = area("area-fixed-caption", "A picture's caption", "", window, cx);
    let notes = area("area-notes", "", NOTES, window, cx);
    let summary = area("area-summary", "A short summary…", "", window, cx);
    let settings = area("area-settings", "", SETTINGS, window, cx);
    let fixed = area("area-fixed", "", "No grip, fixed height", window, cx);
    let invalid = area("area-invalid", "", "Something wrong", window, cx);
    let disabled = area("area-disabled", "", "Disabled", window, cx);

    stack()
        .w_full()
        .max_w(px(WIDTH))
        .child(
            Field::new("Text area (auto-grow)")
                .w_full()
                .child(TextArea::new(&caption).accessibility_label("Text area (auto-grow)")),
        )
        .child(
            Field::new("Text area (fixed size, no grip)").w_full().child(
                TextArea::new(&fixed_caption)
                    .auto_grow(false)
                    .h(px(FIXED))
                    .accessibility_label("Text area (fixed size, no grip)"),
            ),
        )
        .child(TextArea::new(&notes).accessibility_label("Notes"))
        .child(hint(
            "Type to grow it (up to 12 rows). The web's grip, for a size of your own, isn't in Rust yet.",
            cx,
        ))
        .child(TextArea::new(&summary).accessibility_label("Summary"))
        .child(
            TextArea::new(&settings)
                .mono(true)
                .max_rows(4)
                .accessibility_label("Settings JSON"),
        )
        .child(
            TextArea::new(&fixed)
                .auto_grow(false)
                .accessibility_label("Fixed"),
        )
        .child(
            TextArea::new(&invalid)
                .invalid(true)
                .accessibility_label("Invalid"),
        )
        .child(
            TextArea::new(&disabled)
                .disabled(true)
                .accessibility_label("Disabled"),
        )
        .into_any_element()
}
