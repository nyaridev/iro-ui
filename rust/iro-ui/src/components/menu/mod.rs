//! Menu: a list of actions that opens from a trigger (a ⋯ button, a split button's arrow), the web `Menu`. gpui-base's
//! `Popover` opens it, closes it and moves focus in and back; the list's keys are iro-ui's (ADR-0032).

mod list;

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::Popover;
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, IntoElement, Pixels, SharedString, StyleRefinement, Window,
};

pub use super::popover::{Align, Side};
use super::shared::{LIST_OFFSET, Trigger, gap};
use crate::icons::IconName;
pub(crate) use list::{List, Run, render_list};

// ── Types ─────────────────────────────────
/// One action in a menu: `MenuItem::new("Duplicate", |window, cx| ..).icon(IconName::Duplicate)`.
pub struct MenuItem {
    label: SharedString,
    on_select: Run,
    icon: Option<IconName>,
    shortcut: Option<SharedString>,
    hint: Option<AnyElement>,
    danger: bool,
    disabled: bool,
    checked: Option<bool>,
}

/// A menu's line: an item, a small heading over the items after it, or a line between groups.
pub enum MenuEntry {
    Item(MenuItem),
    Heading(SharedString),
    Separator,
}

/// A dropdown menu of actions: `Menu::new("more", IconButton::new(..)).item(..).separator().item(..)`.
#[derive(IntoElement)]
pub struct Menu {
    id: ElementId,
    trigger: AnyElement,
    entries: Vec<MenuEntry>,
    header: Option<AnyElement>,
    width: Option<Pixels>,
    side: Side,
    align: Align,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl MenuItem {
    /// An item saying `label` (unique within its menu; typing its first letter jumps to it) that runs `on_select`.
    pub fn new(
        label: impl Into<SharedString>,
        on_select: impl Fn(&mut Window, &mut App) + 'static,
    ) -> Self {
        Self {
            label: label.into(),
            on_select: Rc::new(on_select),
            icon: None,
            shortcut: None,
            hint: None,
            danger: false,
            disabled: false,
            checked: None,
        }
    }

    /// An icon before the label; the menu gives every item an icon column once one has an icon.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// Shown at the end as a reminder ("Ctrl D"); it doesn't bind the key.
    pub fn shortcut(mut self, keys: impl Into<SharedString>) -> Self {
        self.shortcut = Some(keys.into());
        self
    }

    /// Something after the label, before the shortcut: a count, a badge.
    pub fn hint(mut self, hint: impl IntoElement) -> Self {
        self.hint = Some(hint.into_any_element());
        self
    }

    /// Destructive: drawn in the danger color.
    pub fn danger(mut self, danger: bool) -> Self {
        self.danger = danger;
        self
    }

    /// Can't be run or highlighted.
    pub fn disabled(mut self, disabled: bool) -> Self {
        self.disabled = disabled;
        self
    }

    /// One choice of several (a mode): a check at the end marks the current one.
    pub fn checked(mut self, checked: bool) -> Self {
        self.checked = Some(checked);
        self
    }
}

impl Menu {
    /// A menu opened by `trigger`; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>, trigger: impl IntoElement) -> Self {
        Self {
            id: id.into(),
            trigger: trigger.into_any_element(),
            entries: Vec::new(),
            header: None,
            width: None,
            side: Side::Bottom,
            align: Align::Start,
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

    /// Something above the items: who's signed in, a search box.
    pub fn header(mut self, header: impl IntoElement) -> Self {
        self.header = Some(header.into_any_element());
        self
    }

    /// The list's width; the style's menu width when left out.
    pub fn width(mut self, width: Pixels) -> Self {
        self.width = Some(width);
        self
    }

    /// Which side of the trigger it opens on.
    pub fn side(mut self, side: Side) -> Self {
        self.side = side;
        self
    }

    /// Where it lines up along that side (the start by default).
    pub fn align(mut self, align: Align) -> Self {
        self.align = align;
        self
    }
}

impl Styled for Menu {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Menu {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let list_id = ElementId::NamedChild(self.id.clone().into(), "list".into());
        let focus = window.use_keyed_state(
            ElementId::NamedChild(self.id.clone().into(), "focus".into()),
            cx,
            |_, cx| cx.focus_handle(),
        );
        let focus = focus.read(cx).clone();
        let list = List {
            id: list_id,
            entries: self.entries,
            header: self.header,
            width: self.width,
            context: false,
        };
        let held = focus.clone();
        let mut menu = Popover::new(self.id)
            .anchor(super::popover::anchor(self.side, self.align))
            .offset(gap(LIST_OFFSET, cx))
            .trigger(Trigger(self.trigger))
            .track_focus(&focus)
            .content(move |_, window, cx| {
                let popover = cx.entity();
                let dismiss: Run = Rc::new(move |window, cx| {
                    popover.update(cx, |popover, cx| popover.dismiss(window, cx))
                });
                render_list(list, &held, dismiss, window, cx)
            });
        menu.style().refine(&self.style);
        menu
    }
}
