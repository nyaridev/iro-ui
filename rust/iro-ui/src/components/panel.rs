//! Panel: the surface color, a hairline border, large corners and the style's card shadow (the web `Panel`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, IntoElement, ParentElement, Refineable, StyleRefinement, Window, div,
};

use super::shared::{Space, mix};
use crate::root::IroExt;

// ── Constants ─────────────────────────────
// Literals in panel.css rather than tokens.
/// How much blue tints the info panel's fill, and its edge.
const INFO_FILL: f32 = 0.07;
const INFO_EDGE: f32 = 0.32;

// ── Types ─────────────────────────────────
/// The panel's color.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    #[default]
    Default,
    /// Tinted blue: what came from somewhere else, beside the app's own panels.
    Info,
}

/// A card-like surface: `Panel::new().child(..)`.
#[derive(IntoElement)]
pub struct Panel {
    padded: bool,
    tone: Tone,
    children: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl Panel {
    /// A padded panel in the surface color.
    pub fn new() -> Self {
        Self {
            padded: true,
            tone: Tone::default(),
            children: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// Inner padding (on by default).
    pub fn padded(mut self, padded: bool) -> Self {
        self.padded = padded;
        self
    }

    /// Its color.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }
}

impl Default for Panel {
    fn default() -> Self {
        Self::new()
    }
}

impl ParentElement for Panel {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.children.extend(elements);
    }
}

impl Styled for Panel {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Panel {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens();
        let (bg, edge) = match self.tone {
            Tone::Default => (t.surface, t.line),
            Tone::Info => (
                mix(t.blue, t.surface, INFO_FILL, Space::Srgb),
                mix(t.blue, t.line, INFO_EDGE, Space::Srgb),
            ),
        };
        let mut panel = div()
            .bg(bg)
            .border_1()
            .border_color(edge)
            .rounded(t.radius_lg)
            .shadow(t.shadow_card.clone())
            .when(self.padded, |panel| panel.p(t.space_4))
            .children(self.children);
        panel.style().refine(&self.style);
        panel
    }
}
