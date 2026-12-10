//! How a popup opens and closes (`popup.css` → Motion): it fades in over `dur-fast` with `ease` and slides out from its
//! trigger over `dur` with `ease-pop`; closing, a copy fades out and slides back over `dur-fast`.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;
use std::time::{Duration, Instant};

use gpui_kit::base::POPUP_PRIORITY;
use gpui_kit::base::motion::{Easing as Curve, LinearStop};
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, Bounds, Div, ElementId, Entity, IntoElement, Pixels, Window, anchored,
    deferred, div, px,
};

use crate::root::{IroExt, Motion};
use crate::tokens::{Easing, Tokens};

// ── Constants ─────────────────────────────
/// How far it slides, in px. GPUI can't scale a box, so this stands for popup.css's
/// `scale(calc(1 - 0.04 * var(--iro-travel)))` from the trigger's side.
const SLIDE: f32 = 4.;

// ── Types ─────────────────────────────────
/// Which way a popup lies from its trigger, so it slides out that way.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum Toward {
    Up,
    Down,
    Left,
    Right,
}

/// What a popup's closing copy needs: whether it's open, where its panel was last placed and when it closed. Kept by
/// the component that draws the popup (`closing_state`).
#[derive(Clone, Default)]
pub(crate) struct Closing {
    /// Whether it's open, as the component last saw it.
    pub(crate) open: bool,
    /// Where the panel was last placed, for its positioner's `on_position`.
    pub(crate) bounds: Rc<Cell<Option<Bounds<Pixels>>>>,
    closed: Option<Instant>,
}

// ── Private helpers ───────────────────────
/// A token's curve at `progress`, overshoot kept.
fn sample(easing: &Easing, progress: f32) -> f32 {
    let curve = match easing {
        Easing::Bezier([x1, y1, x2, y2]) => Curve::cubic_bezier(*x1, *y1, *x2, *y2),
        Easing::Linear(stops) => {
            Curve::linear_stops(stops.iter().map(|&(output, at)| LinearStop::at(output, at)))
        }
    };
    curve.map_or(progress, |curve| curve.sample(progress))
}

/// How far `elapsed` is through `length`, from 0 to 1; a zero length is done at once.
fn through(elapsed: Duration, length: Duration) -> f32 {
    if length.is_zero() {
        1.
    } else {
        (elapsed.as_secs_f32() / length.as_secs_f32()).min(1.)
    }
}

/// The opacity and how far it still has to slide, `elapsed` after it opened.
fn at(elapsed: Duration, t: &Tokens) -> (f32, Pixels) {
    let fade = sample(&t.ease, through(elapsed, t.dur_fast)).clamp(0., 1.);
    let slide = sample(&t.ease_pop, through(elapsed, t.dur));
    (fade, px(SLIDE * t.travel * (1. - slide)))
}

/// The opacity and how far it has slid back, `elapsed` after it closed.
fn leaving(elapsed: Duration, t: &Tokens) -> (f32, Pixels) {
    let progress = through(elapsed, t.dur_fast);
    let fade = 1. - sample(&t.ease, progress).clamp(0., 1.);
    (fade, px(SLIDE * t.travel * sample(&t.ease_pop, progress)))
}

/// `panel` at `fade`, `gap` back toward its trigger.
fn placed(panel: impl IntoElement, toward: Toward, fade: f32, gap: Pixels) -> Div {
    let panel = div().relative().opacity(fade).child(panel);
    match toward {
        Toward::Down => panel.top(-gap),
        Toward::Up => panel.top(gap),
        Toward::Right => panel.left(-gap),
        Toward::Left => panel.left(gap),
    }
}

// ── Public API ────────────────────────────
/// `panel` as it opens, timed under `id`: the time is kept while the panel is drawn, so it starts again each time it
/// opens. Nothing moves when motion is off.
pub(crate) fn opening(
    id: impl Into<ElementId>,
    toward: Toward,
    panel: impl IntoElement,
    window: &mut Window,
    cx: &mut App,
) -> Div {
    let now = cx.background_executor().now();
    let opened = *window.use_keyed_state(id, cx, |_, _| now).read(cx);
    let elapsed = now.saturating_duration_since(opened);
    let t = cx.tokens();
    // Done by the clock, not by where the curve lands: a curve that ends a hair off 1 would ask for frames forever.
    let still = cx.iro().look().motion == Motion::Off || elapsed >= t.dur.max(t.dur_fast);
    let (fade, gap) = if still { (1., px(0.)) } else { at(elapsed, t) };
    if !still {
        window.request_animation_frame();
    }
    placed(panel, toward, fade, gap)
}

impl Closing {
    /// Notes it opening or closing: closing starts its copy's fade.
    pub(crate) fn set_open(&mut self, open: bool, cx: &App) {
        if self.open && !open {
            self.closed = Some(cx.background_executor().now());
        }
        self.open = open;
    }
}

/// A popup's closing state under `id`, brought up to `open` when the component knows it; a component whose open state
/// is gpui-base's passes `None` and calls `set_open` from `on_open_change`.
pub(crate) fn closing_state(
    id: impl Into<ElementId>,
    open: Option<bool>,
    window: &mut Window,
    cx: &mut App,
) -> Entity<Closing> {
    let state = window.use_keyed_state(id, cx, |_, _| Closing::default());
    if let Some(open) = open
        && state.read(cx).open != open
    {
        state.update(cx, |state, cx| state.set_open(open, cx));
    }
    state
}

/// The copy of a closed popup's panel, fading out where it was over `dur-fast`; `None` while it's open, once the fade
/// is over, when it never opened, or when motion is off. `panel` draws the copy, which must take no input.
pub(crate) fn closing(
    state: &Closing,
    toward: Toward,
    panel: impl FnOnce(&mut Window, &mut App) -> AnyElement,
    window: &mut Window,
    cx: &mut App,
) -> Option<AnyElement> {
    if state.open {
        return None;
    }
    let (closed, bounds) = (state.closed?, state.bounds.get()?);
    let elapsed = cx
        .background_executor()
        .now()
        .saturating_duration_since(closed);
    if cx.iro().look().motion == Motion::Off || elapsed >= cx.tokens().dur_fast {
        return None;
    }
    let (fade, gap) = leaving(elapsed, cx.tokens());
    window.request_animation_frame();
    let copy = placed(panel(window, cx), toward, fade, gap).w(bounds.size.width);
    Some(
        deferred(anchored().position(bounds.origin).child(copy))
            .with_priority(POPUP_PRIORITY)
            .into_any_element(),
    )
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;
    use crate::tokens::{resolve, styles};

    /// It opens from unseen and a slide away into place, opaque once `dur-fast` is over, and closes the other way; at
    /// reduced it only fades.
    #[test]
    fn fades_in_and_slides_into_place() {
        let sumi = styles().iter().find(|style| style.name == "sumi").unwrap();
        let look = format!("{}/{}/normal", sumi.themes[0], sumi.accents[0]);
        let t = resolve(sumi.name, &look, None);
        assert_eq!(at(Duration::ZERO, &t), (0., px(SLIDE)));
        assert_eq!(at(t.dur_fast, &t).0, 1.);
        assert_eq!(at(t.dur, &t), (1., px(0.)));

        assert_eq!(leaving(Duration::ZERO, &t), (1., px(0.)));
        assert_eq!(leaving(t.dur_fast, &t), (0., px(SLIDE)));

        let still = resolve(sumi.name, &look, Some("reduced"));
        assert_eq!(at(Duration::ZERO, &still), (0., px(0.)));
        assert_eq!(leaving(still.dur_fast, &still), (0., px(0.)));
    }
}
