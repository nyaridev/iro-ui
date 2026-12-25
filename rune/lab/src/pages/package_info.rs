//! PackageInfo's page: with every part, and with only a name, version and description
//! (`web/src/components/package-info/PackageInfo.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{PackageInfo, Property};

use super::{lab_stack, section};
use crate::Lab;

static DETAILS: LazyLock<Vec<Property>> = LazyLock::new(|| {
    vec![
        Property::new("License", "MIT"),
        Property::new("Size", "6.4 KB gzipped").mono(),
        Property::new("Published", "3 days ago"),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    lab_stack([
        section(look, "Full"),
        PackageInfo::new(format!("c{c}-package"), "date-kit", "3.2.1")
            .description("Small, tree-shakable helpers for parsing and formatting dates.")
            .install("pnpm add date-kit", &s.agent.package)
            .on_copy(|s: &mut Lab| &mut s.agent.package)
            .details(&DETAILS)
            .dependencies([("tz-data", "^2.0.0"), ("locale-core", "~1.4.2")])
            .link("Homepage", "https://example.com")
            .link("Repository", "https://example.com/repo")
            .build(look)
            .w_full(),
        section(look, "Minimal"),
        PackageInfo::new(format!("c{c}-package-tiny"), "tiny-queue", "0.4.0")
            .description("A first-in, first-out queue.")
            .build(look)
            .w_full(),
    ])
    .w_full()
    .max_w(480.0)
}
