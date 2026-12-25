//! Feedback on an element for what just happened to it (`web/src/effects/feedback/`): a shake for no, a wiggle for a
//! hint, a bounce for something new and a tap for a press. Each plays in the look's motion mode as on the web: full,
//! smooth (smaller and shorter), reduced (a flash of light in place of the move) or off (nothing).
//!
//! The moves are the web's own, worked out at the same moments; the light they throw (a rim, a sheen, a pool, the
//! tap's ink) is drawn as layers that play beside the move.
//!
//! ```ignore
//! let fx = Feedback::Shake.play(s.round).size(420.0, 330.0).radius(12.0);
//! let window = fx.build(&look, decorate(col(), &frame), content);
//! ```

use rune::{Beat, Color, Easing, El, LoopSpec, Sequence, Shadow, ShadowBeat, ShadowSequence, Transition, el};

use crate::paint::ink;
use iro_style::Look;

/// Beats sampled per move, as the web samples its keyframes.
const SAMPLES: usize = 40;

/// What happened, as the web names it.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Feedback {
    /// An error: it shakes side to side, damped, and lights up in the danger color on the side it hits.
    Shake,
    /// A hint: it tilts back and forth like a sprung sign while a glint in the accent color crosses it.
    Wiggle,
    /// Something new: it hops three times, each lower, over a pool of accent light.
    Bounce,
    /// A press: it gives a little and a ripple in its text color runs out from its middle.
    Tap,
}

impl Feedback {
    pub const ALL: [Feedback; 4] = [Feedback::Shake, Feedback::Wiggle, Feedback::Bounce, Feedback::Tap];

    /// The web's function name.
    pub fn name(self) -> &'static str {
        match self {
            Feedback::Shake => "shake",
            Feedback::Wiggle => "wiggle",
            Feedback::Bounce => "bounce",
            Feedback::Tap => "tap",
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
        }
    }
}

/// A feedback set up for one element.
#[derive(Clone, Copy, Debug)]
pub struct Played {
    kind: Feedback,
    round: u32,
    speed: f32,
    size: (f32, f32),
    radius: f32,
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

