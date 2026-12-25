//! Trend's page: up, down and flat, with each meaning of good, as text, with context and its own format
//! (`web/src/components/trend/Trend.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Trend, TrendGood};

use super::display::h3;
use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    let t = |v: f64| Trend::new(v);
    lab_stack([
        h3(look, "Up is good (default)"),
        lab_row([t(12.4).build(look), t(-3.1).build(look), t(0.0).build(look)]),
        h3(look, "Down is good: errors, latency, cost"),
        lab_row([
            t(-0.3).good(TrendGood::Down).build(look),
            t(4.1).good(TrendGood::Down).build(look),
        ]),
        h3(look, "No judgment"),
        lab_row([
            t(6.0).good(TrendGood::None).build(look),
            t(-6.0).good(TrendGood::None).build(look),
        ]),
        h3(look, "As text, with context and its own format"),
        lab_row([
            t(12.4).as_text().context("vs yesterday").build(look),
            t(-240.0)
                .format(|v| format!("{}{} users", if v > 0.0 { "+" } else { "−" }, v.abs()))
                .context("this week")
                .build(look),
        ]),
    ])
}
