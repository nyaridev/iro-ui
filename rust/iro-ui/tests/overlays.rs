//! Popover, Menu, ContextMenu, Select, Dialog and the toasts in gpui-base's `Root`: each opens from the keyboard and
//! the mouse, takes focus while open, closes on Escape or a press outside, and gives focus back.

// ── Dependencies ──────────────────────────
use std::cell::{Cell, RefCell};
use std::rc::Rc;
use std::time::Duration;

use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::{TestQueryExt, TestWindowExt};
use iro_ui::gpui::{
    self, Context, KeyDownEvent, KeyUpEvent, Keystroke, Modifiers, MouseButton, MouseDownEvent,
    MouseMoveEvent, MouseUpEvent, Pixels, Point, Role, SharedString, TestAppContext,
    VisualTestContext, Window, div, point, px,
};
use iro_ui::{
    Button, ContextMenu, Dialog, Menu, MenuItem, Popover, Select, SelectOption, Toast, Toaster,
    toast,
};

// ── Private helpers ───────────────────────
/// A press and release at `at`.
fn press(at: Point<Pixels>, cx: &mut VisualTestContext) {
    cx.simulate_event(MouseDownEvent {
        button: MouseButton::Left,
        position: at,
        modifiers: Modifiers::default(),
        click_count: 1,
        first_mouse: false,
    });
    cx.simulate_event(MouseUpEvent {
        button: MouseButton::Left,
        position: at,
        modifiers: Modifiers::default(),
        click_count: 1,
    });
}

/// `key` down and up: a button acts on its release.
fn tap(key: &'static str, cx: &mut VisualTestContext) {
    let keystroke = Keystroke::parse(key).unwrap();
    cx.simulate_event(KeyDownEvent {
        keystroke: keystroke.clone(),
        is_held: false,
        prefer_character_input: false,
    });
    cx.simulate_event(KeyUpEvent { keystroke });
}

/// Opens `view` as the window's root under gpui-base's `Root`.
fn open<V: Render>(
    cx: &mut TestAppContext,
    view: impl FnOnce(&mut Window, &mut Context<V>) -> V + 'static,
) -> &mut VisualTestContext {
    cx.update(iro_ui::init);
    let (_, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|cx| view(window, cx));
        Root::new(page, window, cx)
    });
    cx.run_until_parked();
    cx
}

// ── Popover ───────────────────────────────
struct Pop {
    changes: Rc<RefCell<Vec<bool>>>,
    pressed: Rc<Cell<usize>>,
}

impl Render for Pop {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let (changes, pressed) = (self.changes.clone(), self.pressed.clone());
        div().p_4().child(
            Popover::new("pop", Button::new("open", "Open"))
                .title("Rename")
                .on_open_change(move |open, _, _| changes.borrow_mut().push(open))
                .child(
                    Button::new("inside", "Inside")
                        .on_click(move |_, _, _| pressed.set(pressed.get() + 1)),
                ),
        )
    }
}

/// Enter on the trigger opens it, Tab reaches what's inside, Escape closes it and gives focus back to the trigger,
/// and a press outside closes it.
#[gpui::test]
fn a_popover_opens_from_keys_and_closes(cx: &mut TestAppContext) {
    let (changes, pressed) = (Rc::new(RefCell::new(Vec::new())), Rc::new(Cell::new(0)));
    let (page_changes, page_pressed) = (changes.clone(), pressed.clone());
    let cx = open(cx, move |_, _| Pop {
        changes: page_changes,
        pressed: page_pressed,
    });

    cx.simulate_keystrokes("tab enter");
    assert_eq!(*changes.borrow(), [true]);
    cx.simulate_keystrokes("tab");
    tap("enter", cx);
    assert_eq!(pressed.get(), 1, "Enter belongs to the control inside");
    cx.simulate_keystrokes("escape");
    assert_eq!(*changes.borrow(), [true, false]);
    cx.simulate_keystrokes("enter");
    assert_eq!(
        *changes.borrow(),
        [true, false, true],
        "focus went back to the trigger"
    );

    cx.update(|window, cx| window.draw(cx).clear(cx));
    press(point(px(600.), px(500.)), cx);
    assert_eq!(*changes.borrow(), [true, false, true, false]);
}

