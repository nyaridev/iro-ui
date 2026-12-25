//! Autocomplete's page: city suggestions in a Field, with a search icon and empty text, and small
//! (`web/src/components/autocomplete/Autocomplete.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Autocomplete, Field, Size, icons};

use super::choosers::h3;
use crate::Lab;

/// How many fields the page has: each column keeps its own.
pub const COUNT: usize = 3;

const CITIES: [&str; 10] = [
    "Amsterdam",
    "Barcelona",
    "Berlin",
    "Copenhagen",
    "Lisbon",
    "London",
    "Madrid",
    "Paris",
    "Prague",
    "Vienna",
];
const COMMANDS: [&str; 6] = [
    "Open file",
    "Open folder",
    "Open recent",
    "Save",
    "Save as",
    "Close window",
];

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.choosers;
    let one = |n: usize, suggestions: &'static [&'static str]| {
        let at = c * COUNT + n;
        Autocomplete::new(format!("c{c}-auto{n}"), suggestions, &st.autos[at])
            .width(360.0)
            .on_edit(move |s: &mut Lab| &mut s.choosers.autos[at])
    };
    let names = ["div", "iro-text-field", "iro-autocomplete"];
    let parts = [
        h3(look, "In a Field (type \"b\")"),
        Field::new("City")
            .hint("Pick one, or type another.")
            .build(look, &names, |b, name| {
                one(0, &CITIES).placeholder("Where to?").label(name).build(b, layer)
            }),
        h3(look, "With an icon and empty text"),
        Autocomplete::new(format!("c{c}-auto1"), &COMMANDS, &st.autos[c * COUNT + 1])
            .label("Command")
            .start(&icons::SEARCH)
            .empty_text("No command matches")
            .placeholder("Type a command")
            .width(360.0)
            .on_edit(move |s: &mut Lab| &mut s.choosers.autos[c * COUNT + 1])
            .build(look, layer),
        h3(look, "Small"),
        one(2, &CITIES).label("City").size(Size::Sm).build(look, layer),
    ];
    col().gap(12.0).w_full().max_w(360.0).children(parts)
}
