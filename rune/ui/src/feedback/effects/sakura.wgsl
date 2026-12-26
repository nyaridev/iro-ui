// Sakura: a breath of wind takes cherry petals off the element. They lift from its top edge in a loose spiral, the ones
// the wind reaches first a little earlier, then drift to the right together, each tumbling at its own rate, and fade at
// different heights. Its rim blushes pink as they leave. Smooth motion lets fewer petals go, not as far and without the
// spiral.
//
// Own params: 0 how many petals, 1 how far the wind carries them, 2 how high they rise, 3 how large they are.

/// Toward the light: the top left, and toward you.
const LIGHT: vec3<f32> = vec3<f32>(-0.42, -0.58, 0.7);
/// How far each half of a petal is folded up from flat, in radians.
const FOLD: f32 = 0.5;

/// Half a petal's width at `y` of its length, from its narrow base (0) to its tip (1).
fn half_width(y: f32) -> f32 {
    let t = sat(y / 0.62);
    let past = max(y - 0.62, 0.0) / 0.4;
    return 0.43 * t * (1.45 - 0.45 * t * t) * sqrt(max(1.0 - past * past * past, 0.0));
}

/// The half of a petal on one `side` (-1 or 1) of its fold, at `q` in lengths from its base; `points` is its length in
/// points, `tip` how far it's turned about its fold and `turn` how it lies on the screen.
fn petal_half(q: vec2<f32>, side: f32, points: f32, tip: f32, turn: f32) -> vec4<f32> {
    let open = cos(tip + side * FOLD);
    let slant = sin(tip + side * FOLD);
    // Seen from its back, this half lies on the other side of the fold.
    let x = q.x * side * select(-1.0, 1.0, open > 0.0);
    let thin = max(abs(open), 0.07);
    let wide = half_width(q.y);
    let steep = (half_width(q.y + 0.03) - half_width(q.y - 0.03)) / 0.06 * thin;
    // Its outer edge, the notch in its tip, and the fold, which the other half overlaps by a hair.
    let outer = (x - wide * thin) / sqrt(1.0 + steep * steep);
    let notch = (q.y - 0.86 - 0.62 * x / thin) * 0.8;
    let edge = max(max(outer, notch), max(-x - 0.6 / (points * ratio()), -q.y));
    let cover = sat(0.5 - edge * points * ratio());
    if (cover <= 0.0) {
        return vec4<f32>(0.0);
    }
    let pink = tinted();
    // Deep pink at its base, near white at its tip, with a little of the base's color drawn out along it.
    let across = sat(x / max(wide * thin, 0.001));
    let vein = 0.06 * sin(across * 15.0) * (1.0 - q.y);
    var color = mix(mix(pink, vec3<f32>(1.0, 0.72, 0.84), 0.2), vec3<f32>(1.0, 0.83, 0.905), smoothstep(-0.02, 0.95, q.y + vein));
    let lean = turned(vec2<f32>(side * slant * sign(open), 0.0), turn);
    let facing = dot(normalize(vec3<f32>(lean, abs(open) + 0.25)), LIGHT);
    // Lit from the other side, thin as it is, it glows a warmer pink instead of going dark.
    color = mix(color * mix(vec3<f32>(0.86, 0.6, 0.72), vec3<f32>(1.0), sat(0.35 + 0.75 * facing)), vec3<f32>(1.0), 0.5 * pow(sat(facing), 6.0));
    // The fold catches the light as it comes around, and a darker rim holds its shape on anything pale.
    color = mix(color, vec3<f32>(1.0), 0.55 * exp(-x * points / 0.7) * sat(facing) * smoothstep(0.05, 0.3, q.y));
    let rim = smoothstep(-1.15, -0.1, max(outer, notch) * points);
    color = mix(color, pink * 0.86, rim * 0.62);
    let alpha = cover * mix(0.97, 0.88, q.y);
    return vec4<f32>(color * alpha, alpha);
}

