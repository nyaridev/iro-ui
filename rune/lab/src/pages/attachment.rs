//! Attachment's page: a file, an image, uploading, failed, removable, and with a long name
//! (`web/src/components/attachment/Attachment.lab.tsx`).

use iro_ui::rune::{Color, El, Shape, canvas_with};
use iro_ui::style::Look;
use iro_ui::{Attachment, AttachmentStatus};

use super::lab_row;
use crate::Lab;

/// The web Lab's small inline picture: a blue sky, a sun and green hills.
pub fn picture() -> El {
    canvas_with(|_, _| {
        Shape::new()
            .view_box(40.0, 40.0)
            .rect([0.0, 0.0, 40.0, 40.0], Color::srgb(0x2a78d6))
            .fill_svg("M23 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z", Color::srgb(0xeda100))
            .fill_svg("M0 40 L14 20 L26 32 L32 26 L40 34 V40Z", Color::srgb(0x1baf7a))
    })
}

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let removable = [
        Attachment::new("cover.png")
            .kind("PNG")
            .size(812_000)
            .preview(picture()),
        Attachment::new("dataset.csv")
            .kind("CSV")
            .status(AttachmentStatus::Uploading(0.45)),
        Attachment::new("video.mov").status(AttachmentStatus::Error),
    ];
    let files = removable
        .into_iter()
        .enumerate()
        .filter(|(i, _)| s.chat.files[*i])
        .map(|(i, file)| {
            file.key(format!("c{c}-file-{i}"))
                .on_remove(move |s: &mut Lab| s.chat.files[i] = false)
                .build(look)
        });
    lab_row(
        std::iter::once(Attachment::new("q3-report.pdf").kind("PDF").size(2_400_000).build(look))
            .chain(files)
            .chain([Attachment::new("a-very-long-file-name-that-does-not-fit.txt")
                .kind("TXT")
                .size(920)
                .build(look)]),
    )
    .items_start()
}
