//! StatStrip: headline numbers as one strip of cells, four across (two in a narrow container), for the top of a
//! dashboard. Put it in a Panel without padding. `loading` draws skeletons in place of the values. Mirrors
//! `web/src/components/stat-strip/StatStrip.tsx`.

use iro_style::Node;
use rune::{El, Icon, col, el, row, text};

use super::{Skeleton, chart, glyph};
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// Narrower than this, the strip goes two across (`@container (width < 30rem)`).
const NARROW: f32 = 480.0;
/// The skeleton in place of a value.
const SKELETON: [f32; 2] = [64.0, 28.0];

/// One cell: what it counts, the number, and optionally an icon and a line under it.
pub struct StatStripItem {
    label: String,
    value: String,
    icon: Option<&'static Icon>,
    sub: Option<String>,
}

impl StatStripItem {
    pub fn new(label: impl Into<String>, value: impl Into<String>) -> StatStripItem {
        StatStripItem {
            label: label.into(),
            value: value.into(),
            icon: None,
            sub: None,
        }
    }

    /// Before the label.
    pub fn icon(mut self, i: &'static Icon) -> StatStripItem {
        self.icon = Some(i);
        self
    }

    /// A muted line under the value: "about 12 epochs" (the web's `sub`, named as Stat's is).
    pub fn hint(mut self, s: impl Into<String>) -> StatStripItem {
        self.sub = Some(s.into());
        self
    }
}

/// A strip of headline numbers, divided by hairlines: `StatStrip::new("c0-run", stats)`. `key` names it among the
/// app's strips: its width is measured under it.
pub struct StatStrip {
    key: String,
    stats: Vec<StatStripItem>,
    loading: bool,
}

impl StatStrip {
    pub fn new(key: impl Into<String>, stats: Vec<StatStripItem>) -> StatStrip {
        StatStrip {
            key: key.into(),
            stats,
            loading: false,
        }
    }

    /// Skeletons in place of the values while they load.
    pub fn loading(mut self, on: bool) -> StatStrip {
        self.loading = on;
        self
    }

    // shortcut: the values are there at once, where the web fades them up (clean: into focus) from left to right;
    // add it with the other entrance keyframes.
    pub fn build(self, within: &impl Within) -> El {
        let l = Looks::of(within.computed(), Node::new(&["div", "iro-stat-strip"]));
        // shortcut: the cascade doesn't run `@container`, so the strip measures itself and goes two across under
        // 30rem here, dropping the hairlines as that rule does; read the rule once the cascade has container queries.
        let narrow = chart::width_of(&self.key) < NARROW;
        let across = if narrow { 2 } else { 4 };
        let n = self.stats.len();
        let mut prev: Option<Node> = None;
        let cells: Vec<El> = self
            .stats
            .iter()
            .enumerate()
            .map(|(i, stat)| {
                let node = Node::new(&["div", "iro-stat-strip-cell"]);
                // Two across, no cell follows another for the hairline rules (`cell + cell`), as under the query.
                let before = prev.replace(node.clone()).filter(|_| !narrow);
                let cell = Looks::of(&l.rest.slot(i, n, before), node);
                let label = cell.part(Node::new(&["span", "iro-stat-strip-label"]));
                let mut head = decorate(row(), &label);
                if let Some(icon) = stat.icon {
                    head = head.child(glyph(&label, &["svg", "iro-icon"], icon, 13.0).a11y_hidden());
                }
                head = head.child(
                    text(stat.label.clone())
                        .font(font(&label.rest))
                        .color(ink(&label.rest, "color")),
                );
                let value = if self.loading {
                    Skeleton::new().width(SKELETON[0]).height(SKELETON[1]).build(&cell.rest)
                } else {
                    let v = cell.part(Node::new(&["span", "iro-stat-strip-value"]));
                    text(stat.value.clone())
                        .font(font(&v.rest))
                        .color(ink(&v.rest, "color"))
                        .truncate()
                };
                let mut e = decorate(col(), &cell)
                    .w_frac(1.0 / across as f32)
                    .min_w(0.0)
                    .child(head)
                    .child(value);
                if let Some(sub) = &stat.sub {
                    let s = cell.part(Node::new(&["span", "iro-stat-strip-sub"]));
                    e = e.child(
                        text(sub.clone())
                            .font(font(&s.rest))
                            .color(ink(&s.rest, "color"))
                            .truncate(),
                    );
                }
                // Clean's short hairline (`::before`), clear of the strip's edges.
                let line = Looks::of(&cell.rest, cell.rest.node().pseudo("before"));
                if line.rest.get("content").is_some() {
                    let at = |side: &str| line.rest.length(side, 0.0);
                    let hair = el()
                        .pin(at("left"), at("top"), None, at("bottom"))
                        .w(line.rest.length("width", 0.0).unwrap_or(1.0))
                        .fill(ink(&line.rest, "background-color"))
                        .a11y_hidden();
                    e = e.child(hair);
                }
                e
            })
            .collect();
        chart::measured(
            decorate(row(), &l).flex_wrap().items_stretch().children(cells),
            &self.key,
        )
    }
}
