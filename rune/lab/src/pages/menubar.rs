//! Menubar's page: a desktop app's menus, with shortcuts, separators and a turned-off item
//! (`web/src/components/menubar/Menubar.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{MenuAction, MenuEntry, Menubar, MenubarMenu};

use super::{hint, lab_stack};
use crate::Lab;

fn item(label: &str, keys: Option<&str>, disabled: bool) -> MenuEntry {
    let a = MenuAction::new(label).disabled(disabled);
    MenuEntry::Action(match keys {
        Some(k) => a.shortcut(k),
        None => a,
    })
}

static MENUS: LazyLock<Vec<MenubarMenu>> = LazyLock::new(|| {
    vec![
        MenubarMenu::new(
            "File",
            vec![
                item("New file", Some("Ctrl N"), false),
                item("Open…", Some("Ctrl O"), false),
                MenuEntry::Separator,
                item("Save", Some("Ctrl S"), false),
                item("Save as…", None, false),
            ],
        ),
        MenubarMenu::new(
            "Edit",
            vec![
                item("Undo", Some("Ctrl Z"), false),
                item("Redo", Some("Ctrl Y"), true),
                MenuEntry::Separator,
                item("Cut", Some("Ctrl X"), false),
                item("Copy", Some("Ctrl C"), false),
                item("Paste", Some("Ctrl V"), false),
            ],
        ),
        MenubarMenu::new(
            "View",
            vec![
                item("Zoom in", Some("Ctrl +"), false),
                item("Zoom out", Some("Ctrl -"), false),
                item("Full screen", Some("F11"), false),
            ],
        ),
        MenubarMenu::new(
            "Help",
            vec![item("Shortcuts", Some("?"), false), item("About", None, false)],
        ),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    lab_stack([
        Menubar::new(format!("c{c}-menubar"), &MENUS, s.floating.menubar[c])
            .on_change(
                move |s: &mut Lab, open| s.floating.menubar[c] = open,
                |s: &mut Lab, _, label: &str| s.floating.menubar_last = label.to_string(),
            )
            .build(look, layer),
        hint(look, &format!("Last picked: {}", s.floating.menubar_last)),
    ])
}
