//! ImageCompare's page (`web/src/components/image-compare/ImageCompare.lab.tsx`): two drawn scenes that differ in
//! color and in one detail (a second moon), the three ways to look at them, and the dialog picked pictures open in.

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{
    Button, ImageCompare, ImageCompareDialog, ImageCompareMode, ImageCompareSide, Segmented, SegmentedOption,
    SegmentedSize, Size, icons,
};

use super::image::svg;
use super::lab_stack;
use crate::Lab;

/// A small scene (data, not UI color): sky, a moon (or two) and a hill.
fn scene(sky: &str, ground: &str, moons: usize) -> iro_ui::rune::Pixels {
    let second = if moons > 1 {
        r##"<circle cx="90" cy="80" r="18" fill="#fde7a8"/>"##
    } else {
        ""
    };
    svg(
        &format!(
            r##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 400"><rect width="320" height="400" fill="{sky}"/><circle cx="210" cy="120" r="44" fill="#fde7a8"/>{second}<path d="M0 300 Q160 220 320 300 V400 H0Z" fill="{ground}"/></svg>"##
        ),
        800,
    )
}

pub fn page(s: &Lab, c: usize, look: &Look, layer: &mut Vec<El>) -> El {
    let a = ImageCompareSide {
        picture: scene("#28324f", "#141a2c", 1),
        label: "A · euler".into(),
    };
    let b = ImageCompareSide {
        picture: scene("#6a3d5c", "#2a1830", 2),
        label: "B · heun".into(),
    };
    let modes = [
        SegmentedOption::new("flip", "Flip"),
        SegmentedOption::new("slider", "Slider"),
        SegmentedOption::new("side", "Side by side"),
    ];
    ImageCompareDialog::new(
        format!("c{c}-compare-dialog"),
        s.overlays[c].as_deref() == Some("compare"),
        &s.media.compare_dialog,
        &a,
        &b,
    )
    .state(|s: &mut Lab| &mut s.media.compare_dialog)
    .on_close(move |s: &mut Lab| s.overlays[c] = None)
    .build(look, layer);
    let root = look.root();
    let lg = root.length("--iro-radius-lg", 0.0).unwrap_or(12.0);
    lab_stack([
        iro_ui::rune::row().child(
            Segmented::new(format!("c{c}-compare-mode"), &modes, s.media.compare_mode.name())
                .size(SegmentedSize::Sm)
                .label("How to compare")
                .on_pick(|s: &mut Lab, v: &str| {
                    if let Some(m) = ImageCompareMode::of(v) {
                        s.media.compare_mode = m;
                    }
                })
                .build(look),
        ),
        ImageCompare::new(format!("c{c}-compare"), &s.media.compare, &a, &b, s.media.compare_mode)
            .state(|s: &mut Lab| &mut s.media.compare)
            .build(look)
            .h(320.0)
            .self_stretch()
            .fill(iro_ui::paint::ink(root, "--iro-sunken"))
            .radius(lg)
            .clip_rounded(lg),
        iro_ui::rune::row().child(
            Button::new("Open in the dialog")
                .size(Size::Sm)
                .icon(&icons::COMPARE)
                .key(format!("c{c}-compare-open"))
                .on_press(move |s: &mut Lab| s.overlays[c] = Some("compare".into()))
                .build(look),
        ),
    ])
    .w_full()
    .max_w(672.0)
}
