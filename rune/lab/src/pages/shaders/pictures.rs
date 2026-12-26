//! The picture effects, on the Lab's lake.

use iro_ui::{FlutedGlass, Frost, Look, ScreenColors, Screentone, Segmented, SegmentedOption};

use super::{Demo, Effect, Knob, colors, degrees, field, knob, lake, landscape, original, percent, plain, points};
use crate::Lab;

const SCREENTONE: [Knob; 6] = [
    knob("threshold", "Brightness threshold", 78.0, (0.0, 100.0), 1.0, percent),
    knob("pitch", "Dot spacing", 6.0, (3.0, 24.0), 0.5, |v| format!("{v:.1} pt")),
    knob("angle", "Angle", 45.0, (0.0, 90.0), 1.0, degrees),
    knob("softness", "Dot softness", 0.0, (0.0, 100.0), 1.0, percent),
    knob("strength", "Ink", 82.0, (0.0, 100.0), 1.0, percent),
    knob("fade", "Bottom fade", 58.0, (0.0, 100.0), 1.0, percent),
];

const FROST: [Knob; 4] = [
    knob("height", "Glass height", 55.0, (0.0, 100.0), 1.0, percent),
    knob("softness", "Softness", 100.0, (0.0, 100.0), 1.0, percent),
    knob("blur", "Blur", 28.0, (0.0, 48.0), 1.0, points),
    knob("tint", "Tint", 78.0, (0.0, 100.0), 1.0, percent),
];

const FLUTED: [Knob; 5] = [
    knob("width", "Rib width", 24.0, (8.0, 80.0), 1.0, points),
    knob("angle", "Angle", 0.0, (-90.0, 90.0), 1.0, degrees),
    knob("refraction", "Refraction", 62.0, (0.0, 100.0), 1.0, percent),
    knob("dispersion", "Dispersion", 34.0, (0.0, 100.0), 1.0, percent),
    knob("shine", "Shine", 1.0, (0.0, 2.0), 0.05, plain),
];

/// The colors a screentone can print.
const RANGES: [(&str, ScreenColors); 3] = [
    ("Cool", ScreenColors::Cool),
    ("Warm", ScreenColors::Warm),
    ("All", ScreenColors::All),
];

pub fn screentone(s: &Lab, id: usize, look: &Look) -> Demo {
    let effect = Effect::Screentone;
    let [threshold, pitch, angle, softness, strength, fade] = SCREENTONE.map(|k| k.value(s, effect));
    let (name, range) = RANGES[s.shaders.value(effect, "range", 0.0) as usize];
    let mut print = Screentone::new()
        .pitch(pitch)
        .angle(angle)
        .softness(softness / 100.0)
        .strength(strength / 100.0)
        .fade(fade / 100.0)
        .mask(range, threshold / 100.0);
    if let Some(color) = s.shaders.color(effect, look) {
        print = print.ink(color);
    }
    let options = RANGES.map(|(name, _)| SegmentedOption::new(name, name));
    let ranges = Segmented::new(effect.key(id, "range"), &options, name)
        .label("Colors to print")
        .full(true)
        .on_pick(move |s: &mut Lab, v| {
            let i = RANGES.iter().position(|(name, _)| *name == v).unwrap_or(0);
            s.shaders.set(effect, "range", i as f32);
        })
        .build(look);
    let mut settings = vec![field(look, "Prints", ranges)];
    settings.extend(SCREENTONE.iter().map(|k| k.slider(s, id, look, effect)));
    settings.push(colors(s, id, look, effect));
    Demo {
        hint: "Dots appear below the brightness threshold in the colors you pick.",
        stage: landscape(
            look,
            if s.shaders.own(effect, id).original {
                lake()
            } else {
                print.build(lake())
            },
        ),
        actions: vec![original(s, id, look, effect)],
        settings,
    }
}

pub fn frost(s: &Lab, id: usize, look: &Look) -> Demo {
    let effect = Effect::Frost;
    let [height, softness, blur, tint] = FROST.map(|k| k.value(s, effect));
    let mut glass = Frost::new()
        .height(height / 100.0)
        .softness(softness / 100.0)
        .blur(blur)
        .tint(tint / 100.0);
    if let Some(color) = s.shaders.color(effect, look) {
        glass = glass.color(color);
    }
    let mut settings: Vec<_> = FROST.iter().map(|k| k.slider(s, id, look, effect)).collect();
    settings.push(colors(s, id, look, effect));
    Demo {
        hint: "The glass softens the bottom of the picture and takes its tint from the theme.",
        stage: landscape(
            look,
            if s.shaders.own(effect, id).original {
                lake()
            } else {
                glass.build(look, lake())
            },
        ),
        actions: vec![original(s, id, look, effect)],
        settings,
    }
}

pub fn fluted(s: &Lab, id: usize, look: &Look) -> Demo {
    let effect = Effect::FlutedGlass;
    let [width, angle, refraction, dispersion, shine] = FLUTED.map(|k| k.value(s, effect));
    let glass = FlutedGlass::new()
        .width(width)
        .angle(angle)
        .refraction(refraction / 100.0)
        .dispersion(dispersion / 100.0)
        .shine(shine);
    Demo {
        hint: "Each rib bends the picture. Increase dispersion to separate the colors along its edges.",
        stage: landscape(
            look,
            if s.shaders.own(effect, id).original {
                lake()
            } else {
                glass.build(lake())
            },
        ),
        actions: vec![original(s, id, look, effect)],
        settings: FLUTED.iter().map(|k| k.slider(s, id, look, effect)).collect(),
    }
}
