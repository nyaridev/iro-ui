//! Chart: what every chart shares (ADR-0009). The data they take (series over shared labels, parts of a whole, how
//! a value axis runs), the figure with its legend and the data table only screen readers reach, the readout beside
//! the shown point, the y axis's gridlines, and which point is shown, moved by the pointer or the arrow keys.
//! Mirrors `web/src/components/chart/` (`ChartFrame`, `Legend`, `Readout`, `Grid`, `useActive`, `useWidth`).

mod paths;
mod scale;

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, Key, KeyEvent, LineCap, Path, PointerEvent, Shape, ShapeGradient, StrokeStyle, Tx, col, el, row, text};

pub(crate) use paths::{Point, area_path, line_path, runs};
pub(crate) use scale::{cell_of, gutter_for, label_every, series_color, text_width, value_axis};
pub use scale::{compact, format_plain, percent};

use crate::paint::{Looks, decorate, font, ink, own_focus_ring};

/// How a chart writes a number: its ticks, readout, legend and table.
pub type Format = fn(f64) -> String;

// ── Data ──────────────────────────────────

/// One series: its name, a value per label (`None` for a gap), and optionally its own color or a dashed line.
#[derive(Clone, Debug, PartialEq)]
pub struct ChartSeries {
    pub(crate) name: String,
    pub(crate) values: Vec<Option<f64>>,
    pub(crate) color: Option<String>,
    pub(crate) dashed: bool,
}

impl ChartSeries {
    /// `ChartSeries::new("Spend", [Some(12_400.0), None])`, or plain numbers when there are no gaps.
    pub fn new<V: Into<Option<f64>>>(name: impl Into<String>, values: impl IntoIterator<Item = V>) -> ChartSeries {
        ChartSeries {
            name: name.into(),
            values: values.into_iter().map(Into::into).collect(),
            color: None,
            dashed: false,
        }
    }

    /// Any CSS color (`var(--iro-danger)`); left out, the series takes the next chart color in order.
    pub fn color(mut self, css: impl Into<String>) -> ChartSeries {
        self.color = Some(css.into());
        self
    }

    /// A dashed line, for a target, budget or forecast (line charts).
    pub fn dashed(mut self) -> ChartSeries {
        self.dashed = true;
        self
    }
}

/// One part of a whole: its name, amount and optionally its own color.
#[derive(Clone, Debug, PartialEq)]
pub struct ChartPart {
    pub(crate) name: String,
    pub(crate) value: f64,
    pub(crate) color: Option<String>,
}

impl ChartPart {
    pub fn new(name: impl Into<String>, value: f64) -> ChartPart {
        ChartPart {
            name: name.into(),
            value,
            color: None,
        }
    }

    /// Any CSS color (`var(--iro-track)`); left out, the part takes the next chart color in order.
    pub fn color(mut self, css: impl Into<String>) -> ChartPart {
        self.color = Some(css.into());
        self
    }
}

/// Which steps a value axis's ticks take.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum AxisTicks {
    /// Whole numbers when every value is one.
    #[default]
    Auto,
    /// Only whole numbers, for counts.
    Whole,
    /// Any clean step (0.25, 0.5…).
    Decimal,
}

/// How a chart's value axis runs and reads. Left as it is, the chart fits its data.
#[derive(Clone, Debug, Default)]
pub struct ChartAxis {
    pub(crate) min: Option<f64>,
    pub(crate) max: Option<f64>,
    pub(crate) ticks: AxisTicks,
    pub(crate) step: Option<f64>,
    pub(crate) count: Option<usize>,
    pub(crate) format: Option<Format>,
}

impl ChartAxis {
    pub fn new() -> ChartAxis {
        ChartAxis::default()
    }

    /// The axis's ends; left out, it runs from 0 (or the lowest value below 0) to the highest, rounded out.
    pub fn range(mut self, min: f64, max: f64) -> ChartAxis {
        (self.min, self.max) = (Some(min), Some(max));
        self
    }

    pub fn ticks(mut self, t: AxisTicks) -> ChartAxis {
        self.ticks = t;
        self
    }

    /// A fixed distance between ticks (5, 0.5, 3600); replaces the automatic step.
    pub fn step(mut self, s: f64) -> ChartAxis {
        self.step = Some(s);
        self
    }

    /// About how many steps the axis has (default 4).
    pub fn count(mut self, n: usize) -> ChartAxis {
        self.count = Some(n);
        self
    }

