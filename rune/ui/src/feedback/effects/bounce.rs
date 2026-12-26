//! Bounce: the element crouches, hops and lands with its weight, over a shadow on the ground it stands on, and each
//! landing presses out a brief puff of light. Smooth motion makes one low hop, without the light.

use rune::{Color, ShaderSpec};

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1160.0, 660.0);

/// How flat the ground is seen: a point toward you is this many down the screen.
const TILT: f32 = 0.4;

/// One hop: when it leaves the ground and lands, in milliseconds, and how high it goes, of the first in full motion.
type Hop = (f32, f32, f32);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-bounce", "bounce.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let (width, height) = p.size;
    let lift = (height * 0.12).clamp(8.0, 30.0);
    let squash = (height * 0.03).clamp(2.0, 7.0);
    let depth = (height * 0.05).clamp(4.0, 11.0);
    // The shadow reaches this far over the ground when the element is highest, and the light stays within it.
    let far = 12.0 + 1.3 * lift;
    let light = (width * 0.042).clamp(9.0, 26.0);
    let ms = if full { MS.0 } else { MS.1 };
    let hops = hops(full);
    let mut own = vec![lift, squash, depth, far, TILT, hops.len() as f32, light];
    own.extend(hops.iter().flat_map(|&(from, to, high)| [from / ms, to / ms, high]));
    let accent = ink(look.root(), "--iro-accent");
    Drawn {
        spec: spec(),
        room: [far, lift + squash + 2.0, far, TILT * (depth + far)],
        // A gray accent would make a puff of smoke.
        tint: if colorful(accent) {
            accent
        } else {
            ink(look.root(), "--iro-spark")
        },
        own,
    }
}

/// The hops, each after a moment on the ground. One falls as fast as another, so a hop a quarter as high takes half as
/// long.
fn hops(full: bool) -> Vec<Hop> {
    let (first, highs): (f32, &[f32]) = if full {
        (330.0, &[1.0, 0.36, 0.1])
    } else {
        (400.0, &[0.45])
    };
    let mut at = 90.0;
    highs
        .iter()
        .map(|&high| {
            let from = at;
            let to = from + first * high.sqrt();
            at = to + 36.0 + 34.0 * high;
            (from, to, high)
        })
        .collect()
}

fn colorful(color: Color) -> bool {
    let [_, a, b, _] = color.to_oklab();
    a.hypot(b) > 0.04
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn each_hop_is_lower_and_quicker_and_leaves_time_to_settle() {
        for (full, ms) in [(true, MS.0), (false, MS.1)] {
            let hops = hops(full);
            for pair in hops.windows(2) {
                let ((from, to, high), (next_from, next_to, next_high)) = (pair[0], pair[1]);
                assert!(next_from > to && next_high < high && next_to - next_from < to - from);
            }
            assert!(ms - hops.last().unwrap().1 > 150.0);
        }
    }
}
