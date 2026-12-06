//! The focus ring a control shows when focused from the keyboard: the web's `outline: 2px solid var(--iro-focus)`
//! with `outline-offset: 2px`, which GPUI has no primitive for.

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{App, Div, ElementId, FocusHandle, Hsla, Pixels, Window, div, px};

// ── Constants ─────────────────────────────
/// The ring's width, a literal in every component's CSS.
const WIDTH: f32 = 2.;

// ── Public API ────────────────────────────
/// The control's focus handle, kept across frames under its id, and whether it shows the ring (focused by keyboard).
pub(crate) fn keyboard_focus(
    id: &ElementId,
    window: &mut Window,
    cx: &mut App,
) -> (FocusHandle, bool) {
    let key = ElementId::NamedChild(id.clone().into(), "iro-focus".into());
    let handle = window
        .use_keyed_state(key, cx, |_, cx| cx.focus_handle())
        .read(cx)
        .clone();
    let shown = handle.is_focused(window) && window.last_input_was_keyboard();
    (handle, shown)
}

/// The ring for a `relative()` control with corners `radius` and a border `edge` wide: `offset` outside the edge, with
/// a see-through gap, its corners following the control's.
pub(crate) fn focus_ring(radius: Pixels, edge: Pixels, offset: Pixels, color: Hsla) -> Div {
    // Absolute insets count from the padding edge, so the border is added to the reach.
    let reach = edge + offset + px(WIDTH);
    div()
        .absolute()
        .top(-reach)
        .left(-reach)
        .right(-reach)
        .bottom(-reach)
        .border(px(WIDTH))
        .border_color(color)
        .rounded(radius + offset + px(WIDTH))
}
