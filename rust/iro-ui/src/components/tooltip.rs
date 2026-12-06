//! Tooltip: a short hint beside its trigger on hover, in a small popup (the web `Tooltip`). gpui-base's
//! `TooltipOverlay`, which `init` registers on `Root`, places it and times it.

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;
use std::time::Duration;

use gpui_kit::base::{Placement, Tooltip as Popup, TooltipRequest};
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, AnyView, App, AppContext, Bounds, Context, ElementId, FontWeight, IntoElement,
    MouseButton, ParentElement, Pixels, Refineable, Render, SharedString,
    StatefulInteractiveElement, StyleRefinement, Window, canvas, div, px, relative, rems,
};

use super::kbd::Kbd;
use crate::root::{IroExt, tooltip_overlay};

// ── Constants ─────────────────────────────
// Literals in Tooltip.tsx and tooltip.css rather than tokens.
/// The gap between the trigger and the popup.
const OFFSET: f32 = 6.;
/// Hover this long before it opens.
const DELAY: Duration = Duration::from_millis(500);
/// The widest it gets, in rems.
const MAX_WIDTH: f32 = 18.;

// ── Types ─────────────────────────────────
/// Which side of the trigger it opens on, when there's room.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Side {
    #[default]
    Top,
    Bottom,
    Left,
    Right,
}

/// What a trigger shows and when: shared by `Tooltip` and controls with a tooltip of their own (IconButton).
#[derive(Clone)]
pub(crate) struct Tip {
    id: ElementId,
    content: SharedString,
    shortcut: Option<SharedString>,
    side: Side,
    delay: Duration,
    disabled: bool,
}

/// A hint on a trigger: `Tooltip::new("unload", "Unload models from VRAM").child(Button::new(..))`.
#[derive(IntoElement)]
pub struct Tooltip {
    id: ElementId,
    tip: Tip,
    trigger: Option<AnyElement>,
    style: StyleRefinement,
}

/// The popup's content, as the view gpui-base's overlay asks for.
struct Content {
    id: ElementId,
    text: SharedString,
    shortcut: Option<SharedString>,
}

// ── Private helpers ───────────────────────
impl Render for Content {
    fn render(&mut self, _: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let t = cx.tokens();
        Popup::new(self.id.clone())
            .flex()
            .gap(t.space_2)
            .items_center()
            .max_w(rems(MAX_WIDTH))
            .py(t.space_1)
            .px(t.space_2)
            .text_color(t.fg)
            .font_family(cx.iro().fonts().ui.clone())
            .text_size(t.text_xs)
            .font_weight(FontWeight(t.tooltip_weight))
            .line_height(relative(t.leading))
            .bg(t.surface_3)
            .border_1()
            .border_color(t.line_strong)
            .rounded(t.tooltip_radius)
            .shadow(t.shadow_pop.clone())
            .child(self.text.clone())
            .children(self.shortcut.clone().map(Kbd::new))
    }
}

impl Side {
    fn placement(self) -> Placement {
        match self {
            Side::Top => Placement::Top,
            Side::Bottom => Placement::Bottom,
            Side::Left => Placement::Left,
            Side::Right => Placement::Right,
        }
    }
}

impl Tip {
    /// A tip saying `content`, on top after the usual delay; `trigger` is the id of the element it hangs on.
    pub(crate) fn new(trigger: &ElementId, content: impl Into<SharedString>) -> Self {
        Self {
            id: ElementId::NamedChild(trigger.clone().into(), "tooltip".into()),
            content: content.into(),
            shortcut: None,
            side: Side::default(),
            delay: DELAY,
            disabled: false,
        }
    }

    pub(crate) fn shortcut(mut self, keys: Option<SharedString>) -> Self {
        self.shortcut = keys;
        self
    }

    pub(crate) fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }

    /// Hangs the tip on `trigger`: opens on hover, closes on leave or a press. The trigger's tree is the same whether
    /// the tip can open or not.
    pub(crate) fn attach<E>(self, trigger: E) -> E
    where
        E: StatefulInteractiveElement + ParentElement,
    {
        let bounds: Rc<Cell<Bounds<Pixels>>> = Rc::default();
        let painted = bounds.clone();
        trigger
            .child(
                // Pinned to the corner: an absolute box without insets sits where it would flow, under the trigger.
                canvas(move |at, _, _| painted.set(at), |_, _, _, _| {})
                    .absolute()
                    .top_0()
                    .left_0()
                    .size_full(),
            )
            .on_hover(move |hovered, window, cx| {
                let Some(overlay) = tooltip_overlay(window, cx) else {
                    return;
                };
                if !*hovered || self.disabled {
                    overlay.update(cx, |overlay, cx| overlay.request_hide(window, cx));
                    return;
                }
                let content = Content {
                    id: self.id.clone(),
                    text: self.content.clone(),
                    shortcut: self.shortcut.clone(),
                };
                let view = AnyView::from(cx.new(|_| content));
                let request = TooltipRequest::new(bounds.get(), move |_, _| view.clone())
                    .with_placement(self.side.placement())
                    .with_offset(px(OFFSET))
                    .with_show_delay(self.delay);
                overlay.update(cx, |overlay, cx| overlay.request_show(request, window, cx));
            })
            .on_mouse_down(MouseButton::Left, |_, window, cx| {
                if let Some(overlay) = tooltip_overlay(window, cx) {
                    overlay.update(cx, |overlay, cx| overlay.hide(cx));
                }
            })
    }
}

// ── Public API ────────────────────────────
impl Tooltip {
    /// A tooltip saying `content` over its child; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>, content: impl Into<SharedString>) -> Self {
        let id = id.into();
        Self {
            tip: Tip::new(&id, content),
            id,
            trigger: None,
            style: StyleRefinement::default(),
        }
    }

    /// A key cap after the text: the trigger's keyboard shortcut ("Ctrl N").
    pub fn shortcut(mut self, keys: impl Into<SharedString>) -> Self {
        self.tip.shortcut = Some(keys.into());
        self
    }

    /// Which side it opens on.
    pub fn side(mut self, side: Side) -> Self {
        self.tip.side = side;
        self
    }

    /// How long the pointer rests on the trigger before it opens.
    pub fn delay(mut self, delay: Duration) -> Self {
        self.tip.delay = delay;
        self
    }

    /// Never opens.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.tip.disabled = disabled;
        self
    }
}

impl ParentElement for Tooltip {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        // One trigger: the last child wins, as the web's single `children` element.
        self.trigger = elements.into_iter().last().or(self.trigger.take());
    }
}

/// Styles the box around the trigger, so a trigger that grows (`flex_1`) can.
impl Styled for Tooltip {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Tooltip {
    fn render(self, _: &mut Window, _: &mut App) -> impl IntoElement {
        let mut wrapper = div()
            .id(self.id)
            .relative()
            .flex_none()
            .children(self.trigger);
        wrapper.style().refine(&self.style);
        self.tip.attach(wrapper)
    }
}
