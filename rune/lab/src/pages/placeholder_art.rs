//! PlaceholderArt's page (`web/src/components/placeholder-art/PlaceholderArt.lab.tsx`): at a card's size ("lab-a"),
//! then a few more seeds and one with a label on top.

use iro_ui::PlaceholderArt;
use iro_ui::paint::{font, ink};
use iro_ui::rune::{El, col, text};
use iro_ui::style::{Look, Node};

use super::{hint, lab_row, lab_stack};
use crate::Lab;

pub fn page(_s: &Lab, _column: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let round = look.root().length("--iro-radius-lg", 0.0).unwrap_or(10.0);
    let art = |seed: &str| PlaceholderArt::new(seed).build(look).radius(round);
    let label = look.root().child(Node::new(&["span"]).style("font-size", "11px"));
    lab_stack([
        col()
            .gap(8.0)
            .w_full()
            .max_w(176.0)
            .child(PlaceholderArt::new("lab-a").ratio(3.0 / 4.0).build(look).radius(round))
            .child(hint(look, "Procedural placeholder art")),
        lab_row(
            ["veil-a", "veil-b", "veil-c", "carousel-empty"]
                .into_iter()
                .map(|seed| art(seed).w(112.0).h(128.0))
                .chain([PlaceholderArt::new("with-children")
                    .ratio(16.0 / 9.0)
                    .build(look)
                    .radius(round)
                    // `width: 100%; max-width: 200px`: 200 wide, on a line of its own (see the row's width).
                    .w(200.0)
                    .child(
                        text("On top of the art")
                            .font(font(&label))
                            .color(ink(&label, "color"))
                            .pin(Some(8.0), None, None, Some(6.0)),
                    )]),
        )
        // On the web a card `width: 100%` adds nothing to the row's width, so the row is as wide as the four
        // fixed cards and their gaps, and the wide card wraps to the next line.
        .max_w(4.0 * (112.0 + 12.0)),
    ])
}
