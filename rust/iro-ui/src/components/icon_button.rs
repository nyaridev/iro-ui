//! IconButton: a square button with only an icon; its label is its accessible name (the web `IconButton`).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::prelude::*;
use gpui_kit::{
    App, ClickEvent, ElementId, IntoElement, Refineable, SharedString, StyleRefinement, Toggled,
    Window, px, relative, transparent_black,
};

use super::icon::Icon;
use super::shared::{ClickHandler, Colors, GROUP, Look, control};
use super::spinner::Spinner;
use super::tooltip::Tooltip;
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
// Literals in icon-button.css rather than tokens.
/// The icon's size, in the button's text size.
const ICON_EM: f32 = 1.15;
/// The extra-small size: the smallest target ADR-0014 allows.
const EXTRA_SMALL: f32 = 24.;
const OVERLAY_ICON: f32 = 0.85;
const OVERLAY_FILL: f32 = 0.6;
const OVERLAY_HOVER: f32 = 0.8;
const SCRIM_ICON: f32 = 0.7;
const SCRIM_HOVER: f32 = 0.1;
const SCRIM_DISABLED: f32 = 0.25;

// ── Types ─────────────────────────────────
/// How loud the button is, and what it sits on.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Variant {
    /// The icon only, filled under the pointer.
    #[default]
    Ghost,
    /// A field-colored fill with an edge.
    Secondary,
    /// The accent fill.
    Primary,
    /// Quiet until pointed at, then red.
    Danger,
    /// Over a picture: a dark backing and a light icon in every theme.
    Overlay,
    /// On a dark full-screen backdrop (a lightbox): no fill until pointed at.
    Scrim,
}

/// The button's square size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    /// 24 px, for dense rows.
    ExtraSmall,
    Small,
    #[default]
    Medium,
    Large,
    /// As tall as its row, `control-sm` wide: a strip's side arrows.
    Tall,
}

/// An icon-only button: `IconButton::new("add", IconName::Plus, "Add")`.
#[derive(IntoElement)]
pub struct IconButton {
    id: ElementId,
    icon: IconName,
    label: SharedString,
    variant: Variant,
    size: Size,
    active: Option<bool>,
    disabled: bool,
    loading: bool,
    tooltip: bool,
    shortcut: Option<SharedString>,
    on_click: Option<ClickHandler>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
impl IconButton {
    /// The colors at rest and under the pointer, and the focus ring's color; the CSS's rules in its order.
    fn look_of(&self, t: &Tokens) -> (Colors, Option<Colors>, gpui_kit::Hsla) {
        let clear = transparent_black();
        let (mut rest, hover) = match self.variant {
            Variant::Ghost => (
                Colors::bare(t.fg_3),
                Some(Colors::new(t.fg, t.field, clear)),
            ),
            Variant::Secondary => {
                let rest = Colors {
                    shadow: true,
                    ..Colors::new(t.fg_2, t.field, t.line)
                };
                let hover = Colors {
                    fg: t.fg,
                    edge: t.line_strong,
                    ..rest
                };
                (rest, Some(hover))
            }
            Variant::Primary => {
                let rest = Colors::new(t.on_accent, t.accent, clear);
                (rest, Some(rest.lit()))
            }
            Variant::Danger => (
                Colors::bare(t.fg_3),
                Some(Colors::new(t.danger, t.danger_soft, clear)),
            ),
            Variant::Overlay => (
                Colors::new(
                    t.on_image.opacity(OVERLAY_ICON),
                    t.image_scrim.opacity(OVERLAY_FILL),
                    clear,
                ),
                Some(Colors::new(
                    t.on_image,
                    t.image_scrim.opacity(OVERLAY_HOVER),
                    clear,
                )),
            ),
            Variant::Scrim => (
                Colors::bare(t.on_image.opacity(SCRIM_ICON)),
                Some(Colors::new(
                    t.on_image,
                    t.on_image.opacity(SCRIM_HOVER),
                    clear,
                )),
            ),
        };
        let on_picture = matches!(self.variant, Variant::Overlay | Variant::Scrim);
        if self.active == Some(true) && !on_picture {
            rest = Colors {
                fg: t.accent_ink,
                bg: t.field,
                ..rest
            };
        }
        // The backdrop is dark in every theme, so the ring is light like the icon.
        let ring = if self.variant == Variant::Scrim {
            t.on_image
        } else {
            t.focus
        };
        if !self.disabled {
            return (rest, hover, ring);
        }
        rest.fg = t.on_disabled;
        match self.variant {
            Variant::Primary | Variant::Secondary => {
                rest = Colors::new(t.on_disabled, t.disabled, clear)
            }
            Variant::Scrim => rest = Colors::bare(t.on_image.opacity(SCRIM_DISABLED)),
            _ => {}
        }
        (rest, None, ring)
    }
}

// ── Public API ────────────────────────────
impl IconButton {
    /// A ghost, medium button showing `icon`; `label` says what it does, for screen readers.
    pub fn new(id: impl Into<ElementId>, icon: IconName, label: impl Into<SharedString>) -> Self {
        Self {
            id: id.into(),
            icon,
            label: label.into(),
            variant: Variant::default(),
            size: Size::default(),
            active: None,
            disabled: false,
            loading: false,
            tooltip: true,
            shortcut: None,
            on_click: None,
            style: StyleRefinement::default(),
        }
    }

