//! Feedback on an element for what just happened to it (`web/src/effects/feedback/`): a shake for no, a pulse for
//! "look here", a flash for a change, a run of light for done, a bounce for something new, a wiggle for a hint, a
//! heartbeat for a like, a tap for a press, and a burst or confetti for a reward. Rune adds cherry petals for a save
//! and a trace of light around a control for confirmation.
//! Each follows the look's motion mode. Smooth is smaller and shorter, reduced replaces movement with light and
//! off shows nothing. A burst and confetti are decoration, so they fly in full motion only.
//!
//! The moves are the web's own, worked out at the same moments; the light they throw is drawn as layers that play
//! beside the move (`light.rs`), and what flies off it as pieces (`flying.rs`). Comets, confetti, petals and traces are
//! shaders that draw from `progress`, which the app steps from 0 to 1 over [`Feedback::seconds`] (see
//! [`Played::progress`]); every other one plays by itself.
//!
//! ```ignore
//! let fx = Feedback::Shake.play(s.round).size(420.0, 330.0).radius(12.0);
//! let window = fx.build(&look, decorate(col(), &frame), content);
//! ```

mod flying;
mod light;

use rune::{Beat, Easing, El, Live, LoopSpec, Sequence, Shadow, Transition, el};

use crate::paint::ink;
use iro_style::Look;

/// Beats sampled per move, as the web samples its keyframes.
const SAMPLES: usize = 40;

/// Every shader a feedback draws with, for [`crate::shader_specs`].
pub(crate) fn specs() -> [rune::ShaderSpec; 4] {
    [flying::confetti(), flying::sakura(), light::comets(), light::trace()]
}

/// What happened to the element.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Feedback {
    /// An error: it shakes side to side, damped, and lights up in the danger color on the side it hits.
    Shake,
    /// "Look here": its edge lights up in the spark color and two soft bands of light leave it.
    Pulse,
    /// "This changed": a stroke of highlight sweeps across it behind its content, rests, and wipes off.
    Flash,
    /// "Saved": two comets of light run down its sides and meet; it lifts like a spring and the light lets go.
    Success,
    /// Something new: it hops three times, each lower, over a pool of accent light.
    Bounce,
    /// A hint: it tilts back and forth like a sprung sign while a glint in the accent color crosses it.
    Wiggle,
    /// "Liked": two beats, lub-dub, each flushing it warm and sending a wave out, and hearts drift up from it.
    Heartbeat,
    /// A press: it gives a little and a ripple in its text color runs out from its middle.
    Tap,
    /// A small reward: light blooms at its middle and streaks, stars and specks fly out of it.
    Burst,
    /// A big moment: paper is thrown up out of it and flutters down.
    Confetti,
    /// Cherry petals rise from the top edge, turn and drift away.
    Sakura,
    /// A glint traces the edge once, leaving a short-lived rim of light.
    Trace,
}

impl Feedback {
    /// Every effect, with Rune's additions after those shared with the web.
    pub const ALL: [Feedback; 12] = [
        Feedback::Shake,
        Feedback::Pulse,
        Feedback::Flash,
        Feedback::Success,
        Feedback::Bounce,
        Feedback::Wiggle,
        Feedback::Heartbeat,
        Feedback::Tap,
        Feedback::Burst,
        Feedback::Confetti,
        Feedback::Sakura,
        Feedback::Trace,
    ];

