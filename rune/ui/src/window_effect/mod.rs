//! Window effects (`web/src/effects/window/`, ADR-0022): a window closes with one effect and stays hidden, or opens with
//! another. Any close pairs with any open. Each is a shader on a holder around the window, with room past it for what
//! flies off, drawn from the web's GLSL. The sparks the web draws over it (embers, bits, splinters) are drawn in the
//! same shader, fewer of them.
//!
//! The app keeps whether the window is open, closed or playing, as with [`Feedback`](crate::Feedback): it starts an
//! effect with a [`Live`] progress it steps from 0 to 1 over [`WindowEffect::seconds`], and builds the window through
//! [`Played::build`] meanwhile, [`hidden`] once it has closed and [`shown`] while it's open: all three hold the window
//! at the same depth, so it keeps its state as it goes. In reduced motion the window fades; with motion off the effect
//! takes no time.
//!
//! ```ignore
//! let shown = match state {
//!     Open => iro_ui::window_effect::shown(window),
//!     Closed => iro_ui::window_effect::hidden(window),
//!     Playing { effect, opening, round } => {
//!         let played = if opening { effect.open(round) } else { effect.close(round) };
//!         played.size(w, h).radius(12.0).progress(&progress).build(&look, window)
//!     }
//! };
//! ```

use rune::{Anim, Color, El, ElementShader, Live, ShaderPending, el};

use crate::paint::{ink, shader};
use iro_style::Look;

/// A window effect: the web's, then Rune's own (sliding Shoji panels, a camera iris, blinds, flipping tiles, a glitch
/// and a melt).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum WindowEffect {
    Reveal,
    BlackHole,
    Crt,
    Genie,
    Burn,
    Shatter,
    Ripple,
    InkBleed,
    Fold,
    Disperse,
    Peel,
    Shoji,
    Aperture,
    Blinds,
    Tiles,
    Glitch,
    Melt,
}

/// How far past the window an effect draws: left, top, right and bottom.
pub(crate) type Room = [f32; 4];

/// Every shader a window effect draws with, for [`crate::shader_specs`].
pub(crate) fn specs() -> impl Iterator<Item = rune::ShaderSpec> {
    std::iter::once(fade()).chain(WindowEffect::ALL.map(|e| shader(e.key(), e.wgsl())))
}

/// The fade every effect becomes in reduced motion.
fn fade() -> rune::ShaderSpec {
    shader(
        "iro-window-fade",
        concat!(
            include_str!("../noise.wgsl"),
            include_str!("head.wgsl"),
            include_str!("fade.wgsl"),
            include_str!("main.wgsl")
        ),
    )
}

impl WindowEffect {
    /// The web Lab's effects in order, followed by Rune's own.
    pub const ALL: [WindowEffect; 17] = [
        WindowEffect::Reveal,
        WindowEffect::BlackHole,
        WindowEffect::Crt,
        WindowEffect::Genie,
        WindowEffect::Burn,
        WindowEffect::Shatter,
        WindowEffect::Ripple,
        WindowEffect::InkBleed,
        WindowEffect::Fold,
        WindowEffect::Disperse,
        WindowEffect::Peel,
        WindowEffect::Shoji,
        WindowEffect::Aperture,
        WindowEffect::Blinds,
        WindowEffect::Tiles,
        WindowEffect::Glitch,
        WindowEffect::Melt,
    ];

    /// Whether it opens by playing its close backwards. Then an opening started while it closes (or the other way)
    /// can pick up at `1 - progress` and retrace the same frames.
    pub fn retraces(self) -> bool {
        matches!(
            self,
            WindowEffect::Shoji
                | WindowEffect::Aperture
                | WindowEffect::Blinds
                | WindowEffect::Tiles
                | WindowEffect::Glitch
                | WindowEffect::Melt
        )
    }

