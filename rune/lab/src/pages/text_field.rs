//! TextField's page: every size, start and end content, invalid and disabled; then fields with a hint, an invalid and
//! a valid path, and a clear button (`web/src/components/text-field/TextField.lab.tsx`; its token-before-the-text
//! example comes with Chip). The Field page's fields are here too, as `FIELD`.

use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{Field, Size, TextField, icons};

use crate::Lab;

/// Every field the Lab has, by index: this page's, then the Field page's from `FIELD`.
pub const TEXTS: [&str; 17] = [
    "",
    "",
    "",
    "",
    "1024",
    "Not a path",
    "Disabled",
    "",
    "D:\\Nope",
    "D:\\Projects",
    "landscape",
    "",
    "Documents/Exports",
    "",
    "Can't change this",
    "My project",
    "Portrait (copy)",
];

/// Where the Field page's fields start in `TEXTS`.
pub const FIELD: usize = 11;

/// The field at `i`, bound to the Lab's state.
pub fn field(s: &Lab, c: usize, i: usize) -> TextField<'_> {
    TextField::new(format!("c{c}-field{i}"), &s.fields[c][i]).on_edit(move |s: &mut Lab| &mut s.fields[c][i])
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let f = |i: usize| field(s, c, i);
    let sizes = col().gap(12.0).w_full().max_w(360.0).children([
        f(0).size(Size::Sm).placeholder("Small").label("Small").build(look),
        f(1).placeholder("Medium").label("Medium").build(look),
        f(2).size(Size::Lg).placeholder("Large").label("Large").build(look),
        f(3).start(&icons::INFO)
            .end_icon(&icons::CLOSE)
            .placeholder("Search files")
            .label("Search")
            .build(look),
        f(4).end("px").label("Width").build(look),
        f(5).invalid(true).label("Invalid").build(look),
        f(6).disabled(true).label("Disabled").build(look),
    ]);
    let names = ["span", "iro-text-field"];
    let cell = |e: El| col().w(240.0).child(e);
    let fields = row().flex_wrap().gap(12.0).w_full().max_w(720.0).children([
        cell(
            Field::new("Text field")
                .hint("Hint text explains the value.")
                .build(look, &names, |b, name| {
                    f(7).start(&icons::SEARCH)
                        .placeholder("Placeholder")
                        .label(name)
                        .build(b)
                }),
        ),
        cell(
            Field::new("Invalid")
                .error("That folder doesn't exist.")
                .build(look, &names, |b, name| {
                    f(8).invalid(true).mono(true).label(name).build(b)
                }),
        ),
        cell(
            Field::new("Valid")
                .hint("A folder that exists.")
                .build(look, &names, |b, name| f(9).valid(true).mono(true).label(name).build(b)),
        ),
        cell(Field::new("With a clear button").build(look, &names, |b, name| {
            f(10)
                .start(&icons::SEARCH)
                .placeholder("Search")
                .on_clear(move |s: &mut Lab| s.fields[c][10].clear())
                .label(name)
                .build(b)
        })),
    ]);
    col().gap(12.0).w_full().children([sizes, fields])
}
