//! Marker's page: as a day, a summary note, and a checkpoint with a Restore action
//! (`web/src/components/marker/Marker.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, Marker, Size, Variant, icons};

use super::lab_stack;
use crate::Lab;

pub fn page(_s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let restore = Button::new("Restore")
        .size(Size::Sm)
        .variant(Variant::Ghost)
        .key(format!("c{c}-restore"));
    lab_stack([
        Marker::new("Today").build(look).w_full(),
        Marker::new("Earlier messages summarized").build(look).w_full(),
        Marker::new("Checkpoint")
            .icon(&icons::FLAG)
            .action(restore)
            .build(look)
            .w_full(),
    ])
    .w_full()
    .max_w(560.0)
}
