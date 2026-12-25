//! The choosers' behavior, driven headless: a pick lands and closes or keeps the list, the keys move through it, in
//! each style this build has.

use std::sync::LazyLock;

use iro_ui::headless::{ComboboxState, DatePickerState, DateRange, DateValue, SelectState, TimeFieldState, TimeValue};
use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, TextEdit, col};
use iro_ui::{
    Autocomplete, AutocompleteState, Calendar, DatePicker, MultiSelect, NativeSelect, RangeCalendar, SelectOption,
    Settings, SingleSelect, Style, TagInput, TimeField,
};

#[derive(Default)]
struct App {
    single: SelectState,
    pick: Option<String>,
    multi: ComboboxState,
    picks: Vec<String>,
    native: SelectState,
    zone: Option<String>,
    typed: TextEdit,
    tags: Vec<String>,
    auto: AutocompleteState,
}

static OPTIONS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("a", "Alpha"),
        SelectOption::new("b", "Beta").hint("2"),
        SelectOption::new("c", "Gamma").disabled(true),
        SelectOption::new("d", "Delta"),
    ]
});

static ZONES: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("wet", "Western").group("Europe"),
        SelectOption::new("cet", "Central").group("Europe"),
        SelectOption::new("est", "Eastern").group("Americas"),
    ]
});

const CITIES: [&str; 4] = ["Barcelona", "Berlin", "Lisbon", "London"];

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let body = col()
        .gap(8.0)
        .child(
            SingleSelect::new("single", &OPTIONS, &s.single)
                .label("Single")
                .value(s.pick.as_deref())
                .width(200.0)
                .on_choose(
                    |s: &mut App| &mut s.single,
                    |s: &mut App, v: &str, _| s.pick = Some(v.into()),
                )
                .build(&*look, &mut layer),
        )
        .child(
            MultiSelect::new("multi", &OPTIONS, &s.picks, &s.multi)
                .label("Multi")
                .clear_label("Any")
                .width(200.0)
                .on_change(|s: &mut App| &mut s.multi, |s: &mut App, v, _| s.picks = v)
                .build(&*look, &mut layer),
        )
        .child(
            NativeSelect::new("native", &ZONES, &s.native)
                .label("Zone")
                .value(s.zone.as_deref())
                .width(200.0)
                .on_choose(
                    |s: &mut App| &mut s.native,
                    |s: &mut App, v: &str, _| s.zone = Some(v.into()),
                )
                .build(&*look, &mut layer),
        )
        .child(
            TagInput::new("tags", &s.tags, &s.typed)
                .label("Tags")
                .max(3)
                .on_change(|s: &mut App| &mut s.typed, |s: &mut App, v, _| s.tags = v)
                .build(&*look),
        )
        .child(
            Autocomplete::new("auto", &CITIES, &s.auto)
                .label("City")
                .width(200.0)
                .on_edit(|s: &mut App| &mut s.auto)
                .build(&*look, &mut layer),
        );
    iro_ui::root(&look, body, layer)
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (480.0, 640.0), env);
    rt.frame(0.0);
    rt
}

fn press(rt: &mut Runtime<App>, key: Key) {
    rt.key(KeyEvent {
        key,
        mods: Mods::default(),
    });
    rt.frame(1.0 / 60.0);
}

#[test]
fn the_single_select_picks_and_closes() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click_by_role("combobox", "Single");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.single.is_open(), "{style:?}: a press opens the list");
        rt.click("single-option-b");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.pick.as_deref(), Some("b"), "{style:?}: a click picks");
        assert!(!rt.state.single.is_open(), "{style:?}: and closes the list");
        rt.click_by_role("combobox", "Single");
        rt.frame(1.0 / 60.0);
        rt.click("single-option-c");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.pick.as_deref(),
            Some("b"),
            "{style:?}: a disabled option can't be picked"
        );
        press(&mut rt, Key::Escape);
        assert!(!rt.state.single.is_open(), "{style:?}: Esc closes the list");
    }
}

#[test]
fn the_multi_select_keeps_picking_and_clears() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click_by_role("combobox", "Multi");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.multi.is_open(), "{style:?}: a press opens the list");
        rt.click("multi-option-d");
        rt.frame(1.0 / 60.0);
        rt.click("multi-option-a");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.picks, ["d", "a"], "{style:?}: each click adds a pick");
        assert!(rt.state.multi.is_open(), "{style:?}: and the list stays open");
        rt.click("multi-option-d");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.picks, ["a"], "{style:?}: a picked row's click takes it off");
        // Typing filters, and Enter picks the first match.
        rt.paste("bet");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Enter);
        assert_eq!(rt.state.picks, ["a", "b"], "{style:?}: typing and Enter pick the match");
        // The search stays while the list is open; closing it empties the search.
        press(&mut rt, Key::Escape);
        rt.click_by_role("combobox", "Multi");
        rt.frame(1.0 / 60.0);
        rt.click("multi-option-\u{0}clear");
        rt.frame(1.0 / 60.0);
        assert!(
            rt.state.picks.is_empty(),
            "{style:?}: the clear row takes every pick off"
        );
    }
}