    /// What a button calls it.
    pub fn label(self) -> &'static str {
        match self {
            WindowEffect::Reveal => "Reveal",
            WindowEffect::BlackHole => "Black Hole",
            WindowEffect::Crt => "CRT",
            WindowEffect::Genie => "Genie",
            WindowEffect::Burn => "Burn",
            WindowEffect::Shatter => "Shatter",
            WindowEffect::Ripple => "Ripple",
            WindowEffect::InkBleed => "Ink Bleed",
            WindowEffect::Fold => "Fold",
            WindowEffect::Disperse => "Disperse",
            WindowEffect::Peel => "Peel",
            WindowEffect::Shoji => "Shoji",
            WindowEffect::Aperture => "Aperture",
            WindowEffect::Blinds => "Blinds",
            WindowEffect::Tiles => "Tiles",
            WindowEffect::Glitch => "Glitch",
            WindowEffect::Melt => "Melt",
        }
    }

    /// Closes the window: a new `round` plays it anew.
    pub fn close(self, round: u32) -> Played {
        Played::new(self, false, round)
    }

    /// Opens a hidden window.
    pub fn open(self, round: u32) -> Played {
        Played::new(self, true, round)
    }

    /// How long it plays in full (`true`) or smooth motion, in seconds at speed 1.
    fn base(self, full: bool, opening: bool) -> f32 {
        let ms = match (self, full) {
            (WindowEffect::Reveal, true) => {
                if opening {
                    780
                } else {
                    300
                }
            }
            (WindowEffect::Reveal, false) => {
                if opening {
                    460
                } else {
                    220
                }
            }
            (WindowEffect::BlackHole, true) => {
                if opening {
                    840
                } else {
                    1500
                }
            }
            (WindowEffect::BlackHole, false) => {
                if opening {
                    520
                } else {
                    940
                }
            }
            (WindowEffect::Crt, true) => {
                if opening {
                    760
                } else {
                    720
                }
            }
            (WindowEffect::Crt, false) => 460,
            (WindowEffect::Genie, true) => {
                if opening {
                    620
                } else {
                    680
                }
            }
            (WindowEffect::Genie, false) => 440,
            (WindowEffect::Burn, true) => 1700,
            (WindowEffect::Burn, false) => 950,
            (WindowEffect::Shatter, true) => {
                if opening {
                    1000
                } else {
                    1100
                }
            }
            (WindowEffect::Shatter, false) => {
                if opening {
                    520
                } else {
                    600
                }
            }
            (WindowEffect::Ripple | WindowEffect::InkBleed, true) => 1350,
            (WindowEffect::Ripple | WindowEffect::InkBleed, false) => 850,
            (WindowEffect::Fold, true) => 1100,
            (WindowEffect::Fold, false) => 650,
            (WindowEffect::Disperse, true) => {
                if opening {
                    1250
                } else {
                    1400
                }
            }
            (WindowEffect::Disperse, false) => {
                if opening {
                    720
                } else {
                    800
                }
            }
            (WindowEffect::Peel, true) => 1200,
            (WindowEffect::Peel, false) => 750,
            (WindowEffect::Shoji | WindowEffect::Aperture, true) => 460,
            (WindowEffect::Shoji | WindowEffect::Aperture, false) => 300,
            (WindowEffect::Blinds, true) => 640,
            (WindowEffect::Blinds, false) => 400,
            (WindowEffect::Tiles, true) => 900,
            (WindowEffect::Tiles, false) => 560,
            (WindowEffect::Glitch, true) => 520,
            (WindowEffect::Glitch, false) => 340,
            (WindowEffect::Melt, true) => 1100,
            (WindowEffect::Melt, false) => 680,
        };
        ms as f32 / 1000.0
    }

    /// How long it plays in `look`'s motion mode at `speed`, in seconds: a short fade in reduced motion, none with
    /// motion off.
    pub fn seconds(self, look: &Look, opening: bool, speed: f32) -> f64 {
        let speed = speed.clamp(0.25, 4.0) as f64;
        match mode(look) {
            Mode::Off => 0.0,
            Mode::Reduced => (if opening { 0.18 } else { 0.14 }) / speed,
            Mode::Full => self.base(true, opening) as f64 / speed,
            Mode::Smooth => self.base(false, opening) as f64 / speed,
        }
    }

    /// How far past a window `size` big it draws, with the target (for the genie) in the window's points.
    fn room(self, full: bool, size: (f32, f32), target: [f32; 4]) -> Room {
        match self {
            WindowEffect::Reveal | WindowEffect::Ripple | WindowEffect::InkBleed => [40.0; 4],
            WindowEffect::BlackHole => [60.0; 4],
            WindowEffect::Crt => [70.0; 4],
            WindowEffect::Genie => {
                let past: f32 = 40.0;
                let [x, y, w, h] = target;
                [
                    past.max(-x + past),
                    past.max(-y + past),
                    past.max(x + w - size.0 + past),
                    past.max(y + h - size.1 + past),
                ]
            }
            WindowEffect::Burn => [60.0, 170.0, 60.0, 30.0],
            WindowEffect::Shatter => [220.0, 140.0, 220.0, if full { 760.0 } else { 120.0 }],
            WindowEffect::Fold => [80.0, 80.0, 80.0, 60.0],
            WindowEffect::Disperse => [60.0, 220.0, 380.0, 80.0],
            WindowEffect::Peel => [90.0, 70.0, 90.0, 90.0],
            WindowEffect::Shoji | WindowEffect::Aperture | WindowEffect::Blinds => [0.0; 4],
            WindowEffect::Tiles => [12.0; 4],
            WindowEffect::Glitch => [48.0, 0.0, 48.0, 0.0],
            WindowEffect::Melt => [0.0, 0.0, 0.0, 180.0],
        }
    }

    fn wgsl(self) -> &'static str {
        macro_rules! effect {
            ($file:literal) => {
                concat!(
                    include_str!("../noise.wgsl"),
                    include_str!("head.wgsl"),
                    include_str!(concat!("effects/", $file)),
                    include_str!("main.wgsl")
                )
            };
        }
        match self {
            WindowEffect::Reveal => effect!("reveal.wgsl"),
            WindowEffect::BlackHole => effect!("black_hole.wgsl"),
            WindowEffect::Crt => effect!("crt.wgsl"),
            WindowEffect::Genie => effect!("genie.wgsl"),
            WindowEffect::Burn => effect!("burn.wgsl"),
            WindowEffect::Shatter => effect!("shatter.wgsl"),
            WindowEffect::Ripple => effect!("ripple.wgsl"),
            WindowEffect::InkBleed => effect!("ink_bleed.wgsl"),
            WindowEffect::Fold => effect!("fold.wgsl"),
            WindowEffect::Disperse => effect!("disperse.wgsl"),
            WindowEffect::Peel => effect!("peel.wgsl"),
            WindowEffect::Shoji => effect!("shoji.wgsl"),
            WindowEffect::Aperture => effect!("aperture.wgsl"),
            WindowEffect::Blinds => effect!("blinds.wgsl"),
            WindowEffect::Tiles => effect!("tiles.wgsl"),
            WindowEffect::Glitch => effect!("glitch.wgsl"),
            WindowEffect::Melt => effect!("melt.wgsl"),
        }
    }

    fn key(self) -> &'static str {
        match self {
            WindowEffect::Reveal => "iro-window-reveal",
            WindowEffect::BlackHole => "iro-window-black-hole",
            WindowEffect::Crt => "iro-window-crt",
            WindowEffect::Genie => "iro-window-genie",
            WindowEffect::Burn => "iro-window-burn",
            WindowEffect::Shatter => "iro-window-shatter",
            WindowEffect::Ripple => "iro-window-ripple",
            WindowEffect::InkBleed => "iro-window-ink-bleed",
            WindowEffect::Fold => "iro-window-fold",
            WindowEffect::Disperse => "iro-window-disperse",
            WindowEffect::Peel => "iro-window-peel",
            WindowEffect::Shoji => "iro-window-shoji",
            WindowEffect::Aperture => "iro-window-aperture",
            WindowEffect::Blinds => "iro-window-blinds",
            WindowEffect::Tiles => "iro-window-tiles",
            WindowEffect::Glitch => "iro-window-glitch",
            WindowEffect::Melt => "iro-window-melt",
        }
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Mode {
    Full,
    Smooth,
    Reduced,
    Off,
}

