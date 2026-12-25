//! Plan: the steps the assistant means to take, ticked off as it goes: waiting, working (a spinner), done (a check) or
//! failed. A count and a thin bar show how far along it is. Mirrors `web/src/components/plan/Plan.tsx`.

use iro_style::Node;
use rune::{El, col, el, row, text};

use super::spinner::spinner;
use super::{ProgressBar, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// Where a step stands.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum StepStatus {
    #[default]
    Waiting,
    Running,
    Done,
    Error,
}

impl StepStatus {
    fn name(self) -> &'static str {
        match self {
            StepStatus::Waiting => "waiting",
            StepStatus::Running => "running",
            StepStatus::Done => "done",
            StepStatus::Error => "error",
        }
    }
}

/// One step: `PlanStep::new("Read the export code", StepStatus::Done).detail("src/export.ts")`.
pub struct PlanStep {
    label: String,
    status: StepStatus,
    detail: Option<String>,
}

impl PlanStep {
    pub fn new(label: impl Into<String>, status: StepStatus) -> PlanStep {
        PlanStep {
            label: label.into(),
            status,
            detail: None,
        }
    }

    /// A line under the label: what came of it.
    pub fn detail(mut self, d: impl Into<String>) -> PlanStep {
        self.detail = Some(d.into());
        self
    }
}

/// A checklist of the assistant's steps: `Plan::new(&steps).build(look)`.
pub struct Plan<'a> {
    steps: &'a [PlanStep],
    title: String,
    count: Option<String>,
}

impl<'a> Plan<'a> {
    pub fn new(steps: &'a [PlanStep]) -> Plan<'a> {
        Plan {
            steps,
            title: "Plan".into(),
            count: None,
        }
    }

    /// The heading (default "Plan").
    pub fn title(mut self, t: impl Into<String>) -> Plan<'a> {
        self.title = t.into();
        self
    }

    /// The count's words, in place of "2 of 5 done".
    pub fn count(mut self, c: impl Into<String>) -> Plan<'a> {
        self.count = Some(c.into());
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let total = self.steps.len();
        let done = self.steps.iter().filter(|s| s.status == StepStatus::Done).count();
        let count = self.count.unwrap_or_else(|| format!("{done} of {total} done"));
        let l = Looks::of(within.computed(), Node::new(&["section", "iro-plan"]));
        let h = l.part(Node::new(&["header", "iro-plan-head"]).nth(0, 3));
        let title = h.part(Node::new(&["span", "iro-plan-title"]).nth(0, 2));
        let tally = h.part(Node::new(&["span", "iro-plan-count"]).nth(1, 2));
        let head = decorate(row(), &h)
            .child(words(&title, &self.title))
            .child(words(&tally, &count));
        let share = if total > 0 { done as f32 / total as f32 } else { 0.0 };
        let bar = ProgressBar::new(Some(share))
            .small(true)
            .label(count)
            .build(&l.rest.slot(1, 3, None));

        let list = l.part(Node::new(&["ol", "iro-plan-steps"]).nth(2, 3));
        let mut steps = decorate(col(), &list);
        for (i, s) in self.steps.iter().enumerate() {
            let li = list.part(
                Node::new(&["li"])
                    .attr("data-status", Some(s.status.name()))
                    .nth(i, total),
            );
            let mark = li.part(Node::new(&["span", "iro-plan-mark"]).nth(0, 2));
            // `margin-top: calc((1lh - <its height>) / 2)`: on the middle of the label's first line.
            let line = font(&li.rest).line_height;
            let size = mark.rest.length("height", 0.0).unwrap_or(18.0);
            let mut m = decorate(el(), &mark)
                .items_center()
                .justify_center()
                .mt(((line - size) / 2.0).max(0.0));
            let svg = ["svg", "iro-icon", "iro-glyph"];
            m = match s.status {
                StepStatus::Running => m.child(spinner(&mark.rest, Some("Working"))),
                StepStatus::Done => m.child(glyph(&mark, &svg, &icons::CHECK, 12.0)),
                StepStatus::Error => m.child(glyph(&mark, &svg, &icons::ALERT_CIRCLE, 12.0)),
                StepStatus::Waiting => {
                    // Clean's hollow dot (`::before`).
                    let dot = mark.part(mark.rest.node().pseudo("before"));
                    match dot.rest.get("content") {
                        Some(_) => m.child(decorate(el(), &dot)),
                        None => m,
                    }
                }
            };
            let t = li.part(Node::new(&["span", "iro-plan-text"]).nth(1, 2));
            let n = 1 + usize::from(s.detail.is_some());
            let label = t.part(Node::new(&["span", "iro-plan-label"]).nth(0, n));
            let mut lines = decorate(col(), &t).child(words(&label, &s.label).wrap());
            if let Some(d) = &s.detail {
                let detail = t.part(Node::new(&["span", "iro-plan-detail"]).nth(1, n));
                lines = lines.child(words(&detail, d).wrap());
            }
            steps = steps.child(decorate(row(), &li).child(m).child(lines.grow(1.0).min_w(0.0)));
        }
        decorate(col(), &l).child(head).child(bar).child(steps)
    }
}

fn words(l: &Looks, s: &str) -> El {
    text(s.to_string()).font(font(&l.rest)).color(ink(&l.rest, "color"))
}
