//! The backdrop behind a window's content (`web/src/effects/backdrop/`, ADR-0014): the background with soft glows, the
//! optional liquid, the layers asked for in a fixed order (the surfaces mesh, ink wash and paper; contour lines drawn on
//! them, then aurora, dust, rain, dot grid and spotlight above), then a vignette and film grain. Rune also draws
//! caustics just above the surfaces, so the water can catch the colors below it.
//!
//! The layers flow in full motion, slower in smooth, and hold one still frame in reduced and off. The spotlight and the
//! dot grid follow the pointer through a [`Pointer`] the window tracks.
//!
//! ```ignore
//! let window = col().child(Backdrop::new().layer(Layer::Dust, &[("count", 2.0)]).build(&look)).child(content);
//! ```

use rune::{Color, El, ElementShader, Live, el};

use crate::paint::{ink, shader};
use iro_style::Look;

/// A setting: its name, its default, and the lowest and highest it may be.
pub type Setting = (&'static str, f32, f32, f32);

/// What every layer takes, and all the liquid takes.
pub const LIQUID: [Setting; 2] = [("speed", 1.0, 0.0, 4.0), ("intensity", 1.0, 0.0, 2.0)];

/// The background, then each glow mixed into it, for the liquid's colors (the web's `MIXES`).
const MIXES: [f32; 3] = [0.76, 0.87, 0.91];

/// Every shader a backdrop draws with, for [`crate::shader_specs`].
pub(crate) fn specs() -> impl Iterator<Item = rune::ShaderSpec> {
    [base(), liquid(), finish()]
        .into_iter()
        .chain(Layer::ALL.map(|layer| shader(layer.name(), layer.wgsl())))
}

/// The background and its glows, under everything.
fn base() -> rune::ShaderSpec {
    shader(
        "iro-backdrop-base",
        concat!(
            include_str!("../noise.wgsl"),
            include_str!("head.wgsl"),
            include_str!("base.wgsl")
        ),
    )
}

fn liquid() -> rune::ShaderSpec {
    shader(
        "iro-backdrop-liquid",
        concat!(
            include_str!("../noise.wgsl"),
            include_str!("head.wgsl"),
            include_str!("liquid.wgsl")
        ),
    )
}

/// The vignette and film grain, over everything.
fn finish() -> rune::ShaderSpec {
    shader(
        "iro-backdrop-finish",
        concat!(
            include_str!("../noise.wgsl"),
            include_str!("head.wgsl"),
            include_str!("finish.wgsl")
        ),
    )
}

/// A backdrop layer, in the order they're drawn.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Layer {
    Mesh,
    Ink,
    Paper,
    /// Moving pools of light refracted through ripples.
    Caustics,
    Contours,
    Aurora,
    Dust,
    Rain,
    Grid,
    Spotlight,
}

impl Layer {
    /// Every layer, in drawing order.
    pub const ALL: [Layer; 10] = [
        Layer::Mesh,
        Layer::Ink,
        Layer::Paper,
        Layer::Caustics,
        Layer::Contours,
        Layer::Aurora,
        Layer::Dust,
        Layer::Rain,
        Layer::Grid,
        Layer::Spotlight,
    ];

