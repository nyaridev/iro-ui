//! What's longer than its place scrolls, driven headless: the lists under a field and a row of tabs, in each style this
//! build has.

use std::sync::LazyLock;

use iro_ui::headless::{ComboboxState, SelectState};
use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col};
use iro_ui::{Autocomplete, AutocompleteState, MultiSelect, SelectOption, Settings, SingleSelect, Style, Tab, Tabs};

const WINDOW: (f32, f32) = (320.0, 300.0);
const LAST: usize = 39;

#[derive(Default)]
struct App {
    single: SelectState,
    multi: ComboboxState,
    auto: AutocompleteState,
    tab: String,
}

static OPTIONS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    (0..=LAST)
        .map(|i| SelectOption::new(format!("{i}"), format!("Option {i}")))
        .collect()
});
static WORDS: LazyLock<Vec<String>> = LazyLock::new(|| (0..=LAST).map(|i| format!("Option {i}")).collect());
static TABS: LazyLock<Vec<Tab>> = LazyLock::new(|| {
    (0..12)
        .map(|i| Tab::new(format!("{i}"), format!("Tab number {i}")))
        .collect()
});

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let words: Vec<&str> = WORDS.iter().map(String::as_str).collect();
    let body = col()
        .w_full()
        .child(
            SingleSelect::new("single", &OPTIONS, &s.single)
                .label("Single")
                .width(200.0)
                .on_choose(|s: &mut App| &mut s.single, |_: &mut App, _: &str, _| {})
                .build(&*look, &mut layer),
        )
        .child(
            MultiSelect::new("multi", &OPTIONS, &[], &s.multi)
                .label("Multi")
                .width(200.0)
                .on_change(|s: &mut App| &mut s.multi, |_: &mut App, _, _| {})
                .build(&*look, &mut layer),
        )
        .child(
            Autocomplete::new("auto", &words, &s.auto)
                .label("Auto")
                .width(200.0)
                .on_edit(|s: &mut App| &mut s.auto)
                .build(&*look, &mut layer),
        )
        .child(
            Tabs::new("tabs", &TABS, &s.tab)
                .on_pick(|s: &mut App, v: &str| s.tab = v.to_string())
                .build(&*look, &mut layer),
        );
    iro_ui::root(&look, body, layer)
}

fn runtime(style: usize, tab: &str) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let app = App {
        tab: tab.into(),
        ..App::default()
    };
    let mut rt = Runtime::new(app, view, WINDOW, env);
    rt.frame(0.0);
    rt
}

fn settle(rt: &mut Runtime<App>) {
    (0..90).for_each(|_| _ = rt.frame(1.0 / 60.0));
}

fn rect(rt: &Runtime<App>, key: &str) -> [f32; 4] {
    let found = rt.elements().into_iter().find(|e| e.key.as_deref() == Some(key));
    found.unwrap_or_else(|| panic!("{key}")).rect
}

#[test]
fn a_long_list_stays_in_the_window_and_scrolls_to_its_end() {
    for (i, style) in Style::ALL.iter().enumerate() {
        for (name, key) in [("Single", "single"), ("Multi", "multi")] {
            let mut rt = runtime(i, "0");
            rt.click_by_role("combobox", name);
            settle(&mut rt);
            let last = format!("{key}-option-{LAST}");
            assert!(
                rect(&rt, &last)[1] > WINDOW.1,
                "{style:?} {name}: the end is out of sight"
            );
            let [x, y, w, h] = rect(&rt, &format!("{key}-option-1"));
            rt.wheel(x + w / 2.0, y + h / 2.0, -5000.0);
            settle(&mut rt);
            let [_, y, _, h] = rect(&rt, &last);
            assert!(
                y + h <= WINDOW.1,
                "{style:?} {name}: the wheel reaches the last row, at {}",
                y + h
            );
        }
    }
}

#[test]
fn a_picked_tab_out_of_sight_comes_into_view() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let inside = |rt: &Runtime<App>, tab: &str| {
            let [x, _, w, _] = rect(rt, &format!("tabs-{tab}"));
            x >= 0.0 && x + w <= WINDOW.0
        };
        let mut rt = runtime(i, "11");
        assert!(inside(&rt, "11"), "{style:?}: the row opens on the picked tab");
        assert!(!inside(&rt, "0"));
        rt.click("tabs-10");
        rt.key(KeyEvent {
            key: Key::Home,
            mods: Mods::default(),
        });
        rt.frame(1.0 / 60.0);
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.tab, "0");
        assert!(!inside(&rt, "0"), "{style:?}: it glides there, not at once");
        settle(&mut rt);
        assert!(inside(&rt, "0"), "{style:?}: and arrives");
    }
}
