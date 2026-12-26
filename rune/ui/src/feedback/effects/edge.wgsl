// The element's edge, for what runs along it, hangs from it or stands behind it. A lap of it starts at the middle of the
// top and goes clockwise.

/// How much shows of what stands behind the element, `edge` points past its edge: nothing inside, even where it has no
/// fill. It ends a pixel in, so that no gap shows along the edge.
fn behind_it(edge: f32) -> f32 {
    return sat(edge * ratio() + 1.5);
}

/// Whether px is over the element's middle: what rises from behind its top edge stops there, or it would show below
/// something thin.
fn upper(px: vec2<f32>) -> f32 {
    return step(px.y, window_size().y * 0.5);
}

/// How far the round corners draw the edge in, `at` points along a side `long` points long.
fn drawn_in(at: f32, long: f32) -> f32 {
    let r = corner();
    let d = clamp(r - min(at, long - at), 0.0, r);
    return r - sqrt(max(r * r - d * d, 0.0));
}

/// From the element's middle to where its corners start.
fn lap_inner() -> vec2<f32> {
    return window_size() * 0.5 - corner();
}

/// A quarter of the way round, in points.
fn lap_quarter() -> f32 {
    let inner = lap_inner();
    return inner.x + inner.y + PI * 0.5 * corner();
}

/// How far round a point is, 0 to 1; `p` runs from the element's middle.
fn lap_at(p: vec2<f32>) -> f32 {
    let inner = lap_inner();
    let quarter = lap_quarter();
    let c = abs(p) - inner;
    // From the middle of the top or bottom to the middle of a side.
    var s = select(quarter - min(abs(p.y), inner.y), min(abs(p.x), inner.x), c.y >= c.x);
    if (c.x > 0.0 && c.y > 0.0) {
        s = inner.x + corner() * atan2(c.x, c.y);
    }
    if (p.y > 0.0) {
        s = 2.0 * quarter - s;
    }
    if (p.x < 0.0) {
        s = -s;
    }
    return fract(s / (4.0 * quarter));
}

/// The point `u` of the way round, from the element's middle.
fn lap_point(u: f32) -> vec2<f32> {
    let inner = lap_inner();
    let quarter = lap_quarter();
    let s = fract(u) * 4.0 * quarter;
    let turn = select(s, s - 4.0 * quarter, s > 2.0 * quarter);
    let far = abs(turn);
    let q = min(far, 2.0 * quarter - far);
    let arc = PI * 0.5 * corner();
    var p = vec2<f32>(q, inner.y + corner());
    if (q > inner.x + arc) {
        p = vec2<f32>(inner.x + corner(), quarter - q);
    } else if (q > inner.x) {
        let angle = (q - inner.x) / max(corner(), 0.001);
        p = inner + corner() * vec2<f32>(sin(angle), cos(angle));
    }
    return vec2<f32>(select(-p.x, p.x, turn > 0.0), select(-p.y, p.y, far > quarter));
}
