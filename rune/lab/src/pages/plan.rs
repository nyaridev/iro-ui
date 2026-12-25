//! Plan's page: part way through, with one step failed, and a heading of its own
//! (`web/src/components/plan/Plan.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Plan, PlanStep, StepStatus};

use super::lab_stack;
use crate::Lab;

pub fn page(_s: &Lab, _c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    use StepStatus::{Done, Error, Running, Waiting};
    let fix = [
        PlanStep::new("Read the export code", Done).detail("src/export.ts"),
        PlanStep::new("Write a test for empty rows", Done),
        PlanStep::new("Skip empty rows", Running),
        PlanStep::new("Update the docs", Waiting),
        PlanStep::new("Add a release note", Waiting),
    ];
    let migrate = [
        PlanStep::new("Back up", Done),
        PlanStep::new("Run the migration", Error).detail("A column is missing on 3 rows."),
        PlanStep::new("Check the data", Waiting),
    ];
    lab_stack([
        Plan::new(&fix).build(look).w_full(),
        Plan::new(&migrate).title("Migrate the database").build(look).w_full(),
    ])
    .w_full()
    .max_w(480.0)
}
