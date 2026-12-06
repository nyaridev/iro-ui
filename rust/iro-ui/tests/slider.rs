//! `Slider` in a window: it is a named slider as wide as its column and a disabled one says so; in gpui-base's `Root`,
//! Tab reaches it, an arrow steps it, a press on the track moves it there and a double click resets it; a typed value
//! commits on Enter and not on Escape, and a number box's arrows step it. The value text is tested in `slider.rs`.

// ── Dependencies ──────────────────────────
use std::cell::RefCell;
use std::rc::Rc;

use iro_ui::Slider;
use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{
    self, Context, ElementId, Entity, IntoElement, Modifiers, MouseButton, MouseDownEvent,
    MouseUpEvent, Render, Role, TestAppContext, Window, div, point,
};
use iro_ui::slider::{SliderEvent, SliderState};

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

/// A page with one slider in gpui-base's `Root`, which gives the window Tab.
struct Volume {
    state: Entity<SliderState>,
}

impl Render for Volume {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .p_4()
            .w(gpui::px(320.))
            .child(Slider::new(&self.state).label("Volume").reset_value(70.))
    }
}

/// Tab reaches the slider and an arrow steps it; a press on the track moves it there; a double click resets it,
/// each sending `Change` then one `Release`.
#[gpui::test]
fn takes_tab_presses_and_resets(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let state = cx.new(|_| SliderState::new().step(1.).default_value(70.));
    let events = Rc::new(RefCell::new(Vec::new()));
    cx.update(|cx| {
        let events = events.clone();
        cx.subscribe(&state, move |_, event: &SliderEvent, _| {
            events.borrow_mut().push(match event {
                SliderEvent::Change(value) => ("change", value.end()),
                SliderEvent::Release(value) => ("release", value.end()),
            })
        })
        .detach();
    });
    let page_state = state.clone();
    let (_, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|_| Volume { state: page_state });
        Root::new(page, window, cx)
    });
    let take = || std::mem::take(&mut *events.borrow_mut());

    cx.run_until_parked();
    cx.simulate_keystrokes("tab right");
    assert_eq!(take(), [("change", 71.), ("release", 71.)]);

    // The track's bar is the middle of the 20 px control at the slider's bottom.
    let id = state.entity_id();
    let bounds = cx.update(|window, cx| {
        window.render_frame(cx);
        window.find(("slider", id)).bounds()
    });
    let y = bounds.bottom() - gpui::px(10.);
    let at = |fraction: f32| point(bounds.left() + bounds.size.width * fraction, y);
    let press = |cx: &mut gpui::VisualTestContext, x, click_count| {
        cx.simulate_event(MouseDownEvent {
            button: MouseButton::Left,
            position: x,
            modifiers: Modifiers::default(),
            click_count,
            first_mouse: false,
        });
        cx.simulate_event(MouseUpEvent {
            button: MouseButton::Left,
            position: x,
            modifiers: Modifiers::default(),
            click_count,
        });
    };

    press(cx, at(0.5), 1);
    assert_eq!(take(), [("change", 50.), ("release", 50.)]);

    press(cx, at(0.25), 1);
    press(cx, at(0.25), 2);
    assert_eq!(
        take(),
        [
            ("change", 25.),
            ("release", 25.),
            ("change", 70.),
            ("release", 70.),
        ]
    );
    assert_eq!(state.read_with(cx, |state, _| state.value().end()), 70.);
}

/// A page with a labelled slider and one with a number box, in gpui-base's `Root`.
struct Typed {
    volume: Entity<SliderState>,
    strength: Entity<SliderState>,
}

impl Render for Typed {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .w(gpui::px(320.))
            .child(Slider::new(&self.volume).label("Volume"))
            .child(Slider::new(&self.strength).label("Strength").field(true))
    }
}

/// Clicking the value opens a box: Enter commits what's typed, snapped to the step, with one `Change` and one
/// `Release`; Escape leaves the value as it was.
#[gpui::test]
fn takes_a_typed_value(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let volume = cx.new(|_| SliderState::new().step(5.).default_value(70.));
    let strength = cx.new(|_| {
        SliderState::new()
            .min(1.)
            .max(15.)
            .step(0.5)
            .default_value(5.5)
    });
    let events = Rc::new(RefCell::new(Vec::new()));
    cx.update(|cx| {
        let events = events.clone();
        cx.subscribe(&volume, move |_, event: &SliderEvent, _| {
            events.borrow_mut().push(match event {
                SliderEvent::Change(value) => ("change", value.end()),
                SliderEvent::Release(value) => ("release", value.end()),
            })
        })
        .detach();
    });
    let page = (volume.clone(), strength.clone());
    let (_, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|_| Typed {
            volume: page.0,
            strength: page.1,
        });
        Root::new(page, window, cx)
    });
    let take = || std::mem::take(&mut *events.borrow_mut());
    let value_id = ElementId::NamedChild(
        ElementId::NamedInteger("iro-slider".into(), volume.entity_id().as_u64()).into(),
        "value".into(),
    );
    cx.run_until_parked();

    cx.update(|window, cx| {
        window.render_frame(cx);
        assert_eq!(
            window.find(value_id.clone()).label(),
            Some("70, click to type a value")
        );
        window.click(value_id.clone(), cx);
    });
    cx.run_until_parked();
    cx.simulate_input("42");
    cx.simulate_keystrokes("enter");
    assert_eq!(take(), [("change", 40.), ("release", 40.)]);

    cx.update(|window, cx| {
        window.render_frame(cx);
        window.click(value_id.clone(), cx);
    });
    cx.run_until_parked();
    cx.simulate_input("90");
    cx.simulate_keystrokes("escape");
    cx.run_until_parked();
    assert_eq!(take(), []);
    assert_eq!(volume.read_with(cx, |state, _| state.value().end()), 40.);
}

/// A page with one slider whose value is a number box.
struct Boxed {
    state: Entity<SliderState>,
}

impl Render for Boxed {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .p_4()
            .w(gpui::px(320.))
            .child(Slider::new(&self.state).label("Strength").field(true))
    }
}

/// Tab reaches the number box first; its arrow keys step the slider and stop at its limits.
#[gpui::test]
fn its_number_box_steps_it(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let state = cx.new(|_| {
        SliderState::new()
            .min(1.)
            .max(6.)
            .step(0.5)
            .default_value(5.)
    });
    let page_state = state.clone();
    let (_, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|_| Boxed { state: page_state });
        Root::new(page, window, cx)
    });
    cx.run_until_parked();
    cx.simulate_keystrokes("tab up");
    assert_eq!(state.read_with(cx, |state, _| state.value().end()), 5.5);
    cx.simulate_keystrokes("up up up");
    assert_eq!(state.read_with(cx, |state, _| state.value().end()), 6.);
    cx.simulate_keystrokes("down");
    assert_eq!(state.read_with(cx, |state, _| state.value().end()), 5.5);
}
