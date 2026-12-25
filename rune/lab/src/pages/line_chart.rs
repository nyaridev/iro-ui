//! LineChart's page: one series as a smooth area, two series with a dashed budget that runs past the data, straight
//! lines with dots on a range that doesn't start at 0, and an axis with its own ends, step and labels. Point at a
//! chart, or focus it and use the arrow keys (`web/src/components/line-chart/LineChart.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ChartAxis, ChartSeries, LineChart, format_plain};

use super::charts::{show, shown};
use super::{lab_stack, section};
use crate::Lab;

const MONTHS: [&str; 12] = [
    "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul",
];
const WEEKS: [&str; 8] = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];

fn percent(v: f64) -> String {
    format!("{}%", format_plain(v))
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let chart = |name: &str, label: &str, labels: &[&str], series: Vec<ChartSeries>| {
        let key = format!("c{c}-{name}");
        LineChart::new(key.clone(), label, labels.iter().copied(), series)
            .active(shown(s, &key))
            .on_active(show(key))
    };
    let deploys = [62., 68., 71., 70., 48., 66., 69., 77., 68., 71., 69., 76.];
    let spend = [
        Some(12_400.),
        Some(25_100.),
        Some(39_800.),
        Some(52_300.),
        None,
        None,
        None,
        None,
    ];
    let budget = [12_500., 25_000., 37_500., 50_000., 62_500., 75_000., 87_500., 100_000.];
    lab_stack([
        section(look, "One series, smooth, with an area"),
        chart(
            "deploys",
            "Deploys per month",
            &MONTHS,
            vec![ChartSeries::new("Deploys", deploys)],
        )
        .area(true)
        .smooth(true)
        .build(look)
        .self_stretch(),
        section(
            look,
            "Spend against a dashed budget; the spend stops where the month does",
        ),
        chart(
            "spend",
            "Spend against budget",
            &WEEKS,
            vec![
                ChartSeries::new("Spend", spend),
                ChartSeries::new("Budget", budget).dashed(),
            ],
        )
        .format(|v| format!("${}", format_plain(v)))
        .build(look)
        .self_stretch(),
        section(look, "Three series, straight, with dots, from 80 to 100"),
        chart(
            "pass",
            "Pass rate by suite",
            &WEEKS,
            vec![
                ChartSeries::new("Checkout", [96., 97., 95., 98., 97., 99., 98., 99.]),
                ChartSeries::new("Search", [91., 90., 93., 92., 94., 93., 95., 94.]),
                ChartSeries::new("Accounts", [86., 88., 85., 87., 89., 88., 90., 92.]),
            ],
        )
        .points(true)
        .range(80.0, 100.0)
        .height(220.0)
        .format(percent)
        .build(look)
        .self_stretch(),
        section(look, "Its own axis: from 98% to 100%, every half point"),
        chart(
            "uptime",
            "Uptime per week",
            &WEEKS,
            vec![ChartSeries::new(
                "Uptime",
                [99.95, 99.7, 98.9, 99.4, 99.99, 99.8, 99.6, 99.9],
            )],
        )
        .points(true)
        .height(200.0)
        .format(percent)
        .axis(ChartAxis::new().range(98.0, 100.0).step(0.5).format(percent))
        .build(look)
        .self_stretch(),
    ])
}
