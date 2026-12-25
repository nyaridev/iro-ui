//! PropertyList's page: mono and copyable values (the copy button shows on hover); empty rows are skipped
//! (`web/src/components/property-list/PropertyList.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{Property, PropertyList};

use super::lab_stack;

static RENDER: LazyLock<Vec<Property>> = LazyLock::new(|| {
    vec![
        Property::new("Model", "waiIllustrious_v14").copy("waiIllustrious_v14"),
        Property::new("Seed", "284119032").copy("284119032").mono(),
        Property::new("Sampler", "dpmpp_2m · karras"),
        Property::new("Empty", ""),
    ]
});

static FILE: LazyLock<Vec<Property>> = LazyLock::new(|| {
    vec![
        Property::new("Name", "annual-report.pdf"),
        Property::new("Size", "2.4 MB").mono(),
        Property::new("SHA-256", "31e35c80fc…a7b6c8")
            .mono()
            .copy("31e35c80fc4829d14f90153f4c74cd59c90b779f6afe05a74cd6ffb4ff7ea7b6c8"),
        Property::new("ID", "1234567890").mono().copy("1234567890"),
        Property::new("Notes", ""),
        Property::new("Folder", "Documents/Reports").mono(),
    ]
});

pub fn page(c: usize, look: &Look) -> El {
    lab_stack([
        PropertyList::new(format!("c{c}-render"), &RENDER).build(look),
        PropertyList::new(format!("c{c}-file"), &FILE).build(look),
    ])
    .items_stretch()
    .w_full()
    .max_w(440.0)
}
