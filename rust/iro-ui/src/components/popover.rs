//! Popover: a small panel that opens from a trigger on click and holds anything (a form, a picker, details), the web
//! `Popover`. gpui-base's `Popover` opens it, closes it on Escape or a press outside, and moves focus in and back.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::Popover as Base;
use gpui_kit::prelude::*;
use gpui_kit::{
    Anchor, AnyElement, App, ElementId, FontWeight, IntoElement, ParentElement, SharedString,
    StyleRefinement, Window, div, rems,
};

use super::shared::{
    POPOVER_OFFSET, Toward, Trigger, closing, closing_state, gap, opening, surface,
};
use crate::root::IroExt;

// ── Constants ─────────────────────────────
// Literals in popover.css rather than tokens.
/// The widest it gets: `max-width: 24rem`.
const MAX_WIDTH: f32 = 24.;
/// The title's weight: `font-weight: 600`.
const TITLE_WEIGHT: f32 = 600.;

// ── Types ─────────────────────────────────
/// Which side of the trigger it opens on.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Side {
    Top,
    #[default]
    Bottom,
    /// Centered beside the trigger, whatever the `Align`.
    Left,
    /// Centered beside the trigger, whatever the `Align`.
    Right,
}

/// Where it lines up along its side.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Align {
    Start,
    #[default]
    Center,
    End,
}

/// What runs when it opens or closes, with the new state.
type OpenChange = Rc<dyn Fn(bool, &mut Window, &mut App)>;

/// A click-to-open panel: `Popover::new("rename", Button::new("rename", "Rename")).title("Rename").child(..)`.
#[derive(IntoElement)]
pub struct Popover {
    id: ElementId,
    trigger: AnyElement,
    title: Option<SharedString>,
    side: Side,
    align: Align,
    open: Option<bool>,
    on_open_change: Option<OpenChange>,
    children: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
/// Which way the panel lies from its trigger on `side`, for its opening slide.
pub(crate) fn toward(side: Side) -> Toward {
    match side {
        Side::Top => Toward::Up,
        Side::Bottom => Toward::Down,
        Side::Left => Toward::Left,
        Side::Right => Toward::Right,
    }
}

/// The corner of the panel that meets the trigger, for gpui-base's placement.
pub(crate) fn anchor(side: Side, align: Align) -> Anchor {
    match (side, align) {
        (Side::Bottom, Align::Start) => Anchor::TopLeft,
        (Side::Bottom, Align::Center) => Anchor::TopCenter,
        (Side::Bottom, Align::End) => Anchor::TopRight,
        (Side::Top, Align::Start) => Anchor::BottomLeft,
        (Side::Top, Align::Center) => Anchor::BottomCenter,
        (Side::Top, Align::End) => Anchor::BottomRight,
        (Side::Right, _) => Anchor::LeftCenter,
        (Side::Left, _) => Anchor::RightCenter,
    }
}

// ── Public API ────────────────────────────
impl Popover {
    /// A popover opened by `trigger` (a Button, an IconButton…); `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>, trigger: impl IntoElement) -> Self {
        Self {
            id: id.into(),
            trigger: trigger.into_any_element(),
            title: None,
            side: Side::default(),
            align: Align::default(),
            open: None,
            on_open_change: None,
            children: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// A heading at the top of the panel.
    pub fn title(mut self, title: impl Into<SharedString>) -> Self {
        self.title = Some(title.into());
        self
    }

    /// Which side of the trigger it opens on.
    pub fn side(mut self, side: Side) -> Self {
        self.side = side;
        self
    }

    /// Where it lines up along that side.
    pub fn align(mut self, align: Align) -> Self {
        self.align = align;
        self
    }

    /// Whether it's open, when the app keeps that (with `on_open_change`); left out, it keeps it itself.
    pub fn open(mut self, open: bool) -> Self {
        self.open = Some(open);
        self
    }

    /// Runs when it opens or closes from the trigger, Escape or a press outside.
    pub fn on_open_change(
        mut self,
        handler: impl Fn(bool, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_open_change = Some(Rc::new(handler));
        self
    }
}

impl ParentElement for Popover {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.children.extend(elements);
    }
}

impl Styled for Popover {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Popover {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let panel = surface(cx)
            .flex()
            .flex_col()
            .gap(t.space_2)
            .max_w(rems(MAX_WIDTH))
            .p(t.space_3)
            .when_some(self.title, |panel, title| {
                panel.child(
                    div()
                        .text_color(t.fg)
                        .text_size(t.text_sm)
                        .font_weight(FontWeight(TITLE_WEIGHT))
                        .child(title),
                )
            })
            .children(self.children);
        let key = |name: &'static str| ElementId::NamedChild(self.id.clone().into(), name.into());
        // An app holding the open state says it; otherwise gpui-base keeps it and says when it changes.
        let leave = closing_state(key("closing"), self.open, window, cx);
        let (open, way) = (leave.read(cx).open, toward(self.side));
        let (live, gone) = if open {
            (Some(panel), None)
        } else {
            (None, Some(panel))
        };
        let copy = gone.and_then(|panel| {
            let state = leave.read(cx).clone();
            // The panel holds the app's own controls: a cover keeps presses from them while it fades.
            let draw = move |_: &mut Window, _: &mut App| {
                let cover = div().absolute().inset_0().occlude();
                div()
                    .relative()
                    .child(panel)
                    .child(cover)
                    .into_any_element()
            };
            closing(&state, way, draw, window, cx)
        });
        // The copy needs a place in the tree while it fades, and the trigger's is the one iro-ui draws.
        let trigger = match copy {
            Some(copy) => div().child(self.trigger).child(copy).into_any_element(),
            None => self.trigger,
        };

        let (motion, placed) = (key("opening"), leave.read(cx).bounds.clone());
        let (seen, handler) = (leave, self.on_open_change);
        let mut popover = Base::new(self.id)
            .anchor(anchor(self.side, self.align))
            .offset(gap(POPOVER_OFFSET, cx))
            .trigger(Trigger(trigger))
            .when_some(self.open, |popover, open| popover.open(open))
            .on_position(move |position, _| placed.set(Some(position.bounds)))
            .on_open_change(move |open, window, cx| {
                seen.update(cx, |state, cx| state.set_open(*open, cx));
                if let Some(handler) = &handler {
                    handler(*open, window, cx);
                }
            })
            .content(move |_, window, cx| match live {
                Some(panel) => opening(motion, way, panel, window, cx).into_any_element(),
                None => div().into_any_element(),
            });
        popover.style().refine(&self.style);
        popover
    }
}
