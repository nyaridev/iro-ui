//! Badge's page: every tone, with and without an icon (`web/src/components/badge/Badge.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Badge, BadgeTone, icons};

use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    let row =
        |badges: &[(&str, BadgeTone)]| lab_row(badges.iter().map(|(t, tone)| Badge::new(*t).tone(*tone).build(look)));
    lab_stack([
        row(&[
            ("neutral", BadgeTone::Neutral),
            ("accent", BadgeTone::Accent),
            ("installed", BadgeTone::Success),
            ("needs key", BadgeTone::Warning),
            ("failed", BadgeTone::Danger),
            ("running", BadgeTone::Action),
        ]),
        row(&[
            ("Draft", BadgeTone::Neutral),
            ("New", BadgeTone::Accent),
            ("Ready", BadgeTone::Success),
            ("Needs review", BadgeTone::Warning),
            ("Failed", BadgeTone::Danger),
            ("Beta", BadgeTone::Info),
        ]),
        lab_row([
            Badge::new("Installed")
                .tone(BadgeTone::Success)
                .icon(&icons::CHECK_CIRCLE)
                .build(look),
            Badge::new("Update available")
                .tone(BadgeTone::Warning)
                .icon(&icons::ALERT_TRIANGLE)
                .build(look),
        ]),
    ])
}