#[test]
fn the_native_select_picks_by_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.update(|_, tx| tx.focus("native-trigger", true));
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Down);
        assert!(rt.state.native.is_open(), "{style:?}: ↓ opens the list");
        press(&mut rt, Key::Down);
        press(&mut rt, Key::Enter);
        assert_eq!(
            rt.state.zone.as_deref(),
            Some("cet"),
            "{style:?}: ↓ and Enter pick the next option"
        );
        assert!(!rt.state.native.is_open(), "{style:?}: and close the list");
        rt.click_by_role("combobox", "Zone");
        rt.frame(1.0 / 60.0);
        rt.click("native-option-est");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.zone.as_deref(),
            Some("est"),
            "{style:?}: a click picks across groups"
        );
    }
}

#[test]
fn the_tag_input_adds_and_removes_tags() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("tags");
        rt.frame(1.0 / 60.0);
        rt.paste("alpha");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Enter);
        assert_eq!(rt.state.tags, ["alpha"], "{style:?}: Enter adds what's typed");
        assert!(rt.state.typed.text.is_empty(), "{style:?}: and empties the field");
        rt.paste("beta");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Text(",".into()));
        assert_eq!(rt.state.tags, ["alpha", "beta"], "{style:?}: a comma adds too");
        rt.paste("Alpha, gamma, delta");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.tags,
            ["alpha", "beta", "gamma"],
            "{style:?}: a pasted list adds the new ones, up to the limit"
        );
        press(&mut rt, Key::Backspace);
        assert_eq!(
            rt.state.tags,
            ["alpha", "beta"],
            "{style:?}: Backspace in the empty field removes the last"
        );
        rt.click("tags-remove0");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.tags, ["beta"], "{style:?}: a tag's × removes it");
    }
}

#[test]
fn the_autocomplete_suggests_and_takes_any_text() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("auto");
        rt.frame(1.0 / 60.0);
        rt.paste("b");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.auto.is_open(), "{style:?}: typing opens the suggestions");
        press(&mut rt, Key::Down);
        press(&mut rt, Key::Down);
        assert_eq!(
            rt.state.auto.active(),
            Some("Berlin"),
            "{style:?}: ↓ marks the next match"
        );
        press(&mut rt, Key::Enter);
        assert_eq!(rt.state.auto.value(), "Berlin", "{style:?}: Enter takes the marked one");
        assert!(!rt.state.auto.is_open(), "{style:?}: and closes the list");
        rt.paste("zz");
        rt.frame(1.0 / 60.0);
        assert!(
            !rt.state.auto.is_open(),
            "{style:?}: with no match and no empty text, no list"
        );
        assert_eq!(rt.state.auto.value(), "Berlinzz", "{style:?}: any text stays");

        let mut rt = runtime(i);
        rt.click("auto");
        rt.frame(1.0 / 60.0);
        rt.paste("lon");
        rt.frame(1.0 / 60.0);
        rt.click("auto-option-London");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.auto.value(), "London", "{style:?}: a click takes a suggestion");
        assert!(!rt.state.auto.is_open(), "{style:?}: and closes the list");
    }
}

/// The date and time choosers, in a view of their own: a calendar, a range calendar, a date picker and a time field.
struct Dates {
    calendar: DatePickerState,
    day: Option<DateValue>,
    range: DatePickerState,
    picked: Option<DateRange>,
    picker: DatePickerState,
    open: bool,
    time: TimeFieldState,
    timed: Option<TimeValue>,
    time_open: bool,
}

fn date(m: u8, d: u8) -> DateValue {
    DateValue::new(2026, m, d).unwrap()
}

fn dates_view(s: &Dates, _: &mut Cx<Dates>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let body = col()
        .gap(8.0)
        .child(
            Calendar::new("cal", &s.calendar)
                .today(date(11, 9))
                .is_day_disabled(|d| d == date(11, 13))
                .on_change(|s: &mut Dates| &mut s.calendar, |s: &mut Dates, d, _| s.day = Some(d))
                .build(&*look),
        )
        .child(
            RangeCalendar::new("range", &s.range)
                .today(date(11, 30))
                .max_days(7)
                .on_change(|s: &mut Dates| &mut s.range, |s: &mut Dates, r, _| s.picked = Some(r))
                .build(&*look),
        )
        .child(
            DatePicker::new("due", &s.picker, s.open)
                .label("Due")
                .today(date(11, 9))
                .on_change(
                    |s: &mut Dates| &mut s.picker,
                    |s: &mut Dates, open| s.open = open,
                    |_: &mut Dates, _, _| {},
                )
                .build(&*look, &mut layer),
        )
        .child(
            TimeField::new("time", &s.time, s.time_open)
                .label("Starts")
                .on_change(
                    |s: &mut Dates| &mut s.time,
                    |s: &mut Dates, open| s.time_open = open,
                    |s: &mut Dates, t, _| s.timed = t,
                )
                .min(TimeValue::hm(8, 0).unwrap())
                .max(TimeValue::hm(18, 0).unwrap())
                .build(&*look, &mut layer),
        );
    iro_ui::root(&look, body, layer)
}

