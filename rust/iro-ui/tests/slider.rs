//! `Slider` in a window: it is a named slider as wide as its column, and a disabled one says so. Dragging, keys and
//! the reported value are gpui-base's, tested there; the value text is tested in `slider.rs`.

// ── Dependencies ──────────────────────────
use iro_ui::Slider;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{self, Context, Entity, IntoElement, Render, Role, TestAppContext, Window, div};
use iro_ui::slider::SliderState;

// ── Types ─────────────────────────────────
struct Sliders {
    volume: Entity<SliderState>,
    locked: Entity<SliderState>,
}

impl Render for Sliders {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .w(gpui::px(320.))
            .child(
                Slider::new(&self.volume)
                    .label("Volume")
                    .marks([50.])
                    .reset_value(70.),
            )
            .child(
                Slider::new(&self.locked)
                    .accessibility_label("Locked")
                    .disabled(true),
            )
    }
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn names_itself_and_reports_its_value(cx: &mut TestAppContext) {
    let window = cx.update(|cx| {
        iro_ui::init(cx);
        cx.open_window(Default::default(), |_, cx| {
            cx.new(|cx| Sliders {
                volume: cx.new(|_| SliderState::new().step(1.).default_value(70.)),
                locked: cx.new(|_| SliderState::new().default_value(10.)),
            })
        })
        .unwrap()
    });
    let (volume, locked) = cx.update(|cx| {
        let view = window.read(cx).unwrap();
        (view.volume.entity_id(), view.locked.entity_id())
    });
    cx.update(|cx| {
        cx.update_window(window.into(), |_, window, cx| {
            window.render_frame(cx);
            let slider = window.find(("slider", volume));
            assert_eq!(slider.role(), Some(Role::Slider));
            assert_eq!(slider.label(), Some("Volume"));
            // As wide as its column: 320 less the 16 px padding on each side.
            assert_eq!(slider.bounds().size.width, gpui::px(288.));

            let locked = window.find(("slider", locked));
            assert_eq!(locked.label(), Some("Locked"));
            assert_eq!(locked.disabled(), Some(true));
        })
        .unwrap()
    });
}
