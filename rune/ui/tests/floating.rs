//! The floating and navigation components' behavior, driven headless in each style this build has: a context menu
//! opens at a right-click or Shift+F10 and acts, a hover card opens after a rest and stays while the pointer is on it,
//! a sheet closes and resizes, a drawer closes when pulled.

use std::sync::LazyLock;

use iro_ui::rune::{Cx, El, Env, Key, KeyEvent, Mods, Runtime, col, el, row, text};
use iro_ui::{
    Button, ContextMenu, Drawer, DrawerState, HoverCard, HoverCardState, MenuAction, MenuEntry, Settings, Sheet, Style,
};

#[derive(Default)]
struct App {
    at: Option<(f32, f32)>,
    chosen: String,
    card: HoverCardState,
    sheet: bool,
    width: Option<f32>,
    drawer: DrawerState,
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
    Sheet::new("sheet", s.sheet)
        .title("Details")
        .width(s.width)
        .on_resize(|s: &mut App, w| s.width = w)
        .on_close(|s: &mut App| s.sheet = false)
        .body(|_| el().w(100.0).h(20.0))
        .build(&*look, &mut layer);
    Drawer::new("drawer", s.drawer, "Share")
        .on_change(|s: &mut App| &mut s.drawer)
        .body(|_| el().w(100.0).h(40.0))
        .build(&*look, &mut layer);
    let openers = row()
        .gap(8.0)
        .child(
            Button::new("Sheet")
                .key("open-sheet")
                .on_press(|s: &mut App| s.sheet = true)
                .build(&*look),
        )
        .child(
            Button::new("Drawer")
                .key("open-drawer")
                .on_press(|s: &mut App| s.drawer.open = true)
                .build(&*look),
        );
    let page = col().padding(20.0).gap(120.0).child(area).child(card).child(openers);
    iro_ui::root(&look, page, layer)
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

fn drag(rt: &mut Runtime<App>, from: (f32, f32), to: (f32, f32)) {
    rt.pointer_down(from.0, from.1);
    rt.pointer_move(to.0, to.1);
    rt.pointer_up(to.0, to.1);
    wait(rt, 0.1);
}

fn open_sheet(rt: &mut Runtime<App>) {
    rt.click("open-sheet");
    wait(rt, 0.1);
}

#[test]
fn the_sheet_closes_by_its_x_esc_and_a_press_outside() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        open_sheet(&mut rt);
        rt.click_by_role("button", "Close");
        wait(&mut rt, 0.1);
        assert!(!rt.state.sheet, "{style:?}: the × closes it");
        open_sheet(&mut rt);
        press(&mut rt, Key::Escape, false);
        assert!(!rt.state.sheet, "{style:?}: Esc closes it");
        open_sheet(&mut rt);
        rt.pointer_down(20.0, 240.0);
        rt.pointer_up(20.0, 240.0);
        wait(&mut rt, 0.1);
        assert!(!rt.state.sheet, "{style:?}: a press beside it closes it");
    }
}

#[test]
fn the_sheets_grip_resizes_it_and_a_double_click_resets() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        open_sheet(&mut rt);
        let (x, y) = rt.find("sheet-grip").expect("the grip");
        drag(&mut rt, (x, y), (x - 40.0, y));
        let wide = rt.state.width.expect("a drag gives a width");
        drag(&mut rt, (x - 40.0, y), (x - 40.0, y));
        assert_eq!(rt.state.width, Some(wide), "{style:?}: a press alone keeps it");
        wait(&mut rt, 1.0);
        rt.click("sheet-grip");
        press(&mut rt, Key::Left, false);
        assert_eq!(
            rt.state.width,
            Some(wide + 16.0),
            "{style:?}: an arrow away from it widens it"
        );
        press(&mut rt, Key::Right, true);
        assert_eq!(
            rt.state.width,
            Some(wide + 16.0 - 64.0),
            "{style:?}: Shift takes bigger steps"
        );
        press(&mut rt, Key::Enter, false);
        assert_eq!(rt.state.width, None, "{style:?}: Enter goes back to the style's width");
        drag(&mut rt, (x, y), (x - 40.0, y));
        let (gx, gy) = rt.find("sheet-grip").expect("the grip");
        for _ in 0..2 {
            rt.pointer_down(gx, gy);
            rt.pointer_up(gx, gy);
        }
        wait(&mut rt, 0.1);
        assert_eq!(rt.state.width, None, "{style:?}: so does a double-click");
    }
}

#[test]
fn the_drawer_closes_when_pulled_past_half_and_springs_back_short_of_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("open-drawer");
        wait(&mut rt, 0.1);
        let (x, y) = rt.find("drawer-dialog").expect("the drawer");
        rt.pointer_down(x, y);
        rt.pointer_move(x, y + 12.0);
        wait(&mut rt, 0.1);
        assert_eq!(rt.state.drawer.pull, 12.0, "{style:?}: it follows the pointer");
        rt.pointer_up(x, y + 12.0);
        wait(&mut rt, 0.1);
        assert!(rt.state.drawer.open, "{style:?}: a short pull leaves it open");
        assert_eq!(rt.state.drawer.pull, 0.0, "{style:?}: and back in place");
        drag(&mut rt, (x, y), (x, y + 300.0));
        assert!(!rt.state.drawer.open, "{style:?}: a long pull closes it");
        rt.click("open-drawer");
        wait(&mut rt, 0.1);
        press(&mut rt, Key::Escape, false);
        assert!(!rt.state.drawer.open, "{style:?}: Esc closes it");
    }
}
