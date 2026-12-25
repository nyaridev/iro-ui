// Success's comets (web/src/effects/feedback/success.ts): two runs of light leave the middle of the element's top edge,
// run down either side and meet at the bottom, each a bright head and a tail of strokes laid on each other, wider and
// stronger toward the head, with a faint line staying behind them and a soft glow around.
//
// Params: 0-3 the color (linear), 4 how far it has played (0 to 1), 5-8 the element's width, height and corner
// radius, and how far past its edge this layer reaches.

const MET: f32 = 0.4;
const TAIL: f32 = 0.55;
const STROKES: i32 = 7;
const PI: f32 = 3.14159265;

fn ease(a: f32, b: f32, x: f32) -> f32 {
    return smoothstep(a, b, x);
}

/// How far the comets have come, 0 to 1: they gather speed and arrive with it.
fn comet_run(t: f32) -> f32 {
    let x = min(1.0, t / MET);
    return x * x * (2.1 - 1.1 * x);
}

/// The nearest point to `q` on the half of the edge from the middle of the top to the middle of the bottom, on the
/// right: how far it is, and how far along that half, 0 to 1.
fn along_edge(q: vec2<f32>, size: vec2<f32>, corner: f32) -> vec2<f32> {
    let m = size.x * 0.5;
    let top = 0.75;
    let right = size.x - 0.75;
    let bottom = size.y - 0.75;
    let r = max(0.0, min(min(corner, size.x * 0.5), size.y * 0.5) - 0.75);
    let la = max(right - r - m, 0.0);
    let lc = max(bottom - top - 2.0 * r, 0.0);
    let arc = PI * 0.5 * r;
    let total = 2.0 * la + 2.0 * arc + lc;
    // Along the top.
    let a = clamp(q.x - m, 0.0, la);
    var best = vec2<f32>(distance(q, vec2<f32>(m + a, top)), a);
    // Round the top corner.
    let c1 = vec2<f32>(right - r, top + r);
    let t1 = clamp(atan2(q.y - c1.y, q.x - c1.x), -PI * 0.5, 0.0);
    let d1 = distance(q, c1 + r * vec2<f32>(cos(t1), sin(t1)));
    if (d1 < best.x) {
        best = vec2<f32>(d1, la + r * (t1 + PI * 0.5));
    }
    // Down the side.
    let b = clamp(q.y - top - r, 0.0, lc);
    let d2 = distance(q, vec2<f32>(right, top + r + b));
    if (d2 < best.x) {
        best = vec2<f32>(d2, la + arc + b);
    }
    // Round the bottom corner.
    let c2 = vec2<f32>(right - r, bottom - r);
    let t2 = clamp(atan2(q.y - c2.y, q.x - c2.x), 0.0, PI * 0.5);
    let d3 = distance(q, c2 + r * vec2<f32>(cos(t2), sin(t2)));
    if (d3 < best.x) {
        best = vec2<f32>(d3, la + arc + lc + r * t2);
    }
    // Along the bottom, back to the middle.
    let e = clamp(right - r - q.x, 0.0, la);
    let d4 = distance(q, vec2<f32>(right - r - e, bottom));
    if (d4 < best.x) {
        best = vec2<f32>(d4, la + 2.0 * arc + lc + e);
    }
    return vec2<f32>(best.x, best.y / max(total, 1e-3));
}

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let t = rune_param(4u);
    let size = vec2<f32>(rune_param(5u), rune_param(6u));
    let room = rune_param(8u);
    let px = in.uv * u_rune.size - vec2<f32>(room);
    // The left half is the right one in a mirror.
    let q = vec2<f32>(size.x * 0.5 + abs(px.x - size.x * 0.5), px.y);
    let edge = along_edge(q, size, rune_param(7u));
    let dist = edge.x;
    let u = edge.y;
    let head = comet_run(t);
    var core = 1.0;
    var haze = 1.0;
    for (var i = 0; i <= STROKES; i++) {
        let fi = f32(i);
        var start = 0.0;
        var width = 1.5;
        var strength = 0.4;
        if (i > 0) {
            // Once they've met, the tails run in after them.
            let tail = TAIL * (1.0 - (fi - 1.0) / f32(STROKES)) * (1.0 - ease(MET, MET + 0.16, t));
            start = max(0.0, head - tail);
            width = 1.1 + 1.5 * fi / f32(STROKES);
            strength = 0.34;
        }
        // A dash of no length still leaves a dot: none is drawn.
        if (head - start <= 0.002 || u < start || u > head) {
            continue;
        }
        let cover = clamp(width * 0.5 - dist + 0.5, 0.0, 1.0);
        core *= 1.0 - strength * cover;
        // The web's `drop-shadow(0 0 5px)`: the line blurred by 2.5 points, as much light spread wider.
        haze *= 1.0 - strength * min(width / 6.27, 1.0) * exp(-dist * dist / 12.5);
    }
    let lit = 1.0 - core;
    let glow = 1.0 - haze;
    let fade = ease(0.0, 0.05, t) * (1.0 - ease(MET + 0.04, 0.86, t));
    let a = (lit + glow * (1.0 - lit)) * fade;
    let color = rune_linear_to_srgb(vec3<f32>(rune_param(0u), rune_param(1u), rune_param(2u)));
    return rune_from_srgb(vec4<f32>(color, clamp(a, 0.0, 1.0)));
}
