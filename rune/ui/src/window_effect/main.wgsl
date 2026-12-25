// Draws a window effect over its holder (web/src/effects/window/glsl.ts, `MAIN`).

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let px = in.uv * u_rune.size - room().xy;
    var color = max(effect(px), vec4<f32>(0.0));
    color.a = min(color.a, 1.0);
    // A premultiplied color never outshines its alpha: what's brighter than white stays white.
    return shown(vec4<f32>(min(color.rgb, vec3<f32>(color.a)), color.a));
}
