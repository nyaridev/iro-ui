//! Echo: copies of the element fan out from behind it, up and to the right, and slide home again.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (900.0, 640.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-echo", "edge.wgsl", "echo.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let sheets = if full { 3.0 } else { 2.0 };
    let step = (p.size.0.min(p.size.1) * 0.04).clamp(3.5, 12.0) * if full { 1.0 } else { 0.7 };
    // The spring takes the furthest sheet a sixth past its place, and its shadow is soft around it.
    let far = sheets * step * 1.2 + 6.0;
    Drawn {
        spec: spec(),
        room: [24.0, far + 20.0, far + 18.0, 32.0],
        tint: ink(look.root(), "--iro-blue"),
        // More up than across: an element often has less room beside it than above it.
        own: vec![sheets, 0.42 * step, -step],
    }
}
