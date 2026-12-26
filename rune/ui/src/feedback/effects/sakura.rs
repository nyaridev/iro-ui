//! Sakura: a breath of wind lifts cherry petals off the element's top edge and carries them away to the right, while
//! its rim blushes pink.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1300.0, 800.0);

/// A petal and its turns around its way, past where the wind takes it.
const PAST: f32 = 44.0;

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-sakura", "sakura.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    // A little farther and larger off a window than off a button.
    let big = (0.9 + p.size.1 / 360.0).clamp(1.0, 1.5);
    let (count, drift, rise) = if full { (11.0, 150.0, 104.0) } else { (5.0, 62.0, 52.0) };
    let (drift, rise, past) = (drift * big, rise * big, PAST * big);
    Drawn {
        spec: spec(),
        room: [past, rise + past, drift + past, past],
        tint: ink(look.root(), "--iro-pink"),
        own: vec![count, drift, rise, big],
    }
}
