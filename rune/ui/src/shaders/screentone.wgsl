// One ink screen, rotated by param 5. Circle area follows local density. Above half tone the
// dots meet and the remaining light gaps turn into diamonds.
@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let source = rune_to_srgb(rune_sample(in.uv));
    if (source.a <= 0.0) { return vec4<f32>(0.0); }
    let period = max(3.0, round(rune_param(0u) * u_rune.scale));
    let px = in.uv * u_rune.size * u_rune.scale;
    let turn = vec2<f32>(cos(rune_param(5u)), sin(rune_param(5u)));
    let screen = 1.41421356 * vec2<f32>(dot(px, turn), dot(px, vec2<f32>(-turn.y, turn.x))) / period;
    let dist = length(fract(screen) - 0.5);
    let light = dot(source.rgb, vec3<f32>(0.2126, 0.7152, 0.0722));
    // Blue versus red includes violet sky and excludes the sunlit edges of clouds.
    let band = rune_param(4u);
    let hue = select(smoothstep(0.015, 0.11, band * (source.b - source.r)), 1.0, band == 0.0);
    let threshold = rune_param(3u);
    let mask = hue * smoothstep(0.06, 0.19, light) * smoothstep(0.0, 0.08, threshold - light);
    let density = smoothstep(0.0, 0.8, threshold - light);
    let radius = 0.47 * sqrt(density);
    let aa = 0.80 / period + 0.24 * rune_param(6u);
    let dot_ink = 1.0 - smoothstep(radius - aa, radius + aa, dist);
    let amount = rune_param(1u) * mask;
    // Warm paper and cool ink pick up pigment from the source, preserving the hue of its shadows.
    let paper = mix(source.rgb, vec3<f32>(1.0, 0.93, 0.88), density * 0.32);
    let own = rune_linear_to_srgb(vec3<f32>(rune_param(8u), rune_param(9u), rune_param(10u)));
    let ink = mix(source.rgb * vec3<f32>(0.32, 0.22, 0.43), own, rune_param(11u));
    let print = mix(paper, ink, dot_ink * smoothstep(0.0, 0.07, density));
    let fade = rune_param(2u);
    let opacity = 1.0 - smoothstep(1.0 - max(fade, 0.00001), 1.0, in.uv.y);
    return rune_from_srgb(vec4<f32>(mix(source.rgb, print, amount), source.a * opacity));
}
