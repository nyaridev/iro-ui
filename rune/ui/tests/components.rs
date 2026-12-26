//! The components' behavior, driven headless: a press toggles, a pick lands, typing filters, a disabled control
//! ignores the pointer, in each style this build has.

use std::sync::LazyLock;

use iro_ui::headless::ComboboxState;
use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, TextEdit, col};
use iro_ui::{
    Button, Checkbox, RadioGroup, RadioOption, Segmented, SegmentedOption, Select, SelectOption, Settings, Slider,
    Style, Switch, TextField,
};

struct App {
    pressed: bool,
    on: bool,
    off_on: bool,
    checked: bool,
    plan: String,
    query: TextEdit,
    open: ComboboxState,
    pick: Option<String>,
    view: String,
    volume: f32,
}

impl Default for App {
    fn default() -> App {
        App {
            pressed: false,
            on: false,
            off_on: false,
            checked: false,
            plan: "a".into(),
            query: TextEdit::new("landscape"),
            open: ComboboxState::default(),
            pick: None,
            view: "grid".into(),
            volume: 50.0,
        }
    }
}

static OPTIONS: LazyLock<Vec<SelectOption>> = LazyLock::new(|| {
    vec![
        SelectOption::new("a", "Alpha"),
        SelectOption::new("b", "Beta"),
        SelectOption::new("c", "Gamma"),
    ]
});

static VIEWS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("grid", "Grid"),
        SegmentedOption::new("list", "List"),
    ]
});

static PLANS: LazyLock<Vec<RadioOption>> =
    LazyLock::new(|| vec![RadioOption::new("a", "Free"), RadioOption::new("b", "Team")]);

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let body = col()
        .gap(8.0)
        .child(
            Button::new("Toggle")
                .key("toggle")
                .pressed(s.pressed)
                .on_press(|s: &mut App| s.pressed = !s.pressed)
                .build(&*look),
        )
        .child(
            Switch::new(s.on)
                .key("switch")
                .aria_label("On")
                .on_toggle(|s: &mut App| s.on = !s.on)
                .build(&*look),
        )
        .child(
            Switch::new(s.off_on)
                .key("off")
                .aria_label("Off")
                .disabled(true)
                .on_toggle(|s: &mut App| s.off_on = !s.off_on)
                .build(&*look),
        )
        .child(
            Checkbox::new(s.checked)
                .key("check")
                .label("Check")
                .on_toggle(|s: &mut App| s.checked = !s.checked)
                .build(&*look),
        )
        .child(
            RadioGroup::new("plan", &PLANS)
                .label("Plan")
                .value(Some(&s.plan))
                .on_pick(|s: &mut App, v: &str| s.plan = v.to_string())
                .build(&*look),
        )
        .child(
            TextField::new("query", &s.query)
                .label("Query")
                .on_edit(|s: &mut App| &mut s.query)
                .on_clear(|s: &mut App| s.query.clear())
                .build(&*look),
        )
        .child(
            Select::new("pick", &OPTIONS, &s.open)
                .label("Pick")
                .value(s.pick.as_deref())
                .width(200.0)
                .on_choose(
                    |s: &mut App| &mut s.open,
                    |s: &mut App, v: &str, _| s.pick = Some(v.into()),
                )
                .build(&*look, &mut layer),
        )
        .child(
            Segmented::new("view", &VIEWS, &s.view)
                .label("View")
                .on_pick(|s: &mut App, v: &str| s.view = v.to_string())
                .build(&*look),
        )
        .child(
            Slider::new("volume", s.volume)
                .label("Volume")
                .on_change(|s: &mut App, v| s.volume = v)
                .build(&*look),
        );
    iro_ui::root(&look, body, layer)
}

#[test]
fn segments_pick_and_sliders_step() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click_by_role("radio", "List");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.view, "list", "{style:?}: a click picks the segment");
        rt.click("volume");
        rt.key(KeyEvent {
            key: Key::Right,
            mods: Mods::default(),
        });
        rt.frame(1.0 / 60.0);
        let v = rt.state.volume;
        rt.key(KeyEvent {
            key: Key::Right,
            mods: Mods::default(),
        });
        rt.frame(1.0 / 60.0);
        assert!(
            (rt.state.volume - v - 1.0).abs() < 1e-3,
            "{style:?}: → steps the slider by its step, {v} → {}",
            rt.state.volume
        );
    }
}

/// Every option has a place for the thumb. Without it the icon and the label change places as the pick moves, and Rune
/// fades and slides each into the other.
#[test]
fn a_new_pick_leaves_the_segments_parts_in_place() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let parts = |rt: &Runtime<App>| {
            let mut n = 0;
            rt.visit_layout(|_| n += 1);
            n
        };
        let before = parts(&rt);
        rt.click_by_role("radio", "List");
        rt.frame(1.0 / 60.0);
        assert_eq!(parts(&rt), before, "{style:?}: nothing leaves while the thumb moves");
    }
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (480.0, 520.0), env);
    rt.frame(0.0);
    rt
}

#[test]
fn presses_toggle_and_disabled_controls_stay_put() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("toggle");
        rt.click("switch");
        rt.click("off");
        rt.click("check");
        rt.click_by_role("radio", "Team");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.pressed, "{style:?}: the toggle button turns on");
        assert!(rt.state.on, "{style:?}: the switch turns on");
        assert!(!rt.state.off_on, "{style:?}: a disabled switch stays off");
        assert!(rt.state.checked, "{style:?}: a click on the label checks the box");
        assert_eq!(rt.state.plan, "b", "{style:?}: a click picks the radio");
        rt.click("query-clear");
        rt.frame(1.0 / 60.0);
        assert!(
            rt.state.query.text.is_empty(),
            "{style:?}: the clear button empties the field"
        );
    }
}

#[test]
fn the_select_picks_by_click_and_by_typing() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click_by_role("combobox", "Pick");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.open.is_open(), "{style:?}: a press opens the list");
        rt.click("pick-option-b");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.pick.as_deref(), Some("b"), "{style:?}: a click picks");
        assert!(!rt.state.open.is_open(), "{style:?}: and closes the list");
        // Typing filters to the options with every word, and Enter picks the first.
        rt.click_by_role("combobox", "Pick");
        rt.frame(1.0 / 60.0);
        rt.paste("gam");
        rt.frame(1.0 / 60.0);
        rt.key(KeyEvent {
            key: Key::Enter,
            mods: Mods::default(),
        });
        rt.frame(1.0 / 60.0);
        assert_eq!(
            rt.state.pick.as_deref(),
            Some("c"),
            "{style:?}: typing and Enter pick the match"
        );
    }
}
