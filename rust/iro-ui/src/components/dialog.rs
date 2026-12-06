//! Dialog: a centered modal window over a dimmed backdrop, with a title, a scrolling body and a footer, the web
//! `Dialog`. gpui-base's `Dialog` traps focus and closes it on Escape or a press on the backdrop; iro-ui moves focus
//! in when it opens and back when it closes, and keeps Enter for the controls inside (ADR-0032).

// ── Dependencies ──────────────────────────
use std::rc::Rc;

use gpui_kit::base::Dialog as Base;
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, FocusHandle, FontWeight, IntoElement, Keystroke, ParentElement,
    Pixels, SharedString, StyleRefinement, Window, div, px, relative, rems,
};

use super::icon_button::{self, IconButton};
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Measure;

// ── Constants ─────────────────────────────
// Literals in dialog.css rather than tokens.
/// The small window: `--dialog-width: 24rem`.
const SMALL: f32 = 24.;
/// The large window: `--dialog-width: 48rem`.
const LARGE: f32 = 48.;
/// The title's weight: `font-weight: 600`.
const TITLE_WEIGHT: f32 = 600.;
/// The page height `dialog-max-height` was exported at (ADR-0025).
const EXPORT_HEIGHT: f32 = 720.;

// ── Types ─────────────────────────────────
/// The window's width.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum Size {
    /// 24rem.
    Small,
    /// The style's dialog width.
    #[default]
    Medium,
    /// 48rem.
    Large,
}

/// What runs when it opens or closes, with the new state.
type OpenChange = Rc<dyn Fn(bool, &mut Window, &mut App)>;

/// What a Dialog keeps between frames: whether it was open, and what had focus before it opened.
#[derive(Default)]
struct Kept {
    open: bool,
    before: Option<FocusHandle>,
}

/// A modal window the app opens: `Dialog::new("export").open(open).on_open_change(..).title("Export").child(..)`.
#[derive(IntoElement)]
pub struct Dialog {
    id: ElementId,
    open: bool,
    on_open_change: Option<OpenChange>,
    title: Option<SharedString>,
    description: Option<SharedString>,
    children: Vec<AnyElement>,
    footer: Vec<AnyElement>,
    size: Size,
    width: Option<Pixels>,
    bare: bool,
    accessibility_label: Option<SharedString>,
    close_label: SharedString,
    style: StyleRefinement,
}

// ── Public API ────────────────────────────
impl Dialog {
    /// A closed dialog; `id` is unique among its siblings.
    pub fn new(id: impl Into<ElementId>) -> Self {
        Self {
            id: id.into(),
            open: false,
            on_open_change: None,
            title: None,
            description: None,
            children: Vec::new(),
            footer: Vec::new(),
            size: Size::default(),
            width: None,
            bare: false,
            accessibility_label: None,
            close_label: "Close".into(),
            style: StyleRefinement::default(),
        }
    }

    /// Whether it's shown; the app keeps this and sets it from `on_open_change`.
    pub fn open(mut self, open: bool) -> Self {
        self.open = open;
        self
    }

    /// Runs with `false` when it asks to close: Escape, the ×, or a press on the backdrop.
    pub fn on_open_change(
        mut self,
        handler: impl Fn(bool, &mut Window, &mut App) + 'static,
    ) -> Self {
        self.on_open_change = Some(Rc::new(handler));
        self
    }

    /// The heading, with the × beside it; it also names the window. Left out, so is the ×.
    pub fn title(mut self, title: impl Into<SharedString>) -> Self {
        self.title = Some(title.into());
        self
    }

    /// A line under the title, read with it.
    pub fn description(mut self, description: impl Into<SharedString>) -> Self {
        self.description = Some(description.into());
        self
    }

    /// Adds an action to the footer, right-aligned: Cancel, then the main action.
    pub fn footer(mut self, action: impl IntoElement) -> Self {
        self.footer.push(action.into_any_element());
        self
    }

    /// The window's width.
    pub fn size(mut self, size: Size) -> Self {
        self.size = size;
        self
    }

    /// The window's width in place of `size`; it still never leaves the window.
    pub fn width(mut self, width: Pixels) -> Self {
        self.width = Some(width);
        self
    }

    /// No padding or scrolling of its own: the children fill the window (several panes).
    pub fn bare(mut self, bare: bool) -> Self {
        self.bare = bare;
        self
    }

    /// The window's name when it has no title.
    pub fn accessibility_label(mut self, label: impl Into<SharedString>) -> Self {
        self.accessibility_label = Some(label.into());
        self
    }

    /// The ×'s name: "Close" by default.
    pub fn close_label(mut self, label: impl Into<SharedString>) -> Self {
        self.close_label = label.into();
        self
    }
}

impl ParentElement for Dialog {
    fn extend(&mut self, elements: impl IntoIterator<Item = AnyElement>) {
        self.children.extend(elements);
    }
}

impl Styled for Dialog {
    fn style(&mut self) -> &mut StyleRefinement {
        &mut self.style
    }
}

impl RenderOnce for Dialog {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let t = cx.tokens().clone();
        let fonts = cx.iro().fonts().clone();
        let id = self.id.clone();
        let key = |part: &str| ElementId::NamedChild(id.clone().into(), part.to_string().into());
        // gpui-base makes a new handle per `Dialog::new`; the trap needs the same one every frame.
        let host = window.use_keyed_state(key("focus"), cx, |_, cx| cx.focus_handle());
        let host = host.read(cx).clone();
        let kept = window.use_keyed_state(key("kept"), cx, |_, _| Kept::default());

