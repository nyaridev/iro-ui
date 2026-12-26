//! Shred: a copy of the element runs out of its bottom edge in strips, which drop and fade.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1150.0, 820.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-shred", "edge.wgsl", "shred.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let small = p.size.0.min(p.size.1);
    let hangs = (small * 0.13).clamp(13.0, 40.0) * if full { 1.0 } else { 0.65 };
    Drawn {
        spec: spec(),
        // They fall three quarters of their length further.
        room: [4.0, 4.0, 4.0, hangs * 1.75 + 2.0],
        tint: ink(look.root(), "--iro-danger"),
        own: vec![(small * 0.035).clamp(5.0, 11.0), hangs],
    }
}