    /// How tick labels read: `|v| format!("{v}%")`. Default: in full, or compact (10K) once the axis reaches 10,000.
    pub fn format(mut self, f: Format) -> ChartAxis {
        self.format = Some(f);
        self
    }
}

// ── Width ─────────────────────────────────

thread_local! {
    static WIDTHS: RefCell<HashMap<String, f32>> = RefCell::default();
}

/// The width a chart's plot was last laid out at, by its key; 0 until it's measured, as the web's `useWidth`.
pub(crate) fn width_of(key: &str) -> f32 {
    WIDTHS.with(|m| m.borrow().get(key).copied().unwrap_or(0.0))
}

/// Measures `e` under `key`: a new width runs the view again, so the chart draws to it.
// shortcut: the widths are kept by key for the program's life, as the web keeps them in each chart; an app that
// makes charts under ever new keys would want them dropped when a chart goes.
pub(crate) fn measured(e: El, key: &str) -> El {
    let key = key.to_string();
    e.on_layout_any(move |[_, _, w, _], tx: &mut Tx| {
        let changed = WIDTHS.with(|m| {
            let old = m.borrow_mut().insert(key.clone(), w);
            old.is_none_or(|o| (o - w).abs() > 0.5)
        });
        if !changed {
            tx.live_only();
        }
    })
}

// ── Showing a point ───────────────────────

/// Which point is under the pointer, if any.
pub(crate) type Pick = Rc<dyn Fn(&PointerEvent) -> Option<usize>>;

/// What the plot's hit area needs to move the shown point: how many there are, which one focus shows first, which
/// is shown, and the one under the pointer.
pub(crate) struct Hit {
    pub count: usize,
    pub first: usize,
    pub shown: Option<usize>,
    pub pick: Pick,
}

/// The app's handler for the shown point, once the chart knows its hit area.
pub(crate) type ActiveWire = Box<dyn FnOnce(El, Hit) -> El>;

/// The handlers that move the shown point (`useActive`): the pointer, focus and the arrow keys (Shift: 10 at a time).
pub(crate) fn on_active<S: 'static>(f: impl Fn(&mut S, Option<usize>) + 'static) -> ActiveWire {
    Box::new(move |e: El, hit: Hit| {
        let f = Rc::new(f);
        let (moved, left, focused) = (f.clone(), f.clone(), f.clone());
        let Hit {
            count,
            first,
            shown,
            pick,
        } = hit;
        e.on_pointer_move_local(move |s: &mut S, p: PointerEvent, tx: &mut Tx| match pick(&p) {
            next if next != shown => moved(s, next),
            _ => tx.live_only(),
        })
        .on_hover_change(
            move |s: &mut S, inside: bool, tx: &mut Tx| match inside || shown.is_none() {
                true => tx.live_only(),
                false => left(s, None),
            },
        )
        .on_focus_change(move |s: &mut S, on: bool, tx: &mut Tx| {
            let next = if on {
                shown.or((count > 0).then_some(first))
            } else {
                None
            };
            if next != shown {
                focused(s, next);
            } else {
                tx.live_only();
            }
        })
        .on_key(
            move |s: &mut S, k: &KeyEvent, _: &mut Tx| match key_step(k, shown, count, first) {
                Some(next) => {
                    f(s, next);
                    true
                }
                None => false,
            },
        )
    })
}

/// Where a key moves the shown point: `Some(None)` hides it, `None` leaves the key alone.
pub(crate) fn key_step(k: &KeyEvent, shown: Option<usize>, count: usize, first: usize) -> Option<Option<usize>> {
    if count == 0 {
        return None;
    }
    let by = if k.mods.shift { 10 } else { 1 };
    let to = |forward: bool| match shown {
        None => first.min(count - 1),
        Some(at) if forward => (at + by).min(count - 1),
        Some(at) => at.saturating_sub(by),
    };
    match k.key {
        Key::Right | Key::Down => Some(Some(to(true))),
        Key::Left | Key::Up => Some(Some(to(false))),
        Key::Home => Some(Some(0)),
        Key::End => Some(Some(count - 1)),
        Key::Escape => Some(None),
        _ => None,
    }
}

/// The plot's hit area (`iro-chart-hit`): one focus stop over the whole plot, named for screen readers.
pub(crate) fn hit(plot: &Rc<Computed>, label: String, hit: Hit, wire: Option<ActiveWire>) -> El {
    let node = Node::new(&["div", "iro-chart-hit"]);
    let c = plot.child(node.clone());
    let radius = c.length("border-top-left-radius", 0.0).unwrap_or(0.0);
    let e = el()
        .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
        .radius(radius)
        .focusable(true)
        .role("img")
        .label(label);
    let e = own_focus_ring(e, plot, node);
    match wire {
        Some(w) => w(e, hit),
        None => e,
    }
}

