//! `Checkbox` and `Switch` in a window: each says its role, name and state, a click sends the next value, an
//! indeterminate box checks, and a disabled one ignores clicks; in gpui-base's `Root`, Tab reaches the first box and
//! Space checks it.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{
    self, Context, IntoElement, KeyDownEvent, KeyUpEvent, Keystroke, Render, Role, TestAppContext,
    Window, div,
};
use iro_ui::{Checkbox, Switch};

// ── Types ─────────────────────────────────
/// The last value each control sent, and how many times anything changed.
#[derive(Default)]
struct Sent {
    backup: Cell<Option<bool>>,
    all: Cell<Option<bool>>,
    notify: Cell<Option<bool>>,
    changes: Cell<usize>,
}

struct Toggles {
    sent: Rc<Sent>,
}

impl Render for Toggles {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let (a, b, c, d, e) = (
            self.sent.clone(),
            self.sent.clone(),
            self.sent.clone(),
            self.sent.clone(),
            self.sent.clone(),
        );
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .child(
                Checkbox::new("backup")
                    .label("Keep a backup copy")
                    .description("Saved next to the original.")
                    .on_change(move |on, _, _| a.backup.set(Some(on))),
            )
            .child(
                Checkbox::new("all")
                    .indeterminate(true)
                    .accessibility_label("All file types")
                    .on_change(move |on, _, _| b.all.set(Some(on))),
            )
            .child(
                Checkbox::new("locked")
                    .label("Locked")
                    .disabled(true)
                    .on_change(move |_, _, _| c.changes.set(c.changes.get() + 1)),
            )
            .child(
                Switch::new("notify")
                    .label("Show notifications")
                    .checked(true)
                    .on_change(move |on, _, _| d.notify.set(Some(on))),
            )
            .child(
                Switch::new("off")
                    .accessibility_label("Off")
                    .disabled(true)
                    .on_change(move |_, _, _| e.changes.set(e.changes.get() + 1)),
            )
    }
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn say_their_state_and_send_the_next(cx: &mut TestAppContext) {
    let sent = Rc::new(Sent::default());
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let sent = sent.clone();
        cx.open_window(Default::default(), |_, cx| cx.new(|_| Toggles { sent }))
            .unwrap()
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            let backup = window.find("backup");
            assert_eq!(backup.role(), Some(Role::CheckBox));
            assert_eq!(backup.label(), Some("Keep a backup copy"));
            assert_eq!(backup.checked(), Some(false));
            window.click("backup", cx);
            assert_eq!(sent.backup.get(), Some(true));

            assert_eq!(window.find("all").label(), Some("All file types"));
            window.click("all", cx);
            assert_eq!(sent.all.get(), Some(true));

            let notify = window.find("notify");
            assert_eq!(notify.role(), Some(Role::Switch));
            assert_eq!(notify.label(), Some("Show notifications"));
            assert_eq!(notify.checked(), Some(true));
            window.click("notify", cx);
            assert_eq!(sent.notify.get(), Some(false));

            window.click("locked", cx);
            window.click("off", cx);
            assert_eq!(sent.changes.get(), 0);
        })
        .unwrap()
    });
}

#[gpui::test]
fn tab_and_space_check_a_box(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let sent = Rc::new(Sent::default());
    let page_sent = sent.clone();
    let (_, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|_| Toggles { sent: page_sent });
        Root::new(page, window, cx)
    });
    cx.run_until_parked();
    cx.simulate_keystrokes("tab");
    // Space checks on its release, so the key goes down and up.
    let space = Keystroke::parse("space").unwrap();
    cx.simulate_event(KeyDownEvent {
        keystroke: space.clone(),
        is_held: false,
        prefer_character_input: false,
    });
    cx.simulate_event(KeyUpEvent { keystroke: space });
    assert_eq!(sent.backup.get(), Some(true));
}
