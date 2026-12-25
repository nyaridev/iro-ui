//! Shimmer's page: on a status line, at two sizes (`web/src/components/shimmer/Shimmer.lab.tsx`).

use iro_ui::Shimmer;
use iro_ui::rune::El;
use iro_ui::style::Look;

use super::lab_stack;
use crate::Lab;

pub fn page(_s: &Lab, _c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    lab_stack([
        Shimmer::new("Thinking…").build(look),
        Shimmer::new("Searching 24 files")
            .css("font-size", "var(--iro-text-xl)")
            .css("font-weight", "600")
            .build(look),
    ])
}
