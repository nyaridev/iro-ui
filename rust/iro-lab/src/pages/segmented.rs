//! The Segmented page: both sizes, with icons, icon-only, filling the row, and with a disabled option, as on the web
//! Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, SharedString, Window, div, px};
use iro_ui::segmented::Size;
use iro_ui::{IconName, Segmented, SegmentedOption};

use super::kit::{kept, stack};

// ── Constants ─────────────────────────────
/// The first full row's box: `width: 288`.
const NARROW: f32 = 288.;
/// The second's: only `maxWidth: 420`, so it shrinks to its options and `full` has nothing to fill, as on the web.
const WIDE: f32 = 420.;

// ── Private helpers ───────────────────────
/// A control drawing `value` and setting it.
fn bound(id: &'static str, value: &Entity<SharedString>, cx: &App) -> Segmented {
    let set = value.clone();
    Segmented::new(id)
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
    let view = kept("segmented-view", SharedString::from("grid"), window, cx);
    let mode = kept("segmented-mode", SharedString::from("brush"), window, cx);
    let layout = kept("segmented-layout", SharedString::from("rows"), window, cx);
    let captions = kept("segmented-captions", SharedString::from("tags"), window, cx);
    stack()
        .child(
            bound("view", &view, cx)
                .accessibility_label("View")
                .options([
                    SegmentedOption::new("grid").label("Grid"),
                    SegmentedOption::new("list").label("List"),
                    SegmentedOption::new("compact").label("Compact list"),
                ]),
        )
        .child(
            bound("tool", &mode, cx)
                .accessibility_label("Tool")
                .size(Size::Small)
                .options([
                    SegmentedOption::new("brush")
                        .label("Brush")
                        .icon(IconName::Check),
                    SegmentedOption::new("eraser")
                        .label("Eraser")
                        .icon(IconName::Info),
                ]),
        )
        .child(
            bound("layout", &layout, cx)
                .accessibility_label("Layout")
                .size(Size::Small)
                .options([
                    SegmentedOption::new("rows")
                        .icon(IconName::Rows)
                        .title("Rows"),
                    SegmentedOption::new("grid")
                        .icon(IconName::Grid)
                        .title("Grid"),
                    SegmentedOption::new("single")
                        .icon(IconName::Expand)
                        .title("Single"),
                ]),
        )
        .child(
            div().w(px(NARROW)).max_w_full().child(
                bound("captioner", &captions, cx)
                    .accessibility_label("Captioner")
                    .full(true)
                    .size(Size::Small)
                    .options([
                        SegmentedOption::new("tags").label("Short tags"),
                        SegmentedOption::new("sentences").label("Full sentences"),
                    ]),
            ),
        )
        .child(
            div().max_w(px(WIDE)).child(
                bound("view-full", &view, cx)
                    .accessibility_label("View, full width")
                    .full(true)
                    .options([
                        SegmentedOption::new("grid").label("Grid"),
                        SegmentedOption::new("list").label("List"),
                        SegmentedOption::new("compact")
                            .label("Compact")
                            .disabled(true),
                    ]),
            ),
        )
        .into_any_element()
}
