//! The clickable part every control is built on: gpui-base's Button with the control's colors, hover, edge, corners
//! and keyboard focus ring.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::Button;
use gpui_kit::prelude::*;
use gpui_kit::{App, ClickEvent, ElementId, Hsla, Pixels, Window, px};

use super::color::Colors;
use super::focus::{focus_ring, keyboard_focus};
use crate::root::IroExt;

// ── Constants ─────────────────────────────
/// The hover group a control's icons follow (`Icon::group_hover_color`).
pub(crate) const GROUP: &str = "iro-control";
/// How faded a disabled toggle (checkbox, radio, switch, slider) is: `opacity: 0.45` in their CSS.
pub(crate) const DISABLED_OPACITY: f32 = 0.45;

// ── Types ─────────────────────────────────
/// What a control runs on a click, Enter or Space.
pub(crate) type ClickHandler = Rc<dyn Fn(&ClickEvent, &mut Window, &mut App)>;

/// How a control looks: at rest, under the pointer (when that changes), its corners, edge width and focus ring.
pub(crate) struct Look {
    pub rest: Colors,
    pub hover: Option<Colors>,
    pub radius: Pixels,
    pub ring: Hsla,
    pub border: Pixels,
    pub ring_offset: Pixels,
}

impl Look {
    /// A 1 px edge and the ring 2 px outside it, as most controls' CSS has them.
    pub(crate) fn new(rest: Colors, hover: Option<Colors>, radius: Pixels, ring: Hsla) -> Self {
        Self {
            rest,
            hover,
            radius,
            ring,
            border: px(1.),
            ring_offset: px(2.),
        }
    }
}

// ── Public API ────────────────────────────
/// A gpui-base Button drawn as `look`, its hover only while enabled, the ring while focused from the keyboard.
/// The caller adds its size, text and children.
pub(crate) fn control(
    id: ElementId,
    look: Look,
    disabled: bool,
    window: &mut Window,
    cx: &mut App,
) -> Button {
    let (focus, ring) = keyboard_focus(&id, window, cx);
    let Look {
        rest,
        hover,
        radius,
        ring: ring_color,
        border,
        ring_offset,
    } = look;
    let shadow = cx.tokens().shadow_control.clone();
    Button::new(id)
        .group(GROUP)
        .track_focus(&focus)
        .disabled(disabled)
        .when(!disabled, |control| control.cursor_pointer())
        .relative()
        .flex_none()
        .text_color(rest.fg)
        .bg(rest.bg)
        .border(border)
        .border_color(rest.edge)
        .rounded(radius)
        .when(rest.shadow, |control| control.shadow(shadow))
        .when_some(hover, |control, hover| {
            control.hover(move |style| {
                style
                    .text_color(hover.fg)
                    .bg(hover.bg)
                    .border_color(hover.edge)
            })
        })
        .when(ring && !disabled, |control| {
            control.child(focus_ring(radius, border, ring_offset, ring_color))
        })
}
