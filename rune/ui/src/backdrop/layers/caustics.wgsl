// The caustics layer (Rune only): sunlight through rippling water on a shallow floor. Two nets of light cross each
// other, each the edges of slowly churning cells bent by the swell. Their lines are thin and bright, swell where they
// meet and flare where the two nets cross, with a faint rainbow edge; deeper water softens and dims them. Settings:
// scale (the cells' size), focus (how sharp the lines are).

/// Where cell `c`'s point is at time `t`, circling inside its cell.
fn site(c: vec2<i32>, t: f32) -> vec2<f32> {
    let r = random(c);
    return 0.5 + 0.36 * sin(t * (0.55 + 0.5 * r.y) + 6.2831 * r);
}

/// How far `p` is from the net's lines: the gap between its nearest and second-nearest cell points, 0 on an edge and
/// small over a wider patch where three cells meet.
fn net(at: vec2<f32>, t: f32) -> f32 {
    // A ripple finer than the cells bends their edges, so the cells come out rounded instead of straight-sided.
    let p = at + 0.16 * sin(at.yx * 2.3 + vec2<f32>(t * 0.8, -t * 0.7));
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

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let uv = px / size;
    let t = now();
    let focus = setting(1u);
    let q = px / (120.0 * setting(0u));
    // The swell bends both nets the same way, so they ride one surface.
    let swell = sin(q.yx * vec2<f32>(0.9, 0.75) + vec2<f32>(t * 0.33, -t * 0.29));
    let w = q + 0.3 * swell + 0.1 * sin(q.yx * 2.7 - t * 0.55 + swell * 1.3);
    let a = net(w, t * 0.5);
    let b = net(mat2x2<f32>(0.8, -0.6, 0.6, 0.8) * w * 1.55 + vec2<f32>(3.1, 7.7) + t * vec2<f32>(0.04, -0.03), t * 0.62 + 11.0);

    // Deeper toward the bottom right: the lines blur wider there and the light reaching the floor is weaker.
    let depth = sat(uv.y * 0.65 + uv.x * 0.35 + 0.06 * swell.x);
    let width = mix(0.045, 0.085, depth) / focus;
    // Red spreads a touch wider than blue, so each line has a faint rainbow edge.
    let spread = vec3<f32>(1.2, 1.0, 0.82) * width;
    let line_a = exp(-a / spread) + 0.3 * exp(-a / (spread * 4.0));
    let line_b = exp(-b / (spread * 1.6)) + 0.3 * exp(-b / (spread * 5.0));
    let light = (0.9 * line_a + 0.3 * line_b + 1.5 * line_a * line_b) * mix(1.0, 0.55, depth);

    let shallow = mix(vec3<f32>(0.33, 0.80, 0.88), vec3<f32>(0.03, 0.27, 0.36), dark());
    let deep = mix(vec3<f32>(0.06, 0.45, 0.76), vec3<f32>(0.01, 0.08, 0.20), dark());
    let water = mix(mix(shallow, deep, depth), tint(2u), 0.06);
    // The light gathered into the lines leaves the cells between them a shade darker.
    let floor_ = water * (0.84 + 0.16 * sat(line_b.g + 0.5 * line_a.g));
    let sun = mix(vec3<f32>(1.0, 0.99, 0.92), vec3<f32>(0.62, 0.95, 1.0), dark());
    let color = floor_ + (sun - floor_) * min(light * mix(0.62, 0.5, dark()), vec3<f32>(1.0));
    let alpha = 0.92;
    return vec4<f32>(color * alpha, alpha);
}
