//! The Switch page: both sizes with and without a label, the main-action tone, and disabled, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::Switch;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, Window};
use iro_ui::switch::{Size, Tone};

use super::kit::{kept, row, stack};

// ── Private helpers ───────────────────────
/// A switch drawing `on` and setting it.
fn bound(id: &'static str, on: &Entity<bool>, cx: &App) -> Switch {
    let set = on.clone();
    Switch::new(id)
        .checked(*on.read(cx))
        .on_change(move |checked, _, cx| set.update(cx, |on, cx| (*on, _) = (checked, cx.notify())))
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let on = kept("switch-on", true, window, cx);
    let small_on = kept("switch-small-on", true, window, cx);
    let small_off = kept("switch-small-off", false, window, cx);
    let medium_off = kept("switch-medium-off", false, window, cx);
    let state = if *on.read(cx) { "on" } else { "off" };
    stack()
        .child(
            row()
                .child(
                    bound("small-on", &small_on, cx)
                        .size(Size::Small)
                        .accessibility_label("Small on"),
                )
                .child(
                    bound("small-off", &small_off, cx)
                        .size(Size::Small)
                        .accessibility_label("Small off"),
                )
                .child(bound("medium", &on, cx).accessibility_label("Medium"))
                .child(bound("medium-off", &medium_off, cx).accessibility_label("Medium off")),
        )
        .child(bound("notify", &on, cx).label(format!("Show notifications ({state})")))
        .child(
            row()
                .child(bound("small", &on, cx).label("Small").size(Size::Small))
                .child(
                    bound("action", &on, cx)
                        .label("Main action tone")
                        .tone(Tone::Action),
                ),
        )
        .child(
            row()
                .child(
                    Switch::new("disabled-on")
                        .label("Disabled on")
                        .checked(true)
                        .disabled(true),
                )
                .child(
                    Switch::new("disabled-off")
                        .label("Disabled off")
                        .disabled(true),
                ),
        )
        .into_any_element()
}
