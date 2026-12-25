//! ProgressRing's page: at a few values and sizes, inside a header chip, in the accent and text colors
//! (`web/src/components/progress-ring/ProgressRing.lab.tsx`).

use iro_ui::rune::{El, row};
use iro_ui::style::{Look, Node};
use iro_ui::{ProgressRing, paint};

use super::display::words;
use super::lab_row;

pub fn page(look: &Look) -> El {
    let root = look.root();
    let accent = root.child(Node::new(&["span"]).style("color", "var(--iro-accent-ink)"));
    // `lab-chip`: the page's own chip, around a ring and its words.
    let chip = row()
        .gap(6.0)
        .items_center()
        .py(root.length("--iro-space-1", 0.0).unwrap_or(4.0))
        .px(root.length("--iro-space-3", 0.0).unwrap_or(12.0))
        .fill(paint::ink(root, "--iro-surface-2"))
        .border(1.0, paint::ink(root, "--iro-line"))
        .border_layout()
        .radius(root.length("--iro-radius-md", 0.0).unwrap_or(6.0))
        .child(ProgressRing::new(0.6).size(16.0).build(look))
        .child(words(look, "3 downloads"));
    lab_row([
        ProgressRing::new(0.1).build(look),
        ProgressRing::new(0.45).build(look),
        ProgressRing::new(1.0).build(look),
        ProgressRing::new(0.7).size(28.0).label("Downloading").build(&accent),
        chip,
    ])
    .gap(20.0)
}
