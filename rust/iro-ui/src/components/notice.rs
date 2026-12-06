//! Notice: a bordered box tinted in its tone, the tone's icon beside the text, then the buttons that fix it (the web
//! `Notice`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, FontWeight, Hsla, IntoElement, ParentElement, Refineable, Role,
    SharedString, StyleRefinement, Window, div, px, relative,
};

use super::icon::Icon;
use super::shared::{Space, mix};
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in notice.css rather than tokens.
/// How much of the tone tints the fill.
const WASH: f32 = 0.08;
/// Between the title, the text and the actions.
const BODY_GAP: f32 = 2.;

// ── Types ─────────────────────────────────
/// What the notice says about things.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    /// Something to know or pick.
    #[default]
    Info,
    Success,
    /// Something missing.
    Warning,
    /// Something broken: screen readers announce it at once.
    Danger,
}

/// An inline message: `Notice::new("sync").tone(Tone::Danger).title("Sync stopped").child("The log has the reason.")`.
#[derive(IntoElement)]
pub struct Notice {
    id: ElementId,
    tone: Tone,
    title: Option<SharedString>,
    icon: Option<IconName>,
    text: Vec<AnyElement>,
    actions: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
impl Notice {
    /// The icon's color, the fill and the edge.
    fn colors(&self, t: &Tokens) -> (Hsla, Hsla, Hsla) {
        let (ink, fill) = match self.tone {
            Tone::Info => return (t.notice_info_ink, t.notice_info_wash, t.notice_info_edge),
            Tone::Success => (t.success, t.green),
            Tone::Warning => (t.warning, t.yellow),
            Tone::Danger => (t.danger, t.danger_fill),
        };
        let from = mix(fill, ink, t.notice_fill_mix, Space::Oklab);
        (
            ink,
            mix(from, t.notice_wash_under, WASH, Space::Oklab),
            mix(from, t.notice_edge_under, t.notice_edge, Space::Oklab),
        )
    }
}

impl Tone {
    /// The tone's icon; an error shows the mark its style picks. Toasts show the same.
    pub(crate) fn icon(self, t: &Tokens) -> IconName {
        match self {
            Tone::Info => IconName::Info,
            Tone::Success => IconName::CheckCircle,
            Tone::Warning => IconName::AlertTriangle,
            Tone::Danger if t.error_alert.as_ref() == "none" => IconName::CloseCircle,
            Tone::Danger => IconName::AlertCircle,
        }
    }
}

// ── Public API ────────────────────────────
impl Notice {
    /// An info notice; `id` is unique among its siblings. Its text is its children.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            tone: Tone::default(),
            title: None,
            icon: None,
            text: Vec::new(),
            actions: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// What it says about things.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }

    /// A strong line above the text.
    pub fn title(mut self, title: impl Into<SharedString>) -> Self {
        self.title = Some(title.into());
        self
    }

    /// Replaces the tone's icon.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// A button that fixes it, under the text.
    pub fn action(mut self, action: impl IntoElement) -> Self {
        self.actions.push(action.into_any_element());
        self
    }
}

impl ParentElement for Notice {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.text.extend(elements);
    }
}

impl Styled for Notice {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Notice {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens();
        let (ink, fill, edge) = self.colors(t);
        let icon = self.icon.unwrap_or_else(|| self.tone.icon(t));
        let line = t.text_xs * t.notice_leading;
        let pad = &t.notice_pad;
        let body = div()
            .flex()
            .flex_1()
            .flex_col()
            .gap(px(BODY_GAP))
            .min_w_0()
            .when_some(self.title, |body, title| {
                body.child(
                    div()
                        .text_color(t.fg)
                        .font_weight(FontWeight(t.weight_strong))
                        .child(title),
                )
            })
            .when(!self.text.is_empty(), |body| {
                body.child(div().text_color(t.fg_2).children(self.text))
            })
            .when(!self.actions.is_empty(), |body| {
                body.child(
                    div()
                        .flex()
                        .flex_wrap()
                        .gap(t.notice_actions_gap)
                        .mt(t.notice_actions_top)
                        .children(self.actions),
                )
            });
        let role = if self.tone == Tone::Danger {
            Role::Alert
        } else {
            Role::Status
        };
        let mut notice = div()
            .id(self.id)
            .role(role)
            .flex()
            .gap(t.notice_gap)
            .pt(pad.top)
            .pr(pad.right)
            .pb(pad.bottom)
            .pl(pad.left)
            .text_size(t.text_xs)
            .line_height(relative(t.notice_leading))
            .bg(fill)
            .border_1()
            .border_color(edge)
            .rounded(t.radius_md)
            .child(
                // A box one line tall, so the icon sits on the first line's middle.
                div()
                    .flex()
                    .flex_none()
                    .items_center()
                    .h(line)
                    .child(Icon::new(icon).size(t.notice_icon).color(ink)),
            )
            .child(body);
        notice.style().refine(&self.style);
        notice
    }
}
