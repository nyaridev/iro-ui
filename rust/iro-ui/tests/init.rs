//! `init` sets up gpui-base, so its controls work in a window: a checkbox reports its role and state, and a click flips
//! it.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::base::{Checkbox, CheckboxIndicator, CheckboxState};
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{self, Context, IntoElement, Render, Role, TestAppContext, Window};

// ── Types ─────────────────────────────────
struct Agree(bool);

impl Render for Agree {
    fn render(&mut self, _: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let this = cx.entity().downgrade();
        Checkbox::new("agree")
            .checked(self.0)
            .accessibility_label("Agree")
            .on_change(move |state, _, _, cx| {
                _ = this.update(cx, |this, cx| {
                    this.0 = state == CheckboxState::Checked;
                    cx.notify();
                });
            })
            .child(CheckboxIndicator::new().checked(self.0))
            .child("Agree")
    }
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn base_controls_work_after_init(cx: &mut TestAppContext) {
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        cx.open_window(Default::default(), |_, cx| cx.new(|_| Agree(false)))
            .unwrap()
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            let agree = window.find("agree");
            assert_eq!(agree.role(), Some(Role::CheckBox));
            assert_eq!(agree.label(), Some("Agree"));
            assert_eq!(agree.checked(), Some(false));
            window.click("agree", cx);
            assert_eq!(window.find("agree").checked(), Some(true));
        })
        .unwrap()
    });
}
