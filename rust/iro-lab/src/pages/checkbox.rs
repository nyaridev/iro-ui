//! The Checkbox page: on, off, indeterminate and disabled boxes, a "select all" over three items, and one with a
//! description, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::Checkbox;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window};

use super::kit::{kept, row, stack};

// ── Constants ─────────────────────────────
const ITEMS: [&str; 3] = ["Documents", "Images", "Videos"];

// ── Private helpers ───────────────────────
/// A checkbox that keeps its own value, as the web's `defaultChecked` does.
fn kept_box(id: &'static str, initial: bool, window: &mut Window, cx: &mut App) -> Checkbox {
    let on = kept(id, initial, window, cx);
    Checkbox::new(id)
        .checked(*on.read(cx))
        .on_change(move |checked, _, cx| on.update(cx, |on, cx| (*on, _) = (checked, cx.notify())))
}

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let picked = kept("checkbox-picked", vec!["Documents"], window, cx);
    let chosen = picked.read(cx).clone();
    let all = chosen.len() == ITEMS.len();
    let backup = kept_box("backup", true, window, cx)
        .label("Keep a backup copy")
        .description("Saved next to the original.");
    let first = row()
        .child(kept_box("on", true, window, cx).accessibility_label("On"))
        .child(kept_box("off", false, window, cx).accessibility_label("Off"))
        .child(
            Checkbox::new("some")
                .indeterminate(true)
                .accessibility_label("Some"),
        )
        .child(
            Checkbox::new("disabled-on")
                .checked(true)
                .disabled(true)
                .accessibility_label("Disabled on"),
        )
        .child(
            Checkbox::new("disabled-off")
                .disabled(true)
                .accessibility_label("Disabled off"),
        );
    let every = picked.clone();
    stack()
        .child(first)
        .child(
            Checkbox::new("all")
                .label("All file types")
                .checked(all)
                .indeterminate(!all && !chosen.is_empty())
                .on_change(move |checked, _, cx| {
                    every.update(cx, |picked, cx| {
                        *picked = if checked { ITEMS.to_vec() } else { Vec::new() };
                        cx.notify();
                    })
                }),
        )
        .children(ITEMS.map(|item| {
            let picked = picked.clone();
            Checkbox::new(item)
                .label(item)
                .checked(chosen.contains(&item))
                .on_change(move |checked, _, cx| {
                    picked.update(cx, |picked, cx| {
                        picked.retain(|other| *other != item);
                        if checked {
                            picked.push(item);
                        }
                        cx.notify();
                    })
                })
        }))
        .child(backup)
        .into_any_element()
}
