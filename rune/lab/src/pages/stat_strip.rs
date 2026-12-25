//! StatStrip's page: a strip in a panel with four numbers, then one loading; narrow the column to see it go two
//! across (`web/src/components/stat-strip/StatStrip.lab.tsx`).

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Panel, StatStrip, StatStripItem, icons};

use crate::Lab;

pub fn page(_s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let stats = vec![
        StatStripItem::new("Steps", "1,200")
            .icon(&icons::STAIRS)
            .hint("about 12 epochs"),
        StatStripItem::new("Images", "48")
            .icon(&icons::IMAGE)
            .hint("46 captioned"),
        StatStripItem::new("Model", "SDXL")
            .icon(&icons::LAYERS)
            .hint("Character"),
        StatStripItem::new("Made", "Nov 27")
            .icon(&icons::CALENDAR)
            .hint("Not started yet"),
    ];
    let loading = vec![
        StatStripItem::new("Steps", "").icon(&icons::STAIRS),
        StatStripItem::new("Images", "").icon(&icons::IMAGE),
    ];
    let strip = |name: &str, stats: Vec<StatStripItem>, on: bool| {
        Panel::new()
            .padded(false)
            .build(look, |p| {
                StatStrip::new(format!("c{c}-{name}"), stats).loading(on).build(p)
            })
            .self_stretch()
    };
    col()
        .gap(12.0)
        .items_start()
        .w_full()
        .max_w(520.0)
        .children([strip("run", stats, false), strip("loading", loading, true)])
}
