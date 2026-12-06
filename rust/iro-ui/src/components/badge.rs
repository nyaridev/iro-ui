//! Badge: small, bold text on a soft tint of its tone, with a faint edge in the same tone (the web `Badge`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    App, FontWeight, Hsla, IntoElement, Refineable, SharedString, StyleRefinement, Window, div,
    relative,
};

use super::icon::Icon;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::{Measure, Tokens};

// ── Constants ─────────────────────────────
// Literals in badge.css rather than tokens.
/// The icon's size, in the badge's text size.
const ICON_EM: f32 = 1.1;
const EDGE: f32 = 0.3;

// ── Types ─────────────────────────────────
/// The badge's color.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    /// Field-colored, with the line's edge.
    #[default]
    Neutral,
    Accent,
    Success,
    Warning,
    Danger,
    Info,
    /// The action color.
    Action,
}

/// A status tag: `Badge::new("Beta").tone(Tone::Accent)`.
#[derive(IntoElement)]
pub struct Badge {
    label: SharedString,
    tone: Tone,
    icon: Option<IconName>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
impl Badge {
    /// Text, fill and edge.
    fn colors(&self, t: &Tokens) -> (Hsla, Hsla, Hsla) {
        let (ink, fill) = match self.tone {
            Tone::Neutral => return (t.fg_2, t.field, t.line),
            Tone::Accent => (t.accent_ink, t.accent),
            Tone::Success => (t.success, t.green),
            Tone::Warning => (t.warning, t.yellow),
            Tone::Danger => (t.danger, t.danger_fill),
            Tone::Info => (t.info, t.blue),
            Tone::Action => (t.action_ink, t.action_solid),
        };
        // shortcut: `badge-fill-mix` is 0 or 1 in every style, so it picks ink or fill; mix in oklab if a style blends.
        let from = if t.badge_fill_mix >= 0.5 { fill } else { ink };
        (ink, from.opacity(t.badge_tint), from.opacity(EDGE))
    }
}

// ── Public API ────────────────────────────
impl Badge {
    /// A neutral badge saying `label`.
    pub fn new(label: impl Into<SharedString>) -> Self {
        Self {
            label: label.into(),
            tone: Tone::default(),
            icon: None,
            style: StyleRefinement::default(),
        }
    }

    /// Its color.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }

    /// An icon before the text.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }
}

impl Styled for Badge {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Badge {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens();
        let (ink, fill, edge) = self.colors(t);
        let text = t.text_2xs;
        let pad = &t.badge_pad;
        let mut badge = div()
            .flex()
            .flex_none()
            .items_center()
            .gap(t.badge_gap.at(text))
            .map(|badge| match &t.badge_height {
                Measure::Length(height) => badge.h(height.at(text)),
                _ => badge,
            })
            .pt(pad.top)
            .pr(pad.right)
            .pb(pad.bottom)
            .pl(pad.left)
            .text_color(ink)
            .text_size(text)
            .font_weight(FontWeight(t.weight_strong))
            .line_height(relative(t.leading))
            .whitespace_nowrap()
            .bg(fill)
            .border_1()
            .border_color(edge)
            .rounded(t.radius_xs)
            .children(
                self.icon
                    .map(|icon| Icon::new(icon).size(text * ICON_EM).color(ink)),
            )
            .child(self.label);
        badge.style().refine(&self.style);
        badge
    }
}
