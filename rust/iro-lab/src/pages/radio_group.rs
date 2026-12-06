//! The RadioGroup page: down with descriptions and an option turned off, and across in a Field, as on the web Lab. The
//! Field's label doesn't name the group, so it keeps its own name too.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, SharedString, Window};
use iro_ui::radio_group::Orientation;
use iro_ui::{Field, RadioGroup, RadioOption};

use super::kit::{heading, kept, stack};

// ── Private helpers ───────────────────────
/// A group drawing `value` and setting it.
fn bound(id: &'static str, value: &Entity<SharedString>, cx: &App) -> RadioGroup {
    let set = value.clone();
    RadioGroup::new(id)
        .value(value.read(cx).clone())
        .on_change(move |picked, _, cx| {
            set.update(cx, |value, cx| {
                *value = picked.clone();
                cx.notify();
            })
        })
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let plan = kept("radio-plan", SharedString::from("team"), window, cx);
    let notify = kept("radio-notify", SharedString::from("mentions"), window, cx);
    stack()
        .child(heading("With descriptions", cx))
        .child(
            bound("plan", &plan, cx)
                .accessibility_label("Plan")
                .options([
                    RadioOption::new("free", "Free").description("One project, community help."),
                    RadioOption::new("team", "Team")
                        .description("Unlimited projects, shared folders."),
                    RadioOption::new("enterprise", "Enterprise")
                        .description("Single sign-on and audit logs.")
                        .disabled(true),
                ]),
        )
        .child(heading("Across, in a Field", cx))
        .child(
            Field::new("Notify me").child(
                bound("notify", &notify, cx)
                    .accessibility_label("Notify me")
                    .orientation(Orientation::Horizontal)
                    .options([
                        RadioOption::new("all", "Everything"),
                        RadioOption::new("mentions", "Mentions"),
                        RadioOption::new("none", "Nothing"),
                    ]),
            ),
        )
        .into_any_element()
}
