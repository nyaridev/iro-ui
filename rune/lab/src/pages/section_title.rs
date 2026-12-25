//! SectionTitle's page: plain, with an icon, and with actions
//! (`web/src/components/section-title/SectionTitle.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Button, SectionTitle, Size, Variant, icons};

use super::lab_stack;

pub fn page(look: &Look) -> El {
    lab_stack([
        SectionTitle::new("Recent").build(look),
        SectionTitle::new("File details").icon(&icons::INFO).build(look),
        SectionTitle::new("History")
            .actions([Button::new("Clear").size(Size::Sm).variant(Variant::Ghost)])
            .build(look),
    ])
    .items_stretch()
    .max_w(360.0)
}
