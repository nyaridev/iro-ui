//! CommandPalette's page: a button opens the palette over pages, files and actions, and the pick shows below; a
//! second one holds a longer sample (`web/src/components/command-palette/CommandPalette.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, CommandPalette, PaletteItem, icons};

use super::{hint, lab_stack};
use crate::Lab;

static ITEMS: LazyLock<Vec<PaletteItem>> = LazyLock::new(|| {
    vec![
        PaletteItem::new("home", "Home", "Pages").keys(&["G"]),
        PaletteItem::new("files", "Files", "Pages").keys(&["F"]),
        PaletteItem::new("projects", "Projects", "Pages").hint("Recent and shared"),
        PaletteItem::new("settings", "Settings", "Pages")
            .keywords("preferences options")
            .keys(&["Ctrl", ","]),
        PaletteItem::new("report", "annual-report.pdf", "Files")
            .icon(&icons::INFO)
            .hint("Document"),
        PaletteItem::new("budget", "budget.xlsx", "Files")
            .icon(&icons::INFO)
            .hint("Spreadsheet"),
        PaletteItem::new("photo", "team-photo.jpg", "Files")
            .icon(&icons::INFO)
            .hint("Image"),
        PaletteItem::new("new", "New project", "Actions")
            .icon(&icons::PLUS)
            .keys(&["Ctrl", "N"]),
        PaletteItem::new("theme", "Switch theme", "Actions").keywords("dark light"),
    ]
});

static SAMPLE: LazyLock<Vec<PaletteItem>> = LazyLock::new(|| {
    vec![
        PaletteItem::new("g", "Go to Generate", "Go to")
            .icon(&icons::HOME)
            .keys(&["Ctrl 1"]),
        PaletteItem::new("y", "Go to Gallery", "Go to")
            .icon(&icons::IMAGES)
            .keys(&["Ctrl 2"]),
        PaletteItem::new("u", "Unload models from memory", "Actions").icon(&icons::TRAY_OUT),
        PaletteItem::new("r", "Rescan model folders", "Actions")
            .icon(&icons::REFRESH)
            .keys(&["R"]),
        PaletteItem::new("w", "Portrait", "Workflows")
            .icon(&icons::FLOW)
            .hint("SDXL"),
        PaletteItem::new("s", "Settings → Shortcuts", "Settings").icon(&icons::KEYBOARD),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    CommandPalette::new(format!("c{c}-palette"), &s.floating.palette[c], &ITEMS)
        .on_change(
            move |s: &mut Lab| &mut s.floating.palette[c],
            |s: &mut Lab, item| s.floating.command = item.label.clone(),
        )
        .build(look, layer);
    CommandPalette::new(format!("c{c}-sample"), &s.floating.sample[c], &SAMPLE)
        .on_change(
            move |s: &mut Lab| &mut s.floating.sample[c],
            |s: &mut Lab, item| s.floating.command = item.label.clone(),
        )
        .build(look, layer);
    // shortcut: Button holds no Kbd, so the first button's "Ctrl K" cap and the page's Ctrl K are left out; add them
    // when Button takes an end part and the Lab a page shortcut.
    lab_stack([
        Button::new("Open the palette")
            .key(format!("c{c}-open-palette"))
            .on_press(move |s: &mut Lab| s.floating.palette[c].open())
            .build(look),
        Button::new("Open palette")
            .key(format!("c{c}-open-sample"))
            .on_press(move |s: &mut Lab| s.floating.sample[c].open())
            .build(look),
        hint(
            look,
            &format!(
                "Picked: {}. Try typing \"set\" or \"budget sheet\".",
                s.floating.command
            ),
        ),
    ])
}
