//! AudioPlayer's page: with a title, and bare (`web/src/components/audio-player/AudioPlayer.lab.tsx`). The sound is a
//! short tune made here (`playback::tone`), so the page needs no files.

use iro_ui::AudioPlayer;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::{lab_stack, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    lab_stack([
        section(look, "With a title"),
        AudioPlayer::new(format!("c{c}-note"), &s.playback.note)
            .title("Morning stand-up")
            .subtitle("Voice note")
            .on_change(|s: &mut Lab| &mut s.playback.note)
            .build(look)
            .w_full(),
        section(look, "Bare"),
        AudioPlayer::new(format!("c{c}-bare"), &s.playback.bare)
            .on_change(|s: &mut Lab| &mut s.playback.bare)
            .build(look)
            .w_full(),
    ])
    .w_full()
    .max_w(480.0)
}