// ── Marks ─────────────────────────────────

/// A mark's key in the legend and readout: a line, a dashed line, or a box for bars, areas and parts.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum KeyKind {
    Line,
    Dash,
    Box,
}

impl KeyKind {
    fn name(self) -> &'static str {
        match self {
            KeyKind::Line => "line",
            KeyKind::Dash => "dash",
            KeyKind::Box => "box",
        }
    }
}

/// A series' group (`g.iro-chart-series`), whose color its marks paint with.
pub(crate) fn series(plot: &Rc<Computed>, color: &str) -> Rc<Computed> {
    plot.child(Node::new(&["svg"]))
        .child(Node::new(&["g", "iro-chart-series"]).style("color", color.to_string()))
}

/// A part's fill color with its `fill-opacity`.
pub(crate) fn fill_of(c: &Computed) -> rune::Color {
    let mut fill = ink(c, "fill");
    fill.a *= c.number("fill-opacity").unwrap_or(1.0);
    fill
}

/// A `iro-chart-line` drawn on `shape`: its width and opacity from the style, round ends and joins, `dash` apart.
pub(crate) fn stroke(shape: Shape, line: &Computed, path: &Path, dash: Option<[f32; 2]>) -> Shape {
    let width = line.number("stroke-width").unwrap_or(2.0);
    let mut color = ink(line, "stroke");
    color.a *= line.number("stroke-opacity").unwrap_or(1.0);
    let mut style = StrokeStyle::new();
    if let Some(d) = dash {
        style = style.with_dash_array(d).with_cap(LineCap::Butt);
    }
    shape.stroke_path_styled(path, width, &style, color)
}

/// An `iro-chart-area` under a line down to `baseline`. Where the style fades it (`mask-image`), it's strongest at
/// its top and gone at the baseline.
// shortcut: the mask's eased scrim stops are drawn as one straight fade; follow them if the fade must match stop
// for stop.
pub(crate) fn area(shape: Shape, c: &Computed, path: &Path, baseline: f32) -> Shape {
    let fill = fill_of(c);
    let masked = c.get("mask-image").is_some_and(|m| m.contains("linear-gradient"));
    match (masked, path.bounds()) {
        (true, Some([_, top, _, _])) => {
            let mut clear = fill;
            clear.a = 0.0;
            let fade = ShapeGradient::linear([0.0, top], [0.0, baseline], [(0.0, fill), (1.0, clear)]);
            shape.fill_path_gradient(path, fade)
        }
        _ => shape.fill_path(path, fill),
    }
}

/// An `iro-chart-dot` of radius `r` at `at`: its fill ringed by the chart's surface.
pub(crate) fn dot(shape: Shape, c: &Computed, at: Point, r: f32) -> Shape {
    let ring = c.number("stroke-width").unwrap_or(2.0) / 2.0;
    shape
        .fill_path(&Path::arc(at, r + ring, 0.0, std::f32::consts::TAU), ink(c, "stroke"))
        .fill_path(&Path::arc(at, r - ring, 0.0, std::f32::consts::TAU), ink(c, "fill"))
}

/// A gridline (`iro-chart-grid`) across from `from` to `to` at `y`, on whole pixels as `crispEdges` puts it.
pub(crate) fn gridline(shape: Shape, c: &Computed, from: f32, to: f32, y: f32) -> Shape {
    let w = c.number("stroke-width").unwrap_or(1.0);
    shape.rect([from, (y - w / 2.0).round(), to - from, w], ink(c, "stroke"))
}

/// Axis text (`iro-chart-axis`) in its fill color.
pub(crate) fn axis_text(c: &Computed, words: String) -> El {
    text(words).font(font(c)).color(ink(c, "fill")).single_line()
}

/// The y axis (`Grid`): a gridline across the plot at each tick, and the tick's number in the gutter, right-aligned
/// 8 before it and centered on its line. The labels, to put over the drawing.
pub(crate) fn y_labels(plot: &Rc<Computed>, ticks: &[(f32, String)], gutter: f32) -> Vec<El> {
    let axis = plot
        .child(Node::new(&["svg"]))
        .child(Node::new(&["text", "iro-chart-axis"]));
    let tall = axis.font_size() * 1.5;
    ticks
        .iter()
        .map(|(y, words)| {
            row()
                .absolute(0.0, y - tall / 2.0)
                .w((gutter - 8.0).max(0.0))
                .h(tall)
                .justify_end()
                .items_center()
                .child(axis_text(&axis, words.clone()))
        })
        .collect()
}

