//! Stat's page: cards with a trend and a chart, one with an icon and a hint, then plain ones in a row inside a panel
//! (`web/src/components/stat/Stat.lab.tsx`).

use iro_ui::paint::ink;
use iro_ui::rune::{El, Shape, col, el};
use iro_ui::style::{Computed, Look};
use iro_ui::{Panel, ProgressBar, Stat, Trend, TrendGood, icons};

use super::display::h3;
use super::lab_stack;

/// Room for the end dot and its ring.
const INSET: f32 = 5.0;

// shortcut: drawn inline until Sparkline is here; switch to it after the merge. Straight segments, where the web
// line rounds its corners.
fn sparkline(c: &Computed, label: &str, values: &'static [f32]) -> El {
    let line = ink(c, "--iro-chart-1");
    let ring = ink(c, "--iro-surface");
    let low = values.iter().copied().fold(f32::MAX, f32::min);
    let high = values.iter().copied().fold(f32::MIN, f32::max);
    let span = if high > low { high - low } else { 1.0 };
    let last = values.len().saturating_sub(1).max(1) as f32;
    el().h(32.0)
        .role("img")
        .label(format!("{label}: from {} to {}", values[0], values[values.len() - 1]))
        .shape_with(move |[w, h], _| {
            let points: Vec<[f32; 2]> = values
                .iter()
                .enumerate()
                .map(|(i, v)| {
                    [
                        INSET + i as f32 / last * (w - INSET * 2.0),
                        INSET + (1.0 - (v - low) / span) * (h - INSET * 2.0),
                    ]
                })
                .collect();
            let [x, y] = points[points.len() - 1];
            let dot = |r: f32| {
                format!(
                    "M{} {y}a{r} {r} 0 1 0 {} 0a{r} {r} 0 1 0 {} 0",
                    x - r,
                    2.0 * r,
                    -2.0 * r
                )
            };
            Shape::new()
                .stroke(points, 2.0, line)
                .fill_svg(&dot(4.0), ring)
                .fill_svg(&dot(3.0), line)
        })
}

const REQUESTS: [f32; 12] = [71., 74., 72., 80., 84., 79., 77., 86., 88., 85., 91., 94.];
const ERRORS: [f32; 12] = [21., 19., 24., 17., 15., 16., 13., 12., 14., 11., 9., 8.];

pub fn page(look: &Look) -> El {
    let cards = col().auto_fit_columns(224.0).gap(12.0).self_stretch().children([
        Stat::new("Requests", "1.28M")
            .change(|c| Trend::new(8.4).build(c))
            .chart(|c| sparkline(c, "Requests, last 14 days", &REQUESTS))
            .build(look),
        Stat::new("Error rate", "0.8%")
            .change(|c| Trend::new(-0.3).good(TrendGood::Down).build(c))
            .chart(|c| sparkline(c, "Error rate, last 14 days", &ERRORS))
            .build(look),
        Stat::new("Seats", "8 of 10")
            .icon(&icons::USERS)
            .hint("2 invites waiting")
            .chart(|c| ProgressBar::new(Some(0.8)).small(true).label("Seats used").build(c))
            .build(look),
    ]);
    let plain = Panel::new()
        .build(look, |c| {
            col().auto_fit_columns(144.0).gap(12.0).children([
                Stat::new("Open", "37")
                    .plain()
                    .change(|c| Trend::new(-8.0).good(TrendGood::Down).as_text().build(c))
                    .build(c),
                Stat::new("Closed this week", "112")
                    .plain()
                    .change(|c| Trend::new(14.0).as_text().build(c))
                    .build(c),
                Stat::new("Median time to close", "2.4 d")
                    .plain()
                    .hint("Same as last week")
                    .build(c),
            ])
        })
        .self_stretch();
    lab_stack([h3(look, "Cards"), cards, h3(look, "Plain, in a row"), plain])
}
