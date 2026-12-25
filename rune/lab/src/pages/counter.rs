//! Counter's page: counting to new values, with a custom format (`web/src/components/counter/Counter.lab.tsx`).

use iro_ui::rune::{El, row};
use iro_ui::style::{Look, Node};
use iro_ui::{Button, Counter, Size, Variant};

use super::display::words;
use super::{lab_row, lab_stack};
use crate::Lab;

pub fn page(s: &Lab, look: &Look) -> El {
    let lines = s.display.lines;
    let big = look
        .root()
        .child(Node::new(&["div", "lab-row"]).style("font-size", "var(--iro-text-2xl)"));
    let green = big.child(Node::new(&["span"]).style("color", "var(--iro-green-ink)"));
    lab_stack([
        lab_row([
            row()
                .items_baseline()
                .child(words(&green, "+"))
                .child(Counter::new("lines", lines).build(&green)),
            Counter::new("thousands", lines * 3.5)
                .format(|n| format!("{:.1}k", n / 1000.0))
                .build(&big),
        ])
        .gap(24.0),
        lab_row([
            Button::new("Add 137")
                .key("counter-add")
                .size(Size::Sm)
                .on_press(|s: &mut Lab| s.display.lines += 137.0)
                .build(look),
            Button::new("Remove 500")
                .key("counter-remove")
                .size(Size::Sm)
                .variant(Variant::Ghost)
                .on_press(|s: &mut Lab| s.display.lines = (s.display.lines - 500.0).max(0.0))
                .build(look),
        ]),
    ])
}
