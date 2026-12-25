//! ScrubField's page: each size, with units, decimals, a reset value and disabled
//! (`web/src/components/scrub-field/ScrubField.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{ScrubField, Size};

use super::hint;
use super::inputs::SCRUBS;
use crate::Lab;

/// The field at `i` over `min..=max`, bound to the Lab's value `value` and column `c`'s typing.
fn scrub(s: &Lab, c: usize, i: usize, value: usize, min: f64, max: f64) -> ScrubField<'_> {
    let t = c * SCRUBS + i;
    ScrubField::new(
        format!("c{c}-scrub{i}"),
        s.inputs.scrubs[value],
        min,
        max,
        &s.inputs.scrubbing[t],
    )
    .on_change(
        move |s: &mut Lab| &mut s.inputs.scrubbing[t],
        move |s: &mut Lab, v| s.inputs.scrubs[value] = v,
    )
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    col().gap(12.0).w_full().max_w(280.0).children([
        scrub(s, c, 0, 0, 25.0, 400.0)
            .label("Zoom")
            .unit("%")
            .step(5.0)
            .default_value(100.0)
            .build(look),
        scrub(s, c, 1, 1, 0.0, 1.0)
            .label("Opacity")
            .step(0.05)
            .size(Size::Sm)
            .build(look),
        scrub(s, c, 2, 2, 256.0, 2048.0)
            .label("Width")
            .unit("px")
            .step(64.0)
            .size(Size::Lg)
            .build(look),
        ScrubField::new(
            format!("c{c}-scrub3"),
            20.0,
            1.0,
            50.0,
            &s.inputs.scrubbing[c * SCRUBS + 3],
        )
        .label("Locked")
        .disabled(true)
        .build(look),
        scrub(s, c, 4, 3, 1.0, 15.0)
            .label("Scrub bar · Strength")
            .step(0.5)
            .default_value(5.5)
            .build(look),
        scrub(s, c, 5, 3, 1.0, 15.0)
            .label("Small scrub")
            .step(0.5)
            .size(Size::Sm)
            .build(look),
        hint(
            look,
            "Drag sideways (Shift: fine), click to type, double-click Zoom to reset it to 100, or use the arrow keys.",
        ),
    ])
}