    /// The effect's short name, matching the web where shared.
    pub fn name(self) -> &'static str {
        match self {
            Feedback::Shake => "shake",
            Feedback::Pulse => "pulse",
            Feedback::Flash => "flash",
            Feedback::Success => "success",
            Feedback::Bounce => "bounce",
            Feedback::Wiggle => "wiggle",
            Feedback::Heartbeat => "heartbeat",
            Feedback::Tap => "tap",
            Feedback::Burst => "burst",
            Feedback::Confetti => "confetti",
            Feedback::Sakura => "sakura",
            Feedback::Trace => "trace",
        }
    }

    /// The `round`th time it plays: 0 is never, and each new number plays it again from the start.
    pub fn play(self, round: u32) -> Played {
        Played {
            kind: self,
            round,
            speed: 1.0,
            size: (320.0, 200.0),
            radius: 0.0,
            progress: None,
        }
    }

    /// How long it plays in `look` at `speed`, in seconds: what the app steps [`Played::progress`] over.
    pub fn seconds(self, look: &Look, speed: f32) -> f64 {
        let mode = mode(look);
        let full = mode == Mode::Full;
        let ms = match (self, mode) {
            (_, Mode::Off) => 0.0,
            (Feedback::Burst | Feedback::Confetti, m) if m != Mode::Full => 0.0,
            (Feedback::Burst, _) => return f64::from(flying::BURST_LIFE),
            (Feedback::Confetti, _) => return f64::from(flying::CONFETTI_LIFE),
            (Feedback::Pulse | Feedback::Success, Mode::Reduced) => 700.0,
            (Feedback::Flash, Mode::Reduced) => 1200.0,
            (Feedback::Heartbeat, Mode::Reduced) => 900.0,
            (Feedback::Shake, Mode::Reduced) => 640.0,
            (Feedback::Wiggle | Feedback::Bounce | Feedback::Sakura | Feedback::Trace, Mode::Reduced) => 520.0,
            (Feedback::Shake, _) => pick(full, 560.0, 380.0),
            (Feedback::Pulse, _) => pick(full, 1150.0, 800.0),
            (Feedback::Flash, _) => pick(full, 1250.0, 1000.0),
            (Feedback::Success, _) => pick(full, 1050.0, 800.0),
            (Feedback::Bounce, _) => pick(full, 900.0, 480.0),
            (Feedback::Wiggle, _) => pick(full, 760.0, 480.0),
            // In full motion the last heart outlives the two beats.
            (Feedback::Heartbeat, Mode::Full) => 1500.0,
            (Feedback::Heartbeat, _) => 1000.0,
            (Feedback::Tap, _) => pick(full, 720.0, 460.0),
            (Feedback::Sakura, _) => pick(full, 1050.0, 720.0),
            (Feedback::Trace, _) => pick(full, 900.0, 720.0),
        };
        f64::from(ms / speed.clamp(0.25, 4.0) / 1000.0)
    }
}

fn pick(full: bool, a: f32, b: f32) -> f32 {
    if full { a } else { b }
}

/// A feedback set up for one element.
#[derive(Clone, Debug)]
pub struct Played {
    kind: Feedback,
    round: u32,
    speed: f32,
    size: (f32, f32),
    radius: f32,
    progress: Option<Live<f32>>,
}

#[derive(Clone, Copy, PartialEq)]
enum Mode {
    Full,
    Smooth,
    Reduced,
    Off,
}

impl Played {
    /// How fast it plays, 0.25 to 4; 1 by default.
    pub fn speed(mut self, speed: f32) -> Played {
        self.speed = speed.clamp(0.25, 4.0);
        self
    }

    /// The element's size in points: a window moves about as far as an icon, not more.
    pub fn size(mut self, width: f32, height: f32) -> Played {
        self.size = (width.max(1.0), height.max(1.0));
        self
    }

    /// The element's corner radius, which its light follows.
    pub fn radius(mut self, r: f32) -> Played {
        self.radius = r;
        self
    }

    /// How far it has played, 0 to 1, for the parts drawn by a shader (comets, confetti, petals, traces). The app sets
    /// it from 0 when it plays and steps it to 1 over [`Feedback::seconds`], from its `poll`. Without it those parts
    /// don't show.
    pub fn progress(mut self, progress: &Live<f32>) -> Played {
        self.progress = Some(progress.clone());
        self
    }

