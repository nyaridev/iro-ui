//! Success: two points of light race down either side, meet at the bottom, and the rim closes behind the wave they send
//! up through the element.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1000.0, 760.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-success", "success.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    Drawn {
        spec: spec(),
        // As far as the glint's glow reaches on a window.
        room: [40.0; 4],
        tint: ink(look.root(), "--iro-success"),
        own: Vec::new(),
    }
}
