//! AudioPlayer: a voice note or a track in the style's look: play and pause, the time, a seek bar and mute. Mirrors
//! `web/src/components/audio-player/AudioPlayer.tsx`. Where the web wraps the browser's audio element, the sound
//! here plays through Rune's `AudioClipPlayer`, kept in an [`AudioState`] the app holds; its time runs on the app's
//! clock, which the app's `poll` passes to [`AudioState::poll`], so a Transcription can follow it.
//! shortcut: clean's knob stays hidden on the line, as at rest: Rune's Slider shows its thumb only by its own hover,
//! not the slider's; and the triangle doesn't sit 1.5 px right nor come into focus on a change. Show them when
//! Slider and IconButton take a group opacity and a glyph margin.

use std::time::Duration;

use iro_style::{Computed, Node};
use rune::{AudioClip, AudioClipPlayer, El, Tx, col, row, text};

use super::{IconButton, IconSize, IconVariant, Slider};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// How often the time shown moves while playing, in seconds: as often as a browser tells it.
const TICK: f64 = 0.25;

/// A time in seconds as m:ss, or h:mm:ss from an hour; anything not a number reads 0:00 (`clock.ts`).
pub fn clock(seconds: f32) -> String {
    let total = if seconds.is_finite() && seconds > 0.0 {
        seconds as u64
    } else {
        0
    };
    let (hours, minutes, secs) = (total / 3600, total % 3600 / 60, total % 60);
    if hours > 0 {
        format!("{hours}:{minutes:02}:{secs:02}")
    } else {
        format!("{minutes}:{secs:02}")
    }
}

/// What plays and where it is: the clip, its time, playing or paused, muted. The output opens on the first play.
#[derive(Default)]
pub struct AudioState {
    clip: Option<AudioClip>,
    out: Option<AudioClipPlayer>,
    duration: f32,
    time: f32,
    /// While playing: the clock and the time it started from. The clock is NaN until the next poll reads it: a press
    /// can come after a long idle, when the last poll's clock is old.
    since: Option<(f64, f32)>,
    muted: bool,
    looping: bool,
    /// How often the time shown moves; 0 moves it every frame.
    every: f64,
    /// The clock at the last poll, and when the time shown last moved.
    now: f64,
    shown: f64,
}

impl AudioState {
    pub fn new(clip: AudioClip) -> AudioState {
        AudioState {
            duration: clip.duration().as_secs_f32(),
            clip: Some(clip),
            every: TICK,
            ..AudioState::default()
        }
    }

    /// Starts again from the top at the end, as a looped video does.
    pub fn looping(mut self) -> AudioState {
        self.looping = true;
        self
    }

    /// Moves the time shown every frame, for a bar too short to read four steps a second.
    pub fn every_frame(mut self) -> AudioState {
        self.every = 0.0;
        self
    }

    pub fn time(&self) -> f32 {
        self.time
    }

    pub fn duration(&self) -> f32 {
        self.duration
    }

    pub fn playing(&self) -> bool {
        self.since.is_some()
    }

    pub fn muted(&self) -> bool {
        self.muted
    }

    pub fn play(&mut self) {
        if self.playing() {
            return;
        }
        // At the end, play starts over, as a browser's does.
        if self.time >= self.duration {
            self.time = 0.0;
        }
        self.since = Some((f64::NAN, self.time));
        if self.out.is_none() {
            // No output to open (no device): it still plays, silently, on the clock.
            self.out = self.clip.clone().and_then(|c| AudioClipPlayer::open(c).ok());
        }
        if let Some(out) = &self.out {
            out.set_muted(self.muted);
            out.set_looping(self.looping);
            out.seek(Duration::from_secs_f32(self.time));
            out.play();
        }
    }

    pub fn pause(&mut self) {
        self.time = self.at(self.now);
        self.since = None;
        if let Some(out) = &self.out {
            out.pause();
        }
    }

    pub fn toggle(&mut self) {
        if self.playing() { self.pause() } else { self.play() }
    }

