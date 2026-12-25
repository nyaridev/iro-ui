//! StarRating's page: stars to set (press the same star to clear, keys 0–5), small, read-only, and on a lightbox's
//! dark scrim (`web/src/components/star-rating/StarRating.lab.tsx`).

use iro_ui::StarRating;
use iro_ui::paint::ink;
use iro_ui::rune::{Color, El, row};
use iro_ui::style::{Look, Node};

use super::display::{note, words};
use super::lab_stack;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let rating = s.display.rating;
    let set = |s: &mut Lab, v: u8| s.display.rating = v;
    let root = look.root();
    let count = root.child(
        Node::new(&["span"])
            .style("color", "var(--iro-fg-3)")
            .style("font-family", "var(--iro-font-mono)")
            .style("font-size", "var(--iro-text-xs)"),
    );
    let page_of = root.child(
        Node::new(&["span"])
            .style("color", "var(--iro-on-image)")
            .style("font-size", "var(--iro-text-xs)"),
    );
    // color-mix(in oklab, var(--iro-image-scrim) 85%, transparent)
    let shade = ink(root, "--iro-image-scrim");
    let shade = Color {
        a: shade.a * 0.85,
        ..shade
    };
    let scrim = row()
        .gap(2.0)
        .items_center()
        .py(8.0)
        .px(12.0)
        .fill(shade)
        .radius(root.length("--iro-radius-lg", 0.0).unwrap_or(10.0))
        .child(words(&page_of, "3 / 31").opacity(0.55).mr(8.0))
        .child(
            StarRating::new(format!("c{c}-scrim"), rating)
                .small()
                .scrim()
                .label("Rating on a picture")
                .on_change(set)
                .build(look),
        );
    lab_stack([
        StarRating::new(format!("c{c}-rating"), rating)
            .label("Rating")
            .on_change(set)
            .build(look),
        StarRating::new(format!("c{c}-small"), rating)
            .small()
            .label("Rating (small)")
            .on_change(set)
            .build(look),
        StarRating::new(format!("c{c}-shown"), 4).read_only().build(look),
        words(&count, &format!("{rating} of 5")),
        scrim,
        note(
            look,
            &format!("Rating: {rating}. Click the picked star to clear it; when focused, 0–5 set it."),
        ),
    ])
}
