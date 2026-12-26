// A soft transition into ground glass. A fixed per-pixel rotation keeps the grain still.
@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let source = rune_sample(in.uv);
    let top = 1.0 - rune_param(4u);
    // A clean line still takes a pixel.
    let band = max(rune_param(4u) * rune_param(7u), 1.0 / (u_rune.size.y * u_rune.scale));
    let coverage = smoothstep(top, top + band, in.uv.y);
    if (coverage <= 0.0 || source.a == 0.0) { return source; }
    let radius = coverage * rune_param(5u);
    var blurred = source;
    if (radius > 0.0) {
        let pixel = floor(in.uv * u_rune.size * u_rune.scale);
        let seed = fract(52.982 * fract(dot(pixel, vec2<f32>(0.06711, 0.005838))));
        let phi = 6.2831853 * seed;
        var dir = vec2<f32>(cos(phi), sin(phi));
        let turn = mat2x2<f32>(-0.73737, 0.67549, -0.67549, -0.73737);
        let inset = vec2<f32>(0.5 / u_rune.scale) / u_rune.size;
        // A golden-angle spiral, with more taps close to the center.
        var sum = vec4<f32>(0.0);
        for (var i = 0; i < 24; i++) {
            let r = (f32(i) + 0.5) / 24.0;
            let uv = in.uv + dir * (r * radius) / u_rune.size;
            sum += rune_sample(clamp(uv, inset, 1.0 - inset));
            dir = turn * dir;
        }
        blurred = sum / 24.0;
    }
    let tint = rune_linear_to_srgb(vec3<f32>(rune_param(0u), rune_param(1u), rune_param(2u)));
    let color = mix(rune_to_srgb(blurred).rgb, tint, rune_param(6u) * coverage);
    return rune_from_srgb(vec4<f32>(color, source.a));
}
