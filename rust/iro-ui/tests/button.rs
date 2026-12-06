//! `Button` in a window: its role, name and height in each size, a click that runs it, a disabled one that ignores the
//! click, and a toggle's pressed state for screen readers.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use iro_ui::button::Size;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{
    self, AnyWindowHandle, App, Context, IntoElement, Render, Role, TestAppContext, Window, div,
};
use iro_ui::{Button, IroExt};

// ── Types ─────────────────────────────────
/// A row of buttons: one per size, a toggle, and a disabled one, each counting its clicks.
struct Row {
    clicks: Rc<Cell<usize>>,
}

impl Render for Row {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let count = |clicks: &Rc<Cell<usize>>| {
            let clicks = clicks.clone();
            move |_: &_, _: &mut Window, _: &mut App| clicks.set(clicks.get() + 1)
        };
        div()
            .flex()
            .items_start()
            .gap_4()
            .p_4()
            .child(Button::new("small", "Small").size(Size::Small))
            .child(Button::new("save", "Save").on_click(count(&self.clicks)))
            .child(Button::new("large", "Large").size(Size::Large))
            .child(Button::new("loop", "Loop").pressed(true))
            .child(
                Button::new("off", "Off")
                    .disabled(true)
                    .on_click(count(&self.clicks)),
            )
    }
}

// ── Private helpers ───────────────────────
fn open(cx: &mut TestAppContext) -> (AnyWindowHandle, Rc<Cell<usize>>) {
    let clicks = Rc::new(Cell::new(0));
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let clicks = clicks.clone();
        cx.open_window(Default::default(), |_, cx| cx.new(|_| Row { clicks }))
            .unwrap()
    });
    (window.into(), clicks)
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn a_named_button_as_tall_as_its_size(cx: &mut TestAppContext) {
    let (window, _) = open(cx);
    cx.update(|cx| {
        cx.update_window(window, |_, window, cx| {
            window.render_frame(cx);
            let save = window.find("save");
            assert_eq!(save.role(), Some(Role::Button));
            assert_eq!(save.label(), Some("Save"));
            let tokens = cx.tokens();
            for (id, height) in [
                ("small", tokens.control_sm),
                ("save", tokens.control_md),
                ("large", tokens.control_lg),
            ] {
                let bounds = window.find(id).bounds();
                assert_eq!(bounds.size.height, height, "{id}");
                assert!(
                    bounds.size.height >= gpui::px(24.) && bounds.size.width >= gpui::px(24.),
                    "{id}"
                );
            }
        })
        .unwrap()
    });
}

#[gpui::test]
fn a_click_runs_it_and_disabled_ignores_it(cx: &mut TestAppContext) {
    let (window, clicks) = open(cx);
    cx.update(|cx| {
        cx.update_window(window, |_, window, cx| {
            window.render_frame(cx);
            window.click("save", cx);
            assert_eq!(clicks.get(), 1);
            window.click("off", cx);
            assert_eq!(clicks.get(), 1);
            assert_eq!(window.find("off").disabled(), Some(true));
        })
        .unwrap()
    });
}

#[gpui::test]
fn a_toggle_says_it_is_pressed(cx: &mut TestAppContext) {
    let (window, _) = open(cx);
    cx.update(|cx| {
        cx.update_window(window, |_, window, cx| {
            window.render_frame(cx);
            // gpui-base's snapshot reports accesskit's toggled state as `checked`.
            assert_eq!(window.find("loop").checked(), Some(true));
            assert_eq!(window.find("save").checked(), None);
        })
        .unwrap()
    });
}
