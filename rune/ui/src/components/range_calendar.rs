//! RangeCalendar: pick a range of days on a month grid. Click the first day, then the last (in either order); while
//! the end is open, the range follows the pointer. `max_days` greys out days that would make it longer, `latest` the
//! days after it. A line under the grid says what to do next or how many days are picked. Escape drops a started
//! range. Mirrors `web/src/components/range-calendar/RangeCalendar.tsx`.

use rune::{El, Tx};
use rune_headless::{DatePickerState, DateRange, DateValue};

use super::calendar_grid::{self, Grid, Wire};
use crate::Within;

/// A month grid for picking a range of days. The app keeps it in a `DatePickerState::new_range`.
pub struct RangeCalendar<'a> {
    key: String,
    state: &'a DatePickerState,
    today: Option<DateValue>,
    latest: Option<DateValue>,
    max_days: Option<u32>,
    wire: Option<Wire<'a>>,
}

impl<'a> RangeCalendar<'a> {
    pub fn new(key: impl Into<String>, state: &'a DatePickerState) -> RangeCalendar<'a> {
        RangeCalendar {
            key: key.into(),
            state,
            today: None,
            latest: None,
            max_days: None,
            wire: None,
        }
    }

    /// Where its state lives in the app's state, and what to do with a whole range.
    pub fn on_change<S: 'static>(
        mut self,
        lens: impl for<'b> Fn(&'b mut S) -> &'b mut DatePickerState + Clone + 'static,
        pick: impl Fn(&mut S, DateRange, &mut Tx) + 'static,
    ) -> RangeCalendar<'a> {
        self.wire = Some(calendar_grid::wire(lens, move |g| g.on_select_range_tx(pick)));
        self
    }

    /// Today's date, marked with a dot, and the last day that can be picked unless `latest` says otherwise.
    pub fn today(mut self, d: DateValue) -> RangeCalendar<'a> {
        self.today = Some(d);
        self
    }

    /// The last day that can be picked.
    pub fn latest(mut self, d: DateValue) -> RangeCalendar<'a> {
        self.latest = Some(d);
        self
    }

    /// The longest range, counting both ends.
    pub fn max_days(mut self, n: u32) -> RangeCalendar<'a> {
        self.max_days = Some(n);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let status = calendar_grid::range_status(self.state.range_anchor(), self.state.selected_range(), self.max_days);
        let grid = Grid {
            key: &self.key,
            state: self.state,
            today: self.today,
            earliest: None,
            latest: self.latest.or(self.today),
            disabled: None,
            max_days: self.max_days,
            status: Some(status),
        };
        calendar_grid::build(within.computed(), grid, self.wire)
    }
}
