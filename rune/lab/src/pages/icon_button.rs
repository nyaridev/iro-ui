//! IconButton's page: every variant at every size, a toolbar (on, loading, the smallest), and disabled
//! (`web/src/components/icon-button/IconButton.lab.tsx`; its badge and picture examples come with CountBubble).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{IconButton, IconSize, IconVariant, icons};

use super::{hint, lab_row, lab_stack};
use crate::Lab;

const VARIANTS: [(IconVariant, &str); 4] = [
    (IconVariant::Ghost, "ghost"),
    (IconVariant::Secondary, "secondary"),
    (IconVariant::Primary, "primary"),
    (IconVariant::Danger, "danger"),
];

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let mut parts: Vec<El> = [IconSize::Xs, IconSize::Sm, IconSize::Md, IconSize::Lg]
        .map(|size| {
            lab_row(VARIANTS.map(|(v, name)| {
                IconButton::new(&icons::PLUS, format!("Add ({name})"))
                    .variant(v)
                    .size(size)
                    .build(look)
            }))
        })
        .into();
    parts.push(hint(look, "A toolbar: on (active), loading"));
    parts.push(lab_row([
        IconButton::new(&icons::CHIP_DOWN, "Unload models").build(look),
        IconButton::new(&icons::BROOM, "Free cache").build(look),
        IconButton::new(&icons::REFRESH, "Rescan models").build(look),
        IconButton::new(&icons::COMPARE, "Compare")
            .key(format!("c{c}-compare"))
            .active(s.compare)
            .on_press(|s: &mut Lab| s.compare = !s.compare)
            .build(look),
        IconButton::new(&icons::SETTINGS, "Settings")
            .variant(IconVariant::Secondary)
            .build(look),
        IconButton::new(&icons::PLUS, "Add")
            .variant(IconVariant::Primary)
            .build(look),
        IconButton::new(&icons::TRASH, "Delete")
            .variant(IconVariant::Danger)
            .build(look),
        IconButton::new(&icons::DOWNLOAD, "Adding")
            .variant(IconVariant::Secondary)
            .loading(true)
            .build(look),
        IconButton::new(&icons::CLOSE, "Close").size(IconSize::Xs).build(look),
    ]));
    parts.push(hint(look, "Disabled"));
    parts.push(lab_row(VARIANTS.map(|(v, _)| {
        IconButton::new(&icons::DICE, "Random seed")
            .variant(v)
            .disabled(true)
            .build(look)
    })));
    lab_stack(parts)
}
