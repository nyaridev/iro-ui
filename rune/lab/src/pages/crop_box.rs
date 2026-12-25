//! CropBox's page: the sample with a crop box, free or square, against a smallest width and height (red under them),
//! and the read-only look a saved crop has (`web/src/components/crop-box/CropBox.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::{El, col, row};
use iro_ui::style::Look;
use iro_ui::{CropBox, MinCrop, NumberField, Segmented, SegmentedOption, SegmentedSize, Size};

use super::editing::{SAMPLE_SIZE, sample};
use super::lab_row;
use crate::Lab;

static SHAPES: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("free", "Free"),
        SegmentedOption::new("square", "1:1"),
    ]
});

/// The Lab's well: the sunken color, rounded.
fn well(b: CropBox<'_>) -> CropBox<'_> {
    b.css("background-color", "var(--iro-sunken)")
        .css("border-top-left-radius", "var(--iro-radius-md)")
        .css("border-top-right-radius", "var(--iro-radius-md)")
        .css("border-bottom-right-radius", "var(--iro-radius-md)")
        .css("border-bottom-left-radius", "var(--iro-radius-md)")
}

/// The smallest width (`i` 0) or height (1), 16 when emptied.
fn smallest(s: &Lab, c: usize, look: &Look, i: usize, label: &str, max: f64) -> El {
    let t = c * 2 + i;
    let field = NumberField::new(format!("c{c}-crop-min{i}"), &s.editing.typing[t])
        .value(s.editing.min[i])
        .range(16.0, max)
        .size(Size::Sm)
        .label(label)
        .on_change(
            move |s: &mut Lab| &mut s.editing.typing[t],
            move |s: &mut Lab, v| s.editing.min[i] = Some(v.unwrap_or(16.0)),
        );
    col().w(112.0).child(field.build(look))
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let e = &s.editing;
    let min = MinCrop::Size(e.min[0].unwrap_or(16.0) as f32, e.min[1].unwrap_or(16.0) as f32);
    let edit = well(
        CropBox::new(format!("c{c}-crop"), sample(), SAMPLE_SIZE, e.rect, &e.crops[c * 2])
            .ratio((e.shape == "square").then_some(1.0))
            .min(min)
            .css("padding-top", "8px")
            .css("padding-right", "8px")
            .css("padding-bottom", "8px")
            .css("padding-left", "8px")
            .on_change(
                move |s: &mut Lab| &mut s.editing.crops[c * 2],
                |s: &mut Lab, r| s.editing.rect = r,
            ),
    );
    let saved = well(
        CropBox::new(
            format!("c{c}-crop-saved"),
            sample(),
            SAMPLE_SIZE,
            e.rect,
            &e.crops[c * 2 + 1],
        )
        .read_only(true),
    );
    // `grid-template-columns: 2fr 1fr`, 288 tall: cells from nothing, so the padding is inside the share.
    let cell = |b: El, share: f32| col().w(0.0).grow(share).child(b.w_full().h_full());
    let boxes = row()
        .h(288.0)
        .gap(12.0)
        .child(cell(edit.build(look), 2.0))
        .child(cell(saved.build(look), 1.0));
    let controls = lab_row([
        Segmented::new(format!("c{c}-crop-shape"), &SHAPES, &e.shape)
            .size(SegmentedSize::Sm)
            .label("Shape")
            .on_pick(|s: &mut Lab, v: &str| s.editing.shape = v.into())
            .build(look),
        smallest(s, c, look, 0, "Smallest width", 512.0),
        smallest(s, c, look, 1, "Smallest height", 640.0),
    ])
    .items_end();
    col().gap(12.0).w_full().max_w(576.0).child(boxes).child(controls)
}
