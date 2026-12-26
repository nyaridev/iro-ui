//! Tap: the surface gives under a fingertip, springs back and lets a ring of bent light go.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (620.0, 440.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-tap", "tap.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    Drawn {
        spec: spec(),
        // It draws nothing past the element: this only keeps the element's own shadow whole.
        room: [40.0; 4],
        tint: ink(look.root(), "--iro-spark"),
        own: Vec::new(),
    }
}