fn mode(look: &Look) -> Mode {
    let s = look.settings();
    match s.motion.as_deref() {
        Some("off") => Mode::Off,
        Some("reduced") => Mode::Reduced,
        None if s.env.reduced_motion => Mode::Reduced,
        Some("smooth") => Mode::Smooth,
        _ => Mode::Full,
    }
}

/// An effect playing on a window, as it's set to play.
#[derive(Clone, Debug)]
pub struct Played {
    effect: WindowEffect,
    opening: bool,
    round: u32,
    speed: f32,
    size: (f32, f32),
    radius: f32,
    progress: Option<Live<f32>>,
    from: Option<[f32; 2]>,
    target: Option<[f32; 4]>,
    color: Option<Color>,
}

impl Played {
    fn new(effect: WindowEffect, opening: bool, round: u32) -> Played {
        Played {
            effect,
            opening,
            round,
            speed: 1.0,
            size: (320.0, 200.0),
            radius: 0.0,
            progress: None,
            from: None,
            target: None,
            color: None,
        }
    }

    /// How fast, 0.25 to 4: only the particles' flights read it, as the app's progress runs at it already.
    pub fn speed(mut self, speed: f32) -> Played {
        self.speed = speed.clamp(0.25, 4.0);
        self
    }

    /// The window's size, for the particles and what reaches past it.
    pub fn size(mut self, w: f32, h: f32) -> Played {
        self.size = (w, h);
        self
    }

