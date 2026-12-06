//! `RadioGroup` and `Segmented` in a window: each option is a named radio that says whether it's picked, a click
//! sends its value, a disabled option ignores clicks, and an icon-only segment is named by its title.

// ── Dependencies ──────────────────────────
use std::cell::RefCell;
use std::rc::Rc;
use std::sync::Arc;

use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{
    self, Context, ElementId, IntoElement, Render, Role, SharedString, TestAppContext, Window, div,
};
use iro_ui::{IconName, RadioGroup, RadioOption, Segmented, SegmentedOption};

// ── Types ─────────────────────────────────
struct Choices {
    sent: Rc<RefCell<Vec<SharedString>>>,
}

impl Render for Choices {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        let (plan, layout) = (self.sent.clone(), self.sent.clone());
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .child(
                RadioGroup::new("plan")
                    .accessibility_label("Plan")
                    .value("team")
                    .options([
                        RadioOption::new("free", "Free").description("One project."),
                        RadioOption::new("team", "Team"),
                        RadioOption::new("enterprise", "Enterprise").disabled(true),
                    ])
                    .on_change(move |value, _, _| plan.borrow_mut().push(value.clone())),
            )
            .child(
                Segmented::new("layout")
                    .value("rows")
                    .options([
                        SegmentedOption::new("rows")
                            .icon(IconName::Rows)
                            .title("Rows"),
                        SegmentedOption::new("grid").label("Grid"),
                    ])
                    .on_change(move |value, _, _| layout.borrow_mut().push(value.clone())),
            )
    }
}

// ── Private helpers ───────────────────────
fn option(group: &'static str, value: &'static str) -> ElementId {
    ElementId::NamedChild(Arc::new(group.into()), value.into())
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn options_say_their_state_and_send_their_value(cx: &mut TestAppContext) {
    let sent = Rc::new(RefCell::new(Vec::new()));
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        let sent = sent.clone();
        cx.open_window(Default::default(), |_, cx| cx.new(|_| Choices { sent }))
            .unwrap()
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            let free = window.find(option("plan", "free"));
            assert_eq!(free.role(), Some(Role::RadioButton));
            assert_eq!(free.label(), Some("Free"));
            assert_eq!(free.checked(), Some(false));
            assert_eq!(window.find(option("plan", "team")).checked(), Some(true));
            window.click(option("plan", "free"), cx);
            window.click(option("plan", "enterprise"), cx);

            let rows = window.find(option("layout", "rows"));
            assert_eq!(rows.role(), Some(Role::RadioButton));
            assert_eq!(rows.label(), Some("Rows"));
            assert_eq!(rows.checked(), Some(true));
            window.click(option("layout", "grid"), cx);
        })
        .unwrap()
    });
    assert_eq!(*sent.borrow(), ["free", "grid"]);
}
