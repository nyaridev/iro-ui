//! Level up: an arrowhead of light climbs the element and lifts it, and chevrons pop out over its top edge.

use rune::{Color, ShaderSpec};

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1250.0, 880.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-level-up", "edge.wgsl", "shine.wgsl", "level_up.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let small = p.size.0.min(p.size.1);
    let half = (small * 0.036).clamp(6.0, 13.0);
    let (count, lift) = if full {
        (3.0, (small * 0.022).clamp(2.0, 7.0))
    } else {
        (1.0, 1.5)
    };
    // Amber, halfway between the look's yellow and its orange: orange alone is brown on a light look.
    let (yellow, orange) = (ink(look.root(), "--iro-yellow"), ink(look.root(), "--iro-orange"));
    let amber = Color {
        r: (yellow.r + orange.r) / 2.0,
        g: (yellow.g + orange.g) / 2.0,
        b: (yellow.b + orange.b) / 2.0,
        ..yellow
    };
    Drawn {
        spec: spec(),
        // The highest chevron springs a sixth past its place, then rises as it goes.
        room: [24.0, half * (2.6 + 1.1 * (count - 1.0)) + lift + 10.0, 24.0, 26.0],
        tint: amber,
        own: vec![count, half, lift],
    }
}