/// How a label sits on its point: its start, its middle or its end there.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum Anchor {
    Start,
    Middle,
    End,
}

/// An x label with its baseline at `baseline`, anchored at `x` in a plot `width` wide.
pub(crate) fn x_label(plot: &Rc<Computed>, words: String, x: f32, baseline: f32, width: f32, anchor: Anchor) -> El {
    let axis = plot
        .child(Node::new(&["svg"]))
        .child(Node::new(&["text", "iro-chart-axis"]));
    text_at(&axis, words, [x, baseline], false, width, anchor)
}

/// SVG text (`c`, its values) anchored at `x`, its baseline at `y`, or its middle where `central`
/// (`dominant-baseline: central`), in a plot `width` wide.
pub(crate) fn text_at(c: &Computed, words: String, [x, y]: Point, central: bool, width: f32, anchor: Anchor) -> El {
    let size = c.font_size();
    let tall = size * 1.5;
    // A line's middle sits about three tenths of its size above its baseline.
    let middle = if central { y } else { y - size * 0.3 };
    let top = middle - tall / 2.0;
    // Wide enough for any label, so the text centers on its point.
    const ROOM: f32 = 400.0;
    let e = row().h(tall).items_center().child(axis_text(c, words));
    match anchor {
        Anchor::Start => e.absolute(x, top),
        Anchor::Middle => e.absolute(x - ROOM / 2.0, top).w(ROOM).justify_center(),
        Anchor::End => e.pin(None, Some(top), Some(width - x), None),
    }
}

// ── Legend ────────────────────────────────

/// One legend entry: its name, color (CSS), the key's shape and, for parts of a whole, its value and share.
pub(crate) struct LegendItem {
    pub name: String,
    pub color: String,
    pub kind: KeyKind,
    pub value: Option<String>,
    pub share: Option<String>,
}

/// The stretches a dashed key's gradient paints, in points: `linear-gradient(to right, c 4px, transparent 4px 6px,
/// c 6px 10px, transparent 10px)` paints 0–4 and 6–10; a last stop with one place runs to `end`.
fn dash_stops(image: &str, end: f32) -> Vec<[f32; 2]> {
    let body = image
        .trim()
        .strip_prefix("linear-gradient(")
        .and_then(|b| b.strip_suffix(')'))
        .unwrap_or("");
    let items: Vec<&str> = iro_style::value::split(body, Some(','))
        .into_iter()
        .filter(|i| !i.trim_start().starts_with("to "))
        .collect();
    let mut out = Vec::new();
    for (i, item) in items.iter().enumerate() {
        let parts: Vec<&str> = item.split_whitespace().collect();
        let Some((color, places)) = parts.split_first() else {
            continue;
        };
        if *color == "transparent" {
            continue;
        }
        let at: Vec<f32> = places
            .iter()
            .filter_map(|p| p.strip_suffix("px")?.parse().ok())
            .collect();
        match (at.as_slice(), i) {
            ([a, b], _) => out.push([*a, *b]),
            ([a], 0) => out.push([0.0, *a]),
            ([a], _) if i == items.len() - 1 => out.push([*a, end]),
            _ => {}
        }
    }
    out
}

/// A legend or readout key (`iro-chart-key`) in `color`.
pub(crate) fn key(parent: &Rc<Computed>, color: &str, kind: KeyKind) -> El {
    let node = Node::new(&["span", "iro-chart-key"])
        .attr("data-kind", Some(kind.name()))
        .style("--key", color.to_string());
    let l = Looks::of(parent, node);
    let image = l.rest.get("background-image").filter(|i| i.contains("gradient"));
    let e = decorate(el(), &l);
    match image {
        None => e,
        Some(image) => {
            let ink = ink(&l.rest, "--key");
            e.shape_with(move |[w, h], _| {
                dash_stops(&image, w)
                    .into_iter()
                    .fold(Shape::new(), |s, [a, b]| s.rect([a, 0.0, b.min(w) - a, h], ink))
            })
        }
    }
}

/// The length of a grid track list's `n`th track, when it's one (`auto 1fr auto 3rem` → 48 for the 4th).
fn track(c: &Computed, n: usize) -> Option<f32> {
    let list = c.get("grid-template-columns")?;
    let t = list.split_whitespace().nth(n)?;
    iro_style::value::length(t, c.font_size(), 0.0)
}

