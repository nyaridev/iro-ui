//! The NumberField page: BlomboUI's rows (a width in px, a rate), then every size, with limits, invalid and disabled,
//! as on the web Lab. The web's rate shows its e-notation and its discount a percent; both formats aren't in Rust
//! yet, so these show the plain number.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window};
use iro_ui::number_field::Size;
use iro_ui::{Field, NumberField};

use super::kit::{hint, number, row, stack};

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let width = number(
        "number-width",
        1024.,
        (Some(64.), Some(4096.), 8.),
        window,
        cx,
    );
    let rate = number(
        "number-rate",
        0.0001,
        (Some(0.000001), Some(1.), 0.000001),
        window,
        cx,
    );
    let small = number("number-small", 1., (None, None, 1.), window, cx);
    let quantity = number(
        "number-quantity",
        28.,
        (Some(1.), Some(150.), 1.),
        window,
        cx,
    );
    let large = number("number-large", 7.5, (None, None, 0.5), window, cx);
    let discount = number("number-discount", 0.35, (None, None, 0.05), window, cx);
    let invalid = number("number-invalid", 0., (None, None, 1.), window, cx);
    let disabled = number("number-disabled", 8., (None, None, 1.), window, cx);
    let shown = quantity.read(cx).value();
    let shown = if shown.is_empty() {
        "empty".into()
    } else {
        shown
    };

    stack()
        .child(
            Field::new("Number · Width").child(
                NumberField::new(&width)
                    .unit("px")
                    .accessibility_label("Number · Width"),
            ),
        )
        .child(
            Field::new("Number · Rate (exp)")
                .child(NumberField::new(&rate).accessibility_label("Number · Rate (exp)")),
        )
        .child(
            row()
                .child(
                    NumberField::new(&small)
                        .size(Size::Small)
                        .accessibility_label("Small"),
                )
                .child(NumberField::new(&quantity).accessibility_label("Quantity"))
                .child(
                    NumberField::new(&large)
                        .size(Size::Large)
                        .accessibility_label("Large"),
                ),
        )
        .child(
            row()
                .child(NumberField::new(&discount).accessibility_label("Discount"))
                .child(
                    NumberField::new(&invalid)
                        .invalid(true)
                        .accessibility_label("Invalid"),
                )
                .child(
                    NumberField::new(&disabled)
                        .disabled(true)
                        .accessibility_label("Disabled"),
                ),
        )
        .child(hint(
            format!("Quantity: {shown} (1–150). Use the arrow keys or the steppers."),
            cx,
        ))
        .into_any_element()
}
