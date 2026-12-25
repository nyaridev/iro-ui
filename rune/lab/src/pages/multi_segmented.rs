//! MultiSegmented's page: with an "Any" segment, small, and disabled
//! (`web/src/components/multi-segmented/MultiSegmented.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{MultiSegmented, SegmentedOption, SegmentedSize};

use super::{hint, lab_stack};
use crate::Lab;

static KINDS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    [
        ("documents", "Documents"),
        ("images", "Images"),
        ("videos", "Videos"),
        ("audio", "Audio"),
    ]
    .map(|(v, l)| SegmentedOption::new(v, l))
    .to_vec()
});

static AUDIO: LazyLock<Vec<String>> = LazyLock::new(|| vec!["audio".to_string()]);

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let kinds = &s.inputs.kinds;
    lab_stack([
        MultiSegmented::new(format!("c{c}-kinds"), &KINDS, kinds)
            .label("Kinds")
            .all_label("Any")
            .on_change(|s: &mut Lab, v| s.inputs.kinds = v)
            .build(look),
        MultiSegmented::new(format!("c{c}-kinds-sm"), &KINDS, kinds)
            .label("Kinds (small)")
            .size(SegmentedSize::Sm)
            .on_change(|s: &mut Lab, v| s.inputs.kinds = v)
            .build(look),
        MultiSegmented::new(format!("c{c}-kinds-off"), &KINDS, &AUDIO)
            .label("Disabled")
            .disabled(true)
            .build(look),
        hint(
            look,
            &format!(
                "Picked: {}",
                if kinds.is_empty() {
                    "any".into()
                } else {
                    kinds.join(", ")
                }
            ),
        ),
    ])
}
