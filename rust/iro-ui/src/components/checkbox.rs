//! Checkbox: a small box that fills with the accent and shows a check or a dash, with an optional label and
//! description that click it too. The web `Checkbox`, over gpui-base's.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::{Checkbox as Base, CheckboxState};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, ElementId, IntoElement, Refineable, SharedString, StyleRefinement, Window, div, px,
    relative,
};

use super::icon::Icon;
use super::shared::{DISABLED_OPACITY, box_drop, focus_ring, keyboard_focus, label_text};
use crate::icons::IconName;
use crate::root::IroExt;

// ── Constants ─────────────────────────────
// Literals in checkbox.css rather than tokens.
/// The mark's stroke on the 24 px grid: `--icon-stroke: 3`.
const MARK_STROKE: f32 = 3.;
/// The hover group the box's edge follows, so hovering the label lights it too.
const ROW: &str = "iro-checkbox";

// ── Types ─────────────────────────────────
/// What a checkbox runs when clicked or toggled with Space: the new value.
type ChangeHandler = Rc<dyn Fn(bool, &mut Window, &mut App)>;

/// A checkbox: `Checkbox::new("backup").label("Keep a backup copy").checked(on).on_change(..)`.
#[derive(IntoElement)]
pub struct Checkbox {
    id: ElementId,
    checked: bool,
    indeterminate: bool,
    label: Option<SharedString>,
    description: Option<SharedString>,
    accessibility_label: Option<SharedString>,
    disabled: bool,
    on_change: Option<ChangeHandler>,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl Checkbox {
    /// An unchecked box with no label; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            checked: false,
            indeterminate: false,
            label: None,
            description: None,
            accessibility_label: None,
            disabled: false,
            on_change: None,
            style: StyleRefinement::default(),
        }
    }

    /// Checked: the accent fill and a check.
    pub fn checked(mut self, checked: bool) -> Self {
        self.checked = checked;
        self
    }

    /// Some but not all of a group: shows a dash. Clicking it checks it.
    pub fn indeterminate(mut self, indeterminate: bool) -> Self {
        self.indeterminate = indeterminate;
        self
    }

    /// Text beside the box; clicking it toggles too. It is also the checkbox's name.
    pub fn label(mut self, label: impl Into<SharedString>) -> Self {
        self.label = Some(label.into());
        self
    }

    /// A muted line under the label.
    pub fn description(mut self, description: impl Into<SharedString>) -> Self {
        self.description = Some(description.into());
        self
    }

    /// The name screen readers say when there's no label.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// Faded, and ignores the pointer and keyboard.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }

    /// Runs with the new value when clicked or toggled with Space; the app draws it back through `checked`.
    pub fn on_change(mut self, handler: impl Fn(bool, &mut Window, &mut App) + 'static) -> Self {
        self.on_change = Some(Rc::new(handler));
        self
    }
}

impl Styled for Checkbox {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Checkbox {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let (focus, ring) = keyboard_focus(&self.id, window, cx);
        let t = cx.tokens();
        let on = self.checked || self.indeterminate;
        let (fill, edge) = if on {
            (t.accent, t.accent)
        } else {
            (t.sunken, t.toggle_edge)
        };
        let hover_edge = t.fg_4;
        let mark = on.then(|| {
            Icon::new(if self.indeterminate {
                IconName::Minus
            } else {
                IconName::Check
            })
            .size(t.check_mark)
            .color(t.on_accent)
            .stroke(MARK_STROKE)
        });
        let indicator = div()
            .relative()
            .flex()
            .flex_none()
            .items_center()
            .justify_center()
            .size(t.check_box)
            .bg(fill)
            .border_1()
            .border_color(edge)
            .rounded(t.radius_xs)
            .when(self.label.is_some(), |indicator| indicator.mt(box_drop(t)))
            .when(self.disabled, |indicator| {
                indicator.opacity(DISABLED_OPACITY)
            })
            // The CSS's label hover outranks the checked edge; a bare box's hover doesn't.
            .when(
                !self.disabled && (!on || self.label.is_some()),
                |indicator| indicator.group_hover(ROW, move |style| style.border_color(hover_edge)),
            )
            .children(mark)
            .when(ring && !self.disabled, |indicator| {
                indicator.child(focus_ring(t.radius_xs, px(1.), px(2.), t.focus))
            });
        let text = self
            .label
            .clone()
            .map(|label| label_text(label, self.description, t));

        let state = match (self.indeterminate, self.checked) {
            (true, _) => CheckboxState::Indeterminate,
            (false, true) => CheckboxState::Checked,
            (false, false) => CheckboxState::Unchecked,
        };
        let name = self.label.or(self.accessibility_label);
        let mut checkbox = Base::new(self.id)
            .state(state)
            .disabled(self.disabled)
            .track_focus(&focus)
            .when_some(name, |checkbox, name| checkbox.accessibility_label(name))
            .when_some(self.on_change, |checkbox, handler| {
                checkbox.on_change(move |state, _, window, cx| {
                    handler(state == CheckboxState::Checked, window, cx)
                })
            })
            .group(ROW)
            .flex()
            .flex_none()
            .items_start()
            .gap(t.check_gap)
            .text_color(if self.disabled { t.fg_4 } else { t.fg })
            .text_size(t.text_sm)
            .line_height(relative(t.leading))
            .when(!self.disabled, |checkbox| checkbox.cursor_pointer())
            .child(indicator)
            .children(text);
        checkbox.style().refine(&self.style);
        checkbox
    }
}
