//! The Notice page: every tone, with titles, actions and a custom icon, as on the web Lab.

// ── Dependencies ──────────────────────────
use iro_ui::button::{Size, Variant};
use iro_ui::gpui::prelude::*;
use iro_ui::gpui::{AnyElement, App, SharedString, Window, div, px};
use iro_ui::notice::Tone;
use iro_ui::{Button, IconName, IroExt, Notice};

use super::kit::stack;

// ── Constants ─────────────────────────────
const WIDTH: f32 = 520.;
/// The progress lines' gap and the log line's size on the web page.
const LINES_GAP: f32 = 6.;
const LOG_SIZE: f32 = 11.;

// ── Public API ────────────────────────────
/// Draws the page.
pub fn render(_: &mut Window, cx: &mut App) -> AnyElement {
    let small = |id: &'static str, label: &'static str| Button::new(id, label).size(Size::Small);
    let ghost = |id, label| small(id, label).variant(Variant::Ghost);
    let primary = |id, label| small(id, label).variant(Variant::Primary);
    let t = cx.tokens();
    let mono: SharedString = cx.iro().fonts().mono.clone();
    // shortcut: the web row has a ProgressBar between these lines; add it when Rust has one.
    let progress = div()
        .flex()
        .flex_col()
        .gap(px(LINES_GAP))
        .child("Install ComfyUI Impact Pack's packages")
        .child(
            div()
                .text_color(t.fg_3)
                .font_family(mono)
                .text_size(px(LOG_SIZE))
                .child("Downloading ultralytics (1.0MiB)"),
        );
    stack()
        .items_stretch()
        .w(px(WIDTH))
        .child(
            Notice::new("detector")
                .action(small("manager", "Find in Manager").icon(IconName::Store))
                .child("ADetailer · Face: pick a detector."),
        )
        .child(
            Notice::new("missing-nodes")
                .tone(Tone::Warning)
                .action(small("open", "Open ComfyUI").icon(IconName::ExternalLink))
                .action(ghost("check", "Check again").icon(IconName::Refresh))
                .child("ADetailer needs FaceDetailer (ComfyUI Impact Pack). Install the missing custom nodes in ComfyUI, then restart ComfyUI."),
        )
        .child(
            Notice::new("install-nodes")
                .tone(Tone::Warning)
                .action(primary("install", "Install").icon(IconName::Download))
                .action(ghost("pack", "ComfyUI Impact Pack").icon(IconName::Globe))
                .action(ghost("check-2", "Check again").icon(IconName::Refresh))
                .child("ADetailer needs FaceDetailer (ComfyUI Impact Pack). Install adds them to this ComfyUI and restarts it."),
        )
        .child(
            Notice::new("installing")
                .title("Installing custom nodes · 4 of 7")
                .action(ghost("stop", "Stop").icon(IconName::Stop))
                .child(progress),
        )
        .child(
            Notice::new("install-failed")
                .tone(Tone::Danger)
                .title("Install failed")
                .action(primary("again", "Install again").icon(IconName::Download))
                .child("ComfyUI didn't load ComfyUI Impact Subpack. Open ComfyUI's log from the status menu to see why (often a package that failed to install), then install again."),
        )
        .child(
            Notice::new("list")
                .tone(Tone::Danger)
                .title("Couldn't read the list")
                .child("Use one tag per line: name, category, count, aliases."),
        )
        .child(Notice::new("pick").child("Pick a folder to see the files in it."))
        .child(
            Notice::new("update")
                .tone(Tone::Success)
                .title("Update installed")
                .child("Restart the app to finish."),
        )
        .child(
            Notice::new("files")
                .tone(Tone::Warning)
                .title("2 files missing")
                .action(primary("find", "Find them"))
                .action(ghost("details", "Details"))
                .child("This project links to cover.png and logo.svg."),
        )
        .child(
            Notice::new("sync")
                .tone(Tone::Danger)
                .title("Sync stopped")
                .child("The server answered with an error. The log has the reason."),
        )
        .child(
            Notice::new("custom")
                .icon(IconName::Check)
                .child("A custom icon replaces the tone's."),
        )
        .into_any_element()
}
