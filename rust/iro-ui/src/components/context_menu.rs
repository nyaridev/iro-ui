//! ContextMenu: the right-click menu (or Shift+F10) for an area or an object, with the same items as a Menu (the web
//! `ContextMenu`). gpui-base's `Popover`, anchored to a point at the pointer, opens and closes it and moves focus in and
//! back (ADR-0032).

// ── Dependencies ──────────────────────────
use std::cell::Cell;
use std::rc::Rc;

use gpui_kit::base::{Popover, TestSupportExt};
use gpui_kit::prelude::*;
use gpui_kit::{
    Anchor, AnyElement, App, Bounds, ElementId, IntoElement, MouseButton, ParentElement, Pixels,
    Point, SharedString, StyleRefinement, Window, canvas, div,
};

use super::menu::{List, MenuEntry, MenuItem, Run, render_list};
use super::shared::{Toward, Trigger, closing, closing_state, opening};
use crate::root::IroExt;

// ── Types ─────────────────────────────────
/// Opens `items` at the pointer when its area is right-clicked: `ContextMenu::new("file").item(..).child(card)`.
#[derive(IntoElement)]
pub struct ContextMenu {
    id: ElementId,
    entries: Vec<MenuEntry>,
    children: Vec<AnyElement>,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl ContextMenu {
    /// An area that opens a menu; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            entries: Vec::new(),
            children: Vec::new(),
            style: StyleRefinement::default(),
        }
    }

    /// Adds an item.
    pub fn item(mut self, item: MenuItem) -> Self {
        self.entries.push(MenuEntry::Item(item));
        self
    }

    /// Adds a small heading over the items after it.
    pub fn heading(mut self, text: impl Into<SharedString>) -> Self {
        self.entries.push(MenuEntry::Heading(text.into()));
        self
    }

    /// Adds a line between groups.
    pub fn separator(mut self) -> Self {
        self.entries.push(MenuEntry::Separator);
        self
    }
}

impl ParentElement for ContextMenu {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.children.extend(elements);
    }
}

impl Styled for ContextMenu {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for ContextMenu {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let key = |name: &'static str| ElementId::NamedChild(self.id.clone().into(), name.into());
        // Where it opened, from the area's corner; nothing while closed.
        let at = window.use_keyed_state(key("at"), cx, |_, _| None::<Point<Pixels>>);
        let focus = window.use_keyed_state(key("focus"), cx, |_, cx| cx.focus_handle());
        let focus = focus.read(cx).clone();
        let area: Rc<Cell<Bounds<Pixels>>> = Rc::default();
        let opened = *at.read(cx);
        let leave = closing_state(key("closing"), Some(opened.is_some()), window, cx);

        let list = List {
            id: key("list"),
            entries: self.entries,
            header: None,
            width: None,
            context: true,
            inert: opened.is_none(),
        };
        // The popover draws the list while it's open; once it closes, a copy fades out where it was.
        let (live, gone) = if opened.is_some() {
            (Some(list), None)
        } else {
            (None, Some(list))
        };
        let copy = gone.and_then(|list| {
            let (state, held) = (leave.read(cx).clone(), focus.clone());
            let draw = move |window: &mut Window, cx: &mut App| {
                render_list(list, &held, Rc::new(|_, _| {}), window, cx)
            };
            closing(&state, Toward::Down, draw, window, cx)
        });

        let (closed, held, motion) = (at.clone(), focus.clone(), key("opening"));
        let placed = leave.read(cx).bounds.clone();
        let point = opened.unwrap_or_default();
        let menu = Popover::new(key("popover"))
            .absolute()
            .left(point.x)
            .top(point.y)
            .size_0()
            .anchor(Anchor::TopLeft)
            .offset(cx.tokens().context_menu_drop)
            .trigger(Trigger(div().into_any_element()))
            .track_focus(&focus)
            .open(opened.is_some())
            .on_position(move |position, _| placed.set(Some(position.bounds)))
            .on_open_change(move |open, _, cx| {
                if !*open {
                    closed.update(cx, |at, cx| (*at, _) = (None, cx.notify()));
                }
            })
            .content(move |_, window, cx| {
                let Some(list) = live else {
                    return div().into_any_element();
                };
                let popover = cx.entity();
                let dismiss: Run = Rc::new(move |window, cx| {
                    popover.update(cx, |popover, cx| popover.dismiss(window, cx))
                });
                let list = render_list(list, &held, dismiss, window, cx);
                opening(motion, Toward::Down, list, window, cx).into_any_element()
            });

        let (pressed, keyed, measured) = (at.clone(), at, area.clone());
        let mut wrapper = div()
            .id(self.id)
            .test_support()
            .relative()
            .on_mouse_down(MouseButton::Right, move |event, _, cx| {
                let corner = area.get().origin;
                pressed.update(cx, |at, cx| {
                    (*at, _) = (Some(event.position - corner), cx.notify())
                });
            })
            .on_key_down(move |event, _, cx| {
                let keys = &event.keystroke;
                if keys.key == "f10" && keys.modifiers.shift {
                    keyed.update(cx, |at, cx| {
                        (*at, _) = (Some(Point::default()), cx.notify())
                    });
                    cx.stop_propagation();
                }
            })
            .children(self.children)
            .child(
                // Pinned to the corner: an absolute box without insets sits where it would flow.
                canvas(move |bounds, _, _| measured.set(bounds), |_, _, _, _| {})
                    .absolute()
                    .top_0()
                    .left_0()
                    .size_full(),
            )
            .child(menu)
            .children(copy);
        wrapper.style().refine(&self.style);
        wrapper
    }
}
