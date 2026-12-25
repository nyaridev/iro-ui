//! Stepper: the steps of a longer task (set up, sign up, check out), with the ones done ticked, the current one
//! marked and the rest waiting. Across for a few short steps, down for steps with more to say. Mirrors
//! `web/src/components/stepper/Stepper.tsx`.

use std::rc::Rc;

use iro_style::value::{call, split};
use iro_style::{Computed, Node};
use rune::{Color, Current, El, col, el, row, text};

use super::glyph;
use crate::paint::{Looks, color, decorate, font, ink};
use crate::{Within, icons};

/// One step: its name (unique within the stepper) and a line under it.
#[derive(Clone, Debug)]
pub struct StepperStep {
    pub label: String,
    pub description: Option<String>,
}

impl StepperStep {
    pub fn new(label: impl Into<String>) -> StepperStep {
        StepperStep {
            label: label.into(),
            description: None,
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> StepperStep {
        self.description = Some(d.into());
        self
    }
}

/// Which way the steps run.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum StepperOrientation {
    #[default]
    Horizontal,
    Vertical,
}

impl StepperOrientation {
    fn name(self) -> &'static str {
        match self {
            StepperOrientation::Horizontal => "horizontal",
            StepperOrientation::Vertical => "vertical",
        }
    }
}

type Pick<'a> = Box<dyn Fn(El, usize) -> El + 'a>;

/// Numbered steps, marked done, current or waiting.
pub struct Stepper<'a> {
    key: String,
    steps: &'a [StepperStep],
    current: usize,
    orientation: StepperOrientation,
    pick: Option<Pick<'a>>,
}

impl<'a> Stepper<'a> {
    /// `current` is the step in progress, from 0: the ones before it are done, and `steps.len()` means all are.
    pub fn new(key: impl Into<String>, steps: &'a [StepperStep], current: usize) -> Stepper<'a> {
        Stepper {
            key: key.into(),
            steps,
            current,
            orientation: StepperOrientation::Horizontal,
            pick: None,
        }
    }

    pub fn orientation(mut self, o: StepperOrientation) -> Stepper<'a> {
        self.orientation = o;
        self
    }

