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

/// A straight line as it's cheapest to draw. Working out a stroke's outline takes far longer than its points grow: a
/// noisy curve of 3000 steps, some 175 ms.
pub(crate) enum Trace {
    /// The points that matter, to stroke.
    Line(Vec<Point>),
    /// The area the stroke covers, to fill: more points than pixels run together into one.
    Band(Path),
}

pub(crate) fn trace(points: &[Point], width: f32) -> Trace {
    let kept = simplify(points);
    let across = points.last().map_or(0.0, |p| p[0]) - points.first().map_or(0.0, |p| p[0]);
    if kept.len() < 64 || kept.len() as f32 <= across {
        return Trace::Line(kept);
    }
    Trace::Band(band(&kept, width / 2.0))
}

/// The points left once those within a tenth of a point of the line between their neighbors go (Ramer–Douglas–Peucker).
fn simplify(points: &[Point]) -> Vec<Point> {
    const OFF: f32 = 0.1;
    if points.len() < 3 {
        return points.to_vec();
    }
    let mut keep = vec![false; points.len()];
    (keep[0], keep[points.len() - 1]) = (true, true);
    let mut spans = vec![(0, points.len() - 1)];
    while let Some((from, to)) = spans.pop() {
        let ([ax, ay], [bx, by]) = (points[from], points[to]);
        let (dx, dy) = (bx - ax, by - ay);
        let long = dx.hypot(dy).max(1e-6);
        let far = (from + 1..to)
            .map(|i| (i, ((points[i][0] - ax) * dy - (points[i][1] - ay) * dx).abs() / long))
            .max_by(|a, b| a.1.total_cmp(&b.1));
        if let Some((at, off)) = far
            && off > OFF
        {
            keep[at] = true;
            spans.extend([(from, at), (at, to)]);
        }
    }
    points.iter().zip(keep).filter(|(_, k)| *k).map(|(p, _)| *p).collect()
}

/// What a round pen of radius `half` covers along the line, column by column.
fn band(points: &[Point], half: f32) -> Path {
    const STEP: f32 = 0.5;
    let (left, right) = (points[0][0], points[points.len() - 1][0]);
    let count = ((right - left) / STEP).ceil() as usize + 1;
    // The line's own lowest and highest around each half point across.
    let mut columns = vec![(f32::MAX, f32::MIN); count];
    for w in points.windows(2) {
        let ([ax, ay], [bx, by]) = (w[0], w[1]);
        let at = |x: f32| ((x - left) / STEP).round() as usize;
        for (i, column) in columns.iter_mut().enumerate().take(at(bx) + 1).skip(at(ax)) {
            // The part of the segment inside this column.
            let (from, to) = (left + (i as f32 - 0.5) * STEP, left + (i as f32 + 0.5) * STEP);
            let y = |x: f32| match bx - ax {
                d if d > 0.0 => ay + (by - ay) * ((x - ax) / d).clamp(0.0, 1.0),
                _ => by,
            };
            for y in [y(from), y(to)].into_iter().chain((bx <= ax).then_some(ay)) {
                *column = (column.0.min(y), column.1.max(y));
            }
        }
    }
    let reach = (half / STEP).floor() as usize;
    let edge = |i: usize| {
        let near = i.saturating_sub(reach)..(i + reach + 1).min(count);
        near.fold((f32::MAX, f32::MIN), |(low, high), j| {
            let across = i.abs_diff(j) as f32 * STEP;
            let up = (half * half - across * across).max(0.0).sqrt();
            (low.min(columns[j].0 - up), high.max(columns[j].1 + up))
        })
    };
    let edges: Vec<(f32, f32)> = (0..count).map(edge).collect();
    let x = |i: usize| (left + i as f32 * STEP).min(right);
    let mut path = Path::new().move_to([x(0), edges[0].0]);
    for (i, e) in edges.iter().enumerate().skip(1) {
        path = path.line_to([x(i), e.0]);
    }
    for (i, e) in edges.iter().enumerate().rev() {
        path = path.line_to([x(i), e.1]);
    }
    path.close()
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
    fn a_dense_line_covers_its_peaks_and_a_smooth_one_stays_a_line() {
        let mut points: Vec<Point> = (0..3000).map(|i| [i as f32 / 30.0, (i % 7) as f32]).collect();
        points[1234][1] = 40.0;
        let Trace::Band(area) = trace(&points, 2.0) else {
            panic!("30 points to one across run together")
        };
        let [x, y, w, h] = area.bounds().unwrap();
        assert_eq!([x, y, h], [0.0, -1.0, 42.0]);
        assert!((w - 99.97).abs() < 0.1, "{w}");
        // As many points along a slope and a bend are a handful, the bend kept.
        let bent: Vec<Point> = (0..3000)
            .map(|i| [i as f32 / 30.0, (i as f32 / 30.0 - 50.0).abs()])
            .collect();
        let Trace::Line(kept) = trace(&bent, 2.0) else {
            panic!("a smooth line is stroked")
        };
        assert_eq!(kept, [bent[0], bent[1500], bent[2999]]);
        assert!(matches!(trace(&[], 2.0), Trace::Line(l) if l.is_empty()));
    }

    #[test]
    fn a_gap_breaks_a_line_into_runs() {
        let r = runs(&[Some([0.0, 1.0]), None, Some([2.0, 3.0]), Some([3.0, 4.0])]);
        assert_eq!(r, vec![vec![[0.0, 1.0]], vec![[2.0, 3.0], [3.0, 4.0]]]);
    }
}
