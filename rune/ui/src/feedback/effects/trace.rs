//! Trace: a comet of light runs one lap of the edge, its tail catches up, and the whole edge lights softly once.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1150.0, 850.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-trace", "edge.wgsl", "shine.wgsl", "trace.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    Drawn {
        spec: spec(),
        room: [32.0; 4],
        tint: ink(look.root(), "--iro-cyan"),
        own: Vec::new(),
    }
}
