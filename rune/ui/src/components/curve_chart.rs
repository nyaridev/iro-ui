//! CurveChart: one measure over steps (a learning curve). The raw values are drawn faint under a smoothed line, on a
//! linear or log axis fitted to the data; the caption gives the latest value. Pointing or the arrow keys show the
//! nearest step (Shift: 10 steps), from the latest (ADR-0009). Mirrors `web/src/components/curve-chart/CurveChart.tsx`.

mod curve;

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, PointerEvent, Shape, col, el, row, text};

use super::chart::{
    self, ActiveWire, Anchor, Format, Hit, KeyKind, ReadoutRow, Table, dot, gridline, line_path, stroke,
};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};
pub use curve::format_significant;
use curve::{format_step, log_ticks, nearest_index, round_ticks, smooth};

/// Room around the plot; a fixed y gutter keeps the plots of charts side by side aligned.
const TOP: f32 = 10.0;
const RIGHT: f32 = 16.0;
const BOTTOM: f32 = 26.0;
const LEFT: f32 = 54.0;
/// Headroom above and below the data, as a share of its range.
const PAD: f64 = 0.06;
/// The data table lists at most this many steps (and the last): a curve can have thousands.
const TABLE_ROWS: usize = 200;
/// The shown step's dot.
const DOT: f32 = 4.0;

/// A learning curve: `CurveChart::new("c0-loss", "Loss", points).smoothing(0.6)`. `key` names it among the app's
/// charts: its plot is measured under it.
pub struct CurveChart {
    key: String,
    label: String,
    points: Vec<[f64; 2]>,
    smoothing: f64,
    log: bool,
    height: f32,
    color: String,
    format: Format,
    active: Option<usize>,
    wire: Option<ActiveWire>,
}

impl CurveChart {
    /// The measure's name, shown above the chart, and its [step, value] pairs in step order.
    pub fn new(key: impl Into<String>, label: impl Into<String>, points: Vec<[f64; 2]>) -> CurveChart {
        CurveChart {
            key: key.into(),
            label: label.into(),
            points,
            smoothing: 0.0,
            log: false,
            height: 200.0,
            color: "var(--iro-accent)".into(),
            format: format_significant,
            active: None,
            wire: None,
        }
    }

    /// How smooth the line is, 0 (the raw values) to 0.99; above 0 the raw values are drawn faint underneath.
    pub fn smoothing(mut self, weight: f64) -> CurveChart {
        self.smoothing = weight;
        self
    }

    /// A log value axis (values at or below 0 are left out).
    pub fn log(mut self, on: bool) -> CurveChart {
        self.log = on;
        self
    }

    /// Height in points, step labels included (default 200).
    pub fn height(mut self, h: f32) -> CurveChart {
        self.height = h;
        self
    }

    /// The line's color, any CSS color (default the accent).
    pub fn color(mut self, css: impl Into<String>) -> CurveChart {
        self.color = css.into();
        self
    }

    /// How values read on the axis, in the caption and the readout (default: 3 significant digits, 1.2e-4).
    pub fn format(mut self, f: Format) -> CurveChart {
        self.format = f;
        self
    }

    /// The step shown in the readout (an index into the points shown), which the app keeps.
    pub fn active(mut self, i: Option<usize>) -> CurveChart {
        self.active = i;
        self
    }

