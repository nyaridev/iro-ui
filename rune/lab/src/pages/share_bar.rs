//! ShareBar's page: one with its legend, and the small size without one, for a dense row
//! (`web/src/components/share-bar/ShareBar.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ChartPart, ShareBar, ShareBarSize};

use super::{lab_stack, section};
use crate::Lab;

pub fn page(_s: &Lab, _c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    lab_stack([
        section(look, "With a legend"),
        ShareBar::new(
            "Certificates by type",
            vec![
                ChartPart::new("Internal", 190.0),
                ChartPart::new("Public", 94.0),
                ChartPart::new("Mutual TLS", 28.0),
            ],
        )
        .build(look)
        .self_stretch(),
        section(look, "Small, no legend"),
        ShareBar::new(
            "Storage by kind",
            vec![
                ChartPart::new("Images", 41.0),
                ChartPart::new("Video", 33.0),
                ChartPart::new("Documents", 14.0),
                ChartPart::new("Other", 12.0),
            ],
        )
        .size(ShareBarSize::Sm)
        .legend(false)
        .build(look)
        .self_stretch(),
    ])
}