    /// Jumps to `seconds`, playing on from there if it was.
    pub fn seek(&mut self, seconds: f32) {
        self.time = seconds.clamp(0.0, self.duration);
        if self.playing() {
            self.since = Some((f64::NAN, self.time));
        }
        if let Some(out) = &self.out {
            out.seek(Duration::from_secs_f32(self.time));
        }
    }

    pub fn toggle_mute(&mut self) {
        self.muted = !self.muted;
        if let Some(out) = &self.out {
            out.set_muted(self.muted);
        }
    }

    fn at(&self, clock: f64) -> f32 {
        match self.since {
            Some((from, start)) if !from.is_nan() => {
                let t = start + (clock - from).max(0.0) as f32;
                if self.looping && self.duration > 0.0 {
                    t % self.duration
                } else {
                    t.min(self.duration)
                }
            }
            Some((_, start)) => start,
            None => self.time,
        }
    }

    /// For the app's `poll`: moves the time on while playing and stops at the end; true when the time shown moved.
    pub fn poll(&mut self, clock: f64, tx: &mut Tx) -> bool {
        self.now = clock;
        let Some((from, start)) = self.since else {
            return false;
        };
        if from.is_nan() {
            self.since = Some((clock, start));
        }
        let t = self.at(clock);
        if !self.looping && t >= self.duration {
            self.pause();
            self.time = self.duration;
            return true;
        }
        let due = clock - self.shown >= self.every;
        if due {
            self.time = t;
            self.shown = clock;
        }
        tx.wake_after(Duration::from_secs_f64((self.shown + self.every - clock).max(0.0)));
        due
    }
}

/// Play and pause, the time over a seek bar, and mute, for the sound in an [`AudioState`].
pub struct AudioPlayer<'a> {
    key: String,
    state: &'a AudioState,
    title: Option<String>,
    subtitle: Option<String>,
    wire: Option<Bind>,
}

/// Play, seek and mute: the controls an [`AudioState`] drives, here and on Lightbox's video.
pub(crate) type Controls = (IconButton, Slider, IconButton);
pub(crate) type Bind = Box<dyn FnOnce(Controls) -> Controls>;

/// Wires the controls to the state `state` finds in the app's.
pub(crate) fn bind<S: 'static>(state: impl for<'b> Fn(&'b mut S) -> &'b mut AudioState + Clone + 'static) -> Bind {
    Box::new(move |(play, seek, mute)| {
        let (a, b) = (state.clone(), state.clone());
        (
            play.on_press(move |s: &mut S| a(s).toggle()),
            seek.on_change(move |s: &mut S, v| b(s).seek(v)),
            mute.on_press(move |s: &mut S| state(s).toggle_mute()),
        )
    })
}

impl<'a> AudioPlayer<'a> {
    pub fn new(key: impl Into<String>, state: &'a AudioState) -> AudioPlayer<'a> {
        AudioPlayer {
            key: key.into(),
            state,
            title: None,
            subtitle: None,
            wire: None,
        }
    }

    pub fn title(mut self, t: impl Into<String>) -> AudioPlayer<'a> {
        self.title = Some(t.into());
        self
    }

