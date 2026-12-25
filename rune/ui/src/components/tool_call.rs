//! ToolCall: one thing the assistant did (searched, read a file, ran a command), as a folded card: the tool's name, a
//! short summary and its state (running, done, failed), opening to what went in and what came back. Mirrors
//! `web/src/components/tool-call/ToolCall.tsx` (Base UI's collapsible).

use std::rc::Rc;

use iro_style::{Computed, Node, Ps};
use rune::{El, Icon, col, row, text};

use super::collapsible::unfold;
use super::reasoning::turned;
use super::spinner::spinner;
use super::{Part, glyph, glyph_of};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// How the call went.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ToolStatus {
    #[default]
    Running,
    Done,
    Error,
}

impl ToolStatus {
    fn name(self) -> &'static str {
        match self {
            ToolStatus::Running => "running",
            ToolStatus::Done => "done",
            ToolStatus::Error => "error",
        }
    }

    fn label(self) -> &'static str {
        match self {
            ToolStatus::Running => "Running",
            ToolStatus::Done => "Done",
            ToolStatus::Error => "Failed",
        }
    }
}

type Toggle = Box<dyn FnOnce(headless::Disclosure) -> headless::Disclosure>;

/// A folding card for one tool call: `ToolCall::new("read", "read_file", ToolStatus::Done, open).output(…)`.
pub struct ToolCall<'a> {
    key: String,
    name: String,
    status: ToolStatus,
    open: bool,
    summary: Option<String>,
    icon: &'static Icon,
    input: Option<Part<'a>>,
    output: Option<Part<'a>>,
    labels: [String; 2],
    toggle: Option<Toggle>,
}

impl<'a> ToolCall<'a> {
    /// `name` is the tool's ("search", "read_file"). The app keeps whether it's open and flips it in `on_toggle`.
    pub fn new(key: impl Into<String>, name: impl Into<String>, status: ToolStatus, open: bool) -> ToolCall<'a> {
        ToolCall {
            key: key.into(),
            name: name.into(),
            status,
            open,
            summary: None,
            icon: &icons::WRENCH,
            input: None,
            output: None,
            labels: ["Input".into(), "Output".into()],
            toggle: None,
        }
    }

    /// What it did, in a few words: "3 results for “export”".
    pub fn summary(mut self, s: impl Into<String>) -> ToolCall<'a> {
        self.summary = Some(s.into());
        self
    }

    /// In place of the wrench.
    pub fn icon(mut self, i: &'static Icon) -> ToolCall<'a> {
        self.icon = i;
        self
    }

    /// What went in (arguments, a command), built in the body's look; a CodeBlock fits.
    pub fn input(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ToolCall<'a> {
        self.input = Some(Box::new(f));
        self
    }

    /// What came back, or the error.
    pub fn output(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> ToolCall<'a> {
        self.output = Some(Box::new(f));
        self
    }

    /// Section headings, in place of "Input" and "Output".
    pub fn labels(mut self, input: impl Into<String>, output: impl Into<String>) -> ToolCall<'a> {
        self.labels = [input.into(), output.into()];
        self
    }

    /// Called when the header is pressed (or Enter or Space on it).
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S) + 'static) -> ToolCall<'a> {
        self.toggle = Some(Box::new(move |d: headless::Disclosure| d.on_toggle(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let opens = self.input.is_some() || self.output.is_some();
        let open = self.open && opens;
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-tool-call"]).attr("data-status", Some(self.status.name())),
        );
        let t = Looks::of(
            &l.rest,
            Node::new(&["button", "iro-tool-call-trigger"])
                .flag("data-panel-open", open)
                .state(Ps::Disabled, !opens),
        );
        let n = 3 + usize::from(self.summary.is_some()) + usize::from(opens);
        let mut i = 0;
        let mut next = |names: &[&'static str]| {
            i += 1;
            Node::new(names).nth(i - 1, n)
        };

        let icon = t.part(next(&["span", "iro-tool-call-icon"]));
        let mut face = decorate(row(), &t).child(decorate(row(), &icon).child(glyph(
            &icon,
            &["svg", "iro-icon", "iro-glyph"],
            self.icon,
            16.0,
        )));
        let name = t.part(next(&["code", "iro-tool-call-name"]));
        face = face.child(decorate(row(), &name).child(words(&name, &self.name)));
        if let Some(s) = &self.summary {
            let summary = t.part(next(&["span", "iro-tool-call-summary"]));
            face = face.child(decorate(row(), &summary).child(words(&summary, s).truncate()));
        }
        let state = t.part(next(&["span", "iro-tool-call-state"]));
        let mark = match self.status {
            ToolStatus::Running => spinner(&state.rest, None),
            ToolStatus::Done => glyph(&state, &["svg", "iro-icon", "iro-glyph"], &icons::CHECK_CIRCLE, 16.0),
            ToolStatus::Error => glyph(&state, &["svg", "iro-icon", "iro-glyph"], &icons::ALERT_CIRCLE, 16.0),
        };
        face = face.child(
            decorate(row(), &state)
                .child(mark)
                .role("img")
                .label(self.status.label()),
        );
        if opens {
            let svg = next(&["svg", "iro-icon", "iro-glyph"]);
            let chevron = glyph_of(&t, svg.clone(), &icons::CHEVRON_DOWN, 16.0);
            face = face.child(turned(&t, chevron, svg));
        }
        // Clean's trigger is as wide as its words (`width: fit-content`).
        if t.rest.is("width", "fit-content") {
            face = face.self_start();
        }

        let mut d = headless::Disclosure::new(self.key.clone(), open)
            .label(self.name.clone())
            .disabled(!opens)
            .trigger(face);
        if let Some(f) = self.toggle {
            d = f(d);
        }
        if open {
            let p = l.part(Node::new(&["div", "iro-tool-call-panel"]).flag("data-open", true));
            let b = p.part(Node::new(&["div", "iro-tool-call-body"]));
            let [input_label, output_label] = self.labels;
            let parts = [(input_label, self.input), (output_label, self.output)];
            let mut body = decorate(col(), &b);
            for (label, part) in parts {
                let Some(part) = part else { continue };
                let section = b.rest.child(Node::new(&["section"]));
                let h = Looks::of(&section, Node::new(&["h4", "iro-tool-call-label"]));
                body = body.child(
                    col()
                        .child(decorate(row(), &h).child(words(&h, &label)))
                        .child(part(&section).w_full()),
                );
            }
            d = d.content(unfold(decorate(col(), &p), &p.rest, body, &b.rest));
        }
        let (trigger, panel) = d.build_parts();
        decorate(col(), &l).child(trigger).children(panel).key(self.key)
    }
}

/// A part's words in its color, taking the color the trigger's hover gives it.
fn words(l: &Looks, s: &str) -> El {
    let c = &l.rest;
    let mut t = text(s.to_string()).font(font(c)).color(ink(c, "color"));
    if c.is("text-transform", "uppercase") {
        t = t.text_case(rune::TextCase::Uppercase);
    }
    let hover = ink(&l.hover, "color");
    if hover != ink(c, "color") {
        t = t.group_color(hover);
    }
    t
}
