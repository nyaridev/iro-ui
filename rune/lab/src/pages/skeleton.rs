//! Skeleton's page: standing in for a card, an avatar circle, a title line and two text lines
//! (`web/src/components/skeleton/Skeleton.lab.tsx`).

use iro_ui::Skeleton;
use iro_ui::rune::{El, col};
use iro_ui::style::Look;

use super::{lab_row, lab_stack};

pub fn page(look: &Look) -> El {
    lab_stack([
        lab_row([
            Skeleton::new().width(160.0).height(32.0).build(look),
            Skeleton::new().circle(true).width(32.0).height(32.0).build(look),
        ]),
        lab_row([
            Skeleton::new().circle(true).width(40.0).height(40.0).build(look),
            col()
                .grow(1.0)
                .gap(8.0)
                .child(Skeleton::new().width_share(0.6).height(16.0).build(look))
                .child(Skeleton::new().build(look))
                .child(Skeleton::new().width_share(0.8).build(look)),
        ])
        .items_start()
        .w_full()
        .max_w(360.0),
    ])
    .self_stretch()
}
