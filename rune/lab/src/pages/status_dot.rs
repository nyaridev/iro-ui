//! StatusDot's page: every tone, then pulsing at each pace (a service: idle, running, stopped)
//! (`web/src/components/status-dot/StatusDot.lab.tsx`).

use iro_ui::rune::{El, row};
use iro_ui::style::Look;
use iro_ui::{DotTone, Pulse, StatusDot};

use super::display::words;
use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    let named = |gap: f32, dot: StatusDot, name: &str| {
        row()
            .gap(gap)
            .items_center()
            .child(dot.build(look))
            .child(words(look, name))
    };
    lab_stack([
        lab_row([
            StatusDot::new(DotTone::Success).build(look),
            StatusDot::new(DotTone::Warning).pulse(Pulse::Steady).build(look),
            StatusDot::new(DotTone::Danger).build(look),
        ]),
        lab_row(DotTone::ALL.map(|t| named(6.0, StatusDot::new(t), t.name()))),
        lab_row([
            named(
                8.0,
                StatusDot::new(DotTone::Neutral)
                    .pulse(Pulse::Slow)
                    .label("Service idle"),
                "Idle",
            ),
            named(
                8.0,
                StatusDot::new(DotTone::Success)
                    .pulse(Pulse::Steady)
                    .label("Service running"),
                "Running",
            ),
            named(
                8.0,
                StatusDot::new(DotTone::Danger)
                    .pulse(Pulse::Fast)
                    .label("Service stopped"),
                "Stopped",
            ),
        ])
        .gap(24.0),
    ])
}
