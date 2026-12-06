//! The Toaster page: a button per tone, small and normal, one with an action and one that stays until it's closed, as
//! on the web Lab. The Lab's own `Toaster` draws them.

// ── Dependencies ──────────────────────────
use std::time::Duration;

use iro_ui::button::Size;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window};
use iro_ui::toast::Tone;
use iro_ui::{Button, Toast, toast};

use super::kit::row;

// ── Private helpers ───────────────────────
/// A button that shows `made()`'s toast.
fn shows(id: &'static str, label: &'static str, made: fn() -> Toast) -> Button {
    Button::new(id, label).on_click(move |_, _, cx| {
        toast(made(), cx);
    })
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, _: &mut App) -> AnyElement {
    row()
        .child(
            shows("small-success", "Success", || {
                Toast::new("Workflow saved").tone(Tone::Success)
            })
            .size(Size::Small),
        )
        .child(shows("small-info", "Info", || Toast::new("Fetching thumbnails…")).size(Size::Small))
        .child(
            shows("small-warning", "Warning", || {
                Toast::new("The server restarts to load the new models folder").tone(Tone::Warning)
            })
            .size(Size::Small),
        )
        .child(
            shows("small-error", "Error + action", || {
                Toast::new("Missing custom node: ImpactPack")
                    .tone(Tone::Danger)
                    .action("Install", |_, _| {})
            })
            .size(Size::Small),
        )
        .child(shows("info", "Info", || Toast::new("Project saved")))
        .child(shows("success", "Success", || {
            Toast::new("File uploaded")
                .description("report.pdf, 2.4 MB")
                .tone(Tone::Success)
        }))
        .child(shows("warning", "Warning", || {
            Toast::new("The server is slow to answer").tone(Tone::Warning)
        }))
        .child(shows("error", "Error", || {
            Toast::new("Upload failed")
                .description("Not enough space.")
                .tone(Tone::Danger)
        }))
        .child(shows("undo", "With Undo", || {
            Toast::new("File deleted").action("Undo", |_, cx| {
                toast(Toast::new("Restored").tone(Tone::Success), cx);
            })
        }))
        .child(shows("sticky", "Sticky", || {
            Toast::new("Stays until dismissed").timeout(Duration::ZERO)
        }))
        .into_any_element()
}
