//! ShareBar: one bar split into the parts of a whole (certificates by type, spend by provider), each part its own
//! rounded pill, with a legend that gives each part's value and share, so nothing has to be pointed at to be read
//! (ADR-0009). Mirrors `web/src/components/share-bar/ShareBar.tsx`.

use iro_style::{Computed, Node};
use rune::{El, col, el, row};

use super::chart::{self, ChartPart, Format, KeyKind, LegendItem, Table, format_plain, percent, series_color};
use crate::Within;
use crate::paint::{Looks, decorate};

/// How tall the bar is: `Sm` for dense rows, `Md` (default).
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ShareBarSize {
    Sm,
    #[default]
    Md,
}

/// A bar split into parts, widths in proportion to their values: `ShareBar::new("Certificates by type", parts)`.
pub struct ShareBar {
    label: String,
    parts: Vec<ChartPart>,
    legend: bool,
    size: ShareBarSize,
    format: Format,
}

impl ShareBar {
    /// What the bar shows (`label`, for screen readers and the data table) and its parts.
    pub fn new(label: impl Into<String>, parts: Vec<ChartPart>) -> ShareBar {
        ShareBar {
            label: label.into(),
            parts,
            legend: true,
            size: ShareBarSize::Md,
            format: format_plain,
        }
    }

    /// The legend under the bar, with each part's value and share (default true).
    pub fn legend(mut self, on: bool) -> ShareBar {
        self.legend = on;
        self
    }

    pub fn size(mut self, s: ShareBarSize) -> ShareBar {
        self.size = s;
        self
    }

    /// How values read (default: in full).
    pub fn format(mut self, f: Format) -> ShareBar {
        self.format = f;
        self
    }

    // shortcut: the bar is there at once, where the web draws it in from the left and clean glides a part that
    // grows; add them with the charts' draw-in.
    pub fn build(self, within: &impl Within) -> El {
        let fig = chart::figure(within.computed(), "iro-share-bar");
        let format = self.format;
        let total: f64 = self.parts.iter().map(|p| p.value.max(0.0)).sum();
        let shares: Vec<f64> = self
            .parts
            .iter()
            .map(|p| if total > 0.0 { p.value.max(0.0) / total } else { 0.0 })
            .collect();
        let colors: Vec<String> = self
            .parts
            .iter()
            .enumerate()
            .map(|(i, p)| series_color(i, p.color.as_deref()))
            .collect();
        let spoken: Vec<String> = self
            .parts
            .iter()
            .zip(&shares)
            .map(|(p, s)| format!("{} {}", p.name, percent(*s)))
            .collect();

        let size = if self.size == ShareBarSize::Sm { "sm" } else { "md" };
        let track =
            fig.part(Node::new(&["div", "iro-share-bar-track", "iro-chart-series"]).attr("data-size", Some(size)));
        let height = track.rest.length("height", 0.0).unwrap_or(8.0);
        let shown: Vec<usize> = (0..self.parts.len()).filter(|i| shares[*i] > 0.0).collect();
        let mut prev: Option<Node> = None;
        let parts: Vec<El> = shown
            .iter()
            .enumerate()
            .map(|(at, &i)| {
                let node = Node::new(&["span", "iro-share-bar-part"]).style("background-color", colors[i].clone());
                let part = Looks::of(&track.rest.slot(at, shown.len(), prev.replace(node.clone())), node);
                decorate(el(), &part)
                    .h_full()
                    .grow(self.parts[i].value.max(0.0) as f32)
                    .corners(corners(&part.rest, height))
            })
            .collect();
        let bar = decorate(row(), &track)
            .self_stretch()
            .role("img")
            .label(format!("{}: {}", self.label, spoken.join(", ")))
            .children(parts);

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
            chart::legend(&fig.rest, &items, false)
        });
        let table = Table::of_parts(&self.parts, &shares, format);
        chart::frame(&fig, col().items_stretch(), &self.label, bar, legend, &table)
    }
}

/// A part's corners (top-left, top-right, bottom-right, bottom-left), its logical ones winning (`border-start-start-
/// radius`, left to right), none rounder than half its `height`.
fn corners(c: &Computed, height: f32) -> [f32; 4] {
    let at = |logical: &str, physical: &str| {
        c.length(&format!("border-{logical}-radius"), 0.0)
            .or_else(|| c.length(&format!("border-{physical}-radius"), 0.0))
            .unwrap_or(0.0)
            .min(height / 2.0)
    };
    [
        at("start-start", "top-left"),
        at("start-end", "top-right"),
        at("end-end", "bottom-right"),
        at("end-start", "bottom-left"),
    ]
}
