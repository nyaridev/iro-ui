//! Shake: the element is knocked from side to side, and the side that hits gives a hair and flares, each hit weaker than
//! the last. Smooth motion makes shorter swings and one soft flare on each side.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (560.0, 400.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-shake", "shake.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let (width, height) = p.size;
    let whole = (width * 0.05).clamp(5.0, 11.0);
    // A swing hits twice, once on each side.
    let (reach, lean, swings, flares) = if full {
        (whole, 2.5, 4.0, 7.0)
    } else {
        (whole * 0.45, 0.0, 3.0, 2.0)
    };
    let around = lean + 14.0;
    Drawn {
        spec: spec(),
        room: [reach + 16.0, around, reach + 16.0, around],
        tint: ink(look.root(), "--iro-danger"),
        own: vec![
            reach,
            // It leans as far as moves its ends by `lean` points, and a small one no more than a degree.
            (2.0 * lean / width.max(height)).min(0.018),
            swings,
            flares,
        ],
    }
}