    /// `element` holding `children`, moving as the feedback moves it, with the light it throws.
    pub fn build(self, look: &Look, element: El, children: impl IntoIterator<Item = El>) -> El {
        let mode = mode(look);
        let flies = matches!(self.kind, Feedback::Burst | Feedback::Confetti);
        if self.round == 0 || mode == Mode::Off || (flies && mode != Mode::Full) {
            return held(element, Vec::new(), Vec::new(), children, Vec::new(), Vec::new());
        }
        let c = look.root();
        let full = mode == Mode::Full;
        let reduced = mode == Mode::Reduced;
        let time = self.kind.seconds(look, self.speed) as f32;
        let mut p = Parts::default();
        let r = self.radius;
        match self.kind {
            // Rune holds ordinary sequences at their first frame under system Reduce Motion. Use a single
            // stationary outline so the action is still visible without moving the control or emitting particles.
            kind if reduced && look.settings().env.reduced_motion => {
                let color = match kind {
                    Feedback::Shake => "--iro-danger",
                    Feedback::Success => "--iro-success",
                    Feedback::Heartbeat | Feedback::Sakura => "--iro-pink",
                    Feedback::Flash => "--iro-yellow",
                    Feedback::Pulse => "--iro-spark",
                    Feedback::Trace => "--iro-cyan",
                    _ => "--iro-accent",
                };
                p.around.push(self.outline(ink(c, color), 1, time));
            }
            Feedback::Shake if reduced => p.around.push(self.outline(ink(c, "--iro-danger"), 2, time)),
            Feedback::Trace if reduced => p.around.push(self.outline(ink(c, "--iro-cyan"), 1, time)),
            Feedback::Wiggle | Feedback::Bounce if reduced => {
                p.around.push(self.outline(ink(c, "--iro-accent"), 1, time))
            }
            Feedback::Pulse | Feedback::Success | Feedback::Sakura if reduced => {
                let (color, blur) = match self.kind {
                    Feedback::Pulse => ("--iro-spark", 18.0),
                    Feedback::Sakura => ("--iro-pink", 12.0),
                    _ => ("--iro-success", 16.0),
                };
                self.glow(&mut p, ink(c, color), blur, 2.0, time);
            }
            Feedback::Flash if reduced => p.under.push(self.wash(ink(c, "--iro-yellow"), time)),
            Feedback::Heartbeat if reduced => p.under.push(self.flush(ink(c, "--iro-pink"), time)),
            Feedback::Shake => {
                let swings = pick(full, 4.5, 3.0);
                let reach = pick(full, 11.0, 5.0);
                // It leans into each turn a little, more the smaller it is.
                let lean = if full { self.within(0.02, 2.5) } else { 0.0 };
                let swing = |t: f32| (t * swings * std::f32::consts::TAU).sin();
                let left = |t: f32| (1.0 - t).powf(1.7);
                p.moves = sampled(36, time, |t| {
                    let phase = t * swings * std::f32::consts::TAU;
                    Beat::new(0.0)
                        .translate(reach * swing(t) * left(t), 0.0)
                        .rotate(lean * (phase - 0.7).sin() * left(t) * smooth(0.0, 0.08, t))
                });
                let danger = ink(c, "--iro-danger");
                // A thin line all round, and a deep one inside on the side it has just hit.
                p.behind.push(self.lit(
                    r,
                    rim(danger),
                    light::shadow_beats(36, time, |t| {
                        (0.0, 0.8 * smooth(0.0, 0.08, t) * (1.0 - smooth(0.3, 1.0, t)))
                    }),
                ));
                p.under.push(self.lit(
                    r,
                    Shadow {
                        x: 0.0,
                        y: 0.0,
                        blur: 18.0,
                        spread: -8.0,
                        color: danger,
                        inset: true,
                    },
                    light::shadow_beats(36, time, |t| {
                        let push = (swing(t) * 3.0).clamp(-1.0, 1.0);
                        (-15.0 * push, 0.85 * swing(t).abs() * left(t).powf(0.6))
                    }),
                ));
            }
            Feedback::Pulse => {
                let reach = pick(full, 22.0, 10.0);
                self.waves(&mut p, ink(c, "--iro-spark"), time, 0.3, |t| {
                    let rim = 0.85 * smooth(0.0, 0.07, t) * (1.0 - smooth(0.3, 0.9, t));
                    (
                        rim,
                        [
                            spread((t - 0.03) / 0.72, reach, 0.34),
                            spread((t - 0.24) / 0.74, reach * 0.72, 0.3),
                        ],
                    )
                });
            }
            Feedback::Flash => p.under.push(self.stroke(ink(c, "--iro-yellow"), time)),
            Feedback::Success => {
                let color = ink(c, "--iro-success");
                let lift = if full {
                    self.within(0.035, 9.0)
                } else {
                    self.within(0.014, 4.0)
                };
                let reach = pick(full, 18.0, 8.0);
                p.under
                    .push(self.sheen(color, 0.2, time, (light::MET - 0.06, light::MET + 0.42)));
                if let Some(progress) = &self.progress {
                    p.around.push(self.comets(color, progress));
                }
                let since = |t: f32| (t - light::MET + 0.02).max(0.0);
                p.moves = sampled(48, time, |t| {
                    // Let go like a spring: past its size, a hair under, and still.
                    let s = since(t);
                    Beat::new(0.0).scale(1.0 + lift * (-s * 8.5).exp() * (s * 15.0).sin() * 1.65)
                });
                self.waves(&mut p, color, time, 0.7, |t| {
                    let s = since(t);
                    (
                        0.0,
                        [spread(s / 0.6, reach, 0.3), spread((s - 0.05) / 0.6, reach * 0.5, 0.2)],
                    )
                });
            }
            Feedback::Wiggle => {
                // Cut so a window's corners swing about as far as an icon's.
                let tilt = self.within(pick(full, 0.1, 0.044), pick(full, 10.0, 4.5));
                let lift = if full { self.within(0.04, 8.0) } else { 0.0 };
                p.moves = sampled(SAMPLES, time, |t| {
                    // A spring let go: the same time to and fro, a little less far each time.
                    Beat::new(0.0)
                        .rotate(-tilt * (t * 3.25 * std::f32::consts::TAU).sin() * (1.0 - t).powf(1.5))
                        .scale(1.0 + lift * smooth(0.0, 0.12, t) * (1.0 - smooth(0.6, 1.0, t)))
                });
                p.under
                    .push(self.sheen(ink(c, "--iro-accent"), 0.26, time, (0.08, 0.72)));
            }
            Feedback::Bounce => {
                let height = 16.0;
                // shortcut: no squash and stretch, which needs a scale per axis that beats don't carry; it's under
                // 1.5 points on a window. Add it once Rune's beats scale each axis.
                p.moves = sampled(48, time, |t| Beat::new(0.0).translate(0.0, -height * hop(t, full).0));
                p.behind.push(self.pool(ink(c, "--iro-accent"), height, full, time));
            }
            Feedback::Heartbeat => {
                let time = 1.0 / self.speed;
                let color = ink(c, "--iro-pink");
                p.under.push(self.flush(color, time));
                if full {
                    p.around.extend(self.hearts(color));
                }
                let swell = self.within(pick(full, 0.075, 0.035), pick(full, 10.0, 5.0));
                let reach = pick(full, 16.0, 7.0);
                p.moves = sampled(50, time, |t| {
                    // Between the beats it draws in a hair, as a heart does.
                    let beat = beats(t) - 0.14 * thump(t, 0.24);
                    Beat::new(0.0).scale(1.0 + swell * beat * (1.0 - smooth(0.62, 0.9, t)))
                });
                self.waves(&mut p, color, time, 0.3, |t| {
                    (
                        0.6 * warmth(t),
                        [
                            spread((t - LUB + 0.03) / 0.55, reach, 0.34),
                            spread((t - DUB + 0.03) / 0.6, reach * 0.75, 0.24),
                        ],
                    )
                });
            }
            Feedback::Tap => {
                p.over.push(self.ink(ink(c, "color"), time, reduced));
                if full {
                    let give = self.within(0.03, 3.0);
                    p.moves = sampled(24, time, |t| {
                        Beat::new(0.0).scale(1.0 - give * smooth(0.0, 0.12, t) * (1.0 - smooth(0.14, 0.5, t)))
                    });
                }
            }
            Feedback::Burst => p.around.extend(self.burst(look)),
            Feedback::Trace => {
                if let Some(progress) = &self.progress {
                    let colors = ["--iro-cyan", "--iro-purple", "--iro-pink"].map(|token| ink(c, token));
                    p.around.push(self.trace(colors, progress, full));
                }
            }
            Feedback::Sakura => {
                if let Some(progress) = &self.progress {
                    p.around.push(self.sakura(ink(c, "--iro-pink"), progress, full));
                }
            }
            Feedback::Confetti => {
                if let Some(progress) = &self.progress {
                    p.around.push(self.confetti(look, progress));
                }
            }
        }
        let mut holder = held(element, p.behind, p.under, children, p.over, p.around);
        if !p.moves.is_empty() {
            holder = holder.looping(LoopSpec::sequence(self.again(Sequence::new(kept(p.moves))).release()));
        }
        holder
    }

