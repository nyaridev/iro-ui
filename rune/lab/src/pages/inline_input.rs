//! InlineInput's page: lines of a list in a box (a comment muted, one disabled), an editable title and a bar; then a
//! title and plain lines on the page (`web/src/components/inline-input/InlineInput.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{InlineInput, Size, paint};

use super::inputs::{INLINE_NAME, INLINE_TITLE};
use super::lab_stack;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let edits = &s.inputs.inline[c];
    let line = |i: usize, label: &str| {
        let muted = edits[i].text.trim().starts_with('#');
        InlineInput::new(format!("c{c}-inline{i}"), &edits[i])
            .mono(i != 9)
            .muted(muted)
            .label(label)
            .on_edit(move |s: &mut Lab| &mut s.inputs.inline[c][i])
    };
    let token = |name: &str| look.root().length(name, 0.0).unwrap_or(0.0);
    let boxed = col()
        .gap(2.0)
        .w_full()
        // The web's `max-width: 390px` is of the box's content, inside its padding and border.
        .max_w(390.0 + 2.0 * 6.0 + 2.0)
        .padding(6.0)
        .fill(paint::ink(look.root(), "--iro-surface-2"))
        .border(1.0, paint::ink(look.root(), "--iro-line"))
        .radius(token("--iro-radius-md"))
        .children(
            (0..3)
                .map(|i| line(i, &format!("Demo line {}", i + 1)).full(true).build(look))
                .chain([line(3, "Disabled line").full(true).disabled(true).build(look)]),
        );
    let name = |key: &str, label: &str| {
        InlineInput::new(format!("c{c}-{key}"), &edits[INLINE_NAME])
            .label(label)
            .on_edit(move |s: &mut Lab| &mut s.inputs.inline[c][INLINE_NAME])
    };
    let lines = col().gap(2.0).items_start().max_w(320.0).children([
        line(6, "Line 1").build(look),
        line(7, "Line 2").build(look),
        line(8, "Line 3").build(look),
        line(9, "Disabled").disabled(true).build(look),
    ]);
    lab_stack([
        boxed,
        name("inline-title", "Demo title").size(Size::Lg).build(look),
        col()
            .w_full()
            .max_w(390.0)
            .child(name("inline-bar", "Unit name").bar(true).build(look)),
        InlineInput::new(format!("c{c}-inline-project"), &edits[INLINE_TITLE])
            .size(Size::Lg)
            .label("Title")
            .on_edit(move |s: &mut Lab| &mut s.inputs.inline[c][INLINE_TITLE])
            .build(look),
        lines,
    ])
    .w_full()
}
