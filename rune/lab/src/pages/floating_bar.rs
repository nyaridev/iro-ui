//! FloatingBar's page: the bar in place (it floats at the window's bottom in use), a count, then its buttons
//! (`web/src/components/floating-bar/FloatingBar.lab.tsx`).

use iro_ui::paint::{font, ink};
use iro_ui::rune::{El, row, text};
use iro_ui::style::Look;
use iro_ui::{Button, FloatingBar, Node, Size, Variant, icons};

use super::lab_row;
use crate::Lab;

pub fn page(_s: &Lab, _c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let bar = FloatingBar::new().inline(true).build(look, layer, |c| {
        let count = c.child(Node::new(&["span"]).style("font-variant-numeric", "tabular-nums"));
        vec![
            text("3 images picked").font(font(&count)).color(ink(&count, "color")),
            row().gap(6.0).items_center().ml(8.0).children([
                Button::new("Clear").size(Size::Sm).variant(Variant::Ghost).build(c),
                Button::new("Move to trash")
                    .size(Size::Sm)
                    .variant(Variant::Danger)
                    .icon(&icons::TRASH)
                    .build(c),
            ]),
        ]
    });
    lab_row(bar)
}
