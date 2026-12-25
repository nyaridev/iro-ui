// Draws one layer over its whole element, at its strength, with two random numbers a pixel, one less the other, to
// keep the long gradients from banding (web/src/effects/backdrop/layers.ts).

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let size = u_rune.size;
    let px = in.uv * size;
    var color = tone(layer(px, size), rune_param(27u));
    let grain = random(vec2<i32>(in.pos.xy));
    color = vec4<f32>(color.rgb + (grain.x - grain.y) / 255.0 * color.a, color.a);
    return shown(color);
}
