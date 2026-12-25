//! The choosers' behavior, driven headless: a pick lands and closes or keeps the list, the keys move through it, in
//! each style this build has.

use std::sync::LazyLock;

use iro_ui::headless::{ComboboxState, SelectState};
use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col};
use iro_ui::{MultiSelect, NativeSelect, SelectOption, Settings, SingleSelect, Style};

#[derive(Default)]
struct App {
    single: SelectState,
    pick: Option<String>,
    multi: ComboboxState,
    picks: Vec<String>,
    native: SelectState,
    zone: Option<String>,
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
