//! BarChart: series over shared labels as bars, side by side or stacked, standing up (columns) or lying down (rows,
//! each with its label above and its total at the tip). Pointing or the arrow keys show a label's values (ADR-0009).
//! Mirrors `web/src/components/bar-chart/BarChart.tsx`.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, PointerEvent, Shape, col, el};

use super::chart::{
    self, ActiveWire, Anchor, ChartAxis, ChartSeries, Format, Hit, KeyKind, LegendItem, ReadoutRow, Table, cell_of,
    fill_of, format_plain, gridline, gutter_for, label_every, series_color, value_axis,
};
use crate::Within;

const TOP: f32 = 10.0;
const AXIS: f32 = 24.0;
/// The thickest a bar gets, its rounded end, and the gap between touching bars or stacked parts.
const THICK: f32 = 24.0;
const ROUND: f32 = 4.0;
const GAP: f32 = 2.0;
/// A column group takes this share of its slot; the rest is air between groups.
const FILL: f32 = 0.7;
/// Rows: the label line above each bar, one bar's thickness, and the space between rows.
const ROW_LABEL: f32 = 18.0;
const ROW_BAR: f32 = 14.0;
const ROW_GAP: f32 = 14.0;
/// About how wide one character of a row's total is, to leave it room at the tip.
const CHAR: f32 = 7.0;

/// Which end of a bar is rounded: the end away from the baseline.
#[derive(Clone, Copy)]
enum End {
    Top,
    Bottom,
    Right,
}

/// One bar: its series, whether it's under the zero line, and its box `[x, y, w, h]` with its corners.
struct Bar {
    series: usize,
    rect: [f32; 4],
    radii: [f32; 4],
}

/// A bar from (x, y), `w` wide and `h` tall, with its `end` rounded by `r` (never past half its size) and the base
/// square.
fn bar(series: usize, [x, y, w, h]: [f32; 4], r: f32, end: End) -> Bar {
    let r = r.min(w / 2.0).min(h / 2.0).max(0.0);
    let radii = match end {
        End::Top => [r, r, 0.0, 0.0],
        End::Bottom => [0.0, 0.0, r, r],
        End::Right => [0.0, r, r, 0.0],
    };
    Bar {
        series,
        rect: [x, y, w, h],
        radii,
    }
}

/// One label's bars: side by side from `start`, or stacked, along an axis where `at(value)` is a point offset.
fn bars_of(
    values: &[f64],
    stacked: bool,
    thick: f32,
    start: f32,
    at: &dyn Fn(f64) -> f32,
    horizontal: bool,
) -> Vec<Bar> {
    let zero = at(0.0);
    if stacked {
        let last = values.iter().rposition(|v| *v > 0.0);
        let mut sum = 0.0;
        let mut out = Vec::new();
        for (series, raw) in values.iter().enumerate() {
            let value = raw.max(0.0);
            if value == 0.0 {
                continue;
            }
            let (from, to) = (at(sum), at(sum + value));
            sum += value;
            // Every part but the outermost gives up a gap at its far end, so stacked parts don't touch.
            let outer = Some(series) == last;
            let size = (to - from).abs() - if outer { 0.0 } else { GAP };
            if size <= 0.0 {
                continue;
            }
            let r = if outer { ROUND } else { 0.0 };
            out.push(match horizontal {
                true => bar(series, [from, start, size, thick], r, End::Right),
                false => bar(series, [start, from - size, thick, size], r, End::Top),
            });
        }
        return out;
    }
    values
        .iter()
        .enumerate()
        .filter(|(_, v)| **v != 0.0)
        .map(|(series, value)| {
            let offset = start + series as f32 * (thick + GAP);
            let tip = at(*value);
            match (horizontal, *value > 0.0) {
                (true, _) => bar(series, [zero, offset, tip - zero, thick], ROUND, End::Right),
                (false, true) => bar(series, [offset, tip, thick, zero - tip], ROUND, End::Top),
                (false, false) => bar(series, [offset, zero, thick, tip - zero], ROUND, End::Bottom),
            }
        })
        .collect()
}

/// The first length of a `translate`, in points.
fn shift(c: &Computed) -> f32 {
    c.get("translate")
        .and_then(|t| iro_style::value::length(t.split_whitespace().next()?, c.font_size(), 0.0))
        .unwrap_or(0.0)
}

/// A bar chart: `BarChart::new("c0-builds", "Builds per day", DAYS, vec![ChartSeries::new("Builds", v)])`. `key`
/// names it among the app's charts: its plot is measured under it.
pub struct BarChart {
    key: String,
    label: String,
    labels: Vec<String>,
    series: Vec<ChartSeries>,
    stacked: bool,
    horizontal: bool,
    height: f32,
    format: Format,
    axis: ChartAxis,
    active: Option<usize>,
    wire: Option<ActiveWire>,
}

