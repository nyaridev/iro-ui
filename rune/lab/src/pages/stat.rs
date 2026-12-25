//! Stat's page: cards with a trend and a chart, one with an icon and a hint, then plain ones in a row inside a panel
//! (`web/src/components/stat/Stat.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Panel, ProgressBar, Sparkline, Stat, Trend, TrendGood, icons};

use super::display::h3;
use super::lab_stack;

const REQUESTS: [f32; 12] = [71., 74., 72., 80., 84., 79., 77., 86., 88., 85., 91., 94.];
const ERRORS: [f32; 12] = [21., 19., 24., 17., 15., 16., 13., 12., 14., 11., 9., 8.];

pub fn page(look: &Look) -> El {
    let cards = col().auto_fit_columns(224.0).gap(12.0).self_stretch().children([
        Stat::new("Requests", "1.28M")
            .change(|c| Trend::new(8.4).build(c))
            .chart(|c| Sparkline::new("Requests, last 14 days", REQUESTS.map(f64::from)).build(c))
            .build(look),
        Stat::new("Error rate", "0.8%")
            .change(|c| Trend::new(-0.3).good(TrendGood::Down).build(c))
            .chart(|c| Sparkline::new("Error rate, last 14 days", ERRORS.map(f64::from)).build(c))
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
