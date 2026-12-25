//! TextArea's page: in Fields, growing with its text, mono with a row limit, invalid and disabled
//! (`web/src/components/text-area/TextArea.lab.tsx`; its fixed size and grip come with ResizeGrip).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, TextArea};

use crate::Lab;

/// The page's boxes, by index into `Lab::areas`.
pub const TEXTS: [&str; 6] = [
    "",
    "Meeting notes: agree on the timeline, share the draft by Friday, book a room for next week",
    "",
    "{\n  \"theme\": \"dark\",\n  \"fontSize\": 14,\n  \"autosave\": true\n}",
    "Something wrong",
    "Disabled",
];

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let a = |i: usize| {
        TextArea::new(format!("c{c}-area{i}"), &s.areas[c][i]).on_edit(move |s: &mut Lab| &mut s.areas[c][i])
    };
    let names = ["textarea", "iro-text-area"];
    col().gap(12.0).w_full().max_w(420.0).children([
        Field::new("Text area (auto-grow)").build(look, &names, |b, name| {
            a(0).placeholder("Notes about this").label(name).build(b)
        }),
        a(1).label("Notes").build(look),
        a(2).placeholder("A short summary…").label("Summary").build(look),
        a(3).mono(true).max_rows(4).label("Settings JSON").build(look),
        a(4).invalid(true).label("Invalid").build(look),
        a(5).disabled(true).label("Disabled").build(look),
    ])
}
