//! What flies off an element (`web/src/effects/feedback/burst.ts`, `confetti.ts` and the hearts of `heartbeat.ts`): a
//! burst's bloom, streaks, specks and stars, the heartbeat's hearts, and confetti. Rune also draws cherry petals.

use rune::{Beat, Color, El, ElementShader, Icon, Live, LoopSpec, Sequence, Transition, el, icon};

use super::{Played, kept, sampled, smooth};
use crate::paint::ink;
use crate::paint::shader;
use iro_style::Look;

/// How long the slowest piece of a burst flies, in seconds.
pub(super) const BURST_LIFE: f32 = 0.95;
const SHOOT: f32 = 0.46;
const BLOOM: f32 = 0.42;
const STARS: usize = 9;
const SPECKS: usize = 16;
const RAYS: usize = 9;

/// How long confetti lasts, in seconds, and how far around the element's middle it's drawn: nothing flies farther.
pub(super) const CONFETTI_LIFE: f32 = 2.8;
const ROOM_SIDE: f32 = 420.0;
const ROOM_TOP: f32 = 400.0;
const ROOM_BOTTOM: f32 = 480.0;

/// When each heart leaves, left to right: spread by hand, so no two side by side leave together.
const LEAVES: [usize; 6] = [2, 0, 4, 1, 5, 3];

static HEART: Icon = Icon {
    name: "iro-feedback-heart",
    view: 24.0,
    body: "<path fill=\"currentColor\" d=\"M12 20.6C5.4 15.9 2.6 12.6 2.6 8.9 2.6 6 4.8 3.9 7.5 3.9c1.8 0 3.5.9 4.5 2.5 1-1.6 2.7-2.5 4.5-2.5 2.7 0 4.9 2.1 4.9 5 0 3.7-2.8 7-9.4 11.7z\"/>",
};

static STAR: Icon = Icon {
    name: "iro-feedback-star",
    view: 24.0,
    body: "<path fill=\"currentColor\" d=\"M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z\"/>",
};

