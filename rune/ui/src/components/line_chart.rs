//! LineChart: one or more series over the same labels (days, months), as lines or soft areas, straight or smooth. A
//! dashed series marks a target or budget; a missing value leaves a gap. Pointing or the arrow keys show every series
//! at that label (ADR-0009). Mirrors `web/src/components/line-chart/LineChart.tsx`.

use std::rc::Rc;

use iro_style::Node;
use rune::{El, PointerEvent, Shape, col, el};

use super::chart::{
    self, ActiveWire, Anchor, ChartAxis, ChartSeries, Format, Hit, KeyKind, LegendItem, ReadoutRow, Table, area,
    area_path, cell_of, dot, format_plain, gridline, gutter_for, label_every, line_path, runs, series_color, stroke,
    text_width, value_axis,
};
use crate::Within;
use crate::paint::ink;

/// Room above the top gridline, under the plot for the x labels, and beside the ends for end dots.
const TOP: f32 = 10.0;
const AXIS: f32 = 24.0;
const INSET: f32 = 6.0;
/// A dot's radius, and a dashed line's dash and gap.
const DOT: f32 = 4.0;
const DASH: [f32; 2] = [6.0, 5.0];

/// A line chart: `LineChart::new("c0-deploys", "Deploys per month", MONTHS, vec![ChartSeries::new("Deploys", v)])`.
/// `key` names it among the app's charts: its plot is measured under it.
pub struct LineChart {
    key: String,
    label: String,
    labels: Vec<String>,
    series: Vec<ChartSeries>,
    area: bool,
    smooth: bool,
    points: bool,
    height: f32,
    min: Option<f64>,
    max: Option<f64>,
    format: Format,
    axis: ChartAxis,
    active: Option<usize>,
    wire: Option<ActiveWire>,
}

impl LineChart {
    /// What the chart shows (`label`, for screen readers and the data table), the x axis in order, and its series.
    pub fn new<L: Into<String>>(
        key: impl Into<String>,
        label: impl Into<String>,
        labels: impl IntoIterator<Item = L>,
        series: Vec<ChartSeries>,
    ) -> LineChart {
        LineChart {
            key: key.into(),
            label: label.into(),
            labels: labels.into_iter().map(Into::into).collect(),
            series,
            area: false,
            smooth: false,
            points: false,
            height: 200.0,
            min: None,
            max: None,
            format: format_plain,
            axis: ChartAxis::default(),
            active: None,
            wire: None,
        }
    }

    /// A soft wash under each line (not under dashed ones: a target isn't an amount).
    pub fn area(mut self, on: bool) -> LineChart {
        self.area = on;
        self
    }

    /// Bend the lines through their points (never past them).
    pub fn smooth(mut self, on: bool) -> LineChart {
        self.smooth = on;
        self
    }

    /// A dot on every value; otherwise only the shown point gets dots.
    pub fn points(mut self, on: bool) -> LineChart {
        self.points = on;
        self
    }

    /// Height in points, x labels included (default 200).
    pub fn height(mut self, h: f32) -> LineChart {
        self.height = h;
        self
    }

    /// The y axis's ends; the axis's own range wins.
    pub fn range(mut self, min: f64, max: f64) -> LineChart {
        (self.min, self.max) = (Some(min), Some(max));
        self
    }

    /// How values read in the readout and the data table (default: in full, 18,240).
    pub fn format(mut self, f: Format) -> LineChart {
        self.format = f;
        self
    }

    /// How the value axis runs and reads.
    pub fn axis(mut self, a: ChartAxis) -> LineChart {
        self.axis = a;
        self
    }

    /// The label shown in the readout, which the app keeps.
    pub fn active(mut self, i: Option<usize>) -> LineChart {
        self.active = i;
        self
    }