impl BarChart {
    /// What the chart shows (`label`, for screen readers and the data table), one label per value, and its series.
    pub fn new<L: Into<String>>(
        key: impl Into<String>,
        label: impl Into<String>,
        labels: impl IntoIterator<Item = L>,
        series: Vec<ChartSeries>,
    ) -> BarChart {
        BarChart {
            key: key.into(),
            label: label.into(),
            labels: labels.into_iter().map(Into::into).collect(),
            series,
            stacked: false,
            horizontal: false,
            height: 200.0,
            format: format_plain,
            axis: ChartAxis::default(),
            active: None,
            wire: None,
        }
    }

    /// Stack each label's series into one bar (negative values count as 0).
    pub fn stacked(mut self, on: bool) -> BarChart {
        self.stacked = on;
        self
    }

    /// Bars lying down, one row per label, with the total at each tip.
    pub fn horizontal(mut self, on: bool) -> BarChart {
        self.horizontal = on;
        self
    }

    /// Height in points for columns, x labels included (default 200); rows size themselves.
    pub fn height(mut self, h: f32) -> BarChart {
        self.height = h;
        self
    }

    /// How values read in the tips, readout and data table (default: in full).
    pub fn format(mut self, f: Format) -> BarChart {
        self.format = f;
        self
    }

    /// How the value axis runs and reads.
    pub fn axis(mut self, a: ChartAxis) -> BarChart {
        self.axis = a;
        self
    }

    /// The label shown in the readout, which the app keeps.
    pub fn active(mut self, i: Option<usize>) -> BarChart {
        self.active = i;
        self
    }

