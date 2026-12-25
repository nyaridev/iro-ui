//! The month grid Calendar, RangeCalendar and DatePicker share (the web's `range-calendar.css` and `calendar.ts`):
//! a title between arrows, seven columns of days, Monday first, and the keys of rune-headless's `DatePicker`.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Tx, col, row, text};
use rune_headless::{
    CalendarDayState, CalendarMonth, CalendarWeekdayState, DatePicker, DatePickerEvent, DatePickerState, DateRange,
    DateValue, RangeRole, Weekday,
};

use super::{IconButton, IconSize};
use crate::icons;
use crate::paint::{Looks, decorate, font, ink};

/// Wires the grid and the two month arrows to the app's state, once its type is known.
pub(crate) type Wire<'a> =
    Box<dyn FnOnce(DatePicker, IconButton, IconButton, Bounds) -> (DatePicker, IconButton, IconButton) + 'a>;

/// The first and last days that can be picked.
pub(crate) type Bounds = (Option<DateValue>, Option<DateValue>);

/// What a grid shows, besides its state.
pub(crate) struct Grid<'a> {
    pub key: &'a str,
    pub state: &'a DatePickerState,
    pub today: Option<DateValue>,
    pub earliest: Option<DateValue>,
    pub latest: Option<DateValue>,
    pub disabled: Option<Rc<dyn Fn(DateValue) -> bool>>,
    pub max_days: Option<u32>,
    /// RangeCalendar's line under the grid.
    pub status: Option<String>,
}

/// The arrows' and the grid's wiring for state at `lens`: the arrows move a month, `pick` hears a day.
pub(crate) fn wire<'a, S: 'static>(
    lens: impl for<'b> Fn(&'b mut S) -> &'b mut DatePickerState + Clone + 'static,
    pick: impl FnOnce(DatePicker) -> DatePicker + 'a,
) -> Wire<'a> {
    Box::new(
        move |grid: DatePicker, prev: IconButton, next: IconButton, (min, max): Bounds| {
            let step = |delta: i32| {
                let lens = lens.clone();
                move |s: &mut S, _: &mut Tx| {
                    lens(s).step(
                        DatePickerEvent::MoveMonths {
                            delta,
                            focus_cell: false,
                        },
                        Weekday::Monday,
                        min,
                        max,
                    );
                }
            };
            let grid = pick(grid.on_edit(lens.clone()));
            (grid, prev.on_press(step(-1)), next.on_press(step(1)))
        },
    )
}

/// "Nov 2", a day in RangeCalendar's line.
pub(crate) fn short_day(d: DateValue) -> String {
    format!("{} {}", DateValue::month_short_name(d.month()), d.day())
}

/// "Nov 9, 2026", the day DatePicker's field shows.
pub(crate) fn medium_day(d: DateValue) -> String {
    format!("{}, {}", short_day(d), d.year())
}

/// RangeCalendar's line: what to do next, or how many days are picked.
pub(crate) fn range_status(anchor: Option<DateValue>, range: Option<DateRange>, max_days: Option<u32>) -> String {
    if let Some(a) = anchor {
        let most = max_days.map_or(String::new(), |m| format!(" ({m} days at most)"));
        return format!("From {}: now pick the last day{most}.", short_day(a));
    }
    match range {
        Some(r) => {
            let span = r.start.days_until(r.end) + 1;
            let days = if span == 1 { "day" } else { "days" };
            format!("{} – {} · {span} {days}", short_day(r.start), short_day(r.end))
        }
        None => "Pick the first day, then the last.".into(),
    }
}