    /// Pointing, focus and the arrow keys pick the label shown.
    pub fn on_active<S: 'static>(mut self, f: impl Fn(&mut S, Option<usize>) + 'static) -> LineChart {
        self.wire = Some(chart::on_active(f));
        self
    }

    // shortcut: the lines are there at once, where the web draws them in from the left one after another, and the
    // shown point's dots and hairline don't pop in; add them with Rune's draw transition.
    pub fn build(self, within: &impl Within) -> El {
        let fig = chart::figure(within.computed(), "iro-line-chart");
        let p = chart::plot(&fig, false);
        let width = chart::width_of(&self.key);
        let (height, n, format) = (self.height, self.labels.len(), self.format);
        let active = self.active.filter(|i| *i < n);
        let values: Vec<f64> = self
            .series
            .iter()
            .flat_map(|s| s.values.iter().flatten().copied())
            .collect();
        let low = self.min.unwrap_or(values.iter().copied().fold(0.0, f64::min));
        let high = self.max.unwrap_or(values.iter().copied().fold(0.0, f64::max));
        let (scale, tick) = value_axis(low, high, &values, &self.axis);
        let bottom = height - AXIS;
        let ticks: Vec<String> = scale.ticks.iter().map(|t| tick(*t)).collect();
        let gutter = gutter_for(&ticks);
        let left = gutter + INSET;
        let step = if n > 1 {
            (width - left - INSET) / (n - 1) as f32
        } else {
            0.0
        };
        let x = move |i: usize| {
            if n > 1 {
                left + i as f32 * step
            } else {
                (gutter + width) / 2.0
            }
        };
        let span = scale.max - scale.min;
        let y = move |v: f64| TOP + (1.0 - ((v - scale.min) / span) as f32) * (bottom - TOP);
        let base = y(0f64.max(scale.min).min(scale.max));
        let colors: Vec<String> = self
            .series
            .iter()
            .enumerate()
            .map(|(i, s)| series_color(i, s.color.as_deref()))
            .collect();
        let kinds: Vec<KeyKind> = self
            .series
            .iter()
            .map(|s| match (s.dashed, self.area) {
                (true, _) => KeyKind::Dash,
                (_, true) => KeyKind::Box,
                _ => KeyKind::Line,
            })
            .collect();

        let svg = p.rest.child(Node::new(&["svg"]));
        let mut plot = el().w_full().h(height);
        let mut over = Vec::new();
        if width > 0.0 {
            let grid = svg.child(Node::new(&["line", "iro-chart-grid"]));
            let mut s = scale
                .ticks
                .iter()
                .fold(Shape::new(), |s, t| gridline(s, &grid, gutter, width, y(*t)));
            if let Some(a) = active {
                let hair = svg.child(Node::new(&["line", "iro-chart-crosshair"]));
                let w = hair.number("stroke-width").unwrap_or(1.0);
                s = s.rect([(x(a) - w / 2.0).round(), TOP, w, bottom - TOP], ink(&hair, "stroke"));
            }
            for (i, each) in self.series.iter().enumerate() {
                let g = chart::series(&p.rest, &colors[i]);
                let (line, wash, ring) = (
                    g.child(Node::new(&["path", "iro-chart-line"])),
                    g.child(Node::new(&["path", "iro-chart-area"])),
                    g.child(Node::new(&["circle", "iro-chart-dot"])),
                );
                let pts: Vec<_> = each
                    .values
                    .iter()
                    .enumerate()
                    .map(|(at, v)| v.map(|v| [x(at), y(v)]))
                    .collect();
                let lines = runs(&pts);
                if self.area && !each.dashed {
                    for run in &lines {
                        s = area(s, &wash, &area_path(run, base, self.smooth), base);
                    }
                }
                for run in &lines {
                    s = stroke(s, &line, &line_path(run, self.smooth), each.dashed.then_some(DASH));
                }
                let dots: Vec<usize> = match (self.points, active) {
                    (true, _) => (0..each.values.len()).collect(),
                    (false, Some(a)) => vec![a],
                    _ => vec![],
                };
                for at in dots {
                    if let Some(Some(v)) = each.values.get(at) {
                        s = dot(s, &ring, [x(at), y(*v)], DOT);
                    }
                }
            }
            plot = plot.child(el().absolute(0.0, 0.0).w(width).h(height).shape(s).a11y_hidden());
            let marks: Vec<(f32, String)> = scale
                .ticks
                .iter()
                .zip(&ticks)
                .map(|(t, w)| (y(*t), w.clone()))
                .collect();
            over.extend(chart::y_labels(&p.rest, &marks, gutter));
            let every = label_every(&self.labels, if step != 0.0 { step } else { width });
            for (i, words) in self.labels.iter().enumerate().filter(|(i, _)| i % every == 0) {
                // Every label is under its point; the ends turn inward only where half of one wouldn't fit.
                let half = text_width(words) / 2.0;
                let anchor = match x(i) {
                    at if at < half => Anchor::Start,
                    at if at + half > width => Anchor::End,
                    _ => Anchor::Middle,
                };
                over.push(chart::x_label(
                    &p.rest,
                    words.clone(),
                    x(i),
                    height - 6.0,
                    width,
                    anchor,
                ));
            }
        }
        let hit = Hit {
            count: n,
            first: 0,
            shown: active,
            pick: Rc::new(move |e: &PointerEvent| {
                let i = if step != 0.0 {
                    ((e.x - left) / step).round()
                } else {
                    0.0
                };
                Some((i.max(0.0) as usize).min(n.saturating_sub(1)))
            }),
        };
        over.push(chart::hit(
            &p.rest,
            format!("{}. Arrow keys read each point.", self.label),
            hit,
            self.wire,
        ));
        let rows: Vec<ReadoutRow> = self
            .series
            .iter()
            .enumerate()
            .map(|(i, s)| ReadoutRow {
                name: s.name.clone(),
                value: cell_of(active.and_then(|a| s.values.get(a).copied().flatten()), format),
                color: colors[i].clone(),
                kind: kinds[i],
            })
            .collect();
        let title = active.map_or("", |a| self.labels[a].as_str());
        over.push(chart::readout(
            &p.rest,
            active.map(|a| (x(a), TOP)),
            width,
            title,
            &rows,
        ));
        let plot = chart::measured(plot, &self.key);
        let legend = (self.series.len() > 1).then(|| {
            let items: Vec<LegendItem> = self
                .series
                .iter()
                .enumerate()
                .map(|(i, s)| LegendItem {
                    name: s.name.clone(),
                    color: colors[i].clone(),
                    kind: kinds[i],
                    value: None,
                    share: None,
                })
                .collect();
            chart::legend(&fig.rest, &items, false)
        });
        let table = Table::of_series(&self.labels, &self.series, format);
        chart::frame(
            &fig,
            col().items_stretch(),
            &self.label,
            plot.children(over),
            legend,
            &table,
        )
    }
}
