//! `TextField`, `TextArea` and `NumberField` in gpui-base's `Root`: each is named, Tab reaches it and the keyboard
//! edits it; the clear button runs its handler; a text area takes lines and grows; a number field steps within its
//! limits; and giving the state its look every frame doesn't keep redrawing the window.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use iro_ui::gpui::Focusable;
use iro_ui::gpui::base::Root;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::test::TestWindowExt;
use iro_ui::gpui::{
    self, Context, ElementId, Entity, IntoElement, Modifiers, MouseButton, MouseDownEvent,
    MouseUpEvent, Render, Role, TestAppContext, Window, div, point,
};
use iro_ui::text_area::TextareaState;
use iro_ui::text_field::InputState;
use iro_ui::{NumberField, TextArea, TextField};

// ── Types ─────────────────────────────────
struct Fields {
    name: Entity<InputState>,
    locked: Entity<InputState>,
    cleared: Rc<Cell<usize>>,
    renders: Rc<Cell<usize>>,
}

impl Render for Fields {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        self.renders.set(self.renders.get() + 1);
        let cleared = self.cleared.clone();
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .w(gpui::px(320.))
            .child(
                TextField::new(&self.name)
                    .accessibility_label("Name")
                    .on_clear(move |_, _| cleared.set(cleared.get() + 1)),
            )
            .child(
                TextField::new(&self.locked)
                    .accessibility_label("Locked")
                    .disabled(true),
            )
    }
}

// ── Private helpers ───────────────────────
fn frame(state: &Entity<InputState>) -> ElementId {
    ElementId::NamedInteger("iro-text-field".into(), state.entity_id().as_u64())
}

// ── Tests ─────────────────────────────────
#[gpui::test]
fn names_itself_takes_typing_and_clears(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let (cleared, renders) = (Rc::new(Cell::new(0)), Rc::new(Cell::new(0)));
    let (page_cleared, page_renders) = (cleared.clone(), renders.clone());
    let (fields, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|cx| Fields {
            name: cx.new(|cx| InputState::new(window, cx).placeholder("Your name")),
            locked: cx.new(|cx| InputState::new(window, cx).default_value("Fixed")),
            cleared: page_cleared,
            renders: page_renders,
        });
        Root::new(page, window, cx)
    });
    let page = fields.read_with(cx, |root, _| {
        root.view().clone().downcast::<Fields>().unwrap()
    });
    let (name, locked) = page.read_with(cx, |page, _| (page.name.clone(), page.locked.clone()));
    cx.run_until_parked();

    // Setting the editor's style, name and `disabled` each frame must not ask for another frame.
    let settled = renders.get();
    cx.run_until_parked();
    assert_eq!(renders.get(), settled);

    cx.update(|window, cx| {
        window.render_frame(cx);
        let field = window.find(frame(&name));
        assert_eq!(field.role(), Some(Role::TextInput));
        assert_eq!(field.label(), Some("Name"));
        // gpui-base's editor doesn't say it's disabled (its accessibility has no such fact): only that it ignores typing.
        assert_eq!(window.find(frame(&locked)).label(), Some("Locked"));
    });

    cx.simulate_keystrokes("tab");
    cx.simulate_input("Ada");
    assert_eq!(name.read_with(cx, |name, _| name.value()), "Ada");
    // The disabled field takes nothing, even when focus is put on it.
    cx.update(|window, cx| locked.update(cx, |locked, cx| locked.focus(window, cx)));
    cx.simulate_input("X");
    assert_eq!(locked.read_with(cx, |locked, _| locked.value()), "Fixed");

    // The clear button shows once there's text.
    cx.update(|window, cx| {
        window.render_frame(cx);
        let clear =
            ElementId::NamedInteger("iro-text-field-clear".into(), name.entity_id().as_u64());
        assert_eq!(window.find(clear.clone()).label(), Some("Clear"));
        window.click(clear, cx);
    });
    assert_eq!(cleared.get(), 1);
}

/// A page with a text area and a field after it.
struct Notes {
    state: Entity<TextareaState>,
    next: Entity<InputState>,
}

impl Render for Notes {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .p_4()
            .w(gpui::px(320.))
            .child(TextArea::new(&self.state).accessibility_label("Notes"))
            .child(TextField::new(&self.next).accessibility_label("Next"))
    }
}

