//! Fluted glass on the Lab's lake picture.

use iro_ui::rune::{El, col};
use iro_ui::{Button, FlutedGlass, Look, Slider};

use super::{State, lab_row, lake, landscape, original, px, slider, snippet, words};
use crate::Lab;

pub fn fluted(s: &Lab, id: usize, look: &Look) -> El {
    let c = look.root();
    let state = &s.shaders;
    let [width, refraction, dispersion] = state.fluted;
    let (refraction, dispersion) = (refraction / 100.0, dispersion / 100.0);
    let picture = if state.originals[2][id] {
        lake()
    } else {
        FlutedGlass::new()
            .width(width)
            .refraction(refraction)
            .dispersion(dispersion)
            .build(lake())
    };
    let mut controls = Vec::new();
    for (i, label, min, max, unit) in [
        (0, "Rib width", 8.0, 80.0, "pt"),
        (1, "Refraction", 0.0, 100.0, "%"),
        (2, "Dispersion", 0.0, 100.0, "%"),
    ] {
        controls.push(slider(
            Slider::new(format!("c{id}-fluted-{i}"), state.fluted[i])
                .label(label)
                .unit(unit)
                .range(min, max)
                .on_change(move |s: &mut Lab, v| s.shaders.fluted[i] = v)
                .build(look),
        ));
    }
    controls.push(lab_row([
        original(state, 2, id, look),
        Button::new("Reset")
            .key(format!("c{id}-reset-fluted"))
            .on_press(move |s: &mut Lab| {
                s.shaders.fluted = State::default().fluted;
                s.shaders.originals[2][id] = false;
            })
            .build(look),
    ]));
    let code = format!(
        "FlutedGlass::new().width({width:.1}).refraction({refraction:.2}).dispersion({dispersion:.2}).build(image)"
    );
    col()
        .w_full()
        .gap(px(c, "--iro-space-5"))
        .child(
            words(
                c,
                "Each rib bends the picture. Increase dispersion to separate the colors along its edges.",
                "var(--iro-text-sm)",
                "400",
                "--iro-fg-2",
            )
            .wrap(),
        )
        .child(landscape(look, picture))
        .child(lab_row(controls).gap(px(c, "--iro-space-5")))
        .child(snippet(s, id, look, code))
}
