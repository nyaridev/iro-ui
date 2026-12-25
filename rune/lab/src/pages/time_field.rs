//! TimeField's page: in a Field with limits, and with seconds, small (`web/src/components/time-field/TimeField.lab.tsx`).

use iro_ui::headless::{TimeFieldState, TimeValue};
use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Field, Size, TimeField};

use super::choosers::h3;
use crate::Lab;

/// How many fields the page has: each column keeps its own.
pub const COUNT: usize = 2;

fn time(h: u8, m: u8, s: u8) -> TimeValue {
    TimeValue::new(h, m, s).expect("a real time")
}

/// A column's fields: 09:30, and 14:05:30.
pub fn fields() -> [TimeFieldState; COUNT] {
    [
        TimeFieldState::new(Some(time(9, 30, 0))),
        TimeFieldState::new(Some(time(14, 5, 30))),
    ]
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.choosers;
    let at = move |n: usize| c * COUNT + n;
    // Seconds come before `on_change`, which wires the list to them.
    let one = |n: usize, seconds: bool| {
        TimeField::new(format!("c{c}-time{n}"), &st.times[at(n)], st.times_open[at(n)])
            .width(260.0)
            .seconds(seconds)
            .on_change(
                move |s: &mut Lab| &mut s.choosers.times[at(n)],
                move |s: &mut Lab, open| s.choosers.times_open[at(n)] = open,
                |_: &mut Lab, _, _| {},
            )
    };
    let names = ["span", "iro-text-field", "iro-time-field"];
    let parts = [
        h3(look, "In a Field"),
        Field::new("Starts at")
            .hint("Office hours: 08:00 to 18:00.")
            .build(look, &names, |b, name| {
                one(0, false)
                    .min(time(8, 0, 0))
                    .max(time(18, 0, 0))
                    .label(name)
                    .build(b, layer)
            }),
        h3(look, "With seconds, small"),
        one(1, true).label("Exact time").size(Size::Sm).build(look, layer),
    ];
    col().gap(12.0).w_full().max_w(260.0).children(parts)
}
