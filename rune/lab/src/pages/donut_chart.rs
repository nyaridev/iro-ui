//! DonutChart's page: one with its legend, a small one without, and one whose parts include a sliver. Point at a
//! part, or focus the ring and use the arrow keys (`web/src/components/donut-chart/DonutChart.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ChartPart, DonutChart, format_plain};

use super::charts::{show, shown};
use super::{lab_stack, section};
use crate::Lab;

/// Millions to one decimal: 92,500,000 reads 92.5M.
fn millions(v: f64) -> String {
    format!("{}M", format_plain((v / 100_000.0).round() / 10.0))
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let chart = |name: &str, label: &str, parts: Vec<ChartPart>| {
        let key = format!("c{c}-{name}");
        DonutChart::new(label, parts)
            .active(shown(s, &key))
            .on_active(show(key))
    };
    lab_stack([
        section(look, "With a legend"),
        chart(
            "traffic",
            "Traffic by region",
            vec![
                ChartPart::new("Europe", 92_500_000.0),
                ChartPart::new("North America", 50_000_000.0),
                ChartPart::new("Asia Pacific", 42_500_000.0),
            ],
        )
        .center_label("Requests")
        .center_value("185M")
        .format(millions)
        .build(look)
        .self_stretch(),
        section(look, "Small, no legend"),
        chart(
            "plan",
            "Plan usage",
            vec![
                ChartPart::new("Used", 72.0),
                ChartPart::new("Free", 28.0).color("var(--iro-track)"),
            ],
        )
        .size(96.0)
        .legend(false)
        .center_value("72%")
        .build(look)
        .self_stretch(),
        section(look, "Six parts, one a sliver"),
        chart(
            "runs",
            "Runs by result",
            vec![
                ChartPart::new("Passed", 275.0),
                ChartPart::new("Retried", 200.0),
                ChartPart::new("Skipped", 187.0),
                ChartPart::new("Flaky", 173.0),
                ChartPart::new("Failed", 90.0),
                ChartPart::new("Cancelled", 3.0),
            ],
        )
        .center_label("Runs")
        .build(look)
        .self_stretch(),
    ])
}
