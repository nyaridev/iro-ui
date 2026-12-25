//! Meter's page: calm, warning and full, and one with its tone off (`web/src/components/meter/Meter.lab.tsx`).

use iro_ui::Meter;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    let vram = |v: f32, t: &str| Meter::new("VRAM", v).range(0.0, 24.0).text(t).width(80.0).build(look);
    lab_stack([
        lab_row([vram(9.4, "9.4/24G"), vram(19.6, "19.6/24G"), vram(23.2, "23.2/24G")]),
        Meter::new("Memory", 3.2).range(0.0, 8.0).text("3.2 / 8 GB").build(look),
        Meter::new("Disk", 81.0).text("81%").build(look),
        Meter::new("Queue", 19.0).range(0.0, 20.0).text("19 / 20").build(look),
        Meter::new("Upload", 95.0).tone(false).build(look),
    ])
}
