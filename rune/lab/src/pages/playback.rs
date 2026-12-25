//! The state of the playback pages: AudioPlayer, Transcription, Lightbox. What's done in one column shows in all of
//! them; a lightbox, which covers the window, opens from one column at a time.

use iro_ui::AudioState;
use iro_ui::rune::{AudioClip, Tx};

pub struct State {
    /// AudioPlayer's two players, each its own sound.
    pub note: AudioState,
    pub bare: AudioState,
    /// Transcription's player, which the transcript follows.
    pub standup: AudioState,
}

impl Default for State {
    fn default() -> State {
        State {
            note: AudioState::new(tone(12)),
            bare: AudioState::new(tone(12)),
            standup: AudioState::new(tone(12)),
        }
    }
}

/// A short tune made here, so the pages need no files: four soft notes repeating, a second each, as the web Lab's
/// `toneUrl` writes it (8 kHz, 8-bit steps).
pub fn tone(seconds: usize) -> AudioClip {
    const RATE: usize = 8000;
    const NOTES: [f32; 4] = [262.0, 330.0, 392.0, 523.0];
    let samples = (0..RATE * seconds)
        .map(|at| {
            let time = at as f32 / RATE as f32;
            let fade = ((1.0 - time % 1.0) * 4.0).min(1.0);
            let wave = (std::f32::consts::TAU * NOTES[time as usize % NOTES.len()] * time).sin();
            (20.0 * fade * wave).round() / 128.0
        })
        .collect();
    AudioClip::from_pcm_f32(RATE as u32, 1, samples).expect("a mono clip at 8 kHz")
}

/// Steps what these pages animate or time; true while it should be called again.
pub fn poll(s: &mut State, clock: f64, tx: &mut Tx) -> bool {
    let mut changed = false;
    for a in [&mut s.note, &mut s.bare, &mut s.standup] {
        changed |= a.poll(clock, tx);
    }
    changed
}
