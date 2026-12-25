//! Chip's page: plain at every size, filter toggles with counts, picked with icons, and removable tags
//! (`web/src/components/chip/Chip.lab.tsx`).

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Chip, ChipSize, icons};

use super::{lab_row, lab_stack};
use crate::Lab;

const KINDS: [(&str, u32); 3] = [("Documents", 128), ("Images", 12), ("Videos", 3)];

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let d = &s.display;
    let filters = KINDS.map(|(name, count)| {
        Chip::new(name)
            .key(format!("c{c}-chip-{name}"))
            .count(count)
            .selected(d.filters.iter().any(|f| f == name))
            .on_press(move |s: &mut Lab| {
                let f = &mut s.display.filters;
                match f.iter().position(|x| x == name) {
                    Some(i) => {
                        f.remove(i);
                    }
                    None => f.push(name.into()),
                }
            })
            .build(look)
    });
    let mut picked = vec![
        Chip::new("Favorites").selected(true).icon(&icons::HEART).build(look),
        Chip::new("Models").icon(&icons::CUBE).count(64).build(look),
    ];
    if d.detail {
        picked.push(
            Chip::new("detail")
                .key(format!("c{c}-chip-detail"))
                .size(ChipSize::Sm)
                .on_remove("Remove detail", |s: &mut Lab| s.display.detail = false)
                .build(look),
        );
    }
    picked.push(
        Chip::new("Large, beside fields")
            .size(ChipSize::Lg)
            .selected(true)
            .icon(&icons::EYE_OFF)
            .build(look),
    );
    let tags = d.tags.iter().map(|tag| {
        let t = tag.clone();
        Chip::new(tag.clone())
            .key(format!("c{c}-tag-{tag}"))
            .on_remove(format!("Remove {tag}"), move |s: &mut Lab| {
                s.display.tags.retain(|x| *x != t)
            })
            .build(look)
    });
    lab_stack([
        lab_row([
            Chip::new("small").size(ChipSize::Sm).build(look),
            Chip::new("medium").build(look),
            Chip::new("large").size(ChipSize::Lg).icon(&icons::INFO).build(look),
        ]),
        lab_row(filters),
        lab_row(picked),
        lab_row(tags),
    ])
}