impl Played {
    /// A burst out of the element's middle: a soft bloom, streaks shooting out of it, and specks and stars thrown
    /// after them, which slow in the air, drop a little, tumble and twinkle as they fade.
    pub(super) fn burst(&self, look: &Look) -> Vec<El> {
        let c = look.root();
        let spark = ink(c, "--iro-spark");
        let (w, h) = self.size;
        let middle = (w / 2.0, h / 2.0);
        // How much farther than out of an icon it goes.
        let wide = (w.hypot(h) / 48.0).clamp(1.0, 1.7);
        let mut pieces = Vec::with_capacity(1 + RAYS + SPECKS + STARS);
        let bloom = sampled(16, BLOOM, |t| {
            Beat::new(0.0)
                .scale(wide * (0.3 + 0.8 * (1.0 - (1.0 - t).powi(3))))
                .opacity(smooth(0.0, 0.1, t) * (1.0 - t).powf(1.6))
        });
        pieces.push(
            self.piece(middle, 60.0, 60.0, (0.5, 0.5))
                .radial_gradient([0.5, 0.5], 30.0, [(0.0, spark.alpha(0.6)), (1.0, spark.alpha(0.0))])
                .looping(LoopSpec::sequence(self.again(Sequence::new(kept(bloom))))),
        );
        for i in 0..RAYS {
            // Spaced by hand, not by chance: no gaps, no clumps.
            let fi = i as f32;
            let angle = (fi + 0.5) / RAYS as f32 * std::f32::consts::TAU + 0.16 * (fi * 4.0).sin();
            let far = (34.0 + ((i * 5) % 4) as f32 * 6.0) * wide;
            // shortcut: a streak keeps its thickness in proportion as it shortens, where the web's scales its length
            // only; per-axis scale isn't in Rune's beats. Stretch it once it is.
            let longest = far * 0.84 * 0.32;
            let beats = sampled(20, SHOOT, |t| {
                let tip = 1.0 - (1.0 - t).powi(3);
                let tail = 1.0 - (1.0 - ((t - 0.12) / 0.88).max(0.0)).powi(2);
                let from = far * (0.16 + 0.84 * tail.min(tip));
                Beat::new(0.0)
                    .translate(angle.cos() * from, angle.sin() * from)
                    .rotate(angle)
                    .scale(((tip - tail).max(0.0) / 0.32).clamp(0.001, 1.05))
                    .opacity(smooth(0.0, 0.08, t) * (1.0 - smooth(0.6, 1.0, t)))
            });
            pieces.push(
                self.piece((middle.0 + longest / 2.0, middle.1), longest, 2.0, (0.0, 0.5))
                    .radius(1.0)
                    .linear_gradient(std::f32::consts::FRAC_PI_2, [(0.0, spark.alpha(0.0)), (1.0, spark)])
                    .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats))))),
            );
        }
        let speck = spark.mix(ink(c, "--iro-accent"), 0.45);
        for i in 0..SPECKS + STARS {
            let fi = i as f32;
            let star = i as i32 - SPECKS as i32;
            let (angle, far, size) = if star >= 0 {
                let s = star as f32;
                (
                    s / STARS as f32 * std::f32::consts::TAU + 0.4 + 0.2 * (s * 5.0).sin(),
                    30.0 + ((star * 5) % 4) as f32 * 7.0,
                    (8.0 + ((star * 7) % 4) as f32 * 2.5) * wide.sqrt(),
                )
            } else {
                (
                    fi / SPECKS as f32 * std::f32::consts::TAU + 0.1 + 0.3 * (fi * 3.0).sin(),
                    18.0 + ((i * 7) % 5) as f32 * 9.0,
                    2.0 + (i % 3) as f32 * 0.9,
                )
            };
            let turn = if star % 2 != 0 { -1.0 } else { 1.0 } * (110.0 + ((i * 31) % 90) as f32);
            let life = BURST_LIFE - ((i * 37) % 5) as f32 * 0.06;
            let beats = flight(angle, far * wide, turn, fi * 1.9, life);
            let piece = if star >= 0 {
                // shortcut: no glow around the stars (the web's 4 px drop shadow): a shadow here would be a square.
                self.piece(middle, size, size, (0.5, 0.5))
                    .child(icon(&STAR, size).color(spark))
            } else {
                self.piece(middle, size, size, (0.5, 0.5))
                    .radius(size / 2.0)
                    .fill(speck)
            };
            pieces.push(piece.looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats))))));
        }
        pieces
    }

    /// A piece `w` by `h` points whose `origin` (0 to 1 of its size) sits at `at`, from the element's corner.
    fn piece(&self, at: (f32, f32), w: f32, h: f32, origin: (f32, f32)) -> El {
        el().pin(Some(at.0 - w * origin.0), Some(at.1 - h * origin.1), None, None)
            .w(w)
            .h(h)
            .origin(origin.0, origin.1)
            .transition(Transition::none())
            .inert()
            .a11y_hidden()
    }

    /// The heartbeat's hearts, drifting up from the element's top, swaying, each at its own pace.
    pub(super) fn hearts(&self, color: Color) -> Vec<El> {
        let (w, _) = self.size;
        let wide = (w * 0.7).min(110.0);
        LEAVES
            .iter()
            .enumerate()
            .map(|(i, leaves)| {
                let fi = i as f32;
                let x = ((fi + 0.5) / LEAVES.len() as f32 - 0.5) * wide;
                let size = 9.0 + ((i * 7) % 4) as f32 * 2.0;
                let rise = 34.0 + ((i * 11) % 5) as f32 * 9.0;
                let seconds = (0.9 + (i % 3) as f32 * 0.13) / self.speed;
                let delay = (0.1 + *leaves as f32 * 0.06) / self.speed;
                let at = |t: f32| {
                    let sway = (t * 5.0 + fi * 2.1).sin() * 5.0 * t;
                    let grown =
                        smooth(0.0, 0.2, t) * (1.0 + 0.25 * (std::f32::consts::PI * smooth(0.05, 0.4, t)).sin());
                    Beat::new(0.0)
                        .translate(x + sway, 6.0 - rise * (1.0 - (1.0 - t).powf(1.9)))
                        .rotate(((t * 5.0 + fi * 2.1).cos() * 14.0).to_radians())
                        .scale(grown.max(0.001))
                        .opacity(smooth(0.0, 0.12, t) * (1.0 - smooth(0.5, 1.0, t)))
                };
                // Out of sight until it leaves.
                let mut beats = vec![Beat { at: 0.0, ..at(0.0) }.easing(rune::Easing::LINEAR)];
                beats.extend(sampled(28, seconds, at).into_iter().map(|b| Beat {
                    at: b.at + f64::from(delay),
                    ..b
                }));
                self.piece((w / 2.0, 0.0), size, size, (0.5, 0.5))
                    .child(icon(&HEART, size).color(color))
                    .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
            })
            .collect()
    }

    /// Petals rise from the top edge, keeping the control's label clear.
    pub(super) fn sakura(&self, color: Color, progress: &Live<f32>, full: bool) -> El {
        let petals = ElementShader::new(sakura())
            .uniform_color(color)
            .live_f32(progress)
            .uniform_f32(if full { 11.0 } else { 7.0 });
        self.piece((self.size.0 / 2.0, 0.0), 220.0, 180.0, (0.5, 0.6))
            .fill(Color::TRANSPARENT)
            .shader(petals)
    }

    /// Confetti thrown up out of the element's middle: it slows in the air and flutters down, the near pieces bigger,
    /// quicker and brighter, each catching the light as it turns over. Drawn from `progress` by `confetti.wgsl`.
    pub(super) fn confetti(&self, look: &Look, progress: &Live<f32>) -> El {
        let c = look.root();
        let (w, h) = self.size;
        let mut shader = ElementShader::new(confetti());
        for name in [
            "--iro-accent",
            "--iro-spark",
            "--iro-pink",
            "--iro-yellow",
            "--iro-success",
        ] {
            shader = shader.uniform_color(ink(c, name));
        }
        let shader = shader.live_f32(progress);
        let (width, height) = (ROOM_SIDE * 2.0, ROOM_TOP + ROOM_BOTTOM);
        self.piece((w / 2.0 - ROOM_SIDE, h / 2.0 - ROOM_TOP), width, height, (0.0, 0.0))
            .fill(Color::TRANSPARENT)
            .shader(shader)
    }
}

/// One thrown piece over `seconds`: `far` points along `angle`, turning `turn` degrees, its light flickering from
/// `phase` on.
fn flight(angle: f32, far: f32, turn: f32, phase: f32, seconds: f32) -> Vec<Beat> {
    sampled(28, seconds, |t| {
        // The air stops it early on; then it drops.
        let out = 1.0 - (-4.6 * t).exp();
        let twinkle = 0.78 + 0.22 * (phase + t * 26.0).sin();
        Beat::new(0.0)
            .translate(angle.cos() * far * out, angle.sin() * far * out + 18.0 * t * t)
            .rotate((turn * out).to_radians())
            .scale((0.2 + 0.8 * smooth(0.0, 0.2, t) - 0.65 * smooth(0.5, 1.0, t)).max(0.001))
            .opacity(smooth(0.02, 0.1, t) * (1.0 - smooth(0.55, 1.0, t)) * twinkle)
    })
}

pub(super) fn sakura() -> rune::ShaderSpec {
    shader("iro-sakura", include_str!("sakura.wgsl"))
}

pub(super) fn confetti() -> rune::ShaderSpec {
    shader("iro-confetti", include_str!("confetti.wgsl"))
}
