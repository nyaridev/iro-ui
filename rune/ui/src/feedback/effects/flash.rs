//! Flash: a stroke of highlighter crosses the element's surface, rests and dries away.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1200.0, 950.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-flash", "flash.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    Drawn {
        spec: spec(),
        // It draws nothing past the element: this only keeps the element's own shadow whole.
        room: [40.0; 4],
        tint: ink(look.root(), "--iro-yellow"),
        own: Vec::new(),
    }
}
