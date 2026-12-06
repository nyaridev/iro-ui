//! Divider: a 1 px line in the style's line color, across its box or, vertical, the height of its row (the web
//! `Divider`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{App, IntoElement, Refineable, StyleRefinement, Window, div, px};

use crate::root::IroExt;

// ── Constants ─────────────────────────────
// A literal in divider.css rather than a token.
const THICKNESS: f32 = 1.;

// ── Types ─────────────────────────────────
/// Which way the line runs.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Orientation {
    #[default]
    Horizontal,
    /// Between items in a row.
    Vertical,
}

/// A separating line: `Divider::new()`, or `.orientation(Orientation::Vertical)` in a row.
#[derive(IntoElement, Default)]
pub struct Divider {
    orientation: Orientation,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl Divider {
    /// A horizontal line.
    pub fn new() -> Self {
        Self::default()
    }

    /// Which way it runs.
    pub fn orientation(mut self, orientation: Orientation) -> Self {
        self.orientation = orientation;
        self
    }
}

impl Styled for Divider {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Divider {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        // shortcut: no separator role, which needs an id per divider; give it one if screen readers need the lines.
        let line = div().flex_none().self_stretch().bg(cx.tokens().line);
        let mut line = match self.orientation {
            Orientation::Horizontal => line.w_full().h(px(THICKNESS)),
            Orientation::Vertical => line.w(px(THICKNESS)),
        };
        line.style().refine(&self.style);
        line
    }
}
