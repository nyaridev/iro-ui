//! NumberField: a mono number in the field look with steppers, laid out as the style sets: a − and + at each end with
//! the number centered (kami, sumi), or arrows stacked after the number and its unit (kon). The web `NumberField`,
//! over gpui-base's `NumberInput` (the app's `InputState` holds the number, its range and step).

// ── Dependencies ──────────────────────────
use gpui_kit::base::NumberInput;
/// The state an app keeps for each number field (text, range, step) and the events it sends.
pub use gpui_kit::base::input::{InputEvent, InputState};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, ElementId, Entity, IntoElement, Pixels, Refineable, SharedString, StyleRefinement,
    TextAlign, Window, div, px,
};

use super::icon::Icon;
use super::shared::{FieldState, GROUP, editor_focused, field_box, project};
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in number-field.css rather than tokens.
/// The number's width: `width: 6ch`.
const NUMBER_CH: f32 = 6.;
/// The unit's padding after it: `calc(var(--iro-space-1) * 1.5)`.
const UNIT_PAD: f32 = 1.5;
/// A '0' in the mono fonts iro-ui bundles (JetBrains Mono, Geist Mono): 0.6 em.
// shortcut: gpui's `ch_width` reads them narrower (0.44 em); measure a shaped "0" if a style brings another mono.
const CH_EM: f32 = 0.6;

// ── Types ─────────────────────────────────
/// The box's height and the number's size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
    Large,
}

/// A number field over the app's `InputState`: `NumberField::new(&width).unit("px")`, with the range and step set on
/// the state (`InputState::new(window, cx).min(64.).max(4096.).step(8.)`).
#[derive(IntoElement)]
pub struct NumberField {
    state: Entity<InputState>,
    accessibility_label: Option<SharedString>,
    size: Size,
    unit: Option<SharedString>,
    invalid: bool,
    disabled: bool,
    decrement_label: SharedString,
    increment_label: SharedString,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// A stepper's width: the last `px` track of `stepper-columns` ("30px minmax(0, 1fr) auto 30px").
fn stepper_width(columns: &str) -> Option<Pixels> {
    columns
        .split_whitespace()
        .rev()
        .find_map(|track| track.strip_suffix("px")?.parse().ok())
        .map(px)
}

/// A stepper button: muted, lit under the pointer, with the style's sign or arrow.
fn stepper(
    button: gpui_kit::base::Button,
    up: bool,
    stacked: bool,
    (width, icon): (Pixels, Pixels),
    label: SharedString,
    disabled: bool,
    t: &Tokens,
) -> gpui_kit::base::Button {
    let name = match (up, stacked) {
        (true, false) => IconName::Plus,
        (false, false) => IconName::Minus,
        (true, true) => IconName::ChevronUp,
        (false, true) => IconName::ChevronDown,
    };
    let (rest, lit) = (if disabled { t.fg_4 } else { t.fg_3 }, t.fg);
    let rule = t.stepper_rule;
    button
        .group(GROUP)
        .accessibility_label(label)
        .w(width)
        .h_full()
        .flex()
        .items_center()
        .justify_center()
        .when(rule > px(0.), |button| {
            button
                .border_l(rule)
                .when(!up, |button| button.border_t(rule))
                .border_color(t.line)
        })
        .when(!disabled, |button| {
            let hover = t.field_hover;
            button.cursor_pointer().hover(move |style| style.bg(hover))
        })
        .child(
            Icon::new(name)
                .size(icon)
                .color(rest)
                .map(|icon| match disabled {
                    true => icon,
                    false => icon.group_hover_color(GROUP, lit),
                }),
        )
}

// ── Public API ────────────────────────────
impl NumberField {
    /// A medium number field over `state`.
    pub fn new(state: &Entity<InputState>) -> Self {
        Self {
            state: state.clone(),
            accessibility_label: None,
            size: Size::default(),
            unit: None,
            invalid: false,
            disabled: false,
            decrement_label: "Decrease".into(),
            increment_label: "Increase".into(),
            style: StyleRefinement::default(),
        }
    }

    /// The field's name for screen readers; a `Field`'s label doesn't reach it.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// The box's height and the number's size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// After the number: "px", "%".
    pub fn unit(mut self, unit: impl Into<SharedString>) -> Self {
        self.unit = Some(unit.into());
        self
    }

