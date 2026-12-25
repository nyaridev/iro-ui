//! Stepper's page: steps across with buttons to move through them and finished steps to go back to, and steps
//! down (`web/src/components/stepper/Stepper.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, Size, Stepper, StepperOrientation, StepperStep, Variant};

use super::floating::section;
use super::{lab_row, lab_stack};
use crate::Lab;

static SETUP: LazyLock<Vec<StepperStep>> = LazyLock::new(|| {
    vec![
        StepperStep::new("Account").description("Name and email"),
        StepperStep::new("Workspace").description("Where your team works"),
        StepperStep::new("Invite").description("Add people"),
        StepperStep::new("Done"),
    ]
});

static IMPORT: LazyLock<Vec<StepperStep>> = LazyLock::new(|| {
    vec![
        StepperStep::new("Upload the file").description("CSV or JSON, up to 50 MB."),
        StepperStep::new("Match the columns").description("Pick which column fills which field."),
        StepperStep::new("Check the rows").description("Fix the rows that don't fit before they go in."),
        StepperStep::new("Import"),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _: &mut Vec<El>) -> El {
    let step = s.floating.step;
    let stack = lab_stack([
        section(look, "Across"),
        Stepper::new(format!("c{c}-setup"), &SETUP, step)
            .on_step(|s: &mut Lab, i| s.floating.step = i)
            .build(look)
            .self_stretch(),
        lab_row([
            Button::new("Back")
                .key(format!("c{c}-step-back"))
                .size(Size::Sm)
                .disabled(step == 0)
                .on_press(|s: &mut Lab| s.floating.step -= 1)
                .build(look),
            Button::new("Next")
                .key(format!("c{c}-step-next"))
                .size(Size::Sm)
                .variant(Variant::Primary)
                .disabled(step == SETUP.len())
                .on_press(|s: &mut Lab| s.floating.step += 1)
                .build(look),
        ]),
        section(look, "Down"),
        Stepper::new(format!("c{c}-import"), &IMPORT, 2)
            .orientation(StepperOrientation::Vertical)
            .build(look),
    ]);
    // `max-width: 720px`; the across stepper stretches to it (`align-self: stretch`).
    stack.max_w(720.0).w_full()
}
