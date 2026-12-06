//! Slider: pick a number by dragging along a thin track or with the arrow keys, under a label row that shows the
//! value. Double-clicking the track resets it. The web `Slider`, over gpui-base's (its `SliderState` holds the value,
//! range and step; the app listens for its `SliderEvent`s).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::slider::{Slider as Base, SliderIndicator, SliderThumb, SliderTrack};
/// The state an app keeps for each slider (value, range, step) and the events it sends while dragged and when let go.
pub use gpui_kit::base::slider::{SliderEvent, SliderState, SliderValue};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, ElementId, Entity, FontWeight, IntoElement, MouseButton, Refineable, SharedString,
    StyleRefinement, Window, div, px, relative, rems,
};

use super::shared::{DISABLED_OPACITY, keyboard_focus};
use crate::root::IroExt;
use crate::tokens::{Measure, Tokens};

// ── Constants ─────────────────────────────
// Literals in slider.css rather than tokens.
/// The track's thickness.
const TRACK: f32 = 4.;
/// The thumb's diameter: small, medium, large.
const THUMB: [f32; 3] = [12., 14., 18.];
/// The height that takes the pointer: small and medium, large.
const CONTROL: [f32; 2] = [20., 24.];
/// The see-through ring around the thumb: `0 0 0 3px`.
const RING: f32 = 3.;
/// The ring's color: `color-mix(in oklab, var(--iro-fg) 40%, transparent)`.
const RING_MIX: f32 = 0.4;
/// The slider's narrowest: `min-width: 8rem`.
const MIN_WIDTH: f32 = 8.;
/// The unit's gap after the value: `margin-left: 0.15em`.
const UNIT_GAP_EM: f32 = 0.15;

// ── Types ─────────────────────────────────
/// The thumb's size and the height that takes the pointer; the track stays thin.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
    Large,
}

/// The color the track fills with.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    #[default]
    Accent,
    /// The main action's color, for a setting of the main action itself.
    Action,
}

/// How the value shows in the label row.
type Format = Rc<dyn Fn(f32) -> SharedString>;

/// A slider over the app's `SliderState`: `Slider::new(&volume).label("Volume").marks([50., 70.]).reset_value(70.)`.
#[derive(IntoElement)]
pub struct Slider {
    state: Entity<SliderState>,
    label: Option<SharedString>,
    accessibility_label: Option<SharedString>,
    format: Option<Format>,
    unit: Option<SharedString>,
    marks: Vec<f32>,
    reset_value: Option<f32>,
    size: Size,
    tone: Tone,
    disabled: bool,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// The value as the web's `String(value)` shows it, without the float noise a step leaves (0.35000002).
fn plain(value: f32, step: f32) -> SharedString {
    let decimals = step
        .to_string()
        .split_once('.')
        .map_or(0, |(_, digits)| digits.len());
    let text = format!("{value:.decimals$}");
    match text.contains('.') {
        true => text
            .trim_end_matches('0')
            .trim_end_matches('.')
            .to_owned()
            .into(),
        false => text.into(),
    }
}

/// The value text's line height: a length in its own size, or a multiple of it.
fn value_leading<E: Styled>(element: E, t: &Tokens) -> E {
    match &t.slider_value_leading {
        Measure::Length(length) => element.line_height(length.at(t.text_xs)),
        Measure::Number(number) => element.line_height(relative(*number)),
        _ => element,
    }
}

/// A tick at `fraction` of the track, centered on it.
fn mark(fraction: f32, t: &Tokens) -> impl IntoElement {
    let (width, height) = (t.mark_width, t.mark_height);
    div()
        .absolute()
        .top(relative(0.5))
        .left(relative(fraction))
        .ml(-width / 2.)
        .mt(-height / 2.)
        .w(width)
        .h(height)
        .bg(t.fg_4)
        .rounded(width / 2.)
}

// ── Public API ────────────────────────────
impl Slider {
    /// A medium slider over `state`, with no label row.
    pub fn new(state: &Entity<SliderState>) -> Self {
        Self {
            state: state.clone(),
            label: None,
            accessibility_label: None,
            format: None,
            unit: None,
            marks: Vec::new(),
            reset_value: None,
            size: Size::default(),
            tone: Tone::default(),
            disabled: false,
            style: StyleRefinement::default(),
        }
    }

    /// A label above the track, with the value on the right. It is also the slider's name.
    pub fn label(mut self, label: impl Into<SharedString>) -> Self {
        self.label = Some(label.into());
        self
    }

    /// The name screen readers say when there's no label.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// How the value shows in the label row: `|v| format!("{}%", (v * 100.).round()).into()`.
    pub fn format(mut self, format: impl Fn(f32) -> SharedString + 'static) -> Self {
        self.format = Some(Rc::new(format));
        self
    }

    /// After the value: "px", "%".
    pub fn unit(mut self, unit: impl Into<SharedString>) -> Self {
        self.unit = Some(unit.into());
        self
    }

    /// Small ticks on the track at these values.
    pub fn marks(mut self, marks: impl IntoIterator<Item = f32>) -> Self {
        self.marks.extend(marks);
        self
    }

    /// Double-clicking the track goes back to this value.
    pub fn reset_value(mut self, value: f32) -> Self {
        self.reset_value = Some(value);
        self
    }

    /// The thumb's size and the height that takes the pointer.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// The color the track fills with.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }

