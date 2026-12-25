//! TreeRow's page: a file tree in a box (an open folder, a picked file with unsaved changes and a menu, a file with its
//! size) and the larger sidebar rows; then a bare tree with folders open and shut, actions and meta
//! (`web/src/components/tree-row/TreeRow.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{IconButton, IconSize, TreeRow, icons, paint};

use super::lab_stack;
use crate::Lab;

const CHARACTERS: [&str; 3] = ["hero.txt", "villain.txt", "sidekick.txt"];

/// The page's box: padded 6 on the surface, a hairline border and medium corners, at most `max` wide.
fn tree_box(look: &Look, max: f32) -> El {
    let root = look.root();
    col()
        .padding(6.0)
        .fill(paint::ink(root, "--iro-surface"))
        .border(1.0, paint::ink(root, "--iro-line"))
        .border_layout()
        .radius(root.length("--iro-radius-md", 0.0).unwrap_or(6.0))
        .items_stretch()
        .w_full()
        .max_w(max)
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let d = &s.display;
    let mut files = tree_box(look, 256.0).child(
        TreeRow::new("outfits")
            .icon(&icons::FOLDER)
            .open(d.outfits)
            .key(format!("c{c}-tree-outfits"))
            .on_press(|s: &mut Lab| s.display.outfits = !s.display.outfits)
            .build(look),
    );
    if d.outfits {
        files = files
            .child(
                TreeRow::new("fantasy.txt")
                    .depth(1)
                    .icon(&icons::FILE_TEXT)
                    .selected(d.file == "fantasy.txt")
                    .dirty(true)
                    .on_press(|s: &mut Lab| s.display.file = "fantasy.txt".into())
                    .actions([IconButton::new(&icons::MORE_HORIZONTAL, "Options")
                        .size(IconSize::Xs)
                        .tooltip(false)])
                    .build(look),
            )
            .child(
                TreeRow::new("packs.yaml")
                    .depth(1)
                    .icon(&icons::CODE)
                    .meta("2 KB")
                    .selected(d.file == "packs.yaml")
                    .on_press(|s: &mut Lab| s.display.file = "packs.yaml".into())
                    .build(look),
            );
    }
    let shelves = tree_box(look, 288.0)
        .gap(4.0)
        .child(
            TreeRow::new("All")
                .large()
                .icon(&icons::STACK)
                .meta("128")
                .selected(d.shelf == "All")
                .on_press(|s: &mut Lab| s.display.shelf = "All".into())
                .build(look),
        )
        .child(
            TreeRow::new("styles")
                .large()
                .icon(&icons::FOLDER)
                .open(false)
                .meta("42")
                .selected(d.shelf == "styles")
                .on_press(|s: &mut Lab| s.display.shelf = "styles".into())
                .build(look),
        );
    let mut bare = col().gap(4.0).items_stretch().w_full().max_w(300.0).child(
        TreeRow::new("characters")
            .icon(&icons::PLUS)
            .open(d.characters)
            .meta("3")
            .key(format!("c{c}-tree-characters"))
            .on_press(|s: &mut Lab| s.display.characters = !s.display.characters)
            .build(look),
    );
    if d.characters {
        bare = bare.children(CHARACTERS.map(|name| {
            TreeRow::new(name)
                .depth(1)
                .icon(&icons::INFO)
                .selected(d.picked == name)
                .dirty(name == "hero.txt")
                .actions([IconButton::new(&icons::CLOSE, "Remove")
                    .size(IconSize::Sm)
                    .tooltip(false)])
                .on_press(move |s: &mut Lab| s.display.picked = name.into())
                .build(look)
        }));
    }
    bare = bare
        .child(
            TreeRow::new("places")
                .icon(&icons::PLUS)
                .open(d.places)
                .meta("12")
                .on_press(|s: &mut Lab| s.display.places = !s.display.places)
                .build(look),
        )
        .child(
            TreeRow::new("A roomier sidebar row")
                .large()
                .icon(&icons::INFO)
                .meta("lg")
                .selected(d.picked == "roomier")
                .on_press(|s: &mut Lab| s.display.picked = "roomier".into())
                .build(look),
        );
    lab_stack([files, shelves, bare]).w_full()
}
