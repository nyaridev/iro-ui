//! TextArea's page: two Fields (growing, and a fixed size without the grip), then boxes growing with their text,
//! mono with a row limit, without the grip, invalid and disabled (`web/src/components/text-area/TextArea.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, Resize, TextArea};

use super::hint;
use crate::Lab;

/// The page's boxes, by index into `Lab::areas` and `Lab::area_heights`.
pub const TEXTS: [&str; 8] = [
    "",
    "",
    "Meeting notes: agree on the timeline, share the draft by Friday, book a room for next week",
    "",
    "{\n  \"theme\": \"dark\",\n  \"fontSize\": 14,\n  \"autosave\": true\n}",
    "No grip, fixed height",
    "Something wrong",
    "Disabled",
];

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let plain = |i: usize| {
        TextArea::new(format!("c{c}-area{i}"), &s.areas[c][i]).on_edit(move |s: &mut Lab| &mut s.areas[c][i])
    };
    // With the grip: a drag gives it a height of its own, a fit lets it grow with its text again.
    let a = |i: usize| {
        plain(i)
            .height(s.area_heights[i])
            .on_resize(move |s: &mut Lab, r: Resize| {
                s.area_heights[i] = match r {
                    Resize::To { height, .. } => height.or(s.area_heights[i]),
                    Resize::Fit { .. } => None,
                }
            })
    };
    let names = ["textarea", "iro-text-area"];
    col().gap(12.0).w_full().max_w(420.0).children([
        Field::new("Text area (auto-grow)").build(look, &names, |b, name| {
            a(0).placeholder("Notes about this").label(name).build(b)
        }),
        Field::new("Text area (fixed size, no grip)").build(look, &names, |b, name| {
            plain(1)
                .height(Some(80.0))
                .placeholder("A picture's caption")
                .label(name)
                .build(b)
        }),
        a(2).label("Notes").build(look),
        hint(
            look,
            "Type to grow it (up to 12 rows). Drag the grip for a size of your own; double-click it to fit the text again.",
        )
        .wrap()
        .w_full(),
        a(3).placeholder("A short summary…").label("Summary").build(look),
        a(4).mono(true).max_rows(4).label("Settings JSON").build(look),
        plain(5).label("Fixed").build(look),
        a(6).invalid(true).label("Invalid").build(look),
        a(7).disabled(true).label("Disabled").build(look),
    ])
}
