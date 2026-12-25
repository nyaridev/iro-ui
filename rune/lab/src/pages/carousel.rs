//! Carousel's page: one slide at a time, and three at a time without dots
//! (`web/src/components/carousel/Carousel.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::{Look, Node};
use iro_ui::{Carousel, Panel};

use super::display::{h3, words};
use super::{hint, lab_stack};
use crate::Lab;

const SLIDES: [(&str, &str); 5] = [
    ("Shared folders", "Work on the same files with your team."),
    ("Faster search", "Results while you type, across every project."),
    ("New export", "CSV and JSON, with every field kept."),
    ("Dark themes", "Every style has a dark one."),
    ("Keyboard first", "Every action has a shortcut."),
];

fn slide(look: &Look, i: usize, tall: bool) -> El {
    let (title, text) = SLIDES[i];
    Panel::new()
        .build(look, |c| {
            let strong = c.child(Node::new(&["strong"]).style("font-weight", "700"));
            col()
                .gap(6.0)
                .grow(1.0)
                .justify_end()
                .child(words(&strong, title))
                .child(hint(look, text).wrap())
        })
        .h(if tall { 180.0 } else { 120.0 })
}

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let carousel = |n: usize, per_view: usize, label: &str| {
        Carousel::new(format!("c{c}-carousel-{n}"), &s.display.slides[c][n], SLIDES.len())
            .label(label)
            .per_view(per_view)
            .dots(per_view == 1)
            .state(move |s: &mut Lab| &mut s.display.slides[c][n])
            .build(look, |_, i| slide(look, i, per_view == 1))
            .self_stretch()
    };
    lab_stack([
        h3(look, "One at a time"),
        carousel(0, 1, "What's new"),
        h3(look, "Three at a time, no dots"),
        carousel(1, 3, "Features"),
    ])
    .w_full()
    .max_w(640.0)
}
