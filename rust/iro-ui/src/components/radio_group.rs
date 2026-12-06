//! RadioGroup: pick one of a few options, each a round box with a label and an optional line under it. For a compact
//! row of short choices, use `Segmented`. The web `RadioGroup`, over gpui-base's (one tab stop, arrows move the pick).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::{Radio, RadioGroup as Base};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, Axis, ElementId, IntoElement, Refineable, SharedString, StyleRefinement, Window, div, px,
    relative,
};

use super::shared::{DISABLED_OPACITY, box_drop, focus_ring, keyboard_focus, label_text};
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in radio-group.css rather than tokens.
/// The round box's size.
const CIRCLE: f32 = 16.;
/// The dot in a picked box.
const DOT: f32 = 6.;
/// The hover group the box's edge follows, so hovering the label lights it.
const ROW: &str = "iro-radio";

// ── Types ─────────────────────────────────
/// Which way the options run.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Orientation {
    #[default]
    Vertical,
    /// Side by side, wrapping.
    Horizontal,
}

/// One option: `RadioOption::new("team", "Team").description("Shared folders.")`.
#[derive(Clone, Debug)]
pub struct RadioOption {
    value: SharedString,
    label: SharedString,
    description: Option<SharedString>,
    disabled: bool,
}

/// What a group runs when an option is picked: its value.
type ChangeHandler = Rc<dyn Fn(&SharedString, &mut Window, &mut App)>;

/// A group of radios: `RadioGroup::new("plan").options([..]).value("team").on_change(..)`.
#[derive(IntoElement)]
pub struct RadioGroup {
    id: ElementId,
    options: Vec<RadioOption>,
    value: Option<SharedString>,
    orientation: Orientation,
    disabled: bool,
    accessibility_label: Option<SharedString>,
    on_change: Option<ChangeHandler>,
    style: StyleRefinement,
}

/// What one option's row needs from its group.
struct Row<'a> {
    group: &'a ElementId,
    checked: bool,
    disabled: bool,
    position: (usize, usize),
    on_change: Option<ChangeHandler>,
}

// ── Private helpers ───────────────────────
impl RadioOption {
    /// The option's row: a gpui-base `Radio` holding the round box and the text.
    fn render(self, row: Row, t: &Tokens, window: &mut Window, cx: &mut App) -> Radio {
        let id = ElementId::NamedChild(row.group.clone().into(), self.value.clone());
        let (focus, ring) = keyboard_focus(&id, window, cx);
        let (fill, edge) = if row.checked {
            (t.accent, t.accent)
        } else {
            (t.sunken, t.toggle_edge)
        };
        let hover_edge = t.fg_4;
        let circle = div()
            .relative()
            .flex()
            .flex_none()
            .items_center()
            .justify_center()
            .size(px(CIRCLE))
            .mt(box_drop(t))
            .bg(fill)
            .border_1()
            .border_color(edge)
            .rounded_full()
            .when(row.disabled, |circle| circle.opacity(DISABLED_OPACITY))
            .when(!row.disabled, |circle| {
                circle.group_hover(ROW, move |style| style.border_color(hover_edge))
            })
            .when(row.checked, |circle| {
                circle.child(div().size(px(DOT)).rounded_full().bg(t.on_accent))
            })
            .when(ring && !row.disabled, |circle| {
                circle.child(focus_ring(px(CIRCLE / 2.), px(1.), px(2.), t.focus))
            });
        let value = self.value;
        Radio::new(id)
            .checked(row.checked)
            .disabled(row.disabled)
            .track_focus(&focus)
            .accessibility_label(self.label.clone())
            .set_position(row.position.0, row.position.1)
            .when_some(row.on_change, |radio, handler| {
                radio.on_change(move |_, _, window, cx| handler(&value, window, cx))
            })
            .group(ROW)
            .flex()
            .items_start()
            .gap(t.space_2)
            .text_color(if row.disabled { t.fg_4 } else { t.fg })
            .when(!row.disabled, |radio| radio.cursor_pointer())
            .child(circle)
            .child(label_text(self.label, self.description, t))
    }
}

// ── Public API ────────────────────────────
impl RadioOption {
    /// An option with this value, saying `label`.
    pub fn new(value: impl Into<SharedString>, label: impl Into<SharedString>) -> Self {
        Self {
            value: value.into(),
            label: label.into(),
            description: None,
            disabled: false,
        }
    }

    /// A muted line under the label.
    pub fn description(mut self, description: impl Into<SharedString>) -> Self {
        self.description = Some(description.into());
        self
    }

    /// Faded, and skipped by the pointer and arrow keys.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl RadioGroup {
    /// An empty vertical group with nothing picked; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            options: Vec::new(),
            value: None,
            orientation: Orientation::default(),
            disabled: false,
            accessibility_label: None,
            on_change: None,
            style: StyleRefinement::default(),
        }
    }

    /// The options, in order.
    pub fn options(mut self, options: impl IntoIterator<Item = RadioOption>) -> Self {
        self.options.extend(options);
        self
    }

    /// The picked option's value.
    pub fn value(mut self, value: impl Into<SharedString>) -> Self {
        self.value = Some(value.into());
        self
    }

    /// Which way the options run.
    pub fn orientation(mut self, orientation: Orientation) -> Self {
        self.orientation = orientation;
        self
    }

    /// Every option faded and ignoring input.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }

    /// What the choice is about, for screen readers.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// Runs with an option's value when it's clicked or reached with the arrow keys; the app draws it back through
    /// `value`.
    pub fn on_change(
        mut self,
        handler: impl Fn(&SharedString, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_change = Some(Rc::new(handler));
        self
    }
}

impl Styled for RadioGroup {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for RadioGroup {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let count = self.options.len();
        let rows: Vec<Radio> = self
            .options
            .into_iter()
            .enumerate()
            .map(|(ix, option)| {
                let row = Row {
                    group: &self.id,
                    checked: self.value.as_ref() == Some(&option.value),
                    disabled: self.disabled || option.disabled,
                    position: (ix + 1, count),
                    on_change: self.on_change.clone(),
                };
                option.render(row, &t, window, cx)
            })
            .collect();
        let axis = match self.orientation {
            Orientation::Vertical => Axis::Vertical,
            Orientation::Horizontal => Axis::Horizontal,
        };
        let mut group = Base::new(self.id)
            .axis(axis)
            .when_some(self.accessibility_label, |group, name| {
                group.aria_label(name)
            })
            .flex()
            .text_size(t.text_sm)
            .line_height(relative(t.leading))
            .map(|group| match self.orientation {
                Orientation::Vertical => group.flex_col().items_start().gap(t.space_2),
                Orientation::Horizontal => group.flex_wrap().gap_y(t.space_2).gap_x(t.space_5),
            })
            .children(rows);
        group.style().refine(&self.style);
        group
    }
}
