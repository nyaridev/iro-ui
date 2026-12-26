//! A page for each backdrop (`web/lab/pages/EffectsPage.tsx`'s windows and tuner): the glows, the liquid or one layer,
//! drawn across a picture-sized window, with a control for each of its settings and the call that draws it.

use iro_ui::backdrop::{LIQUID, Layer, Setting};
use iro_ui::rune::{El, col};
use iro_ui::{Backdrop, Button, Look, Slider, Switch};

use super::{lab_row, landscape, px, slider, snippet, words};
use crate::Lab;

/// Which backdrop a page shows.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Shown {
    /// The background with its glows and grain, under every other layer.
    Glows,
    Liquid,
    Layer(Layer),
}

/// The settings that take whole numbers only (the web's `WHOLE`).
const WHOLE: [&str; 3] = ["curtains", "gap", "reach"];

/// What the page says the backdrop does.
fn hint(shown: Shown) -> &'static str {
    match shown {
        Shown::Glows => {
            "The look's glow colors, softly lit, with film grain, under every other backdrop. Clean has both off, so raise them \
             to see them."
        }
        Shown::Liquid => "Color flows slowly under the content, mixed from the background and the glows.",
        Shown::Layer(layer) => match layer {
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
    }
}

/// What the sidebar calls it.
pub fn name(shown: Shown) -> &'static str {
    match shown {
        Shown::Glows => "Glows and grain",
        Shown::Liquid => "Liquid",
        Shown::Layer(layer) => match layer {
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
    }
}

pub fn page(s: &Lab, id: usize, look: &Look, shown: Shown) -> El {
    let c = look.root();
    let state = &s.shaders;
    let settings: Vec<Setting> = match shown {
        // They start at the look's own amounts.
        Shown::Glows => vec![
            ("glows", c.length("--iro-glow-strength", 1.0).unwrap_or(0.0), 0.0, 1.0),
            ("grain", c.number("--iro-grain").unwrap_or(0.0), 0.0, 1.0),
        ],
        Shown::Liquid => LIQUID.to_vec(),
        Shown::Layer(layer) => layer.settings(),
    };
    let value = |key: &str, fallback: f32| {
        state
            .backdrop
            .iter()
            .find(|(at, k, _)| *at == shown && *k == key)
            .map_or(fallback, |(.., v)| *v)
    };
    let given: Vec<(&'static str, f32)> = settings
        .iter()
        .map(|&(key, fallback, ..)| (key, value(key, fallback)))
        .collect();
    let pointer = &state.pointers[id];
    let backdrop = match shown {
        Shown::Glows => Backdrop::new().glows(given[0].1).grain(given[1].1),
        Shown::Liquid => Backdrop::new().liquid(&given),
        Shown::Layer(layer) => Backdrop::new().layer(layer, &given).pointer(pointer),
    };
    let card = pointer.track(landscape(look, col().w_full().h_full().child(backdrop.build(look))));

    let mut controls = Vec::new();
    for &(key, fallback, min, max) in &settings {
        let v = value(key, fallback);
        let set = move |s: &mut Lab, v: f32| {
            let values = &mut s.shaders.backdrop;
            values.retain(|(at, k, _)| !(*at == shown && *k == key));
            values.push((shown, key, v));
        };
        controls.push(if key == "animated" {
            Switch::new(v == 1.0)
                .key(format!("c{id}-backdrop-{key}"))
                .label("Animated")
                .on_toggle(move |s: &mut Lab| set(s, if v == 1.0 { 0.0 } else { 1.0 }))
                .build(look)
        } else {
            let whole = WHOLE.contains(&key);
            let mut label = key.to_string();
            label[..1].make_ascii_uppercase();
            slider(
                Slider::new(format!("c{id}-backdrop-{key}"), v)
                    .label(label)
                    .range(min, max)
                    .step(if whole { 1.0 } else { 0.05 })
                    .format(if whole {
                        |v| format!("{v:.0}")
                    } else {
                        |v| format!("{v:.2}")
                    })
                    .on_change(set)
                    .build(look),
            )
        });
    }
    if !settings.is_empty() {
        controls.push(
            Button::new("Reset")
                .key(format!("c{id}-backdrop-reset"))
                .on_press(move |s: &mut Lab| s.shaders.backdrop.retain(|(at, ..)| *at != shown))
                .build(look),
        );
    }

    // The call names only the settings moved off their defaults.
    let args = given
        .iter()
        .zip(&settings)
        .filter(|((_, v), (_, fallback, ..))| v != fallback)
        .map(|((key, v), _)| format!("({key:?}, {v:.2})"))
        .collect::<Vec<_>>()
        .join(", ");
    let code = match shown {
        Shown::Glows => {
            let moved: String = given
                .iter()
                .zip(&settings)
                .filter(|((_, v), (_, fallback, ..))| v != fallback)
                .map(|((key, v), _)| format!(".{key}({v:.2})"))
                .collect();
            format!("Backdrop::new(){moved}.build(look)")
        }
        Shown::Liquid => format!("Backdrop::new().liquid(&[{args}]).build(look)"),
        Shown::Layer(layer) => format!("Backdrop::new().layer(Layer::{layer:?}, &[{args}]).build(look)"),
    };
    col()
        .w_full()
        .gap(px(c, "--iro-space-5"))
        .child(words(c, hint(shown), "var(--iro-text-sm)", "400", "--iro-fg-2").wrap())
        .child(card)
        .child(lab_row(controls).gap(px(c, "--iro-space-5")))
        .child(snippet(s, id, look, code))
}
