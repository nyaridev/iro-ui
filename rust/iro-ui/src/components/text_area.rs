//! TextArea: several lines of text in the field look, growing with its text up to a number of rows. The web
//! `TextArea`, over gpui-base's textarea (the app's `TextareaState` holds the text, placeholder and events).

// ── Dependencies ──────────────────────────
use gpui_kit::base::RoleOverride;
use gpui_kit::base::input::InputBase;
/// The state an app keeps for each text area (text, placeholder) and the events it sends.
pub use gpui_kit::base::input::{InputEvent, TextareaState};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, ElementId, Entity, IntoElement, Refineable, Role, SharedString, StyleRefinement, Window,
    div, relative,
};

use super::shared::{FieldState, editor_focused, field_box, project};
use crate::root::IroExt;

// ── Constants ─────────────────────────────
/// How many rows it grows to by default: `maxRows = 12` in TextArea.tsx.
const MAX_ROWS: usize = 12;

// ── Types ─────────────────────────────────
/// A text area over the app's `TextareaState`: `TextArea::new(&notes).accessibility_label("Notes")`.
#[derive(IntoElement)]
pub struct TextArea {
    state: Entity<TextareaState>,
    accessibility_label: Option<SharedString>,
    invalid: bool,
    auto_grow: bool,
    max_rows: usize,
    mono: bool,
    disabled: bool,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl TextArea {
    /// A text area over `state`, growing with its text up to 12 rows.
    pub fn new(state: &Entity<TextareaState>) -> Self {
        Self {
            state: state.clone(),
            accessibility_label: None,
            invalid: false,
            auto_grow: true,
            max_rows: MAX_ROWS,
            mono: false,
            disabled: false,
            style: StyleRefinement::default(),
        }
    }

    /// The text area's name for screen readers; a `Field`'s label doesn't reach it.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// A red edge, and a red ring when focused. A `Field`'s error doesn't set it.
    pub fn invalid(mut self, invalid: bool) -> Self {
        self.invalid = invalid;
        self
    }

    /// Grows with its text (the default); off, it keeps the height it's given and scrolls.
    pub fn auto_grow(mut self, auto_grow: bool) -> Self {
        self.auto_grow = auto_grow;
        self
    }

    /// The most rows it grows to before it scrolls.
    pub fn max_rows(mut self, rows: usize) -> Self {
        self.max_rows = rows.max(1);
        self
    }

    /// The text in the mono font, a size down: code, JSON.
    pub fn mono(mut self, mono: bool) -> Self {
        self.mono = mono;
        self
    }

    /// Faded, and takes no typing or focus. Sets the state's own `disabled`.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl Styled for TextArea {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for TextArea {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let entity = self.state.entity_id();
        let id = ElementId::NamedInteger("iro-text-area".into(), entity.as_u64());
        project(
            &self.state,
            Some(Role::MultilineTextInput),
            self.accessibility_label,
            self.disabled,
            &t,
            cx,
        );
        // The rows go to the state only when they change: setting them always redraws.
        let rows = (self.auto_grow, self.max_rows);
        let applied = window.use_keyed_state(
            ElementId::NamedChild(id.clone().into(), "rows".into()),
            cx,
            |_, _| None,
        );
        if *applied.read(cx) != Some(rows) {
            applied.update(cx, |applied, _| *applied = Some(rows));
            self.state.update(cx, |state, cx| match self.auto_grow {
                true => state.set_auto_grow(1, self.max_rows, cx),
                false => state.set_rows(1, cx),
            });
        }
        let state = FieldState {
            focused: editor_focused(&self.state, window, cx),
            invalid: self.invalid,
            valid: false,
            disabled: self.disabled,
            fill_on_hover: true,
        };
        let fonts = cx.iro().fonts().clone();
        let text = if self.mono { t.text_xs } else { t.text_sm };

        let mut area = field_box(
            InputBase::new(id)
                .role(RoleOverride::Presentational)
                .semantic_owner(entity),
            state,
            t.radius_md,
            &t,
        )
        .disabled(self.disabled)
        .flex()
        .flex_col()
        .w_full()
        .min_h(t.text_area_min)
        .py(t.space_2)
        .px(t.field_pad)
        .text_size(text)
        .line_height(relative(t.leading))
        .when(self.mono, |area| area.font_family(fonts.mono.clone()))
        // The state itself, as gpui-base's `Textarea` renders it, so the frame stands for the editor.
        .child(div().flex_1().min_h_0().child(self.state.clone()));
        area.style().refine(&self.style);
        area
    }
}
