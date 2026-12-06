//! EmptyState: a centered column with an icon tile, a title, a muted sentence and the action (the web `EmptyState`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, FontWeight, IntoElement, ParentElement, Refineable, SharedString,
    StyleRefinement, Window, div, relative, rems,
};

use super::icon::Icon;
use crate::icons::IconName;
use crate::root::IroExt;

// ── Constants ─────────────────────────────
// Literals in empty-state.css rather than tokens.
/// The widest it gets, in rems.
const MAX_WIDTH: f32 = 28.;
const TITLE_WEIGHT: f32 = 600.;

// ── Types ─────────────────────────────────
/// Why it's empty.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    /// Nothing's there yet.
    #[default]
    Neutral,
    /// Something's wrong: a missing folder.
    Warning,
}

/// A placeholder for an empty list: `EmptyState::new("No files yet").icon(IconName::Inbox).child("Files you add…")`.
#[derive(IntoElement)]
pub struct EmptyState {
    title: SharedString,
    icon: Option<IconName>,
    tone: Tone,
    text: Vec<AnyElement>,
    actions: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl EmptyState {
    /// A neutral placeholder saying `title`. Its sentence is its children.
    pub fn new(title: impl Into<SharedString>) -> Self {
        Self {
            title: title.into(),
            icon: None,
            tone: Tone::default(),
            text: Vec::new(),
            actions: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// The icon in the tile above the title.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// Why it's empty.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }

    /// A button that fills the area (or two).
    pub fn action(mut self, action: impl IntoElement) -> Self {
        self.actions.push(action.into_any_element());
        self
    }
}

impl ParentElement for EmptyState {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.text.extend(elements);
    }
}

impl Styled for EmptyState {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for EmptyState {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens();
        let (ink, fill, edge) = match self.tone {
            Tone::Neutral => (t.empty_icon_ink, t.empty_icon_fill, t.line),
            Tone::Warning => (t.warning, t.empty_warning_fill, t.empty_warning_edge),
        };
        let pad = &t.empty_pad;
        let tile = self.icon.map(|icon| {
            div()
                .flex()
                .flex_none()
                .items_center()
                .justify_center()
                .size(t.empty_icon)
                .mb(t.empty_icon_gap)
                .bg(fill)
                .border_1()
                .border_color(edge)
                .rounded(t.empty_icon_radius)
                .shadow(t.empty_icon_shadow.clone())
                .child(Icon::new(icon).size(t.empty_glyph).color(ink))
        });
        let mut empty = div()
            .flex()
            .flex_col()
            .gap(t.empty_gap)
            .items_center()
            .max_w(rems(MAX_WIDTH))
            .mx_auto()
            .pt(pad.top)
            .pr(pad.right)
            .pb(pad.bottom)
            .pl(pad.left)
            .text_center()
            .children(tile)
            .child(
                div()
                    .text_color(t.fg)
                    .text_size(t.empty_title_size)
                    .font_weight(FontWeight(TITLE_WEIGHT))
                    .child(self.title),
            )
            .when(!self.text.is_empty(), |empty| {
                // shortcut: no `text-wrap: balance`, GPUI wraps greedily; lines may break unevenly.
                empty.child(
                    div()
                        .text_color(t.fg_3)
                        .text_size(t.text_sm)
                        .line_height(relative(t.leading))
                        .children(self.text),
                )
            })
            .when(!self.actions.is_empty(), |empty| {
                empty.child(
                    div()
                        .flex()
                        .flex_wrap()
                        .justify_center()
                        .gap(t.space_2)
                        .mt(t.empty_action_gap)
                        .children(self.actions),
                )
            });
        empty.style().refine(&self.style);
        empty
    }
}
