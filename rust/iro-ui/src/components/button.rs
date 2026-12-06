//! Button: the one text button, in six variants and three sizes; `pressed` makes it a toggle (the web `Button`).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::prelude::*;
use gpui_kit::{
    App, ClickEvent, ElementId, FontWeight, IntoElement, Refineable, SharedString, StyleRefinement,
    Toggled, Window, div, transparent_black,
};

use super::icon::Icon;
use super::shared::{ClickHandler, Colors, GROUP, Look, control};
use super::spinner::Spinner;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in button.css rather than tokens.
const WEIGHT: f32 = 500.;
const WEIGHT_LARGE: f32 = 600.;
const DANGER_EDGE: f32 = 0.35;
/// The danger, pressed and invalid fills under the pointer.
const TINT_HOVER: f32 = 0.22;
const PRESSED_EDGE: f32 = 0.6;
const ACTION_PRESSED_FILL: f32 = 0.15;
const ACTION_PRESSED_EDGE: f32 = 0.5;
const INVALID_EDGE: f32 = 0.7;

// ── Types ─────────────────────────────────
/// How loud the button is.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Variant {
    /// The accent fill: the screen's main action.
    Primary,
    /// A field-colored fill with an edge.
    #[default]
    Secondary,
    /// An edge only.
    Outline,
    /// Text only, filled under the pointer.
    Ghost,
    /// A red tint: deletes or discards.
    Danger,
    /// The action color: the one big action of a tool (BlomboUI's Generate).
    Action,
}

/// The button's height, padding and text size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
    Large,
}

/// The color a pressed toggle takes.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Tone {
    #[default]
    Accent,
    /// For a toggle of the main action's own (loop it, keep it running).
    Action,
}

/// A text button: `Button::new("save", "Save").variant(Variant::Primary).on_click(..)`.
#[derive(IntoElement)]
pub struct Button {
    id: ElementId,
    label: SharedString,
    variant: Variant,
    size: Size,
    tone: Tone,
    icon: Option<IconName>,
    icon_end: Option<IconName>,
    pressed: Option<bool>,
    invalid: bool,
    disabled: bool,
    loading: bool,
    on_click: Option<ClickHandler>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
impl Button {
    /// The colors at rest, and under the pointer when they change there; the CSS's rules in its order.
    fn colors(&self, t: &Tokens) -> (Colors, Option<Colors>) {
        let clear = transparent_black();
        let with = Colors::new;
        let (mut rest, mut hover) = match self.variant {
            Variant::Primary => {
                let rest = with(t.on_accent, t.accent, clear);
                (rest, Some(rest.lit()))
            }
            Variant::Action => {
                let rest = with(t.on_action, t.action, clear);
                (rest, Some(rest.lit()))
            }
            Variant::Secondary => {
                let rest = Colors {
                    shadow: true,
                    ..with(t.fg, t.field, t.line)
                };
                let hover = Colors {
                    bg: t.field_hover,
                    edge: t.line_strong,
                    ..rest
                };
                (rest, Some(hover))
            }
            Variant::Outline => {
                let rest = with(t.fg_2, clear, t.line_strong);
                (rest, Some(with(t.fg, clear, t.fg_4)))
            }
            Variant::Ghost => (Colors::bare(t.fg_2), Some(with(t.fg, t.field, clear))),
            Variant::Danger => {
                let rest = with(t.danger, t.danger_soft, t.danger_fill.opacity(DANGER_EDGE));
                let hover = Colors {
                    bg: t.danger_fill.opacity(TINT_HOVER),
                    ..rest
                };
                (rest, Some(hover))
            }
        };
        let pressed = self.pressed == Some(true);
        if pressed {
            let (fg, tint, fill, edge) = match self.tone {
                Tone::Accent => (t.fg, t.accent_soft, t.accent, PRESSED_EDGE),
                Tone::Action => (
                    t.action_ink,
                    t.action.opacity(ACTION_PRESSED_FILL),
                    t.action,
                    ACTION_PRESSED_EDGE,
                ),
            };
            rest = Colors {
                fg,
                bg: tint,
                edge: fill.opacity(edge),
                ..rest
            };
            hover = Some(Colors {
                bg: fill.opacity(TINT_HOVER),
                ..rest
            });
        }
        if self.invalid {
            rest = with(t.fg, t.danger_soft, t.danger_fill.opacity(INVALID_EDGE));
            hover = Some(Colors {
                bg: t.danger_fill.opacity(TINT_HOVER),
                ..rest
            });
        }
        if self.disabled {
            hover = None;
            rest.fg = t.on_disabled;
            let filled = matches!(
                self.variant,
                Variant::Primary | Variant::Secondary | Variant::Action
            );
            if self.invalid {
                // Invalid stays red while disabled: the fix is elsewhere.
            } else if self.variant == Variant::Danger {
                rest = with(t.on_disabled, t.disabled_danger, clear);
            } else if filled || pressed {
                rest = with(t.on_disabled, t.disabled, clear);
            }
        }
        (rest, hover)
    }
}

// ── Public API ────────────────────────────
impl Button {
    /// A secondary, medium button saying `label`; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>, label: impl Into<SharedString>) -> Self {
        Self {
            id: id.into(),
            label: label.into(),
            variant: Variant::default(),
            size: Size::default(),
            tone: Tone::default(),
            icon: None,
            icon_end: None,
            pressed: None,
            invalid: false,
            disabled: false,
            loading: false,
            on_click: None,
            style: StyleRefinement::default(),
        }
    }

