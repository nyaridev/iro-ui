//! The floating and navigation components' behavior, driven headless in each style this build has: a context menu
//! opens at a right-click or Shift+F10 and acts, a hover card opens after a rest and stays while the pointer is on it,
//! a sheet closes and resizes, a drawer closes when pulled, toasts close on time, when told and on their action, a
//! command palette finds, moves and picks, a tour goes on, back and is skipped, and the navigation (breadcrumbs, a
//! stepper, a toolbar, a menubar, a navigation menu and an app sidebar) goes where it's pressed.

use std::sync::LazyLock;

use iro_ui::rune::{Cx, El, Env, Ime, Key, KeyEvent, Mods, Runtime, Tx, col, el, row, text};
use iro_ui::{
    AppSidebar, AppSidebarItem, AppSidebarSection, BreadcrumbItem, Breadcrumbs, Button, CommandPalette, ContextMenu,
    Drawer, DrawerState, HoverCard, HoverCardState, MenuAction, MenuEntry, Menubar, MenubarMenu, NavigationItem,
    NavigationLink, NavigationMenu, NavigationMenuState, PaletteItem, PaletteState, Settings, Sheet, Stepper,
    StepperStep, Style, Toast, ToastTone, Toaster, Toasts, Toolbar, ToolbarButton, Tour, TourState, TourStep,
};

static ITEMS: LazyLock<Vec<PaletteItem>> = LazyLock::new(|| {
    vec![
        PaletteItem::new("home", "Home", "Pages"),
        PaletteItem::new("settings", "Settings", "Pages").keywords("preferences"),
        PaletteItem::new("budget", "budget.xlsx", "Files").hint("Spreadsheet"),
    ]
});