// ── Menu ──────────────────────────────────
struct Actions {
    ran: Rc<RefCell<Vec<&'static str>>>,
}

impl Render for Actions {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let item = |label: &'static str| {
            let ran = self.ran.clone();
            MenuItem::new(label, move |_, _| ran.borrow_mut().push(label))
        };
        div().p_4().child(
            Menu::new("more", Button::new("more-trigger", "More"))
                .item(item("Duplicate").shortcut("Ctrl D"))
                .item(item("Export").disabled(true))
                .separator()
                .item(item("Delete").danger(true)),
        )
    }
}

/// Enter opens it; the arrows skip the disabled item and wrap; Enter runs the highlighted item, closes the menu and
/// gives focus back; a letter jumps to an item; a click runs one; the list is a menu of menu items.
#[gpui::test]
fn a_menu_runs_items_from_keys_and_clicks(cx: &mut TestAppContext) {
    let ran = Rc::new(RefCell::new(Vec::new()));
    let page_ran = ran.clone();
    let cx = open(cx, move |_, _| Actions { ran: page_ran });

    cx.simulate_keystrokes("tab enter");
    cx.update(|window, cx| {
        window.render_frame(cx);
        let menus = window.find_all_by_role(Role::Menu);
        assert_eq!(menus.len(), 1);
        assert_eq!(menus[0].focused(), Some(true), "the list takes focus");
        let items = window.find_all_by_role(Role::MenuItem);
        let labels: Vec<_> = items.iter().filter_map(|item| item.label()).collect();
        assert_eq!(labels, ["Duplicate", "Export", "Delete"]);
    });
    cx.simulate_keystrokes("down down enter");
    assert_eq!(*ran.borrow(), ["Delete"], "the disabled Export is skipped");
    cx.simulate_keystrokes("enter down down down enter");
    assert_eq!(
        *ran.borrow(),
        ["Delete", "Duplicate"],
        "back to the trigger, then wrapping"
    );
    cx.simulate_keystrokes("enter d d enter");
    assert_eq!(
        *ran.borrow(),
        ["Delete", "Duplicate", "Delete"],
        "letters find items"
    );

    cx.simulate_keystrokes("enter");
    let bounds = cx.update(|window, cx| {
        window.render_frame(cx);
        window.find_by_label("Duplicate").bounds()
    });
    press(bounds.center(), cx);
    assert_eq!(
        *ran.borrow(),
        ["Delete", "Duplicate", "Delete", "Duplicate"]
    );
}

// ── ContextMenu ───────────────────────────
struct Area {
    ran: Rc<RefCell<Vec<&'static str>>>,
}

impl Render for Area {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let item = |label: &'static str| {
            let ran = self.ran.clone();
            MenuItem::new(label, move |_, _| ran.borrow_mut().push(label))
        };
        div().p_4().child(
            ContextMenu::new("file")
                .item(item("Open"))
                .separator()
                .item(item("Delete").danger(true))
                .child(
                    div()
                        .w(px(240.))
                        .h(px(80.))
                        .child(Button::new("card", "Card")),
                ),
        )
    }
}

