//! TextField: one line of text in the field look, with optional content before and after it and a clear button. The
//! web `TextField`, over gpui-base's input (the app's `InputState` holds the text, placeholder and events).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::RoleOverride;
use gpui_kit::base::input::InputBase;
/// The state an app keeps for each field (text, placeholder, mask) and the events it sends.
pub use gpui_kit::base::input::{InputEvent, InputState};
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, Entity, IntoElement, Pixels, Refineable, Role, SharedString,
    StyleRefinement, Window, div, px,
};

use super::icon::Icon;
use super::icon_button::{self, IconButton};
use super::shared::{FieldState, editor_focused, field_box, project};
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in text-field.css rather than tokens.
/// A slot's icon: `1.15em`.
const SLOT_ICON_EM: f32 = 1.15;
/// The field's border, counted out of a slot button's size: `calc(var(--field-h) - 2px - …)`.
const EDGES: f32 = 2.;

// ── Types ─────────────────────────────────
/// The field's height, padding and text size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
    Large,
}

/// What the clear button runs.
type ClearHandler = Rc<dyn Fn(&mut Window, &mut App)>;

/// Content before or after the text.
enum Slot {
    Icon(IconName),
    Element(AnyElement),
}

/// A text field over the app's `InputState`: `TextField::new(&query).start_icon(IconName::Search)`.
#[derive(IntoElement)]
pub struct TextField {
    state: Entity<InputState>,
    accessibility_label: Option<SharedString>,
    size: Size,
    start: Option<Slot>,
    end: Option<Slot>,
    invalid: bool,
    valid: bool,
    mono: bool,
    on_clear: Option<ClearHandler>,
    clear_label: SharedString,
    disabled: bool,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// The field's height, side padding, text size and corners.
fn metrics(size: Size, t: &Tokens) -> (Pixels, Pixels, Pixels, Pixels) {
    match size {
        Size::Small => (t.control_sm, t.space_2, t.text_xs, t.radius_sm),
        Size::Medium => (t.control_md, t.field_pad, t.text_sm, t.radius_md),
        Size::Large => (t.control_lg, t.space_3, t.text_base, t.radius_md),
    }
}

/// A slot: muted, its icon at 1.15 times the text.
fn slot(slot: Slot, text: Pixels, t: &Tokens) -> impl IntoElement {
    div()
        .flex()
        .flex_none()
        .items_center()
        .text_color(t.fg_3)
        .child(match slot {
            Slot::Icon(name) => Icon::new(name)
                .size(text * SLOT_ICON_EM)
                .color(t.fg_3)
                .into_any_element(),
            Slot::Element(element) => element,
        })
}

// ── Public API ────────────────────────────
impl TextField {
    /// A medium field over `state`.
    pub fn new(state: &Entity<InputState>) -> Self {
        Self {
            state: state.clone(),
            accessibility_label: None,
            size: Size::default(),
            start: None,
            end: None,
            invalid: false,
            valid: false,
            mono: false,
            on_clear: None,
            clear_label: "Clear".into(),
            disabled: false,
            style: StyleRefinement::default(),
        }
    }

    /// The field's name for screen readers; a `Field`'s label doesn't reach it.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// The height, padding and text size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// Content before the text: a token, a prefix.
    pub fn start(mut self, content: impl IntoElement) -> Self {
        self.start = Some(Slot::Element(content.into_any_element()));
        self
    }

    /// An icon before the text, muted, at the text's size.
    pub fn start_icon(mut self, icon: IconName) -> Self {
        self.start = Some(Slot::Icon(icon));
        self
    }

    /// Content after the text: a unit ("px"), a button.
    pub fn end(mut self, content: impl IntoElement) -> Self {
        self.end = Some(Slot::Element(content.into_any_element()));
        self
    }

    /// An icon after the text, muted, at the text's size.
    pub fn end_icon(mut self, icon: IconName) -> Self {
        self.end = Some(Slot::Icon(icon));
        self
    }

    /// A red edge, and a red ring when focused. A `Field`'s error doesn't set it.
    pub fn invalid(mut self, invalid: bool) -> Self {
        self.invalid = invalid;
        self
    }

    /// A green edge for a value confirmed good (a folder that exists). `invalid` wins.
    pub fn valid(mut self, valid: bool) -> Self {
        self.valid = valid;
        self
    }

    /// The text in the mono font, a size down: paths, ids.
    pub fn mono(mut self, mono: bool) -> Self {
        self.mono = mono;
        self
    }

    /// Shows a clear button while there's text, which runs this; the app empties the state.
    pub fn on_clear(mut self, handler: impl Fn(&mut Window, &mut App) + 'static) -> Self {
        self.on_clear = Some(Rc::new(handler));
        self
    }

    /// The clear button's name: "Clear" by default.
    pub fn clear_label(mut self, label: impl Into<SharedString>) -> Self {
        self.clear_label = label.into();
        self
    }

    /// Faded, and takes no typing or focus. Sets the state's own `disabled`.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl Styled for TextField {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for TextField {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let entity = self.state.entity_id();
        project(
            &self.state,
            Some(Role::TextInput),
            self.accessibility_label,
            self.disabled,
            &t,
            cx,
        );
        let (height, pad, text, radius) = metrics(self.size, &t);
        let state = FieldState {
            focused: editor_focused(&self.state, window, cx),
            invalid: self.invalid,
            valid: self.valid,
            disabled: self.disabled,
            fill_on_hover: true,
        };
        let filled = !self.state.read(cx).value().is_empty();
        let clear = self
            .on_clear
            .filter(|_| filled && !self.disabled)
            .map(|on_clear| {
                // A slot button sits as far from the field's top, bottom and end as the padding on that side.
                let side = height - px(EDGES) - t.space_1 * 2.;
                IconButton::new(
                    ElementId::NamedInteger("iro-text-field-clear".into(), entity.as_u64()),
                    IconName::Close,
                    self.clear_label,
                )
                .size(icon_button::Size::ExtraSmall)
                .tooltip(false)
                .on_click(move |_, window, cx| on_clear(window, cx))
                .w(side)
                .h(side)
            });
        let pad_right = if clear.is_some() && self.end.is_none() {
            t.space_1
        } else {
            pad
        };
        let fonts = cx.iro().fonts().clone();
        let input = div()
            .flex_1()
            .min_w_0()
            .when(self.mono, |input| {
                input.font_family(fonts.mono.clone()).text_size(t.text_xs)
            })
            // The state itself, as `Input` renders it: `Input` would add its name between the frame and the editor.
            .child(self.state.clone());

        let mut field = field_box(
            InputBase::new(ElementId::NamedInteger(
                "iro-text-field".into(),
                entity.as_u64(),
            ))
            // The editor is the text box; the frame only holds it.
            .role(RoleOverride::Presentational)
            .semantic_owner(entity),
            state,
            radius,
            &t,
        )
        .disabled(self.disabled)
        .flex()
        .items_center()
        .gap(t.space_2)
        .h(height)
        .pl(pad)
        .pr(pad_right)
        .text_size(text)
        .children(self.start.map(|start| slot(start, text, &t)))
        .child(input)
        .children(clear.map(|clear| slot(Slot::Element(clear.into_any_element()), text, &t)))
        .children(self.end.map(|end| slot(end, text, &t)));
        field.style().refine(&self.style);
        field
    }
}
