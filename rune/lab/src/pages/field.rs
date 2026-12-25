//! Field's page: a label above with a hint or an error, beside, and disabled (`web/src/components/field/Field.lab.tsx`;
//! its TextArea, NumberField, label width and action examples come with those parts).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, FieldLayout};

use super::text_field::{FIELD, field};
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let names = ["span", "iro-text-field"];
    let f = |i: usize| field(s, c, FIELD + i);
    let empty = s.fields[c][FIELD].text.trim().is_empty();
    let mut name = Field::new("Project name").hint("Shown on the project card.");
    if empty {
        name = name.error("A name is needed.");
    }
    col().gap(12.0).items_start().w_full().max_w(560.0).children([
        name.build(look, &names, |b, name| {
            f(0).placeholder("My project").invalid(empty).label(name).build(b)
        }),
        Field::new("Export folder")
            .layout(FieldLayout::Left)
            .build(look, &names, |b, name| f(1).label(name).build(b)),
        Field::new("Settings row")
            .layout(FieldLayout::Left)
            .build(look, &names, |b, name| {
                f(2).placeholder("Left-aligned label layout").label(name).build(b)
            }),
        Field::new("Locked")
            .layout(FieldLayout::Left)
            .disabled(true)
            .hint("Disabled fields dim their label.")
            .build(look, &names, |b, name| f(3).disabled(true).label(name).build(b)),
    ])
}
