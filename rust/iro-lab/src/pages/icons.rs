//! The Icons page: every icon by category, in the style's drawing, as on the web Lab's Icons page.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, div, px};
use iro_ui::{ICON_CATEGORIES, Icon, IroExt};

// ── Constants ─────────────────────────────
const FIGURE_WIDTH: f32 = 112.;
const ICON_SIZE: f32 = 24.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let tokens = cx.tokens();
    let fonts = cx.iro().fonts();
    div()
        .id("icons")
        .size_full()
        .overflow_y_scroll()
        .flex()
        .flex_col()
        .gap(px(16.))
        .child(
            div()
                .font_family(fonts.display.clone())
                .text_size(tokens.text_2xl)
                .child("Icons"),
        )
        .children(ICON_CATEGORIES.iter().map(|(category, icons)| {
            div()
                .flex()
                .flex_col()
                .gap(px(8.))
                .child(
                    div()
                        .text_size(tokens.text_xs)
                        .text_color(tokens.fg_3)
                        .child(category.to_uppercase()),
                )
                .child(
                    div()
                        .flex()
                        .flex_wrap()
                        .gap(px(8.))
                        .children(icons.iter().map(|icon| {
                            div()
                                .w(px(FIGURE_WIDTH))
                                .flex()
                                .flex_col()
                                .items_center()
                                .gap(px(6.))
                                .py(px(12.))
                                .bg(tokens.surface)
                                .border_1()
                                .border_color(tokens.line)
                                .rounded(tokens.radius_md)
                                .child(Icon::new(*icon).size(px(ICON_SIZE)))
                                .child(
                                    div()
                                        .font_family(fonts.mono.clone())
                                        .text_size(tokens.text_xs)
                                        .text_color(tokens.fg_2)
                                        .truncate()
                                        .child(icon.name()),
                                )
                        })),
                )
        }))
        .into_any_element()
}
