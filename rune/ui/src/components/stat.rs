//! Stat: one number that matters, with its label, how it changed, a line of context and an optional small chart. On a
//! card by default, or plain for a row of stats inside one. Mirrors `web/src/components/stat/Stat.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Icon, col, row, text};

use super::{Part, glyph};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A labelled number: `Stat::new("Requests", "1.28M").change(|c| Trend::new(8.4).build(c)).build(look)`.
pub struct Stat<'a> {
    label: String,
    value: String,
    change: Option<Part<'a>>,
    icon: Option<&'static Icon>,
    hint: Option<String>,
    chart: Option<Part<'a>>,
    plain: bool,
}

impl<'a> Stat<'a> {
    pub fn new(label: impl Into<String>, value: impl Into<String>) -> Stat<'a> {
        Stat {
            label: label.into(),
            value: value.into(),
            change: None,
            icon: None,
            hint: None,
            chart: None,
            plain: false,
        }
    }

    /// Beside the value: a Trend, a Badge.
    pub fn change(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Stat<'a> {
        self.change = Some(Box::new(f));
        self
    }

    /// Before the label.
    pub fn icon(mut self, i: &'static Icon) -> Stat<'a> {
        self.icon = Some(i);
        self
    }

    /// A line under the value: "36 of 50 GB".
    pub fn hint(mut self, h: impl Into<String>) -> Stat<'a> {
        self.hint = Some(h.into());
        self
    }

    /// Under everything, full width: a Sparkline, a ProgressBar.
    pub fn chart(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Stat<'a> {
        self.chart = Some(Box::new(f));
        self
    }

    /// No box, for a row of stats inside a card.
    pub fn plain(mut self) -> Stat<'a> {
        self.plain = true;
        self
    }

    // shortcut: the number doesn't fade up (or, in clean, come into focus) on arrival, cards one after another; add
    // it with the other entrance keyframes.
    pub fn build(self, within: &impl Within) -> El {
        let classes: &[&'static str] = if self.plain {
            &["div", "iro-stat"]
        } else {
            &["div", "iro-panel", "iro-stat"]
        };
        let l = Looks::of(
            within.computed(),
            Node::new(classes)
                .attr("data-variant", Some(if self.plain { "plain" } else { "card" }))
                .flag("data-padded", !self.plain),
        );
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);

        let label = l.part(Node::new(&["span", "iro-stat-label"]));
        let mut head = decorate(row(), &label);
        if let Some(i) = self.icon {
            head = head.child(glyph(&label, &["svg", "iro-icon"], i, 14.0).a11y_hidden());
        }
        head = head.child(words(&label.rest, &self.label));

        let value = l.part(Node::new(&["span", "iro-stat-value"]));
        let mut line = row()
            .items_baseline()
            .gaps(0.0, gap)
            .child(decorate(row(), &value).child(words(&value.rest, &self.value)));
        if let Some(change) = self.change {
            let c = l.part(Node::new(&["span", "iro-stat-change"]));
            line = line.child(decorate(row(), &c).child(change(&c.rest)));
        }
        let mut body = decorate(col(), &l).items_stretch().child(head).child(line);
        if let Some(h) = &self.hint {
            let hint = l.part(Node::new(&["span", "iro-stat-hint"]));
            body = body.child(decorate(row(), &hint).child(words(&hint.rest, h)));
        }
        if let Some(chart) = self.chart {
            let c = l.part(Node::new(&["div", "iro-stat-chart"]));
            body = body.child(decorate(col(), &c).items_stretch().child(chart(&c.rest)));
        }
        body
    }
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color"))
}