    /// `element` holding `children`, moving as the feedback moves it, with the light it throws.
    pub fn build(self, look: &Look, element: El, children: impl IntoIterator<Item = El>) -> El {
        let mode = mode(look);
        if self.round == 0 || mode == Mode::Off {
            return held(element, Vec::new(), children, Vec::new(), Vec::new());
        }
        let c = look.root();
        let d = |full: f32, smooth: f32| (if mode == Mode::Full { full } else { smooth }) / self.speed / 1000.0;
        let (mut under, mut over, mut around, mut moves): (Vec<El>, Vec<El>, Vec<El>, Vec<Beat>) =
            (Vec::new(), Vec::new(), Vec::new(), Vec::new());
        let r = self.radius;
        match (self.kind, mode) {
            (Feedback::Shake, Mode::Reduced) => around.push(self.outline(ink(c, "--iro-danger"), 2, 0.64)),
            (Feedback::Wiggle | Feedback::Bounce, Mode::Reduced) => {
                around.push(self.outline(ink(c, "--iro-accent"), 1, 0.52))
            }
            (Feedback::Shake, _) => {
                let full = mode == Mode::Full;
                let time = d(560.0, 380.0);
                let swings = if full { 4.5 } else { 3.0 };
                let reach = if full { 11.0 } else { 5.0 };
                // It leans into each turn a little, more the smaller it is.
                let lean = if full { self.within(0.02, 2.5) } else { 0.0 };
                let swing = |t: f32| (t * swings * std::f32::consts::TAU).sin();
                let left = |t: f32| (1.0 - t).powf(1.7);
                moves = sampled(36, time, |t| {
                    let phase = t * swings * std::f32::consts::TAU;
                    Beat::new(0.0)
                        .translate(reach * swing(t) * left(t), 0.0)
                        .rotate(lean * (phase - 0.7).sin() * left(t) * smooth(0.0, 0.08, t))
                });
                let danger = ink(c, "--iro-danger");
                // A thin line all round, and a deep one inside on the side it has just hit.
                around.push(self.lit(
                    r,
                    Shadow {
                        x: 0.0,
                        y: 0.0,
                        blur: 0.0,
                        spread: 1.5,
                        color: danger,
                        inset: false,
                    },
                    shadow_beats(36, time, |t| {
                        (0.0, 0.8 * smooth(0.0, 0.08, t) * (1.0 - smooth(0.3, 1.0, t)))
                    }),
                ));
                under.push(self.lit(
                    r,
                    Shadow {
                        x: 0.0,
                        y: 0.0,
                        blur: 18.0,
                        spread: -8.0,
                        color: danger,
                        inset: true,
                    },
                    shadow_beats(36, time, |t| {
                        let push = (swing(t) * 3.0).clamp(-1.0, 1.0);
                        (-15.0 * push, 0.85 * swing(t).abs() * left(t).powf(0.6))
                    }),
                ));
            }
            (Feedback::Wiggle, _) => {
                let full = mode == Mode::Full;
                let time = d(760.0, 480.0);
                // Cut so a window's corners swing about as far as an icon's.
                let tilt = self.within(if full { 0.1 } else { 0.044 }, if full { 10.0 } else { 4.5 });
                let lift = if full { self.within(0.04, 8.0) } else { 0.0 };
                moves = sampled(SAMPLES, time, |t| {
                    // A spring let go: the same time to and fro, a little less far each time.
                    Beat::new(0.0)
                        .rotate(-tilt * (t * 3.25 * std::f32::consts::TAU).sin() * (1.0 - t).powf(1.5))
                        .scale(1.0 + lift * smooth(0.0, 0.12, t) * (1.0 - smooth(0.6, 1.0, t)))
                });
                under.push(self.sheen(ink(c, "--iro-accent"), 0.26, time, (0.08, 0.72)));
            }
            (Feedback::Bounce, _) => {
                let full = mode == Mode::Full;
                let time = d(900.0, 480.0);
                let height = 16.0;
                // shortcut: no squash and stretch, which needs a scale per axis that beats don't carry; it's under
                // 1.5 points on a window. Add it once Rune's beats scale each axis.
                moves = sampled(48, time, |t| Beat::new(0.0).translate(0.0, -height * hop(t, full).0));
                around.insert(0, self.pool(ink(c, "--iro-accent"), height, full, time));
            }
            (Feedback::Tap, _) => {
                let time = d(720.0, 460.0);
                let reduced = mode == Mode::Reduced;
                over.push(self.ink(ink(c, "color"), time, reduced));
                if mode == Mode::Full {
                    let give = self.within(0.03, 3.0);
                    moves = sampled(24, time, |t| {
                        Beat::new(0.0).scale(1.0 - give * smooth(0.0, 0.12, t) * (1.0 - smooth(0.14, 0.5, t)))
                    });
                }
            }
        }
        let mut holder = held(element, under, children, over, around);
        if !moves.is_empty() {
            holder = holder.looping(LoopSpec::sequence(self.again(Sequence::new(kept(moves))).release()));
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

    /// A layer throwing `shadow`, its offset and strength played by `beats`.
    fn lit(&self, radius: f32, shadow: Shadow, beats: Vec<ShadowBeat>) -> El {
        // A beat sets the blur and the spread too: they stay the shadow's own.
        let beats = beats
            .into_iter()
            .map(|b| ShadowBeat {
                blur: shadow.blur,
                spread: shadow.spread,
                ..b
            })
            .collect();
        let seq = self.again_shadow(ShadowSequence::new(kept_shadows(beats)));
        layer(0.0).radius(radius).box_shadow(shadow).shadow_sequence(seq)
    }

    fn again_shadow(&self, s: ShadowSequence) -> ShadowSequence {
        s.delay(f64::from(self.round % 2) * 1e-4)
    }

    /// Under reduced motion: a ring in `color` 2 points out, flashing `times` times over `seconds`.
    fn outline(&self, color: Color, times: usize, seconds: f32) -> El {
        let mut stops = vec![0.0];
        for i in 0..times {
            stops.push(0.9);
            stops.push(if i + 1 == times { 0.0 } else { 0.15 });
        }
        let step = f64::from(seconds / self.speed) / (stops.len() - 1) as f64;
        let beats = stops
            .iter()
            .enumerate()
            .map(|(i, o)| Beat::new(i as f64 * step).opacity(*o).easing(Easing::LINEAR))
            .collect();
        layer(4.0)
            .radius(self.radius + 4.0)
            .border(2.0, color)
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
    }

    /// A band of light crossing the element behind its content, from `span.0` to `span.1` of `seconds`.
    fn sheen(&self, color: Color, alpha: f32, seconds: f32, span: (f32, f32)) -> El {
        let w = self.size.0;
        let beats = sampled(30, seconds, |t| {
            Beat::new(0.0).translate((-1.0 + 2.0 * smooth(span.0, span.1, t)) * w, 0.0)
        });
        let band = layer(0.0)
            .linear_gradient(
                105f32.to_radians(),
                [
                    (0.25, color.alpha(0.0)),
                    (0.5, color.alpha(alpha)),
                    (0.75, color.alpha(0.0)),
                ],
            )
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))));
        layer(0.0).radius(self.radius).clip_rounded(self.radius).child(band)
    }

    /// The pool of light on the ground, which stays put while the element hops over it.
    fn pool(&self, color: Color, height: f32, full: bool, seconds: f32) -> El {
        let beats = sampled(48, seconds, |t| {
            let (up, landed) = hop(t, full);
            Beat::new(0.0)
                .translate(0.0, height * up)
                .scale(0.86 + 0.2 * up + 0.16 * landed)
                .opacity((0.5 - 0.3 * up + 0.5 * landed) * smooth(0.0, 0.08, t) * (1.0 - smooth(0.8, 1.0, t)))
        });
        // `radial-gradient(closest-side, accent, transparent)`: a soft pill does it.
        el().pin(
            Some(self.size.0 * 0.04),
            Some(self.size.1 + 2.0),
            Some(self.size.0 * 0.04),
            None,
        )
        .h(12.0)
        .radius(6.0)
        .fill(color.alpha(0.8))
        .blur(3.0)
        .transition(Transition::none())
        .inert()
        .a11y_hidden()
        .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
    }

    /// The tap's ink: a circle from the middle out past the corners, a bright front with a faint wash behind it.
    fn ink(&self, color: Color, seconds: f32, reduced: bool) -> El {
        let (w, h) = self.size;
        let radius = (w / 2.0).hypot(h / 2.0);
        // A button's circle is strong; across a whole window the same ink would gray it out.
        let strength = 0.4 + 0.6 * self.within(1.0, 60.0);
        let s = f64::from(seconds);
        let beats = if reduced {
            vec![
                Beat::new(0.0).opacity(0.0),
                Beat::new(s * 0.5).opacity(0.16 * strength).easing(Easing::LINEAR),
                Beat::new(s).opacity(0.0).easing(Easing::LINEAR),
            ]
        } else {
            vec![
                Beat::new(0.0).scale(0.05).opacity(0.75 * strength),
                Beat::new(s * 0.6)
                    .scale(0.95)
                    .opacity(0.42 * strength)
                    .easing(Easing::cubic(0.2, 0.55, 0.35, 1.0)),
                Beat::new(s).scale(1.2).opacity(0.0).easing(Easing::EASE_OUT),
            ]
        };
        let circle = el()
            .pin(Some(w / 2.0 - radius), Some(h / 2.0 - radius), None, None)
            .w(2.0 * radius)
            .h(2.0 * radius)
            .radius(radius)
            .transition(Transition::none());
        let circle = if reduced {
            circle.fill(color)
        } else {
            // shortcut: a wash and a ring stand in for the web's radial gradient (a wash, then a bright front at 95%);
            // draw the gradient once Rune paints radial ones.
            circle.fill(color.alpha(0.18)).border(2.0, color.alpha(0.85))
        };
        let circle = circle.looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))));
        layer(0.0).radius(self.radius).clip_rounded(self.radius).child(circle)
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