    /// A red edge. A `Field`'s error doesn't set it.
    pub fn invalid(mut self, invalid: bool) -> Self {
        self.invalid = invalid;
        self
    }

    /// Faded, and takes no typing, steps or focus. Sets the state's own `disabled`.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }

    /// The − button's name: "Decrease" by default.
    pub fn decrement_label(mut self, label: impl Into<SharedString>) -> Self {
        self.decrement_label = label.into();
        self
    }

    /// The + button's name: "Increase" by default.
    pub fn increment_label(mut self, label: impl Into<SharedString>) -> Self {
        self.increment_label = label.into();
        self
    }
}

impl Styled for NumberField {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for NumberField {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let entity = self.state.entity_id();
        // The spin button is gpui-base's frame, so the editor takes no role of its own.
        project(&self.state, None, None, self.disabled, &t, cx);
        // The arrows' layout lines the number up on the left; the signs' centers it. Notifies only when it changes.
        let stacked = t.stepper_sign.as_ref() == "none";
        self.state.update(cx, |state, cx| {
            state.set_text_align(
                if stacked {
                    TextAlign::Left
                } else {
                    TextAlign::Center
                },
                cx,
            )
        });
        let (height, radius, text) = match self.size {
            Size::Small => (t.control_sm, t.radius_sm, t.text_xs),
            Size::Medium => (t.control_md, t.radius_md, t.text_sm),
            Size::Large => (t.control_lg, t.radius_md, t.text_sm),
        };
        let mono = cx.iro().fonts().mono.clone();
        let step = (
            stepper_width(&t.stepper_columns).unwrap_or(height),
            t.stepper_icon.at(t.text_sm),
        );
        let state = FieldState {
            focused: editor_focused(&self.state, window, cx),
            invalid: self.invalid,
            valid: false,
            disabled: self.disabled,
            fill_on_hover: false,
        };
        let invalid_focus = self.invalid && state.focused;
        let disabled = self.disabled;

        let number = div()
            .flex()
            .items_center()
            .h_full()
            .min_w_0()
            .child(
                div().flex_1().min_w_0().child(
                    div()
                        // The input's content box: the inset is padding outside the 6ch.
                        .w(text * CH_EM * NUMBER_CH + t.stepper_inset)
                        .pl(t.stepper_inset)
                        .font_family(mono)
                        .text_color(if disabled { t.input_disabled_ink } else { t.fg })
                        .child(self.state.clone()),
                ),
            )
            .when_some(self.unit, |number, unit| {
                number.child(
                    div()
                        .flex_none()
                        .pr(t.space_1 * UNIT_PAD)
                        .text_color(t.fg_3)
                        .text_size(t.text_xs)
                        .child(unit),
                )
            });
        let (dec_label, inc_label) = (self.decrement_label, self.increment_label);
        let (dec_t, inc_t) = (t.clone(), t.clone());
        let input = NumberInput::new(&self.state)
            .disabled(disabled)
            .when_some(self.accessibility_label, |input, label| {
                input.accessibility_label(label)
            })
            .when(stacked, |input| input.controls_right())
            .decrement_button(move |button| {
                stepper(button, false, stacked, step, dec_label, disabled, &dec_t)
            })
            .increment_button(move |button| {
                stepper(button, true, stacked, step, inc_label, disabled, &inc_t)
            })
            .input(number)
            .size_full()
            .text_size(text);

        let group = field_box(
            div().id(ElementId::NamedInteger(
                "iro-number-field".into(),
                entity.as_u64(),
            )),
            state,
            radius,
            &t,
        );
        // number-field.css differs from the text field's look: the disabled edge stays, and focus keeps its own ring
        // under an invalid edge.
        let mut group = group
            .when(disabled, |group| group.border_color(t.edge))
            .when(invalid_focus, |group| {
                group
                    .border_color(t.field_invalid_edge)
                    .shadow(t.field_focus_ring.clone())
            })
            .flex()
            .h(height)
            .overflow_hidden()
            .child(input);
        group.style().refine(&self.style);
        group
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// The stepper's track is the last fixed one, whichever end the steppers sit at.
    #[test]
    fn reads_the_steppers_width() {
        assert_eq!(
            stepper_width("30px minmax(0, 1fr) auto 30px"),
            Some(px(30.))
        );
        assert_eq!(stepper_width("minmax(0, 1fr) auto 20px"), Some(px(20.)));
        assert_eq!(stepper_width("minmax(0, 1fr) auto"), None);
    }
}
