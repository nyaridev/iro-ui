//! Menu's page: actions with icons and shortcuts, a danger one; and a mode picked under a heading
//! (`web/src/components/menu/Menu.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, Menu, MenuAction, MenuEntry, icons};

use super::{hint, lab_row, lab_stack};
use crate::Lab;

static ACTIONS: LazyLock<Vec<MenuEntry>> = LazyLock::new(|| {
    vec![
        MenuEntry::Action(MenuAction::new("Duplicate").icon(&icons::DUPLICATE).shortcut("Ctrl D")),
        MenuEntry::Action(MenuAction::new("Edit in the editor").icon(&icons::FLOW)),
        MenuEntry::Action(MenuAction::new("Export").icon(&icons::TRAY_OUT)),
        MenuEntry::Separator,
        MenuEntry::Action(MenuAction::new("Delete").icon(&icons::TRASH).danger(true)),
    ]
});

const STARTS: [(&str, &iro_ui::rune::Icon); 3] = [
    ("Text to image", &icons::TYPE),
    ("Image to image", &icons::IMAGE),
    ("Inpaint", &icons::PENCIL),
];

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let open = |name: &str| s.overlays[c].as_deref() == Some(name);
    let toggle = |name: &'static str| move |s: &mut Lab, on: bool| s.overlays[c] = on.then(|| name.to_string());
    let starts: Vec<MenuEntry> = std::iter::once(MenuEntry::Heading("First pass".into()))
        .chain(
            STARTS
                .iter()
                .map(|(label, i)| MenuEntry::Action(MenuAction::new(*label).icon(i).checked(s.start == *label))),
        )
        .collect();
    let actions = Menu::new(
        format!("c{c}-actions"),
        &ACTIONS,
        open("actions"),
        Button::new("Open menu")
            .key(format!("c{c}-actions-button"))
            .icon(&icons::MORE_HORIZONTAL)
            .build(look),
    )
    .on_choose(toggle("actions"), |s: &mut Lab, id: &str| s.last = id.to_string())
    .build(look, layer);
    let modes = Menu::new(
        format!("c{c}-starts"),
        &starts,
        open("starts"),
        Button::new(format!("Starts from: {}", s.start))
            .key(format!("c{c}-starts-button"))
            .build(look),
    )
    .on_choose(toggle("starts"), |s: &mut Lab, id: &str| s.start = id.to_string())
    .build(look, layer);
    lab_stack([
        lab_row([actions, modes]),
        hint(look, &format!("Last action: {}", s.last)),
    ])
}