/// A right-click opens it at the pointer, sliding into place; the keys run an item; Shift+F10 opens it from the focused
/// child, and Escape closes it and gives focus back, its fading copy taking no clicks.
#[gpui::test]
fn a_context_menu_opens_at_the_pointer(cx: &mut TestAppContext) {
    let ran = Rc::new(RefCell::new(Vec::new()));
    let page_ran = ran.clone();
    let cx = open(cx, move |_, _| Area { ran: page_ran });

    let at = point(px(120.), px(70.));
    cx.simulate_event(MouseDownEvent {
        button: MouseButton::Right,
        position: at,
        modifiers: Modifiers::default(),
        click_count: 1,
        first_mouse: false,
    });
    let corner = |cx: &mut VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            window.render_frame(cx);
            window.find_all_by_role(Role::Menu)[0].bounds().origin
        })
    };
    let start = corner(cx);
    cx.executor().advance_clock(Duration::from_secs(1));
    let end = corner(cx);
    assert!(start.y < end.y, "it slides down into place from {start:?}");
    assert!(
        (end.x - at.x).abs() < px(1.) && end.y >= at.y,
        "{end:?} opens at {at:?}"
    );
    cx.simulate_keystrokes("down enter");
    assert_eq!(*ran.borrow(), ["Open"]);

    cx.simulate_keystrokes("tab shift-f10");
    let open = cx.update(|window, cx| {
        window.render_frame(cx);
        assert_eq!(window.find_all_by_role(Role::Menu).len(), 1);
        window.find_by_label("Open").bounds().center()
    });
    cx.simulate_keystrokes("escape");
    cx.update(|window, cx| {
        window.render_frame(cx);
        assert!(window.find_all_by_role(Role::Menu).is_empty());
        assert_eq!(window.find_by_label("Card").focused(), Some(true));
    });
    press(open, cx);
    assert_eq!(*ran.borrow(), ["Open"], "the fading copy takes no clicks");
}

// ── Select ────────────────────────────────
struct Fonts {
    value: Rc<RefCell<SharedString>>,
}

impl Render for Fonts {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let value = self.value.clone();
        div().p_4().w(px(240.)).child(
            Select::new("font")
                .accessibility_label("Font")
                .options([
                    SelectOption::new("sans", "Sans serif"),
                    SelectOption::new("serif", "Serif").disabled(true),
                    SelectOption::new("mono", "Monospace"),
                    SelectOption::new("rounded", "Rounded"),
                ])
                .value(self.value.borrow().clone())
                .on_change(move |picked, _, _| *value.borrow_mut() = picked),
        )
    }
}

#[gpui::test]
fn a_select_filters_and_picks_from_keys_and_clicks(cx: &mut TestAppContext) {
    let value = Rc::new(RefCell::new(SharedString::from("mono")));
    let page_value = value.clone();
    let cx = open(cx, move |_, _| Fonts { value: page_value });
    let combobox = |cx: &mut VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            window.find_by_label("Font")
        })
    };
    let options = |cx: &mut VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            let rows = window.find_all_by_role(Role::ListBoxOption);
            rows.iter()
                .filter_map(|row| row.label().map(str::to_string))
                .collect::<Vec<_>>()
        })
    };

    cx.simulate_keystrokes("tab");
    let field = combobox(cx);
    assert_eq!(field.role(), Some(Role::ComboBox));
    assert_eq!(field.expanded(), Some(false));
    assert_eq!(field.value(), Some("Monospace"));

    cx.simulate_input("rou");
    assert_eq!(combobox(cx).expanded(), Some(true), "typing opens it");
    assert_eq!(
        options(cx),
        ["Rounded"],
        "and replaces the label Tab selected"
    );
    cx.simulate_keystrokes("enter");
    assert_eq!(
        &*value.borrow().clone(),
        "rounded",
        "Enter picks the first match"
    );
    assert_eq!(combobox(cx).expanded(), Some(false), "picking closes it");

    cx.simulate_keystrokes("down");
    assert_eq!(combobox(cx).expanded(), Some(true), "Down opens it");
    assert_eq!(options(cx), ["Sans serif", "Serif", "Monospace", "Rounded"]);
    cx.simulate_keystrokes("down enter");
    assert_eq!(
        &*value.borrow().clone(),
        "sans",
        "from the picked option, wrapping"
    );

    cx.simulate_keystrokes("down down enter");
    assert_eq!(
        &*value.borrow().clone(),
        "mono",
        "the disabled Serif is skipped"
    );
    cx.simulate_input("sans");
    assert_eq!(
        options(cx),
        ["Sans serif"],
        "after a pick, typing replaces the label"
    );
    cx.simulate_keystrokes("escape");
    assert_eq!(
        combobox(cx).value(),
        Some("Monospace"),
        "Escape keeps the pick"
    );

    cx.simulate_keystrokes("down escape");
    assert_eq!(combobox(cx).expanded(), Some(false), "Escape closes it");
    assert_eq!(&*value.borrow().clone(), "mono");

    press(combobox(cx).bounds().center(), cx);
    assert_eq!(combobox(cx).expanded(), Some(true), "a click opens it");
    let rounded = cx.update(|window, cx| {
        window.render_frame(cx);
        window.find_by_label("Rounded").bounds()
    });
    press(rounded.center(), cx);
    assert_eq!(
        &*value.borrow().clone(),
        "rounded",
        "a click on an option picks it"
    );
    assert_eq!(combobox(cx).expanded(), Some(false));
}

