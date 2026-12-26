//! Zap: lightning jumps around the element's edge, one jagged bolt after another, forking outward.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (820.0, 560.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-zap", "edge.wgsl", "shine.wgsl", "zap.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let small = p.size.0.min(p.size.1);
    let (bolts, stray, forks) = if full {
        (4.0, (small * 0.055).clamp(4.0, 12.0), 8.0)
    } else {
        (1.0, (small * 0.02).clamp(2.0, 4.0), 0.0)
    };
    Drawn {
        spec: spec(),
        room: [34.0; 4],
        tint: ink(look.root(), "--iro-purple"),
        own: vec![bolts, stray, forks, (small * 0.13).clamp(11.0, 28.0), 2.0],
    }
}
