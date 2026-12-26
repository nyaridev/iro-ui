// The caustics layer (Rune only): sunlight through rippling water on a pale pool floor. Two nets of light cross
// each other, each the edges of slowly churning cells bent by the swell. Long swells focus the sun into brighter,
// sharper patches and leave others dim and soft; each line brightens and fades along its length, and splits into a
// faint rainbow at its edge. The floor is lit in linear light, seen through water that takes the red out with depth,
// then tone-mapped, so crossings bloom toward white instead of clipping flat. Settings: scale (the cells' size),
// focus (how sharp the lines are).

/// Where cell `c`'s point is at time `t`, circling inside its cell.
fn site(c: vec2<i32>, t: f32) -> vec2<f32> {
    let r = random(c);
    return 0.5 + 0.36 * sin(t * (0.55 + 0.5 * r.y) + 6.2831 * r);
}

/// How far `p` is from the net's lines: the gap between its nearest and second-nearest cell points, 0 on an edge and
/// small over a wider patch where three cells meet.
fn net(at: vec2<f32>, t: f32) -> f32 {
    // A ripple finer than the cells bends their edges, so the cells come out rounded instead of straight-sided.
    let p = at + 0.22 * sin(at.yx * 2.1 + vec2<f32>(t * 0.8, -t * 0.7));
    let base = vec2<i32>(floor(p));
    let f = fract(p);
    var near = 9.0;
    var next = 9.0;
    // One loop over the 3 by 3 cells around, its count unknown to the compiler (`dark()` is 0 or 1), so DX12's
    // compiler doesn't try to unroll it and stall the first frame.
    let cells = 9 + i32(min(dark(), 0.0));
    for (var k = 0; k < cells; k++) {
        let o = vec2<i32>(k % 3 - 1, k / 3 - 1);
        let d = vec2<f32>(o) + site(base + o, t) - f;
        let e = dot(d, d);
        next = min(next, max(e, near));
        near = min(near, e);
    }
    return sqrt(next) - sqrt(near);
}

/// A net's light: a hot, thin core and the soft glow around it. Red spreads a touch wider than blue.
fn glow(d: f32, width: f32) -> vec3<f32> {
    let w = vec3<f32>(1.22, 1.0, 0.8) * width;
    return exp(-d / w) + 0.22 * exp(-d / (w * 5.0));
}

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let uv = px / size;
    let t = now();
    let focus = setting(1u);
    let q = px / (120.0 * setting(0u));

    // The long swells: where they gather the sun, and how they stretch the net, so its cells differ in size.
    let gather = noise(q * 0.3 + vec2<f32>(t * 0.035, -t * 0.025));
    let reach = noise(q * 0.21 + vec2<f32>(4.7, 1.9) - t * 0.02);
    let swell = sin(q.yx * vec2<f32>(0.9, 0.75) + vec2<f32>(t * 0.33, -t * 0.29));
    let w = q * (1.0 + 0.22 * reach) + 0.3 * swell + 0.1 * sin(q.yx * 2.7 - t * 0.55 + swell * 1.3);
    let a = net(w, t * 0.5);
    let b = net(mat2x2<f32>(0.8, -0.6, 0.6, 0.8) * w * 2.1 + vec2<f32>(3.1, 7.7) + t * vec2<f32>(0.05, -0.04), t * 0.7 + 11.0);

    // Deeper toward the bottom right: the lines blur wider and the water between holds more color.
    let depth = sat(uv.y * 0.6 + uv.x * 0.4 + 0.05 * swell.x);
    let sharp = sat(0.55 + 0.55 * gather);
    let width = mix(0.05, 0.022, sharp) * mix(1.0, 1.9, depth) / focus;
    // Each line brightens and fades along its length, and dims where the swells spread the sun thin.
    let along = sat(0.62 + 0.55 * noise(w * 1.15 + vec2<f32>(t * 0.12, 2.0)));
    let line_a = glow(a, width) * along;
    let line_b = glow(b, width * 1.35);
    // Where the fine net crosses a main line, that stretch of line brightens: a soft knot, not a star.
    let knot = line_a * exp(-b / (width * 4.0));
    let caustic = (1.8 * line_a + 0.08 * line_b + 2.2 * knot) * mix(0.5, 1.4, sharp) * mix(1.0, 0.6, depth);

    // The floor, pale plaster with a soft mottle, seen through the moving surface.
    let seen = q * 2.0 + 0.08 * swell;
    let mottle = 0.5 * noise(seen) + 0.25 * noise(seen * 3.7 + 9.1);
    let plaster = vec3<f32>(0.9, 0.93, 0.92) * (0.93 + 0.09 * mottle);
    // Water takes the red out first, then the green, the deeper the light goes and comes back.
    let path = mix(1.2, 2.6, depth);
    let through = exp(-path * vec3<f32>(1.15, 0.3, 0.13));
    let sun = vec3<f32>(1.0, 0.97, 0.9);
    // The light gathered into the lines leaves the cells between them a shade darker.
    let ambient = 0.26 * (1.0 - 0.35 * sat(line_a.g + line_b.g));
    let lit = plaster * through * (sun * caustic + ambient);
    // Light scattered back by the water itself, bluer where it's deeper.
    let haze = mix(vec3<f32>(0.0, 0.16, 0.3), vec3<f32>(0.0, 0.06, 0.24), depth) * (1.0 - through.r);
    // Night water on dark looks: the same pool, far less sun.
    let exposure = mix(2.1, 0.95, dark());
    let linear = 1.0 - exp(-(lit + haze) * exposure);
    let alpha = 0.92;
    return vec4<f32>(rune_linear_to_srgb(linear) * alpha, alpha);
}