#[derive(Default)]
struct App {
    at: Option<(f32, f32)>,
    chosen: String,
    card: HoverCardState,
    sheet: bool,
    width: Option<f32>,
    drawer: DrawerState,
    toasts: Toasts,
    acted: usize,
    palette: PaletteState,
    tour: TourState,
    finished: Option<bool>,
    went: Option<usize>,
    more: bool,
    step: Option<usize>,
    bold: bool,
    copied: usize,
    bar: Option<usize>,
    picked_from: Option<(usize, String)>,
    nav: NavigationMenuState,
    went_to: Option<String>,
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

fn view(s: &App, cx: &mut Cx<App>) -> El {
    // The tour places its card in the window, as `vw` and `vh` read it.
    let (w, h) = cx.window_size();
    iro_ui::set_viewport(w, h);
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
    Toaster::new("toaster", &s.toasts)
        .on_change(|s: &mut App| &mut s.toasts, |s: &mut App, _, _: &mut Tx| s.acted += 1)
        .build(&*look, &mut layer);
    let shows = [
        ("toast", Toast::new("Saved").action("Undo")),
        ("error", Toast::new("Failed").tone(ToastTone::Error)),
        ("sticky", Toast::new("Stays").timeout(0.0)),
    ];
    let openers = openers.children(shows.into_iter().map(|(key, t)| {
        Button::new(key)
            .key(format!("show-{key}"))
            .on_press(move |s: &mut App, tx: &mut Tx| {
                s.toasts.show(t.clone(), tx.clock());
            })
            .build(&*look)
    }));
    CommandPalette::new("palette", &s.palette, &ITEMS)
        .on_change(
            |s: &mut App| &mut s.palette,
            |s: &mut App, item| s.chosen = item.id.clone(),
        )
        .build(&*look, &mut layer);
    let openers = openers.child(
        Button::new("Palette")
            .key("open-palette")
            .on_press(|s: &mut App| s.palette.open())
            .build(&*look),
    );
    let steps = [
        TourStep::new("first", "First", "One."),
        TourStep::new("nowhere", "Last", "Two."),
    ];
    Tour::new("tour", &s.tour, &steps)
        .on_change(|s: &mut App| &mut s.tour, |s: &mut App, done| s.finished = Some(done))
        .build(&*look, &mut layer);
    let start = Button::new("Tour")
        .on_press(|s: &mut App, tx: &mut Tx| s.tour.open("tour", tx))
        .build(&*look);
    let openers = openers.child(Tour::target(start, "first", |s: &mut App| &mut s.tour));
    let path: Vec<BreadcrumbItem> = ["Home", "Projects", "Site", "Pages", "Hero"]
        .map(BreadcrumbItem::new)
        .into();
    let crumbs = Breadcrumbs::new("crumbs", &path)
        .max(3)
        .more_open(s.more)
        .on_change(|s: &mut App, open| s.more = open, |s: &mut App, i| s.went = Some(i))
        .build(&*look, &mut layer);
    let steps = [
        StepperStep::new("One"),
        StepperStep::new("Two"),
        StepperStep::new("Three"),
    ];
    let stepper = Stepper::new("stepper", &steps, 1)
        .on_step(|s: &mut App, i| s.step = Some(i))
        .build(&*look);
    let bar = Toolbar::new("Formatting")
        .button(
            ToolbarButton::new("bold", &iro_ui::icons::TYPE, "Bold")
                .active(s.bold)
                .on_press(|s: &mut App| s.bold = !s.bold),
        )
        .separator()
        .button(ToolbarButton::new("copy", &iro_ui::icons::COPY, "Copy").on_press(|s: &mut App| s.copied += 1))
        .build(&*look);
    let menus = [
        MenubarMenu::new("File", ENTRIES.clone()),
        MenubarMenu::new("Edit", ENTRIES.clone()),
        MenubarMenu::new("View", ENTRIES.clone()),
    ];
    let menubar = Menubar::new("bar", &menus, s.bar)
        .on_change(
            |s: &mut App, open| s.bar = open,
            |s: &mut App, i, label: &str| s.picked_from = Some((i, label.to_string())),
        )
        .build(&*look, &mut layer);
    let site = NavigationMenu::new("site", s.nav)
        .item(NavigationItem::links(
            "Docs",
            vec![NavigationLink::new("Guides"), NavigationLink::new("Reference")],
        ))
        .item(NavigationItem::links("More", vec![NavigationLink::new("Blog")]))
        .item(NavigationItem::link("Pricing"))
        .on_change(
            |s: &mut App| &mut s.nav,
            |s: &mut App, to: &str| s.went_to = Some(to.to_string()),
        )
        .build(&*look, &mut layer);
    let nav = col()
        .gap(8.0)
        .child(row().gap(8.0).child(site).child(menubar))
        .child(crumbs)
        .child(stepper)
        .child(bar);
    let top = row().gap(20.0).child(area).child(nav);
    let page = col().padding(20.0).gap(120.0).child(top).child(card).child(openers);
    iro_ui::root(&look, page, layer)
}

fn runtime(style: usize) -> Runtime<App> {
    STYLE.set(style);
    let env = Env {
        system_dark: false,
        scale: 1.0,
    };
    let mut rt = Runtime::new(App::default(), view, (640.0, 480.0), env);
    rt.poll = Some(|s, now, tx| s.toasts.poll(now, tx));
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

fn count(rt: &Runtime<App>) -> usize {
    rt.state.toasts.list().len()
}

#[test]
fn a_toast_closes_on_its_own_and_errors_stay_longer() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("show-toast");
        rt.click("show-error");
        rt.click("show-sticky");
        // Off the toasts, which may have come up over the buttons.
        rt.pointer_move(620.0, 20.0);
        wait(&mut rt, 0.1);
        assert_eq!(count(&rt), 3, "{style:?}: each shows");
        wait(&mut rt, 4.0);
        assert_eq!(count(&rt), 2, "{style:?}: one closes after its time");
        wait(&mut rt, 3.5);
        assert_eq!(count(&rt), 1, "{style:?}: an error after a longer one");
        wait(&mut rt, 10.0);
        assert_eq!(count(&rt), 1, "{style:?}: one with no time stays");
    }
}

#[test]
fn a_toast_waits_while_the_pointer_is_on_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("show-toast");
        wait(&mut rt, 0.5);
        let (x, y) = rt.find("toaster").expect("the toasts");
        rt.pointer_move(x, y);
        wait(&mut rt, 6.0);
        assert_eq!(count(&rt), 1, "{style:?}: its time stands still");
        rt.pointer_move(20.0, 20.0);
        wait(&mut rt, 3.0);
        assert_eq!(count(&rt), 1, "{style:?}: then goes on from where it was");
        wait(&mut rt, 1.0);
        assert_eq!(count(&rt), 0, "{style:?}: and runs out");
    }
}

