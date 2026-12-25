//! ImageCarousel's page (`web/src/components/image-carousel/ImageCarousel.lab.tsx`): the four sample pictures (the
//! second a video, the third NSFW), and an empty one with placeholder art. Point at the stage for its buttons; the
//! arrow keys step while it's focused.

use iro_ui::rune::El;
use iro_ui::style::Look;
use iro_ui::{ImageCarousel, ImageCarouselImage, ImageCarouselState, PlaceholderArt};

use super::image::samples;
use super::lab_row;
use crate::Lab;

pub fn page(s: &Lab, c: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let images: Vec<ImageCarouselImage> = samples(look)
        .into_iter()
        .map(|p| ImageCarouselImage {
            thumb: p.thumb,
            full: p.full,
            nsfw: p.nsfw,
            video: p.video,
        })
        .collect();
    let none = ImageCarouselState::default();
    lab_row([
        ImageCarousel::new(
            format!("c{c}-carousel"),
            s.media.carousels.get(&c).unwrap_or(&none),
            &images,
        )
        .label("Sample images")
        .state(move |s: &mut Lab| s.media.carousels.entry(c).or_default())
        .build(look)
        .w_full()
        .max_w(224.0),
        ImageCarousel::new(format!("c{c}-carousel-empty"), &none, &[])
            .label("No images")
            .empty(|c| PlaceholderArt::new("carousel-empty").build(c).w_full().h_full())
            .build(look)
            .w(112.0),
    ])
    .items_start()
}
