//! The Menu page: menus from text buttons and an IconButton, with icons, shortcuts, a separator, danger and disabled
//! items, a mode picked with a check under a heading, and a header over the items, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Entity, SharedString, Window, div, px};
use iro_ui::icon_button::Variant;
use iro_ui::menu::Align;
use iro_ui::{Badge, Button, IconButton, IconName, IroExt, Menu, MenuItem};

use super::kit::{hint, kept, row, stack};

// ── Constants ─────────────────────────────
/// The first pass a generation starts from, and its icon.
const STARTS: [(&str, IconName); 3] = [
    ("Text to image", IconName::Type),
    ("Image to image", IconName::Image),
    ("Inpaint", IconName::Pencil),
];
/// The signed-in menu's width: `width={264}`.
const WIDE: f32 = 264.;

// ── Private helpers ───────────────────────
/// An item that writes its name into `last` when picked.
fn pick(label: &'static str, last: &Entity<SharedString>) -> MenuItem {
    let last = last.clone();
    MenuItem::new(label, move |_, cx| {
        last.update(cx, |last, cx| (*last, _) = (label.into(), cx.notify()))
    })
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let last = kept("menu-last", SharedString::from("nothing yet"), window, cx);
    let start = kept("menu-start", SharedString::from("Inpaint"), window, cx);
    let current = start.read(cx).clone();
    let t = cx.tokens().clone();

    let starts = STARTS.iter().fold(
        Menu::new(
            "starts",
            Button::new("starts-trigger", format!("Starts from: {current}")),
        )
        .heading("First pass"),
        |menu, &(label, icon)| {
            let start = start.clone();
            menu.item(
                MenuItem::new(label, move |_, cx| {
                    start.update(cx, |start, cx| (*start, _) = (label.into(), cx.notify()))
                })
                .icon(icon)
                .checked(current == label),
            )
        },
    );

    stack()
        .child(
            row()
                .child(
                    Menu::new(
                        "actions",
                        Button::new("actions-trigger", "Open menu").icon(IconName::MoreHorizontal),
                    )
                    .item(
                        pick("Duplicate", &last)
                            .icon(IconName::Duplicate)
                            .shortcut("Ctrl D"),
                    )
                    .item(pick("Edit in the editor", &last).icon(IconName::Flow))
                    .item(pick("Export", &last).icon(IconName::TrayOut))
                    .separator()
                    .item(pick("Delete", &last).icon(IconName::Trash).danger(true)),
                )
                .child(starts)
                .child(
                    Menu::new("account", Button::new("account-trigger", "Signed in"))
                        .width(px(WIDE))
                        .align(Align::End)
                        .header(
                            div()
                                .p(t.space_2)
                                .text_color(t.fg_3)
                                .text_size(t.text_2xs)
                                .child("Signed in as Ada"),
                        )
                        .item(
                            pick("Settings", &last)
                                .icon(IconName::Settings)
                                .hint(Badge::new("2")),
                        )
                        .separator()
                        .item(pick("Sign out", &last).icon(IconName::LogOut)),
                ),
        )
        .child(
            row()
                .child(
                    Menu::new(
                        "more",
                        IconButton::new("more-trigger", IconName::Info, "More actions")
                            .variant(Variant::Secondary),
                    )
                    .item(
                        pick("Duplicate", &last)
                            .icon(IconName::Plus)
                            .shortcut("Ctrl D"),
                    )
                    .item(pick("Rename", &last).icon(IconName::Check).shortcut("F2"))
                    .item(pick("Show in folder", &last).icon(IconName::Info))
                    .item(pick("Export (soon)", &last).disabled(true))
                    .separator()
                    .item(pick("Delete", &last).icon(IconName::Close).danger(true)),
                )
                .child(
                    Menu::new("sort", Button::new("sort-trigger", "Sort by"))
                        .item(pick("Newest", &last))
                        .item(pick("Oldest", &last))
                        .item(pick("Name", &last)),
                ),
        )
        .child(hint(format!("Last picked: {}", last.read(cx)), cx))
        .into_any_element()
}