#[test]
fn a_toasts_close_and_action_close_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("show-toast");
        wait(&mut rt, 0.1);
        rt.click_by_role("button", "Undo");
        wait(&mut rt, 0.1);
        assert_eq!(
            (rt.state.acted, count(&rt)),
            (1, 0),
            "{style:?}: its action acts and closes it"
        );
        rt.click("show-sticky");
        wait(&mut rt, 0.1);
        rt.click_by_role("button", "Dismiss");
        wait(&mut rt, 0.1);
        assert_eq!(count(&rt), 0, "{style:?}: the × closes it");
    }
}

fn open_palette(rt: &mut Runtime<App>) {
    rt.click("open-palette");
    wait(rt, 0.3);
}

#[test]
fn the_palette_finds_by_every_word_and_enter_picks_the_first() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        open_palette(&mut rt);
        assert!(rt.find("palette-search").is_some(), "{style:?}: it opens");
        rt.ime(Ime::Commit("budget sheet".into()));
        wait(&mut rt, 0.1);
        assert_eq!(
            rt.state.palette.query.text, "budget sheet",
            "{style:?}: the field takes the typing"
        );
        assert!(
            rt.find("palette-item-home").is_none(),
            "{style:?}: what doesn't match leaves"
        );
        press(&mut rt, Key::Enter, false);
        assert_eq!(
            rt.state.chosen, "budget",
            "{style:?}: Enter picks the match, found by its hint"
        );
        assert!(!rt.state.palette.open, "{style:?}: and closes it");
    }
}

#[test]
fn the_palettes_arrows_move_around_and_esc_closes_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        open_palette(&mut rt);
        press(&mut rt, Key::Down, false);
        press(&mut rt, Key::Down, false);
        press(&mut rt, Key::Down, false);
        press(&mut rt, Key::Up, false);
        press(&mut rt, Key::Enter, false);
        assert_eq!(
            rt.state.chosen, "budget",
            "{style:?}: ↓ wraps to the top, ↑ to the bottom"
        );
        open_palette(&mut rt);
        press(&mut rt, Key::Escape, false);
        assert!(!rt.state.palette.open, "{style:?}: Esc closes it");
        assert_eq!(rt.state.chosen, "budget", "{style:?}: picking nothing");
    }
}

#[test]
fn a_palette_row_picks_when_pressed_and_marks_when_pointed_at() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        open_palette(&mut rt);
        rt.click("palette-item-settings");
        assert_eq!(rt.state.chosen, "settings", "{style:?}: the row pressed");
        assert!(!rt.state.palette.open, "{style:?}: closes it");
        open_palette(&mut rt);
        let (x, y) = rt.find("palette-item-budget").expect("the row");
        rt.pointer_move(x, y);
        wait(&mut rt, 0.1);
        press(&mut rt, Key::Enter, false);
        assert_eq!(
            rt.state.chosen, "budget",
            "{style:?}: the row pointed at is the one Enter picks"
        );
    }
}

fn start_tour(rt: &mut Runtime<App>) {
    rt.click("first");
    wait(rt, 0.3);
}

#[test]
fn the_tour_goes_on_by_enter_and_arrows_and_back_by_left() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        start_tour(&mut rt);
        assert!(rt.find("tour-dialog").is_some(), "{style:?}: it opens");
        press(&mut rt, Key::Enter, false);
        assert_eq!(
            rt.state.tour.index, 1,
            "{style:?}: the focus starts on Next, so Enter goes on"
        );
        press(&mut rt, Key::Left, false);
        assert_eq!(rt.state.tour.index, 0, "{style:?}: ← goes back");
        press(&mut rt, Key::Right, false);
        rt.click("tour-back");
        assert_eq!(rt.state.tour.index, 0, "{style:?}: so does Back");
        rt.click("tour-next");
        rt.click("tour-next");
        assert_eq!(
            rt.state.finished,
            Some(true),
            "{style:?}: Done after the last step finishes it"
        );
        assert!(!rt.state.tour.open, "{style:?}: and closes it");
    }
}

