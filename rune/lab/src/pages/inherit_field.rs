//! InheritField's page: Steps following its base value and Sampler with a value of its own; the link switches between
//! the two (`web/src/components/inherit-field/InheritField.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, InheritField, NumberField, TextField};

use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let i = &s.inputs;
    let steps = InheritField::new(format!("c{c}-inherit-steps"), Field::new("Steps"), "28", i.own[0])
        .on_toggle(|s: &mut Lab| s.inputs.own[0] = !s.inputs.own[0])
        .build(look, &["span", "iro-number-field"], |b, name| {
            NumberField::new(format!("c{c}-inherit-steps-field"), &i.steps_typing[c])
                .value(i.steps)
                .min(1.0)
                .max(100.0)
                .label(name)
                .on_change(
                    move |s: &mut Lab| &mut s.inputs.steps_typing[c],
                    |s: &mut Lab, v| s.inputs.steps = v,
                )
                .build(b)
        });
    let sampler = InheritField::new(
        format!("c{c}-inherit-sampler"),
        Field::new("Sampler"),
        "DPM++ 2M",
        i.own[1],
    )
    .on_toggle(|s: &mut Lab| s.inputs.own[1] = !s.inputs.own[1])
    .build(look, &["input", "iro-input"], |b, _| {
        TextField::new(format!("c{c}-inherit-sampler-field"), &i.sampler[c])
            .on_edit(move |s: &mut Lab| &mut s.inputs.sampler[c])
            .build(b)
    });
    // `lab-stack`, stretched and at most 360 wide, as on the web.
    col()
        .gap(16.0)
        .items_stretch()
        .w_full()
        .max_w(360.0)
        .child(steps)
        .child(sampler)
}
