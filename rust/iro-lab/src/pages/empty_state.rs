//! The EmptyState page: plain, with an action, and in the warning tone, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::button::Variant;
use iro_ui::empty_state::Tone;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, div};
use iro_ui::{Button, EmptyState, IconName, IroExt};

use super::kit::{row, stack};

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let t = cx.tokens();
    let (line, radius) = (t.line, t.radius_lg);
    let framed = || {
        div()
            .self_stretch()
            .border_1()
            .border_color(line)
            .rounded(radius)
    };
    stack()
        .w_full()
        .child(
            framed().child(
                EmptyState::new("Your images will appear here")
                    .icon(IconName::Images)
                    .action(Button::new("generate", "Open Generate").variant(Variant::Primary))
                    .child("Generate something, or add a folder from the sidebar."),
            ),
        )
        .child(
            framed().child(
                EmptyState::new("The models folder isn't there")
                    .icon(IconName::Folder)
                    .tone(Tone::Warning)
                    .child("Pick it again in Settings → Folders."),
            ),
        )
        .child(
            row()
                .items_stretch()
                .child(
                    EmptyState::new("No files yet")
                        .icon(IconName::Info)
                        .child("Files you add land here, newest first."),
                )
                .child(
                    EmptyState::new("No templates")
                        .icon(IconName::Plus)
                        .action(
                            Button::new("template", "New template")
                                .variant(Variant::Primary)
                                .icon(IconName::Plus),
                        )
                        .child("Templates are starting points for new documents."),
                )
                .child(
                    EmptyState::new("Folder not found")
                        .tone(Tone::Warning)
                        .icon(IconName::AlertTriangle)
                        .action(Button::new("choose", "Choose folder"))
                        .child("The archive folder was moved or deleted."),
                ),
        )
        .into_any_element()
}
