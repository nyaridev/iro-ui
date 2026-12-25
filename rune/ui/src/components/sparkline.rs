//! Sparkline: a small trend line for a stat tile, with a dot on the latest value. No axes and no readout: the tile's
//! number is the value, and screen readers hear where the trend started and ended. It fills its container's width.
//! Mirrors `web/src/components/sparkline/Sparkline.tsx`.

use iro_style::Node;
use rune::{El, Shape, el};

use super::chart::{Format, area, area_path, dot, format_plain, line_path, stroke};
use crate::Within;

/// Room for the end dot and its ring.
const INSET: f32 = 5.0;
/// The end dot's radius.
const DOT: f32 = 3.0;

/// A trend line: `Sparkline::new("Requests, last 14 days", [71.0, 74.0, 80.0]).build(look)`.
pub struct Sparkline {
    label: String,
    values: Vec<f64>,
    color: String,
    area: bool,
    height: f32,
    format: Format,
}

impl Sparkline {
    pub fn new(label: impl Into<String>, values: impl IntoIterator<Item = f64>) -> Sparkline {
        Sparkline {
            label: label.into(),
            values: values.into_iter().collect(),
            color: "var(--iro-chart-1)".into(),
            area: false,
            height: 32.0,
            format: format_plain,
        }
    }

    /// Any CSS color (default the first chart color).
    pub fn color(mut self, css: impl Into<String>) -> Sparkline {
        self.color = css.into();
        self
    }

    /// A soft wash under the line.
    pub fn area(mut self, on: bool) -> Sparkline {
        self.area = on;
        self
    }

    /// Height in points (default 32); the width follows the container.
    pub fn height(mut self, h: f32) -> Sparkline {
        self.height = h;
        self
    }

    /// How the first and last values read to screen readers (default: in full).
    pub fn format(mut self, f: Format) -> Sparkline {
        self.format = f;
        self
    }

    // shortcut: the line is there at once, where the web draws it in from the left and lands the dot after; add it
    // with the other charts' draw-in.
    pub fn build(self, within: &impl Within) -> El {
        let root = within
            .computed()
            .child(Node::new(&["div", "iro-sparkline"]).style("color", self.color));
        let series = root
            .child(Node::new(&["svg"]))
            .child(Node::new(&["g", "iro-chart-series"]));
        let (line, wash, ring) = (
            series.child(Node::new(&["path", "iro-chart-line"])),
            series.child(Node::new(&["path", "iro-chart-area"])),
            series.child(Node::new(&["circle", "iro-chart-dot"])),
        );
        let spoken = match (self.values.first(), self.values.last()) {
            (Some(a), Some(b)) => format!("{}: from {} to {}", self.label, (self.format)(*a), (self.format)(*b)),
            _ => self.label,
        };
        let (values, filled, h) = (self.values, self.area, self.height);
        let low = values.iter().copied().fold(f64::INFINITY, f64::min);
        let high = values.iter().copied().fold(f64::NEG_INFINITY, f64::max);
        let span = if high > low { high - low } else { 1.0 };
        let last = values.len().saturating_sub(1).max(1) as f32;
        el().w_full()
            .min_w(0.0)
            .h(h)
            .role("img")
            .label(spoken)
            .shape_with(move |[w, _], _| {
                if w <= 0.0 || values.is_empty() {
                    return Shape::new();
                }
                let points: Vec<[f32; 2]> = values
                    .iter()
                    .enumerate()
                    .map(|(i, v)| {
                        [
                            INSET + i as f32 / last * (w - INSET * 2.0),
                            INSET + (1.0 - ((v - low) / span) as f32) * (h - INSET * 2.0),
                        ]
                    })
                    .collect();
                let mut s = Shape::new();
                if filled {
                    s = area(s, &wash, &area_path(&points, h, true), h);
                }
                s = stroke(s, &line, &line_path(&points, true), None);
                dot(s, &ring, points[points.len() - 1], DOT)
            })
    }
}