    /// Makes the finished steps buttons, to go back to one: `f` gets its index.
    pub fn on_step<S: 'static>(mut self, f: impl Fn(&mut S, usize) + 'static) -> Stepper<'a> {
        let f = Rc::new(f);
        self.pick = Some(Box::new(move |e, index| {
            let f = f.clone();
            e.on_press(move |s: &mut S| f(s, index))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let across = self.orientation == StepperOrientation::Horizontal;
        let ol = Looks::of(
            within.computed(),
            Node::new(&["ol", "iro-stepper"]).attr("data-orientation", Some(self.orientation.name())),
        );
        let marker = ol.rest.length("--stepper-marker", 0.0).unwrap_or(28.0);
        let count = self.steps.len();
        let items = self.steps.iter().enumerate().map(|(index, step)| {
            let state = match index {
                i if i < self.current => "done",
                i if i == self.current => "current",
                _ => "waiting",
            };
            let node = Node::new(&["li"]).attr("data-state", Some(state)).nth(index, count);
            let li = ol.part(node.clone());
            let link = state == "done" && self.pick.is_some();
            let s = li.part(Node::new(&[if link { "button" } else { "span" }, "iro-stepper-step"]));
            let m = s.part(Node::new(&["span", "iro-stepper-marker"]));
            let mark = if state == "done" {
                let size = m.rest.font_size();
                glyph(&m, &["svg", "iro-glyph"], &icons::CHECK, size)
            } else {
                text((index + 1).to_string())
                    .font(font(&m.rest))
                    .color(ink(&m.rest, "color"))
            };
            // `--stepper-marker` sizes the content box: the ring adds its width on each side.
            let ring = m.rest.length("border-top-width", 0.0).unwrap_or(0.0);
            let outer = marker + 2.0 * ring;
            let mark = decorate(row(), &m)
                .border_layout()
                .w(outer)
                .h(outer)
                .radius(outer / 2.0)
                .items_center()
                .justify_center()
                .a11y_hidden()
                .child(mark);
            let t = s.part(Node::new(&["span", "iro-stepper-text"]));
            let l = t.part(Node::new(&["span", "iro-stepper-label"]));
            let mut words = decorate(col(), &t).shrink().child(
                text(step.label.clone())
                    .font(font(&l.rest))
                    .color(ink(&l.rest, "color"))
                    .wrap(),
            );
            if let Some(d) = &step.description {
                let dl = t.part(Node::new(&["span", "iro-stepper-description"]));
                words = words.child(
                    text(d.clone())
                        .font(font(&dl.rest))
                        .color(ink(&dl.rest, "color"))
                        .wrap(),
                );
            }
            if !across {
                // `padding-top: calc((marker - 1lh) / 2)`: the line box is the text part's own.
                let style = font(&t.rest);
                let lh = if style.line_height > 0.0 {
                    style.line_height
                } else {
                    style.size * 1.25
                };
                words = words.pt((marker - lh) / 2.0);
            }
            let body = if across { col() } else { row() };
            let mut e = decorate(body, &s).child(mark).child(words);
            if across {
                e = e.items_start();
            }
            if link {
                e = e
                    .key(format!("{}-{index}", self.key))
                    .focusable(true)
                    .role("button")
                    .label(step.label.clone());
                if let Some(pick) = &self.pick {
                    e = pick(e, index);
                }
            }
            let mut item = decorate(col(), &li);
            if across {
                item = item.grow(1.0).shrink();
            }
            if state == "current" {
                item = item.current(Current::Step);
            }
            // The line to the next step (`li:not(:last-child)::after`), drawn under the step so the step takes the
            // presses.
            if index + 1 < count {
                let after = li.rest.child(node.pseudo("after"));
                item = item.child(line(&after, across, marker));
            }
            item.child(e)
        });
        let list = if across { row() } else { col() };
        decorate(list, &ol).key(self.key.clone()).children(items)
    }
}

/// The line from a step to the next, from its `::after`.
fn line(after: &Rc<Computed>, across: bool, marker: f32) -> El {
    let len = |p: &str, or: f32| after.length(p, 0.0).unwrap_or(or);
    let fill = el().fill(line_ink(after));
    if across {
        let top = len("top", marker / 2.0) + len("margin-top", 0.0);
        row()
            .absolute(0.0, top)
            .w_full()
            .h(len("height", 2.0))
            .pl(len("left", marker + 8.0))
            .a11y_hidden()
            .child(fill.h_full().grow(1.0))
    } else {
        col()
            .absolute(len("left", marker / 2.0 - 1.0), 0.0)
            .w(len("width", 2.0))
            .h_full()
            .pt(len("top", marker + 4.0))
            .pb(len("bottom", 4.0))
            .a11y_hidden()
            .child(fill.w_full().grow(1.0))
    }
}

/// The line's color. Clean paints it as `background: linear-gradient(<fill>) … / <size> <base>`, which the cascade
/// keeps whole: the fill shows once its size is `100% 100%` (a done step), the base before.
fn line_ink(after: &Computed) -> Color {
    let Some(bg) = after.get("background").filter(|b| b.starts_with("linear-gradient(")) else {
        return ink(after, "background-color");
    };
    let words = split(&bg, None);
    let filled = after.get("background-size").as_deref() == Some("100% 100%");
    let pick = if filled {
        let fill = words.first().and_then(|g| call(g)).map(|(_, args)| args).unwrap_or("");
        split(fill, Some(',')).first().copied().unwrap_or("")
    } else {
        words.last().copied().unwrap_or("")
    };
    iro_style::color::color(pick, after.current()).map_or(Color::TRANSPARENT, color)
}