/// A text area is a named multi-line box; Enter starts a line, and it grows with its lines.
#[gpui::test]
fn a_text_area_takes_lines_and_grows(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let (root, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|cx| Notes {
            state: cx.new(|cx| TextareaState::new(window, cx)),
            next: cx.new(|cx| InputState::new(window, cx)),
        });
        Root::new(page, window, cx)
    });
    let page = root.read_with(cx, |root, _| {
        root.view().clone().downcast::<Notes>().unwrap()
    });
    let state = page.read_with(cx, |page, _| page.state.clone());
    let id = ElementId::NamedInteger("iro-text-area".into(), state.entity_id().as_u64());
    cx.run_until_parked();
    let height = |cx: &mut gpui::VisualTestContext| {
        cx.update(|window, cx| {
            window.render_frame(cx);
            window.find(id.clone()).bounds().size.height
        })
    };
    let empty = height(cx);
    cx.update(|window, _| {
        let field = window.find(id.clone());
        assert_eq!(field.role(), Some(Role::MultilineTextInput));
        assert_eq!(field.label(), Some("Notes"));
    });

    cx.simulate_keystrokes("tab");
    cx.simulate_input("one");
    for line in ["two", "three", "four", "five", "six"] {
        cx.simulate_keystrokes("enter");
        cx.simulate_input(line);
    }
    cx.run_until_parked();
    assert_eq!(
        state.read_with(cx, |state, _| state.value()),
        "one\ntwo\nthree\nfour\nfive\nsix"
    );
    assert!(
        height(cx) > empty,
        "six lines should be taller than the least height"
    );

    // Tab leaves the text area rather than indenting.
    cx.simulate_keystrokes("tab");
    assert!(!state.read_with(cx, |state, _| state.value()).contains('\t'));
    assert!(!cx.update(|window, cx| state.read(cx).focus_handle(cx).is_focused(window)));
}

/// A page with a quantity from 1 to 3 and a disabled number.
struct Numbers {
    quantity: Entity<InputState>,
    locked: Entity<InputState>,
}

impl Render for Numbers {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .flex()
            .flex_col()
            .gap_4()
            .p_4()
            .child(NumberField::new(&self.quantity).accessibility_label("Quantity"))
            .child(
                NumberField::new(&self.locked)
                    .accessibility_label("Locked")
                    .disabled(true),
            )
    }
}

/// A number field is a named spin button; Up and Down step it and stop at its limits, a stepper click steps it, and
/// a disabled one ignores clicks.
#[gpui::test]
fn a_number_field_steps_within_its_limits(cx: &mut TestAppContext) {
    cx.update(iro_ui::init);
    let (root, cx) = cx.add_window_view(|window, cx| {
        let page = cx.new(|cx| Numbers {
            quantity: cx.new(|cx| {
                InputState::new(window, cx)
                    .default_value("2")
                    .min(1.)
                    .max(3.)
                    .step(1.)
            }),
            locked: cx.new(|cx| InputState::new(window, cx).default_value("8").step(1.)),
        });
        Root::new(page, window, cx)
    });
    let page = root.read_with(cx, |root, _| {
        root.view().clone().downcast::<Numbers>().unwrap()
    });
    let (quantity, locked) =
        page.read_with(cx, |page, _| (page.quantity.clone(), page.locked.clone()));
    let value = |state: &Entity<InputState>, cx: &mut gpui::VisualTestContext| {
        state.read_with(cx, |state, _| state.value().to_string())
    };
    cx.run_until_parked();
    cx.update(|window, _| {
        let field = window.find(("number-input", quantity.entity_id()));
        assert_eq!(field.role(), Some(Role::SpinButton));
        assert_eq!(field.label(), Some("Quantity"));
    });

    cx.simulate_keystrokes("tab up");
    assert_eq!(value(&quantity, cx), "3");
    cx.simulate_keystrokes("up");
    assert_eq!(value(&quantity, cx), "3", "stops at the most");
    cx.simulate_keystrokes("down down down");
    assert_eq!(value(&quantity, cx), "1", "stops at the least");

    // The default style puts + at the field's right end; a press there steps once, and on a disabled field nothing.
    let click_plus = |state: &Entity<InputState>, cx: &mut gpui::VisualTestContext| {
        let bounds = cx.update(|window, cx| {
            window.render_frame(cx);
            window.find(("number-input", state.entity_id())).bounds()
        });
        let at = point(bounds.right() - gpui::px(8.), bounds.center().y);
        cx.simulate_event(MouseDownEvent {
            button: MouseButton::Left,
            position: at,
            modifiers: Modifiers::default(),
            click_count: 1,
            first_mouse: false,
        });
        cx.simulate_event(MouseUpEvent {
            button: MouseButton::Left,
            position: at,
            modifiers: Modifiers::default(),
            click_count: 1,
        });
    };
    click_plus(&quantity, cx);
    assert_eq!(value(&quantity, cx), "2");
    click_plus(&locked, cx);
    assert_eq!(value(&locked, cx), "8");
}
