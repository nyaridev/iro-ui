//! Scan: brackets close in on the element's corners, and a bar of light passes down it and picks out its outlines.

use rune::ShaderSpec;

use super::{Drawn, Played};
use crate::paint::ink;
use iro_style::Look;

/// How long it plays in full and in smooth motion, in milliseconds.
pub(in crate::feedback) const MS: (f32, f32) = (1200.0, 850.0);

pub(super) fn spec() -> ShaderSpec {
    super::spec!("iro-feedback-scan", "edge.wgsl", "shine.wgsl", "scan.wgsl")
}

pub(super) fn drawn(_p: &Played, look: &Look, _full: bool) -> Drawn {
    Drawn {
        spec: spec(),
        room: [28.0; 4],
        tint: ink(look.root(), "--iro-cyan"),
        own: Vec::new(),
    }
}
