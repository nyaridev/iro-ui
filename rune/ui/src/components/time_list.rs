//! TimeList: what TimeField's clock opens: a column each for hours, minutes, seconds and, on a 12-hour clock, AM and
//! PM. A column is a radio group, so the arrow keys pick in it and Tab goes to the next. Mirrors
//! `web/src/components/time-field/TimeList.tsx` and `time.ts`.

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, ScrollSpec, Tx, col, row, text};
use rune_headless::{RadioGroup, RadioItem, TimeValue};

use crate::paint::{Looks, decorate, font, ink};

/// The font of `c`, with even digits where it asks for `font-variant-numeric: tabular-nums`.
pub(crate) fn digits(c: &Computed) -> rune::TextStyle {
    let f = font(c);
    if c.is("font-variant-numeric", "tabular-nums") {
        f.features("\"tnum\" 1")
    } else {
        f
    }
}

/// One part of a time.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum Unit {
    Hour,
    Minute,
    Second,
    /// 0 before noon, 1 after.
    Half,
}

impl Unit {
    fn name(self) -> &'static str {
        match self {
            Unit::Hour => "hour",
            Unit::Minute => "minute",
            Unit::Second => "second",
            Unit::Half => "half",
        }
    }
}

/// One part of `t`.
pub(crate) fn part_of(t: TimeValue, unit: Unit) -> u8 {
    match unit {
        Unit::Hour => t.hour(),
        Unit::Minute => t.minute(),
        Unit::Second => t.second(),
        Unit::Half => u8::from(t.hour() >= 12),
    }
}

fn seconds(t: TimeValue) -> u32 {
    u32::from(t.hour()) * 3600 + u32::from(t.minute()) * 60 + u32::from(t.second())
}

/// Whether `t` is in the limits. A `min` after `max` runs past midnight, as in the browser's own field.
pub(crate) fn allows(t: TimeValue, min: TimeValue, max: TimeValue) -> bool {
    let (at, from, to) = (seconds(t), seconds(min), seconds(max));
    if from <= to {
        at >= from && at <= to
    } else {
        at >= from || at <= to
    }
}

/// `value` with one part changed. When the limits rule that out, the limit that has the part (18:30 with a `max` of
/// 18:00 gives 18:00); None when no allowed time has it.
pub(crate) fn with_part(
    value: Option<TimeValue>,
    unit: Unit,
    part: u8,
    min: Option<TimeValue>,
    max: Option<TimeValue>,
) -> Option<TimeValue> {
    let min = min.or(TimeValue::new(0, 0, 0))?;
    let max = max.or(TimeValue::new(23, 59, 59))?;
    let from = value.unwrap_or(min);
    let (mut h, mut m, mut s) = (from.hour(), from.minute(), from.second());
    match unit {
        Unit::Hour => h = part,
        Unit::Minute => m = part,
        Unit::Second => s = part,
        Unit::Half => h = h % 12 + part * 12,
    }
    let wanted = TimeValue::new(h, m, s)?;
    // What stands before the changed part has to stay; for AM and PM only the half of the day does.
    let has = |t: TimeValue| match unit {
        Unit::Hour => t.hour() == h,
        Unit::Minute => (t.hour(), t.minute()) == (h, m),
        Unit::Second => t == wanted,
        Unit::Half => part_of(t, Unit::Half) == part,
    };
    [wanted, min, max].into_iter().find(|&t| has(t) && allows(t, min, max))
}

/// Hears a picked time.
pub(crate) type Pick<S> = Rc<dyn Fn(&mut S, TimeValue, &mut Tx)>;

/// What the list shows.
pub(crate) struct List<'a> {
    pub key: &'a str,
    pub value: Option<TimeValue>,
    pub seconds: bool,
    pub twelve: bool,
    pub min: Option<TimeValue>,
    pub max: Option<TimeValue>,
}

/// The key of a column's row, for focusing and scrolling to it.
pub(crate) fn row_key(key: &str, unit: Unit, part: u8) -> String {
    format!("{key}-{}-{part}", unit.name())
}

/// The key of a column.
pub(crate) fn column_key(key: &str, unit: Unit) -> String {
    format!("{key}-{}", unit.name())
}

/// The columns, inside the popover's panel `within`. `pick` gets the new time.
pub(crate) fn build<S: 'static>(within: &Rc<Computed>, list: &List<'_>, pick: Option<Pick<S>>) -> El {
    let l = Looks::of(within, Node::new(&["div", "iro-time-columns"]));
    let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
    let half = list.value.map_or(0, |t| part_of(t, Unit::Half));
    let hours: Vec<u8> = (0..if list.twelve { 12 } else { 24 })
        .map(|h| if list.twelve { h + half * 12 } else { h })
        .collect();
    let sixty: Vec<u8> = (0..60).collect();
    let two = |p: u8| format!("{p:02}");
    let mut columns = vec![
        column(
            &l.rest,
            list,
            Unit::Hour,
            &hours,
            &|h| two(if list.twelve { (h + 11) % 12 + 1 } else { h }),
            &pick,
        ),
        column(&l.rest, list, Unit::Minute, &sixty, &two, &pick),
    ];
    if list.seconds {
        columns.push(column(&l.rest, list, Unit::Second, &sixty, &two, &pick));
    }
    if list.twelve {
        let ampm = |p: u8| if p == 0 { "AM".to_string() } else { "PM".to_string() };
        columns.push(column(&l.rest, list, Unit::Half, &[0, 1], &ampm, &pick));
    }
    decorate(row(), &l).gap(gap).items_start().children(columns)
}

