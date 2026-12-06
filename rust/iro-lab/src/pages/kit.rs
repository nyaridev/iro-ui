//! The web Lab's page helpers (`lab/kit.css`): a stack of rows, a wrapping row, a section heading and a quiet hint
//! line; and `kept`, the state a web page's uncontrolled control (`defaultChecked`) keeps by itself.

// ── Dependencies ──────────────────────────
use iro_ui::IroExt;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{App, Div, ElementId, Entity, FontWeight, SharedString, Window, div, px};

// ── Constants ─────────────────────────────
/// `.lab-stack` and `.lab-row`'s gap.
const GAP: f32 = 12.;
/// A page `h3`'s margins: `margin: 24px 0 8px`.
const HEADING_MARGIN: (f32, f32) = (24., 8.);

// ── Public API ────────────────────────────
/// `.lab-stack`: rows one under another, each as wide as its content.
pub fn stack() -> Div {
    div().flex().flex_col().items_start().gap(px(GAP))
}

/// `.lab-row`: items side by side, wrapping, centered on one line.
pub fn row() -> Div {
    div().flex().flex_wrap().items_center().gap(px(GAP))
}

/// A page `h3`: a small uppercase heading over a group of rows (no letter spacing: GPUI has none).
pub fn heading(text: &str, cx: &App) -> Div {
    let tokens = cx.tokens();
    div()
        .mt(px(HEADING_MARGIN.0))
        .mb(px(HEADING_MARGIN.1))
        .text_color(tokens.fg_3)
        .text_size(tokens.text_xs)
        .font_weight(FontWeight::BOLD)
        .child(text.to_uppercase())
}

/// `.lab-hint`: a quiet line naming the rows under it.
pub fn hint(text: impl Into<SharedString>, cx: &App) -> Div {
    let tokens = cx.tokens();
    // A paragraph on the web: 1em margins above and below.
    div()
        .my(tokens.text_2xs)
        .text_color(tokens.fg_3)
        .text_size(tokens.text_2xs)
        .child(text.into())
}

/// A value the page keeps under `key`, starting at `initial`: what the web's `defaultChecked` keeps by itself.
pub fn kept<T: 'static>(
    key: impl Into<ElementId>,
    initial: T,
    window: &mut Window,
    cx: &mut App,
) -> Entity<T> {
    window.use_keyed_state(key, cx, |_, _| initial)
}
