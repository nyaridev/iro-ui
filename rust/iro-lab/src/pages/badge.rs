//! The Badge page: every tone, with and without an icon, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::badge::Tone;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window};
use iro_ui::{Badge, IconName};

use super::kit::{row, stack};

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, _: &mut App) -> AnyElement {
    let badges = |badges: &[(Tone, &'static str)]| {
        row().children(
            badges
                .iter()
                .map(|&(tone, label)| Badge::new(label).tone(tone)),
        )
    };
    stack()
        .child(badges(&[
            (Tone::Neutral, "neutral"),
            (Tone::Accent, "accent"),
            (Tone::Success, "installed"),
            (Tone::Warning, "needs key"),
            (Tone::Danger, "failed"),
            (Tone::Action, "running"),
        ]))
        .child(badges(&[
            (Tone::Neutral, "Draft"),
            (Tone::Accent, "New"),
            (Tone::Success, "Ready"),
            (Tone::Warning, "Needs review"),
            (Tone::Danger, "Failed"),
            (Tone::Info, "Beta"),
        ]))
        .child(
            row()
                .child(
                    Badge::new("Installed")
                        .tone(Tone::Success)
                        .icon(IconName::CheckCircle),
                )
                .child(
                    Badge::new("Update available")
                        .tone(Tone::Warning)
                        .icon(IconName::AlertTriangle),
                ),
        )
        .into_any_element()
}
