//! Segmented: pick one of a few options shown side by side in a sunken well, the picked one on a raised thumb. The
//! web `Segmented`, over gpui-base's radio group (one tab stop, arrows move the pick).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::{Radio, RadioGroup as Base};
use gpui_kit::prelude::*;
use gpui_kit::{
    App, Axis, ElementId, FontWeight, IntoElement, Pixels, Refineable, SharedString,
    StyleRefinement, Window, div, px,
};

use super::icon::Icon;
use super::shared::{focus_ring, keyboard_focus};
use super::tooltip::Tip;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in segmented.css rather than tokens.
/// The well's padding around the options.
const WELL_PAD: f32 = 2.;
/// An icon's size, in the option's text size.
const ICON_EM: f32 = 1.1;
/// The focus ring sits inside the option: `outline-offset: -2px`.
const RING_OFFSET: f32 = -2.;
/// The hover group an option's icon follows.
const SEGMENT: &str = "iro-segment";

// ── Types ─────────────────────────────────
/// The well's height and the options' text size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
}

/// One option: `SegmentedOption::new("grid").label("Grid")`, or icon-only with a title:
/// `SegmentedOption::new("rows").icon(IconName::Rows).title("Rows")`.
#[derive(Clone, Debug)]
pub struct SegmentedOption {
    value: SharedString,
    label: Option<SharedString>,
    icon: Option<IconName>,
    title: Option<SharedString>,
    disabled: bool,
}

/// What a segmented control runs when an option is picked: its value.
type ChangeHandler = Rc<dyn Fn(&SharedString, &mut Window, &mut App)>;

/// A row of options where one is picked: `Segmented::new("view").options([..]).value("grid").on_change(..)`.
#[derive(IntoElement)]
pub struct Segmented {
    id: ElementId,
    options: Vec<SegmentedOption>,
    value: Option<SharedString>,
    size: Size,
    full: bool,
    disabled: bool,
    accessibility_label: Option<SharedString>,
    on_change: Option<ChangeHandler>,
    style: StyleRefinement,
}

/// What one option needs from the control.
struct Slot<'a> {
    group: &'a ElementId,
    checked: bool,
    disabled: bool,
    full: bool,
    position: (usize, usize),
    text: Pixels,
    pad: Pixels,
    icon_width: Pixels,
    on_change: Option<ChangeHandler>,
}

// ── Private helpers ───────────────────────
impl SegmentedOption {
    /// The option: a gpui-base `Radio` with its icon and label, on the thumb when picked.
    fn render(self, slot: Slot, t: &Tokens, window: &mut Window, cx: &mut App) -> Radio {
        let id = ElementId::NamedChild(slot.group.clone().into(), self.value.clone());
        let (focus, ring) = keyboard_focus(&id, window, cx);
        let ink = match (slot.disabled, slot.checked) {
            (true, _) => t.fg_4,
            (false, true) => t.fg,
            (false, false) => t.fg_3,
        };
        let hover = (!slot.disabled && !slot.checked).then_some(t.fg_2);
        let icon_only = self.label.is_none();
        let name = self.label.clone().or(self.title.clone());
        let thumb = slot.checked.then(|| {
            div()
                .absolute()
                .top_0()
                .left_0()
                .size_full()
                .bg(t.field)
                .border_1()
                .border_color(t.line_strong)
                .rounded(t.radius_sm)
                .shadow(t.shadow_card.clone())
        });
        let icon = self.icon.map(|icon| {
            Icon::new(icon)
                .size(slot.text * ICON_EM)
                .color(ink)
                .when_some(hover, |icon, hover| icon.group_hover_color(SEGMENT, hover))
        });
        let value = self.value;
        // shortcut: the thumb jumps to the picked option instead of sliding; animate it when the motion is wanted.
        let option = Radio::new(id.clone())
            .checked(slot.checked)
            .disabled(slot.disabled)
            .track_focus(&focus)
            .when_some(name, |option, name| option.accessibility_label(name))
            .set_position(slot.position.0, slot.position.1)
            .when_some(slot.on_change, |option, handler| {
                option.on_change(move |_, _, window, cx| handler(&value, window, cx))
            })
            .group(SEGMENT)
            .relative()
            .flex()
            .flex_none()
            .items_center()
            .justify_center()
            .gap(t.control_gap)
            .h_full()
            .map(|option| match icon_only {
                true => option.w(slot.icon_width),
                false => option.px(slot.pad),
            })
            .when(slot.full, |option| option.flex_1())
            .rounded(t.radius_sm)
            .text_color(ink)
            .text_size(slot.text)
            .font_weight(FontWeight(t.segment_weight))
            .whitespace_nowrap()
            .when(!slot.disabled, |option| option.cursor_pointer())
            .when_some(hover, |option, hover| {
                option.hover(move |style| style.text_color(hover))
            })
            .children(thumb)
            .children(icon)
            .children(self.label)
            .when(ring && !slot.disabled, |option| {
                option.child(focus_ring(t.radius_sm, px(0.), px(RING_OFFSET), t.focus))
            });
        match self.title {
            Some(title) => Tip::new(&id, title).disabled(slot.disabled).attach(option),
            None => option,
        }
    }
}

