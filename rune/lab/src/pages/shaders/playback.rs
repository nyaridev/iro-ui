//! The clock an effect plays on in a column: whether its window is open, closed or on its way, how far it has come, and
//! when it plays again.

use std::time::Duration;

use iro_ui::rune::{Live, Tx};
use iro_ui::window_effect::WindowEffect;

use super::{Effect, all, value};
use crate::Lab;
use crate::frame::stage;

/// How long an effect rests before it plays again, in seconds.
const REST: f64 = 0.55;

pub struct Playback {
    /// Whether feedback is playing or held at a moment, and whether it has played, for what a button says after.
    pub playing: bool,
    pub done: bool,
    /// Whether the window is open.
    pub shown: Shown,
    pub round: u32,
    pub started: Option<(f64, f64)>,
    pub progress: Live<f32>,
    /// Where the moment slider holds it, 0 to 1.
    pub held: f32,
    /// Where the played element is, as layout last put it, and where the pointer last was over it.
    pub rect: [f32; 4],
    pub at: (Live<f32>, Live<f32>),
    /// How long it takes at speed 1: the feedback or the closing, then the opening.
    seconds: [f64; 2],
    again: Option<f64>,
    /// Whether it's on screen, and the turns it still plays by itself.
    seen: bool,
    turns: u8,
}

/// Whether the window is open, closed or on its way. One closing keeps where it was clicked.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Shown {
    Open,
    Closed,
    Closing(Option<[f32; 2]>),
    Opening,
}

impl Default for Playback {
    fn default() -> Self {
        Self {
            playing: false,
            done: false,
            shown: Shown::Open,
            round: 0,
            started: None,
            progress: Live::new(0.0),
            held: 0.0,
            rect: [0.0, 0.0, 334.0, 220.0],
            at: (Live::new(0.0), Live::new(0.0)),
            seconds: [0.0; 2],
            again: None,
            seen: false,
            turns: 0,
        }
    }
}

impl Playback {
    /// Whether the window's button opens it.
    pub fn opens(&self) -> bool {
        matches!(self.shown, Shown::Closed | Shown::Closing(_))
    }

    /// Back to how it starts: nothing plays and the window is open.
    pub fn rest(&mut self) {
        (self.started, self.again, self.turns) = (None, None, 0);
        (self.playing, self.done, self.held) = (false, false, 0.0);
        self.shown = Shown::Open;
    }

    /// The page goes, and the stage with it.
    pub fn leave(&mut self) {
        self.rest();
        self.seen = false;
    }

    /// The stage came on screen or left it. Coming on, it plays by itself for `turns`; one that loops goes on.
    pub fn see(&mut self, on: bool, turns: u8, seconds: [f64; 2], tx: &mut Tx) {
        self.seen = on;
        if !on {
            return;
        }
        if self.again.is_some() {
            tx.wake_after(Duration::ZERO);
        } else if self.held == 0.0 && self.shown == Shown::Open && seconds[0] > 0.0 {
            self.turns = turns;
            self.next(seconds);
        }
    }

    /// Starts `effect` closing or opening the window, unless it's already closed or open that way. `seconds` are what
    /// closing and opening take at speed 1.
    pub fn play_window(
        &mut self,
        effect: WindowEffect,
        opening: bool,
        from: Option<[f32; 2]>,
        seconds: [f64; 2],
        speed: f32,
        tx: &mut Tx,
    ) {
        // A window held at a moment plays from its start.
        if self.held > 0.0 {
            self.held = 0.0;
            self.shown = if opening { Shown::Closed } else { Shown::Open };
        }
        (self.again, self.turns) = (None, 0);
        self.seconds = seconds;
        let takes = seconds[usize::from(opening)] / f64::from(speed);
        if self.opens() != opening {
            return;
        }
        if takes == 0.0 {
            self.started = None;
            self.shown = if opening { Shown::Open } else { Shown::Closed };
            return;
        }
        // An effect that retraces picks up where the opposite motion stopped.
        let offset = match self.shown {
            Shown::Closing(_) | Shown::Opening if effect.retraces() => 1.0 - self.progress.get(),
            _ => 0.0,
        };
        self.shown = if opening { Shown::Opening } else { Shown::Closing(from) };
        self.round += 1;
        self.started = Some((tx.clock() - takes * f64::from(offset), takes));
        self.progress.set(offset);
        tx.wake_after(Duration::ZERO);
    }

