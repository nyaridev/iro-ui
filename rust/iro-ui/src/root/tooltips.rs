//! The window's tooltip layer: gpui-base's `TooltipOverlay`, held by a plugin on gpui-base's `Root` so every window
//! with a `Root` has one.

// ── Dependencies ──────────────────────────
use gpui_kit::base::{Root, RootPlugin, TooltipOverlay};
use gpui_kit::{App, AppContext, Context, Entity, IntoElement, Render, Window};

// ── Types ─────────────────────────────────
/// Holds the window's overlay and draws it over the app.
struct Tooltips {
    overlay: Entity<TooltipOverlay>,
}

impl Render for Tooltips {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        self.overlay.clone()
    }
}

impl RootPlugin for Tooltips {}

// ── Public API ────────────────────────────
/// Gives every `Root` made from now on a tooltip layer.
pub(crate) fn register(cx: &mut App) {
    Root::register_plugin::<Tooltips>(cx, |_, cx| Tooltips {
        overlay: cx.new(|_| TooltipOverlay::new()),
    });
}

/// The window's tooltip overlay; `None` when the window's root isn't gpui-base's `Root`.
pub(crate) fn tooltip_overlay(window: &Window, cx: &App) -> Option<Entity<TooltipOverlay>> {
    let root = window.root::<Root>().flatten()?;
    let tooltips = root.read(cx).plugin::<Tooltips>()?;
    Some(tooltips.read(cx).overlay.clone())
}
