// Cherry petals leave the top of the control. The whole spray fits in a single transparent layer.
// Params 0–3 are the look's pink in linear RGB and alpha, 4 progress and 5 petal count.
@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let t = rune_param(4u);
    if (t <= 0.0 || t >= 1.0) {
        return vec4<f32>(0.0);
    }
    let count = rune_param(5u);
    let reach = select(0.64, 1.0, count > 7.0);
    let p = (in.uv - vec2<f32>(0.5, 0.6)) * u_rune.size;
    let pink = rune_linear_to_srgb(vec3<f32>(rune_param(0u), rune_param(1u), rune_param(2u)));
    var color = vec4<f32>(0.0);
    for (var n = 0; n < i32(count); n++) {
        // Evenly fan out directions, then stagger the heights and departure times.
        let i = f32(n);
        let side = 2.0 * i / (count - 1.0) - 1.0;
        let lift = fract(0.63 * i + 0.32);
        let delay = 0.12 * fract(0.38 * i);
        let u = max(0.0, (t - delay) / (1.0 - delay));
        let spread = 1.0 - exp(-5.0 * u);
        let sway = sin(i * 2.4 + u * 7.0);
        let at = vec2<f32>(
            84.0 * side * spread + 13.0 * sway * u,
            (30.0 * side * side - 66.0 - 42.0 * lift) * spread + 92.0 * u * u,
        );
        let d = p - reach * at;
        if (dot(d, d) > 100.0 || u <= 0.0) {
            continue;
        }

        // As each petal turns, its narrow end follows its path and its folded face catches the light.
        let turn = side * 1.5 + sway * 0.7 + (fract(0.79 * i) - 0.5) * 9.0 * u;
        let axis = vec2<f32>(cos(turn), sin(turn));
        let tip = cos(1.7 * i + u * 7.0);
        let width = 0.34 + 0.66 * abs(tip);
        let radius = (5.0 + 3.2 * fract(i * 0.41 + 0.6)) * mix(0.8, 1.0, reach);
        let q = vec2<f32>(dot(d, axis) / width, dot(d, vec2<f32>(-axis.y, axis.x))) / radius;
        // A tapered oval with a small V cut out of its broad end.
        let x = abs(q.x) / max(0.35, 0.68 - q.y * 0.22);
        let edge = max(length(vec2<f32>(x, q.y)) - 1.0, -q.y - 0.6 - 1.5 * abs(q.x));
        let cover = clamp(0.5 - edge * radius * width * u_rune.scale, 0.0, 1.0);
        let alpha = cover * smoothstep(0.0, 0.07, u) * (1.0 - smoothstep(0.55 + 0.16 * lift, 1.0, u));
        if (alpha > color.a) {
            let fold = smoothstep(-0.15, 0.15, q.x) * tip;
            let light = clamp(0.53 - 0.27 * q.y + 0.17 * fold - 0.18 * x, 0.0, 0.93);
            color = vec4<f32>(mix(pink, vec3<f32>(1.0, 0.96, 0.93), light), alpha);
        }
    }
    return rune_from_srgb(vec4<f32>(color.rgb, color.a * rune_param(3u)));
}
