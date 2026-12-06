//! The Chip page: plain at every size, filter toggles with counts, picked with icons, and removable tags, as on the
//! web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::chip::Size;
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window};
use iro_ui::{Chip, IconName};

use super::kit::{row, stack};

// ── Constants ─────────────────────────────
const KINDS: [(&str, &str); 3] = [("Documents", "128"), ("Images", "12"), ("Videos", "3")];
const TAGS: [&str; 3] = ["travel", "family", "summer"];

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let filters = window.use_keyed_state("chip-filters", cx, |_, _| vec!["Documents"]);
    let tags = window.use_keyed_state("chip-tags", cx, |_, _| TAGS.to_vec());
    let (picked, shown) = (filters.read(cx).clone(), tags.read(cx).clone());
    stack()
        .child(
            row()
                .child(Chip::new("small", "small").size(Size::Small))
                .child(Chip::new("medium", "medium"))
                .child(
                    Chip::new("large", "large")
                        .size(Size::Large)
                        .icon(IconName::Info),
                ),
        )
        .child(row().children(KINDS.map(|(name, count)| {
            let filters = filters.clone();
            Chip::new(name, name)
                .count(count)
                .selected(picked.contains(&name))
                .on_click(move |_, _, cx| {
                    filters.update(cx, |filters, cx| {
                        match filters.iter().position(|other| *other == name) {
                            Some(at) => _ = filters.remove(at),
                            None => filters.push(name),
                        }
                        cx.notify();
                    })
                })
        })))
        .child(
            row()
                .child(
                    Chip::new("favorites", "Favorites")
                        .selected(true)
                        .icon(IconName::Heart),
                )
                .child(
                    Chip::new("models", "Models")
                        .icon(IconName::Cube)
                        .count("64"),
                )
                .child(
                    Chip::new("detail", "detail")
                        .size(Size::Small)
                        .on_remove(|_, _, _| {})
                        .remove_label("Remove detail"),
                )
                .child(
                    Chip::new("beside", "Large, beside fields")
                        .size(Size::Large)
                        .selected(true)
                        .icon(IconName::EyeOff),
                ),
        )
        .child(row().children(shown.into_iter().map(|tag| {
            let tags = tags.clone();
            Chip::new(tag, tag)
                .remove_label(format!("Remove {tag}"))
                .on_remove(move |_, _, cx| {
                    tags.update(cx, |tags, cx| {
                        tags.retain(|other| *other != tag);
                        cx.notify();
                    })
                })
        })))
        .into_any_element()
}