/// The calendar: its own head (the web's order, which rune-headless's head doesn't take), then the grid.
pub(crate) fn build(within: &Rc<Computed>, g: Grid<'_>, wire: Option<Wire<'_>>) -> El {
    let l = Looks::of(within, Node::new(&["div", "iro-calendar"]));
    let px = |c: &Computed, p: &str| c.length(p, 0.0).unwrap_or(0.0);
    let width = px(&l.rest, "width");
    let view = g.state.view_month();

    // The head: the title and the two arrows, in the order the style gives them.
    let head = l.part(Node::new(&["div", "iro-calendar-head"]));
    let title = head.part(Node::new(&["span", "iro-calendar-title"]));
    let words = text(view.title())
        .font(font(&title.rest))
        .color(ink(&title.rest, "color"));
    let centered = title.rest.is("text-align", "center");
    let title_el = decorate(row(), &title).grow(1.0).min_w(0.0).child(words);
    let title_el = if centered { title_el.justify_center() } else { title_el };
    let month = |d: Option<DateValue>| d.map(CalendarMonth::from_date);
    let prev = IconButton::new(&icons::CHEVRON_LEFT, "Previous month")
        .size(IconSize::Sm)
        .tooltip(false)
        .key(format!("{}-previous", g.key))
        .disabled(month(g.earliest) == Some(view));
    let next = IconButton::new(&icons::CHEVRON_RIGHT, "Next month")
        .size(IconSize::Sm)
        .tooltip(false)
        .key(format!("{}-next", g.key))
        .disabled(month(g.latest) == Some(view));

    let rest = Rc::clone(&l.rest);
    let mut grid = DatePicker::new(g.state)
        .key(g.key)
        .first_day_of_week(Weekday::Monday)
        .year_navigation(false)
        // shortcut: headless still builds its own head (title, ‹ ›), kept out of sight because it can't take the
        // style's order; drop it once rune-headless lets the head be left out or reordered.
        .header_container(row().hidden(true))
        .grid_container(col().gap(px(&grid_of(&rest), "row-gap")))
        .weekdays_row(row())
        .render_week_row(|_| row())
        .render_weekday({
            let rest = Rc::clone(&rest);
            move |w| weekday(&rest, w)
        })
        .render_day({
            let rest = Rc::clone(&rest);
            let range = g.state.is_range_mode();
            move |d| day(&rest, d, range, width / 7.0)
        });
    if let Some(t) = g.today {
        grid = grid.today(t);
    }
    if let Some(e) = g.earliest {
        grid = grid.min(e);
    }
    if let Some(e) = g.latest {
        grid = grid.max(e);
    }
    if let Some(f) = g.disabled {
        grid = grid.is_disabled(move |d| f(d));
    }
    if let Some(m) = g.max_days {
        grid = grid.max_span(m);
    }
    let (grid, prev, next) = match wire {
        Some(w) => w(grid, prev, next, (g.earliest, g.latest)),
        None => (grid, prev, next),
    };
    let (prev, next) = (prev.build(&head.rest), next.build(&head.rest));
    let mut head_el = decorate(row(), &head).items_center().gap(px(&head.rest, "column-gap"));
    head_el = if title.rest.number("order").unwrap_or(0.0) < 0.0 {
        head_el.child(title_el).child(prev).child(next)
    } else {
        head_el.child(prev).child(title_el).child(next)
    };

    let mut root = decorate(col(), &l)
        .w(width)
        .gap(px(&l.rest, "row-gap"))
        .child(head_el)
        .child(grid.build());
    if let Some(s) = g.status {
        let st = l.part(Node::new(&["p", "iro-calendar-status"]));
        root = root.child(decorate(row(), &st).child(text(s).font(font(&st.rest)).color(ink(&st.rest, "color"))));
    }
    root
}

fn grid_of(calendar: &Rc<Computed>) -> Rc<Computed> {
    calendar.child(Node::new(&["div", "iro-calendar-grid"]))
}

/// A column's short name ("Mon"), the grid's first seven children.
fn weekday(calendar: &Rc<Computed>, w: CalendarWeekdayState) -> El {
    let grid = grid_of(calendar);
    let c = grid.child(Node::new(&["span", "iro-calendar-weekday"]).nth(w.col_index, 49));
    // en-US's three letters ("Mon"), as the web Lab reads them; Rune's short names are two.
    let words = text(&w.weekday.full_name()[..3]).font(font(&c)).color(ink(&c, "color"));
    let pad = |p: &str| c.length(p, 0.0).unwrap_or(0.0);
    row()
        .grow(1.0)
        .flex_basis(0.0)
        .justify_center()
        .pt(pad("padding-top"))
        .pb(pad("padding-bottom"))
        .child(words)
}

