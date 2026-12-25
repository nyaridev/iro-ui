//! Kbd's page: single keys, keys on a filled button's color, and a combination in text
//! (`web/src/components/kbd/Kbd.lab.tsx`).

use iro_ui::rune::{El, row};
use iro_ui::style::{Look, Node};
use iro_ui::{Kbd, paint};

use super::display::words;
use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    let root = look.root();
    // The page's own span in the action color, as a filled button is.
    let fill = root.child(Node::new(&["span"]).style("color", "var(--iro-on-action)"));
    let on_fill = row()
        .gap(4.0)
        .px(8.0)
        .py(4.0)
        .fill(paint::ink(root, "--iro-action"))
        .radius(root.length("--iro-radius-md", 0.0).unwrap_or(6.0))
        .child(Kbd::new("Ctrl").on_fill(true).build(&fill))
        .child(Kbd::new("Enter").on_fill(true).build(&fill));
    lab_stack([
        lab_row([Kbd::new("Ctrl").build(look), Kbd::new("Enter").build(look), on_fill]),
        lab_row(["Esc", "Enter", "↑", "K"].map(|k| Kbd::new(k).build(look))),
        row()
            .items_baseline()
            .my(look.root().font_size())
            .child(words(look, "Open the palette with "))
            .child(Kbd::new("Ctrl").build(look))
            .child(words(look, " "))
            .child(Kbd::new("K").build(look))
            .child(words(look, ".")),
    ])
}