fn column<S: 'static>(
    within: &Rc<Computed>,
    list: &List<'_>,
    unit: Unit,
    parts: &[u8],
    words: &dyn Fn(u8) -> String,
    pick: &Option<Pick<S>>,
) -> El {
    let field = within.child(Node::new(&["div", "iro-time-column-field"]));
    let l = Looks::of(&field, Node::new(&["div", "iro-time-column"]));
    let tall = l.rest.length("max-height", 0.0).unwrap_or(195.0);
    let picked = list.value.map(|t| part_of(t, unit));
    let mut container = decorate(col(), &l)
        .max_h(tall)
        .scroll(ScrollSpec::default())
        .key(column_key(list.key, unit));
    // It opens with the picked part in its middle.
    if let Some(p) = picked {
        let (column, row) = (column_key(list.key, unit), row_key(list.key, unit, p));
        container = container.on_mount_any(move |tx: &mut Tx| tx.scroll_center_in_instant(column.clone(), row.clone()));
    }
    let name = match unit {
        Unit::Hour => "Hour",
        Unit::Minute => "Minute",
        Unit::Second => "Second",
        Unit::Half => "AM/PM",
    };
    let mut g = RadioGroup::new(format!("{}-group", column_key(list.key, unit)))
        .label(name)
        .items_container(container)
        .selected_id(picked.map(|p| p.to_string()).as_deref());
    for &p in parts {
        let off = with_part(list.value, unit, p, list.min, list.max).is_none();
        let checked = picked == Some(p);
        let node = Node::new(&["span", "iro-option", "iro-time-option"])
            .flag("data-checked", checked)
            .flag("data-unchecked", !checked)
            .flag("data-disabled", off)
            .state(Ps::Disabled, off);
        let o = Looks::of(&l.rest, node);
        let label = words(p);
        let visual = decorate(row(), &o)
            .key(row_key(list.key, unit, p))
            .child(text(label.clone()).font(digits(&o.rest)).color(ink(&o.rest, "color")));
        let visual = if o.rest.is("justify-content", "center") {
            visual.justify_center()
        } else {
            visual
        };
        g = g.item(
            RadioItem::new(p.to_string(), label)
                .visual(visual.items_center())
                .disabled(off),
        );
    }
    if let Some(pick) = pick.clone() {
        let (value, min, max) = (list.value, list.min, list.max);
        g = g.on_select_tx(move |s: &mut S, _, id: &str, tx: &mut Tx| {
            let next = id.parse().ok().and_then(|p| with_part(value, unit, p, min, max));
            if let Some(t) = next {
                pick(s, t, tx);
            }
        });
    }
    g.build()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn t(h: u8, m: u8, s: u8) -> TimeValue {
        TimeValue::new(h, m, s).unwrap()
    }

    // The web's `time.test.ts`, case for case.
    #[test]
    fn limits_count_and_may_run_past_midnight() {
        assert!(allows(t(18, 0, 0), t(8, 0, 0), t(18, 0, 0)));
        assert!(!allows(t(18, 1, 0), t(8, 0, 0), t(18, 0, 0)));
        assert!(allows(t(23, 30, 0), t(22, 0, 0), t(6, 0, 0)));
        assert!(!allows(t(12, 0, 0), t(22, 0, 0), t(6, 0, 0)));
    }

    #[test]
    fn a_part_changes_and_the_rest_stays() {
        assert_eq!(
            with_part(Some(t(9, 30, 0)), Unit::Hour, 14, None, None),
            Some(t(14, 30, 0))
        );
        assert_eq!(
            with_part(Some(t(14, 5, 30)), Unit::Minute, 59, None, None),
            Some(t(14, 59, 30))
        );
        assert_eq!(
            with_part(Some(t(12, 15, 0)), Unit::Half, 0, None, None),
            Some(t(0, 15, 0))
        );
        assert_eq!(
            with_part(Some(t(0, 15, 0)), Unit::Half, 1, None, None),
            Some(t(12, 15, 0))
        );
        assert_eq!(with_part(None, Unit::Hour, 7, None, None), Some(t(7, 0, 0)));
    }

    #[test]
    fn a_part_stops_at_a_limit_or_is_ruled_out() {
        let (open, close) = (Some(t(8, 0, 0)), Some(t(18, 0, 0)));
        assert_eq!(
            with_part(Some(t(9, 30, 0)), Unit::Hour, 18, open, close),
            Some(t(18, 0, 0))
        );
        assert_eq!(with_part(Some(t(9, 30, 0)), Unit::Hour, 19, open, close), None);
        assert_eq!(with_part(Some(t(18, 0, 0)), Unit::Minute, 1, open, close), None);
        let (from, to) = (Some(t(6, 0, 0)), Some(t(13, 30, 0)));
        assert_eq!(with_part(Some(t(7, 0, 0)), Unit::Half, 1, from, to), Some(t(13, 30, 0)));
        let (night, morning) = (Some(t(22, 0, 0)), Some(t(6, 0, 0)));
        assert_eq!(
            with_part(Some(t(23, 45, 0)), Unit::Hour, 6, night, morning),
            Some(t(6, 0, 0))
        );
    }
}
