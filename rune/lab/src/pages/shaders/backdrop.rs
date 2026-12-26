//! The backdrops (`web/lab/pages/EffectsPage.tsx`'s windows and tuner): the glows, the liquid or one layer, drawn across
//! a picture-sized window, with a control for each of its settings and for the glows and grain under all of them.

use iro_ui::backdrop::{LIQUID, Layer, Setting};
use iro_ui::rune::col;
use iro_ui::{Backdrop, Look, Switch};

use super::{Demo, Effect, colors, knob, landscape, plain, whole};
use crate::Lab;

/// The settings that take whole numbers only (the web's `WHOLE`).
const WHOLE: [&str; 3] = ["curtains", "gap", "reach"];

fn hint(shown: Effect) -> &'static str {
    match shown {
        Effect::Liquid => "Color flows slowly under the content, mixed from the background and the glows.",
        Effect::Layer(layer) => match layer {
            Layer::Mesh => "A mesh gradient of the glow colors, shifting slowly.",
            Layer::Ink => "Washes of ink spread and settle, as on wet paper.",
            Layer::Paper => "A warm sheet of paper with its fibers. It holds still unless animated.",
            Layer::Caustics => {
                "Sunlight through rippling water, in a net of light across a pool's floor. Set speed to zero to hold it still."
            }
            Layer::Contours => "Contour lines in the accent color, like a map's.",
            Layer::Aurora => "Curtains of colored light drift and fold.",
            Layer::Dust => "Specks of dust float in the light.",
            Layer::Rain => "Rain falls in fine streaks.",
            Layer::Grid => "A grid of dots that light up around the pointer. Move it over the picture.",
            Layer::Spotlight => "A soft light follows the pointer. Move it over the picture.",
        },
        _ => {
            "The look's glow colors, softly lit, with film grain, under every other backdrop. Clean has both off, so raise them \
             to see them."
        }
    }
}

/// What the page calls it.
pub fn name(shown: Effect) -> &'static str {
    match shown {
        Effect::Liquid => "Liquid",
        Effect::Layer(layer) => match layer {
            Layer::Mesh => "Mesh gradient",
            Layer::Ink => "Ink wash",
            Layer::Paper => "Paper",
            Layer::Caustics => "Caustics",
            Layer::Contours => "Contour lines",
            Layer::Aurora => "Aurora",
            Layer::Dust => "Dust",
            Layer::Rain => "Rain",
            Layer::Grid => "Dot grid",
            Layer::Spotlight => "Spotlight",
        },
        _ => "Glows and grain",
    }
}

/// What a setting is called: its own name, with a capital.
fn label(key: &'static str) -> &'static str {
    match key {
        "speed" => "Speed",
        "intensity" => "Intensity",
        "scale" => "Scale",
        "focus" => "Focus",
        "coverage" => "Coverage",
        "fibers" => "Fibers",
        "warmth" => "Warmth",
        "density" => "Density",
        "width" => "Line width",
        "height" => "Height",
        "rays" => "Rays",
        "curtains" => "Curtains",
        "count" => "Count",
        "size" => "Size",
        "shafts" => "Shafts of light",
        "amount" => "Amount",
        "mist" => "Mist",
        "gap" => "Gap",
        "reach" => "Reach",
        "lens" => "Lens",
        "specks" => "Specks",
        "glows" => "Glows behind",
        "grain" => "Film grain",
        other => other,
    }
}

pub fn demo(s: &Lab, id: usize, look: &Look, shown: Effect) -> Demo {
    let c = look.root();
    let own: Vec<Setting> = match shown {
        Effect::Liquid => LIQUID.to_vec(),
        Effect::Layer(layer) => layer.settings(),
        _ => Vec::new(),
    };
    // Under every one of them, at the look's own amounts to start with.
    let under: [Setting; 2] = [
        ("glows", c.length("--iro-glow-strength", 1.0).unwrap_or(0.0), 0.0, 1.0),
        ("grain", c.number("--iro-grain").unwrap_or(0.0), 0.0, 1.0),
    ];
    let value = |&(key, fallback, ..): &Setting| s.shaders.value(shown, key, fallback);
    let given: Vec<(&'static str, f32)> = own.iter().map(|setting| (setting.0, value(setting))).collect();
    let pointer = &s.shaders.own(shown, id).pointer;
    let mut backdrop = Backdrop::new()
        .glows(value(&under[0]))
        .grain(value(&under[1]))
        .pointer(pointer);
    backdrop = match shown {
        Effect::Liquid => backdrop.liquid(&given),
        Effect::Layer(layer) => backdrop.layer(layer, &given),
        _ => backdrop,
    };
    if let Some(color) = s.shaders.color(shown, look) {
        backdrop = backdrop.color(color);
    }

    let mut settings: Vec<_> = own
        .iter()
        .chain(&under)
        .map(|setting| {
            let &(key, fallback, min, max) = setting;
            if key == "animated" {
                let on = value(setting) == 1.0;
                return Switch::new(on)
                    .key(shown.key(id, key))
                    .label("Animated")
                    .on_toggle(move |s: &mut Lab| s.shaders.set(shown, key, if on { 0.0 } else { 1.0 }))
                    .build(look);
            }
            let (step, reads): (f32, fn(f32) -> String) = if WHOLE.contains(&key) {
                (1.0, whole)
            } else {
                (0.05, plain)
            };
            knob(key, label(key), fallback, (min, max), step, reads).slider(s, id, look, shown)
        })
        .collect();
    // Paper is its own warm white.
    if shown != Effect::Layer(Layer::Paper) {
        settings.push(colors(s, id, look, shown));
    }
    Demo {
        hint: hint(shown),
        stage: pointer.track(landscape(look, col().w_full().h_full().child(backdrop.build(look)))),
        actions: Vec::new(),
        settings,
    }
}
