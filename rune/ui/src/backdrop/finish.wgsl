// What lies over every backdrop layer (web/src/effects/effects.css, `.iro-backdrop-grain` and `-vignette`): a vignette
// in the sunken color, and film grain that keeps the gradients from banding.
//
// Params as head.wgsl gives them: the sunken color is the layer's first color, and 40 is the grain's strength.

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let size = u_rune.size;
    let px = in.uv * size;
    // `radial-gradient(120% 90% at 50% 40%, transparent 55%, sunken 70%)`.
    let t = length((px - vec2<f32>(0.5, 0.4) * size) / (vec2<f32>(1.2, 0.9) * size));
    let shade = 0.7 * sat((t - 0.55) / 0.45);
    let color = vec4<f32>(tint(1u) * shade, shade);
    // shortcut: the web lays an SVG turbulence over the backdrop in overlay mode, which Rune doesn't blend; fine noise
    // that lightens and darkens a little stands in. Blend it as the web does once Rune has an overlay mode.
    let n = 0.6 * noise(px * 0.9) + 0.4 * noise(px * 1.8 + 7.0);
    let grain = n * rune_param(40u) * 0.18;
    var speck = vec4<f32>(vec3<f32>(grain), grain);
    if (grain < 0.0) {
        speck = vec4<f32>(0.0, 0.0, 0.0, -grain);
    }
    return shown(over(speck, color));
}
