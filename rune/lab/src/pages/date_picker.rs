//! DatePicker's page: empty in a Field with limits, with a day and small, and turned off
//! (`web/src/components/date-picker/DatePicker.lab.tsx`).

use iro_ui::headless::DatePickerState;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{DatePicker, Field, Size};

use super::calendar::{day, today};
use super::choosers::h3;
use crate::Lab;

/// How many pickers the page has: each column keeps its own.
pub const COUNT: usize = 3;

/// A column's pickers: nothing picked yet, a day, and a turned-off day.
pub fn pickers() -> [DatePickerState; COUNT] {
    [
        DatePickerState::with_focus(None, today()),
        DatePickerState::new(Some(day(2026, 11, 16))),
        DatePickerState::new(Some(day(2026, 12, 1))),
    ]
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let st = &s.choosers;
    let at = move |n: usize| c * COUNT + n;
    let one = |n: usize| {
        DatePicker::new(format!("c{c}-date{n}"), &st.dates[at(n)], st.dates_open[at(n)])
            .today(today())
            .width(320.0)
            .on_change(
                move |s: &mut Lab| &mut s.choosers.dates[at(n)],
                move |s: &mut Lab, open| s.choosers.dates_open[at(n)] = open,
                |_: &mut Lab, _, _| {},
            )
    };
    let names = ["button", "iro-select", "iro-date-picker"];
    let parts = [
        h3(look, "In a Field"),
        Field::new("Due date")
            .hint("From today on.")
            .build(look, &names, |b, name| {
                one(0).earliest(today()).label(name).build(b, layer)
            }),
        h3(look, "With a day, small"),
        one(1).label("Start").size(Size::Sm).build(look, layer),
        h3(look, "Turned off"),
        one(2).label("End").disabled(true).build(look, layer),
    ];
    col().gap(12.0).w_full().max_w(320.0).children(parts)
}