// ── Dialog ────────────────────────────────
struct Export {
    open: bool,
}

impl Render for Export {
    fn render(&mut self, _: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let view = cx.entity();
        let set = move |open: bool| {
            let view = view.clone();
            move |cx: &mut gpui::App| {
                view.update(cx, |page, cx| (page.open, _) = (open, cx.notify()))
            }
        };
        let (show, change) = (set(true), set(false));
        div()
            .p_4()
            .child(Button::new("show", "Show").on_click(move |_, _, cx| show(cx)))
            .child(
                Dialog::new("export")
                    .open(self.open)
                    .on_open_change({
                        let view = cx.entity();
                        move |open, _, cx| {
                            view.update(cx, |page, cx| (page.open, _) = (open, cx.notify()))
                        }
                    })
                    .title("Export")
                    .child(
                        Select::new("kind")
                            .accessibility_label("Save as")
                            .options([
                                SelectOption::new("pdf", "PDF"),
                                SelectOption::new("docx", "Word document"),
                            ])
                            .value("pdf"),
                    )
                    .footer(Button::new("done", "Done").on_click(move |_, _, cx| change(cx))),
            )
    }
}

#[gpui::test]
fn a_dialog_takes_focus_keeps_enter_and_gives_focus_back(cx: &mut TestAppContext) {
    let cx = open(cx, |_, _| Export { open: false });
    let frame = |cx: &mut VisualTestContext| {
        cx.run_until_parked();
        cx.update(|window, cx| window.render_frame(cx));
        cx.run_until_parked();
        cx.update(|window, cx| window.render_frame(cx));
    };
    let shown = |cx: &mut VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            window.find_all_by_role(Role::Dialog).len()
        })
    };
    let focused = |label: &'static str, cx: &mut VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            window.find_by_label(label).focused()
        })
    };

    cx.simulate_keystrokes("tab");
    tap("enter", cx);
    frame(cx);
    assert_eq!(shown(cx), 1, "the button opens it");
    assert_eq!(
        focused("Close", cx),
        Some(true),
        "its first control takes focus"
    );

    cx.simulate_keystrokes("tab enter");
    frame(cx);
    assert_eq!(shown(cx), 1, "Enter in a control doesn't close it");
    let expanded = cx.update(|window, cx| {
        window.render_frame(cx);
        window.find_by_label("Save as").expanded()
    });
    assert_eq!(expanded, Some(true), "the Select inside opens");
    cx.simulate_keystrokes("escape");
    frame(cx);
    assert_eq!(shown(cx), 1, "Escape closes the Select's list first");

    cx.simulate_keystrokes("escape");
    frame(cx);
    assert_eq!(shown(cx), 0, "then the dialog");
    assert_eq!(
        focused("Show", cx),
        Some(true),
        "focus goes back to the button"
    );

    let show = cx.update(|window, cx| {
        window.render_frame(cx);
        window.find_by_label("Show").bounds()
    });
    press(show.center(), cx);
    frame(cx);
    assert_eq!(shown(cx), 1);
    press(point(px(2.), px(2.)), cx);
    frame(cx);
    assert_eq!(shown(cx), 0, "a press on the backdrop closes it");
}

// ── Toasts ────────────────────────────────
struct Toasts {
    retried: Rc<Cell<usize>>,
    offset: Pixels,
}