        // Opening moves focus to the window's first control, as the web's does; closing gives it back.
        if self.open != kept.read(cx).open {
            if self.open {
                let before = window.focused(cx);
                kept.update(cx, |kept, _| *kept = Kept { open: true, before });
                let host = host.clone();
                // Once this frame is drawn and its controls are in the tab order, a Tab from the window itself lands on
                // the first one. Root owns Tab and keeps it inside gpui-base's trap; its action isn't public, so the
                // key goes through Root's binding.
                window.defer(cx, move |window, cx| {
                    host.focus(window, cx);
                    window.dispatch_keystroke(Keystroke::parse("tab").expect("a key"), cx);
                });
            } else {
                let before = kept.update(cx, |kept, _| std::mem::take(kept).before);
                if let Some(before) = before {
                    window.defer(cx, move |window, cx| before.focus(window, cx));
                }
            }
        }

        let close = self.on_open_change.clone();
        let header = self.title.clone().map(|title| {
            let pad = &t.dialog_head_pad;
            let description = self.description.clone().map(|text| {
                div()
                    .mt(t.dialog_desc_gap)
                    .mb(t.dialog_desc_end)
                    .text_color(t.fg_3)
                    .child(text)
            });
            // "1 / -1" runs it under the title and the ×; a column number keeps it under the title.
            let under_both = matches!(t.dialog_desc_columns, Measure::Keyword(_));
            let (beside, below) = if under_both {
                (None, description)
            } else {
                (description, None)
            };
            let title_font = if t.dialog_title_font == t.font_display {
                fonts.display.clone()
            } else {
                fonts.ui.clone()
            };
            let title = div()
                .flex()
                .items_center()
                .min_h(t.control_sm)
                .font_family(title_font)
                .text_size(t.dialog_title_size)
                .font_weight(FontWeight(TITLE_WEIGHT))
                .map(|title| match &t.dialog_title_leading {
                    Measure::Length(length) => title.line_height(length.at(t.dialog_title_size)),
                    Measure::Number(number) => title.line_height(relative(*number)),
                    _ => title,
                })
                .child(title);
            div()
                .flex()
                .flex_col()
                .pt(pad.top)
                .pr(pad.right)
                .pb(pad.bottom)
                .pl(pad.left)
                .border_b(t.dialog_head_rule)
                .border_color(t.line)
                .child(
                    div()
                        .flex()
                        .items_start()
                        .gap(t.space_2)
                        .child(
                            div()
                                .flex()
                                .flex_col()
                                .flex_1()
                                .min_w_0()
                                .child(title)
                                .children(beside),
                        )
                        .child(
                            IconButton::new(
                                key("close"),
                                IconName::Close,
                                self.close_label.clone(),
                            )
                            .size(icon_button::Size::Small)
                            .tooltip(false)
                            .on_click(move |_, window, cx| {
                                if let Some(close) = close.as_ref() {
                                    close(false, window, cx);
                                }
                            }),
                        ),
                )
                .children(below)
        });

        let body = (!self.children.is_empty()).then(|| {
            let pad = &t.dialog_body_pad;
            div()
                .id(key("body"))
                .flex_1()
                .min_h_0()
                .map(|body| {
                    if self.bare {
                        body.flex().flex_col().overflow_hidden()
                    } else {
                        body.pt(pad.top)
                            .pr(pad.right)
                            .pb(pad.bottom)
                            .pl(pad.left)
                            .overflow_y_scroll()
                    }
                })
                .children(self.children)
        });

        let footer = (!self.footer.is_empty()).then(|| {
            div()
                .flex()
                .flex_wrap()
                .gap(t.space_2)
                .justify_end()
                .py(t.space_3)
                .px(t.space_5)
                .bg(t.dialog_foot_fill)
                .border_t_1()
                .border_color(t.line)
                .rounded_b(t.radius_xl)
                .children(self.footer)
        });

        let rem = window.rem_size();
        let width = self.width.unwrap_or(match self.size {
            Size::Small => rems(SMALL).to_pixels(rem),
            Size::Medium => t.dialog_width,
            Size::Large => rems(LARGE).to_pixels(rem),
        });
        let viewport = window.viewport_size();
        let room = viewport.width - t.space_4 * 2.;
        // shortcut: the token is the window's height less a margin (kami, sumi) or 88 % of it up to 900 px (kon),
        // frozen at a 720 px page; moving it by the window's extra height is exact for the first, near for kon.
        let tallest = (t.dialog_max_height + viewport.height - px(EXPORT_HEIGHT)).max(px(0.));
        let mut panel = div()
            .id(key("window"))
            // A press on the window mustn't reach the backdrop under it, which closes it.
            .occlude()
            .flex()
            .flex_col()
            .w(width.min(room))
            .max_h(tallest)
            .text_color(t.fg)
            .font_family(fonts.ui.clone())
            .text_size(t.text_sm)
            .line_height(relative(t.leading))
            .bg(t.dialog_fill)
            .border_1()
            .border_color(t.line_strong)
            .rounded(t.radius_xl)
            .shadow(t.shadow_pop.clone())
            .children(header)
            .children(body)
            .children(footer);
        panel.style().refine(&self.style);

        let change = self.on_open_change;
        Base::new(cx)
            .focus_handle(host)
            .open(self.open)
            .on_open_change(move |open, _, window, cx| {
                if let Some(change) = change.as_ref() {
                    change(open, window, cx);
                }
            })
            // Enter belongs to the controls inside: a text field, the focused button.
            .on_ok(|_, _, _| false)
            .when_some(self.title.or(self.accessibility_label), |dialog, label| {
                dialog.accessibility_label(label)
            })
            .when_some(self.description, |dialog, text| {
                dialog.accessibility_description(text)
            })
            .backdrop(div().size_full().bg(t.overlay))
            .child(panel)
    }
}
