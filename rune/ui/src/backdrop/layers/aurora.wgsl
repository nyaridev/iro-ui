// The aurora layer (web/src/effects/backdrop/glsl/aurora.ts): up to three curtains of light hang from the top, their
// rays standing up along lines that meet far overhead, folding where the band turns, and the sky they light behind
// them; it fades out toward the bottom. Settings: height, rays, curtains.

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let height = setting(0u);
    let rays = setting(1u);
    let curtains = setting(2u);
    let uv = px / size;
    // Wider windows show more of the sky instead of stretching it.
    let wide = 1.0 + size.x / 900.0;
    let time = now();
    var light = vec3<f32>(0.0);
    var amount = 0.0;
    for (var i = 0; i < 3; i++) {
        let n = f32(i);
        if (n >= curtains) {
            break;
        }
        let t = time * (0.045 - n * 0.01);
        // Rays stand up along the field's lines, which meet far overhead.
        let x = (uv.x - 0.5) * (1.0 + (0.45 - uv.y) * 0.22) * wide * (1.0 + n * 0.35) + n * 3.7;
        var edge = (0.4 + n * 0.05) * height + 0.2 * fbm(vec2<f32>(x * 0.8 + t, n * 7.3), 3)
            + 0.045 * sin(x * 1.7 + time * 0.1 + n * 2.0);
        // The band's folds: along it, x runs back on itself where this passes a turn.
        let turn = x * 3.4 + 3.4 * fbm(vec2<f32>(x * 0.7 - t * 1.6, n * 3.1 + 9.0), 2) + t * 2.4;
        let fold = 0.5 / (0.24 + abs(1.0 + 1.3 * cos(turn)));
        edge += 0.03 * sin(turn);
        let along = x + 0.2 * sin(turn);
        let up = edge - uv.y;

        var ray = 0.6 * noise(vec2<f32>(along * 17.0, time * 0.11 + n * 5.0))
            + 0.4 * noise(vec2<f32>(along * 47.0, time * 0.17 + 3.0));
        ray = mix(0.62, smoothstep(-0.55, 0.6, ray), rays);
        // A soft start below, then it thins out upward, the bright rays last.
        let below = smoothstep(-mix(0.09, 0.05, ray), 0.03, up);
        let tall = height * mix(0.07, 0.3, ray) * (1.0 - n * 0.14);
        let curtain = below * (exp(-max(up, 0.0) / tall) + 0.16 * exp(-max(up, 0.0) / (tall * 2.4)));
        let glow = curtain * (0.2 + 0.8 * ray) * fold * (1.0 - n * 0.28);

        // The colors climb with the curtain, so taller curtains keep the same bands.
        let rise = up / height;
        var tinted = mix(tint(2u), tint(1u), smoothstep(0.0, 0.2, rise));
        tinted = mix(tinted, tint(3u), smoothstep(0.15, 0.42, rise) * 0.4);
        // It burns paler at its foot where it's brightest, on dark backgrounds.
        tinted = mix(tinted, vec3<f32>(1.0), dark() * 0.5 * sat(glow - 0.45) * exp(-max(rise, 0.0) * 16.0));
        light += tinted * glow;
        amount += glow;
    }
    // The sky it lights up behind it.
    let haze = exp(-uv.y * 3.2 / height) * 0.13;
    light += mix(tint(1u), tint(2u), uv.x) * haze;
    amount += haze;
    // Fades out toward the bottom; hung lower, the fade starts lower, but always before the bottom edge.
    let fade = 1.0 - smoothstep(min(0.55 * height, 0.9), 1.02, uv.y);
    let a = (1.0 - exp(-amount * mix(0.55, 1.25, dark()))) * fade;
    return vec4<f32>(light / max(amount, 1e-4) * a, a);
}
