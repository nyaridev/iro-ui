//! Toaster's page: a button per toast tone, one with an Undo action and one that stays until dismissed
//! (`web/src/components/toaster/Toaster.lab.tsx`). Each column draws the toasts in its own bottom corner, as each
//! of the web Lab's roots has its own Toaster.

use iro_ui::rune::{El, Tx};
use iro_ui::style::Look;
use iro_ui::{Button, Size, Toast, ToastTone, Toaster};

use super::lab_row;
use crate::Lab;

/// The Lab's sidebar, left of the columns (`frame.rs`).
const SIDEBAR: f32 = 200.0;

/// The toast a button shows.
pub fn toast_of(label: &str) -> Toast {
    match label {
        "small-success" => Toast::new("Workflow saved").tone(ToastTone::Success),
        "small-info" => Toast::new("Fetching thumbnails…"),
        "small-warning" => Toast::new("The server restarts to load the new models folder").tone(ToastTone::Warning),
        "small-error" => Toast::new("Missing custom node: ImpactPack")
            .tone(ToastTone::Error)
            .action("Install"),
        "success" => Toast::new("File uploaded")
            .description("report.pdf, 2.4 MB")
            .tone(ToastTone::Success),
        "warning" => Toast::new("The server is slow to answer").tone(ToastTone::Warning),
        "error" => Toast::new("Upload failed")
            .description("Not enough space.")
            .tone(ToastTone::Error),
        "undo" => Toast::new("File deleted").action("Undo"),
        "sticky" => Toast::new("Stays until dismissed").timeout(0.0),
        _ => Toast::new("Project saved"),
    }
}

/// The toasts the page's buttons show, as (button, toast, small).
const BUTTONS: [(&str, &str, bool); 10] = [
    ("Success", "small-success", true),
    ("Info", "small-info", true),
    ("Warning", "small-warning", true),
    ("Error + action", "small-error", true),
    ("Info", "info", false),
    ("Success", "success", false),
    ("Warning", "warning", false),
    ("Error", "error", false),
    ("With Undo", "undo", false),
    ("Sticky", "sticky", false),
];

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    // This column's stretch of the window: the columns share what the sidebar leaves.
    let window = look
        .root()
        .child(iro_ui::style::Node::new(&["div"]).style("width", "100vw"))
        .length("width", 0.0)
        .unwrap_or(1440.0);
    let span = (window - SIDEBAR) / s.columns.len() as f32;
    Toaster::new(format!("c{c}-toaster"), &s.floating.toasts)
        .across(SIDEBAR + span * c as f32, span)
        .on_change(
            |s: &mut Lab| &mut s.floating.toasts,
            |s: &mut Lab, shown, tx: &mut Tx| {
                if shown.toast.action.as_deref() == Some("Undo") {
                    let now = tx.clock();
                    s.floating
                        .toasts
                        .show(Toast::new("Restored").tone(ToastTone::Success), now);
                }
            },
        )
        .build(look, layer);
    lab_row(BUTTONS.iter().map(|&(label, name, small)| {
        Button::new(label)
            .key(format!("c{c}-toast-{name}"))
            .size(if small { Size::Sm } else { Size::Md })
            .on_press(move |s: &mut Lab, tx: &mut Tx| {
                s.floating.toasts.show(toast_of(name), tx.clock());
            })
            .build(look)
    }))
}
