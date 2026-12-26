//! Whoosh: the element flicks a paper plane off, which swoops over it and climbs out past its top edge.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1000.0, 760.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-whoosh", "whoosh.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let small = p.size.0.min(p.size.1);
    let long = (small * 0.07).clamp(9.0, 24.0) * if full { 1.0 } else { 0.8 };
    let over = (small * 0.13).clamp(18.0, 42.0);
    Drawn {
        spec: spec(),
        room: [12.0, over + long + 12.0, 26.0, 20.0],
        tint: ink(look.root(), "--iro-blue"),
        own: vec![long, over, 12.0],
    }
}
