//! The Button page: every variant at every size, then the web Lab's rows of icons, disabled, invalid, toggles and the
//! main action.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Tone, Variant};
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, px};
use iro_ui::{Button, IconName, IroExt};

use super::kit::{hint, row, stack};

// ── Constants ─────────────────────────────
const VARIANTS: [(Variant, &str); 5] = [
    (Variant::Primary, "primary"),
    (Variant::Secondary, "secondary"),
    (Variant::Outline, "outline"),
    (Variant::Ghost, "ghost"),
    (Variant::Danger, "danger"),
];
const SIZES: [(Size, &str); 3] = [
    (Size::Small, "sm"),
    (Size::Medium, "md"),
    (Size::Large, "lg"),
];

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let eye = window.use_keyed_state("button-eye", cx, |_, _| true);
    let looping = window.use_keyed_state("button-loop", cx, |_, _| true);
    let (eye_on, loop_on) = (*eye.read(cx), *looping.read(cx));
    let tokens = cx.tokens();
    stack()
        .children(SIZES.map(|(size, size_name)| {
            row().children(VARIANTS.map(|(variant, name)| {
                Button::new(format!("{size_name}-{name}"), name)
                    .variant(variant)
                    .size(size)
            }))
        }))
        .child(hint("With icons", cx))
        .child(
            row()
                .child(
                    Button::new("i-primary", "Primary")
                        .variant(Variant::Primary)
                        .icon(IconName::Sparkle),
                )
                .child(Button::new("i-secondary", "Secondary").icon(IconName::Duplicate))
                .child(Button::new("i-outline", "Outline").variant(Variant::Outline))
                .child(
                    Button::new("i-ghost", "Ghost")
                        .variant(Variant::Ghost)
                        .icon(IconName::FolderOpen),
                )
                .child(
                    Button::new("i-danger", "Danger")
                        .variant(Variant::Danger)
                        .icon(IconName::Trash),
                ),
        )
        .child(
            row()
                .child(
                    Button::new("i-small", "Small")
                        .size(Size::Small)
                        .icon(IconName::Duplicate),
                )
                .child(
                    Button::new("i-large", "Large")
                        .size(Size::Large)
                        .variant(Variant::Primary)
                        .icon(IconName::Sparkle),
                )
                .child(
                    Button::new("i-continue", "Continue")
                        .variant(Variant::Primary)
                        .icon_end(IconName::ArrowRight),
                )
                .child(Button::new("i-options", "Options").icon_end(IconName::ChevronDown)),
        )
        .child(hint(
            "Loading and disabled: filled ones turn a solid quiet fill, bare ones only dim",
            cx,
        ))
        .child(
            row()
                .child(Button::new("loading", "Loading").loading(true))
                .child(
                    Button::new("saving", "Saving")
                        .variant(Variant::Primary)
                        .loading(true),
                )
                .children(VARIANTS.map(|(variant, name)| {
                    Button::new(format!("off-{name}"), name)
                        .variant(variant)
                        .disabled(true)
                }))
                .child(
                    Button::new("off-ghost-icon", "Ghost")
                        .variant(Variant::Ghost)
                        .icon(IconName::FolderOpen)
                        .disabled(true),
                )
                .child(
                    Button::new("off-pressed", "pressed")
                        .pressed(true)
                        .disabled(true),
                ),
        )
        .child(hint(
            "Invalid: what it shows is wrong (a picked file that's gone); stays red while disabled",
            cx,
        ))
        .child(
            row()
                .child(
                    Button::new("invalid", "model.safetensors")
                        .invalid(true)
                        .icon(IconName::AlertTriangle),
                )
                .child(
                    Button::new("invalid-off", "model.safetensors")
                        .invalid(true)
                        .disabled(true)
                        .icon(IconName::AlertTriangle),
                ),
        )
        .child(hint("Toggles", cx))
        .child(
            row()
                .child(
                    Button::new("eye", if eye_on { "On" } else { "Off" })
                        .pressed(eye_on)
                        .icon(if eye_on {
                            IconName::Eye
                        } else {
                            IconName::EyeOff
                        })
                        .on_click(move |_, _, cx| {
                            eye.update(cx, |on, cx| {
                                *on = !*on;
                                cx.notify();
                            })
                        }),
                )
                .child(
                    Button::new("eye-off", "Off")
                        .pressed(false)
                        .icon(IconName::EyeOff),
                )
                .child(
                    Button::new("loop", "Loop (main action only)")
                        .pressed(loop_on)
                        .tone(Tone::Action)
                        .icon(IconName::Refresh)
                        .on_click(move |_, _, cx| {
                            looping.update(cx, |on, cx| {
                                *on = !*on;
                                cx.notify();
                            })
                        }),
                ),
        )
        .child(hint("The main action (BlomboUI's Generate)", cx))
        .child(
            row()
                .child(
                    Button::new("generate", "Generate")
                        .variant(Variant::Action)
                        .w(px(220.))
                        .h(px(72.))
                        .text_size(tokens.text_lg),
                )
                .child(Button::new("render", "Render").variant(Variant::Action))
                .child(
                    Button::new("render-off", "Render")
                        .variant(Variant::Action)
                        .disabled(true),
                ),
        )
        .into_any_element()
}