// ── Public API ────────────────────────────
impl SegmentedOption {
    /// An option with this value; give it a `label`, an `icon`, or both.
    pub fn new(value: impl Into<SharedString>) -> Self {
        Self {
            value: value.into(),
            label: None,
            icon: None,
            title: None,
            disabled: false,
        }
    }

    /// The text it shows. Leave it out for an icon-only option, and give it a `title`.
    pub fn label(mut self, label: impl Into<SharedString>) -> Self {
        self.label = Some(label.into());
        self
    }

    /// An icon before the label.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// A tooltip; the option's name when it has no label.
    pub fn title(mut self, title: impl Into<SharedString>) -> Self {
        self.title = Some(title.into());
        self
    }

    /// Faded, and skipped by the pointer and arrow keys.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }
}

impl Segmented {
    /// An empty medium control with nothing picked; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            options: Vec::new(),
            value: None,
            size: Size::default(),
            full: false,
            disabled: false,
            accessibility_label: None,
            on_change: None,
            style: StyleRefinement::default(),
        }
    }

    /// The options, in order.
    pub fn options(mut self, options: impl IntoIterator<Item = SegmentedOption>) -> Self {
        self.options.extend(options);
        self
    }

    /// The picked option's value.
    pub fn value(mut self, value: impl Into<SharedString>) -> Self {
        self.value = Some(value.into());
        self
    }

    /// The well's height and the options' text size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// Fill the row, splitting it evenly.
    pub fn full(mut self, full: bool) -> Self {
        self.full = full;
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

impl Styled for Segmented {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Segmented {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let (height, text, pad, icon_width) = match self.size {
            Size::Small => (t.segmented_sm, t.text_xs, t.space_2, t.control_sm),
            Size::Medium => (t.control_md, t.text_sm, t.space_3, t.control_md),
        };
        let count = self.options.len();
        let options: Vec<Radio> = self
            .options
            .into_iter()
            .enumerate()
            .map(|(ix, option)| {
                let slot = Slot {
                    group: &self.id,
                    checked: self.value.as_ref() == Some(&option.value),
                    disabled: self.disabled || option.disabled,
                    full: self.full,
                    position: (ix + 1, count),
                    text,
                    pad,
                    icon_width,
                    on_change: self.on_change.clone(),
                };
                option.render(slot, &t, window, cx)
            })
            .collect();
        let mut well = Base::new(self.id)
            .axis(Axis::Horizontal)
            .when_some(self.accessibility_label, |well, name| well.aria_label(name))
            .flex()
            .flex_none()
            .when(self.full, |well| well.w_full())
            .gap(t.segment_gap)
            .h(height)
            .p(px(WELL_PAD))
            .bg(t.sunken)
            .border_1()
            .border_color(t.edge)
            .rounded(t.radius_md)
            .children(options);
        well.style().refine(&self.style);
        well
    }
}
