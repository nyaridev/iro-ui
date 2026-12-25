//! SpeechInput's page: a microphone beside a text area, and its sizes
//! (`web/src/components/speech-input/SpeechInput.lab.tsx`).
//! shortcut: the Lab has no speech recognizer, so a press only turns a microphone's listening on and off, and nothing
//! is written into the notes; hook one up if the Lab ever needs to show words arriving.

use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{IconSize, Resize, SpeechInput, TextArea};

use super::{lab_row, section};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let mic = |i: usize, size: IconSize| {
        SpeechInput::new(s.editing.listening[i])
            .key(format!("c{c}-mic{i}"))
            .size(size)
            .on_toggle(move |s: &mut Lab, on| s.editing.listening[i] = on)
            .build(look)
    };
    let notes = TextArea::new(format!("c{c}-notes"), &s.editing.notes[c])
        .on_edit(move |s: &mut Lab| &mut s.editing.notes[c])
        .label("Notes")
        .placeholder("Press the microphone and speak")
        .height(s.editing.notes_height)
        .on_resize(|s: &mut Lab, r: Resize| {
            s.editing.notes_height = match r {
                Resize::To { height, .. } => height.or(s.editing.notes_height),
                Resize::Fit { .. } => None,
            }
        })
        .build(look);
    let field = row()
        .flex_wrap()
        .gap(12.0)
        .items_start()
        .w_full()
        .child(col().w(0.0).grow(1.0).child(notes))
        .child(mic(0, IconSize::Md));
    col()
        .gap(12.0)
        .items_start()
        .w_full()
        .max_w(480.0)
        .child(section(look, "Dictating into a field"))
        .child(field)
        .child(section(look, "Sizes"))
        .child(lab_row([
            mic(1, IconSize::Sm),
            mic(2, IconSize::Md),
            mic(3, IconSize::Lg),
        ]))
}
