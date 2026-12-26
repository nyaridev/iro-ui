//! Pulse: a beacon. The edge wakes with light from above and sends two waves out over the page around the element.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1100.0, 800.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-pulse", "pulse.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    Drawn {
        spec: spec(),
        // The farthest a wave gets, and the light just ahead of it.
        room: [48.0; 4],
        tint: ink(look.root(), "--iro-spark"),
        own: Vec::new(),
    }
}
