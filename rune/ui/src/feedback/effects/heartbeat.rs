//! Heartbeat: the element beats twice, lub-dub, warming and sending a soft wave out each time, and hearts rise off its
//! top edge.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1400.0, 950.0);

/// How many hearts rise in full motion at most, and how many points of width each takes.
const HEARTS: f32 = 7.0;
const APART: f32 = 20.0;
/// How far a heart rises at most, and the room its shape needs past that.
const RISE: f32 = 48.0;
const HEART: f32 = 18.0;

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-heartbeat", "edge.wgsl", "heartbeat.wgsl")
}

pub(super) fn drawn(p: &Played, look: &Look, full: bool) -> Drawn {
    let (hearts, top) = if full {
        ((p.size.0 / APART).round().clamp(3.0, HEARTS), RISE + HEART)
    } else {
        (0.0, 40.0)
    };
    Drawn {
        spec: spec(),
        room: [40.0, top, 40.0, 40.0],
        tint: ink(look.root(), "--iro-pink"),
        own: vec![hearts, RISE],
    }
}
