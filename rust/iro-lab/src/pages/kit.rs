//! The web Lab's page helpers (`lab/kit.css`): a stack of rows, a wrapping row, a section heading and a quiet hint
//! line; `kept`, the state a web page's uncontrolled control (`defaultChecked`) keeps by itself, and `input`, `area`
//! and `number`, a text field's, a text area's and a number field's.

// ── Dependencies ──────────────────────────
use iro_ui::IroExt;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{App, Div, ElementId, Entity, FontWeight, SharedString, Window, div, px};
use iro_ui::text_area::TextareaState;
use iro_ui::text_field::InputState;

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

/// A text field's state kept under `key`, showing `placeholder` when empty and starting with `value`.
pub fn input(
    key: impl Into<ElementId>,
    placeholder: &'static str,
    value: &'static str,
    window: &mut Window,
    cx: &mut App,
) -> Entity<InputState> {
    window.use_keyed_state(key, cx, |window, cx| {
        InputState::new(window, cx)
            .placeholder(placeholder)
            .default_value(value)
    })
}

/// A text area's state kept under `key`, showing `placeholder` when empty and starting with `value`.
pub fn area(
    key: impl Into<ElementId>,
    placeholder: &'static str,
    value: &'static str,
    window: &mut Window,
    cx: &mut App,
) -> Entity<TextareaState> {
    window.use_keyed_state(key, cx, |window, cx| {
        TextareaState::new(window, cx)
            .placeholder(placeholder)
            .default_value(value)
    })
}

/// A number field's state kept under `key`: `value`, from `min` to `max` in `step`s (`None` for no limit).
pub fn number(
    key: impl Into<ElementId>,
    value: f64,
    (min, max, step): (Option<f64>, Option<f64>, f64),
    window: &mut Window,
    cx: &mut App,
) -> Entity<InputState> {
    window.use_keyed_state(key, cx, |window, cx| {
        let state = InputState::new(window, cx)
            .default_value(value.to_string())
            .step(step);
        let state = match min {
            Some(min) => state.min(min),
            None => state,
        };
        match max {
            Some(max) => state.max(max),
            None => state,
        }
    })
}