    /// The window's corner radius.
    pub fn radius(mut self, r: f32) -> Played {
        self.radius = r;
        self
    }

    /// How far it has played, 0 to 1, as the app steps it.
    pub fn progress(mut self, progress: &Live<f32>) -> Played {
        self.progress = Some(progress.clone());
        self
    }

    /// Where the ripple's drop falls and the shatter's blow lands, in the window's points: its middle by default.
    pub fn from(mut self, x: f32, y: f32) -> Played {
        self.from = Some([x, y]);
        self
    }

    /// The genie's target (a dock button), in the window's points: a small dock under its middle by default.
    pub fn target(mut self, x: f32, y: f32, w: f32, h: f32) -> Played {
        self.target = Some([x, y, w, h]);
        self
    }

    /// The color of its light or ink, in place of the look's. The effects that only move the window have none.
    pub fn color(mut self, color: Color) -> Played {
        self.color = Some(color);
        self
    }

    /// `window`, as the effect draws it now.
    pub fn build(self, look: &Look, window: El) -> El {
        let m = mode(look);
        if m == Mode::Off {
            return if self.opening { holder(window) } else { hidden(window) };
        }
        let progress = self.progress.clone().unwrap_or_else(|| Live::new(0.0));
        let (w, h) = self.size;
        let full = m == Mode::Full;
        let target = self.target.unwrap_or([w / 2.0 - 24.0, h + 40.0, 48.0, 8.0]);
        let (spec, room) = match m {
            Mode::Reduced => (fade(), [0.0; 4]),
            _ => (
                shader(self.effect.key(), self.effect.wgsl()),
                self.effect.room(full, (w, h), target),
            ),
        };
        let seed = (self.round.wrapping_mul(7919) % 1000) as f32;
        let from = self.from.unwrap_or([w / 2.0, h / 2.0]);
        let own: Vec<f32> = match self.effect {
            WindowEffect::Ripple => from.to_vec(),
            // Dynamic bounds keep DX12 from inlining a whole crack chart per sample or a crease per fold line.
            WindowEffect::Shatter => vec![from[0], from[1], 5.0],
            WindowEffect::Fold => vec![87.0],
            WindowEffect::Genie => target.to_vec(),
            _ => Vec::new(),
        };
        let mut s = uniforms(
            look,
            spec,
            own_color(self.effect, look, is_dark(look)),
            self.color,
            &progress,
            Place {
                room,
                radius: self.radius,
                full,
                seed,
                opening: self.opening,
                seconds: self.effect.base(full, self.opening),
            },
            &own,
        );
        if self.opening {
            s = s.pending(ShaderPending::Hidden);
        }
        // Over what's beside it, and under the page's sticky bars and menus.
        el().paint_order(1).child(roomy(s, room, window).inert())
    }
}

/// Where and how an effect plays, for `head.wgsl`.
pub(crate) struct Place {
    /// How far past the element it draws: left, top, right and bottom.
    pub room: Room,
    pub radius: f32,
    pub full: bool,
    /// A new number every time it plays.
    pub seed: f32,
    pub opening: bool,
    /// How long it plays at speed 1.
    pub seconds: f32,
}

/// `spec` with the uniforms `head.wgsl` reads, in its order: the look's colors, `tint` as the effect's own, its place
/// and its `own` params, 28 at most. `color` stands in for the tint and the look's bright colors when the app gives one.
pub(crate) fn uniforms(
    look: &Look,
    spec: rune::ShaderSpec,
    tint: Color,
    color: Option<Color>,
    progress: &Live<f32>,
    place: Place,
    own: &[f32],
) -> ElementShader {
    let c = look.root();
    let bright = |name| color.unwrap_or_else(|| ink(c, name));
    let s = ElementShader::new(spec)
        .uniform_color(ink(c, "--iro-bg"))
        .uniform_color(ink(c, "--iro-fg"))
        .uniform_color(bright("--iro-accent"))
        .uniform_color(bright("--iro-spark"))
        .uniform_color(bright("--iro-glow-2"))
        .uniform_color(color.unwrap_or(tint))
        .live_f32(progress)
        .uniform_vec4(place.room)
        .uniform_vec4([
            place.radius,
            if is_dark(look) { 1.0 } else { 0.0 },
            if place.full { 1.0 } else { 0.0 },
            place.seed,
        ])
        .uniform_vec2([if place.opening { 1.0 } else { 0.0 }, place.seconds])
        .uniform_f32(0.0);
    own.iter().fold(s, |s, v| s.uniform_f32(*v))
}

