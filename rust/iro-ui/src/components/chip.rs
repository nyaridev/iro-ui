//! Chip: a small tag on a field fill. With `on_click` it toggles (filters); with `on_remove` it gets a × (picked tags).
//! The web `Chip`.

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::Button as Base;
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ClickEvent, ElementId, IntoElement, Pixels, Refineable, SharedString,
    StyleRefinement, Toggled, Window, div, px, transparent_black,
};

use super::icon::Icon;
use super::shared::{ClickHandler, Colors, GROUP, Look, control, focus_ring, keyboard_focus};
use crate::icons::IconName;
use crate::root::IroExt;

// ── Constants ─────────────────────────────
// Literals in chip.css rather than tokens.
/// The icon's size, in the chip's text size.
const ICON_EM: f32 = 1.1;
/// The ×'s size, in the chip's text size.
const REMOVE_ICON_EM: f32 = 0.9;
/// How much shorter a small chip is than `control-sm`.
const SMALL_TRIM: f32 = 4.;
/// The focus ring's gap: 1 px, closer than other controls' 2 px.
const RING_OFFSET: f32 = 1.;
/// The hover group the chip's own icon follows.
const CHIP: &str = "iro-chip";

// ── Types ─────────────────────────────────
/// The chip's height and text size.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    Small,
    #[default]
    Medium,
    /// As tall as a medium control: beside fields.
    Large,
}

/// The main part's layout, the same whether it's a toggle button or plain.
struct Layout {
    gap: Pixels,
    pad: Pixels,
    /// Narrower beside the ×.
    pad_right: Option<Pixels>,
}

/// A tag: `Chip::new("docs", "Documents").count("128").selected(true).on_click(..)`.
#[derive(IntoElement)]
pub struct Chip {
    id: ElementId,
    label: SharedString,
    icon: Option<IconName>,
    count: Option<SharedString>,
    selected: bool,
    size: Size,
    on_click: Option<ClickHandler>,
    on_remove: Option<ClickHandler>,
    remove_label: SharedString,
    style: StyleRefinement,
}

// ── Private helpers ───────────────────────
impl Layout {
    fn apply<E: Styled + FluentBuilder>(&self, main: E) -> E {
        main.flex()
            .flex_1()
            .gap(self.gap)
            .items_center()
            .justify_center()
            .h_full()
            .px(self.pad)
            .when_some(self.pad_right, |main, pad| main.pr(pad))
            .whitespace_nowrap()
    }
}