    /// Faded, and ignores the pointer and keyboard.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl Styled for Slider {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Slider {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let id = ElementId::NamedInteger("iro-slider".into(), self.state.entity_id().as_u64());
        let (focus, focused) = keyboard_focus(&id, window, cx);
        // gpui-base's slider takes the handle as it is, so it joins Tab's order only as a tab stop.
        let focus = focus.tab_stop(true);
        let t = cx.tokens().clone();
        let state = self.state.read(cx);
        let (min, max, step) = (state.min_value(), state.max_value(), state.step_value());
        let value = state.value().end();
        // gpui-base's own thumb position (public, though left out of its docs), so a mapping the app set is kept.
        let filled = state.percentage().end;
        let thumb = px(match self.size {
            Size::Small => THUMB[0],
            Size::Medium => THUMB[1],
            Size::Large => THUMB[2],
        });
        let control = px(match self.size {
            Size::Large => CONTROL[1],
            _ => CONTROL[0],
        });
        let fill = match self.tone {
            Tone::Accent => t.accent,
            Tone::Action => t.action_hi,
        };
        let (rest, lit) = (t.fg.opacity(RING_MIX), t.thumb_focus_ring);
        let halo = thumb + px(2. * RING);
        let span = max - min;
        let marks: Vec<_> = self
            .marks
            .iter()
            .map(|at| mark(if span > 0. { (at - min) / span } else { 0. }, &t))
            .collect();

        let header = self.label.clone().map(|label| {
            let shown = match &self.format {
                Some(format) => format(value),
                None => plain(value, step),
            };
            let unit = self.unit.clone().map(|unit| {
                div()
                    .ml(t.text_xs * UNIT_GAP_EM)
                    .text_color(t.fg_3)
                    .child(unit)
            });
            // shortcut: the value is text; clicking it to type one, and `field`, arrive with NumberField (R7).
            let value = value_leading(div(), &t)
                .flex()
                .px(t.space_1)
                .text_color(t.slider_value_ink)
                .font_family(cx.iro().fonts().mono.clone())
                .text_size(t.text_xs)
                .child(shown)
                .children(unit);
            div()
                .flex()
                .gap(t.space_2)
                .items_center()
                .justify_between()
                .child(
                    div()
                        .text_color(t.fg_2)
                        .text_size(t.text_xs)
                        .font_weight(FontWeight(t.control_label_weight))
                        .child(label),
                )
                .child(value)
        });

        let reset = self.reset_value.filter(|_| !self.disabled).map(|reset| {
            let state = self.state.clone();
            move |event: &gpui_kit::MouseUpEvent, window: &mut Window, cx: &mut App| {
                if event.click_count == 2 {
                    state.update(cx, |state, cx| {
                        state.set_value(reset, window, cx);
                        cx.emit(SliderEvent::Change(reset.into()));
                        cx.emit(SliderEvent::Release(reset.into()));
                    });
                }
            }
        });
        let bar = SliderIndicator::new(&self.state)
            .relative()
            .w_full()
            .h(px(TRACK))
            .bg(t.track)
            .rounded_full()
            .children(marks)
            .child(
                div()
                    .absolute()
                    .top_0()
                    .left_0()
                    .h_full()
                    .w(relative(filled))
                    .bg(fill)
                    .rounded_full(),
            )
            // The ring is a round box behind the thumb: GPUI's spread shadow keeps the thumb's corners, so it squares off.
            .child(
                SliderThumb::new(&self.state)
                    .disabled(self.disabled)
                    .absolute()
                    .top(relative(0.5))
                    .left(relative(filled))
                    .ml(-halo / 2.)
                    .mt(-halo / 2.)
                    .size(halo)
                    .flex()
                    .items_center()
                    .justify_center()
                    .rounded_full()
                    .bg(if focused { lit } else { rest })
                    .when(!self.disabled, |ring| {
                        ring.active(move |style| style.bg(lit))
                    })
                    .child(
                        div()
                            .size(thumb)
                            .rounded_full()
                            .bg(t.thumb)
                            .shadow(t.shadow_thumb.clone()),
                    ),
            );
        // shortcut: the thumb doesn't grow under the pointer (`thumb-grow`, kon's 1.1): GPUI divs have no scale.
        let track = SliderTrack::new(&self.state)
            .disabled(self.disabled)
            .flex()
            .items_center()
            .h(control)
            .when(!self.disabled, |track| track.cursor_pointer())
            .when_some(reset, |track, reset| {
                track.on_mouse_up(MouseButton::Left, reset)
            })
            .child(bar);

        let name = self.label.or(self.accessibility_label);
        let mut slider = Base::new(&self.state)
            .disabled(self.disabled)
            .track_focus(&focus)
            .when_some(name, |slider, name| slider.accessibility_label(name))
            .flex()
            .flex_col()
            .gap(t.space_1)
            .w_full()
            .min_w(rems(MIN_WIDTH))
            .when(self.disabled, |slider| slider.opacity(DISABLED_OPACITY))
            .children(header)
            .child(track);
        slider.style().refine(&self.style);
        slider
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// Shown to the step's decimals, without trailing zeros, as `String(value)` shows it on the web.
    #[test]
    fn shows_the_value_plainly() {
        assert_eq!(plain(70., 1.), "70");
        assert_eq!(plain(0.35000002, 0.05), "0.35");
        assert_eq!(plain(0.4, 0.05), "0.4");
        assert_eq!(plain(1024., 64.), "1024");
        assert_eq!(plain(5.5, 0.5), "5.5");
    }
}
