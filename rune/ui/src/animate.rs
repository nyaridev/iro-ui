//! The shared animations (`web/src/animations.css`, ADR-0006): what `data-iro-animate` plays when an element
//! appears, and the light `data-iro-shine` sweeps across on hover.
//!
//! The timings come from the CSS, so the style, its motion mode and `--iro-index` apply as on the web; the poses are
//! the keyframes' own, scaled by `--iro-travel`. Rune plays one keyframe sequence per element, so the CSS's
//! animations on one element (a quick fade under a slower move) are sampled into one.
//!
//! ```ignore
//! let card = Animate::Pop.index(i).build(&look, card);
//! ```

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

use iro_style::Node;
use iro_style::value::{Animation, animations, number, time};
use rune::{Anim, AnimExt, Beat, Curve, Easing, El, LoopSpec, Sequence, Transition, el};

use crate::Within;
use crate::paint::{easing, ink};

/// Samples a second, where two animations are folded into one sequence.
const RATE: f64 = 60.0;
/// The most items `--iro-index` staggers: the ninth on waits no longer.
const MOST_STAGGERED: usize = 8;

/// One of the shared animations, by its `data-iro-animate` name.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Animate {
    /// Arrivals: popovers, cards, toasts.
    Pop,
    /// Something good happened: a bigger bounce.
    Reward,
    /// Large surfaces and views.
    FadeUp,
    /// Leaving: quick, never bouncy. Give it to an element on its way out, then remove the element.
    Vanish,
    /// Something new behind the current view: an accent fill that fades.
    Flash,
    /// Skeleton placeholders: hidden for 300 ms, then a slow pulse.
    Pulse,
}

impl Animate {
    pub const ALL: [Animate; 6] = [
        Animate::Pop,
        Animate::Reward,
        Animate::FadeUp,
        Animate::Vanish,
        Animate::Flash,
        Animate::Pulse,
    ];

    pub fn name(self) -> &'static str {
        match self {
            Animate::Pop => "pop",
            Animate::Reward => "reward",
            Animate::FadeUp => "fade-up",
            Animate::Vanish => "vanish",
            Animate::Flash => "flash",
            Animate::Pulse => "pulse",
        }
    }

    /// The element's place in a list (`--iro-index`): it waits that many of the style's stagger steps.
    pub fn index(self, index: usize) -> Animated {
        Animated {
            kind: self,
            index,
            radius: 0.0,
        }
    }

    /// Plays on `element` as it appears; give it a new key to play it again.
    pub fn build(self, within: &impl Within, element: El) -> El {
        self.index(0).build(within, element)
    }
}

/// An animation set up for one element.
#[derive(Clone, Copy, Debug)]
pub struct Animated {
    kind: Animate,
    index: usize,
    radius: f32,
}

impl Animated {
    /// The element's corner radius, for the fill Flash lays over it.
    pub fn radius(mut self, radius: f32) -> Animated {
        self.radius = radius;
        self
    }

    pub fn build(self, within: &impl Within, element: El) -> El {
        let c = within.computed().child(
            Node::new(&["div"])
                .attr("data-iro-animate", Some(self.kind.name()))
                .style("--iro-index", self.index.to_string()),
        );
        let list = c.get("animation").map(|a| animations(&a)).unwrap_or_default();
        if list.is_empty() {
            // The motion mode is off.
            return element;
        }
        let travel = c.get("--iro-travel").and_then(|t| number(&t)).unwrap_or(1.0);
        let wait = match self.kind {
            Animate::Pulse => 0.0,
            _ => {
                let step = c.get("--iro-stagger").and_then(|s| time(&s)).unwrap_or(0.0);
                self.index.min(MOST_STAGGERED) as f32 * step
            }
        };
        match self.kind {
            Animate::Flash => flash(&c, &list, self.radius, element.transition(Transition::none())),
            Animate::Pulse => pulse(&list, element),
            // The animation is the whole entrance: Rune's own fade for a new element would play over it.
            _ => element
                .transition(Transition::none())
                .looping(LoopSpec::sequence(folded(&list, travel, wait))),
        }
    }
}

