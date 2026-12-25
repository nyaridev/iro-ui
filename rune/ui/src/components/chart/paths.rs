//! Chart paths (`web/src/components/chart/paths.ts`): lines, straight or smooth without overshoot, the areas under
//! them, and gaps. Coordinates are points in the plot. Bars are Rune's rounded rectangles and the donut's arcs Rune's
//! own, so they aren't here.

use rune::Path;

pub(crate) type Point = [f32; 2];

/// Tangents for a monotone cubic through the points (Fritsch–Carlson), so a smooth line never swings past its data.
fn tangents(points: &[Point]) -> Vec<f32> {
    let slopes: Vec<f32> = points
        .windows(2)
        .map(|w| (w[1][1] - w[0][1]) / (w[1][0] - w[0][0]))
        .collect();
    let last = points.len() - 1;
    let mut t: Vec<f32> = (0..points.len())
        .map(|i| match i {
            0 => slopes[0],
            _ if i == last => slopes[i - 1],
            _ if slopes[i - 1] * slopes[i] <= 0.0 => 0.0,
            _ => (slopes[i - 1] + slopes[i]) / 2.0,
        })
        .collect();
    for (i, slope) in slopes.iter().enumerate() {
        if *slope == 0.0 {
            (t[i], t[i + 1]) = (0.0, 0.0);
            continue;
        }
        let (a, b) = (t[i] / slope, t[i + 1] / slope);
        let size = a * a + b * b;
        if size > 9.0 {
            let k = 3.0 / size.sqrt();
            (t[i], t[i + 1]) = (k * a * slope, k * b * slope);
        }
    }
    t
}

/// A line through the points; `smooth` bends it through them without overshooting.
pub(crate) fn line_path(points: &[Point], smooth: bool) -> Path {
    let Some(first) = points.first() else {
        return Path::new();
    };
    let mut path = Path::new().move_to(*first);
    if !smooth || points.len() < 3 {
        for p in &points[1..] {
            path = path.line_to(*p);
        }
        return path;
    }
    let t = tangents(points);
    for (i, w) in points.windows(2).enumerate() {
        let ([px, py], [x, y]) = (w[0], w[1]);
        let third = (x - px) / 3.0;
        path = path.cubic_to(
            [px + third, py + t[i] * third],
            [x - third, y - t[i + 1] * third],
            [x, y],
        );
    }
    path
}

/// The line closed down to `baseline`: the area under it.
pub(crate) fn area_path(points: &[Point], baseline: f32, smooth: bool) -> Path {
    match (points.first(), points.last()) {
        (Some(first), Some(last)) => line_path(points, smooth)
            .line_to([last[0], baseline])
            .line_to([first[0], baseline])
            .close(),
        _ => Path::new(),
    }
}

/// Runs of points without gaps: a missing value breaks the line.
pub(crate) fn runs(points: &[Option<Point>]) -> Vec<Vec<Point>> {
    points
        .split(|p| p.is_none())
        .filter(|run| !run.is_empty())
        .map(|run| run.iter().flatten().copied().collect())
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_smooth_line_stays_inside_its_points_range() {
        let path = line_path(&[[0.0, 10.0], [10.0, 0.0], [20.0, 0.0], [30.0, 10.0]], true);
        let [_, top, _, h] = path.bounds().unwrap();
        assert!(top >= -1e-3 && top + h <= 10.0 + 1e-3);
    }

    #[test]
    fn a_gap_breaks_a_line_into_runs() {
        let r = runs(&[Some([0.0, 1.0]), None, Some([2.0, 3.0]), Some([3.0, 4.0])]);
        assert_eq!(r, vec![vec![[0.0, 1.0]], vec![[2.0, 3.0], [3.0, 4.0]]]);
    }
}