#[test]
fn the_tour_skips_by_its_button_and_esc_but_not_a_press_outside() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        start_tour(&mut rt);
        rt.click("open-sheet");
        assert!(
            rt.state.tour.open && !rt.state.sheet,
            "{style:?}: a press outside does nothing"
        );
        rt.click("tour-skip");
        assert_eq!(rt.state.finished, Some(false), "{style:?}: Skip skips");
        start_tour(&mut rt);
        assert_eq!(rt.state.tour.index, 0, "{style:?}: it starts over");
        press(&mut rt, Key::Escape, false);
        assert!(!rt.state.tour.open, "{style:?}: Esc skips");
    }
}

#[test]
fn a_breadcrumb_goes_back_up_and_the_folded_ones_go_from_the_menu() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        assert!(rt.find("crumbs-1").is_none(), "{style:?}: the middle folds");
        assert!(rt.find("crumbs-4").is_some(), "{style:?}: the last shows");
        rt.click("crumbs-0");
        assert_eq!(rt.state.went, Some(0), "{style:?}: a step goes there");
        rt.click("crumbs-more");
        wait(&mut rt, 0.3);
        assert!(rt.state.more, "{style:?}: ⋯ opens the menu");
        rt.click_by_role("menuitem", "Site");
        assert_eq!(rt.state.went, Some(2), "{style:?}: a folded step goes there");
        assert!(!rt.state.more, "{style:?}: and the menu closes");
    }
}

#[test]
fn a_finished_step_goes_back_and_the_others_cant_be_pressed() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        assert!(
            rt.find("stepper-1").is_none(),
            "{style:?}: the current step isn't a button"
        );
        rt.click("stepper-0");
        assert_eq!(rt.state.step, Some(0), "{style:?}: a finished one is");
    }
}

#[test]
fn a_toolbar_toggles_and_the_arrows_move_between_its_tools() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("bold");
        assert!(rt.state.bold, "{style:?}: a press toggles it");
        // Enter presses the focused tool, so it shows where the arrows took the focus.
        press(&mut rt, Key::Right, false);
        press(&mut rt, Key::Enter, false);
        assert_eq!(rt.state.copied, 1, "{style:?}: → goes to the next tool");
        assert!(rt.state.bold, "{style:?}: and leaves bold alone");
        press(&mut rt, Key::Left, false);
        press(&mut rt, Key::Enter, false);
        assert!(!rt.state.bold, "{style:?}: ← goes back");
    }
}

#[test]
fn a_menubar_opens_by_press_moves_by_arrows_and_picks() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("bar-0-menu-trigger");
        wait(&mut rt, 0.3);
        assert_eq!(rt.state.bar, Some(0), "{style:?}: a press opens its menu");
        press(&mut rt, Key::Right, false);
        assert_eq!(rt.state.bar, Some(1), "{style:?}: → opens the next menu");
        press(&mut rt, Key::Left, false);
        press(&mut rt, Key::Left, false);
        assert_eq!(rt.state.bar, Some(2), "{style:?}: ← wraps to the last");
        wait(&mut rt, 0.3);
        rt.click("bar-2-menu-content-item-Open");
        assert_eq!(rt.state.picked_from, Some((2, "Open".into())), "{style:?}: a row picks");
        assert_eq!(rt.state.bar, None, "{style:?}: and the menu closes");
        rt.click("bar-1-menu-trigger");
        rt.click("bar-1-menu-trigger");
        assert_eq!(rt.state.bar, None, "{style:?}: a second press closes it");
    }
}

#[test]
fn pointing_at_another_menu_while_one_is_open_opens_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let (x, y) = rt.find("bar-2-menu-trigger").expect("the View menu");
        rt.pointer_move(x, y);
        assert_eq!(rt.state.bar, None, "{style:?}: pointing alone opens nothing");
        rt.click("bar-0-menu-trigger");
        wait(&mut rt, 0.3);
        // The pointer slides along the bar onto View.
        rt.pointer_move(x - 4.0, y);
        rt.pointer_move(x, y);
        wait(&mut rt, 0.1);
        assert_eq!(rt.state.bar, Some(2), "{style:?}: with one open, pointing moves to it");
    }
}

