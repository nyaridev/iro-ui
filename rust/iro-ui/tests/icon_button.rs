//! `IconButton` in a window: its label is its name, each size is square and at least 24 px, a click runs it, and an
//! active one says it's on.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{self, Context, IntoElement, Render, Role, TestAppContext, Window, div, px};
use iro_ui::icon_button::Size;
use iro_ui::{IconButton, IconName};

// ── Types ─────────────────────────────────
struct Toolbar {
    clicks: Rc<Cell<usize>>,
}

impl Render for Toolbar {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let clicks = self.clicks.clone();
        div()
            .flex()
            .items_start()
            .gap_4()
            .p_4()
            .child(IconButton::new("close", IconName::Close, "Close").size(Size::ExtraSmall))
            .child(IconButton::new("add", IconName::Plus, "Add").size(Size::Small))
            .child(
                IconButton::new("compare", IconName::Compare, "Compare")
                    .active(true)
                    .on_click(move |_, _, _| clicks.set(clicks.get() + 1)),
            )
            .child(IconButton::new("settings", IconName::Settings, "Settings").size(Size::Large))
    }
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn named_square_and_clickable(cx: &mut TestAppContext) {
    let clicks = Rc::new(Cell::new(0));
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let clicks = clicks.clone();
        cx.open_window(Default::default(), |_, cx| cx.new(|_| Toolbar { clicks }))
            .unwrap()
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            let compare = window.find("compare");
            assert_eq!(compare.role(), Some(Role::Button));
            assert_eq!(compare.label(), Some("Compare"));
            assert_eq!(compare.checked(), Some(true));
            for id in ["close", "add", "compare", "settings"] {
                let size = window.find(id).bounds().size;
                assert_eq!(size.width, size.height, "{id}");
                assert!(size.width >= px(24.), "{id}");
            }
            window.click("compare", cx);
            assert_eq!(clicks.get(), 1);
        })
        .unwrap()
    });
}
