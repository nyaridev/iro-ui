//! RunBar: a job's progress as a flat strip whose fill carries the text at its end ("45% · ETA 12s"); the fill is never
//! narrower than its text, so it reads at 0 %. `parts` splits the strip into a run's equal stages. Mirrors
//! `web/src/components/run-bar/RunBar.tsx`.

use iro_style::Node;
use rune::{El, col, el, row, text};

use super::chart;
use crate::Within;
use crate::paint::{Looks, decorate, font, ink};

/// A run's progress strip with its text in the fill: `RunBar::new("c0-run", 0.45, "45% · ETA 12s")`. `key` names it
/// among the app's bars: its width is measured under it.
pub struct RunBar {
    key: String,
    value: f32,
    label: String,
    parts: Vec<String>,
    under: bool,
}

impl RunBar {
    /// Done so far (0–1), and the text in the fill, which is also the bar's name for screen readers.
    pub fn new(key: impl Into<String>, value: f32, label: impl Into<String>) -> RunBar {
        RunBar {
            key: key.into(),
            value,
            label: label.into(),
            parts: Vec::new(),
            under: false,
        }
    }

    /// The run's stages, in order: a line between each.
    // shortcut: a stage's name isn't shown on hover, where the web gives each its tooltip (`title`); add it with a
    // Tooltip once one is in Rune.
    pub fn parts<P: Into<String>>(mut self, names: impl IntoIterator<Item = P>) -> RunBar {
        self.parts = names.into_iter().map(Into::into).collect();
        self
    }

    /// Right under another RunBar, as a stage's own bar under its run's (`.iro-run-bar + .iro-run-bar`).
    pub fn under(mut self, on: bool) -> RunBar {
        self.under = on;
        self
    }

    // shortcut: the fill moves to a new value at once, where the web glides it, and clean's light passing along a
    // running fill is left out; add them with Rune's transitions.
    pub fn build(self, within: &impl Within) -> El {
        let done = self.value.clamp(0.0, 1.0);
        let node = Node::new(&["div", "iro-run-bar"]);
        let parent = match self.under {
            true => within.computed().slot(1, 2, Some(node.clone())),
            false => within.computed().clone(),
        };
        let l = Looks::of(&parent, node);
        let radius = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let height = l.rest.length("height", 0.0).unwrap_or(24.0);
        let track = l.part(Node::new(&["div", "iro-run-bar-track"]));
        let fill = track.part(Node::new(&["div", "iro-run-bar-fill"]));
        let words = fill.part(Node::new(&["span", "iro-run-bar-label"]));
        let width = chart::width_of(&self.key);
        // The fill is as wide as its share and never narrower than its text (`min-width: fit-content`): a column
        // is as wide as its widest child, the share's strut or the text's row.
        let strut = el().w(done * width).h(0.0);
        let shown = decorate(row(), &words).justify_end().child(
            text(self.label.clone())
                .font(font(&words.rest))
                .color(ink(&words.rest, "color"))
                .single_line(),
        );
        let bar = decorate(col(), &fill)
            .h(height)
            .justify_center()
            .items_end()
            .clip_rounded(
                fill.rest
                    .length("border-top-left-radius", 0.0)
                    .unwrap_or(0.0)
                    .min(height / 2.0),
            )
            .child(strut)
            .child(shown);
        let track_el = decorate(row(), &track).h(height).child(bar);
        let cuts = (self.parts.len() > 1).then(|| {
            let n = self.parts.len();
            let over = Looks::of(&l.rest, Node::new(&["span", "iro-run-bar-parts"]));
            let mut prev: Option<Node> = None;
            let parts: Vec<El> = (0..n)
                .map(|i| {
                    let node = Node::new(&["span", "iro-run-bar-part"]);
                    let part = Looks::of(&over.rest.slot(i, n, prev.replace(node.clone())), node);
                    decorate(el(), &part).grow(1.0).h(height)
                })
                .collect();
            row()
                .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                .a11y_hidden()
                .inert()
                .children(parts)
        });
        // Clean lifts the fill over the stage cuts (`z-index`), so a cut never runs through the text.
        let lifted = track.rest.number("z-index").unwrap_or(0.0) > 0.0;
        let e = decorate(row(), &l).clip_rounded(radius.min(height / 2.0));
        let e = match (cuts, lifted) {
            (Some(c), true) => e.child(c).child(track_el.absolute(0.0, 0.0)),
            (Some(c), false) => e.child(track_el).child(c),
            (None, _) => e.child(track_el),
        };
        chart::measured(e, &self.key)
            .role("progressbar")
            .label(self.label)
            .a11y_value(format!("{}%", (done * 100.0).round()))
    }
}
