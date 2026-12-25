//! The display and layout components' behavior, driven headless: tabs pick by press and by arrow keys, a tab's
//! checkbox toggles without picking it, chips toggle and remove, a counter takes each new value, an avatar group counts
//! the people past its max, in each style this build has.

use std::sync::LazyLock;

use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col};
use iro_ui::{Avatar, AvatarGroup, Button, Chip, CountBubble, Counter, Settings, Style, Tab, Tabs, TabsVariant};

struct App {
    tab: String,
    hires: bool,
    pass: String,
    picked: bool,
    removed: bool,
}

impl Default for App {
    fn default() -> App {
        App {
            tab: "a".into(),
            hires: false,
            pass: "first".into(),
            picked: false,
            removed: false,
        }
    }
}

static TABS: LazyLock<Vec<Tab>> = LazyLock::new(|| {
    vec![
        Tab::new("a", "Alpha"),
        Tab::new("b", "Beta"),
        Tab::new("c", "Gamma").disabled(true),
        Tab::new("d", "Delta"),
    ]
});

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let checks = [
        Tab::new("first", "First pass"),
        Tab::new("hires", "Hires fix").checked(s.hires),
    ];
    let body = col()
        .gap(8.0)
        .child(
            Tabs::new("tabs", &TABS, &s.tab)
                .label("Panels")
                .on_pick(|s: &mut App, v: &str| s.tab = v.to_string())
                .build(&*look, &mut layer),
        )
        .child(
            Tabs::new("passes", &checks, &s.pass)
                .label("Passes")
                .variant(TabsVariant::Chip)
                .on_pick(|s: &mut App, v: &str| s.pass = v.to_string())
                .on_check(|s: &mut App, v: &str, on| {
                    if v == "hires" {
                        s.hires = on
                    }
                })
                .build(&*look, &mut layer),
        )
        .child(
            Chip::new("Images")
                .key("filter")
                .selected(s.picked)
                .on_press(|s: &mut App| s.picked = !s.picked)
                .build(&*look),
        )
        .child(
            Chip::new("travel")
                .key("tag")
                .on_remove("Remove travel", |s: &mut App| s.removed = true)
                .build(&*look),
        );
    iro_ui::root(&look, body, layer)
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (480.0, 360.0), env);
    rt.frame(0.0);
    rt
}

fn key(rt: &mut Runtime<App>, k: Key) {
    rt.key(KeyEvent {
        key: k,
        mods: Mods::default(),
    });
    rt.frame(1.0 / 60.0);
}

#[test]
fn tabs_pick_by_press_and_arrow_keys() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("tabs-b");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.tab, "b", "{style:?}: a press picks the tab");
        key(&mut rt, Key::Right);
        assert_eq!(
            rt.state.tab, "d",
            "{style:?}: → picks the next tab, past a disabled one"
        );
        key(&mut rt, Key::Left);
        assert_eq!(rt.state.tab, "b", "{style:?}: ← picks the one before");
        rt.click("tabs-c");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.tab, "b", "{style:?}: a disabled tab can't be picked");
    }
}

#[test]
fn a_tabs_checkbox_toggles_without_picking_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("passes-hires-check");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.hires, "{style:?}: the tab's checkbox turns it on");
        assert_eq!(rt.state.pass, "first", "{style:?}: without picking the tab");
        rt.click("passes-hires-check");
        rt.frame(1.0 / 60.0);
        assert!(!rt.state.hires, "{style:?}: and off again");
    }
}

#[test]
fn chips_toggle_and_remove() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("filter");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.picked, "{style:?}: a press picks the filter chip");
        rt.click("filter");
        rt.frame(1.0 / 60.0);
        assert!(!rt.state.picked, "{style:?}: a second press lets it go");
        rt.click("tag-remove");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.removed, "{style:?}: the × removes the chip");
    }
}

fn counted(n: &f64, _: &mut Cx<f64>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let body = col()
        .child(Counter::new("n", *n).build(&*look))
        .child(
            Button::new("Add")
                .key("add")
                .on_press(|n: &mut f64| *n += 137.0)
                .build(&*look),
        )
        .children(
            CountBubble::new(*n as i64 - 1240)
                .build(&*look)
                .map(|b| b.key("bubble")),
        );
    iro_ui::root(&look, body, Vec::new())
}

#[test]
fn a_counter_takes_each_new_value_and_a_bubble_shows_only_a_positive_count() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        let mut rt = Runtime::new(1240.0, counted, (320.0, 200.0), env);
        rt.frame(0.0);
        assert!(
            rt.find("n-1,240").is_some(),
            "{style:?}: the first value, with its separator"
        );
        assert!(rt.find("bubble").is_none(), "{style:?}: no bubble at zero");
        rt.click("add");
        rt.frame(1.0);
        assert!(rt.find("n-1,377").is_some(), "{style:?}: the new value takes its place");
        assert!(rt.find("n-1,240").is_none(), "{style:?}: and the old one is gone");
        assert!(rt.find("bubble").is_some(), "{style:?}: a positive count shows");
    }
}

fn grouped(n: &usize, _: &mut Cx<usize>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let people = [
        "Maya Chen",
        "Leo Park",
        "Sara Novak",
        "Tom Reyes",
        "Ines Ferreira",
        "Ravi Shah",
    ];
    let group = AvatarGroup::new(people.iter().take(*n).map(|p| Avatar::new(*p))).build(&*look);
    iro_ui::root(&look, group, Vec::new())
}

#[test]
fn an_avatar_group_shows_a_count_only_for_two_or_more_hidden() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        // Five past a max of four: the fifth takes the count's room, so it shows.
        let mut rt = Runtime::new(5, grouped, (320.0, 120.0), env);
        rt.frame(0.0);
        assert!(
            rt.find_by_role("img", "Ines Ferreira").is_ok(),
            "{style:?}: one past the max shows"
        );
        assert!(
            rt.find_all_by_role("img", "1 more").is_empty(),
            "{style:?}: no count for one"
        );
        let names = "Maya Chen, Leo Park, Sara Novak, Tom Reyes, Ines Ferreira, Ravi Shah";
        let mut rt = Runtime::new(6, grouped, (320.0, 120.0), env);
        rt.frame(0.0);
        assert!(
            rt.find_by_role("img", "2 more").is_ok(),
            "{style:?}: two hidden make a count"
        );
        assert!(
            rt.find_all_by_role("img", "Ines Ferreira").is_empty(),
            "{style:?}: and leave the avatars"
        );
        assert!(
            rt.find_by_role("group", names).is_ok(),
            "{style:?}: the group still names everyone"
        );
    }
}