fn dates(style: usize) -> Runtime<Dates> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let app = Dates {
        calendar: DatePickerState::with_focus(None, date(11, 9)),
        day: None,
        range: DatePickerState::with_range_focus(None, date(11, 9)),
        picked: None,
        picker: DatePickerState::with_focus(None, date(11, 9)),
        open: false,
        time: TimeFieldState::new(TimeValue::hm(9, 30)),
        timed: None,
        time_open: false,
    };
    let mut rt = Runtime::new(app, dates_view, (480.0, 1200.0), env);
    rt.frame(0.0);
    rt
}

fn press_on(rt: &mut Runtime<Dates>, key: Key) {
    rt.key(KeyEvent {
        key,
        mods: Mods::default(),
    });
    rt.frame(1.0 / 60.0);
}

#[test]
fn the_calendar_picks_by_click_and_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = dates(i);
        rt.click("cal-day-2026-11-12");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.day, Some(date(11, 12)), "{style:?}: a click picks the day");
        press_on(&mut rt, Key::Right);
        press_on(&mut rt, Key::Enter);
        assert_eq!(
            rt.state.day,
            Some(date(11, 12)),
            "{style:?}: → reaches a disabled day, which Enter can't pick"
        );
        press_on(&mut rt, Key::Down);
        press_on(&mut rt, Key::Enter);
        assert_eq!(
            rt.state.day,
            Some(date(11, 20)),
            "{style:?}: ↓ moves a week, Enter picks"
        );
        rt.click("cal-next");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.calendar.view_month().title(),
            "December 2026",
            "{style:?}: the arrow shows the next month"
        );
    }
}

#[test]
fn the_range_calendar_takes_two_picks() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = dates(i);
        rt.click("range-day-2026-11-06");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.range.range_anchor(),
            Some(date(11, 6)),
            "{style:?}: the first pick starts it"
        );
        assert_eq!(rt.state.picked, None, "{style:?}: nothing is picked yet");
        rt.click("range-day-2026-11-02");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.picked,
            Some(DateRange::new(date(11, 2), date(11, 6))),
            "{style:?}: the second pick ends it, in either order"
        );
        rt.click("range-day-2026-11-10");
        rt.frame(1.0 / 60.0);
        press_on(&mut rt, Key::Escape);
        assert_eq!(
            rt.state.range.range_anchor(),
            None,
            "{style:?}: Esc drops a started range"
        );
    }
}

#[test]
fn the_date_picker_opens_picks_and_closes() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = dates(i);
        rt.click("due-field");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.open, "{style:?}: a press opens the calendar");
        rt.click("due-calendar-day-2026-11-16");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.picker.selected(),
            Some(date(11, 16)),
            "{style:?}: a click picks"
        );
        assert!(!rt.state.open, "{style:?}: and closes it");
        rt.click("due-field");
        rt.frame(1.0 / 60.0);
        press_on(&mut rt, Key::Escape);
        assert!(!rt.state.open, "{style:?}: Esc closes it");
    }
}

#[test]
fn the_time_field_steps_by_keys_and_picks_from_its_list() {
    let at = |h, m| TimeValue::hm(h, m);
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = dates(i);
        rt.update(|_, tx| tx.focus("time-hour", true));
        rt.frame(1.0 / 60.0);
        press_on(&mut rt, Key::Up);
        assert_eq!(rt.state.time.value(), at(10, 30), "{style:?}: ↑ steps the hour");
        rt.key(KeyEvent {
            key: Key::Down,
            mods: Mods {
                alt: true,
                ..Mods::default()
            },
        });
        rt.frame(1.0 / 60.0);
        assert!(rt.state.time_open, "{style:?}: Alt+↓ opens the list");
        press_on(&mut rt, Key::Escape);
        assert!(!rt.state.time_open, "{style:?}: Esc closes it");

        rt.click("time-clock");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.time_open, "{style:?}: the clock opens the list");
        rt.frame(1.0 / 60.0);
        rt.click("time-hour-12");
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.timed,
            at(12, 30),
            "{style:?}: a row sets its part (the column opens on 10, the picked hour)"
        );
        rt.click("time-minute-32");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.time.value(), at(12, 32), "{style:?}: and keeps the others");
        press_on(&mut rt, Key::Up);
        assert_eq!(
            rt.state.time.value(),
            at(12, 31),
            "{style:?}: the arrow keys pick in a column"
        );
        assert!(rt.state.time_open, "{style:?}: the list stays open for the next part");
    }
}
