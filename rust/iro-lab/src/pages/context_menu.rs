//! The ContextMenu page: a menu on a dashed drop area (BlomboUI's) and one on a card, as on the web Lab. Shift+F10
//! opens a menu from a focused control inside its area; these two areas hold none.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, SharedString, Window, div, px};
use iro_ui::{ContextMenu, IconName, IroExt, MenuItem};

use super::kit::{hint, kept, stack};

// ── Constants ─────────────────────────────
/// The drop area: `maxWidth: 224, height: 80`.
const AREA: (f32, f32) = (224., 80.);
/// `.lab-card`'s padding: `24px 32px`.
const CARD_PAD: (f32, f32) = (24., 32.);

// ── Private helpers ───────────────────────
/// An item that writes its name into `last` when picked.
fn pick(label: &'static str, name: &'static str, last: &Entity<SharedString>) -> MenuItem {
    let last = last.clone();
    MenuItem::new(label, move |_, cx| {
        last.update(cx, |last, cx| (*last, _) = (name.into(), cx.notify()))
    })
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let last = kept(
        "context-last",
        SharedString::from("nothing yet"),
        window,
        cx,
    );
    let t = cx.tokens().clone();
    stack()
        .child(
            ContextMenu::new("drop")
                .item(pick("Model info…", "Model info", &last).icon(IconName::Info))
                .item(pick("Add to favorites", "Add to favorites", &last).icon(IconName::Heart))
                .separator()
                .item(pick("Show in folder", "Show in folder", &last).icon(IconName::FolderOpen))
                .item(
                    pick("Move to trash", "Move to trash", &last)
                        .icon(IconName::Trash)
                        .danger(true),
                )
                .child(
                    div()
                        .flex()
                        .items_center()
                        .justify_center()
                        .w(px(AREA.0))
                        .h(px(AREA.1))
                        .text_color(t.fg_3)
                        .text_size(t.text_sm)
                        .border_1()
                        .border_dashed()
                        .border_color(t.line_strong)
                        .rounded(t.radius_lg)
                        .child("Right-click here (or Shift+F10)"),
                ),
        )
        .child(
            ContextMenu::new("card")
                .item(pick("Open", "Open", &last))
                .item(
                    pick("Duplicate", "Duplicate", &last)
                        .icon(IconName::Plus)
                        .shortcut("Ctrl D"),
                )
                .separator()
                .item(
                    pick("Delete", "Delete", &last)
                        .icon(IconName::Close)
                        .danger(true),
                )
                .child(
                    div()
                        .py(px(CARD_PAD.0))
                        .px(px(CARD_PAD.1))
                        .text_color(t.fg_2)
                        .text_size(t.text_sm)
                        .bg(t.surface_2)
                        .border_1()
                        .border_dashed()
                        .border_color(t.line_strong)
                        .rounded(t.radius_lg)
                        .child("Right-click here (or focus it and press Shift+F10)"),
                ),
        )
        .child(hint(format!("Last picked: {}", last.read(cx)), cx))
        .into_any_element()
}