    /// Its name in the Lab tuner.
    pub fn name(self) -> &'static str {
        match self {
            Layer::Mesh => "mesh",
            Layer::Ink => "ink",
            Layer::Paper => "paper",
            Layer::Caustics => "caustics",
            Layer::Contours => "contours",
            Layer::Aurora => "aurora",
            Layer::Dust => "dust",
            Layer::Rain => "rain",
            Layer::Grid => "grid",
            Layer::Spotlight => "spotlight",
        }
    }

    /// Its own settings, in the order its shader reads them.
    fn own(self) -> &'static [Setting] {
        match self {
            Layer::Mesh => &[("scale", 1.0, 0.4, 3.0)],
            Layer::Caustics => &[("scale", 1.0, 0.35, 3.0), ("focus", 1.0, 0.2, 2.0)],
            Layer::Ink => &[("scale", 1.0, 0.3, 3.0), ("coverage", 0.5, 0.0, 1.0)],
            Layer::Paper => &[
                ("animated", 0.0, 0.0, 1.0),
                ("fibers", 1.0, 0.0, 3.0),
                ("warmth", 1.0, 0.0, 3.0),
            ],
            Layer::Contours => &[
                ("density", 1.0, 0.3, 3.0),
                ("scale", 1.0, 0.3, 4.0),
                ("width", 1.0, 0.3, 4.0),
            ],
            Layer::Aurora => &[
                ("height", 1.0, 0.3, 2.5),
                ("rays", 1.0, 0.0, 1.0),
                ("curtains", 3.0, 1.0, 3.0),
            ],
            Layer::Dust => &[
                ("count", 1.0, 0.0, 3.0),
                ("size", 1.0, 0.3, 3.0),
                ("shafts", 1.0, 0.0, 3.0),
            ],
            Layer::Rain => &[
                ("amount", 1.0, 0.0, 2.0),
                ("size", 1.0, 0.4, 3.0),
                ("mist", 1.0, 0.0, 3.0),
            ],
            Layer::Grid => &[
                ("gap", 22.0, 8.0, 80.0),
                ("size", 1.0, 0.3, 3.0),
                ("reach", 150.0, 40.0, 600.0),
                ("lens", 1.0, 0.0, 2.0),
            ],
            Layer::Spotlight => &[("size", 1.0, 0.3, 3.0), ("specks", 1.0, 0.0, 3.0)],
        }
    }

    /// Every setting it takes: speed and intensity, then its own.
    pub fn settings(self) -> Vec<Setting> {
        LIQUID.iter().chain(self.own()).copied().collect()
    }

    /// Its three colors: the glows, but for paper's first, the web's warm sheet, and the contours', the accent.
    fn colors(self, [first, second, third]: [Color; 3], accent: Color) -> [Color; 3] {
        let first = match self {
            Layer::Paper => Color::srgb(0xfff0d1),
            Layer::Contours => accent,
            _ => first,
        };
        [first, second, third]
    }

    fn wgsl(self) -> &'static str {
        macro_rules! layer {
            ($file:literal) => {
                concat!(
                    include_str!("../noise.wgsl"),
                    include_str!("head.wgsl"),
                    include_str!(concat!("layers/", $file)),
                    include_str!("layer_main.wgsl")
                )
            };
        }
        match self {
            Layer::Mesh => layer!("mesh.wgsl"),
            Layer::Ink => layer!("ink.wgsl"),
            Layer::Paper => layer!("paper.wgsl"),
            Layer::Caustics => layer!("caustics.wgsl"),
            Layer::Contours => layer!("contours.wgsl"),
            Layer::Aurora => layer!("aurora.wgsl"),
            Layer::Dust => layer!("dust.wgsl"),
            Layer::Rain => layer!("rain.wgsl"),
            Layer::Grid => layer!("grid.wgsl"),
            Layer::Spotlight => layer!("spotlight.wgsl"),
        }
    }
}

/// Where the pointer is over a window, for its spotlight and dot grid: give it to [`Backdrop::pointer`] and let the
/// window [`track`](Pointer::track) it.
#[derive(Clone, Debug)]
pub struct Pointer {
    x: Live<f32>,
    y: Live<f32>,
    on: Live<f32>,
}

impl Default for Pointer {
    fn default() -> Pointer {
        Pointer {
            x: Live::new(0.0),
            y: Live::new(0.0),
            on: Live::new(0.0),
        }
    }
}

impl Pointer {
    /// `window`, telling this pointer where the mouse is over it: the backdrop must fill it.
    pub fn track(&self, window: El) -> El {
        let (x, y, on) = (self.x.clone(), self.y.clone(), self.on.clone());
        let off = self.on.clone();
        // shortcut: the light jumps to the pointer, where the web eases it there and stretches the spotlight the way it
        // moves; ease it once Rune smooths a shader's live values.
        window
            .on_pointer_move_any(move |p, tx| {
                x.set(p.x);
                y.set(p.y);
                on.set(1.0);
                tx.live_only();
            })
            .on_hover_change_any(move |inside, tx| {
                if !inside {
                    off.set(0.0);
                }
                tx.live_only();
            })
    }
}