/// `element` with the light under its `children` and over them, on a holder with the light around it, so the
/// element's own clip keeps none of that in. The slots are there when nothing plays too: Rune knows a child by its
/// place, and a layer put in front of the children would make them new ones, fading in.
fn held(element: El, under: Vec<El>, children: impl IntoIterator<Item = El>, over: Vec<El>, around: Vec<El>) -> El {
    let inner = element
        .child(layer(0.0).children(under))
        .children(children)
        .child(layer(0.0).children(over));
    el().child(inner).children(around)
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

/// A shadow's offset and strength at `count + 1` moments of `seconds`.
fn shadow_beats(count: usize, seconds: f32, at: impl Fn(f32) -> (f32, f32)) -> Vec<ShadowBeat> {
    (0..=count)
        .map(|i| {
            let t = i as f32 / count as f32;
            let (x, alpha) = at(t);
            ShadowBeat {
                at: f64::from(t * seconds),
                x,
                y: 0.0,
                blur: 0.0,
                spread: 0.0,
                alpha: alpha.clamp(0.0, 1.0),
                easing: Easing::LINEAR,
            }
        })
        .collect()
}

/// 0 up to `a`, 1 from `b` on, easing in and out between.
fn smooth(a: f32, b: f32, t: f32) -> f32 {
    let x = ((t - a) / (b - a)).clamp(0.0, 1.0);
    x * x * (3.0 - 2.0 * x)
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

fn kept(beats: Vec<Beat>) -> &'static [Beat] {
    crate::animate::kept(beats)
}

fn kept_shadows(beats: Vec<ShadowBeat>) -> &'static [ShadowBeat] {
    use std::cell::RefCell;
    use std::collections::HashMap;
    thread_local! {
        static KEPT: RefCell<HashMap<String, &'static [ShadowBeat]>> = RefCell::default();
    }
    let id = format!("{beats:?}");
    KEPT.with(|m| {
        *m.borrow_mut()
            .entry(id)
            .or_insert_with(|| Box::leak(beats.into_boxed_slice()))
    })
}

#[cfg(test)]
mod tests {
    use super::*;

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
}