    /// `ratio` of a turn or a size, cut to at most `px` on the element's longer side.
    fn within(&self, ratio: f32, px: f32) -> f32 {
        ratio.min(px / self.size.0.max(self.size.1))
    }

    /// The same sequence, told apart from the last round's: a finite track restarts when its sequence changes, so
    /// odd rounds wait a tenth of a millisecond longer than even ones. It holds its last beat, where a layer is out of
    /// sight.
    fn again(&self, s: Sequence) -> Sequence {
        s.delay(f64::from(self.round % 2) * 1e-4)
    }
}

/// What a feedback adds: light behind the element, under its content and over it, layers around it, and its moves.
#[derive(Default)]
struct Parts {
    behind: Vec<El>,
    under: Vec<El>,
    over: Vec<El>,
    around: Vec<El>,
    moves: Vec<Beat>,
}

/// A thin line of light on the edge, as the web's `0 0 0 1.5px`.
fn rim(color: rune::Color) -> Shadow {
    Shadow {
        x: 0.0,
        y: 0.0,
        blur: 0.0,
        spread: 1.5,
        color,
        inset: false,
    }
}

/// The look's motion mode: its own, or reduced when the system asks and it has none (ADR-0006).
fn mode(look: &Look) -> Mode {
    let s = look.settings();
    match s.motion.as_deref() {
        Some("off") => Mode::Off,
        Some("reduced") => Mode::Reduced,
        Some("smooth") => Mode::Smooth,
        Some(_) => Mode::Full,
        None if s.env.reduced_motion => Mode::Reduced,
        None => Mode::Full,
    }
}