fn words(c: &Computed, s: &str) -> El {
    text(s.to_string()).font(font(c)).color(ink(c, "color")).single_line()
}

/// What each color in a chart is (`Legend`): inline under a plot, or one row per entry with its numbers at the end
/// (`rows`, or wherever the style lays its entries out as a grid).
pub(crate) fn legend(fig: &Rc<Computed>, items: &[LegendItem], rows: bool) -> El {
    let ul = Looks::of(
        fig,
        Node::new(&["ul", "iro-chart-legend"]).attr("data-layout", Some(if rows { "rows" } else { "inline" })),
    );
    let n = items.len();
    let mut prev: Option<Node> = None;
    let entries: Vec<El> = items
        .iter()
        .enumerate()
        .map(|(i, item)| {
            let node = Node::new(&["li"]);
            let li = Looks::of(&ul.rest.slot(i, n, prev.replace(node.clone())), node);
            let grid = li.rest.is("display", "grid");
            let name = li.part(Node::new(&["span", "iro-chart-legend-name"]));
            let mut e = decorate(row(), &li)
                .items_center()
                .child(key(&li.rest, &item.color, item.kind))
                .child(words(&name.rest, &item.name).grow(if grid { 1.0 } else { 0.0 }));
            if let Some(v) = &item.value {
                let value = li.part(Node::new(&["span", "iro-chart-legend-value"]));
                e = e.child(words(&value.rest, v));
            }
            if let Some(s) = &item.share {
                let share = li.part(Node::new(&["span", "iro-chart-legend-share"]));
                let shown = words(&share.rest, s);
                e = e.child(match track(&li.rest, 3) {
                    Some(w) if grid => row().w(w).justify_end().child(shown),
                    _ => shown,
                });
            }
            if grid { e.self_stretch() } else { e }
        })
        .collect();
    let list = if ul.rest.is("display", "grid") {
        decorate(col(), &ul).items_stretch()
    } else {
        decorate(row(), &ul).flex_wrap().items_center()
    };
    list.children(entries).role("list")
}

// ── Readout ───────────────────────────────

/// One readout row: a series' value at the shown point.
pub(crate) struct ReadoutRow {
    pub name: String,
    pub value: String,
    pub color: String,
    pub kind: KeyKind,
}

/// The readout's distance from the point it shows.
const OFFSET: f32 = 12.0;

/// The values at the shown point (`Readout`), in a small box beside `x` at `y` inside a plot `width` wide; it flips to
/// the left of `x` past the plot's middle. Always there, so screen readers hear it change; empty while closed.
// shortcut: it moves at once from point to point, where the web glides and fades it in; animate its place once the
// chart's draw-in lands.
pub(crate) fn readout(plot: &Rc<Computed>, at: Option<(f32, f32)>, width: f32, title: &str, rows: &[ReadoutRow]) -> El {
    let l = Looks::of(
        plot,
        Node::new(&["div", "iro-chart-readout"]).flag("data-open", at.is_some()),
    );
    let Some((x, y)) = at else {
        return el().role("status").w(0.0).h(0.0);
    };
    let head = l.part(Node::new(&["span", "iro-chart-readout-title"]));
    let mut body = decorate(col(), &l)
        .items_stretch()
        .role("status")
        .child(words(&head.rest, title));
    for r in rows {
        let line = l.part(Node::new(&["span", "iro-chart-readout-row"]));
        let value = line.part(Node::new(&["strong"]));
        let node = Node::new(&["span"]);
        let name = line.part(node.clone());
        let mut k = row().items_center().child(key(&line.rest, &r.color, r.kind));
        if let Some(w) = track(&line.rest, 0) {
            k = k.w(w).justify_center();
        }
        let shown = decorate(row(), &value).child(words(&value.rest, &r.value));
        let named = words(&name.rest, &r.name);
        let mut e = decorate(row(), &line).items_center().child(k);
        // The style puts the value last (`order: 1`), the name taking the room between, or the value first.
        e = match value.rest.number("order").unwrap_or(0.0) > 0.0 {
            true => e.child(row().grow(1.0).child(named)).child(shown),
            false => e.child(shown).child(row().grow(1.0).child(named)),
        };
        body = body.child(e);
    }
    if x <= width / 2.0 {
        body.absolute(x + OFFSET, y)
    } else {
        body.pin(None, Some(y), Some(width - x + OFFSET), None)
    }
}

// ── Figure ────────────────────────────────