    /// How loud it is.
    pub fn variant(mut self, variant: Variant) -> Self {
        self.variant = variant;
        self
    }

    /// Its height, padding and text size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// The color it takes while pressed.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }

    /// An icon before the text.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// An icon after the text (a chevron, an arrow), quieter where the style says so.
    pub fn icon_end(mut self, icon: IconName) -> Self {
        self.icon_end = Some(icon);
        self
    }

    /// Makes it a toggle, on or off: a tinted fill while on.
    pub fn pressed(mut self, pressed: bool) -> Self {
        self.pressed = Some(pressed);
        self
    }

    /// What it shows is wrong (a picked file that's gone): a red edge on a red tint, kept while disabled.
    pub fn invalid(mut self, invalid: bool) -> Self {
        self.invalid = invalid;
        self
    }

    /// Dims it and ignores the pointer and keys.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }

    /// Busy: a spinner in place of the icon, and disabled until it's done.
    pub fn loading(mut self, loading: bool) -> Self {
        self.loading = loading;
        self
    }

    /// Runs on a click, Enter or Space.
    pub fn on_click(
        mut self,
        handler: impl Fn(&ClickEvent, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_click = Some(Rc::new(handler));
        self
    }
}

impl Styled for Button {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Button {
    fn render(mut self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        self.disabled |= self.loading;
        let t = cx.tokens();
        let (rest, hover) = self.colors(t);
        let (height, pad, text, radius, icon, weight) = match self.size {
            Size::Small => (
                t.control_sm,
                t.control_pad_sm,
                t.text_xs,
                t.radius_sm,
                t.control_icon_sm,
                WEIGHT,
            ),
            Size::Medium => (
                t.control_md,
                t.control_pad_md,
                t.text_sm,
                t.radius_md,
                t.control_icon_md,
                WEIGHT,
            ),
            Size::Large => (
                t.control_lg,
                t.control_pad_lg,
                t.text_sm,
                t.radius_md,
                t.control_icon_lg,
                WEIGHT_LARGE,
            ),
        };
        let (gap, icon_end, size) = (t.control_gap, t.icon_end, icon.at(text));
        let look = Look::new(rest, hover, radius, t.focus);
        let draw = |name: IconName| {
            Icon::new(name)
                .size(size)
                .color(rest.fg)
                .when_some(hover, |icon, hover| icon.group_hover_color(GROUP, hover.fg))
        };
        let mut button = control(self.id, look, self.disabled, window, cx)
            .accessibility_label(self.label.clone())
            .gap(gap)
            .h(height)
            .px(pad)
            .text_size(text)
            .font_weight(FontWeight(weight))
            .whitespace_nowrap()
            .when_some(self.pressed, |button, pressed| {
                button.aria_toggled(if pressed {
                    Toggled::True
                } else {
                    Toggled::False
                })
            })
            .when_some(self.on_click, |button, handler| {
                button.on_click(move |event, window, cx| handler(event, window, cx))
            })
            .map(|button| match (self.loading, self.icon) {
                (true, _) => button.child(Spinner::new().size(size)),
                (false, icon) => button.children(icon.map(draw)),
            })
            .child(self.label)
            .children(
                self.icon_end
                    .map(|name| div().flex().flex_none().opacity(icon_end).child(draw(name))),
            );
        button.style().refine(&self.style);
        button
    }
}