/// The backdrop's settings: the liquid's and each layer's, as given; the rest are their defaults.
#[derive(Clone, Debug, Default)]
pub struct Backdrop {
    liquid: Option<Vec<(&'static str, f32)>>,
    layers: Vec<(Layer, Vec<(&'static str, f32)>)>,
    pointer: Option<Pointer>,
    glows: Option<f32>,
    grain: Option<f32>,
    color: Option<Color>,
}

impl Backdrop {
    /// The background with its glows, a vignette and grain, and nothing else.
    pub fn new() -> Backdrop {
        Backdrop::default()
    }

    /// With the glows this strong, 0 to 1, in place of the look's `--iro-glow-strength` (clean's is 0).
    pub fn glows(mut self, strength: f32) -> Backdrop {
        self.glows = Some(strength.clamp(0.0, 1.0));
        self
    }

    /// With film grain this strong, 0 to 1, in place of the look's `--iro-grain` (clean's is 0).
    pub fn grain(mut self, amount: f32) -> Backdrop {
        self.grain = Some(amount.clamp(0.0, 1.0));
        self
    }

    /// In this color and its neighbors, in place of the look's glow colors.
    pub fn color(mut self, color: Color) -> Backdrop {
        self.color = Some(color);
        self
    }

    /// With the flowing liquid, at these settings (`speed`, `intensity`).
    pub fn liquid(mut self, given: &[(&'static str, f32)]) -> Backdrop {
        self.liquid = Some(given.to_vec());
        self
    }

    /// With `layer`, at these settings; any it doesn't take are left out.
    pub fn layer(mut self, layer: Layer, given: &[(&'static str, f32)]) -> Backdrop {
        self.layers.retain(|(l, _)| *l != layer);
        self.layers.push((layer, given.to_vec()));
        self
    }

    /// The pointer its spotlight and dot grid follow.
    pub fn pointer(mut self, pointer: &Pointer) -> Backdrop {
        self.pointer = Some(pointer.clone());
        self
    }

    /// The backdrop, filling its parent behind what comes after it: make it the parent's first child, and clip the
    /// parent to its corners.
    pub fn build(self, look: &Look) -> El {
        let c = look.root();
        let s = look.settings();
        // How fast the clocks run in the look's motion mode: reduced and off hold one still frame.
        let pace = match s.motion.as_deref() {
            Some("off") | Some("reduced") => 0.0,
            None if s.env.reduced_motion => 0.0,
            Some("smooth") => 0.6,
            _ => 1.0,
        };
        let back = ink(c, "--iro-bg");
        let canvas = Canvas {
            back,
            text: ink(c, "--iro-fg"),
            muted: ink(c, "--iro-fg-4"),
            dark: back.luminance() < 0.214,
            grain: self.grain.unwrap_or_else(|| c.number("--iro-grain").unwrap_or(0.0)),
            glows: self
                .glows
                .unwrap_or_else(|| c.length("--iro-glow-strength", 1.0).unwrap_or(0.0)),
            pointer: self.pointer.filter(|_| pace > 0.0),
        };
        let glows = match self.color {
            Some(color) => family(color),
            None => [1, 2, 3].map(|i| ink(c, &format!("--iro-glow-{i}"))),
        };
        let mut parts = vec![canvas.draw(base(), glows, 0.0, 1.0, &[])];
        if let Some(given) = &self.liquid {
            let values = settle(&LIQUID, given);
            // `color-mix(in oklab, bg 76%, glow)` and the others.
            let mixed = |i: usize| {
                let (a, b) = (back.to_oklab(), glows[i].to_oklab());
                let t = 1.0 - MIXES[i];
                Color::from_oklab(std::array::from_fn(|k| a[k] + (b[k] - a[k]) * t))
            };
            let liquid = canvas.draw(
                liquid(),
                [mixed(0), mixed(1), mixed(2)],
                values[0] * pace,
                values[1],
                &[],
            );
            parts.push(liquid.opacity(0.85));
        }
        for layer in Layer::ALL {
            let Some((_, given)) = self.layers.iter().find(|(l, _)| *l == layer) else {
                continue;
            };
            let values = settle(&layer.settings(), given);
            if values[1] == 0.0 {
                continue;
            }
            // Paper is still unless it's animated.
            let still = layer == Layer::Paper && values[2] == 0.0;
            let rate = if still { 0.0 } else { values[0] * pace };
            parts.push(canvas.draw(
                shader(layer.name(), layer.wgsl()),
                layer.colors(glows, self.color.unwrap_or_else(|| ink(c, "--iro-accent"))),
                rate,
                values[1],
                &values[2..],
            ));
        }
        parts.push(canvas.draw(
            finish(),
            [ink(c, "--iro-sunken"), Color::TRANSPARENT, Color::TRANSPARENT],
            0.0,
            1.0,
            &[],
        ));
        el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .inert()
            .a11y_hidden()
            .children(parts)
    }
}

/// A color and one to each side of it on the wheel, so what mixes three colors still has three.
fn family(color: Color) -> [Color; 3] {
    let [l, a, b, alpha] = color.to_oklab();
    [0.0f32, 0.6, -0.6].map(|turn| {
        let (sin, cos) = turn.sin_cos();
        Color::from_oklab([l, a * cos - b * sin, a * sin + b * cos, alpha])
    })
}

/// Each setting's value: what was given, held to its range, or its default.
fn settle(settings: &[Setting], given: &[(&'static str, f32)]) -> Vec<f32> {
    settings
        .iter()
        .map(|(name, fallback, min, max)| {
            given
                .iter()
                .find(|(n, _)| n == name)
                .map_or(*fallback, |(_, v)| v.clamp(*min, *max))
        })
        .collect()
}

/// What every shader of one backdrop is given: the look's colors and kind, and the pointer.
struct Canvas {
    back: Color,
    text: Color,
    muted: Color,
    dark: bool,
    grain: f32,
    glows: f32,
    pointer: Option<Pointer>,
}

impl Canvas {
    /// One shader over the whole backdrop, with the uniforms in `head.wgsl`'s order.
    fn draw(&self, spec: rune::ShaderSpec, colors: [Color; 3], rate: f32, intensity: f32, own: &[f32]) -> El {
        let mut s = ElementShader::new(spec)
            .uniform_color(self.back)
            .uniform_color(self.text)
            .uniform_color(self.muted);
        for color in colors {
            s = s.uniform_color(color);
        }
        // Each clock starts well into its flow, as the web's do.
        s = s.uniform_vec4([60.0, rate, if self.dark { 1.0 } else { 0.0 }, intensity]);
        s = match &self.pointer {
            Some(p) => s.live_f32(&p.x).live_f32(&p.y).live_f32(&p.on).uniform_f32(0.0),
            None => s.uniform_vec4([0.0; 4]),
        };
        s = s.uniform_vec2([0.0, 0.0]);
        for k in 0..6 {
            s = s.uniform_f32(own.get(k).copied().unwrap_or(0.0));
        }
        s = s.uniform_vec2([self.grain, self.glows]).clock(rate > 0.0);
        el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .fill(Color::TRANSPARENT)
            .shader(s)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn settings_are_held_to_their_range_and_the_rest_are_defaults() {
        let values = settle(
            &Layer::Dust.settings(),
            &[("count", 9.0), ("speed", 2.0), ("nope", 1.0)],
        );
        assert_eq!(values, vec![2.0, 1.0, 3.0, 1.0, 1.0]);
    }

    #[test]
    fn each_layer_takes_at_most_six_settings_of_its_own() {
        for layer in Layer::ALL {
            assert!(
                layer.own().len() <= 6,
                "{} has more settings than its shader reads",
                layer.name()
            );
        }
    }
}