fn petals(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let t = progress();
    let count = own(0u);
    let big = own(3u);
    var color = vec4<f32>(0.0);
    // The far ones first.
    for (var i = 0; i < i32(count); i++) {
        let near = floor(3.0 * f32(i) / count) * 0.5;
        // Where along the edge it leaves, spread evenly but in no order.
        let place = fract((f32(i) + 0.5) * 0.618034 + 0.37 * chance(1, 9));
        let late = 0.15 * place + 0.07 * chance(i, 0);
        let u = (t - late) / mix(0.62, 0.78, chance(i, 1));
        if (u <= 0.0 || u >= 1.0) {
            continue;
        }
        let depth = mix(0.72, 1.0, near);
        let phase = 2.0 * PI * chance(i, 2);
        let rise = own(2u) * depth * mix(0.55, 1.0, chance(i, 3)) * (1.0 - pow(1.0 - u, 2.4));
        let drift = own(1u) * depth * mix(0.7, 1.0, chance(i, 4)) * u * u * (1.7 - 0.7 * u);
        let round_ = 12.0 * big * full() * eased(0.0, 0.45, u);
        let spin = phase + 5.6 * u;
        let at = vec2<f32>(size.x * mix(0.08, 0.92, place), 1.0) + vec2<f32>(drift, -rise + 0.13 * own(2u) * u * u * u)
            + round_ * vec2<f32>(cos(spin) - cos(phase), 0.5 * (sin(spin) - sin(phase)));
        let gone = eased(mix(0.6, 0.78, chance(i, 11)), 1.0, u);
        let points = big * mix(11.5, 19.0, near) * mix(0.88, 1.0, chance(i, 5)) * mix(0.45, 1.0, eased(0.0, 0.16, u)) * (1.0 - 0.3 * gone);
        let d = px - at;
        if (dot(d, d) > points * points) {
            continue;
        }
        let way = select(-1.0, 1.0, chance(i, 6) > 0.4);
        let turn = 2.0 * PI * chance(i, 7) + way * mix(1.6, 3.6, chance(i, 8)) * u * mix(0.5, 1.0, full());
        let tip = 2.0 * PI * chance(i, 9) + mix(3.5, 7.5, chance(i, 10)) * u * mix(0.5, 1.0, full());
        // It pitches toward you and away as well, which shortens it.
        let long_ = points * mix(0.78, 1.0, 0.5 + 0.5 * cos(tip * 0.7 + phase));
        let q = turned(d, -turn) / long_ + vec2<f32>(0.0, 0.52);
        let shown_ = eased(0.0, 0.09, u) * (1.0 - gone);
        // Its own soft shadow, so it stands out from a busy or a pale background.
        let below = (d - vec2<f32>(0.6, 1.6)) / (0.46 * points);
        let shade = 0.26 * exp(-1.6 * dot(below, below)) * (1.0 - smoothstep(0.8, 1.0, length(d) / points));
        var petal = vec4<f32>(vec3<f32>(0.3, 0.05, 0.16) * shade, shade);
        petal = over(petal_half(q, -1.0, long_, tip, turn), petal);
        petal = over(petal_half(q, 1.0, long_, tip, turn), petal);
        color = over(petal * shown_, color);
    }
    return color;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    var color = picture(px);
    if (t <= 0.0 || t >= 1.0) {
        return color;
    }
    // The blush: strongest along the top, where the petals leave, and only at the rim, clear of the label.
    let blush = eased(0.0, 0.1, t) * (1.0 - eased(0.16, 0.7, t)) * mix(0.7, 1.0, full());
    let d = edge_of(px);
    if (blush > 0.0 && d < 16.0) {
        let top = mix(1.0, 0.45, sat(px.y / window_size().y));
        let pink = mix(tinted(), vec3<f32>(1.0, 0.8, 0.9), 0.35);
        let inner = 0.8 * blush * top * exp(min(d, 0.0) / 2.6) * color.a * step(d, 0.5);
        color = over(vec4<f32>(pink * inner, inner), color);
        let outer = 0.6 * blush * top * exp(-max(d, 0.0) / 4.5) * (1.0 - smoothstep(9.0, 16.0, d));
        color = over(color, vec4<f32>(pink * outer, outer));
    }
    return over(petals(px), color);
}
