//! Toasts: short messages stacked in a bottom corner that close on their own, the web `Toaster` and `toast()`.
//! gpui-base's `ToastManager` keeps their order, limit and timeouts; iro-ui keeps one per app, ticks its clock while
//! toasts show and draws the column from gpui-base's `Toast` (ADR-0032).

// ── Dependencies ──────────────────────────
use std::rc::Rc;
use std::time::Duration;

use gpui_kit::base::{
    Toast as Base, ToastManager, ToastMotion, ToastOptions, ToastTransitionStatus,
};
use gpui_kit::prelude::*;
use gpui_kit::{
    AnyElement, App, ElementId, FontWeight, Global, IntoElement, Pixels, Role, SharedString,
    Window, anchored, deferred, div, point, px, relative,
};

use super::button::{self, Button};
use super::icon::Icon;
pub use super::notice::Tone;
use super::shared::{Colors, GROUP, Look, control};
use crate::icons::IconName;
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
/// How long a toast stays: `TIMEOUT` in Toaster.tsx.
const TIMEOUT: Duration = Duration::from_millis(3800);
/// How long an error stays, so there's time to read what went wrong: `ERROR_TIMEOUT`.
const ERROR_TIMEOUT: Duration = Duration::from_millis(7000);
/// Toasts shown at once; older ones wait: `LIMIT`.
const LIMIT: usize = 4;
/// shortcut: the clock is checked this often while toasts show, so one closes up to this late; a timer at the next
/// deadline needs `ToastManager` to say when that is.
const TICK: Duration = Duration::from_millis(250);
// Literals in toaster.css rather than tokens.
/// The ×'s icon: `0.95em`.
const CLOSE_ICON_EM: f32 = 0.95;
/// The link's side padding and pull, as a share of `space-2`: `calc(var(--iro-space-2) * 0.75)`.
const LINK_SHARE: f32 = 0.75;
/// The link's padding above and below: `padding: 2px …`.
const LINK_PAD_Y: f32 = 2.;
/// The toaster's layer above dialogs (gpui-base's dialogs take 10 and up).
const PRIORITY: usize = 60;

// ── Types ─────────────────────────────────
/// What a toast's action and the app run.
type Run = Rc<dyn Fn(&mut Window, &mut App)>;

/// One toast: `toast(Toast::new("Workflow saved").tone(Tone::Success), cx)`.
#[derive(Clone)]
pub struct Toast {
    title: SharedString,
    description: Option<SharedString>,
    tone: Tone,
    action: Option<(SharedString, Run)>,
    timeout: Option<Duration>,
}

/// Which toast `toast` showed, for `dismiss_toast`.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
pub struct ToastId(u64);

/// The app's toasts, in the order they came.
struct Toasts {
    manager: ToastManager<ToastId, Toast>,
    next: u64,
    hovered: bool,
    ticking: bool,
}

impl Global for Toasts {}

/// Draws the app's toasts: put one in each window's root view.
#[derive(IntoElement)]
pub struct Toaster {
    close_label: SharedString,
    offset: Pixels,
}

// ── Private helpers ───────────────────────
/// The app's toasts, made on first use. They appear and go at once: the web's slide in and out isn't drawn yet.
fn toasts(cx: &mut App) -> &mut Toasts {
    if !cx.has_global::<Toasts>() {
        let motion = ToastMotion {
            duration: Duration::ZERO,
            exit_duration: Duration::ZERO,
            ..ToastMotion::default()
        };
        cx.set_global(Toasts {
            manager: ToastManager::new(motion),
            next: 0,
            hovered: false,
            ticking: false,
        });
    }
    cx.global_mut::<Toasts>()
}

/// A side of the toaster's `inset-inline` ("auto 16px"): its distance, or `None` for `auto`.
fn inset(side: Option<&str>) -> Option<f32> {
    side.and_then(|side| side.trim_end_matches("px").parse().ok())
}

