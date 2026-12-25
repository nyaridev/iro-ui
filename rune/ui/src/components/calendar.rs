//! Calendar: pick one day on a month grid. Same keys and look as RangeCalendar (its styles and day math are
//! shared): arrows move a day or a week, Page Up / Down a month, Home / End the week, Enter or Space picks. Mirrors
//! `web/src/components/calendar/Calendar.tsx`.

use std::rc::Rc;

use rune::{El, Tx};
use rune_headless::{DatePickerState, DateValue};

use super::calendar_grid::{self, Grid, Wire};
use crate::Within;

/// A month grid for picking one day. The app keeps the picked day and the month shown in a `DatePickerState`.
pub struct Calendar<'a> {
    key: String,
    state: &'a DatePickerState,
    today: Option<DateValue>,
    earliest: Option<DateValue>,
    latest: Option<DateValue>,
    disabled: Option<Rc<dyn Fn(DateValue) -> bool>>,
    wire: Option<Wire<'a>>,
}

impl<'a> Calendar<'a> {
    pub fn new(key: impl Into<String>, state: &'a DatePickerState) -> Calendar<'a> {
        Calendar {
            key: key.into(),
            state,
            today: None,
            earliest: None,
            latest: None,
            disabled: None,
            wire: None,
        }
    }

    /// Where its state lives in the app's state, and what to do with a picked day.
    pub fn on_change<S: 'static>(
        mut self,
        lens: impl for<'b> Fn(&'b mut S) -> &'b mut DatePickerState + Clone + 'static,
        pick: impl Fn(&mut S, DateValue, &mut Tx) + 'static,
    ) -> Calendar<'a> {
        self.wire = Some(calendar_grid::wire(lens, move |g| g.on_select_tx(pick)));
        self
    }

    /// Today's date, marked with a dot. Rune has no clock of its own here; a fixed one keeps snapshots stable.
    pub fn today(mut self, d: DateValue) -> Calendar<'a> {
        self.today = Some(d);
        self
    }

    /// The first day that can be picked.
    pub fn earliest(mut self, d: DateValue) -> Calendar<'a> {
        self.earliest = Some(d);
        self
    }

    /// The last day that can be picked.
    pub fn latest(mut self, d: DateValue) -> Calendar<'a> {
        self.latest = Some(d);
        self
    }

    /// Days that can't be picked inside the limits: weekends, booked days.
    pub fn is_day_disabled(mut self, f: impl Fn(DateValue) -> bool + 'static) -> Calendar<'a> {
        self.disabled = Some(Rc::new(f));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let grid = Grid {
            key: &self.key,
            state: self.state,
            today: self.today,
            earliest: self.earliest,
            latest: self.latest,
            disabled: self.disabled,
            max_days: None,
            status: None,
        };
        calendar_grid::build(within.computed(), grid, self.wire)
    }
}
