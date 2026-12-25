//! ContextMenu's page: a menu on a dashed drop area and on a card-like area
//! (`web/src/components/context-menu/ContextMenu.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::{El, row};
use iro_ui::style::Look;
use iro_ui::{ContextMenu, MenuAction, MenuEntry, icons, paint};

use super::floating::{lab_card, token, words};
use super::{hint, lab_stack};
use crate::Lab;

static FILE: LazyLock<Vec<MenuEntry>> = LazyLock::new(|| {
    vec![
        MenuEntry::Action(MenuAction::new("Model info…").icon(&icons::INFO)),
        MenuEntry::Action(MenuAction::new("Add to favorites").icon(&icons::HEART)),
        MenuEntry::Separator,
        MenuEntry::Action(MenuAction::new("Show in folder").icon(&icons::FOLDER_OPEN)),
        MenuEntry::Action(MenuAction::new("Move to trash").icon(&icons::TRASH).danger(true)),
    ]
});

static CARD: LazyLock<Vec<MenuEntry>> = LazyLock::new(|| {
    vec![
        MenuEntry::Action(MenuAction::new("Open").icon(&icons::FOLDER_OPEN)),
        MenuEntry::Action(MenuAction::new("Duplicate").icon(&icons::PLUS).shortcut("Ctrl D")),
        MenuEntry::Separator,
        MenuEntry::Action(MenuAction::new("Delete").icon(&icons::CLOSE).danger(true)),
    ]
});

/// The drop area: a dashed button, its words centered.
fn drop_area(look: &Look) -> El {
    let c = look.root();
    row()
        .w(224.0)
        .h(80.0)
        .items_center()
        .justify_center()
        .border(1.0, paint::ink(c, "--iro-line-strong"))
        .border_dash(3.0, 3.0)
        .border_layout()
        .radius(token(look, "--iro-radius-lg", 8.0))
        .child(words(
            look,
            "Right-click here (or Shift+F10)",
            "--iro-text-sm",
            "--iro-fg-3",
        ))
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let at = |name: &str| s.floating.context[c].filter(|(n, _)| *n == name).map(|(_, p)| p);
    let open =
        |name: &'static str| move |s: &mut Lab, p: Option<(f32, f32)>| s.floating.context[c] = p.map(|p| (name, p));
    let pick = |s: &mut Lab, id: &str| s.floating.picked = id.trim_end_matches('…').to_string();
    let file = ContextMenu::new(format!("c{c}-file"), &FILE, at("file"), drop_area(look))
        .on_choose(open("file"), pick)
        .build(look, layer);
    let card = ContextMenu::new(
        format!("c{c}-card"),
        &CARD,
        at("card"),
        lab_card(look, "Right-click here (or focus it and press Shift+F10)"),
    )
    .on_choose(open("card"), pick)
    .build(look, layer);
    lab_stack([
        file,
        card,
        // A `<p>`: the browser's 1em above it.
        hint(look, &format!("Last picked: {}", s.floating.picked)).mt(token(look, "--iro-text-2xs", 11.0)),
    ])
}
