//! DatePicker: a field that shows the picked day and opens a Calendar under it. Picking a day closes it. Mirrors
//! `web/src/components/date-picker/DatePicker.tsx`.

use std::rc::Rc;

use iro_style::{Node, Ps};
use rune::{El, Tx, row, text};
use rune_headless::{DatePickerState, DateValue, Placement};

use super::calendar_grid::medium_day;
use super::{Calendar, Popover, Size, glyph, popup_rows};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// Wires the popover and its calendar to the app's state, once its type is known.
type Wire<'a> = Box<dyn FnOnce(Popover<'a>, Calendar<'a>) -> (Popover<'a>, Calendar<'a>) + 'a>;

/// A field that opens a calendar to pick a day. The app keeps the calendar's state and whether it's open.
pub struct DatePicker<'a> {
    key: String,
    state: &'a DatePickerState,
    open: bool,
    placeholder: String,
    label: Option<String>,
    size: Size,
    invalid: bool,
    disabled: bool,
    width: f32,
    today: Option<DateValue>,
    earliest: Option<DateValue>,
    latest: Option<DateValue>,
    wire: Option<Wire<'a>>,
}

impl<'a> DatePicker<'a> {
    pub fn new(key: impl Into<String>, state: &'a DatePickerState, open: bool) -> DatePicker<'a> {
        DatePicker {
            key: key.into(),
            state,
            open,
            placeholder: "Pick a day".into(),
            label: None,
            size: Size::Md,
            invalid: false,
            disabled: false,
            width: 240.0,
            today: None,
            earliest: None,
            latest: None,
            wire: None,
        }
    }

    /// Where the calendar's state lives, `toggle` opens and closes it, and `pick` hears the day (then it closes).
    pub fn on_change<S: 'static>(
        mut self,
        lens: impl for<'b> Fn(&'b mut S) -> &'b mut DatePickerState + Clone + 'static,
        toggle: impl Fn(&mut S, bool) + Clone + 'static,
        pick: impl Fn(&mut S, DateValue, &mut Tx) + 'static,
    ) -> DatePicker<'a> {
        let pick = Rc::new(pick);
        self.wire = Some(Box::new(move |p: Popover<'a>, c: Calendar<'a>| {
            let close = toggle.clone();
            let c = c.on_change(lens, move |s: &mut S, d, tx: &mut Tx| {
                pick(s, d, tx);
                close(s, false);
            });
            (p.on_toggle(toggle), c)
        }));
        self
    }

    /// Shown while no day is picked (default "Pick a day").
    pub fn placeholder(mut self, p: impl Into<String>) -> DatePicker<'a> {
        self.placeholder = p.into();
        self
    }

    /// The accessible name when it isn't inside a Field; the day shown is part of it.
    pub fn label(mut self, l: impl Into<String>) -> DatePicker<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn size(mut self, s: Size) -> DatePicker<'a> {
        self.size = s;
        self
    }

    /// Marks it wrong; inside a Field with an error, pass it too.
    pub fn invalid(mut self, on: bool) -> DatePicker<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> DatePicker<'a> {
        self.disabled = on;
        self
    }

    /// Its width in points (default 240).
    pub fn width(mut self, w: f32) -> DatePicker<'a> {
        self.width = w;
        self
    }

    /// Today's date, marked with a dot in the calendar.
    pub fn today(mut self, d: DateValue) -> DatePicker<'a> {
        self.today = Some(d);
        self
    }

    /// The first day that can be picked.
    pub fn earliest(mut self, d: DateValue) -> DatePicker<'a> {
        self.earliest = Some(d);
        self
    }

    /// The last day that can be picked.
    pub fn latest(mut self, d: DateValue) -> DatePicker<'a> {
        self.latest = Some(d);
        self
    }

    /// The field in place, and the calendar in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.open && !self.disabled;
        let lead = Node::new(&["span", "iro-select-lead"]);
        let node = Node::new(&["button", "iro-select", "iro-date-picker"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-popup-open", open)
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled)
            .has(lead.clone())
            .style("width", format!("{}px", self.width));
        let l = Looks::of(within.computed(), node);
        let lead = l.part(lead);
        let picked = self.state.selected();
        let shown = picked.map_or_else(|| self.placeholder.clone(), medium_day);
        let value = l.part(if picked.is_some() {
            Node::new(&["span", "iro-select-value"])
        } else {
            Node::new(&["span", "iro-select-value", "iro-select-placeholder"])
        });
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
        let content = decorate(row(), &l)
            .items_center()
            .gap(gap)
            .child(decorate(row(), &lead).child(glyph(&lead, &["svg", "iro-icon"], &icons::CALENDAR, 16.0)))
            .child(
                decorate(row(), &value).grow(1.0).min_w(0.0).child(
                    text(shown.clone())
                        .font(font(&value.rest))
                        .color(ink(&value.rest, "color"))
                        .truncate(),
                ),
            )
            .label(match &self.label {
                Some(name) => format!("{name}: {shown}"),
                None => shown,
            })
            .key(format!("{}-field", self.key));
        let trigger = popup_rows::field_focus(content, &l);
        let trigger = headless::Button::new(trigger).disabled(self.disabled).build();

        let mut calendar = Calendar::new(format!("{}-calendar", self.key), self.state);
        if let Some(d) = self.today {
            calendar = calendar.today(d);
        }
        if let Some(d) = self.earliest {
            calendar = calendar.earliest(d);
        }
        if let Some(d) = self.latest {
            calendar = calendar.latest(d);
        }
        let pop = Popover::new(self.key.clone(), open, trigger).placement(Placement::BottomStart);
        let (pop, calendar) = match self.wire.filter(|_| !self.disabled) {
            Some(wire) => wire(pop, calendar),
            None => (pop, calendar),
        };
        pop.content(move |p| calendar.build(p)).build(within, layer)
    }
}
