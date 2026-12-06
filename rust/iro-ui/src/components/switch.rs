//! Switch: an on/off toggle for settings that apply at once, a rounded track whose knob moves across and takes the
//! accent when on. With a label, the text clicks it too. The web `Switch`, over gpui-base's.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::Switch as Base;
use gpui_kit::prelude::*;
use gpui_kit::{
    App, ElementId, IntoElement, Refineable, SharedString, StyleRefinement, Window, div, px,
};

use super::shared::{DISABLED_OPACITY, focus_ring, keyboard_focus};
use crate::root::IroExt;

// ── Constants ─────────────────────────────
// Literals in switch.css rather than tokens.
/// The medium track: `--switch-w: 40px; --switch-h: 22px`.
const MEDIUM: (f32, f32) = (40., 22.);
/// The small track: `--switch-w: 32px; --switch-h: 18px`.
const SMALL: (f32, f32) = (32., 18.);
/// The knob is the track's height less the edge and padding on both sides: `calc(var(--switch-h) - 4px)`.
const KNOB_INSET: f32 = 4.;

// ── Types ─────────────────────────────────
/// The track's size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
}

/// The color it fills with when on.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    #[default]
    Accent,
    /// The main action's color, for a switch that starts something.
    Action,
}

/// What a switch runs when clicked or toggled with Space: the new value.
type ChangeHandler = Rc<dyn Fn(bool, &mut Window, &mut App)>;

/// A switch: `Switch::new("notify").label("Show notifications").checked(on).on_change(..)`.
#[derive(IntoElement)]
pub struct Switch {
    id: ElementId,
    checked: bool,
    label: Option<SharedString>,
    accessibility_label: Option<SharedString>,
    size: Size,
    tone: Tone,
    disabled: bool,
    on_change: Option<ChangeHandler>,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl Switch {
    /// An off, medium switch with no label; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            checked: false,
            label: None,
            accessibility_label: None,
            size: Size::default(),
            tone: Tone::default(),
            disabled: false,
            on_change: None,
            style: StyleRefinement::default(),
        }
    }

    /// On: the knob at the end and the tone's fill.
    pub fn checked(mut self, checked: bool) -> Self {
        self.checked = checked;
        self
    }

    /// Text beside the switch; clicking it toggles too. It is also the switch's name.
    pub fn label(mut self, label: impl Into<SharedString>) -> Self {
        self.label = Some(label.into());
        self
    }

    /// The name screen readers say when there's no label.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// The track's size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// The color it fills with when on.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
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

impl Styled for Switch {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Switch {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let (focus, ring) = keyboard_focus(&self.id, window, cx);
        let t = cx.tokens();
        let (width, height) = match self.size {
            Size::Small => SMALL,
            Size::Medium => MEDIUM,
        };
        let (fill, edge, knob) = match (self.checked, self.tone) {
            (false, _) => (t.sunken, t.toggle_edge, t.fg_3),
            (true, Tone::Accent) => (t.accent, t.accent, t.on_accent),
            (true, Tone::Action) => (t.action_solid, t.action_solid, t.on_action),
        };
        let hover_edge = t.switch_edge_hover;
        let radius = px(height / 2.);
        // shortcut: the knob jumps instead of sliding; animate it when a toggle needs motion.
        let track = div()
            .id("track")
            .relative()
            .flex()
            .flex_none()
            .items_center()
            .when(self.checked, |track| track.justify_end())
            .w(px(width))
            .h(px(height))
            .p(px(1.))
            .bg(fill)
            .border_1()
            .border_color(edge)
            .rounded(radius)
            .when(self.disabled, |track| track.opacity(DISABLED_OPACITY))
            .when(!self.checked && !self.disabled, |track| {
                track.hover(move |style| style.border_color(hover_edge))
            })
            .child(
                div()
                    .flex_none()
                    .size(px(height - KNOB_INSET))
                    .rounded_full()
                    .bg(knob)
                    .shadow(t.shadow_knob.clone()),
            )
            .when(ring && !self.disabled, |track| {
                track.child(focus_ring(radius, px(1.), px(2.), t.focus))
            });

        let name = self.label.clone().or(self.accessibility_label);
        let mut switch = Base::new(self.id)
            .checked(self.checked)
            .disabled(self.disabled)
            .track_focus(&focus)
            .when_some(name, |switch, name| switch.accessibility_label(name))
            .when_some(self.on_change, |switch, handler| {
                switch.on_change(move |checked, _, window, cx| handler(checked, window, cx))
            })
            .flex()
            .flex_none()
            .items_center()
            .gap(t.space_2)
            .text_color(if self.disabled { t.fg_4 } else { t.fg })
            .text_size(t.text_sm)
            .when(!self.disabled, |switch| switch.cursor_pointer())
            .child(track)
            .children(self.label);
        switch.style().refine(&self.style);
        switch
    }
}
