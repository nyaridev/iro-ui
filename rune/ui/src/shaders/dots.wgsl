// Clean's field of dots over a whole box (`--clean-dots` under a `radial-gradient(ellipse, transparent, black)` mask):
// one every step, on the middle across and half a step down from the top, clear in the middle and strongest in the
// corners. Drawn at the box's own size, so it holds to a box being resized.
//
// Params: 0-3 the ink (linear), 4 the step in points, 5 where the fade starts, as a share of the way to the corners.

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let size = max(u_rune.size, vec2<f32>(1.0));
    let px = in.uv * size;
    let gap = rune_param(4u);
    let from_dot = vec2<f32>(px.x - 0.5 * size.x, px.y - 0.5 * gap);
    let d = length(from_dot - gap * round(from_dot / gap));
    // A dot 1.15 across from its middle, its edge a third of a point soft or one device pixel, whichever is more.
    let soft = max(0.3, 1.0 / max(u_rune.scale, 0.1));
    let dot = clamp((1.15 - d) / soft + 0.5, 0.0, 1.0);
    let far = length((px - 0.5 * size) / (0.5 * size)) / sqrt(2.0);
    let clear = rune_param(5u);
    let fade = clamp((far - clear) / max(1.0 - clear, 1e-3), 0.0, 1.0);
    let ink = rune_linear_to_srgb(vec3<f32>(rune_param(0u), rune_param(1u), rune_param(2u)));
    return rune_from_srgb(vec4<f32>(ink, rune_param(3u) * dot * fade));
}