// ── Public API ────────────────────────────
impl Chip {
    /// A plain, medium chip saying `label`; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>, label: impl Into<SharedString>) -> Self {
        Self {
            id: id.into(),
            label: label.into(),
            icon: None,
            count: None,
            selected: false,
            size: Size::default(),
            on_click: None,
            on_remove: None,
            remove_label: "Remove".into(),
            style: StyleRefinement::default(),
        }
    }

    /// An icon before the text.
    pub fn icon(mut self, icon: IconName) -> Self {
        self.icon = Some(icon);
        self
    }

    /// A small number after the text: how many items match.
    pub fn count(mut self, count: impl Into<SharedString>) -> Self {
        self.count = Some(count.into());
        self
    }

    /// On, for filter chips: the accent tint.
    pub fn selected(mut self, selected: bool) -> Self {
        self.selected = selected;
        self
    }

    /// Its height and text size.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// Makes the chip a toggle button that runs this on a click, Enter or Space.
    pub fn on_click(
        mut self,
        handler: impl Fn(&ClickEvent, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_click = Some(Rc::new(handler));
        self
    }

    /// Adds a × button that runs this.
    pub fn on_remove(
        mut self,
        handler: impl Fn(&ClickEvent, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_remove = Some(Rc::new(handler));
        self
    }

    /// The × button's name for screen readers ("Remove travel"); "Remove" when left out.
    pub fn remove_label(mut self, label: impl Into<SharedString>) -> Self {
        self.remove_label = label.into();
        self
    }
}

impl Styled for Chip {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Chip {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let main_id = ElementId::NamedChild(self.id.clone().into(), "main".into());
        let remove_id = ElementId::NamedChild(self.id.clone().into(), "remove".into());
        let main_focus = self
            .on_click
            .is_some()
            .then(|| keyboard_focus(&main_id, window, cx));
        let remove = self.on_remove.map(|handler| {
            let t = cx.tokens();
            let (ink, hover) = (t.fg_3, t.fg);
            let look = Look {
                border: px(0.),
                ring_offset: px(RING_OFFSET),
                ..Look::new(
                    Colors::bare(ink),
                    Some(Colors::new(hover, t.field_hover, transparent_black())),
                    t.radius_xs,
                    t.focus,
                )
            };
            (
                control(remove_id, look, false, window, cx),
                handler,
                ink,
                hover,
            )
        });

        let t = cx.tokens();
        let (height, text, pad): (Pixels, Pixels, Pixels) = match self.size {
            Size::Small => (t.control_sm - px(SMALL_TRIM), t.text_xs, t.control_pad_sm),
            Size::Medium => (t.control_sm, t.text_sm, t.chip_pad),
            Size::Large => (t.control_md, t.text_sm, t.chip_pad),
        };
        let (fg, bg, edge) = if self.selected {
            (t.fg, t.accent_soft, t.selected_edge)
        } else {
            (t.fg_2, t.field, t.line)
        };
        let (hover_fg, hover_edge) = (t.fg, t.line_strong);
        let count_ink = if self.selected {
            t.chip_picked_count_ink
        } else {
            t.fg_3
        };
        let layout = Layout {
            gap: t.control_gap,
            pad,
            pad_right: remove.as_ref().map(|_| t.space_1),
        };
        let mut content: Vec<AnyElement> = Vec::new();
        if let Some(icon) = self.icon {
            let icon = Icon::new(icon)
                .size(text * ICON_EM)
                .color(fg)
                .when(!self.selected, |icon| {
                    icon.group_hover_color(CHIP, hover_fg)
                });
            content.push(icon.into_any_element());
        }
        content.push(self.label.clone().into_any_element());
        if let Some(count) = self.count {
            let count = div()
                .text_color(count_ink)
                .font_family(cx.iro().fonts().mono.clone())
                .text_size(t.text_2xs)
                .child(count);
            content.push(count.into_any_element());
        }
        let main = match (main_focus, self.on_click) {
            (Some((focus, ring)), Some(handler)) => layout
                .apply(Base::new(main_id))
                .track_focus(&focus)
                .accessibility_label(self.label)
                .aria_toggled(if self.selected {
                    Toggled::True
                } else {
                    Toggled::False
                })
                .relative()
                .cursor_pointer()
                .rounded(t.radius_sm)
                .on_click(move |event, window, cx| handler(event, window, cx))
                .children(content)
                .when(ring, |main| {
                    main.child(focus_ring(t.radius_sm, px(0.), px(RING_OFFSET), t.focus))
                })
                .into_any_element(),
            _ => layout.apply(div()).children(content).into_any_element(),
        };
        let remove_size = t.chip_remove.at(text);
        let space = t.space_1;
        let remove = remove.map(|(control, handler, ink, hover)| {
            control
                .size(remove_size)
                .mr(space)
                .accessibility_label(self.remove_label)
                .on_click(move |event, window, cx| handler(event, window, cx))
                .child(
                    Icon::new(IconName::Close)
                        .size(text * REMOVE_ICON_EM)
                        .color(ink)
                        .group_hover_color(GROUP, hover),
                )
        });

        let mut chip = div()
            .id(self.id)
            .group(CHIP)
            .flex()
            .flex_none()
            .items_center()
            .h(height)
            .text_color(fg)
            .text_size(text)
            .bg(bg)
            .border_1()
            .border_color(edge)
            .rounded(t.radius_sm)
            .when(!self.selected, |chip| {
                chip.hover(move |style| style.text_color(hover_fg).border_color(hover_edge))
            })
            .child(main)
            .children(remove);
        chip.style().refine(&self.style);
        chip
    }
}
