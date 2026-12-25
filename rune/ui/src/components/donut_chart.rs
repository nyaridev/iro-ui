//! DonutChart: parts of one whole around a ring, the total in the middle, and a legend with each part's value and
//! share. Pointing at a part, or the arrow keys, puts that part's numbers in the middle and dims the rest (ADR-0009).
//! Mirrors `web/src/components/donut-chart/DonutChart.tsx`.

use std::f32::consts::{PI, TAU};
use std::rc::Rc;

use iro_style::Node;
use rune::{El, LineCap, Path, PointerEvent, Shape, StrokeStyle, col, el, row, text};

use super::chart::{
    self, ActiveWire, ChartPart, Format, Hit, KeyKind, LegendItem, Table, format_plain, percent, series_color,
};
use crate::Within;
use crate::paint::{font, ink};

/// The gap between parts along the ring, in points, and the ring's thickness as a share of its size.
const GAP: f32 = 2.0;
const THICKNESS: f32 = 0.12;
/// How far past the ring's edges the pointer still picks a part.
const SLACK: f32 = 6.0;
/// How far in from the ring's edge the middle's words keep, as a share of its size.
const INNER: f32 = 0.18;

/// Each part's share of the whole (negative values count as 0) and where it starts around the ring, in turns.
fn shares_of(parts: &[ChartPart]) -> (Vec<f64>, Vec<f64>) {
    let total: f64 = parts.iter().map(|p| p.value.max(0.0)).sum();
    let shares: Vec<f64> = parts
        .iter()
        .map(|p| if total > 0.0 { p.value.max(0.0) / total } else { 0.0 })
        .collect();
    let starts = shares
        .iter()
        .scan(0.0, |sum, s| {
            let at = *sum;
            *sum += s;
            Some(at)
        })
        .collect();
    (shares, starts)
}

/// The part at `turn` (0 at the top, going clockwise), if any.
fn part_at(turn: f64, shares: &[f64], starts: &[f64]) -> Option<usize> {
    (0..shares.len()).find(|&i| shares[i] > 0.0 && turn >= starts[i] && turn < starts[i] + shares[i])
}

/// A ring of parts: `DonutChart::new("c0-traffic", "Traffic by region", vec![ChartPart::new("Europe", 92.5)])`.
pub struct DonutChart {
    label: String,
    parts: Vec<ChartPart>,
    center_label: Option<String>,
    center_value: Option<String>,
    size: f32,
    legend: bool,
    format: Format,
    active: Option<usize>,
    wire: Option<ActiveWire>,
}

impl DonutChart {
    /// What the chart shows (`label`, for screen readers and the data table) and its parts.
    pub fn new(label: impl Into<String>, parts: Vec<ChartPart>) -> DonutChart {
        DonutChart {
            label: label.into(),
            parts,
            center_label: None,
            center_value: None,
            size: 160.0,
            legend: true,
            format: format_plain,
            active: None,
            wire: None,
        }
    }

    /// Small words under the middle number: "Requests".
    pub fn center_label(mut self, words: impl Into<String>) -> DonutChart {
        self.center_label = Some(words.into());
        self
    }

    /// The middle number (default: the total).
    pub fn center_value(mut self, words: impl Into<String>) -> DonutChart {
        self.center_value = Some(words.into());
        self
    }

    /// The ring's width and height in points (default 160).
    pub fn size(mut self, s: f32) -> DonutChart {
        self.size = s;
        self
    }

    /// The legend beside the ring, with each part's value and share (default true).
    pub fn legend(mut self, on: bool) -> DonutChart {
        self.legend = on;
        self
    }

    /// How values read (default: in full).
    pub fn format(mut self, f: Format) -> DonutChart {
        self.format = f;
        self
    }

    /// The part shown in the middle, which the app keeps.
    pub fn active(mut self, i: Option<usize>) -> DonutChart {
        self.active = i;
        self
    }

