//! Freeze: frost ferns grow in from the element's edges, hold, glinting, and thaw.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1500.0, 1000.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-freeze", "edge.wgsl", "freeze.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    // It stays near the edge, so what the element says can still be read.
    let reach = (p.size.0.min(p.size.1) * 0.16).clamp(7.0, 56.0) * if full { 1.0 } else { 0.7 };
    // Ice is between the look's blue and its cyan.
    let own = |name| p.color.unwrap_or_else(|| ink(look.root(), name));
    let (blue, cyan) = (own("--iro-blue"), own("--iro-cyan"));
    let half = |a: f32, b: f32| (a + b) / 2.0;
    Drawn {
        spec: spec(),
        room: [12.0; 4],
        tint: blue,
        own: vec![
            reach,
            3.0,
            half(blue.r, cyan.r),
            half(blue.g, cyan.g),
            half(blue.b, cyan.b),
        ],
    }
}
