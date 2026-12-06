//! What floating layers share (`popup.css`): the popup surface, the gap to their trigger, and the trigger wrapper
//! gpui-base's `Popover` asks for.

// ── Dependencies ──────────────────────────
use gpui_kit::base::Selectable;
use gpui_kit::prelude::*;
use gpui_kit::{AnyElement, App, Div, IntoElement, Pixels, Window, div, px, relative};

use crate::root::IroExt;

// ── Constants ─────────────────────────────
/// `sideOffset` in Popover.tsx and Tooltip.tsx.
pub(crate) const POPOVER_OFFSET: f32 = 6.;
/// `sideOffset` in Menu.tsx and Select.tsx.
pub(crate) const LIST_OFFSET: f32 = 4.;

// ── Types ─────────────────────────────────
/// Any element as a popover's trigger: iro-ui's triggers draw no open state of their own.
#[derive(IntoElement)]
pub(crate) struct Trigger(pub(crate) AnyElement);

impl Selectable for Trigger {
    fn selected(self, _: bool) -> Self {
        self
    }

    fn is_selected(&self) -> bool {
        false
    }
}

impl RenderOnce for Trigger {
    fn render(self, _: &mut Window, _: &mut App) -> impl IntoElement {
        self.0
    }
}

// ── Public API ────────────────────────────
/// `.iro-popup`: the floating surface, its text in the UI font.
pub(crate) fn surface(cx: &App) -> Div {
    let t = cx.tokens();
    div()
        .text_color(t.fg)
        .font_family(cx.iro().fonts().ui.clone())
        .text_size(t.text_sm)
        .line_height(relative(t.leading))
        .bg(t.surface_3)
        .border_1()
        .border_color(t.line_strong)
        .rounded(t.radius_lg)
        .shadow(t.shadow_pop.clone())
}

/// The gap between a trigger and its popup: the component's offset plus the style's nudge (`.iro-positioner-gap`).
pub(crate) fn gap(offset: f32, cx: &App) -> Pixels {
    px(offset) + cx.tokens().popup_nudge
}
