//! Feedback on an element for what just happened to it (`web/src/effects/feedback/`): a shake for no, a pulse for
//! "look here", a flash for a change, a run of light for done, a bounce for something new, a wiggle for a hint, a
//! heartbeat for a like, a tap for a press, and a burst or confetti for a reward. Rune adds cherry petals for a save,
//! a trace of light around a control for confirmation, an echo for a copy, a scan for a check, ice for a lock,
//! lightning for a boost, a paper plane for something sent, strips of paper for something deleted, a padlock opening
//! for something unlocked, and a climb of light for a new level.
//! Each follows the look's motion mode. Smooth is smaller and shorter, reduced replaces movement with light and
//! off shows nothing. A burst and confetti are decoration, so they fly in full motion only.
//!
//! They mean what the web's do and look their own (ADR-0026): a shader draws each over the element itself
//! (`effects/`), so it can bend, move and light it, from `progress`, which the app steps from 0 to 1 over
//! [`Feedback::seconds`] (see [`Played::progress`]). Reduced motion's still light is in `light.rs`.
//!
//! ```ignore
//! let fx = Feedback::Shake.play(s.round).size(420.0, 330.0).radius(12.0).progress(&s.progress);
//! let window = fx.build(&look, decorate(col(), &frame), content);
//! ```

mod effects;
mod light;

use rune::{Beat, Color, Easing, El, ElementShader, Live, Sequence, Transition, el};

use crate::paint::ink;
use crate::window_effect::{Place, roomy, seated, uniforms};
use iro_style::Look;

/// Every shader a feedback draws with, for [`crate::shader_specs`].
pub(crate) fn specs() -> impl Iterator<Item = rune::ShaderSpec> {
    effects::specs().into_iter()
}

/// What happened to the element.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Feedback {
    /// An error: it knocks from side to side, damped, and flares in the danger color on the side it hits.
    Shake,
    /// "Look here": its edge lights up in the spark color and two waves of light leave it.
    Pulse,
    /// "This changed": a stroke of marker sweeps across its surface, rests, and dries. On a dark look it's light.
    Flash,
    /// "Saved": two points of light run down its sides and meet, a wave crosses it from there, and its edge closes.
    Success,
    /// Something new: it crouches, hops and lands with its weight, each hop lower, over its shadow.
    Bounce,
    /// A hint: it tilts back and forth like a sign on a spring while a glint crosses it.
    Wiggle,
    /// "Liked": two beats, lub-dub, each swelling and warming it and sending a wave out, and hearts rise from it.
    Heartbeat,
    /// A press: its surface dips at the middle and a clear ring runs out, bending what's under it.
    Tap,
    /// A small reward: light swells behind it, and sparks and stars fly out of its outline.
    Burst,
    /// A big moment: two poppers at its lower corners throw foil, paper and ribbons over it.
    Confetti,
    /// Cherry petals lift from the top edge and drift away on the wind.
    Sakura,
    /// "Verified": a comet of light runs once around the edge and melts into it, and the whole edge lights softly.
    Trace,
    /// "Copied": sheets fan out from behind it and slide home again.
    Echo,
    /// "Checked": brackets close in on it, and a bar of light passes down it and picks out its outlines.
    Scan,
    /// "Locked": ice grows in from its edges, holds, and thaws.
    Freeze,
    /// "Boosted": lightning jumps around its edge and forks away from it.
    Zap,
    /// "Sent": it flicks off a paper plane, which swoops over it and climbs out past the top.
    Whoosh,
    /// "Deleted": a copy runs out of its bottom edge in strips, which drop and fade, while it goes gray and comes back.
    Shred,
    /// "Unlocked": a shackle rises out of its top edge, strains, and pops open.
    Unlock,
    /// "Level up": an arrowhead of light climbs it and lifts it, and chevrons pop out over the top.
    LevelUp,
}

