//! The clocks the open/close and feedback pages play on: whether the window is open, closed or on its way, what
//! feedback played last, and how far each has come.

use std::time::Duration;

use iro_ui::rune::{El, Live, Tx};
use iro_ui::window_effect::{self, WindowEffect};
use iro_ui::{Feedback, Look};

use crate::Lab;

/// Each page has its own clocks so switching pages never starts a different animation.
pub struct Playback {
    pub played: Option<Feedback>,
    pub round: u32,
    pub speed: f32,
    pub started: Option<(f64, f64)>,
    pub progress: Live<f32>,
    pub shown: Shown,
    pub shown_round: u32,
    pub shown_started: Option<(f64, f64)>,
    pub shown_progress: Live<f32>,
    /// Where the played element is, as layout last put it, and where the pointer last was over it.
    pub rect: [f32; 4],
    pub at: (Live<f32>, Live<f32>),
}

/// Whether the window is open, closed or on its way.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Shown {
    Open,
    Closed,
    Closing(WindowEffect, Option<[f32; 2]>),
    Opening(WindowEffect),
}

impl Default for Playback {
    fn default() -> Self {
        Self {
            played: None,
            round: 0,
            speed: 1.0,
            started: None,
            progress: Live::new(0.0),
            shown: Shown::Open,
            shown_round: 0,
            shown_started: None,
            shown_progress: Live::new(0.0),
            rect: [0.0, 0.0, 334.0, 220.0],
            at: (Live::new(0.0), Live::new(0.0)),
        }
    }
}

/// Starts `effect` closing or opening the window, unless it's already closed or open that way.
pub fn play_shown(
    e: &mut Playback,
    effect: WindowEffect,
    opening: bool,
    from: Option<[f32; 2]>,
    seconds: f64,
    tx: &mut Tx,
) {
    let busy = match e.shown {
        Shown::Closed | Shown::Closing(..) => !opening,
        Shown::Open | Shown::Opening(_) => opening,
    };
    if busy {
        return;
    }
    if seconds == 0.0 {
        e.shown_started = None;
        e.shown = if opening { Shown::Open } else { Shown::Closed };
        return;
    }
    // An effect that retraces picks up where the opposite motion stopped.
    let offset = match e.shown {
        Shown::Closing(prior, _) | Shown::Opening(prior) if effect.retraces() && prior == effect => {
            1.0 - e.shown_progress.get()
        }
        _ => 0.0,
    };
    e.shown = if opening {
        Shown::Opening(effect)
    } else {
        Shown::Closing(effect, from)
    };
    e.shown_round += 1;
    e.shown_started = Some((tx.clock() - seconds * f64::from(offset), seconds));
    e.shown_progress.set(offset);
    // A press animates layout by default, which would grow the effect's room around the window over its first frames
    // and cut off what plays there.
    tx.instant();
    tx.wake_after(Duration::ZERO);
}

pub fn play_feedback(e: &mut Playback, f: Feedback, seconds: f64, tx: &mut Tx) {
    if seconds == 0.0 {
        e.started = None;
        e.played = None;
        return;
    }
    e.played = Some(f);
    e.round += 1;
    e.started = Some((tx.clock(), seconds));
    e.progress.set(0.0);
    tx.wake_after(Duration::ZERO);
}

/// Advance every page's clocks. Return true when one has ended.
pub fn poll(lab: &mut Lab, clock: f64, tx: &mut Tx) -> bool {
    let mut ended = false;
    let mut step = |started: &mut Option<(f64, f64)>, progress: &Live<f32>| {
        let Some((from, seconds)) = *started else { return false };
        let t = (clock - from) / seconds;
        if t >= 1.0 {
            progress.set(1.0);
            *started = None;
            return true;
        }
        progress.set(t.max(0.0) as f32);
        tx.wake_after(Duration::ZERO);
        false
    };
    for s in lab.shaders.playback.iter_mut().flatten() {
        if step(&mut s.started, &s.progress) {
            s.played = None;
            ended = true;
        }
        if step(&mut s.shown_started, &s.shown_progress) {
            s.shown = match s.shown {
                Shown::Closing(..) => Shown::Closed,
                Shown::Opening(_) => Shown::Open,
                other => other,
            };
            ended = true;
        }
    }
    ended
}

/// The window as it is now: shown, hidden, or playing an effect from or into it.
pub fn show(look: &Look, me: &Playback, felt: El, radius: f32) -> El {
    let [_, _, w, h] = me.rect;
    let playing = |p: window_effect::Played| p.speed(me.speed).size(w, h).radius(radius).progress(&me.shown_progress);
    match me.shown {
        Shown::Open => window_effect::shown(felt),
        Shown::Closed => window_effect::hidden(felt),
        Shown::Closing(effect, from) => {
            let p = playing(effect.close(me.shown_round));
            match from {
                Some([x, y]) => p.from(x, y),
                None => p,
            }
            .build(look, felt)
        }
        Shown::Opening(effect) => playing(effect.open(me.shown_round)).build(look, felt),
    }
}
