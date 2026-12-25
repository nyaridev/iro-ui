//! Divider's page: across a stack, and between items in a row (`web/src/components/divider/Divider.lab.tsx`).

use iro_ui::Divider;
use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;

use super::display::words;

pub fn page(look: &Look) -> El {
    let word = |w: &str| words(look, w);
    col()
        .gap(12.0)
        .max_w(360.0)
        .child(word("Above"))
        .child(Divider::new().build(look))
        .child(word("Below"))
        .child(
            row()
                .gap(12.0)
                .items_center()
                .h(24.0)
                .child(word("Left"))
                .child(Divider::vertical().build(look))
                .child(word("Middle"))
                .child(Divider::vertical().build(look))
                .child(word("Right")),
        )
}
