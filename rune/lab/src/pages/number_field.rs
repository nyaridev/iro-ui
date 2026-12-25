//! NumberField's page: a width in px and a rate with its e-notation in Fields, then every size, limits, a percent,
//! invalid and disabled (`web/src/components/number-field/NumberField.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, NumberField, Size};

use super::inputs::NUMBERS;
use super::{hint, lab_row, lab_stack};
use crate::Lab;

/// The field at `i`, bound to the Lab's number `i` and column `c`'s typing.
fn number(s: &Lab, c: usize, i: usize) -> NumberField<'_> {
    let t = c * NUMBERS.len() + i;
    NumberField::new(format!("c{c}-number{i}"), &s.inputs.typing[t])
        .value(s.inputs.numbers[i])
        .on_change(
            move |s: &mut Lab| &mut s.inputs.typing[t],
            move |s: &mut Lab, v| s.inputs.numbers[i] = v,
        )
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let n = |i: usize| number(s, c, i);
    let names = ["span", "iro-number-field"];
    let fields = col().gap(12.0).children([
        Field::new("Number · Width").build(look, &names, |b, name| {
            n(0).range(64.0, 4096.0).step(8.0).unit("px").label(name).build(b)
        }),
        Field::new("Number · Rate (exp)").build(look, &names, |b, name| {
            n(1).range(0.000001, 1.0).step(0.000001).exp().label(name).build(b)
        }),
    ]);
    let quantity = s.inputs.numbers[3].map_or("empty".to_string(), |v| v.to_string());
    lab_stack([
        fields,
        lab_row([
            n(2).size(Size::Sm).label("Small").build(look),
            n(3).range(1.0, 150.0).label("Quantity").build(look),
            n(4).size(Size::Lg).step(0.5).label("Large").build(look),
        ]),
        lab_row([
            n(5).step(0.05).percent().label("Discount").build(look),
            n(6).invalid(true).label("Invalid").build(look),
            n(7).disabled(true).label("Disabled").build(look),
        ]),
        hint(
            look,
            &format!("Quantity: {quantity} (1–150). Use the arrow keys, or the steppers."),
        ),
    ])
}
