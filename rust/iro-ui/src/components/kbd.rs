//! Kbd: a small mono key cap with a heavier bottom edge (the web `Kbd`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    App, FontWeight, IntoElement, Refineable, SharedString, StyleRefinement, Window, div, px,
    relative,
};

use crate::root::IroExt;
use crate::tokens::Measure;

// ── Constants ─────────────────────────────
// Literals in kbd.css rather than tokens.
/// The narrowest cap, in its text size: a one-letter key is about square.
const MIN_WIDTH_EM: f32 = 1.7;
/// Side padding, in its text size.
const PAD_EM: f32 = 0.35;
const LEADING: f32 = 1.6;
const BOTTOM_EDGE: f32 = 2.;
/// The edge on a fill: the fill's text color, faint.
const ON_FILL_EDGE: f32 = 0.3;

// ── Types ─────────────────────────────────
/// A key cap: `Kbd::new("Ctrl")`, `Kbd::new("K")`.
#[derive(IntoElement)]
pub struct Kbd {
    key: SharedString,
    on_fill: bool,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl Kbd {
    /// A cap saying `key`.
    pub fn new(key: impl Into<SharedString>) -> Self {
        Self {
            key: key.into(),
            on_fill: false,
            style: StyleRefinement::default(),
        }
    }

    /// On a filled button (the main action): drawn in that button's text color.
    pub fn on_fill(mut self, on_fill: bool) -> Self {
        self.on_fill = on_fill;
        self
    }
}

impl Styled for Kbd {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Kbd {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let inherited = window.text_style().color;
        let t = cx.tokens();
        let text = t.text_2xs;
        let (fg, bg, edge) = if self.on_fill {
            (
                inherited,
                t.kbd_on_fill_tint,
                inherited.opacity(ON_FILL_EDGE),
            )
        } else {
            (t.fg_2, t.field, t.kbd_edge)
        };
        let mut kbd = div()
            .flex()
            .flex_none()
            .items_center()
            .justify_center()
            .min_w(text * MIN_WIDTH_EM)
            .map(|kbd| match &t.kbd_height {
                Measure::Length(height) => kbd.h(height.at(text)),
                _ => kbd,
            })
            .px(text * PAD_EM)
            .text_color(fg)
            .font_family(cx.iro().fonts().mono.clone())
            .text_size(text)
            .font_weight(FontWeight(t.kbd_weight))
            .line_height(relative(LEADING))
            .whitespace_nowrap()
            .bg(bg)
            .border_1()
            .border_b(px(BOTTOM_EDGE))
            .border_color(edge)
            .rounded(t.radius_xs)
            .child(self.key);
        kbd.style().refine(&self.style);
        kbd
    }
}
