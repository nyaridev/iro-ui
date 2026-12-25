//! ImageStrip's page (`web/src/components/image-strip/ImageStrip.lab.tsx`): thirty tiles from the sample pictures with
//! the fourth picked, and a short one of four smaller tiles. The side buttons go round from the last to the first; the
//! wheel scrolls it.

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ImageStrip, ImageStripState};

use super::image::samples;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let samples = samples(look);
    let no_state = ImageStripState::default();
    let state = |n: u8| s.media.strips.get(&(c, n)).unwrap_or(&no_state);
    let tile = |at: usize| samples.get(at % samples.len()).map(|p| p.thumb.clone());
    let label = |at: usize| format!("Sample {}", at + 1);
    iro_ui::rune::col()
        .gap(12.0)
        .items_stretch()
        .w_full()
        .max_w(390.0)
        .child(
            ImageStrip::new(format!("c{c}-strip-long"), state(0), 30, s.media.strip)
                .pictures(tile)
                .tile_label(label)
                .on_pick(
                    move |s: &mut Lab| s.media.strips.entry((c, 0)).or_default(),
                    |s: &mut Lab, i| s.media.strip = i,
                )
                .build(look),
        )
        .child(
            ImageStrip::new(format!("c{c}-strip-short"), state(1), 4, s.media.looped)
                .tile(44.0, 56.0)
                .pictures(tile)
                .tile_label(label)
                .on_pick(
                    move |s: &mut Lab| s.media.strips.entry((c, 1)).or_default(),
                    |s: &mut Lab, i| s.media.looped = i,
                )
                .build(look),
        )
}