/// The light that sweeps across `element` while `hovered` (`data-iro-shine`): once, as the pointer arrives, gone
/// at once as it leaves. `radius` is the element's corner radius.
pub fn shine(within: &impl Within, element: El, hovered: bool, radius: f32) -> El {
    let c = within
        .computed()
        .child(Node::new(&["div"]).flag("data-iro-shine", true));
    let light = ink(&c, "--iro-shine");
    let moves = c.get("--iro-move").and_then(|m| number(&m)).unwrap_or(1.0);
    let sweep = c.get("--iro-ease").and_then(|e| iro_style::value::easing(&e));
    // `background: linear-gradient(105deg, …) 100% 0 / 250% 100%`: a band half the element wide, from just off its
    // left edge to just off its right, as far as `--iro-move` lets it.
    let (from, to) = (-0.5, -0.5 + 1.5 * moves);
    let motion = match (hovered, sweep) {
        (true, Some(e)) => Anim::new(Curve::Tween {
            duration: 0.9,
            easing: easing(&e),
        }),
        _ => Anim::INSTANT,
    };
    let clear = rune::Color::TRANSPARENT;
    let band = el()
        .absolute_frac(if hovered { to } else { from }, 0.0)
        .w_frac(0.5)
        .h_full()
        .linear_gradient(105f32.to_radians(), [(0.0, clear), (0.5, light), (1.0, clear)])
        .frame_motion(motion)
        .inert()
        .a11y_hidden();
    element.clip_rounded(radius).child(band)
}

/// The keyframes of each animation the styles name, at `travel`; `None` for one this module draws its own way.
fn poses(name: &str, travel: f32) -> Option<(Beat, Beat)> {
    let rest = Beat::new(0.0);
    Some(match name {
        "iro-fade-in" => (rest.opacity(0.0), rest),
        "iro-pop" => (rest.translate(0.0, 8.0 * travel).scale(1.0 - 0.08 * travel), rest),
        "iro-reward" => (rest.scale(1.0 - 0.4 * travel), rest),
        "iro-fade-up" => (rest.translate(0.0, 10.0 * travel), rest),
        "iro-vanish" => (
            rest,
            rest.opacity(0.0)
                .translate(0.0, 4.0 * travel)
                .scale(1.0 - 0.04 * travel),
        ),
        _ => return None,
    })
}

/// Where one animation has the element at `t` seconds, holding its first pose before it starts and its last after
/// it ends (`both`).
fn pose_at(a: &Animation, (from, to): (Beat, Beat), t: f32) -> Beat {
    let p = if a.duration <= 0.0 {
        if t >= a.delay { 1.0 } else { 0.0 }
    } else {
        easing(&a.ease).eval(((t - a.delay) / a.duration).clamp(0.0, 1.0))
    };
    let mix = |a: f32, b: f32| a + (b - a) * p;
    Beat::new(0.0)
        .opacity(mix(from.opacity, to.opacity))
        .scale(mix(from.scale, to.scale))
        .translate(
            mix(from.translate[0], to.translate[0]),
            mix(from.translate[1], to.translate[1]),
        )
}

/// The animations on one element as one sequence: each channel from the animation that moves it, sampled where
/// there's more than one, after `wait`.
fn folded(list: &[Animation], travel: f32, wait: f32) -> Sequence {
    let parts: Vec<(&Animation, (Beat, Beat))> = list
        .iter()
        .filter_map(|a| poses(&a.name, travel).map(|p| (a, p)))
        .collect();
    let end = parts.iter().map(|(a, _)| a.delay + a.duration).fold(0.0, f32::max);
    let frames = if parts.len() == 1 && parts[0].0.delay == 0.0 {
        let (a, (from, to)) = parts[0];
        let at = a.duration.max(0.001) as f64;
        vec![from, Beat { at, ..to }.easing(easing(&a.ease))]
    } else {
        let steps = ((end as f64 * RATE).ceil() as usize).max(1);
        (0..=steps)
            .map(|i| {
                let t = (i as f64 / steps as f64 * end as f64) as f32;
                let pose = parts.iter().fold(Beat::new(t as f64), |b, (a, p)| {
                    let q = pose_at(a, *p, t);
                    let moved = |from: f32, to: f32| from != to;
                    let mut b = b;
                    if moved(p.0.opacity, p.1.opacity) {
                        b = b.opacity(q.opacity);
                    }
                    if moved(p.0.scale, p.1.scale) {
                        b = b.scale(q.scale);
                    }
                    if p.0.translate != p.1.translate {
                        b = b.translate(q.translate[0], q.translate[1]);
                    }
                    b
                });
                pose.easing(Easing::LINEAR)
            })
            .collect()
    };
    Sequence::new(kept(frames)).delay(wait as f64)
}

