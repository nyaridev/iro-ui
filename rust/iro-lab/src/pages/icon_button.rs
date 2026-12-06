//! The IconButton page: every variant at every size, then the web Lab's toolbar, disabled row, and the tall size, a
//! picture and a dark backdrop. The badge waits for CountBubble.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, div, linear_color_stop, linear_gradient, px};
use iro_ui::icon_button::{Size, Variant};
use iro_ui::{IconButton, IconName, IroExt};

use super::kit::{hint, row, stack};

// ── Constants ─────────────────────────────
const VARIANTS: [(Variant, &str); 4] = [
    (Variant::Ghost, "ghost"),
    (Variant::Secondary, "secondary"),
    (Variant::Primary, "primary"),
    (Variant::Danger, "danger"),
];
const SIZES: [(Size, &str); 4] = [
    (Size::ExtraSmall, "xs"),
    (Size::Small, "sm"),
    (Size::Medium, "md"),
    (Size::Large, "lg"),
];
/// The stand-ins' height and the backdrop's mix, from the web page.
const STRIP: f32 = 64.;
const BACKDROP: f32 = 0.85;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let compare = window.use_keyed_state("icon-button-compare", cx, |_, _| true);
    let compare_on = *compare.read(cx);
    let tokens = cx.tokens();
    let picture = linear_gradient(
        135.,
        linear_color_stop(tokens.blue, 0.),
        linear_color_stop(tokens.purple, 1.),
    );
    stack()
        .children(SIZES.map(|(size, size_name)| {
            row().children(VARIANTS.map(|(variant, name)| {
                IconButton::new(
                    format!("{size_name}-{name}"),
                    IconName::Plus,
                    format!("Add ({name})"),
                )
                .variant(variant)
                .size(size)
            }))
        }))
        .child(hint(
            "A toolbar: a shortcut in the tooltip, on (active), loading",
            cx,
        ))
        .child(
            row()
                .child(IconButton::new(
                    "unload",
                    IconName::ChipDown,
                    "Unload models",
                ))
                .child(IconButton::new("free", IconName::Broom, "Free cache"))
                .child(IconButton::new("rescan", IconName::Refresh, "Rescan models").shortcut("R"))
                .child(
                    IconButton::new("compare", IconName::Compare, "Compare")
                        .active(compare_on)
                        .on_click(move |_, _, cx| {
                            compare.update(cx, |on, cx| {
                                *on = !*on;
                                cx.notify();
                            })
                        }),
                )
                .child(
                    IconButton::new("settings", IconName::Settings, "Settings")
                        .variant(Variant::Secondary),
                )
                .child(IconButton::new("add", IconName::Plus, "Add").variant(Variant::Primary))
                .child(
                    IconButton::new("delete", IconName::Trash, "Delete").variant(Variant::Danger),
                )
                .child(IconButton::new("errors", IconName::Bell, "3 errors"))
                .child(
                    IconButton::new("adding", IconName::Download, "Adding")
                        .variant(Variant::Secondary)
                        .loading(true),
                )
                .child(IconButton::new("close", IconName::Close, "Close").size(Size::ExtraSmall)),
        )
        .child(hint("Disabled", cx))
        .child(row().children(VARIANTS.map(|(variant, name)| {
            IconButton::new(format!("off-{name}"), IconName::Dice, "Random seed")
                .variant(variant)
                .disabled(true)
        })))
        .child(hint(
            "Tall (as tall as its row), over a picture (overlay) and on a dark backdrop (scrim)",
            cx,
        ))
        .child(
            row()
                .child(
                    div().flex().h(px(STRIP)).child(
                        IconButton::new("previous", IconName::ChevronLeft, "Previous")
                            .size(Size::Tall)
                            .variant(Variant::Secondary),
                    ),
                )
                .child(
                    div()
                        .flex()
                        .gap(px(4.))
                        .h(px(STRIP))
                        .p(px(8.))
                        .pl(px(40.))
                        .bg(picture)
                        .rounded(tokens.radius_lg)
                        .child(
                            IconButton::new("favorite", IconName::Heart, "Favorite")
                                .size(Size::Small)
                                .variant(Variant::Overlay),
                        )
                        .child(
                            IconButton::new("options", IconName::MoreHorizontal, "Options")
                                .size(Size::Small)
                                .variant(Variant::Overlay),
                        ),
                )
                .child(
                    div()
                        .flex()
                        .gap(px(4.))
                        .items_center()
                        .h(px(STRIP))
                        .p(px(8.))
                        .bg(tokens.image_scrim.opacity(BACKDROP))
                        .rounded(tokens.radius_lg)
                        .child(
                            IconButton::new("gallery", IconName::Download, "Add to gallery")
                                .variant(Variant::Scrim),
                        )
                        .child(
                            IconButton::new("scrim-close", IconName::Close, "Close")
                                .variant(Variant::Scrim),
                        )
                        .child(
                            IconButton::new("scrim-delete", IconName::Trash, "Delete")
                                .variant(Variant::Scrim)
                                .disabled(true),
                        ),
                ),
        )
        .into_any_element()
}