/// One day: its cell (a range's band), the day in it (a picked day's fill), and today's dot.
fn day(calendar: &Rc<Computed>, d: CalendarDayState, range: bool, cell_w: f32) -> El {
    let grid = grid_of(calendar);
    let role = d.range_role;
    let ends = matches!(role, RangeRole::Start | RangeRole::End);
    // A range's ends are solid; its middle is only the band. A first pick alone, before the last, is an end too.
    let edge = if range {
        ends || role == RangeRole::Single || (role == RangeRole::None && d.selected)
    } else {
        d.selected
    };
    let index = 7 + (d.row_index - 2) * 7 + (d.column_index - 1);
    let band = range && (role == RangeRole::Middle || ends);
    let cell = Node::new(&["div", "iro-calendar-cell"])
        .flag("data-band", band)
        .flag("data-start", role == RangeRole::Start)
        .flag("data-end", role == RangeRole::End)
        .nth(index, 49);
    let off = d.day_disabled || d.widget_disabled;
    let node = Node::new(&["button", "iro-calendar-day"])
        .flag("data-edge", edge)
        .flag("data-inside", role == RangeRole::Middle)
        .flag("data-outside", !d.day.in_month)
        .flag("data-today", d.today)
        .state(Ps::Disabled, off);
    let c = Looks::of(&grid, cell);
    let l = Looks::of(&c.rest, node.clone());
    let number = text(d.day.date.day().to_string())
        .font(font(&l.rest))
        .color(ink(&l.rest, "color"));
    let mut day_el = decorate(row(), &l).w_full().h_frac(1.0).items_center().justify_center();
    // A picked day's disc, drawn under the number by `::before` in some styles.
    let before = l.rest.child(node.pseudo("before"));
    if before.get("content").is_some() && before.number("opacity").unwrap_or(1.0) > 0.0 {
        let fill = ink(&before, "background-color");
        if fill.a > 0.0 {
            day_el = day_el.fill(fill);
        }
    }
    day_el = day_el.child(number);
    // Today's dot, under the number.
    let after = l.rest.child(node.pseudo("after"));
    if d.today && after.get("content").is_some() && !after.is("display", "none") {
        let size = after.length("width", 0.0).unwrap_or(4.0);
        let bottom = after.length("bottom", 0.0).unwrap_or(4.0);
        let cell_h = c.rest.length("height", 0.0).unwrap_or(34.0);
        day_el = day_el.child(
            row()
                .size(size, size)
                .radius(size / 2.0)
                .fill(ink(&after, "background-color"))
                .absolute((cell_w - size) / 2.0, cell_h - bottom - size),
        );
    }
    // The ring is drawn on the cell, which takes the focus; outside a band it has the day's corners.
    let cell_h = c.rest.length("height", 0.0).unwrap_or(34.0);
    let radius = l.rest.length("border-top-left-radius", cell_h).unwrap_or(0.0);
    let ring = l.focus.length("outline-width", 0.0).unwrap_or(2.0);
    let offset = l.focus.length("outline-offset", 0.0).unwrap_or(0.0);
    let mut cell_el =
        decorate(col(), &c)
            .grow(1.0)
            .flex_basis(0.0)
            .focus_ring(ring, offset, ink(&l.focus, "outline-color"));
    if !band {
        cell_el = cell_el.radius(radius);
    }
    cell_el.child(day_el)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn day(m: u8, d: u8) -> DateValue {
        DateValue::new(2026, m, d).unwrap()
    }

    #[test]
    fn the_range_line_says_what_comes_next() {
        assert_eq!(range_status(None, None, None), "Pick the first day, then the last.");
        assert_eq!(
            range_status(Some(day(11, 2)), None, Some(7)),
            "From Nov 2: now pick the last day (7 days at most)."
        );
        let week = DateRange::new(day(11, 2), day(11, 6));
        assert_eq!(range_status(None, Some(week), None), "Nov 2 – Nov 6 · 5 days");
        let one = DateRange::single(day(11, 2));
        assert_eq!(range_status(None, Some(one), None), "Nov 2 – Nov 2 · 1 day");
        assert_eq!(medium_day(day(12, 1)), "Dec 1, 2026");
    }
}
