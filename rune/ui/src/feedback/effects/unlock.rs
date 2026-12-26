//! Unlock: a shackle rises out of the element's top edge, as if it were a padlock, and pops open.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1200.0, 860.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-unlock", "edge.wgsl", "unlock.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let radius = (p.size.0.min(p.size.1) * 0.055).clamp(7.0, 18.0) * if full { 1.0 } else { 0.85 };
    let thick = radius * 0.46;
    Drawn {
        spec: spec(),
        // Popped and swung open it stands three radii tall; its strokes fly a little further.
        room: [22.0, radius * 3.6 + thick, 22.0, 26.0],
        tint: ink(look.root(), "--iro-yellow"),
        own: vec![radius, thick],
    }
}