/// One toast's card.
fn card(
    id: ToastId,
    toast: Toast,
    close_label: SharedString,
    window: &mut Window,
    cx: &mut App,
) -> AnyElement {
    let t = cx.tokens().clone();
    let fonts = cx.iro().fonts().clone();
    let ink = match toast.tone {
        Tone::Info => t.info,
        Tone::Success => t.success,
        Tone::Warning => t.warning,
        Tone::Danger => t.danger,
    };
    let key = |part: &str| ElementId::NamedInteger(format!("iro-toast-{part}").into(), id.0);
    let pad = &t.toast_pad;
    let line = t.text_sm * t.leading;
    let (side, below) = (
        t.toast_action_side.as_ref() != "none",
        t.toast_action_below.as_ref() != "none",
    );
    let action = toast.action.map(|(label, run)| {
        let on_click = move |_: &_, window: &mut Window, cx: &mut App| run(window, cx);
        if below {
            link(key("link"), label, on_click, &t, window, cx)
        } else {
            Button::new(key("action"), label)
                .size(button::Size::Small)
                .on_click(on_click)
                .into_any_element()
        }
    });
    let (beside, under) = match action {
        Some(action) if below => (None, Some(action)),
        Some(action) if side => (Some(action), None),
        _ => (None, None),
    };
    let close = close_button(key("close"), id, close_label, &t, window, cx);
    Base::new(key("card"))
        .aria_label(toast.title.clone())
        .text_color(t.fg)
        .font_family(fonts.ui)
        .text_size(t.text_sm)
        .line_height(relative(t.leading))
        .bg(t.surface_3)
        .border_1()
        .border_color(t.line_strong)
        .rounded(t.radius_lg)
        .shadow(t.shadow_pop.clone())
        .child(
            div()
                .flex()
                .items_start()
                .gap(t.toast_gap)
                .pt(pad.top)
                .pr(pad.right)
                .pb(pad.bottom)
                .pl(pad.left)
                .child(
                    // As tall as the title's line, so the icon sits on it: `height: 1lh`.
                    div().flex().flex_none().items_center().h(line).child(
                        Icon::new(toast.tone.icon(&t))
                            .size(t.toast_icon.at(t.text_sm))
                            .color(ink),
                    ),
                )
                .child(
                    div()
                        .flex()
                        .flex_col()
                        .flex_1()
                        .items_start()
                        .min_w_0()
                        .py(t.toast_text_pad)
                        .child(
                            div()
                                .font_weight(FontWeight(t.toast_title_weight))
                                .child(toast.title),
                        )
                        .children(
                            toast.description.map(|text| {
                                div().text_color(t.fg_2).text_size(t.text_xs).child(text)
                            }),
                        )
                        .children(under),
                )
                .children(beside)
                .child(close),
        )
        .into_any_element()
}

/// The action as a link under the message, its text lined up with the message's.
fn link(
    id: ElementId,
    label: SharedString,
    on_click: impl Fn(&gpui_kit::ClickEvent, &mut Window, &mut App) + 'static,
    t: &Tokens,
    window: &mut Window,
    cx: &mut App,
) -> AnyElement {
    let look = Look {
        border: px(0.),
        ring_offset: px(1.),
        ..Look::new(
            Colors::bare(t.accent_ink),
            Some(Colors::new(
                t.accent_ink,
                t.field,
                gpui_kit::transparent_black(),
            )),
            t.radius_sm,
            t.focus,
        )
    };
    let share = t.space_2 * LINK_SHARE;
    control(id, look, false, window, cx)
        .accessibility_label(label.clone())
        .mt(share)
        .ml(-share)
        .py(px(LINK_PAD_Y))
        .px(share)
        .font_weight(FontWeight(t.weight_strong))
        .on_click(on_click)
        .child(label)
        .into_any_element()
}

/// The × that closes the toast.
fn close_button(
    id: ElementId,
    toast: ToastId,
    label: SharedString,
    t: &Tokens,
    window: &mut Window,
    cx: &mut App,
) -> AnyElement {
    let size = t.toast_close.at(t.text_sm);
    let look = Look {
        border: px(0.),
        ring_offset: px(1.),
        ..Look::new(
            Colors::bare(t.fg_3),
            Some(Colors::new(
                t.fg,
                t.field_hover,
                gpui_kit::transparent_black(),
            )),
            t.radius_xs,
            t.focus,
        )
    };
    control(id, look, false, window, cx)
        .accessibility_label(label)
        .flex()
        .items_center()
        .justify_center()
        .size(size)
        .on_click(move |_, _, cx| dismiss_toast(toast, cx))
        .child(
            Icon::new(IconName::Close)
                .size(t.text_sm * CLOSE_ICON_EM)
                .color(t.fg_3)
                .group_hover_color(GROUP, t.fg),
        )
        .into_any_element()
}

// ── Public API ────────────────────────────
impl Toast {
    /// A toast saying `title`, in the info tone.
    pub fn new(title: impl Into<SharedString>) -> Self {
        Self {
            title: title.into(),
            description: None,
            tone: Tone::default(),
            action: None,
            timeout: None,
        }
    }

    /// A line under the title.
    pub fn description(mut self, description: impl Into<SharedString>) -> Self {
        self.description = Some(description.into());
        self
    }

    /// What it says about things: its icon and the icon's color. `Danger` stays longer.
    pub fn tone(mut self, tone: Tone) -> Self {
        self.tone = tone;
        self
    }

