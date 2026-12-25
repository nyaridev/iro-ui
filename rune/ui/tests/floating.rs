//! The floating and navigation components' behavior, driven headless in each style this build has: a context menu
//! opens at a right-click or Shift+F10 and acts, a hover card opens after a rest and stays while the pointer is on it.

use std::sync::LazyLock;

use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col, el, row, text};
use iro_ui::{ContextMenu, HoverCard, HoverCardState, MenuAction, MenuEntry, Settings, Style};

#[derive(Default)]
struct App {
    at: Option<(f32, f32)>,
    chosen: String,
    card: HoverCardState,
}

static ENTRIES: LazyLock<Vec<MenuEntry>> = LazyLock::new(|| {
    vec![
        MenuEntry::Action(MenuAction::new("Open")),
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
    let area = ContextMenu::new("ctx", &ENTRIES, s.at, el().w(200.0).h(80.0))
        .on_choose(
            |s: &mut App, at| s.at = at,
            |s: &mut App, id: &str| s.chosen = id.to_string(),
        )
        .build(&*look, &mut layer);
    let card = HoverCard::new("card", s.card, row().key("link").child(text("Maya Chen")))
        .on_change(|s: &mut App| &mut s.card)
        .content(|_| el().key("card-body").w(160.0).h(60.0))
        .build(&*look, &mut layer);
    iro_ui::root(&look, col().padding(20.0).gap(120.0).child(area).child(card), layer)
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (640.0, 480.0), env);
    rt.frame(0.0);
    rt
}

fn wait(rt: &mut Runtime<App>, secs: f32) {
    for _ in 0..(secs * 60.0).round() as usize {
        rt.frame(1.0 / 60.0);
    }
}

fn press(rt: &mut Runtime<App>, key: Key, shift: bool) {
    rt.key(KeyEvent {
        key,
        mods: Mods {
            shift,
            ..Mods::default()
        },
    });
    wait(rt, 0.1);
}

#[test]
fn the_context_menu_opens_at_the_pointer_and_acts() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let (x, y) = rt.find("ctx-area").expect("the area");
        rt.secondary_down(x, y);
        rt.secondary_up(x, y);
        wait(&mut rt, 0.1);
        assert_eq!(
            rt.state.at,
            Some((x, y)),
            "{style:?}: a right-click opens it where it landed"
        );
        rt.click_by_role("menuitem", "Delete");
        wait(&mut rt, 0.1);
        assert_eq!(rt.state.chosen, "Delete", "{style:?}: a click acts");
        assert_eq!(rt.state.at, None, "{style:?}: and closes it");
        rt.secondary_down(x, y);
        rt.secondary_up(x, y);
        wait(&mut rt, 0.1);
        press(&mut rt, Key::Escape, false);
        assert_eq!(rt.state.at, None, "{style:?}: Esc closes it");
        rt.secondary_down(x, y);
        rt.secondary_up(x, y);
        wait(&mut rt, 0.1);
        rt.pointer_down(600.0, 460.0);
        rt.pointer_up(600.0, 460.0);
        wait(&mut rt, 0.1);
        assert_eq!(rt.state.at, None, "{style:?}: a press outside closes it");
    }
}

#[test]
fn shift_f10_opens_the_context_menu_from_the_keyboard() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        press(&mut rt, Key::Tab, false);
        press(&mut rt, Key::Function(10), true);
        assert!(
            rt.state.at.is_some(),
            "{style:?}: Shift+F10 on the focused area opens it"
        );
        press(&mut rt, Key::Down, false);
        press(&mut rt, Key::Enter, false);
        assert_eq!(
            rt.state.chosen, "Delete",
            "{style:?}: the keys move and act, past the separator"
        );
    }
}

#[test]
fn the_hover_card_opens_after_a_rest_and_stays_on_the_card() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let (x, y) = rt.find("link").expect("the link");
        rt.pointer_move(x, y);
        wait(&mut rt, 0.3);
        assert!(!rt.state.card.is_open(), "{style:?}: a short pass doesn't open it");
        wait(&mut rt, 0.5);
        assert!(rt.state.card.is_open(), "{style:?}: a rest opens it");
        let (cx, cy) = rt.find("card-body").expect("the open card");
        rt.pointer_move(cx, cy);
        wait(&mut rt, 0.6);
        assert!(
            rt.state.card.is_open(),
            "{style:?}: it stays while the pointer is on it"
        );
        rt.pointer_move(600.0, 460.0);
        wait(&mut rt, 0.6);
        assert!(
            !rt.state.card.is_open(),
            "{style:?}: and closes once the pointer has left both"
        );
        rt.pointer_move(x, y);
        wait(&mut rt, 0.8);
        press(&mut rt, Key::Escape, false);
        assert!(!rt.state.card.is_open(), "{style:?}: Esc closes it");
    }
}