#[test]
fn a_navigation_panel_opens_on_pointing_follows_the_pointer_and_closes_when_it_leaves() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        let (x, y) = rt.find("site-0-trigger").expect("Docs");
        rt.pointer_move(x, y);
        wait(&mut rt, 0.2);
        assert_eq!(rt.state.nav.open(), Some(0), "{style:?}: pointing opens its panel");
        let (mx, my) = rt.find("site-1-trigger").expect("More");
        rt.pointer_move(mx, my);
        wait(&mut rt, 0.3);
        assert_eq!(
            rt.state.nav.open(),
            Some(1),
            "{style:?}: the panel follows to the next item"
        );
        let (px, py) = rt.find("site-1-link-0").expect("its panel");
        rt.pointer_move(px, py);
        wait(&mut rt, 0.3);
        assert_eq!(
            rt.state.nav.open(),
            Some(1),
            "{style:?}: it stays while the pointer is on it"
        );
        rt.pointer_move(620.0, 470.0);
        wait(&mut rt, 0.3);
        assert_eq!(rt.state.nav.open(), None, "{style:?}: and closes once it has left both");
    }
}

#[test]
fn a_press_pins_a_navigation_panel_and_its_links_go() {
    for (i, style) in Style::ALL.iter().enumerate() {
        let mut rt = runtime(i);
        rt.click("site-0-trigger");
        rt.pointer_move(620.0, 470.0);
        wait(&mut rt, 0.3);
        assert_eq!(rt.state.nav.open(), Some(0), "{style:?}: a press keeps it open");
        rt.click("site-0-link-1");
        assert_eq!(rt.state.went_to.as_deref(), Some("Reference"), "{style:?}: a link goes");
        assert_eq!(rt.state.nav.open(), None, "{style:?}: and closes the panel");
        rt.click("site-0-trigger");
        rt.click_by_role("link", "Pricing");
        assert_eq!(rt.state.nav.open(), None, "{style:?}: a press outside closes it");
        rt.click("site-2");
        assert_eq!(
            rt.state.went_to.as_deref(),
            Some("Pricing"),
            "{style:?}: a plain link goes"
        );
        rt.click("site-0-trigger");
        press(&mut rt, Key::Escape, false);
        assert_eq!(rt.state.nav.open(), None, "{style:?}: Esc closes it");
    }
}

/// The sidebar takes a window's height, so it has a window of its own.
#[derive(Default)]
struct Side {
    page: String,
    folded: bool,
}

static SECTIONS: LazyLock<Vec<AppSidebarSection>> = LazyLock::new(|| {
    vec![
        AppSidebarSection::new(vec![AppSidebarItem::new("home", "Home", &iro_ui::icons::HOME)]),
        AppSidebarSection::new(vec![
            AppSidebarItem::new("team", "Team", &iro_ui::icons::USERS).badge("8"),
        ])
        .title("Workspace"),
    ]
});

fn side_view(s: &Side, _: &mut Cx<Side>) -> El {
    let look = iro_ui::look(Style::ALL[STYLE.get()], &Settings::default());
    let bar = AppSidebar::new("side", &SECTIONS)
        .current(s.page.clone())
        .collapsed(s.folded)
        .on_change_folding(
            |s: &mut Side, id: &str| s.page = id.to_string(),
            |s: &mut Side, f| s.folded = f,
        )
        .build(&*look);
    iro_ui::root(&look, row().h(400.0).child(bar), Vec::new())
}

#[test]
fn a_sidebar_row_goes_to_its_page_and_the_fold_button_folds_it() {
    for (i, style) in Style::ALL.iter().enumerate() {
        STYLE.set(i);
        let env = Env {
            system_dark: false,
            scale: 1.0,
        };
        let mut rt = Runtime::new(Side::default(), side_view, (640.0, 480.0), env);
        rt.frame(0.0);
        rt.click("side-team");
        assert_eq!(rt.state.page, "team", "{style:?}: a row goes to its page");
        rt.click("side-fold");
        assert!(rt.state.folded, "{style:?}: the fold button folds it");
        rt.frame(0.0);
        rt.click("side-home");
        assert_eq!(rt.state.page, "home", "{style:?}: folded, a row still goes");
        rt.click("side-fold");
        assert!(!rt.state.folded, "{style:?}: and it unfolds");
    }
}