    /// Under the title: who, or what kind ("Voice note").
    pub fn subtitle(mut self, s: impl Into<String>) -> AudioPlayer<'a> {
        self.subtitle = Some(s.into());
        self
    }

    /// Binds it to its state in the app's.
    pub fn on_change<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut AudioState + Clone + 'static,
    ) -> AudioPlayer<'a> {
        self.wire = Some(bind(state));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let st = self.state;
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-audio-player"]).flag("data-playing", st.playing()),
        );
        let glyph = &["svg", "iro-icon", "iro-glyph"];
        // Clean fills the play button's drawing (`fill: currentColor`): the filled one.
        let line = l
            .rest
            .child(Node::new(&["button", "iro-icon-button"]).attr("data-variant", Some("primary")))
            .child(Node::new(glyph))
            .child(Node::new(&["g", "iro-icon-line"]));
        let filled = line.get("fill").is_some_and(|f| f.eq_ignore_ascii_case("currentcolor"));
        let (icon, label) = match (st.playing(), filled) {
            (true, false) => (&icons::PAUSE, "Pause"),
            (true, true) => (&icons::solid::PAUSE, "Pause"),
            (false, false) => (&icons::PLAY, "Play"),
            (false, true) => (&icons::solid::PLAY, "Play"),
        };
        let mut play = IconButton::new(icon, label)
            .key(format!("{}-play", self.key))
            .variant(IconVariant::Primary)
            .tooltip(false)
            .markup("", Vec::new(), glyph);
        let mut seek = Slider::new(format!("{}-seek", self.key), st.time.min(st.duration))
            .aria_label("Seek")
            .range(0.0, if st.duration > 0.0 { st.duration } else { 1.0 })
            .step(0.1)
            .format(clock)
            .disabled(st.duration <= 0.0);
        let (mute_icon, mute_label) = if st.muted {
            (&icons::VOLUME_OFF, "Unmute")
        } else {
            (&icons::VOLUME, "Mute")
        };
        let mut mute = IconButton::new(mute_icon, mute_label)
            .key(format!("{}-mute", self.key))
            .size(IconSize::Sm)
            .markup("", Vec::new(), glyph);
        if let Some(w) = self.wire {
            (play, seek, mute) = w((play, seek, mute));
        }

        let main = l.part(Node::new(&["div", "iro-audio-player-main"]));
        let mut body = decorate(col(), &main).items_stretch().shrink();
        if let Some(title) = self.title {
            let head = main.part(Node::new(&["div", "iro-audio-player-head"]));
            let t = head.part(Node::new(&["span", "iro-audio-player-title"]));
            let mut h = decorate(row(), &head).min_w(0.0).child(
                decorate(row(), &t)
                    .shrink()
                    .min_w(0.0)
                    .child(words(&t, title).truncate()),
            );
            if let Some(sub) = self.subtitle {
                let s = head.part(Node::new(&["span", "iro-audio-player-subtitle"]));
                h = h.child(decorate(row(), &s).child(words(&s, sub)));
            }
            body = body.child(h);
        }
        let track = main.part(Node::new(&["div", "iro-audio-player-track"]));
        let time = |at: usize, seconds: f32| {
            let t = track.part(Node::new(&["span", "iro-audio-player-time"]).nth(at, 3));
            let mut b = decorate(row(), &t).child(words(&t, clock(seconds)));
            if let Some(w) = ch(&t.rest, "min-width") {
                b = b.min_w(w);
            }
            // `text-align: right` in a box `min-width` makes wider than the words.
            if t.rest.is("text-align", "right") {
                b = b.justify_end();
            }
            b
        };
        body = body.child(
            decorate(row(), &track)
                .child(time(0, st.time))
                .child(seek.build(&track.rest).min_w(0.0))
                .child(time(2, st.duration)),
        );
        decorate(row(), &l)
            .child(play.build(&l.rest))
            .child(body.grow(1.0).min_w(0.0))
            .child(mute.build(&l.rest))
    }
}

fn words(l: &Looks, s: impl Into<String>) -> El {
    text(s.into()).font(font(&l.rest)).color(ink(&l.rest, "color"))
}

/// A length in `ch` (the times' `min-width: 4ch`), which the cascade doesn't read: that many zeros in the box's font.
pub(crate) fn ch(c: &Computed, prop: &str) -> Option<f32> {
    let n: f32 = c.get(prop)?.trim().strip_suffix("ch")?.parse().ok()?;
    // The zero as the font draws it: `tabular-nums` doesn't change a `ch`.
    let mut style = font(c);
    style.features = "";
    Some(n * rune::text::measure("0", &[], style, None).0)
}

#[cfg(test)]
mod tests {
    use super::clock;

    #[test]
    fn reads_seconds_as_a_clock() {
        let read: Vec<String> = [0.0, 7.9, 750.0, 3725.0].map(clock).to_vec();
        assert_eq!(read, ["0:00", "0:07", "12:30", "1:02:05"]);
    }

    #[test]
    fn reads_a_missing_duration_as_0_00() {
        let read: Vec<String> = [f32::NAN, f32::INFINITY, -3.0].map(clock).to_vec();
        assert_eq!(read, ["0:00", "0:00", "0:00"]);
    }
}
