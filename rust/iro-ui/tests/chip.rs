//! `Chip` in a window: a filter chip toggles and says whether it's picked, its × is named and runs its own handler,
//! and a plain chip is no button.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;
use std::sync::Arc;

use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{
    self, Context, ElementId, IntoElement, Render, Role, TestAppContext, Window, div,
};
use iro_ui::{Chip, IroExt};

// ── Types ─────────────────────────────────
struct Chips {
    picked: Rc<Cell<bool>>,
    removed: Rc<Cell<usize>>,
}

impl Render for Chips {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let (picked, removed) = (self.picked.clone(), self.removed.clone());
        div()
            .flex()
            .items_start()
            .gap_4()
            .p_4()
            .child(
                Chip::new("docs", "Documents")
                    .count("128")
                    .selected(self.picked.get())
                    .on_click(move |_, _, _| picked.set(!picked.get())),
            )
            .child(
                Chip::new("travel", "travel")
                    .remove_label("Remove travel")
                    .on_remove(move |_, _, _| removed.set(removed.get() + 1)),
            )
    }
}

// ── Private helpers ───────────────────────
fn part(chip: &'static str, part: &'static str) -> ElementId {
    ElementId::NamedChild(Arc::new(chip.into()), part.into())
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn toggles_and_removes(cx: &mut TestAppContext) {
    let picked = Rc::new(Cell::new(false));
    let removed = Rc::new(Cell::new(0));
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let (picked, removed) = (picked.clone(), removed.clone());
        cx.open_window(Default::default(), |_, cx| {
            cx.new(|_| Chips { picked, removed })
        })
        .unwrap()
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            let docs = window.find(part("docs", "main"));
            assert_eq!(docs.role(), Some(Role::Button));
            assert_eq!(docs.label(), Some("Documents"));
            assert_eq!(docs.checked(), Some(false));
            assert_eq!(
                docs.bounds().size.height,
                cx.tokens().control_sm - gpui::px(2.)
            );

            window.click(part("docs", "main"), cx);
            assert!(picked.get());

            let remove = window.find(part("travel", "remove"));
            assert_eq!(remove.label(), Some("Remove travel"));
            window.click(part("travel", "remove"), cx);
            assert_eq!(removed.get(), 1);
            // A chip without `on_click` has no button of its own.
            assert!(window.try_find(part("travel", "main")).is_none());
        })
        .unwrap()
    });
}
