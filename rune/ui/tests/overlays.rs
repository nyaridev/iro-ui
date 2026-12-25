//! The overlays' behavior, driven headless: a menu opens from its trigger and acts on a choice, a dialog closes on
//! Esc and its buttons, an alert answers, in each style this build has.

use std::sync::LazyLock;

use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col};
use iro_ui::{AlertDialog, Button, Dialog, Menu, MenuAction, MenuEntry, Settings, Style};

#[derive(Default)]
struct App {
    menu: bool,
    chosen: String,
    dialog: bool,
    alert: bool,
    answer: &'static str,
}

static ENTRIES: LazyLock<Vec<MenuEntry>> = LazyLock::new(|| {
    vec![
        MenuEntry::Action(MenuAction::new("Duplicate")),
        MenuEntry::Separator,
        MenuEntry::Action(MenuAction::new("Delete").danger(true)),
    ]
});

thread_local! {
    static STYLE: std::cell::Cell<usize> = const { std::cell::Cell::new(0) };
}

fn view(s: &App, _: &mut Cx<App>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let mut layer = Vec::new();
    let menu = Menu::new(
        "menu",
        &ENTRIES,
        s.menu,
        Button::new("Actions").key("menu-button").build(&*look),
    )
    .on_choose(
        |s: &mut App, on| s.menu = on,
        |s: &mut App, id: &str| s.chosen = id.to_string(),
    )
    .build(&*look, &mut layer);
    Dialog::new("dialog", s.dialog)
        .title("Rename")
        .on_close(|s: &mut App| s.dialog = false)
        .footer(|f| {
            Button::new("Done")
                .key("dialog-done")
                .on_press(|s: &mut App| s.dialog = false)
                .build(f)
        })
        .build(&*look, &mut layer);
    AlertDialog::new("alert", s.alert, "Delete this project?", "Delete")
        .on_answer(
            |s: &mut App| {
                s.alert = false;
                s.answer = "cancel";
            },
            |s: &mut App| {
                s.alert = false;
                s.answer = "delete";
            },
        )
        .build(&*look, &mut layer);
    iro_ui::root(&look, col().child(menu), layer)
}

fn runtime(style: usize, app: App) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(app, view, (640.0, 480.0), env);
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
fn the_menu_opens_and_acts() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i, App::default());
        rt.click("menu-button");
        rt.frame(1.0 / 60.0);
        assert!(rt.state.menu, "{style:?}: the trigger opens the menu");
        rt.click_by_role("menuitem", "Delete");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.chosen, "Delete", "{style:?}: a click acts");
        assert!(!rt.state.menu, "{style:?}: and closes the menu");
        rt.click("menu-button");
        rt.frame(1.0 / 60.0);
        press(&mut rt, Key::Escape);
        assert!(!rt.state.menu, "{style:?}: Esc closes the menu");
    }
}

#[test]
fn dialogs_close_and_alerts_answer() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let app = App {
            dialog: true,
            ..App::default()
        };
        let mut rt = runtime(i, app);
        press(&mut rt, Key::Escape);
        assert!(!rt.state.dialog, "{style:?}: Esc closes the dialog");
        rt.state.dialog = true;
        rt.frame(1.0 / 60.0);
        rt.click("dialog-done");
        rt.frame(1.0 / 60.0);
        assert!(!rt.state.dialog, "{style:?}: its button closes it");
        rt.state.alert = true;
        rt.frame(1.0 / 60.0);
        rt.click("alert-confirm");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.answer, "delete", "{style:?}: the alert's confirm answers");
        rt.state.alert = true;
        rt.frame(1.0 / 60.0);
        rt.click("alert-cancel");
        rt.frame(1.0 / 60.0);
        assert_eq!(rt.state.answer, "cancel", "{style:?}: and its cancel");
        assert!(!rt.state.alert, "{style:?}: either closes it");
    }
}
