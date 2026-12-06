//! SectionTitle: a row with a muted icon, an uppercase heading that takes the space, then the actions (the web
//! `SectionTitle`).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, FontWeight, IntoElement, Refineable, Role, SharedString,
    StyleRefinement, Window, div,
};

use super::icon::Icon;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Measure;

// ── Constants ─────────────────────────────
// Literals in section-title.css rather than tokens.
/// The icon's size, in the surrounding text size.
const ICON_EM: f32 = 1.1;
const WEIGHT: f32 = 600.;
/// The heading level when none is given.
const LEVEL: usize = 3;

// ── Types ─────────────────────────────────
/// A section heading: `SectionTitle::new("Layers").icon(IconName::Layers).action(Button::new(..))`.
#[derive(IntoElement)]
pub struct SectionTitle {
    title: SharedString,
    icon: Option<IconName>,
    level: usize,
    actions: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl SectionTitle {
    /// A level-3 heading saying `title`; the style draws it in capitals.
    pub fn new(title: impl Into<SharedString>) -> Self {
        Self {
            title: title.into(),
            icon: None,
            level: LEVEL,
            actions: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// A muted icon before the title.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// The heading level for screen readers: 2, 3 or 4.
    pub fn level(mut self, level: usize) -> Self {
        self.level = level;
        self
    }

    /// A control at the end of the row: "Reset", a ⋯ menu.
    pub fn action(mut self, action: impl IntoElement) -> Self {
        self.actions.push(action.into_any_element());
        self
    }
}

impl Styled for SectionTitle {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for SectionTitle {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let font_size = window.text_style().font_size.to_pixels(window.rem_size());
        let t = cx.tokens();
        let heading = div()
            .id(ElementId::Name(
                format!("iro-section-{}", self.title).into(),
            ))
            .role(Role::Heading)
            .aria_level(self.level)
            .flex_1()
            .text_color(t.fg_3)
            .text_size(t.text_2xs)
            .font_weight(FontWeight(WEIGHT))
            // shortcut: no `letter-spacing: 0.08em`, GPUI's text has no tracking; add it when GPUI does.
            .child(self.title.to_uppercase());
        let mut row = div()
            .flex()
            .gap(t.space_2)
            .items_center()
            .map(|row| match &t.section_title_height {
                Measure::Length(height) => row.min_h(height.at(font_size)),
                _ => row,
            })
            .children(
                self.icon
                    .map(|icon| Icon::new(icon).size(font_size * ICON_EM).color(t.fg_3)),
            )
            .child(heading)
            .children(self.actions);
        row.style().refine(&self.style);
        row
    }
}
