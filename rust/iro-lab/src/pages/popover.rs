//! The Popover page: a note, a small form with a title, one on the right of an IconButton, and a controlled one closed
//! from inside, as on the web Lab. gpui-base places a right-side popover centered, where the web's starts at the top.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Variant};
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, Window, div, px};
use iro_ui::popover::{Align, Side};
use iro_ui::{Button, Field, IconButton, IconName, IroExt, Popover, Switch, TextField};

use super::kit::{input, kept, row};

// ── Constants ─────────────────────────────
/// The note's width: 256 px with the panel's padding and edge, as BlomboUI's.
const NOTE: f32 = 230.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(window: &mut Window, cx: &mut App) -> AnyElement {
    let name = input("popover-name", "", "My project", window, cx);
    let alias = kept("popover-alias", false, window, cx);
    let open = kept("popover-open", false, window, cx);
    let shown = *open.read(cx);
    let (keep, set, close) = (alias.clone(), open.clone(), open.clone());
    let t = cx.tokens().clone();
    row()
        .child(
            Popover::new(
                "note",
                Button::new("note-trigger", "Open popover").icon_end(IconName::ChevronDown),
            )
            .align(Align::Start)
            .child(
                div().w(px(NOTE)).text_color(t.fg_2).child(
                    "Popovers hold small forms and details. Esc or click outside closes them.",
                ),
            ),
        )
        .child(
            Popover::new("rename", Button::new("rename-trigger", "Rename"))
                .title("Rename project")
                .child(Field::new("Name").child(TextField::new(&name).accessibility_label("Name")))
                .child(
                    Switch::new("alias")
                        .label("Keep the old name as an alias")
                        .checked(*alias.read(cx))
                        .on_change(move |on, _, cx| {
                            keep.update(cx, |kept, cx| (*kept, _) = (on, cx.notify()))
                        }),
                ),
        )
        .child(
            Popover::new(
                "about",
                IconButton::new("about-trigger", IconName::Info, "About this file"),
            )
            .side(Side::Right)
            .align(Align::Start)
            .child("report.pdf, 2.4 MB, edited yesterday."),
        )
        .child(
            Popover::new(
                "controlled",
                Button::new(
                    "controlled-trigger",
                    format!("Controlled ({})", if shown { "open" } else { "closed" }),
                )
                .variant(Variant::Primary),
            )
            .title("Controlled")
            .open(shown)
            .on_open_change(move |now, _, cx| {
                set.update(cx, |open, cx| (*open, _) = (now, cx.notify()))
            })
            .child(
                Button::new("close-inside", "Close from inside")
                    .size(Size::Small)
                    .on_click(move |_, _, cx| {
                        close.update(cx, |open, cx| (*open, _) = (false, cx.notify()))
                    }),
            ),
        )
        .into_any_element()
}
