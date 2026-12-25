//! Calendar's page: picking a day, and weekdays within the next month (`web/src/components/calendar/Calendar.lab.tsx`).
//! A fixed today keeps the snapshots stable. RangeCalendar's page is here too, as `range_page`.

use iro_ui::headless::{DatePickerState, DateRange, DateValue, Weekday};
use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{Calendar, RangeCalendar};

use super::choosers::h3;
use crate::Lab;

/// How many calendars each page has: each column keeps its own.
pub const COUNT: usize = 2;

/// Calendar's today (RangeCalendar's is a day earlier, as on the web).
pub fn today() -> DateValue {
    day(2026, 11, 9)
}

pub fn day(y: i32, m: u8, d: u8) -> DateValue {
    DateValue::new(y, m, d).expect("a real day")
}

/// The two calendars of a column: a day picked, and nothing picked yet.
pub fn calendars() -> [DatePickerState; COUNT] {
    [
        DatePickerState::new(Some(day(2026, 11, 12))),
        DatePickerState::with_focus(None, today()),
    ]
}

/// The two range calendars of a column: a week picked, and nothing yet.
pub fn ranges() -> [DatePickerState; COUNT] {
    [
        DatePickerState::new_range(Some(DateRange::new(day(2026, 11, 2), day(2026, 11, 6)))),
        DatePickerState::with_range_focus(None, day(2026, 11, 8)),
    ]
}

fn weekend(d: DateValue) -> bool {
    matches!(d.weekday(), Weekday::Saturday | Weekday::Sunday)
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let st = &s.choosers;
    let at = move |n: usize| c * COUNT + n;
    let picked = st.calendars[at(0)]
        .selected()
        .map_or("none".to_string(), |d| d.to_string());
    let first = Calendar::new(format!("c{c}-calendar0"), &st.calendars[at(0)])
        .today(today())
        .on_change(
            move |s: &mut Lab| &mut s.choosers.calendars[at(0)],
            |_: &mut Lab, _, _| {},
        )
        .build(look);
    let second = Calendar::new(format!("c{c}-calendar1"), &st.calendars[at(1)])
        .today(today())
        .earliest(today())
        .latest(day(2026, 12, 9))
        .is_day_disabled(weekend)
        .on_change(
            move |s: &mut Lab| &mut s.choosers.calendars[at(1)],
            |_: &mut Lab, _, _| {},
        )
        .build(look);
    row().gap(32.0).items_start().children([
        col()
            .gap(12.0)
            .child(h3(look, &format!("Pick a day: {picked}")))
            .child(first),
        col()
            .gap(12.0)
            .child(h3(look, "Weekdays in the next month"))
            .child(second),
    ])
}

pub fn range_page(s: &Lab, c: usize, look: &Look) -> El {
    let st = &s.choosers;
    let at = move |n: usize| c * COUNT + n;
    let today = day(2026, 11, 8);
    let first = RangeCalendar::new(format!("c{c}-range0"), &st.ranges[at(0)])
        .today(today)
        .on_change(move |s: &mut Lab| &mut s.choosers.ranges[at(0)], |_: &mut Lab, _, _| {})
        .build(look);
    let second = RangeCalendar::new(format!("c{c}-range1"), &st.ranges[at(1)])
        .today(today)
        .max_days(7)
        .on_change(move |s: &mut Lab| &mut s.choosers.ranges[at(1)], |_: &mut Lab, _, _| {})
        .build(look);
    row().gap(32.0).items_start().children([first, second])
}
