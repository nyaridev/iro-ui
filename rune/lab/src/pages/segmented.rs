//! Segmented's page: text, small with icons, icon only, full width, and a disabled option
//! (`web/src/components/segmented/Segmented.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{Segmented, SegmentedOption, SegmentedSize, icons};

use super::lab_stack;
use crate::Lab;

static VIEWS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("grid", "Grid"),
        SegmentedOption::new("list", "List"),
        SegmentedOption::new("compact", "Compact list"),
    ]
});
static TOOLS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("brush", "Brush").icon(&icons::CHECK),
        SegmentedOption::new("eraser", "Eraser").icon(&icons::INFO),
    ]
});
static LAYOUTS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::icon_only("rows", &icons::ROWS, "Rows"),
        SegmentedOption::icon_only("grid", &icons::GRID, "Grid"),
        SegmentedOption::icon_only("single", &icons::EXPAND, "Single"),
    ]
});
static CAPTIONS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("tags", "Short tags"),
        SegmentedOption::new("sentences", "Full sentences"),
    ]
});
static VIEWS_FULL: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("grid", "Grid"),
        SegmentedOption::new("list", "List"),
        SegmentedOption::new("compact", "Compact").disabled(true),
    ]
});

pub fn page(s: &Lab, c: usize, look: &Look) -> El {
    let key = |name: &str| format!("c{c}-{name}");
    lab_stack([
        Segmented::new(key("view"), &VIEWS, &s.view)
            .label("View")
            .on_pick(|s: &mut Lab, v: &str| s.view = v.into())
            .build(look),
        Segmented::new(key("tool"), &TOOLS, &s.tool)
            .label("Tool")
            .size(SegmentedSize::Sm)
            .on_pick(|s: &mut Lab, v: &str| s.tool = v.into())
            .build(look),
        Segmented::new(key("layout"), &LAYOUTS, &s.layout)
            .label("Layout")
            .size(SegmentedSize::Sm)
            .on_pick(|s: &mut Lab, v: &str| s.layout = v.into())
            .build(look),
        col().w(288.0).child(
            Segmented::new(key("captions"), &CAPTIONS, &s.captions)
                .label("Captioner")
                .full(true)
                .size(SegmentedSize::Sm)
                .on_pick(|s: &mut Lab, v: &str| s.captions = v.into())
                .build(look),
        ),
        col().max_w(420.0).child(
            Segmented::new(key("view-full"), &VIEWS_FULL, &s.view)
                .label("View, full width")
                .full(true)
                .on_pick(|s: &mut Lab, v: &str| s.view = v.into())
                .build(look),
        ),
    ])
}
