//! ImageFramer's page: the crop box's sample on a wide or tall canvas, cropped to fill, fitted (the rest gray) or
//! stretched, with a zoom. Drag it or use the arrow keys, + and −, and 0
//! (`web/src/components/image-framer/ImageFramer.lab.tsx`).

use std::sync::LazyLock;

use iro_ui::rune::{El, col};
use iro_ui::style::Look;
use iro_ui::{FrameResize, ImageFramer, Segmented, SegmentedOption, SegmentedSize, Slider};

use super::editing::{SAMPLE_SIZE, sample};
use super::lab_row;
use crate::Lab;

/// The canvas color a workflow fills with (data, not UI color).
const CANVAS_FILL: &str = "#808080";

static CANVASES: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("wide", "Wide"),
        SegmentedOption::new("tall", "Tall"),
    ]
});
static FITS: LazyLock<Vec<SegmentedOption>> = LazyLock::new(|| {
    vec![
        SegmentedOption::new("crop", "Crop"),
        SegmentedOption::new("fit", "Fit"),
        SegmentedOption::new("stretch", "Stretch"),
    ]
});

fn fit_name(r: FrameResize) -> &'static str {
    match r {
        FrameResize::Crop => "crop",
        FrameResize::Fit => "fit",
        FrameResize::Stretch => "stretch",
    }
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let e = &s.editing;
    let canvas = if e.canvas == "tall" {
        [832.0, 1216.0]
    } else {
        [1216.0, 832.0]
    };
    let framer = ImageFramer::new(
        format!("c{c}-framer"),
        sample(),
        SAMPLE_SIZE,
        canvas,
        e.frame,
        &e.framers[c],
    )
    .alt("Sample")
    .fill(CANVAS_FILL)
    .max_height(260.0)
    .on_change(
        move |s: &mut Lab| &mut s.editing.framers[c],
        |s: &mut Lab, f| s.editing.frame = f,
    )
    .build(look);
    let zoom = Slider::new(format!("c{c}-framer-zoom"), e.frame.zoom)
        .range(1.0, 4.0)
        .step(0.05)
        .label("Zoom")
        .unit("×")
        .format(|z| format!("{z:.2}"))
        .on_change(|s: &mut Lab, z| s.editing.frame.zoom = z)
        .build(look);
    let controls = lab_row([
        Segmented::new(format!("c{c}-framer-canvas"), &CANVASES, &e.canvas)
            .size(SegmentedSize::Sm)
            .label("Canvas")
            .on_pick(|s: &mut Lab, v: &str| s.editing.canvas = v.into())
            .build(look),
        Segmented::new(format!("c{c}-framer-fit"), &FITS, fit_name(e.frame.resize))
            .size(SegmentedSize::Sm)
            .label("Fit")
            .on_pick(|s: &mut Lab, v: &str| {
                s.editing.frame.resize = match v {
                    "fit" => FrameResize::Fit,
                    "stretch" => FrameResize::Stretch,
                    _ => FrameResize::Crop,
                }
            })
            .build(look),
        // `flex: 1 1 10rem; min-width: 0`.
        col().w(160.0).min_w(0.0).grow(1.0).child(zoom),
    ])
    .items_end()
    .w_full();
    col().gap(12.0).w_full().max_w(576.0).child(framer).child(controls)
}