    /// Pointing, focus and the arrow keys pick the part shown.
    pub fn on_active<S: 'static>(mut self, f: impl Fn(&mut S, Option<usize>) + 'static) -> DonutChart {
        self.wire = Some(chart::on_active(f));
        self
    }

    // shortcut: the ring is there at once, where the web sweeps it a quarter turn into place and fades the total in,
    // and the dimmed parts and clean's thicker shown part change at once; add them with Rune's transitions.
    pub fn build(self, within: &impl Within) -> El {
        let fig = chart::figure(within.computed(), "iro-donut-chart");
        let (size, format, n) = (self.size, self.format, self.parts.len());
        let active = self.active.filter(|i| *i < n);
        let (shares, starts) = shares_of(&self.parts);
        let colors: Vec<String> = self
            .parts
            .iter()
            .enumerate()
            .map(|(i, p)| series_color(i, p.color.as_deref()))
            .collect();
        let thickness = (size * THICKNESS).round();
        let center = size / 2.0;
        let radius = (size - thickness) / 2.0;
        let many = shares.iter().filter(|s| **s > 0.0).count() > 1;
        let gap = if many { (GAP / (TAU * radius)) as f64 } else { 0.0 };

        let ring = fig.part(Node::new(&["div", "iro-donut-chart-ring"]).flag("data-active", active.is_some()));
        let g = ring
            .rest
            .child(Node::new(&["svg"]))
            .child(Node::new(&["g", "iro-donut-chart-parts"]));
        let butt = StrokeStyle::new().with_cap(LineCap::Butt);
        let mut s = Shape::new();
        for i in (0..n).filter(|i| shares[*i] > gap) {
            let part = g.child(
                Node::new(&["path", "iro-donut-chart-part"])
                    .flag("data-active", Some(i) == active)
                    .style("color", colors[i].clone()),
            );
            // A percent width is of the ring's own size, so every size keeps its proportions.
            let width = part.length("stroke-width", size).unwrap_or(thickness);
            let mut color = ink(&part, "stroke");
            color.a *= part.number("opacity").unwrap_or(1.0);
            let turn = |t: f64| t as f32 * TAU - PI / 2.0;
            let (from, to) = (starts[i] + gap / 2.0, starts[i] + shares[i] - gap / 2.0);
            let arc = Path::arc([center, center], radius, turn(from), turn(to));
            s = s.stroke_path_styled(&arc, width, &butt, color);
        }

        let middle = ring.part(Node::new(&["div", "iro-donut-chart-center"]));
        let strong = middle.rest.child(Node::new(&["strong"]));
        let small = middle.rest.child(Node::new(&["span"]));
        let (value, under) = match active {
            None => (
                self.center_value
                    .unwrap_or_else(|| format(self.parts.iter().map(|p| p.value.max(0.0)).sum())),
                self.center_label,
            ),
            Some(a) => (
                format(self.parts[a].value),
                Some(format!("{} · {}", self.parts[a].name, percent(shares[a]))),
            ),
        };
        let pad = size * INNER;
        let words = col()
            .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
            .pt(pad)
            .pr(pad)
            .pb(pad)
            .pl(pad)
            .items_center()
            .justify_center()
            .role("status")
            .label(match &under {
                Some(u) => format!("{value}, {u}"),
                None => value.clone(),
            })
            .child(
                text(value)
                    .font(font(&strong))
                    .color(ink(&strong, "color"))
                    .single_line(),
            )
            .children(under.map(|u| text(u).font(font(&small)).color(ink(&small, "color")).single_line()));

        let (picks, from) = (shares.clone(), starts);
        let hit = Hit {
            count: n,
            first: 0,
            shown: active,
            pick: Rc::new(move |e: &PointerEvent| {
                let (dx, dy) = (e.x - center, e.y - center);
                if ((dx * dx + dy * dy).sqrt() - radius).abs() > thickness / 2.0 + SLACK {
                    return None;
                }
                let turn = (dx.atan2(-dy) as f64 / std::f64::consts::TAU + 1.0) % 1.0;
                part_at(turn, &picks, &from)
            }),
        };
        let plot = el()
            .w(size)
            .h(size)
            .child(el().w(size).h(size).shape(s).a11y_hidden())
            .child(words)
            .child(chart::hit(
                &ring.rest,
                format!("{}. Arrow keys read each part.", self.label),
                hit,
                self.wire,
            ));

        let legend = self.legend.then(|| {
            let items: Vec<LegendItem> = self
                .parts
                .iter()
                .enumerate()
                .map(|(i, p)| LegendItem {
                    name: p.name.clone(),
                    color: colors[i].clone(),
                    kind: KeyKind::Box,
                    value: Some(format(p.value)),
                    share: Some(percent(shares[i])),
                })
                .collect();
            // The legend takes the room beside the ring, from its basis up to its widest, and wraps under it when
            // there isn't that much (`flex: 1 1 12rem`).
            let ul = fig
                .rest
                .child(Node::new(&["ul", "iro-chart-legend"]).attr("data-layout", Some("rows")));
            let basis = ul.length("flex-basis", 0.0).unwrap_or(0.0);
            chart::legend(&fig.rest, &items, true).grow(1.0).min_w(basis)
        });
        let table = Table::of_parts(&self.parts, &shares, format);
        chart::frame(&fig, row().flex_wrap(), &self.label, plot, legend, &table)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_turn_finds_its_part() {
        let parts = vec![
            ChartPart::new("a", 50.0),
            ChartPart::new("b", 0.0),
            ChartPart::new("c", 50.0),
        ];
        let (shares, starts) = shares_of(&parts);
        assert_eq!(shares, vec![0.5, 0.0, 0.5]);
        assert_eq!(part_at(0.25, &shares, &starts), Some(0));
        assert_eq!(part_at(0.5, &shares, &starts), Some(2));
        assert_eq!(part_at(1.0, &shares, &starts), None);
    }
}
