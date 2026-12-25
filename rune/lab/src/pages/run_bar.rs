//! RunBar's page: a run starting, part way with its time left, split into a run's stages, and a stage's own bar under
//! it (`web/src/components/run-bar/RunBar.lab.tsx`).

use iro_ui::RunBar;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;

use crate::Lab;

pub fn page(_s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let bar = |name: &str, value: f32, label: &str| RunBar::new(format!("c{c}-{name}"), value, label);
    col().gap(12.0).items_stretch().w_full().max_w(420.0).children([
        bar("starting", 0.0, "Starting…").build(look),
        bar("eta", 0.45, "45% · ETA 12s").build(look),
        col()
            .items_stretch()
            .child(
                bar("run", 0.62, "62% · ETA 9s")
                    .parts(["Sampling", "Hires fix", "Face fix"])
                    .build(look),
            )
            .child(bar("stage", 0.4, "Hires fix · 6 / 15").under(true).build(look)),
    ])
}
