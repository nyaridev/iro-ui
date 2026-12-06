//! The Slider page: with a label, marks and a reset, a formatted value, without a label, and disabled; then BlomboUI's
//! rows: marks, the small and large sizes, the action tone and number boxes, as on the web Lab. Rust has no
//! `SliderDefaults`, so the last two sliders set their size and number box themselves.

// ── Dependencies ──────────────────────────
use iro_ui::Slider;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, Window, div, px};
use iro_ui::slider::{Size, SliderEvent, SliderState, Tone};

use super::kit::{hint, kept, row, stack};

// ── Constants ─────────────────────────────
/// The first and last groups' box: `maxWidth: 360`.
const NARROW: f32 = 360.;
/// The grid's columns: two in `maxWidth: 720`, 12 px apart.
const COLUMN: f32 = 354.;

// ── Private helpers ───────────────────────
/// A slider's state kept under `key`: `min` to `max` in `step`s, starting at `value`.
fn state(
    key: &'static str,
    (min, max, step): (f32, f32, f32),
    value: f32,
    window: &mut Window,
    cx: &mut App,
) -> Entity<SliderState> {
    kept(
        key,
        SliderState::new()
            .min(min)
            .max(max)
            .step(step)
            .default_value(value),
        window,
        cx,
    )
}

/// Keeps sliders that show one value together, as the web page's shared `useState` does: when one moves, the
/// others follow.
fn link(key: &'static str, states: &[&Entity<SliderState>], window: &mut Window, cx: &mut App) {
    let start = states[0].read(cx).value().end();
    let last = kept(key, start, window, cx);
    let shown = *last.read(cx);
    let Some(moved) = states
        .iter()
        .map(|state| state.read(cx).value().end())
        .find(|value| *value != shown)
    else {
        return;
    };
    last.update(cx, |last, _| *last = moved);
    for state in states {
        if state.read(cx).value().end() != moved {
            state.update(cx, |state, cx| state.set_value(moved, window, cx));
        }
    }
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let volume = state("slider-volume", (0., 100., 1.), 70., window, cx);
    let saved = kept("slider-saved", 70., window, cx);
    // The app listens for `Release` to save: kept with the page, so it lasts as long as the slider.
    window.use_keyed_state("slider-saving", cx, |_, cx| {
        let saved = saved.clone();
        cx.subscribe(&volume, move |_, _, event: &SliderEvent, cx| {
            if let SliderEvent::Release(value) = event {
                saved.update(cx, |saved, cx| {
                    *saved = value.end();
                    cx.notify();
                });
            }
        })
    });
    let opacity = state("slider-opacity", (0., 1., 0.05), 0.35, window, cx);
    let unnamed = state("slider-unnamed", (0., 100., 1.), 40., window, cx);
    let disabled = state("slider-disabled", (0., 100., 1.), 60., window, cx);
    let steps = state("slider-steps", (1., 100., 1.), 28., window, cx);
    let steps_box = state("slider-steps-box", (1., 100., 1.), 28., window, cx);
    let amount = state("slider-amount", (0., 1., 0.01), 0.38, window, cx);
    let amount_action = state("slider-amount-action", (0., 1., 0.01), 0.38, window, cx);
    let half = state("slider-half", (0., 1., 0.1), 0.5, window, cx);
    let strength = state("slider-strength", (1., 15., 0.5), 5.5, window, cx);
    let width = state("slider-width", (256., 2048., 64.), 1024., window, cx);
    let height = state("slider-height", (256., 2048., 64.), 768., window, cx);
    link("slider-steps-link", &[&steps, &steps_box], window, cx);
    link("slider-amount-link", &[&amount, &amount_action], window, cx);
    let saved = *saved.read(cx);
    let column = |slider: Slider| div().w(px(COLUMN)).child(slider);

    stack()
        .child(
            stack()
                .w_full()
                .max_w(px(NARROW))
                .child(
                    Slider::new(&volume)
                        .label("Volume")
                        .reset_value(70.)
                        .marks([50., 70.]),
                )
                .child(hint(
                    format!("Saved: {saved}. Click the value to type one; double-click the track to reset to 70."),
                    cx,
                ))
                .child(
                    Slider::new(&opacity)
                        .label("Opacity")
                        .format(|value| format!("{}%", (value * 100.).round()).into()),
                )
                .child(Slider::new(&unnamed).accessibility_label("No label"))
                .child(Slider::new(&disabled).label("Disabled").disabled(true)),
        )
        .child(
            row()
                .items_start()
                .max_w(px(2. * COLUMN + 12.))
                .child(column(
                    Slider::new(&steps)
                        .label("Slider · Steps")
                        .reset_value(28.)
                        .marks([20., 30.]),
                ))
                .child(column(
                    Slider::new(&amount)
                        .label("Small · Amount")
                        .size(Size::Small),
                ))
                .child(column(
                    Slider::new(&amount_action)
                        .label("Action tone")
                        .tone(Tone::Action)
                        .size(Size::Large),
                ))
                .child(column(Slider::new(&half).label("Disabled").disabled(true)))
                .child(column(
                    Slider::new(&steps_box)
                        .label("Large with a number box · Steps")
                        .size(Size::Large)
                        .field(true),
                ))
                .child(column(
                    Slider::new(&strength)
                        .label("Number box · Strength")
                        .size(Size::Large)
                        .field(true),
                )),
        )
        .child(
            stack()
                .w_full()
                .max_w(px(NARROW))
                .child(hint("Two sliders, each large with a number box.", cx))
                .child(
                    Slider::new(&width)
                        .label("Width")
                        .unit("px")
                        .size(Size::Large)
                        .field(true),
                )
                .child(
                    Slider::new(&height)
                        .label("Height")
                        .unit("px")
                        .size(Size::Large)
                        .field(true),
                ),
        )
        .into_any_element()
}