impl Render for Toasts {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let retried = self.retried.clone();
        div()
            .size_full()
            .p_4()
            .child(Button::new("save", "Save").on_click(|_, _, cx| {
                toast(Toast::new("Saved").tone(iro_ui::toast::Tone::Success), cx);
            }))
            .child(Button::new("fail", "Fail").on_click(move |_, _, cx| {
                let retried = retried.clone();
                toast(
                    Toast::new("Upload failed")
                        .tone(iro_ui::toast::Tone::Danger)
                        .action("Retry", move |_, _| retried.set(retried.get() + 1)),
                    cx,
                );
            }))
            .child(Toaster::new().offset(self.offset))
    }
}

#[gpui::test]
fn toasts_close_on_time_unless_hovered_and_run_their_action(cx: &mut TestAppContext) {
    let retried = Rc::new(Cell::new(0));
    let page_retried = retried.clone();
    let cx = open(cx, move |_, _| Toasts {
        retried: page_retried,
        offset: px(0.),
    });
    let shown = |cx: &mut VisualTestContext| {
        cx.run_until_parked();
        cx.update(|window, cx| {
            window.render_frame(cx);
            window
                .find_all_by_role(Role::Alert)
                .iter()
                .filter_map(|card| card.label().map(str::to_string))
                .collect::<Vec<_>>()
        })
    };
    let wait = |ms: u64, cx: &mut VisualTestContext| {
        cx.executor().advance_clock(Duration::from_millis(ms));
        cx.run_until_parked();
        cx.update(|window, cx| window.render_frame(cx));
    };
    let center = |label: &'static str, cx: &mut VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            window.find_by_label(label).bounds().center()
        })
    };

    press(center("Save", cx), cx);
    assert_eq!(shown(cx), ["Saved"]);
    wait(3000, cx);
    assert_eq!(shown(cx), ["Saved"], "it stays 3.8 s");
    wait(1200, cx);
    assert!(shown(cx).is_empty(), "then closes on its own");

    press(center("Fail", cx), cx);
    let card = center("Upload failed", cx);
    cx.simulate_event(MouseMoveEvent {
        position: card,
        pressed_button: None,
        modifiers: Modifiers::default(),
    });
    wait(9000, cx);
    assert_eq!(shown(cx), ["Upload failed"], "the pointer on it holds it");
    press(center("Retry", cx), cx);
    assert_eq!(retried.get(), 1, "its action runs");
    press(center("Dismiss", cx), cx);
    assert!(shown(cx).is_empty(), "the × closes it");

    for _ in 0..6 {
        press(center("Save", cx), cx);
    }
    assert_eq!(shown(cx).len(), 4, "four at a time");
}

#[gpui::test]
fn an_offset_moves_the_toasts_in_from_the_corner(cx: &mut TestAppContext) {
    let place = |offset: f32, cx: &mut TestAppContext| {
        let cx = open(cx, move |_, _| Toasts {
            retried: Rc::new(Cell::new(0)),
            offset: px(offset),
        });
        let save = cx.update(|window, cx| {
            window.render_frame(cx);
            window.find_by_label("Save").bounds().center()
        });
        press(save, cx);
        cx.run_until_parked();
        cx.update(|window, cx| {
            window.render_frame(cx);
            // Toasts show in every window, so the first window's is here too: the corner is the lowest card's.
            let viewport = window.viewport_size();
            let nearest = |gap: Pixels, edge: Pixels| if edge < gap { edge } else { gap };
            window
                .find_all_by_role(Role::Alert)
                .iter()
                .map(|card| card.bounds())
                .fold((viewport.width, viewport.height), |(side, bottom), card| {
                    (
                        nearest(side, viewport.width - card.right()),
                        nearest(bottom, viewport.height - card.bottom()),
                    )
                })
        })
    };
    let (side, bottom) = place(0., cx);
    let (side_in, bottom_in) = place(30., cx);
    assert_eq!(side_in - side, px(30.), "kami's corner is on the right");
    assert_eq!(bottom_in - bottom, px(30.));
}
