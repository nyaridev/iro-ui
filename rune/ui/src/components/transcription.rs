//! Transcription: what was said, line by line, each with its time and who spoke. Mirrors
//! `web/src/components/transcription/Transcription.tsx`. Given the playing time (an [`AudioState`]'s) it marks the
//! line being heard; with `on_seek`, a line's time jumps the audio there.
//! shortcut: the gap after the speaker is an en space, near the web's `0.75ch` margin, as Rune's rich text has no
//! inline margins; and the hovered time isn't underlined (Rune text has none here). Draw both when it has them.
//!
//! [`AudioState`]: super::AudioState

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{Current, El, Span, col, rich, row, text};

use super::audio_player::{ch, clock};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless};

/// One line of a transcript.
#[derive(Clone, Debug, PartialEq)]
pub struct TranscriptSegment {
    /// When it starts, in seconds; segments come in order.
    pub start: f32,
    /// When it ends; without it, a segment lasts until the next.
    pub end: Option<f32>,
    pub text: String,
    pub speaker: Option<String>,
}

impl TranscriptSegment {
    pub fn new(start: f32, text: impl Into<String>) -> TranscriptSegment {
        TranscriptSegment {
            start,
            end: None,
            text: text.into(),
            speaker: None,
        }
    }

    pub fn end(mut self, seconds: f32) -> TranscriptSegment {
        self.end = Some(seconds);
        self
    }

    pub fn speaker(mut self, name: impl Into<String>) -> TranscriptSegment {
        self.speaker = Some(name.into());
        self
    }
}

/// The segment being heard: the last one started, unless it has ended.
fn active(segments: &[TranscriptSegment], time: Option<f32>) -> Option<usize> {
    let time = time?;
    let at = segments.iter().rposition(|s| s.start <= time)?;
    segments[at].end.is_none_or(|end| time < end).then_some(at)
}

/// A timed transcript that follows the audio.
pub struct Transcription<'a> {
    key: String,
    segments: &'a [TranscriptSegment],
    time: Option<f32>,
    label: String,
    seek: Option<Rc<dyn Fn(headless::Button, f32) -> headless::Button>>,
}

impl<'a> Transcription<'a> {
    pub fn new(key: impl Into<String>, segments: &'a [TranscriptSegment]) -> Transcription<'a> {
        Transcription {
            key: key.into(),
            segments,
            time: None,
            label: "Transcript".into(),
            seek: None,
        }
    }

    /// The playing time in seconds; marks the segment being heard.
    pub fn time(mut self, seconds: f32) -> Transcription<'a> {
        self.time = Some(seconds);
        self
    }

    /// Names the list for screen readers (default "Transcript").
    pub fn label(mut self, l: impl Into<String>) -> Transcription<'a> {
        self.label = l.into();
        self
    }

    /// Jumps the audio to a segment; each time becomes a button.
    pub fn on_seek<S: 'static>(mut self, f: impl Fn(&mut S, f32) + Clone + 'static) -> Transcription<'a> {
        self.seek = Some(Rc::new(move |b, at| {
            let f = f.clone();
            b.on_press(move |s: &mut S| f(s, at))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let on = active(self.segments, self.time);
        let segment = |i: usize| {
            Node::new(&["li", "iro-transcription-segment"])
                .flag("data-active", on == Some(i))
                .nth(i, self.segments.len())
        };
        let mut root = Node::new(&["ol", "iro-transcription"]);
        if let Some(i) = on {
            root = root.has(segment(i));
        }
        let l = Looks::of(within.computed(), root);
        let rows = self.segments.iter().enumerate().map(|(i, s)| {
            let li = l.part(segment(i));
            let tag = if self.seek.is_some() { "button" } else { "span" };
            let t = Looks::of(&li.rest, Node::new(&[tag, "iro-transcription-time"]));
            let time = time(&t, &s.start);
            let time = match &self.seek {
                Some(seek) => seek(headless::Button::new(time.key(format!("{}-{i}", self.key))), s.start).build(),
                None => time,
            };
            let p = li.part(Node::new(&["p", "iro-transcription-text"]));
            let mut e = decorate(row(), &li).role("listitem").child(time).child(
                decorate(row(), &p)
                    .grow(1.0)
                    .shrink()
                    .min_w(0.0)
                    .child(words(&p.rest, s)),
            );
            if on == Some(i) {
                e = e.current(Current::True);
            }
            e
        });
        decorate(col(), &l)
            .items_stretch()
            .role("list")
            .label(self.label)
            .children(rows)
    }
}

/// A segment's time, right-aligned in its column, in the button's colors under the pointer.
fn time(t: &Looks, start: &f32) -> El {
    let c = &t.rest;
    let rest = ink(c, "color");
    let mut words = text(clock(*start)).font(font(c)).color(rest);
    let hover = ink(&t.hover, "color");
    if hover != rest {
        words = words.group_color(hover);
    }
    let mut e = decorate(row(), t).justify_end().child(words);
    if let Some(w) = ch(c, "min-width") {
        // `content-box` (clean's button) puts the padding outside the width.
        let pad = if c.is("box-sizing", "border-box") {
            0.0
        } else {
            c.length("padding-left", 0.0).unwrap_or(0.0) + c.length("padding-right", 0.0).unwrap_or(0.0)
        };
        e = e.min_w(w + pad);
    }
    e
}

/// The speaker in bold, then what they said, wrapping as one paragraph.
fn words(p: &Rc<Computed>, s: &TranscriptSegment) -> El {
    let Some(who) = &s.speaker else {
        return text(s.text.clone()).font(font(p)).color(ink(p, "color")).wrap();
    };
    let sp = p.child(Node::new(&["span", "iro-transcription-speaker"]));
    let line = format!("{who}\u{2002}{}", s.text);
    let bold = Span::new(0, who.len())
        .weight(font(&sp).weight)
        .color(ink(&sp, "color"));
    rich(line, vec![bold]).font(font(p)).color(ink(p, "color"))
}

#[cfg(test)]
mod tests {
    use super::{TranscriptSegment, active};

    #[test]
    fn marks_the_last_started_until_it_ends() {
        let lines = [
            TranscriptSegment::new(0.0, "a"),
            TranscriptSegment::new(3.0, "b"),
            TranscriptSegment::new(5.0, "c").end(6.0),
        ];
        let at = |t| active(&lines, Some(t));
        assert_eq!(
            [at(0.0), at(2.9), at(3.0), at(5.5), at(6.0)],
            [Some(0), Some(0), Some(1), Some(2), None]
        );
        assert_eq!(active(&lines, None), None);
        assert_eq!(active(&lines[1..], Some(1.0)), None);
    }
}
