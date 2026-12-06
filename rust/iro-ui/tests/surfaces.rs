//! R5's surfaces drawn together in a window (the test harness finds only gpui-base's controls, so roles on plain
//! elements aren't checked here), and a loading button ignores clicks.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{self, Context, IntoElement, Render, TestAppContext, Window, div, px};
use iro_ui::notice::Tone;
use iro_ui::{Button, Divider, EmptyState, IconName, Kbd, Notice, Panel, SectionTitle, Spinner};

// ── Types ─────────────────────────────────
struct Page {
    clicks: Rc<Cell<usize>>,
}

impl Render for Page {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let clicks = self.clicks.clone();
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .child(
                Panel::new()
                    .child(SectionTitle::new("History").icon(IconName::Info))
                    .child(Divider::new())
                    .child(Kbd::new("Ctrl")),
            )
            .child(
                Notice::new("sync")
                    .tone(Tone::Danger)
                    .title("Sync stopped")
                    .child("The log has the reason."),
            )
            .child(Notice::new("pick").child("Pick a folder."))
            .child(Spinner::new().label("Loading"))
            .child(EmptyState::new("No files yet").icon(IconName::Inbox))
            .child(
                Button::new("save", "Save")
                    .loading(true)
                    .on_click(move |_, _, _| clicks.set(clicks.get() + 1)),
            )
    }
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn draws_and_loading_ignores_clicks(cx: &mut TestAppContext) {
    let clicks = Rc::new(Cell::new(0));
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let clicks = clicks.clone();
        cx.open_window(Default::default(), |_, cx| cx.new(|_| Page { clicks }))
            .unwrap()
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            assert!(window.find("save").bounds().size.height >= px(24.));
            window.click("save", cx);
            assert_eq!(clicks.get(), 0, "a loading button is disabled");
        })
        .unwrap()
    });
}