impl Feedback {
    /// Every effect, with Rune's additions after those shared with the web.
    pub const ALL: [Feedback; 20] = [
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
        Feedback::Echo,
        Feedback::Scan,
        Feedback::Freeze,
        Feedback::Zap,
        Feedback::Whoosh,
        Feedback::Shred,
        Feedback::Unlock,
        Feedback::LevelUp,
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
            Feedback::Echo => "echo",
            Feedback::Scan => "scan",
            Feedback::Freeze => "freeze",
            Feedback::Zap => "zap",
            Feedback::Whoosh => "whoosh",
            Feedback::Shred => "shred",
            Feedback::Unlock => "unlock",
            Feedback::LevelUp => "level-up",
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
            color: None,
        }
    }

    /// How long it plays in `look` at `speed`, in seconds: what the app steps [`Played::progress`] over.
    pub fn seconds(self, look: &Look, speed: f32) -> f64 {
        let mode = mode(look);
        let full = mode == Mode::Full;
        let ms = match (self, mode) {
            (_, Mode::Off) => 0.0,
            (Feedback::Burst | Feedback::Confetti, m) if m != Mode::Full => 0.0,
            (Feedback::Burst, _) => effects::burst::MS,
            (Feedback::Confetti, _) => effects::confetti::MS,
            (Feedback::Pulse | Feedback::Success, Mode::Reduced) => 700.0,
            (Feedback::Flash, Mode::Reduced) => 1200.0,
            (Feedback::Heartbeat, Mode::Reduced) => 900.0,
            (Feedback::Shake, Mode::Reduced) => 640.0,
            (Feedback::Wiggle | Feedback::Bounce | Feedback::Sakura | Feedback::Trace, Mode::Reduced) => 520.0,
            (Feedback::Echo | Feedback::Scan | Feedback::Zap, Mode::Reduced) => 520.0,
            (Feedback::Whoosh | Feedback::Shred, Mode::Reduced) => 520.0,
            (Feedback::Freeze | Feedback::Unlock | Feedback::LevelUp, Mode::Reduced) => 700.0,
            (Feedback::Shake, _) => pick(full, effects::shake::MS.0, effects::shake::MS.1),
            (Feedback::Pulse, _) => pick(full, effects::pulse::MS.0, effects::pulse::MS.1),
            (Feedback::Flash, _) => pick(full, effects::flash::MS.0, effects::flash::MS.1),
            (Feedback::Success, _) => pick(full, effects::success::MS.0, effects::success::MS.1),
            (Feedback::Bounce, _) => pick(full, effects::bounce::MS.0, effects::bounce::MS.1),
            (Feedback::Wiggle, _) => pick(full, effects::wiggle::MS.0, effects::wiggle::MS.1),
            (Feedback::Heartbeat, _) => pick(full, effects::heartbeat::MS.0, effects::heartbeat::MS.1),
            (Feedback::Tap, _) => pick(full, effects::tap::MS.0, effects::tap::MS.1),
            (Feedback::Sakura, _) => pick(full, effects::sakura::MS.0, effects::sakura::MS.1),
            (Feedback::Trace, _) => pick(full, effects::trace::MS.0, effects::trace::MS.1),
            (Feedback::Echo, _) => pick(full, effects::echo::MS.0, effects::echo::MS.1),
            (Feedback::Scan, _) => pick(full, effects::scan::MS.0, effects::scan::MS.1),
            (Feedback::Freeze, _) => pick(full, effects::freeze::MS.0, effects::freeze::MS.1),
            (Feedback::Zap, _) => pick(full, effects::zap::MS.0, effects::zap::MS.1),
            (Feedback::Whoosh, _) => pick(full, effects::whoosh::MS.0, effects::whoosh::MS.1),
            (Feedback::Shred, _) => pick(full, effects::shred::MS.0, effects::shred::MS.1),
            (Feedback::Unlock, _) => pick(full, effects::unlock::MS.0, effects::unlock::MS.1),
            (Feedback::LevelUp, _) => pick(full, effects::level_up::MS.0, effects::level_up::MS.1),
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
    color: Option<Color>,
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

    /// How far it has played, 0 to 1. The app sets it from 0 when it plays and steps it to 1 over
    /// [`Feedback::seconds`], from its `poll`. Without it only an outline shows and fades.
    pub fn progress(mut self, progress: &Live<f32>) -> Played {
        self.progress = Some(progress.clone());
        self
    }

    /// The color of its light, in place of the look's. Bounce and Tap have none.
    pub fn color(mut self, color: Color) -> Played {
        self.color = Some(color);
        self
    }

    /// `element` holding `children`, moving as the feedback moves it, with the light it throws.
    pub fn build(self, look: &Look, element: El, children: impl IntoIterator<Item = El>) -> El {
        let mode = mode(look);
        let flies = matches!(self.kind, Feedback::Burst | Feedback::Confetti);
        if self.round == 0 || mode == Mode::Off || (flies && mode != Mode::Full) {
            return held(element, None, Vec::new(), Vec::new(), children, Vec::new(), Vec::new());
        }
        let c = look.root();
        let full = mode == Mode::Full;
        let reduced = mode == Mode::Reduced;
        let time = self.kind.seconds(look, self.speed) as f32;
        let mut p = Parts::default();
        let r = self.radius;
        let mut stage = None;
        if !reduced {
            let d = effects::drawn(&self, look, full);
            match &self.progress {
                Some(progress) => {
                    let place = Place {
                        room: d.room,
                        radius: r,
                        full,
                        seed: (self.round.wrapping_mul(7919) % 1000) as f32,
                        opening: false,
                        seconds: time * self.speed,
                    };
                    stage = Some((
                        uniforms(look, d.spec, d.tint, self.color, progress, place, &d.own),
                        d.room,
                    ));
                }
                None => p.around.push(self.outline(self.color.unwrap_or(d.tint), 1, time)),
            }
        } else {
            let ink = |c, name| self.color.unwrap_or_else(|| ink(c, name));
            match self.kind {
                // Rune holds ordinary sequences at their first frame under system Reduce Motion. Use a single
                // stationary outline so the action is still visible without moving the control or emitting particles.
                kind if look.settings().env.reduced_motion => {
                    let color = match kind {
                        Feedback::Shake | Feedback::Shred => "--iro-danger",
                        Feedback::Success => "--iro-success",
                        Feedback::Heartbeat | Feedback::Sakura => "--iro-pink",
                        Feedback::Flash | Feedback::Unlock => "--iro-yellow",
                        Feedback::Pulse => "--iro-spark",
                        Feedback::Trace | Feedback::Scan => "--iro-cyan",
                        Feedback::Echo | Feedback::Freeze | Feedback::Whoosh => "--iro-blue",
                        Feedback::LevelUp => "--iro-orange",
                        Feedback::Zap => "--iro-purple",
                        _ => "--iro-accent",
                    };
                    p.around.push(self.outline(ink(c, color), 1, time));
                }
                Feedback::Shake => p.around.push(self.outline(ink(c, "--iro-danger"), 2, time)),
                Feedback::Trace | Feedback::Scan => p.around.push(self.outline(ink(c, "--iro-cyan"), 1, time)),
                Feedback::Echo | Feedback::Whoosh => p.around.push(self.outline(ink(c, "--iro-blue"), 1, time)),
                Feedback::Shred => p.around.push(self.outline(ink(c, "--iro-danger"), 1, time)),
                Feedback::Zap => p.around.push(self.outline(ink(c, "--iro-purple"), 1, time)),
                Feedback::Wiggle | Feedback::Bounce => p.around.push(self.outline(ink(c, "--iro-accent"), 1, time)),
                Feedback::Pulse
                | Feedback::Success
                | Feedback::Sakura
                | Feedback::Freeze
                | Feedback::Unlock
                | Feedback::LevelUp => {
                    let (color, blur) = match self.kind {
                        Feedback::Pulse => ("--iro-spark", 18.0),
                        Feedback::Sakura => ("--iro-pink", 12.0),
                        Feedback::Freeze => ("--iro-blue", 14.0),
                        Feedback::Unlock => ("--iro-yellow", 14.0),
                        Feedback::LevelUp => ("--iro-orange", 16.0),
                        _ => ("--iro-success", 16.0),
                    };
                    self.glow(&mut p, ink(c, color), blur, 2.0, time);
                }
                Feedback::Tap => p.over.push(self.ink(ink(c, "color"), time)),
                Feedback::Flash => p.under.push(self.wash(ink(c, "--iro-yellow"), time)),
                Feedback::Heartbeat => p.under.push(self.flush(ink(c, "--iro-pink"), time)),
                // Decoration: they don't play in reduced motion.
                Feedback::Burst | Feedback::Confetti => {}
            }
        }
        held(element, stage, p.behind, p.under, children, p.over, p.around)
    }

    /// The same sequence, told apart from the last round's: a finite track restarts when its sequence changes, so
    /// odd rounds wait a tenth of a millisecond longer than even ones. It holds its last beat, where a layer is out of
    /// sight.
    fn again(&self, s: Sequence) -> Sequence {
        s.delay(f64::from(self.round % 2) * 1e-4)
    }
}

/// What a feedback adds: light behind the element, under its content and over it, and layers around it.
#[derive(Default)]
struct Parts {
    behind: Vec<El>,
    under: Vec<El>,
    over: Vec<El>,
    around: Vec<El>,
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
    stage: Option<(ElementShader, [f32; 4])>,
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
    // Playing, it's over what's beside it, and under the page's sticky bars and menus.
    let (stage, order) = match stage {
        Some((shader, room)) => (roomy(shader, room, inner), 1),
        None => (seated(inner), 0),
    };
    el().paint_order(order)
        .child(layer(0.0).children(behind))
        .child(stage)
        .children(around)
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
    fn every_feedback_follows_the_motion_mode_and_the_speed() {
        use iro_style::{Settings, Style};

        for feedback in Feedback::ALL {
            let duration = |motion: &str, speed| {
                let settings = Settings {
                    motion: Some(motion.into()),
                    ..Settings::default()
                };
                feedback.seconds(&Look::new(Style::ALL[0], settings), speed)
            };
            let full = duration("full", 1.0);
            assert!(full > 0.0 && duration("smooth", 1.0) < full, "{feedback:?}");
            assert!((duration("full", 2.0) - full / 2.0).abs() < 1e-6, "{feedback:?}");
            assert_eq!(duration("off", 1.0), 0.0, "{feedback:?}");
            // A burst and confetti are decoration: nothing below full motion.
            let flies = matches!(feedback, Feedback::Burst | Feedback::Confetti);
            assert_eq!(duration("reduced", 1.0) == 0.0, flies, "{feedback:?}");
        }
    }

    #[test]
    fn moves_are_sampled_straight_from_the_first_moment_to_the_last() {
        let beats = sampled(4, 2.0, |t| Beat::new(0.0).translate(t, 0.0));
        assert_eq!(beats.len(), 5);
        assert_eq!((beats[0].at, beats[4].at), (0.0, 2.0));
        assert_eq!(beats[2].translate, [0.5, 0.0]);
    }

    #[test]
    fn the_heart_beats_twice_the_second_softer() {
        assert!(beats(LUB) > 0.95 && (beats(DUB) - 0.6).abs() < 0.05);
        assert!(warmth(1.0) < 1e-6);
    }
}