/// `element` with the light under its `children` and over them, on a holder with the light behind it and around it,
/// so the element's own clip keeps none of that in. Light thrown out of its edge goes behind it: Rune draws a
/// shadow's inside too, where CSS leaves it out, and the element covers it. The slots are there when nothing plays
/// too: Rune knows a child by its place, and a layer put in front of the children would make them new ones, fading
/// in.
fn held(
    element: El,
    behind: Vec<El>,
    under: Vec<El>,
    children: impl IntoIterator<Item = El>,
    over: Vec<El>,
    around: Vec<El>,
) -> El {
    let inner = element
        .child(layer(0.0).children(under))
        .children(children)
        .child(layer(0.0).children(over));
    el().child(layer(0.0).children(behind)).child(inner).children(around)
}

/// A layer over the whole element, `out` points past its edge, that the pointer passes through.
fn layer(out: f32) -> El {
    el().pin(Some(-out), Some(-out), Some(-out), Some(-out))
        .transition(Transition::none())
        .inert()
        .a11y_hidden()
}

/// The moves at `count + 1` moments of `seconds`, `at(t)` for `t` from 0 to 1, straight between them.
fn sampled(count: usize, seconds: f32, at: impl Fn(f32) -> Beat) -> Vec<Beat> {
    (0..=count)
        .map(|i| {
            let t = i as f32 / count as f32;
            Beat {
                at: f64::from(t * seconds),
                ..at(t)
            }
            .easing(Easing::LINEAR)
        })
        .collect()
}

/// 0 up to `a`, 1 from `b` on, easing in and out between.
fn smooth(a: f32, b: f32, t: f32) -> f32 {
    let x = ((t - a) / (b - a)).clamp(0.0, 1.0);
    x * x * (3.0 - 2.0 * x)
}

/// A band of light `u` (0 to 1) of its way out to `reach` points: it leaves fast, slows, and thins as it spreads.
/// Gives how far out it is and how strong.
fn spread(u: f32, reach: f32, alpha: f32) -> (f32, f32) {
    let at = u.clamp(0.0, 1.0);
    (
        reach * (1.0 - (1.0 - at).powf(2.6)),
        alpha * (at * 12.0).min(1.0) * (1.0 - at).powf(1.5),
    )
}