    /// Plays the feedback, which takes `seconds` at speed 1.
    pub fn play(&mut self, seconds: f64, speed: f32, tx: &mut Tx) {
        self.rest();
        self.done = true;
        self.seconds = [seconds; 2];
        if seconds == 0.0 {
            return;
        }
        self.playing = true;
        self.round += 1;
        self.started = Some((tx.clock(), seconds / f64::from(speed)));
        self.progress.set(0.0);
        tx.wake_after(Duration::ZERO);
    }

    /// Plays when the clocks next move, unless it's playing.
    pub fn next(&mut self, seconds: [f64; 2]) {
        if self.started.is_none() {
            (self.seconds, self.again) = (seconds, Some(0.0));
        }
    }

    /// Holds the feedback at a moment, 0 to 1.
    pub fn hold(&mut self, moment: f32) {
        if !self.playing {
            self.round += 1;
        }
        (self.started, self.again, self.turns) = (None, None, 0);
        (self.playing, self.done) = (moment > 0.0, false);
        self.held = moment;
        self.progress.set(moment);
    }

    /// Holds the window at a moment of closing, 0 to 1.
    pub fn hold_window(&mut self, moment: f32) {
        (self.started, self.again, self.turns) = (None, None, 0);
        self.held = moment;
        self.shown = match moment {
            m if m <= 0.0 => Shown::Open,
            m if m >= 1.0 => Shown::Closed,
            _ => Shown::Closing(None),
        };
        self.round = self.round.max(1);
        self.progress.set(moment);
    }

    /// Moves the clock on. Whether it has just come to its end.
    fn step(&mut self, clock: f64, tx: &mut Tx) -> bool {
        let Some((from, seconds)) = self.started else {
            return false;
        };
        let t = (clock - from) / seconds;
        if t < 1.0 {
            self.progress.set(t.max(0.0) as f32);
            tx.wake_after(Duration::ZERO);
            return false;
        }
        self.progress.set(1.0);
        (self.started, self.playing) = (None, false);
        self.shown = if self.opens() { Shown::Closed } else { Shown::Open };
        true
    }
}

/// Advance every clock, and start again what loops or has turns left. Whether one has ended or started.
pub fn poll(lab: &mut Lab, clock: f64, tx: &mut Tx) -> bool {
    if let Some(effect) = lab.shaders.go.take() {
        for c in &lab.columns {
            tx.scroll_into_view_in(stage(lab, c.id), effect.name());
        }
    }
    let state = &mut lab.shaders;
    let mut changed = false;
    for (effect, columns) in all().zip(&mut state.own) {
        for e in columns.iter_mut().map(|own| &mut own.playback) {
            if e.started.is_none() && e.again.is_none() {
                continue;
            }
            let looping = value(&state.moved, effect, "loop", 0.0) == 1.0;
            let over = e.step(clock, tx);
            changed |= over;
            if over && (looping || e.turns > 0) {
                e.again = Some(clock + REST);
            }
            let Some(at) = e.again else { continue };
            if !looping && e.turns == 0 {
                e.again = None;
            } else if clock < at {
                tx.wake_after(Duration::from_secs_f64(at - clock));
            } else if e.seen || !looping {
                changed = true;
                let (seconds, turns) = (e.seconds, e.turns.saturating_sub(1));
                let speed = value(&state.moved, effect, "speed", 1.0);
                match effect {
                    Effect::Window(effect) => e.play_window(effect, e.opens(), None, seconds, speed, tx),
                    _ => e.play(seconds[0], speed, tx),
                }
                e.turns = turns;
            }
        }
    }
    changed
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_window_scrolled_to_closes_opens_and_rests() {
        let (mut lab, mut tx) = (Lab::default(), Tx::default());
        let effect = Effect::Window(WindowEffect::Reveal);
        let start = |lab: &mut Lab, tx: &mut Tx| {
            let clock = &mut lab.shaders.own_mut(effect, 0).playback;
            clock.see(true, 2, [0.2; 2], tx);
        };
        start(&mut lab, &mut tx);
        for (clock, shown) in [
            (0.0, Shown::Closing(None)),
            (0.3, Shown::Closed),
            (0.4, Shown::Closed),
            (1.0, Shown::Opening),
            (1.3, Shown::Open),
            (9.0, Shown::Open),
        ] {
            poll(&mut lab, clock, &mut tx);
            assert_eq!(lab.shaders.own(effect, 0).playback.shown, shown, "at {clock}");
        }
        // One the reader closed stays closed.
        lab.shaders.own_mut(effect, 0).playback.shown = Shown::Closed;
        start(&mut lab, &mut tx);
        poll(&mut lab, 10.0, &mut tx);
        assert_eq!(lab.shaders.own(effect, 0).playback.shown, Shown::Closed);
    }
}
