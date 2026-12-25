//! ProgressRing's page: at a few values and sizes, inside a header chip, in the accent and text colors
//! (`web/src/components/progress-ring/ProgressRing.lab.tsx`).

use iro_ui::ProgressRing;
use iro_ui::rune::El;
use iro_ui::style::{Look, Node};

use super::display::{lab_chip, words};
use super::lab_row;

pub fn page(look: &Look) -> El {
    let accent = look
        .root()
        .child(Node::new(&["span"]).style("color", "var(--iro-accent-ink)"));
    let chip = lab_chip(look)
        .gap(6.0)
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