    /// How loud it is, and what it sits on.
    pub fn variant(mut self, variant: Variant) -> Self {
        self.variant = variant;
        self
    }

    /// Its square size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// Makes it a toggle, on or off: an accent icon on a field fill while on.
    pub fn active(mut self, active: bool) -> Self {
        self.active = Some(active);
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

    /// Shows the label as a tooltip on hover (on by default).
    pub fn tooltip(mut self, tooltip: bool) -> Self {
        self.tooltip = tooltip;
        self
    }

    /// A keyboard shortcut shown in the tooltip: `"Ctrl K"`.
    pub fn shortcut(mut self, keys: impl Into<SharedString>) -> Self {
        self.shortcut = Some(keys.into());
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

impl Styled for IconButton {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for IconButton {
    fn render(mut self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        self.disabled |= self.loading;
        let t = cx.tokens();
        let (rest, hover, ring) = self.look_of(t);
        let (width, height, text, radius) = match self.size {
            Size::ExtraSmall => (
                px(EXTRA_SMALL),
                Some(px(EXTRA_SMALL)),
                t.text_xs,
                t.radius_xs,
            ),
            Size::Small => (t.control_sm, Some(t.control_sm), t.text_sm, t.radius_sm),
            Size::Medium => (t.control_md, Some(t.control_md), t.text_base, t.radius_md),
            Size::Large => (t.control_lg, Some(t.control_lg), t.text_lg, t.radius_md),
            Size::Tall => (t.control_sm, None, t.text_base, t.radius_md),
        };
        let icon = Icon::new(self.icon)
            .size(text * ICON_EM)
            .color(rest.fg)
            .when_some(hover, |icon, hover| icon.group_hover_color(GROUP, hover.fg));
        let look = Look::new(rest, hover, radius, ring);
        let tip = (self.tooltip && !self.disabled).then(|| {
            let id = ElementId::NamedChild(self.id.clone().into(), "tooltip".into());
            Tooltip::new(id, self.label.clone()).when_some(self.shortcut, Tooltip::shortcut)
        });
        let mut button = control(self.id, look, self.disabled, window, cx)
            .accessibility_label(self.label)
            .text_size(text)
            .w(width)
            .map(|button| match height {
                Some(height) => button.h(height),
                None => button.h(relative(1.)),
            })
            .when_some(self.active, |button, active| {
                button.aria_toggled(if active {
                    Toggled::True
                } else {
                    Toggled::False
                })
            })
            .when_some(self.on_click, |button, handler| {
                button.on_click(move |event, window, cx| handler(event, window, cx))
            })
            .map(|button| match self.loading {
                true => button.child(Spinner::new()),
                false => button.child(icon),
            });
        button.style().refine(&self.style);
        match tip {
            Some(tip) => tip.child(button).into_any_element(),
            None => button.into_any_element(),
        }
    }
}
