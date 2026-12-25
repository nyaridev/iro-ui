//! Sparkline's page: rising, falling in the danger color, and with an area, each under the number it explains
//! (`web/src/components/sparkline/Sparkline.lab.tsx`).

use iro_ui::Sparkline;
use iro_ui::paint;
use iro_ui::rune::{El, col, text};
use iro_ui::style::Look;

use super::{hint, lab_row};
use crate::Lab;

/// A tile: what it counts, the number, and its trend under it.
fn tile(look: &Look, label: &str, value: &str, line: Sparkline) -> El {
    let mut strong = paint::font(look.root());
    strong.weight = 700.0;
    col().gap(4.0).w(180.0).items_stretch().children([
        hint(look, label),
        text(value.to_string())
            .font(strong)
            .color(paint::ink(look.root(), "color")),
        line.build(look),
    ])
}

pub fn page(_s: &Lab, _column: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    lab_row([
        tile(
            look,
            "Active users",
            "2,481",
            Sparkline::new(
                "Active users, last 14 days",
                [
                    1810., 1900., 1870., 2010., 2100., 2050., 2190., 2240., 2210., 2330., 2300., 2390., 2420., 2481.,
                ],
            ),
        ),
        tile(
            look,
            "Error rate",
            "0.8%",
            Sparkline::new(
                "Error rate, last 14 days",
                [2.1, 1.9, 2.4, 1.7, 1.5, 1.6, 1.3, 1.2, 1.4, 1.1, 0.9, 1., 0.9, 0.8],
            )
            .color("var(--iro-danger)")
            .format(|v| format!("{v}%")),
        ),
        tile(
            look,
            "Storage",
            "36 GB",
            Sparkline::new(
                "Storage, last 14 days",
                [22., 23., 23., 25., 26., 26., 28., 29., 30., 31., 33., 34., 35., 36.],
            )
            .area(true),
        ),
    ])
}
