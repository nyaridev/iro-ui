//! Transcription's page: following an AudioPlayer (a line's time seeks it), and on its own with a line marked
//! (`web/src/components/transcription/Transcription.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{AudioPlayer, TranscriptSegment, Transcription};

use super::{lab_stack, section};
use crate::Lab;

fn segments() -> [TranscriptSegment; 5] {
    [
        TranscriptSegment::new(0.0, "Morning. Quick one today: the export fix shipped last night.").speaker("Ana"),
        TranscriptSegment::new(3.0, "Nice. Did the empty rows come out right?").speaker("Ben"),
        TranscriptSegment::new(5.5, "They keep every column now, and there's a test for it.").speaker("Ana"),
        TranscriptSegment::new(8.5, "Then I'll close the ticket. Anything blocking you?").speaker("Ben"),
        TranscriptSegment::new(10.5, "No, all clear.").end(12.0).speaker("Ana"),
    ]
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let lines = segments();
    lab_stack([
        section(look, "With a player"),
        AudioPlayer::new(format!("c{c}-standup"), &s.playback.standup)
            .title("Morning stand-up")
            .on_change(|s: &mut Lab| &mut s.playback.standup)
            .build(look)
            .w_full(),
        Transcription::new(format!("c{c}-transcript"), &lines)
            .time(s.playback.standup.time())
            .on_seek(|s: &mut Lab, at| {
                s.playback.standup.seek(at);
                s.playback.standup.play();
            })
            .build(look)
            .w_full(),
        section(look, "On its own"),
        Transcription::new(format!("c{c}-transcript-still"), &lines[..3])
            .time(4.0)
            .build(look)
            .w_full(),
    ])
    .w_full()
    .max_w(560.0)
}
