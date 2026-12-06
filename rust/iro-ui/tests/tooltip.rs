//! `Tooltip` in a window with gpui-base's `Root`: hovering the trigger past the delay draws the popup, and the trigger
//! still takes clicks through the tooltip's wrapper. (The harness finds only gpui-base's controls, so the popup itself
//! is checked in the Lab's hover captures.)

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;
use std::time::Duration;

use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{self, Context, IntoElement, Render, TestAppContext, Window, div};
use iro_ui::{Button, IconButton, IconName, Tooltip};

// ── Types ─────────────────────────────────
struct Page {
    clicks: Rc<Cell<usize>>,
}

impl Render for Page {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let clicks = self.clicks.clone();
        div()
            .flex()
            .gap_4()
            .p_16()
            .child(
                Tooltip::new("tip", "Unload models").child(
                    Button::new("unload", "Unload")
                        .on_click(move |_, _, _| clicks.set(clicks.get() + 1)),
                ),
            )
            .child(IconButton::new("add", IconName::Plus, "Add").shortcut("Ctrl N"))
    }
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn hovers_past_the_delay_and_still_clicks(cx: &mut TestAppContext) {
    let clicks = Rc::new(Cell::new(0));
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let clicks = clicks.clone();
        cx.open_window(Default::default(), |window, cx| {
            let page = cx.new(|_| Page { clicks });
            cx.new(|cx| Root::new(page, window, cx))
        })
        .unwrap()
    });
    let frame = |cx: &mut TestAppContext, act: &dyn Fn(&mut Window, &mut gpui::App)| {
        cx.update(|cx| {
            cx.update_window(window.into(), |_, window, cx| {
                window.render_frame(cx);
                act(window, cx);
            })
            .unwrap()
        })
    };
    for trigger in ["unload", "add"] {
        frame(cx, &|window, cx| window.hover(trigger, cx));
        cx.executor().advance_clock(Duration::from_millis(600));
        cx.run_until_parked();
        frame(cx, &|_, _| {});
    }
    frame(cx, &|window, cx| window.click("unload", cx));
    assert_eq!(clicks.get(), 1);
}