/// The chart's numbers as a table: column headings, then one row per label (its first cell names the row).
pub(crate) struct Table {
    pub columns: Vec<String>,
    pub rows: Vec<Vec<String>>,
}

impl Table {
    /// Series over labels: a column per series, a row per label.
    pub(crate) fn of_series(labels: &[String], series: &[ChartSeries], format: Format) -> Table {
        Table {
            columns: std::iter::once(String::new())
                .chain(series.iter().map(|s| s.name.clone()))
                .collect(),
            rows: labels
                .iter()
                .enumerate()
                .map(|(i, l)| {
                    std::iter::once(l.clone())
                        .chain(
                            series
                                .iter()
                                .map(|s| cell_of(s.values.get(i).copied().flatten(), format)),
                        )
                        .collect()
                })
                .collect(),
        }
    }

    /// Parts of a whole: each part's value and share.
    pub(crate) fn of_parts(parts: &[ChartPart], shares: &[f64], format: Format) -> Table {
        Table {
            columns: vec![String::new(), "Value".into(), "Share".into()],
            rows: parts
                .iter()
                .zip(shares)
                .map(|(p, s)| vec![p.name.clone(), format(p.value), percent(*s)])
                .collect(),
        }
    }
}

/// The data table, for screen readers only: every value can be read without pointing at the chart.
fn table(label: &str, t: &Table) -> El {
    let cell = |role: &'static str, words: &str| el().role(role).label(words.to_string());
    let head = row()
        .role("row")
        .children(t.columns.iter().map(|c| cell("columnheader", c)));
    let rows = t.rows.iter().map(|r| {
        row().role("row").children(
            r.iter()
                .enumerate()
                .map(|(i, c)| cell(if i == 0 { "rowheader" } else { "cell" }, c)),
        )
    });
    col()
        .absolute(0.0, 0.0)
        .w(1.0)
        .h(1.0)
        .clip_rounded(0.0)
        .opacity(0.0)
        .role("table")
        .label(label.to_string())
        .child(head)
        .children(rows)
}

/// A chart's figure (`ChartFrame`, `figure.iro-chart.iro-<name>`): what it builds in it takes its values.
pub(crate) fn figure(within: &Rc<Computed>, name: &'static str) -> Looks {
    Looks::of(within, Node::new(&["figure", "iro-chart", name]))
}

/// The figure laid out by its style (`col` for a plot over its legend, `row` for a donut beside it): its plot, its
/// legend and its hidden table.
pub(crate) fn frame(fig: &Looks, layout: El, label: &str, plot: El, legend: Option<El>, t: &Table) -> El {
    decorate(layout, fig)
        .role("figure")
        .label(label.to_string())
        .child(plot)
        .children(legend)
        .child(table(label, t))
}

/// The plot box (`iro-chart-plot`), `height` tall.
pub(crate) fn plot(fig: &Looks, horizontal: bool) -> Looks {
    fig.part(Node::new(&["div", "iro-chart-plot"]).flag("data-horizontal", horizontal))
}

#[cfg(test)]
mod tests {
    use super::*;
    use rune::Mods;

    #[test]
    fn a_dashed_keys_gradient_gives_its_dashes() {
        let cobalt = "linear-gradient(to right, #fff 4px, transparent 4px 6px, #fff 6px 10px, transparent 10px)";
        assert_eq!(dash_stops(cobalt, 14.0), vec![[0.0, 4.0], [6.0, 10.0]]);
        let clean = "linear-gradient(to right, #fff 5px, transparent 5px 7px, #fff 7px)";
        assert_eq!(dash_stops(clean, 12.0), vec![[0.0, 5.0], [7.0, 12.0]]);
    }

    #[test]
    fn keys_move_the_shown_point() {
        let k = |key: Key, shift: bool| KeyEvent {
            key,
            mods: Mods {
                shift,
                ..Mods::default()
            },
        };
        assert_eq!(key_step(&k(Key::Right, false), None, 12, 11), Some(Some(11)));
        assert_eq!(key_step(&k(Key::Right, true), Some(5), 12, 0), Some(Some(11)));
        assert_eq!(key_step(&k(Key::Left, false), Some(0), 12, 0), Some(Some(0)));
        assert_eq!(key_step(&k(Key::Escape, false), Some(3), 12, 0), Some(None));
        assert_eq!(key_step(&k(Key::Tab, false), Some(3), 12, 0), None);
        assert_eq!(key_step(&k(Key::Home, false), None, 0, 0), None);
    }
}