/// `held` drawn by `shader`, on a holder `room` larger than it on each side, without moving it.
pub(crate) fn roomy(shader: ElementShader, [left, top, right, bottom]: Room, held: El) -> El {
    seated(held)
        .ml(-left)
        .mt(-top)
        .mr(-right)
        .mb(-bottom)
        .pl(left)
        .pt(top)
        .pr(right)
        .pb(bottom)
        .fill(Color::TRANSPARENT)
        .shader(shader)
}

/// `held` in the two holders it has while an effect plays and while none does, so it keeps its place in the tree.
/// They land at once: a press animates layout, and the room would grow over the effect's first frames, with the
/// shader taking it for a smaller element, or the element would slide in from its old place in it.
pub(crate) fn seated(held: El) -> El {
    el().frame_motion(Anim::INSTANT)
        .child(el().frame_motion(Anim::INSTANT).child(held))
}

fn is_dark(look: &Look) -> bool {
    ink(look.root(), "--iro-bg").luminance() < 0.214
}

/// The color an effect takes of its own: the ink of the bleed, the beam of the tube.
fn own_color(effect: WindowEffect, look: &Look, dark: bool) -> Color {
    let c = look.root();
    match effect {
        // Dark ink on light looks; on dark ones a dye of the accent, so the window doesn't go milky.
        WindowEffect::InkBleed => {
            let mixed = |a: Color, b: Color, t: f32| {
                let (a, b) = (a.to_oklab(), b.to_oklab());
                Color::from_oklab(std::array::from_fn(|k| a[k] + (b[k] - a[k]) * t))
            };
            let accent = ink(c, "--iro-accent");
            if dark {
                mixed(accent, ink(c, "--iro-bg"), 0.28)
            } else {
                mixed(ink(c, "--iro-fg"), accent, 0.2)
            }
        }
        _ => ink(c, "--iro-spark"),
    }
}

/// The window shown, in the holder every effect plays in, so it keeps its place in the tree.
fn holder(window: El) -> El {
    el().child(seated(window))
}

/// The window once it has closed: in its place, unseen and out of reach.
pub fn hidden(window: El) -> El {
    el().child(seated(window).opacity(0.0).inert().a11y_hidden())
}

/// The window open, in the same holder as while an effect plays.
pub fn shown(window: El) -> El {
    holder(window)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_effects_that_retrace_take_as_long_both_ways() {
        for e in WindowEffect::ALL.into_iter().filter(|e| e.retraces()) {
            for full in [true, false] {
                assert_eq!(e.base(full, true), e.base(full, false), "{e:?}");
            }
        }
    }

    #[test]
    fn panels_and_iris_stay_inside_the_window() {
        for e in [WindowEffect::Shoji, WindowEffect::Aperture] {
            for full in [true, false] {
                assert_eq!(e.room(full, (320.0, 240.0), [0.0; 4]), [0.0; 4]);
            }
        }
    }

    #[test]
    fn the_genie_draws_down_to_a_target_below_the_window() {
        let [left, top, right, bottom] = WindowEffect::Genie.room(true, (300.0, 200.0), [130.0, 260.0, 40.0, 30.0]);
        assert_eq!([left, top, right], [40.0; 3]);
        // The target ends 90 points under the window; the holder reaches 40 past that.
        assert_eq!(bottom, 130.0);
    }

    #[test]
    fn every_effect_plays_for_a_while_and_has_one_shader_of_its_own() {
        for e in WindowEffect::ALL {
            for (full, opening) in [(true, false), (true, true), (false, false), (false, true)] {
                assert!(e.base(full, opening) > 0.1, "{e:?} has no time to play");
            }
            assert_eq!(
                // At a line's start: the head's comment names it too.
                e.wgsl().matches("\nfn effect(").count(),
                1,
                "{e:?} needs one effect function"
            );
        }
    }
}