/// Each hop: when it leaves the ground and lands, and how high it goes, of the first.
const HOPS_FULL: [(f32, f32, f32); 3] = [(0.1, 0.5, 1.0), (0.5, 0.77, 0.42), (0.77, 0.92, 0.12)];
const HOPS_SMOOTH: [(f32, f32, f32); 1] = [(0.0, 0.84, 0.55)];

/// How high it is at `t`, of the first hop, and how hard it has just landed, 0 to 1.
fn hop(t: f32, full: bool) -> (f32, f32) {
    let hops: &[(f32, f32, f32)] = if full { &HOPS_FULL } else { &HOPS_SMOOTH };
    let (mut up, mut landed) = (0.0f32, 0.0f32);
    for &(from, to, high) in hops {
        let u = (t - from) / (to - from);
        if u > 0.0 && u < 1.0 {
            up = high * 4.0 * u * (1.0 - u);
        }
        if t >= to {
            landed = landed.max(high.sqrt() * (-(t - to) / 0.07).exp());
        }
    }
    (up, landed)
}

/// When the heartbeat's beats come, 0 to 1.
const LUB: f32 = 0.13;
const DUB: f32 = 0.36;

/// One beat at `when`: up quickly, down slower.
fn thump(t: f32, when: f32) -> f32 {
    let width = if t < when { 0.055 } else { 0.1 };
    (-((t - when) / width).powi(2)).exp()
}

/// Both beats, the second softer.
fn beats(t: f32) -> f32 {
    (thump(t, LUB) + 0.6 * thump(t, DUB)) * smooth(0.0, 0.05, t)
}

/// How warm it is: it rises with each beat and cools after.
fn warmth(t: f32) -> f32 {
    beats(t).max(0.55 * smooth(0.05, LUB, t)) * (1.0 - smooth(0.45, 1.0, t))
}

fn kept(beats: Vec<Beat>) -> &'static [Beat] {
    crate::animate::kept(beats)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rune_feedback_respects_motion_and_playback_speed() {
        use iro_style::{Settings, Style};

        for feedback in [Feedback::Sakura, Feedback::Trace] {
            let duration = |motion: &str, speed| {
                let settings = Settings {
                    motion: Some(motion.into()),
                    ..Settings::default()
                };
                feedback.seconds(&Look::new(Style::ALL[0], settings), speed)
            };
            let full = duration("full", 1.0);
            let smooth = duration("smooth", 1.0);
            let reduced = duration("reduced", 1.0);
            assert!(full > smooth && smooth > reduced && reduced > 0.0);
            assert_eq!(duration("full", 2.0), full / 2.0);
            assert_eq!(duration("off", 1.0), 0.0);
        }
    }

    #[test]
    fn a_bounce_hops_three_times_each_lower_and_lands() {
        let peak = |from: f32, to: f32| hop((from + to) / 2.0, true).0;
        assert!((peak(0.1, 0.5) - 1.0).abs() < 1e-5);
        assert!(peak(0.5, 0.77) < peak(0.1, 0.5) && peak(0.77, 0.92) < peak(0.5, 0.77));
        assert_eq!(hop(1.0, true).0, 0.0);
        assert!(hop(0.5, true).1 > 0.9, "it has just landed from the first hop");
    }

    #[test]
    fn moves_are_sampled_straight_from_the_first_moment_to_the_last() {
        let beats = sampled(4, 2.0, |t| Beat::new(0.0).translate(t, 0.0));
        assert_eq!(beats.len(), 5);
        assert_eq!((beats[0].at, beats[4].at), (0.0, 2.0));
        assert_eq!(beats[2].translate, [0.5, 0.0]);
    }

    #[test]
    fn a_band_of_light_leaves_fast_and_is_gone_when_it_arrives() {
        assert_eq!(spread(-0.5, 20.0, 0.3), (0.0, 0.0));
        let (half, strong) = spread(0.5, 20.0, 0.3);
        assert!(half > 16.0 && strong > 0.0, "most of the way out by halfway");
        assert_eq!(spread(1.0, 20.0, 0.3), (20.0, 0.0));
    }

    #[test]
    fn the_heart_beats_twice_the_second_softer() {
        assert!(beats(LUB) > 0.95 && (beats(DUB) - 0.6).abs() < 0.05);
        assert!(warmth(1.0) < 1e-6);
    }
}
