//! An icon as plain data (ADR-0008): its name and both drawings as SVG markup for a `0 0 24 24` viewBox, drawn in
//! `currentColor`. The line drawing strokes at 2; scale its strokes for another weight (clean draws at 1.8).

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct IconData {
    pub name: &'static str,
    pub line: &'static str,
    pub solid: &'static str,
}

/// The stroke the drawings are written at.
pub const STROKE: f32 = 2.0;
