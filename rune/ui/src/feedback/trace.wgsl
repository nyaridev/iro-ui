// One lap from the middle of the left edge. The trail writes a thin line, then the whole rim fades.
// Params 0–11 are the look's cyan, purple and pink. 12–15 are progress, corner, room and full motion.
@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let t = rune_param(12u);
    if (t <= 0.0 || t >= 1.0) { return vec4<f32>(0.0); }
    let full = rune_param(15u);
    let p = (in.uv - 0.5) * u_rune.size;
    let half_size = max(u_rune.size * 0.5 - rune_param(14u), vec2<f32>(0.5));
    let corner = clamp(rune_param(13u), 0.0, min(half_size.x, half_size.y));
    let line_radius = corner + 1.75;
    let straight = half_size - corner;
    let d = abs(p) - straight;
    let dist = abs(length(max(d, vec2<f32>(0.0))) + min(max(d.x, d.y), 0.0) - line_radius);
    if (dist >= 7.5) { return vec4<f32>(0.0); }

    // Measure arc length in one quadrant, then unfold clockwise. Only the corners need an angle.
    let quarter = straight.x + straight.y + 1.57079633 * line_radius;
    var along = select(quarter - abs(p.y), abs(p.x), d.y >= d.x);
    if (d.x > 0.0 && d.y > 0.0) {
        along = straight.x + line_radius * atan2(d.x, d.y);
    }
    if (p.y > 0.0) { along = 2.0 * quarter - along; }
    if (p.x < 0.0) { along = -along; }
    let perimeter = 4.0 * quarter;
    let u = fract(along / perimeter + 0.25);
    let head = min(1.0, t / 0.75);
    let behind = head - u;
    let written = smoothstep(-1.0, 1.0, behind * perimeter);
    let tail = 1.0 - smoothstep(0.0, 0.42, behind);
    let settle = smoothstep(0.71, 0.81, t);
    let trail = tail * written * (1.0 - settle);
    let aa = 0.6 / u_rune.scale;
    let width = 0.48 + 0.26 * settle + trail * (0.32 + 0.32 * full);
    let core = 1.0 - smoothstep(width - aa, width + aa, dist);
    let rim = core * mix(0.32 * written + 0.68 * trail, 0.84, settle);

    // A small white reflection at the tip, with a broader falloff in the surrounding pigment.
    let dx = (fract(behind + 0.5) - 0.5) * perimeter;
    let tip = exp(-dx * dx * 0.045) * (1.0 - settle);
    let glint = tip * exp(-dist * dist * 0.30);
    let haze = exp(-dist * dist * 0.10) * (0.15 * settle + 0.38 * trail + 0.40 * tip);
    let light = max(rim, glint);
    let alpha = light + (1.0 - light) * haze * (0.50 + 0.50 * full);
    let cyan = vec3<f32>(rune_param(0u), rune_param(1u), rune_param(2u));
    let purple = vec3<f32>(rune_param(4u), rune_param(5u), rune_param(6u));
    let pink = vec3<f32>(rune_param(8u), rune_param(9u), rune_param(10u));
    let pigment = mix(mix(pink, purple, smoothstep(0.0, 0.50, tail)), cyan, smoothstep(0.50, 1.0, tail));
    let color = mix(pigment, mix(purple, cyan, 0.40), settle);
    let reflected = mix(color, vec3<f32>(1.0), glint * (0.50 + 0.42 * full));
    let fade = smoothstep(0.0, 0.045, t) * (1.0 - smoothstep(0.83, 1.0, t));
    return rune_from_srgb(vec4<f32>(rune_linear_to_srgb(reflected), alpha * fade));
}
