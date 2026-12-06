//! The value in a Slider's label row: text that turns into a box to type a value when clicked, or a number box with
//! steppers (`field`). iro-ui keeps the box in step with the slider (ADR-0031).

// ── Dependencies ──────────────────────────
use gpui_kit::base::StepAction;
use gpui_kit::base::input::{InputEvent, InputState, NumberInputEvent};
use gpui_kit::base::slider::{SliderEvent, SliderState};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, ElementId, Entity, Focusable, IntoElement, Role, SharedString, Subscription, TextAlign,
    Window, div, px, relative, rems,
};

use super::number_field::{NumberField, Size as NumberSize};
use super::shared::{Colors, Look, control, project};
use crate::root::IroExt;
use crate::tokens::{Measure, Tokens};

// ── Constants ─────────────────────────────
// Literals in slider.css rather than tokens.
/// The value's box: `width: 7ch` of the mono text, whose '0' is 0.6 em.
const VALUE_CH: f32 = 7. * 0.6;
/// The number box's width: `width: 5.25rem`.
const FIELD_REM: f32 = 5.25;
/// The unit's gap after the value: `margin-left: 0.15em`.
const UNIT_GAP_EM: f32 = 0.15;
/// The value's focus ring sits this far out: `outline-offset: 1px`.
const RING_OFFSET: f32 = 1.;
/// The typing box's edge, drawn inside: `box-shadow: inset 0 0 0 1px`.
const EDGE: f32 = 1.;

// ── Types ─────────────────────────────────
/// What a slider's value row needs to draw.
pub(crate) struct ValueRow {
    pub(crate) id: ElementId,
    pub(crate) state: Entity<SliderState>,
    pub(crate) shown: SharedString,
    pub(crate) unit: Option<SharedString>,
    pub(crate) label: SharedString,
    pub(crate) field: bool,
    pub(crate) disabled: bool,
}

/// The box a slider's value is typed in, and whether it shows (text mode).
struct Typing {
    entry: Entity<InputState>,
    editing: Entity<bool>,
}

// ── Private helpers ───────────────────────
/// `value` snapped to the step from `min` and kept in the range, without the float noise a step leaves.
pub(crate) fn snap(value: f32, (min, max, step): (f32, f32, f32)) -> f32 {
    let snapped = if step > 0. {
        min + ((value - min) / step).round() * step
    } else {
        value
    };
    let decimals = step
        .to_string()
        .split_once('.')
        .map_or(0, |(_, digits)| digits.len());
    let scale = 10_f32.powi(decimals as i32);
    (snapped.clamp(min, max) * scale).round() / scale
}

/// What someone typed, as a value in the range on the step; `None` when it isn't a number. A decimal comma counts.
pub(crate) fn parse_typed(text: &str, range: (f32, f32, f32)) -> Option<f32> {
    let number: f32 = text.trim().replace(',', ".").parse().ok()?;
    number.is_finite().then(|| snap(number, range))
}

/// The slider's range and step.
fn range(state: &SliderState) -> (f32, f32, f32) {
    (state.min_value(), state.max_value(), state.step_value())
}

/// Moves the slider to `value` as a finished drag does: `Change`, then `Release`, so an app saving on `Release` saves it.
fn commit(slider: &Entity<SliderState>, value: f32, window: &mut Window, cx: &mut App) {
    slider.update(cx, |state, cx| {
        if state.value().end() == value {
            return;
        }
        state.set_value(value, window, cx);
        cx.emit(SliderEvent::Change(value.into()));
        cx.emit(SliderEvent::Release(value.into()));
    });
}

/// Commits the box's text to the slider, if it's a number.
fn commit_typed(
    slider: &Entity<SliderState>,
    entry: &Entity<InputState>,
    window: &mut Window,
    cx: &mut App,
) {
    let text = entry.read(cx).value();
    if let Some(value) = parse_typed(&text, range(slider.read(cx))) {
        commit(slider, value, window, cx);
    }
}

/// The box and its flag, kept under the slider's id, with the listeners that commit what's typed and stepped.
fn typing(
    id: &ElementId,
    slider: &Entity<SliderState>,
    window: &mut Window,
    cx: &mut App,
) -> Typing {
    let key = |name: &'static str| ElementId::NamedChild(id.clone().into(), name.into());
    let entry = window.use_keyed_state(key("entry"), cx, InputState::new);
    let editing = window.use_keyed_state(key("editing"), cx, |_, _| false);
    let (slider, entry_events, editing_events) = (slider.clone(), entry.clone(), editing.clone());
    window.use_keyed_state(key("listeners"), cx, move |window, cx| {
        let stepped = slider.clone();
        [
            cx.subscribe_in(
                &entry_events,
                window,
                move |_: &mut Vec<Subscription>, entry, event: &InputEvent, window, cx| {
                    if matches!(event, InputEvent::PressEnter { .. } | InputEvent::Blur) {
                        commit_typed(&slider, entry, window, cx);
                        editing_events.update(cx, |editing, cx| {
                            *editing = false;
                            cx.notify();
                        });
                    }
                },
            ),
            // The box's state has no step of its own, so gpui-base hands its steppers and arrows to iro-ui.
            cx.subscribe_in(
                &entry_events,
                window,
                move |_: &mut Vec<Subscription>, entry, event: &NumberInputEvent, window, cx| {
                    let NumberInputEvent::Step(action) = event;
                    let state = stepped.read(cx);
                    let (current, range) = (state.value().end(), range(state));
                    let delta = match action {
                        StepAction::Increment => range.2,
                        StepAction::Decrement => -range.2,
                    };
                    let next = snap(current + delta, range);
                    commit(&stepped, next, window, cx);
                    // The box keeps focus while stepped, so it isn't refreshed with the slider.
                    let text = super::slider::plain(next, range.2);
                    entry.update(cx, |entry, cx| entry.set_value(text, window, cx));
                },
            ),
        ]
        .into()
    });
    Typing { entry, editing }
}

