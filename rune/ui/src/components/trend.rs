//! Trend: a change with its direction, "↑ +8.4%", in green when it went the good way and red when it didn't. The sign
//! stays in the text, so the color and the arrow are never the only cue. Mirrors
//! `web/src/components/trend/Trend.tsx`.

use iro_style::Node;
use rune::{El, row, text};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, icons};

/// Which way is good: up (the default), down for errors and latency, or neither.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum TrendGood {
    #[default]
    Up,
    Down,
    None,
}

/// "+8.4%", "−0.3%", "0%".
pub fn signed_percent(v: f64) -> String {
    let sign = if v > 0.0 {
        "+"
    } else if v < 0.0 {
        "−"
    } else {
        ""
    };
    format!("{sign}{}%", v.abs())
}

/// A change with an arrow: `Trend::new(12.4).context("vs yesterday").build(look)`.
pub struct Trend {
    value: f64,
    good: TrendGood,
    format: Box<dyn Fn(f64) -> String>,
    context: Option<String>,
    text: bool,
}

impl Trend {
    pub fn new(value: f64) -> Trend {
        Trend {
            value,
            good: TrendGood::default(),
            format: Box::new(signed_percent),
            context: None,
            text: false,
        }
    }

    pub fn good(mut self, g: TrendGood) -> Trend {
        self.good = g;
        self
    }

    /// How the number reads, given the signed value (default `+8.4%`).
    pub fn format(mut self, f: impl Fn(f64) -> String + 'static) -> Trend {
        self.format = Box::new(f);
        self
    }

    /// Words after the number: "vs yesterday".
    pub fn context(mut self, c: impl Into<String>) -> Trend {
        self.context = Some(c.into());
        self
    }

    /// Just colored text, for tight rows, in place of the tinted badge.
    pub fn as_text(mut self) -> Trend {
        self.text = true;
        self
    }

    // shortcut: the arrow doesn't arrive along the way it points; add it with the other entrance keyframes.
    pub fn build(self, within: &impl Within) -> El {
        let up = self.value > 0.0;
        let down = self.value < 0.0;
        let tone = match (self.good, up, down) {
            (TrendGood::None, ..) | (_, false, false) => "neutral",
            (TrendGood::Up, true, _) | (TrendGood::Down, _, true) => "success",
            _ => "danger",
        };
        let context = Node::new(&["span", "iro-trend-context"]);
        let mut node = Node::new(&["span", "iro-trend"])
            .attr("data-tone", Some(tone))
            .attr("data-variant", Some(if self.text { "text" } else { "badge" }));
        if self.context.is_some() {
            node = node.has(context.clone());
        }
        let l = Looks::shown(within.computed(), node);
        let arrow = if up {
            &icons::ARROW_UP
        } else if down {
            &icons::ARROW_DOWN
        } else {
            &icons::MINUS
        };
        let mut e = decorate(row(), &l)
            .child(glyph(&l, &["svg", "iro-icon", "iro-glyph"], arrow, 12.0).a11y_hidden())
            .child(words(
                &l,
                Node::new(&["span", "iro-trend-value"]),
                &(self.format)(self.value),
            ));
        if let Some(c) = &self.context {
            e = e.child(words(&l, context, c));
        }
        e
    }
}

fn words(l: &Looks, node: Node, s: &str) -> El {
    let p = l.part(node);
    decorate(row(), &p).child(text(s.to_string()).font(font(&p.rest)).color(ink(&p.rest, "color")))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_percent_keeps_its_sign() {
        assert_eq!(signed_percent(8.4), "+8.4%");
        assert_eq!(signed_percent(-0.3), "−0.3%");
        assert_eq!(signed_percent(0.0), "0%");
    }
}
