//! CountBubble's page: on an IconButton's corner, inline, accent, and past its max
//! (`web/src/components/count-bubble/CountBubble.lab.tsx`).

use iro_ui::rune::{El, el, row};
use iro_ui::style::Look;
use iro_ui::{Button, CountBubble, IconButton, Size, icons};

use super::display::words;
use super::lab_row;
use crate::Lab;

pub fn page(s: &Lab, look: &Look) -> El {
    let count = s.display.count;
    let corner = el()
        .child(IconButton::new(&icons::INFO, "Errors").build(look))
        .children(CountBubble::new(count).corner(true).build(look));
    let queue = row()
        .gap(6.0)
        .items_center()
        .child(words(look, "Queue"))
        .children(CountBubble::new(12).accent(true).build(look));
    lab_row([
        corner,
        queue,
        CountBubble::new(250).build(look).unwrap_or_else(el),
        Button::new("Add one")
            .key("count-add")
            .size(Size::Sm)
            .on_press(|s: &mut Lab| s.display.count += 1)
            .build(look),
    ])
    .gap(24.0)
}