/// The value's line height: a length in its own size, or a multiple of it.
fn value_leading<E: Styled>(element: E, t: &Tokens) -> E {
    match &t.slider_value_leading {
        Measure::Length(length) => element.line_height(length.at(t.text_xs)),
        Measure::Number(number) => element.line_height(relative(*number)),
        _ => element,
    }
}

// ── Public API ────────────────────────────
/// The value row's right side: the value as text to click and type, the typing box, or the number box.
pub(crate) fn value_row(row: ValueRow, window: &mut Window, cx: &mut App) -> impl IntoElement {
    let t = cx.tokens().clone();
    let mono = cx.iro().fonts().mono.clone();
    let ValueRow {
        id,
        state: slider,
        shown,
        unit,
        label,
        field,
        disabled,
    } = row;
    let Typing { entry, editing } = typing(&id, &slider, window, cx);
    let value = slider.read(cx).value().end();
    let typed = entry.read(cx).value();
    let focused = entry.read(cx).focus_handle(cx).is_focused(window);
    // The box follows the slider unless someone is typing in it. Its text is compared with what would be written, so
    // a value off the step grid (0.33 at 0.05) is written once rather than every frame.
    let text = super::slider::plain(value, slider.read(cx).step_value());
    if !focused && typed != text {
        entry.update(cx, |entry, cx| entry.set_value(text, window, cx));
    }

    if field {
        return NumberField::new(&entry)
            .size(NumberSize::Small)
            .when_some(unit, |field, unit| field.unit(unit))
            .disabled(disabled)
            .accessibility_label(format!("{label} value"))
            .flex_none()
            .w(rems(FIELD_REM))
            .into_any_element();
    }

    let width = t.text_xs * VALUE_CH;
    if *editing.read(cx) {
        project(
            &entry,
            Some(Role::TextInput),
            Some("Type a value".into()),
            disabled,
            &t,
            cx,
        );
        entry.update(cx, |entry, cx| entry.set_text_align(TextAlign::Right, cx));
        let (cancel_entry, cancel_editing, cancel_slider) =
            (entry.clone(), editing.clone(), slider.clone());
        return value_leading(div(), &t)
            .w(width)
            .px(t.space_1)
            .bg(t.field)
            .border(px(EDGE))
            .border_color(t.focus)
            .rounded(t.radius_xs)
            .font_family(mono)
            .text_size(t.text_xs)
            .text_color(t.fg)
            .capture_key_down(move |event, window, cx| {
                if event.keystroke.key == "escape" {
                    // Back to the slider's value first, so the blur that follows commits nothing.
                    let value = cancel_slider.read(cx).value().end();
                    let text = super::slider::plain(value, cancel_slider.read(cx).step_value());
                    cancel_entry.update(cx, |entry, cx| entry.set_value(text, window, cx));
                    cancel_editing.update(cx, |editing, cx| {
                        *editing = false;
                        cx.notify();
                    });
                    cx.stop_propagation();
                }
            })
            .child(entry.clone())
            .into_any_element();
    }

    let unit_text = unit.clone().unwrap_or_default();
    let look = Look::new(
        Colors::bare(t.slider_value_ink),
        Some(Colors::new(t.fg, t.field, t.field)),
        t.radius_xs,
        t.focus,
    );
    let look = Look {
        border: px(0.),
        ring_offset: px(RING_OFFSET),
        ..look
    };
    let open = {
        let (entry, editing) = (entry.clone(), editing.clone());
        move |_: &gpui_kit::ClickEvent, window: &mut Window, cx: &mut App| {
            editing.update(cx, |editing, cx| {
                *editing = true;
                cx.notify();
            });
            entry.update(cx, |entry, cx| {
                entry.focus(window, cx);
                entry.select_all(window, cx);
            });
        }
    };
    value_leading(
        control(
            ElementId::NamedChild(id.into(), "value".into()),
            look,
            disabled,
            window,
            cx,
        ),
        &t,
    )
    .accessibility_label(format!("{shown}{unit_text}, click to type a value"))
    .when(!disabled, |value| value.cursor_text())
    .flex()
    .justify_end()
    .w(width)
    .px(t.space_1)
    .font_family(mono)
    .text_size(t.text_xs)
    .child(shown)
    .when_some(unit, |value, unit| {
        value.child(
            div()
                .ml(t.text_xs * UNIT_GAP_EM)
                .text_color(t.fg_3)
                .child(unit),
        )
    })
    .on_click(open)
    .into_any_element()
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// Typed text snaps to the step from the least, stays in the range, takes a comma, and isn't read when it isn't a
    /// number, as the web's `parseTyped`.
    #[test]
    fn reads_what_was_typed() {
        let range = (0., 1., 0.05);
        assert_eq!(parse_typed("0.33", range), Some(0.35));
        assert_eq!(parse_typed(" 0,4 ", range), Some(0.4));
        assert_eq!(parse_typed("7", range), Some(1.));
        assert_eq!(parse_typed("-3", range), Some(0.));
        assert_eq!(parse_typed("half", range), None);
        assert_eq!(parse_typed("1030", (256., 2048., 64.)), Some(1024.));
        assert_eq!(parse_typed("5.4", (1., 15., 0.5)), Some(5.5));
    }
}