    /// Pointing, focus and the arrow keys pick the step shown.
    pub fn on_active<S: 'static>(mut self, f: impl Fn(&mut S, Option<usize>) + 'static) -> CurveChart {
        self.wire = Some(chart::on_active(f));
        self
    }

    // shortcut: the line is there at once, where the web draws it in; add it with the charts' draw-in.
    pub fn build(self, within: &impl Within) -> El {
        let fig = chart::figure(within.computed(), "iro-curve-chart");
        let p = chart::plot(&fig, false);
        let width = chart::width_of(&self.key);
        let (height, format, log, color) = (self.height, self.format, self.log, self.color.clone());
        let shown: Vec<[f64; 2]> = self.points.into_iter().filter(|p| !log || p[1] > 0.0).collect();
        let xs: Vec<f64> = shown.iter().map(|p| p[0]).collect();
        let raw: Vec<f64> = shown.iter().map(|p| p[1]).collect();
        let smoothed = smooth(&raw, self.smoothing);
        let count = xs.len();
        let active = self.active.filter(|i| *i < count);
        let show_raw = self.smoothing > 0.0;
        // The raw line's key in the readout: as faint as the line.
        let faint = format!("color-mix(in oklab, {color} 25%, transparent)");

        // The axis fits the data with a little headroom; a measure that never goes below 0 (a loss) doesn't dip
        // under it.
        let w = (width - LEFT - RIGHT).max(0.0);
        let h = height - TOP - BOTTOM;
        let (x0, x1) = (xs.first().copied().unwrap_or(0.0), xs.last().copied().unwrap_or(1.0));
        let scaled = move |v: f64| if log { v.log10() } else { v };
        let low = raw.iter().copied().reduce(f64::min).unwrap_or(0.0);
        let high = raw.iter().copied().reduce(f64::max).unwrap_or(1.0);
        let (mut d0, mut d1) = (scaled(low), scaled(high));
        if d1 == d0 {
            let by = if log {
                0.5
            } else if d0 != 0.0 {
                d0.abs() * 0.1
            } else {
                1.0
            };
            (d0, d1) = (d0 - by, d1 + by);
        }
        let pad = (d1 - d0) * PAD;
        d0 = if !log && low >= 0.0 {
            (d0 - pad).max(0.0)
        } else {
            d0 - pad
        };
        d1 += pad;
        let x = move |step: f64| {
            LEFT + if x1 > x0 {
                ((step - x0) / (x1 - x0)) as f32 * w
            } else {
                w / 2.0
            }
        };
        let y = move |v: f64| TOP + h - ((scaled(v) - d0) / (d1 - d0)) as f32 * h;
        let y_ticks: Vec<f64> = match log {
            true => log_ticks(10f64.powf(d0), 10f64.powf(d1)),
            false => round_ticks(d0, d1, ((h / 45.0).round() as usize).max(2)),
        }
        .into_iter()
        .filter(|t| scaled(*t) >= d0 && scaled(*t) <= d1)
        .collect();
        let x_ticks: Vec<f64> = round_ticks(x0, x1, ((w / 110.0).round() as usize).max(2))
            .into_iter()
            .filter(|t| t.fract() == 0.0 && *t >= x0 && *t <= x1)
            .collect();

        let latest =
            (count > 0).then(|| format!("{} at step {}", format(smoothed[count - 1]), format_step(xs[count - 1])));
        let head = fig.part(Node::new(&["figcaption", "iro-curve-chart-head"]));
        let title = head.part(Node::new(&["span", "iro-curve-chart-title"]));
        let words = |c: &Computed, s: String| text(s).font(font(c)).color(ink(c, "color")).single_line();
        let caption = decorate(row(), &head)
            .child(words(&title.rest, self.label.clone()))
            .children(latest.map(|l| {
                let last = head.part(Node::new(&["span", "iro-curve-chart-latest"]));
                words(&last.rest, l)
            }));

        // The plot stays laid out while empty, so its width is measured when the first values come in.
        let mut plot = el().w_full().h(height);
        let mut over = Vec::new();
        if count == 0 {
            plot = plot.child(empty(&p.rest));
        }
        if count > 0 && width > 0.0 {
            let svg = p.rest.child(Node::new(&["svg"]));
            let grid = svg.child(Node::new(&["line", "iro-chart-grid"]));
            let mut s = y_ticks
                .iter()
                .fold(Shape::new(), |s, t| gridline(s, &grid, LEFT, LEFT + w, y(*t)));
            let marks: Vec<(f32, String)> = y_ticks.iter().map(|t| (y(*t), format(*t))).collect();
            over.extend(chart::y_labels(&p.rest, &marks, LEFT));
            for t in &x_ticks {
                over.push(chart::x_label(
                    &p.rest,
                    format_step(*t),
                    x(*t),
                    TOP + h + 17.0,
                    width,
                    Anchor::Middle,
                ));
            }
            let g = chart::series(&p.rest, &color);
            let path = |values: &[f64]| {
                let pts: Vec<[f32; 2]> = values.iter().zip(&xs).map(|(v, at)| [x(*at), y(*v)]).collect();
                line_path(&pts, false)
            };
            if show_raw {
                let faint_line = g.child(Node::new(&["path", "iro-chart-line", "iro-curve-chart-raw"]));
                s = stroke(s, &faint_line, &path(&raw), None);
            }
            s = stroke(
                s,
                &g.child(Node::new(&["path", "iro-chart-line"])),
                &path(&smoothed),
                None,
            );
            if let Some(a) = active {
                let marks = svg.child(Node::new(&["g"]).style("color", color.clone()));
                let hair = marks.child(Node::new(&["line", "iro-chart-crosshair"]));
                let hw = hair.number("stroke-width").unwrap_or(1.0);
                s = s.rect([(x(xs[a]) - hw / 2.0).round(), TOP, hw, h], ink(&hair, "stroke"));
                s = dot(
                    s,
                    &marks.child(Node::new(&["circle", "iro-chart-dot"])),
                    [x(xs[a]), y(smoothed[a])],
                    DOT,
                );
            }
            plot = plot.child(el().absolute(0.0, 0.0).w(width).h(height).shape(s).a11y_hidden());
        }
        if count > 0 {
            let picks = xs.clone();
            let hit = Hit {
                count,
                first: count - 1,
                shown: active,
                pick: Rc::new(move |e: &PointerEvent| {
                    if w == 0.0 {
                        return None;
                    }
                    nearest_index(&picks, x0 + ((e.x - LEFT) / w) as f64 * (x1 - x0))
                }),
            };
            let spoken = format!(
                "{}, step {} to {}. Arrow keys read each step.",
                self.label,
                format_step(x0),
                format_step(x1)
            );
            over.push(chart::hit(&p.rest, spoken, hit, self.wire));
            let mut rows = Vec::new();
            if let Some(a) = active {
                rows.push(ReadoutRow {
                    name: self.label.clone(),
                    value: format(smoothed[a]),
                    color: color.clone(),
                    kind: KeyKind::Line,
                });
                if show_raw {
                    rows.push(ReadoutRow {
                        name: "raw".into(),
                        value: format(raw[a]),
                        color: faint,
                        kind: KeyKind::Line,
                    });
                }
            }
            let title = active.map_or(String::new(), |a| format!("Step {}", format_step(xs[a])));
            over.push(chart::readout(
                &p.rest,
                active.map(|a| (x(xs[a]), TOP)),
                width,
                &title,
                &rows,
            ));
        }
        let plot = chart::measured(plot, &self.key).children(over);

        let every = count.div_ceil(TABLE_ROWS).max(1);
        let table = Table {
            columns: ["Step".to_string(), self.label.clone()]
                .into_iter()
                .chain(show_raw.then(|| "Raw".to_string()))
                .collect(),
            rows: (0..count)
                .filter(|i| i % every == 0 || *i == count - 1)
                .map(|i| {
                    [format_step(xs[i]), format(smoothed[i])]
                        .into_iter()
                        .chain(show_raw.then(|| format(raw[i])))
                        .collect()
                })
                .collect(),
        };
        let body = col().items_stretch().child(caption);
        chart::frame(&fig, body, &self.label, plot, None, &table)
    }
}

