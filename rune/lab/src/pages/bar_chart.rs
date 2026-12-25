//! BarChart's page: columns (one series, side by side, stacked, below zero), rows with each row's total at the tip,
//! and its value axis: whole ticks for small counts, decimal ticks, and a fixed step with labels. Point at a chart, or
//! focus it and use the arrow keys (`web/src/components/bar-chart/BarChart.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{BarChart, ChartAxis, ChartSeries, format_plain};

use super::charts::{show, shown};
use super::{lab_stack, section};
use crate::Lab;

const DAYS: [&str; 7] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const QUARTERS: [&str; 4] = ["Q1", "Q2", "Q3", "Q4"];

fn hours(v: f64) -> String {
    format!("{} h", format_plain(v))
}

fn gigabytes(v: f64) -> String {
    format!("{} GB", format_plain(v))
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let chart = |name: &str, label: &str, labels: &[&str], series: Vec<ChartSeries>| {
        let key = format!("c{c}-{name}");
        BarChart::new(key.clone(), label, labels.iter().copied(), series)
            .active(shown(s, &key))
            .on_active(show(key))
    };
    let fill = |b: BarChart| b.build(look).self_stretch();
    lab_stack([
        section(look, "One series"),
        fill(chart(
            "builds",
            "Builds per day",
            &DAYS,
            vec![ChartSeries::new("Builds", [42., 51., 47., 58., 39., 12., 9.])],
        )),
        section(look, "Side by side"),
        fill(chart(
            "tickets",
            "Tickets opened and closed",
            &QUARTERS,
            vec![
                ChartSeries::new("Opened", [320., 410., 380., 450.]),
                ChartSeries::new("Closed", [290., 400., 395., 470.]),
            ],
        )),
        section(look, "Stacked"),
        fill(
            chart(
                "deploys",
                "Deploys by environment",
                &DAYS,
                vec![
                    ChartSeries::new("Production", [12., 15., 11., 18., 9., 2., 1.]),
                    ChartSeries::new("Staging", [20., 22., 25., 19., 17., 4., 3.]),
                    ChartSeries::new("Preview", [31., 28., 35., 40., 26., 6., 5.]),
                ],
            )
            .stacked(true),
        ),
        section(look, "Below zero"),
        fill(
            chart(
                "seats",
                "Net change in seats",
                &["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                vec![ChartSeries::new("Seats", [14., 9., -6., 11., -3., 17.])],
            )
            .height(180.0),
        ),
        section(look, "Small counts get whole-number ticks"),
        fill(
            chart(
                "releases",
                "Releases per day",
                &DAYS,
                vec![ChartSeries::new("Releases", [0., 1., 0., 2., 1., 0., 0.])],
            )
            .height(160.0),
        ),
        section(look, "Fractions keep decimal ticks, with their own labels"),
        fill(
            chart(
                "hours",
                "Hours on call",
                &DAYS,
                vec![ChartSeries::new("Hours", [0.5, 1.25, 0., 0.75, 1., 0., 0.25])],
            )
            .height(160.0)
            .format(hours)
            .axis(ChartAxis::new().format(hours)),
        ),
        section(look, "A fixed step and labels"),
        fill(
            chart(
                "disk",
                "Disk used per server",
                &["web-1", "web-2", "db-1", "cache-1"],
                vec![ChartSeries::new("Used", [120., 340., 280., 410.])],
            )
            .height(180.0)
            .format(gigabytes)
            .axis(ChartAxis::new().step(100.0).format(gigabytes)),
        ),
        section(look, "Rows, stacked, with totals at the tips"),
        fill(
            chart(
                "requests",
                "Requests by endpoint",
                &["/search", "/orders", "/login", "/files", "/billing"],
                vec![
                    ChartSeries::new("Succeeded", [48_200., 31_900., 22_400., 12_800., 6_100.]),
                    ChartSeries::new("Failed", [900., 2_400., 600., 300., 1_100.]),
                ],
            )
            .horizontal(true)
            .stacked(true),
        ),
    ])
}
