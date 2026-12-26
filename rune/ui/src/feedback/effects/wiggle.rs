//! Wiggle: the element swings like a sign on a spring, its near side a touch bigger and its shadow sliding the other
//! way, while one glint crosses it. Smooth motion tilts less, stays flat and has a fainter glint.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (800.0, 500.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-wiggle", "wiggle.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let (width, height) = p.size;
    let long = width.max(height);
    // The most a corner travels, so a window tilts less than a button.
    let (swing, nearer, swings) = if full { (16.0, 4.0, 3.0) } else { (7.0, 0.0, 2.0) };
    let tilt = (swing / long).min(if full { 0.1 } else { 0.045 });
    let depth = (nearer / (long * 0.5)).min(0.04);
    let shadow = (height * 0.06).clamp(5.0, 14.0);
    Drawn {
        spec: spec(),
        room: [tilt * long + nearer + 1.6 * shadow + 4.0; 4],
        tint: ink(look.root(), "--iro-accent"),
        own: vec![tilt, depth, swings, shadow],
    }
}