    /// Pointing, focus and the arrow keys pick the label shown.
    pub fn on_active<S: 'static>(mut self, f: impl Fn(&mut S, Option<usize>) + 'static) -> BarChart {
        self.wire = Some(chart::on_active(f));
        self
    }

    // shortcut: the bars are there at once, where the web grows them from their base in turn, and the band behind the
    // shown label moves at once where the web fades it in and glides it; add them with the charts' draw-in.
    pub fn build(self, within: &impl Within) -> El {
        let fig = chart::figure(within.computed(), "iro-bar-chart");
        let p = chart::plot(&fig, self.horizontal);
        let width = chart::width_of(&self.key);
        let (n, format, horizontal, stacked) = (self.labels.len(), self.format, self.horizontal, self.stacked);
        let active = self.active.filter(|i| *i < n);
        let values_at = |i: usize| -> Vec<f64> {
            self.series
                .iter()
                .map(|s| s.values.get(i).copied().flatten().unwrap_or(0.0))
                .collect()
        };
        let totals: Vec<f64> = (0..n).map(|i| values_at(i).iter().map(|v| v.max(0.0)).sum()).collect();
        let all: Vec<f64> = self
            .series
            .iter()
            .flat_map(|s| s.values.iter().flatten().copied())
            .collect();
        let (scale, tick) = match stacked {
            true => value_axis(0.0, totals.iter().copied().fold(0.0, f64::max), &totals, &self.axis),
            false => value_axis(
                all.iter().copied().fold(0.0, f64::min),
                all.iter().copied().fold(0.0, f64::max),
                &all,
                &self.axis,
            ),
        };
        let colors: Vec<String> = self
            .series
            .iter()
            .enumerate()
            .map(|(i, s)| series_color(i, s.color.as_deref()))
            .collect();
        let count = n.max(1) as f32;
        let tip_text = |i: usize| match stacked {
            true => format(totals[i]),
            false => format(values_at(i).into_iter().fold(f64::NEG_INFINITY, f64::max)),
        };

        // Columns: slots across the width after the y gutter; rows: one per label down the plot.
        let ticks: Vec<String> = scale.ticks.iter().map(|t| tick(*t)).collect();
        let gutter = if horizontal { 0.0 } else { gutter_for(&ticks) };
        let slot = (width - gutter) / count;
        let slot_x = move |i: usize| gutter + slot * i as f32;
        let group = if stacked { 1 } else { self.series.len().max(1) } as f32;
        let thick = match horizontal {
            true => ROW_BAR,
            false => ((slot * FILL - GAP * (group - 1.0)) / group).clamp(2.0, THICK),
        };
        let group_width = if stacked {
            thick
        } else {
            group * thick + GAP * (group - 1.0)
        };
        let row_bars = if stacked {
            ROW_BAR
        } else {
            self.series.len() as f32 * (ROW_BAR + GAP) - GAP
        };
        let row_height = ROW_LABEL + row_bars + ROW_GAP;
        let plot_height = if horizontal {
            count * row_height - ROW_GAP
        } else {
            self.height
        };
        let bottom = plot_height - AXIS;
        let tip_room = (0..n).map(|i| tip_text(i).chars().count()).max().unwrap_or(0) as f32 * CHAR + 8.0;
        let span = scale.max - scale.min;
        let y = move |v: f64| TOP + (1.0 - ((v - scale.min) / span) as f32) * (bottom - TOP);
        let x = move |v: f64| ((v - scale.min) / span) as f32 * (width - tip_room).max(0.0);

        let svg = p.rest.child(Node::new(&["svg"]));
        let mut over = Vec::new();
        let mut plot = el().w_full().h(plot_height);
        if width > 0.0 {
            let mut s = Shape::new();
            if !horizontal {
                let grid = svg.child(Node::new(&["line", "iro-chart-grid"]));
                s = scale
                    .ticks
                    .iter()
                    .fold(s, |s, t| gridline(s, &grid, gutter, width, y(*t)));
                let marks: Vec<(f32, String)> = scale
                    .ticks
                    .iter()
                    .zip(&ticks)
                    .map(|(t, w)| (y(*t), w.clone()))
                    .collect();
                over.extend(chart::y_labels(&p.rest, &marks, gutter));
                let every = label_every(&self.labels, slot);
                for (i, words) in self.labels.iter().enumerate().filter(|(i, _)| i % every == 0) {
                    let at = slot_x(i) + slot / 2.0;
                    over.push(chart::x_label(
                        &p.rest,
                        words.clone(),
                        at,
                        plot_height - 6.0,
                        width,
                        Anchor::Middle,
                    ));
                }
            }
            if let Some(a) = active {
                let band = svg.child(Node::new(&["rect", "iro-bar-chart-band"]));
                let r = band.length("rx", 0.0).unwrap_or(0.0);
                let rect = match horizontal {
                    // A style can widen the band past the rows' edge (`width`, `translate`).
                    true => [
                        shift(&band),
                        a as f32 * row_height - ROW_GAP / 2.0,
                        band.length("width", width).unwrap_or(width),
                        row_height,
                    ],
                    false => [slot_x(a), TOP, slot, bottom - TOP],
                };
                s = s.rounded_rect(rect, r, fill_of(&band));
            }
            let g = svg.child(Node::new(&["g"]));
            for i in 0..n {
                let top = i as f32 * row_height;
                let bars = match horizontal {
                    true => bars_of(&values_at(i), stacked, thick, top + ROW_LABEL, &x, true),
                    false => bars_of(
                        &values_at(i),
                        stacked,
                        thick,
                        slot_x(i) + (slot - group_width) / 2.0,
                        &y,
                        false,
                    ),
                };
                if horizontal {
                    let name = g.child(Node::new(&["text", "iro-bar-chart-row"]));
                    let tip = g.child(Node::new(&["text", "iro-bar-chart-tip"]));
                    let reach = if stacked {
                        totals[i]
                    } else {
                        values_at(i).into_iter().fold(0.0, f64::max)
                    };
                    over.push(chart::text_at(
                        &name,
                        self.labels[i].clone(),
                        [0.0, top + ROW_LABEL - 6.0],
                        false,
                        width,
                        Anchor::Start,
                    ));
                    over.push(chart::text_at(
                        &tip,
                        tip_text(i),
                        [x(reach) + 6.0, top + ROW_LABEL + row_bars / 2.0],
                        true,
                        width,
                        Anchor::Start,
                    ));
                }
                for b in bars {
                    let c = g.child(Node::new(&["path", "iro-bar-chart-bar"]).style("color", colors[b.series].clone()));
                    s = s.rounded_rect_corners(b.rect, b.radii, fill_of(&c));
                }
            }
            plot = plot.child(el().absolute(0.0, 0.0).w(width).h(plot_height).shape(s).a11y_hidden());
        }
        let hit = Hit {
            count: n,
            first: 0,
            shown: active,
            pick: Rc::new(move |e: &PointerEvent| {
                let i = match horizontal {
                    true => (e.y / row_height).floor(),
                    false => ((e.x - gutter) / if slot != 0.0 { slot } else { 1.0 }).floor(),
                };
                Some((i.max(0.0) as usize).min(n.saturating_sub(1)))
            }),
        };
        let what = if horizontal { "row" } else { "bar" };
        over.push(chart::hit(
            &p.rest,
            format!("{}. Arrow keys read each {what}.", self.label),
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
                kind: KeyKind::Box,
            })
            .collect();
        let at = active.map(|a| match horizontal {
            true => (x(totals[a]), a as f32 * row_height),
            false => (slot_x(a) + slot / 2.0, TOP),
        });
        let title = active.map_or("", |a| self.labels[a].as_str());
        over.push(chart::readout(&p.rest, at, width, title, &rows));
        let plot = chart::measured(plot, &self.key).children(over);
        let legend = (self.series.len() > 1).then(|| {
            let items: Vec<LegendItem> = self
                .series
                .iter()
                .enumerate()
                .map(|(i, s)| LegendItem {
                    name: s.name.clone(),
                    color: colors[i].clone(),
                    kind: KeyKind::Box,
                    value: None,
                    share: None,
                })
                .collect();
            chart::legend(&fig.rest, &items, false)
        });
        let table = Table::of_series(&self.labels, &self.series, format);
        chart::frame(&fig, col().items_stretch(), &self.label, plot, legend, &table)
    }
}
