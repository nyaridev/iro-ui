// The dust layer (web/src/effects/backdrop/glsl/dust.ts): soft shafts of window light from the top left, and specks in
// four depths drifting through them on the air, the near ones out of focus, lit where the light falls. Settings: count,
// size, shafts.

/// How much window light falls at px: soft diagonal shafts, fading away from the top left.
fn dust_shafts(px: vec2<f32>, size: vec2<f32>) -> f32 {
    let along = normalize(vec2<f32>(1.0, 0.62));
    let across = dot(px, vec2<f32>(-along.y, along.x));
    let down = dot(px, along) / max(size.x, size.y);
    // The shafts open out a little on their way.
    let spread = across / (1.0 + 0.5 * down);
    var shaft = smoothstep(-0.15, 0.6, noise(vec2<f32>(spread / 88.0, now() * 0.022)));
    shaft *= 0.75 + 0.5 * noise(vec2<f32>(spread / 21.0 + 9.0, now() * 0.035));
    return max(shaft, 0.0) * exp(-max(down, 0.0) * 1.25) * setting(2u);
}

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let count = setting(0u);
    let speck_size = setting(1u);
    let t = now();
    let shafts = dust_shafts(px, size);
    // Air is never even: the light catches it in wisps.
    let air = 0.85 + 0.6 * fbm(px / 190.0 + vec2<f32>(t * 0.02, -t * 0.03), 3);
    let sun = mix(tint(3u), vec3<f32>(1.0), 0.6);
    let beam = min(shafts * air * mix(0.16, 0.13, dark()), 1.0);
    var color = vec4<f32>(sun * beam, beam);

    // Far to near, so the near specks lie on top; the second is in focus.
    for (var i = 0; i < 4; i++) {
        let n = f32(i);
        var blur = 1.0;
        if (i == 0) {
            blur = 0.35;
        } else if (i == 1) {
            blur = 0.0;
        } else if (i == 2) {
            blur = 0.3;
        }
        let radius = (mix(0.7, 1.3, n / 3.0) + 13.0 * blur * blur) * speck_size;
        let cell = mix(30.0, 104.0, n / 3.0) * max(1.0, speck_size);
        var q = px + vec2<f32>(sin(t * 0.07 + n) * 14.0, t * mix(2.0, 8.0, n / 3.0));
        // Carried by the air, each a little its own way.
        q += 17.0 * vec2<f32>(noise(q / 170.0 + t * 0.05 + n), noise(q / 170.0 + 7.3 - t * 0.05));
        let id = vec2<i32>(floor(q / cell));
        let a = random(id + vec2<i32>(i * 131));
        let b = random(id + vec2<i32>(i * 131 + 7000));
        let r = radius * (0.65 + 0.7 * b.x);
        let spot = (0.5 + (random(id + vec2<i32>(i * 131 + 14000)) - 0.5) * max(1.0 - 2.4 * r / cell, 0.0)) * cell;
        let d = q - vec2<f32>(id) * cell - spot;
        // Out of focus, a lens's blades show a little.
        let turn = atan2(d.y, d.x);
        let far = length(d) * (1.0 + 0.022 * blur * cos(turn * 6.0 + b.x * 6.0));
        let soft = mix(0.7, 1.6, blur);
        let disc = 1.0 - smoothstep(r - soft, r + soft, far);
        let ring = (far - r * 0.9) / max(r * 0.09, 0.7);
        let rim = blur * exp(-ring * ring) * disc;
        let twinkle = 0.6 + 0.4 * sin(t * (0.5 + a.x * 1.5) + a.x * 40.0);
        // The same light over a wider disc is fainter.
        let solid = disc * mix(1.0, 0.2, smoothstep(0.0, 1.0, blur)) + 0.2 * rim;
        // A share of the cells hold a speck, which the count setting scales.
        let shown_ = step(a.y, 0.42 * count);
        let amount = min(solid * shown_ * twinkle * (0.22 + 1.9 * shafts) * mix(0.42, 0.95, dark()), 1.0);
        // Pale motes on dark backgrounds; on light ones, soft grey-tinted specks rather than colored confetti.
        var tinted = mix(tint(3u), tint(1u), b.y);
        tinted = mix(mix(tinted, muted(), 0.5), mix(tinted, vec3<f32>(1.0), 0.6), dark());
        color = over(vec4<f32>(tinted * amount, amount), color);
    }
    return color;
}