/// The well shown before the first value (`iro-curve-chart-empty`), and clean's field of dots around its words.
fn empty(plot: &Rc<Computed>) -> El {
    let l = Looks::of(plot, Node::new(&["div", "iro-curve-chart-empty"]));
    let e = decorate(row(), &l)
        .w_full()
        .h_full()
        .items_center()
        .justify_center()
        .child(
            text("No values yet".to_string())
                .font(font(&l.rest))
                .color(ink(&l.rest, "color")),
        );
    let before = Looks::of(&l.rest, l.rest.node().pseudo("before"));
    match before.rest.get("content") {
        Some(_) => e.child(dots(&l.rest)),
        None => e,
    }
}

/// Clean's dots, opening around the words and gone before the edges.
// shortcut: drawn from clean's recipe (`--clean-dots`: dots of 11% ink, 1.15 across, every `--clean-dots-step`; its
// mask's `closest-side` ellipse, clear to 12%, full at 45%, gone at the edge), as the cascade doesn't read gradients;
// read them once it does. EmptyState draws its own field the same way.
fn dots(c: &Computed) -> El {
    let step = c.length("--clean-dots-step", 0.0).unwrap_or(12.0);
    let mut dot_ink = ink(c, "--iro-fg");
    dot_ink.a *= 0.11;
    el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
        .inert()
        .a11y_hidden()
        .paint_order(-1)
        .shape_with(move |[w, h], _| {
            let mut s = Shape::new();
            // `background-position: center`: a tile on the middle, the rest out from it.
            let (x0, y0) = (((w - step) / 2.0).rem_euclid(step), ((h - step) / 2.0).rem_euclid(step));
            let mut y = y0 + step / 2.0 - step;
            while y < h {
                let mut x = x0 + step / 2.0 - step;
                while x < w {
                    let d = (((x - w / 2.0) / (w / 2.0)).powi(2) + ((y - h / 2.0) / (h / 2.0)).powi(2)).sqrt();
                    let fade = match d {
                        d if d < 0.12 => 0.0,
                        d if d < 0.45 => (d - 0.12) / 0.33,
                        d => (1.0 - (d - 0.45) / 0.55).max(0.0),
                    };
                    if fade > 0.0 && x > 0.0 && y > 0.0 {
                        let mut each = dot_ink;
                        each.a *= fade;
                        s = s.rounded_rect([x - 1.15, y - 1.15, 2.3, 2.3], 1.15, each);
                    }
                    x += step;
                }
                y += step;
            }
            s
        })
}
