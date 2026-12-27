//! Meter: how full something is (memory, disk, a quota): a label, a short bar and the value. The bar turns the warning
//! color past 75% and the danger color past 90%, unless its tone is off. Mirrors
//! `web/src/components/meter/Meter.tsx`.

use iro_style::Node;
use rune::{El, Spring, el, row, text};

use super::section_title::words;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink, transition};

const WARN_AT: f32 = 0.75;
const DANGER_AT: f32 = 0.9;

/// A labelled meter: `Meter::new("Disk", 81.0)`, out of 100 unless `range` says otherwise.
pub struct Meter {
    label: String,
    value: f32,
    min: f32,
    max: f32,
    text: Option<String>,
    tone: bool,
    width: Option<f32>,
}

impl Meter {
    pub fn new(label: impl Into<String>, value: f32) -> Meter {
        Meter {
            label: label.into(),
            value,
            min: 0.0,
            max: 100.0,
            text: None,
            tone: true,
            width: None,
        }
    }

    pub fn range(mut self, min: f32, max: f32) -> Meter {
        self.min = min;
        self.max = max;
        self
    }

    /// The value as read out and shown after the bar: "6.1 / 8 GB". Default: the percentage.
    pub fn text(mut self, t: impl Into<String>) -> Meter {
        self.text = Some(t.into());
        self
    }

    /// Color the bar by how full it is (default on).
    pub fn tone(mut self, on: bool) -> Meter {
        self.tone = on;
        self
    }

    /// The bar's width in points (default the style's, 112).
    pub fn width(mut self, w: f32) -> Meter {
        self.width = Some(w);
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let share = if self.max > self.min {
            ((self.value - self.min) / (self.max - self.min)).clamp(0.0, 1.0)
        } else {
            0.0
        };
        let shown = self.text.unwrap_or_else(|| format!("{}%", (share * 100.0).round()));
        let level = match share {
            _ if !self.tone => None,
            s if s > DANGER_AT => Some("danger"),
            s if s > WARN_AT => Some("warning"),
            _ => None,
        };
        let mut node = Node::new(&["div", "iro-meter"]).attr("data-level", level);
        if let Some(w) = self.width {
            node = node.style("--meter-width", format!("{w}px"));
        }
        let l = Looks::shown(within.computed(), node);
        let label = l.part(Node::new(&["span", "iro-meter-label"]));
        let t = l.part(Node::new(&["div", "iro-meter-track"]));
        let f = t.part(Node::new(&["div", "iro-meter-fill"]));
        let radius = t.rest.length("border-top-left-radius", 0.0).unwrap_or(3.0);
        let mut fill = decorate(el(), &f).w_frac(share).h_full().radius(radius);
        if let Some((d, _)) = transition(&f.rest, "width") {
            fill = fill.motion(Spring::new(d, 0.0));
        }
        let track = decorate(row(), &t).clip_rounded(radius).child(fill);
        let value = l.part(Node::new(&["span", "iro-meter-value"]));
        decorate(row(), &l)
            .child(words(&label.rest, &self.label))
            .child(track)
            .child(
                text(shown.clone())
                    .font(font(&value.rest))
                    .color(ink(&value.rest, "color")),
            )
            .role("meter")
            .label(self.label)
            .a11y_value(shown)
    }
}
