// Heartbeat: the element beats twice, lub-dub, the second softer. Each beat starts at its middle and runs outward: it
// swells there like something alive, more in the middle than at its edges, warmth follows and gathers along the rim,
// then drains, and one soft wave leaves the edge. With the first beat a few hearts come up from behind the top edge,
// small and round with light on their upper left, the near ones bigger and quicker, the far ones out of focus. They
// turn as they sway, and each fades at its own height. Smooth motion beats gentler, with no hearts.
//
// Own params: 0 how many hearts, 1 how far they rise at most.

/// When each beat is at its height, and how strong the second one is.
const LUB: f32 = 0.09;
const DUB: f32 = 0.32;
const SOFTER: f32 = 0.6;

/// One beat at `when`: up quickly, down slower.
fn thump(t: f32, when: f32) -> f32 {
    let x = (t - when) / select(0.085, 0.045, t < when);
    return exp(-x * x);
}

/// The warmth one beat leaves, `t` after its height: it's there at once and drains slowly.
fn warmth(t: f32) -> f32 {
    return eased(-0.05, 0.03, t) * exp(-max(t, 0.0) * 6.5);
}

/// The wave a beat pushes out, `out_` points past the edge: how strong it is there. Its front is firmer than its back,
/// which trails off toward the element.
fn wave(t: f32, out_: f32) -> f32 {
    let u = sat(t / 0.4);
    if (u <= 0.0 || u >= 1.0) {
        return 0.0;
    }
    let small = min(window_size().x, window_size().y);
    let front = mix(10.0, clamp(small * 0.12, 14.0, 30.0), full()) * (1.0 - pow(1.0 - u, 2.4));
    let x = out_ - front;
    let band = exp(-pow(x / select(7.0 + 13.0 * u, 3.0 + 5.0 * u, x > 0.0), 2.0));
    return band * eased(0.0, 0.12, u) * pow(1.0 - u, 1.4);
}

/// Points from a heart's edge, under zero inside, for one a unit high standing on the origin with y up
/// (Inigo Quilez's exact distance).
fn heart(at: vec2<f32>) -> f32 {
    let p = vec2<f32>(abs(at.x), at.y);
    if (p.x + p.y > 1.0) {
        return length(p - vec2<f32>(0.25, 0.75)) - 0.35355;
    }
    let a = p - vec2<f32>(0.0, 1.0);
    let b = p - 0.5 * max(p.x + p.y, 0.0);
    return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y);
}

