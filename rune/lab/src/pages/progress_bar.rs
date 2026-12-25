//! ProgressBar's page: at a few values, in every tone, both sizes, unknown, and as segments
//! (`web/src/components/progress-bar/ProgressBar.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ProgressBar, ProgressTone, Slider};

use super::lab_stack;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let v = s.display.progress;
    let bars = [
        ProgressBar::new(Some(v)).label("Download").build(look),
        Slider::new(format!("c{c}-progress"), v)
            .range(0.0, 1.0)
            .step(0.01)
            .aria_label("Lab: set the progress")
            .on_change(|s: &mut Lab, v| s.display.progress = v)
            .build(look),
        ProgressBar::new(Some(1.0))
            .tone(ProgressTone::Success)
            .label("Done")
            .build(look),
        ProgressBar::new(Some(0.7))
            .tone(ProgressTone::Danger)
            .label("Stopped")
            .build(look),
        ProgressBar::new(Some(0.3)).small(true).label("Small").build(look),
        ProgressBar::new(None).label("Waiting for the server").build(look),
        ProgressBar::new(Some(v))
            .segments(40)
            .label("Coverage, in segments")
            .build(look),
        ProgressBar::new(Some(0.6))
            .segments(10)
            .small(true)
            .tone(ProgressTone::Success)
            .label("Steps done")
            .build(look),
    ];
    lab_stack(bars.map(El::self_stretch)).max_w(420.0).self_stretch()
}
