//! Slider's page: labelled, a formatted value, no label, disabled; then sizes and the action tone
//! (`web/src/components/slider/Slider.lab.tsx`; its marks, typed values and number boxes come with NumberField).

use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{Slider, SliderSize, Tone};

use crate::Lab;

fn percent(v: f32) -> String {
    format!("{}%", (v * 100.0).round())
}

fn two(v: f32) -> String {
    format!("{v:.2}")
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    let top = col().gap(12.0).w_full().max_w(360.0).children([
        Slider::new(key("volume"), s.volume)
            .label("Volume")
            .on_change(|s: &mut Lab, v| s.volume = v)
            .build(look),
        Slider::new(key("opacity"), s.opacity)
            .label("Opacity")
            .range(0.0, 1.0)
            .step(0.05)
            .format(percent)
            .on_change(|s: &mut Lab, v| s.opacity = v)
            .build(look),
        Slider::new(key("plain"), s.plain)
            .aria_label("No label")
            .on_change(|s: &mut Lab, v| s.plain = v)
            .build(look),
        Slider::new(key("off"), 60.0)
            .label("Disabled")
            .disabled(true)
            .build(look),
    ]);
    let cell = |e: El| col().w(260.0).child(e);
    let grid = row().flex_wrap().gap(12.0).w_full().max_w(720.0).children([
        cell(
            Slider::new(key("steps"), s.steps)
                .label("Slider · Steps")
                .range(1.0, 100.0)
                .on_change(|s: &mut Lab, v| s.steps = v)
                .build(look),
        ),
        cell(
            Slider::new(key("amount"), s.amount)
                .label("Small · Amount")
                .range(0.0, 1.0)
                .step(0.01)
                .format(two)
                .size(SliderSize::Sm)
                .on_change(|s: &mut Lab, v| s.amount = v)
                .build(look),
        ),
        cell(
            Slider::new(key("action"), s.amount)
                .label("Action tone")
                .range(0.0, 1.0)
                .step(0.01)
                .format(two)
                .tone(Tone::Action)
                .size(SliderSize::Lg)
                .on_change(|s: &mut Lab, v| s.amount = v)
                .build(look),
        ),
        cell(
            Slider::new(key("off2"), 0.5)
                .label("Disabled")
                .range(0.0, 1.0)
                .step(0.1)
                .disabled(true)
                .build(look),
        ),
    ]);
    col().gap(12.0).w_full().children([top, grid])
}
