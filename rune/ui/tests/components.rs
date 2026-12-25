//! The components' behavior, driven headless: a press toggles, a pick lands, a disabled control ignores the
//! pointer, in each style this build has.

use iro_ui::headless::SelectState;
use iro_ui::rune::{Cx, El, Env, Runtime, col};
use iro_ui::{Button, Select, SelectOption, Settings, Style, Switch};

#[derive(Default)]
struct App {
    pressed: bool,
    on: bool,
    off_on: bool,
    open: SelectState,
    pick: Option<String>,
}

static OPTIONS: std::sync::LazyLock<Vec<SelectOption>> =
    std::sync::LazyLock::new(|| vec![SelectOption::new("a", "Alpha"), SelectOption::new("b", "Beta")]);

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
        .child(Switch::new(s.on).key("switch").aria_label("On").on_toggle(|s: &mut App| s.on = !s.on).build(&*look))
        .child(
            Switch::new(s.off_on)
                .key("off")
                .aria_label("Off")
                .disabled(true)
                .on_toggle(|s: &mut App| s.off_on = !s.off_on)
                .build(&*look),
        )
        .child(
            Select::new("pick", &OPTIONS, &s.open)
                .label("Pick")
                .value(s.pick.as_deref())
                .width(200.0)
                .on_choose(|s: &mut App| &mut s.open, |s: &mut App, v: &str, _| s.pick = Some(v.into()))
                .build(&*look, &mut layer),
        );
    iro_ui::root(&look, body, layer)
}

#[test]
fn presses_toggle_and_picks_land_in_every_style() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env { system_dark: false, scale: 1.0 };
        let mut rt = Runtime::new(App::default(), view, (480.0, 360.0), env);
        rt.frame(0.0);
        rt.click("toggle");
        rt.click("switch");
        rt.click("off");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.pressed, "{style:?}: the toggle button turns on");
        assert!(rt.state.on, "{style:?}: the switch turns on");
        assert!(!rt.state.off_on, "{style:?}: a disabled switch stays off");
        rt.click("pick-trigger");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.open.is_open(), "{style:?}: a press opens the list");
        rt.click("pick-option-b");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.pick.as_deref(), Some("b"), "{style:?}: a click picks");
        assert!(!rt.state.open.is_open(), "{style:?}: and closes the list");
    }
}
