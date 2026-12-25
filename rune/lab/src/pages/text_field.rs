//! TextField's page: every size, start and end content, invalid and disabled
//! (`web/src/components/text-field/TextField.lab.tsx`, its first stack; the Field examples come with Field).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Size, TextField, icons};

use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let f =
        |i: usize| TextField::new(format!("c{c}-field{i}"), &s.fields[i]).on_edit(move |s: &mut Lab| &mut s.fields[i]);
    col().gap(12.0).w_full().max_w(360.0).children([
        f(0).size(Size::Sm).placeholder("Small").label("Small").build(look),
        f(1).placeholder("Medium").label("Medium").build(look),
        f(2).size(Size::Lg).placeholder("Large").label("Large").build(look),
        f(3).start(&icons::INFO)
            .end_icon(&icons::CLOSE)
            .placeholder("Search files")
            .label("Search")
            .build(look),
        f(4).end("px").label("Width").build(look),
        f(5).invalid(true).label("Invalid").build(look),
        f(6).disabled(true).label("Disabled").build(look),
    ])
}