/// The hearts at px, one over the other, premultiplied.
fn hearts(px: vec2<f32>, t: f32) -> vec4<f32> {
    let size = window_size();
    let count = i32(own(0u));
    let spread = min(size.x * 0.74, 330.0);
    let fits = clamp(size.x / 260.0, 0.7, 1.0);
    let deep = tinted() * vec3<f32>(0.7, 0.42, 0.62);
    let bright = mix(tinted(), vec3<f32>(1.0, 0.72, 0.84), 0.5);
    var sum = vec4<f32>(0.0);
    for (var i = 0; i < count; i++) {
        // How near it is: 0 far, 1 near. Later ones are nearer and lie over the others.
        let near = f32(i) / max(own(0u) - 1.0, 1.0);
        let leaves = LUB - 0.02 + 0.17 * chance(i, 1);
        let u = (t - leaves) / mix(0.74, 0.58, near);
        if (u <= 0.0 || u >= 1.0) {
            continue;
        }
        let tall = fits * mix(9.0, 19.0, near * near * 0.6 + near * 0.4);
        // Spread along the edge, so that no two of a size are side by side.
        let place = fract(f32(i) * 0.618 + 0.13) - 0.5 + 0.09 * (chance(i, 2) - 0.5);
        let rise = own(1u) * mix(0.5, 0.86, near) * mix(0.8, 1.16, chance(i, 3));
        let phase = 6.28 * chance(i, 4);
        let sways = mix(3.0, 7.0, near) * u;
        let middle = vec2<f32>(
            size.x * 0.5 + place * spread + sways * sin(5.5 * u + phase),
            tall * 0.75 - (rise + tall * 0.75) * (1.0 - pow(1.0 - u, 1.65)),
        );
        let tilt = 0.3 * (chance(i, 5) - 0.5) + 0.26 * cos(5.5 * u + phase);
        // It pops up to its size, a hair past it, and settles.
        let grown = eased(0.0, 0.16, u) * (1.0 + 0.16 * sin(PI * eased(0.05, 0.4, u)));
        let d = (px - middle) / max(tall * grown, 0.01);
        if (dot(d, d) > 1.0) {
            continue;
        }
        let q = turned(d, tilt) * vec2<f32>(1.0, -1.0) + vec2<f32>(0.0, 0.55);
        let from_edge = heart(q);
        // Out of focus when it's far, and the nearest one a little too.
        let blur = mix(1.7, 0.0, eased(0.0, 0.45, near)) + 0.5 / ratio();
        let there = 1.0 - smoothstep(-blur, blur, from_edge * tall * grown);
        let gone = 1.0 - eased(mix(0.45, 0.62, chance(i, 6)), 1.0, u);

        // Round, and lit from the upper left; the far ones keep less of it.
        let lean = d - vec2<f32>(-0.12, -0.14);
        let facing = sat(0.52 - 0.9 * dot(lean, vec2<f32>(0.6, 0.8)));
        let round_ = smoothstep(0.0, -0.2, from_edge);
        var color = mix(deep, tinted(), smoothstep(0.0, 0.5, facing + 0.22 * round_));
        color = mix(color, bright, 0.75 * smoothstep(0.45, 0.95, facing) * round_);
        let shine = d - vec2<f32>(-0.27, -0.2);
        color += vec3<f32>(0.75) * mix(0.35, 1.0, near) * exp(-dot(shine, shine) * 95.0);
        let alpha = there * gone * mix(0.72, 1.0, near);
        sum = over(vec4<f32>(min(color, vec3<f32>(1.0)) * alpha, alpha), sum);
    }
    return sum;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let f = full();
    let d = px - size * 0.5;
    let away = length(d / size) * 1.4142;

    // It swells from its middle, and the beat reaches the edges a moment later. Between beats it draws in a hair.
    let late = t - 0.03 * away;
    let beat = thump(late, LUB) + SOFTER * thump(late, DUB) - 0.16 * thump(late, 0.215);
    let swell = clamp(11.0 / max(size.x, size.y), 0.012, 0.05) * mix(0.5, 1.0, f);
    let at = size * 0.5 + d * (1.0 - swell * beat * mix(1.0, 0.42, smoothstep(0.0, 1.1, away)));
    let card = picture(at);
    let out_ = edge_of(at);

    // Warmth rises from the middle and pools along the rim, faint where the content is. It stains what's light and
    // lights what's dark, so black text stays black and white text white.
    var color = card;
    let inside = sat(0.5 - out_ * ratio());
    if (inside > 0.0) {
        let reached = t - 0.07 * away;
        let warm = (warmth(reached - LUB) + SOFTER * warmth(reached - DUB)) * (1.0 - eased(0.7, 1.0, t)) * mix(0.7, 1.0, f);
        // Off all four sides at once, so no crease runs in from the corners.
        let pool = clamp(min(size.x, size.y) * 0.075, 4.0, 20.0);
        let sides = exp(-px / pool) + exp((px - size) / pool);
        let much = inside * warm * (0.04 + 0.48 * (1.0 - (1.0 - sat(sides.x)) * (1.0 - sat(sides.y))));
        let stained = card.rgb * mix(vec3<f32>(1.0), tinted(), much);
        let glowing = card.rgb + tinted() * much * (card.a - card.rgb);
        color = vec4<f32>(mix(stained, glowing, dark()), card.a);
    }
    if (color.a >= 0.999) {
        return color;
    }

    // Past the edge, and behind the element: the waves, and the hearts over them.
    let pushed = 0.3 *(wave(t - LUB, out_) + SOFTER * wave(t - DUB, out_));
    var behind = vec4<f32>(tinted() * pushed, pushed) * mix(0.7, 1.0, f) * step(0.0, out_ + 1.0);
    if (own(0u) > 0.5 && px.y < 24.0) {
        behind = over(hearts(px, t), behind);
    }
    return over(color, behind);
}
