//! ScrollArea's page: down with a fade, sideways, and both ways
//! (`web/src/components/scroll-area/ScrollArea.lab.tsx`).

use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{Panel, ScrollArea, ScrollDirection};

use super::display::{h3, lab_chip, words};
use super::lab_stack;

const TAGS: [&str; 10] = [
    "design",
    "research",
    "engineering",
    "marketing",
    "sales",
    "support",
    "finance",
    "legal",
    "ops",
    "data",
];

pub fn page(c: usize, look: &Look) -> El {
    let lines = ScrollArea::new(format!("c{c}-lines"))
        .max_height(200.0)
        .fade(true)
        .label("Lines")
        .build(look, |t| {
            col()
                .padding(16.0)
                .gap(8.0)
                .children((1..=30).map(|i| words(t, &format!("Line {i}: a row of text to scroll past"))))
        });
    let tags = ScrollArea::new(format!("c{c}-tags"))
        .direction(ScrollDirection::Horizontal)
        .label("Tags")
        .build(look, |t| {
            row()
                .padding(12.0)
                .gap(8.0)
                .children(TAGS.map(|tag| lab_chip(t).child(words(t, tag))))
        });
    let grid = ScrollArea::new(format!("c{c}-grid"))
        .direction(ScrollDirection::Both)
        .max_height(160.0)
        .label("Grid")
        .build(look, |t| {
            col().padding(12.0).gap(8.0).children((0..8).map(|r| {
                row().gap(8.0).children((1..=12).map(|i| {
                    lab_chip(t)
                        .w(80.0)
                        .justify_center()
                        .child(words(t, &(r * 12 + i).to_string()))
                }))
            }))
        });
    let panel = |area: El| Panel::new().padded(false).build(look, |_| area).self_stretch();
    lab_stack([
        h3(look, "Down, fading at the edges"),
        panel(lines),
        h3(look, "Sideways"),
        panel(tags),
        h3(look, "Both ways"),
        panel(grid),
    ])
    .w_full()
    .max_w(420.0)
}
