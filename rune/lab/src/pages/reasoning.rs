//! Reasoning's page: while thinking (open, shimmering) and done (folded, with how long it took); a button flips one
//! (`web/src/components/reasoning/Reasoning.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, Reasoning, Size};

use super::{lab_stack, section};
use crate::Lab;

const THOUGHT: &str = "The question asks for the total across regions. The table splits it by quarter, so I'll add the four quarters for each region first, then compare the totals.";

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let a = &s.agent;
    let thinking = !a.thought;
    let reasoning = |i: usize, seconds: f64| {
        Reasoning::new(format!("c{c}-reasoning{i}"), THOUGHT)
            .duration(seconds)
            .open(a.reasoning[i])
            .on_toggle(move |s: &mut Lab, open| s.agent.reasoning[i] = Some(open))
    };
    lab_stack([
        section(look, "Thinking, then done"),
        reasoning(0, 8.0).streaming(thinking).build(look),
        Button::new(if thinking { "Finish thinking" } else { "Think again" })
            .size(Size::Sm)
            .key(format!("c{c}-think"))
            .on_press(|s: &mut Lab| s.agent.thought = !s.agent.thought)
            .build(look),
        section(look, "Done"),
        reasoning(1, 14.0).build(look),
    ])
    .w_full()
    .max_w(560.0)
}
