//! CopyButton's page: next to a value, at every size (`web/src/components/copy-button/CopyButton.lab.tsx`).

use iro_ui::rune::{El, text};
use iro_ui::style::Look;
use iro_ui::{CopyButton, IconSize, paint};

use super::lab_row;
use crate::Lab;

const HASH: &str = "8c7f2a91d4e3";

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let copy = |i: usize, text: &str, label: &str, size: IconSize| {
        CopyButton::new(format!("c{c}-copy{i}"), text, &s.inputs.copies[i])
            .label(label)
            .size(size)
            .on_copy(move |s: &mut Lab| &mut s.inputs.copies[i])
            .build(look)
    };
    let mut mono = paint::font(look.root());
    mono.family = paint::font(
        &look
            .root()
            .child(iro_ui::style::Node::new(&["code"]).style("font-family", "var(--iro-font-mono)")),
    )
    .family;
    lab_row([
        copy(0, "284119032", "Copy seed", IconSize::Xs),
        copy(1, "hello", "Copy (sm)", IconSize::Sm),
        text(HASH).font(mono).color(paint::ink(look.root(), "color")),
        copy(2, HASH, "Copy the hash", IconSize::Sm),
        copy(3, HASH, "Copy the hash (medium)", IconSize::Md),
    ])
}
