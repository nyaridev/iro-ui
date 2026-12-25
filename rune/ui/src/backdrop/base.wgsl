// The backdrop's ground (web/src/effects/effects.css, `.iro-backdrop` and `.iro-backdrop-glows`): the background and
// three soft glows over it, each falling off as light does, fast and then slowly, so none ends in a line. The glows are
// drawn on a box 20% past each side, as the web's are.
//
// Params as head.wgsl gives them: the glows' three colors are the layer's colors, and 41 is their strength, 0 to 1.

/// A glow's ellipse `radii` big at `at`, both in shares of the glows' box, at `peak` in its middle.
fn glow(px: vec2<f32>, size: vec2<f32>, at: vec2<f32>, radii: vec2<f32>, color: vec3<f32>, peak: f32) -> vec4<f32> {
    let box = size * 1.4;
    let middle = -0.2 * size + at * box;
    let t = length((px - middle) / (radii * box));
    var share = 0.0;
    if (t < 0.18) {
        share = mix(1.0, 0.86, t / 0.18);
    } else if (t < 0.36) {
        share = mix(0.86, 0.58, (t - 0.18) / 0.18);
    } else if (t < 0.54) {
        share = mix(0.58, 0.29, (t - 0.36) / 0.18);
    } else if (t < 0.74) {
        share = mix(0.29, 0.1, (t - 0.54) / 0.2);
    } else if (t < 1.0) {
        share = mix(0.1, 0.0, (t - 0.74) / 0.26);
    }
    let a = peak * share;
    return vec4<f32>(color * a, a);
}

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let size = u_rune.size;
    let px = in.uv * size;
    let strength = rune_param(41u);
    var color = vec4<f32>(bg(), 1.0);
    color = over(glow(px, size, vec2<f32>(0.92, 0.08), vec2<f32>(0.36, 0.31), tint(3u), strength * 0.45), color);
    color = over(glow(px, size, vec2<f32>(0.88, 0.92), vec2<f32>(0.46, 0.41), tint(2u), strength * 0.65), color);
    color = over(glow(px, size, vec2<f32>(0.18, 0.12), vec2<f32>(0.5, 0.44), tint(1u), strength), color);
    return shown(color);
}
