//! Accordion's page: one section open at a time, many, and with a section turned off
//! (`web/src/components/accordion/Accordion.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Accordion, AccordionItem};

use super::display::h3;
use super::lab_stack;
use crate::Lab;

static QUESTIONS: LazyLock<[AccordionItem; 3]> = LazyLock::new(|| {
    [
        AccordionItem::new(
            "export",
            "Can I export my data?",
            "Yes. Settings has an export that sends you a zip of every project, as CSV and JSON.",
        ),
        AccordionItem::new(
            "seats",
            "What happens when I run out of seats?",
            "New invites wait until a seat frees up or you add more. Nobody already in loses access.",
        ),
        AccordionItem::new(
            "delete",
            "How do I delete a workspace?",
            "Only the owner can. It's at the bottom of the workspace settings, and it asks you to type the name first.",
        ),
    ]
});

static ONE_OFF: LazyLock<[AccordionItem; 3]> = LazyLock::new(|| {
    let [a, b, c] = QUESTIONS.clone();
    [a, b, c.disabled(true)]
});

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    lab_stack([
        h3(look, "One at a time"),
        Accordion::new(format!("c{c}-one"), &*QUESTIONS, &s.display.one)
            .on_change(|s: &mut Lab, open| s.display.one = open)
            .build(look)
            .self_stretch(),
        h3(look, "Many at once, one turned off"),
        Accordion::new(format!("c{c}-many"), &*ONE_OFF, &s.display.many)
            .multiple(true)
            .on_change(|s: &mut Lab, open| s.display.many = open)
            .build(look)
            .self_stretch(),
    ])
    .w_full()
    .max_w(560.0)
}