/// `iro-flash`: an accent wash over the element, whole for its first quarter, then fading out.
fn flash(c: &Rc<iro_style::Computed>, list: &[Animation], radius: f32, element: El) -> El {
    let Some(a) = list.iter().find(|a| a.name == "iro-flash") else {
        return element;
    };
    let wash = c.child(Node::new(&["span"]).style(
        "background-color",
        "color-mix(in oklab, var(--iro-accent) 38%, transparent)",
    ));
    let d = a.duration as f64;
    let frames = vec![
        Beat::new(0.0),
        Beat::new(d * 0.25).easing(Easing::LINEAR),
        Beat::new(d).opacity(0.0).easing(easing(&a.ease)),
    ];
    // shortcut: the wash lies over the element's text too, where the web tints only its background; draw it under
    // the text once a part can be laid between an element's fill and its children.
    let layer = el()
        .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
        .radius(radius)
        .fill(ink(&wash, "background-color"))
        .transition(Transition::none())
        .looping(LoopSpec::sequence(Sequence::new(kept(frames)).delay(a.delay as f64)))
        .inert()
        .a11y_hidden();
    element.child(layer)
}

/// `iro-wait` then `iro-pulse`: hidden at first, then from full to half and back, over and over.
fn pulse(list: &[Animation], element: El) -> El {
    let Some(a) = list.iter().find(|a| a.name == "iro-pulse") else {
        return element;
    };
    let d = a.duration as f64;
    let ease = easing(&a.ease);
    let frames = vec![
        Beat::new(0.0),
        Beat::new(d / 2.0).opacity(0.5).easing(ease),
        Beat::new(d).easing(ease),
    ];
    let hidden = list.iter().find(|w| w.name == "iro-wait").map_or(0.0, |w| w.delay);
    element
        .looping(LoopSpec::sequence(
            Sequence::new(kept(frames)).repeating().delay(a.delay as f64),
        ))
        // Shown at once after the wait (`iro-wait` turns visibility on), gone at once when removed.
        .transition(Transition::opacity())
        .transition_motion(
            Anim::new(Curve::Tween {
                duration: 0.001,
                easing: Easing::LINEAR,
            })
            .delay(hidden),
            Anim::INSTANT,
        )
}

/// The beats as Rune keeps them, for the life of the app: one copy per set of timings and travel, and there are
/// only as many of those as a style's motion modes.
pub(crate) fn kept(frames: Vec<Beat>) -> &'static [Beat] {
    thread_local! {
        static KEPT: RefCell<HashMap<String, &'static [Beat]>> = RefCell::default();
    }
    let id = format!("{frames:?}");
    KEPT.with(|m| {
        *m.borrow_mut()
            .entry(id)
            .or_insert_with(|| Box::leak(frames.into_boxed_slice()))
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn entry(name: &str, duration: f32, delay: f32) -> Animation {
        Animation {
            name: name.into(),
            duration,
            ease: iro_style::value::Ease::Cubic(0.0, 0.0, 1.0, 1.0),
            delay,
            infinite: false,
        }
    }

    #[test]
    fn a_quick_fade_under_a_slow_move_folds_into_one_sequence() {
        // `pop`: the fade ends at 0.2 s, the move at 0.4 s.
        let s = folded(&[entry("iro-fade-in", 0.2, 0.0), entry("iro-pop", 0.4, 0.0)], 1.0, 0.0);
        assert!((s.duration() - 0.4).abs() < 1e-6);
        let first = s.rest();
        assert_eq!((first.opacity, first.scale, first.translate), (1.0, 1.0, [0.0, 0.0]));
    }

    #[test]
    fn vanish_ends_hidden_and_moved_by_travel() {
        let s = folded(&[entry("iro-vanish", 0.15, 0.0)], 0.5, 0.0);
        let last = s.rest();
        assert_eq!(last.opacity, 0.0);
        assert!((last.translate[1] - 2.0).abs() < 1e-6);
    }
}
