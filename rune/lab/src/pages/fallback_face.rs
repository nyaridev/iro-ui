//! FallbackFace's page (`web/src/components/fallback-face/FallbackFace.lab.tsx`): every palette color, at a card's
//! ratio.

use iro_ui::rune::{El, Icon, el};
use iro_ui::style::Look;
use iro_ui::{AvatarColor, FallbackFace, icons};

use super::lab_row;
use crate::Lab;

const FACES: [(AvatarColor, &Icon); 8] = [
    (AvatarColor::Red, &icons::FACE_SCAN),
    (AvatarColor::Orange, &icons::SCALE_UP),
    (AvatarColor::Yellow, &icons::HASH),
    (AvatarColor::Green, &icons::WAVE),
    (AvatarColor::Cyan, &icons::CUBE),
    (AvatarColor::Blue, &icons::CUBE),
    (AvatarColor::Purple, &icons::LAYERS),
    (AvatarColor::Pink, &icons::FIGURE),
];

pub fn page(_s: &Lab, _column: usize, look: &Look, _layer: &mut Vec<El>) -> El {
    let round = look.root().length("--iro-radius-lg", 0.0).unwrap_or(10.0);
    lab_row(FACES.into_iter().map(|(color, icon)| {
        el().w(96.0)
            .aspect_ratio(3.0 / 4.0)
            .radius(round)
            .clip_rounded(round)
            .child(FallbackFace::new(icon).color(color).build(look))
    }))
}