    /// One action in it (Undo, Open, Retry): a button beside the text, or a link under it, as the style draws it.
    pub fn action(
        mut self,
        label: impl Into<SharedString>,
        handler: impl Fn(&mut Window, &mut App) + 'static,
    ) -> Self {
        self.action = Some((label.into(), Rc::new(handler)));
        self
    }

    /// How long it stays (3.8 s, errors 7 s); `Duration::ZERO` keeps it until it's closed.
    pub fn timeout(mut self, timeout: Duration) -> Self {
        self.timeout = Some(timeout);
        self
    }
}

impl Toaster {
    /// Draws the toasts; each one's × is named "Dismiss".
    pub fn new() -> Self {
        Self {
            close_label: "Dismiss".into(),
            offset: px(0.),
        }
    }

    /// The name of each toast's ×.
    pub fn close_label(mut self, label: impl Into<SharedString>) -> Self {
        self.close_label = label.into();
        self
    }

    /// How much further in the toasts sit from the window's bottom and their corner's side: for a window that draws
    /// its body inside a see-through margin.
    pub fn offset(mut self, offset: Pixels) -> Self {
        self.offset = offset;
        self
    }
}

impl Default for Toaster {
    fn default() -> Self {
        Self::new()
    }
}

/// Shows a toast in every window's `Toaster`; returns its id for `dismiss_toast`.
pub fn toast(toast: Toast, cx: &mut App) -> ToastId {
    let now = cx.background_executor().now();
    let timeout = match toast.timeout {
        Some(Duration::ZERO) => None,
        Some(timeout) => Some(timeout),
        None if toast.tone == Tone::Danger => Some(ERROR_TIMEOUT),
        None => Some(TIMEOUT),
    };
    let toasts = toasts(cx);
    let id = ToastId(toasts.next);
    toasts.next += 1;
    toasts
        .manager
        .push(id, toast, ToastOptions { timeout }, now);
    cx.refresh_windows();
    id
}

/// Closes a toast early.
pub fn dismiss_toast(id: ToastId, cx: &mut App) {
    let now = cx.background_executor().now();
    if toasts(cx).manager.dismiss(&id, now) {
        cx.refresh_windows();
    }
}

impl RenderOnce for Toaster {
    fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement {
        let now = cx.background_executor().now();
        let kept = toasts(cx);
        let paused = kept.hovered;
        kept.manager.advance(now, paused);
        let shown: Vec<_> = kept
            .manager
            .visible(LIMIT)
            .filter(|(_, _, status)| *status != ToastTransitionStatus::Ending)
            .map(|(id, toast, _)| (*id, toast.clone()))
            .collect();
        if shown.is_empty() {
            kept.hovered = false;
            return div().into_any_element();
        }
        // Time moves only while something looks at it: a check every tick, until the last toast goes.
        if !kept.ticking {
            kept.ticking = true;
            // On the app, not this window: closing it mustn't stop the other windows' toasts.
            cx.spawn(async move |cx| {
                cx.background_executor().timer(TICK).await;
                cx.update(|cx| {
                    toasts(cx).ticking = false;
                    cx.refresh_windows();
                });
            })
            .detach();
        }

        let t = cx.tokens().clone();
        let mut sides = t.toaster_inset.split_whitespace();
        let (start, end) = (inset(sides.next()), inset(sides.next()));
        let viewport = window.viewport_size();
        let width = t
            .toaster_width
            .min(viewport.width - (t.space_4 + self.offset) * 2.);
        let cards: Vec<_> = shown
            .into_iter()
            .map(|(id, toast)| card(id, toast, self.close_label.clone(), window, cx))
            .collect();
        let column = div()
            .id("iro-toaster")
            .role(Role::Group)
            .flex()
            // The web's list is newest first and the manager's oldest first, so each flow runs the other way here:
            // `column` puts the newest on top, `column-reverse` at the bottom.
            .map(|column| {
                if t.toaster_flow.as_ref() == "column-reverse" {
                    column.flex_col()
                } else {
                    column.flex_col_reverse()
                }
            })
            .gap(t.space_2)
            .w(width)
            .on_hover(|hovered, window, cx| {
                toasts(cx).hovered = *hovered;
                window.refresh();
            })
            .children(cards);
        deferred(
            anchored().position(point(px(0.), px(0.))).child(
                // A box over the window with no listeners of its own: it places the column and lets presses through.
                div()
                    .w(viewport.width)
                    .h(viewport.height)
                    .flex()
                    .flex_col()
                    .justify_end()
                    .pb(t.space_4 + self.offset)
                    .map(|host| match (start, end) {
                        (Some(start), _) => host.items_start().pl(px(start) + self.offset),
                        (_, Some(end)) => host.items_end().pr(px(end) + self.offset),
                        _ => host.items_center(),
                    })
                    .child(column),
            ),
        )
        .with_priority(PRIORITY)
        .into_any_element()
    }
}
