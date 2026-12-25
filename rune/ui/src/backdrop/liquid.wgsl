// The flowing "liquid" background (web/src/effects/backdrop/liquid.ts): noise folded into itself twice, blending four
// colors, with light on the folds as on satin.
//
// Params as head.wgsl gives them: the background is the first color and the layer's three colors the others, 27 its
// strength.

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let size = u_rune.size;
    let px = in.uv * size;
    let a_color = bg();
    let uv = vec2<f32>(px.x, size.y - px.y) / size.y * 1.15;
    let t = now() * 0.05;
    // Noise moved by noise moved by noise: it pours and folds instead of drifting.
    let q = vec2<f32>(fbm(uv + vec2<f32>(0.0, t), 3), fbm(uv + vec2<f32>(5.2, 1.3) - t, 3));
    let r = vec2<f32>(
        fbm(uv + 1.9 * q + vec2<f32>(1.7, 9.2) + 0.7 * t, 3),
        fbm(uv + 1.9 * q + vec2<f32>(8.3, 2.8) - 0.6 * t, 3),
    );
    let p = uv * 0.8 + 2.1 * r;
    let f = fbm(p, 2);
    // How the surface tilts toward the light, up and to the left.
    let tilt = (fbm(p + vec2<f32>(0.045, -0.06), 2) - f) * -9.0;
    var color = mix(a_color, tint(1u), smoothstep(-0.45, 0.2, f));
    color = mix(color, tint(2u), smoothstep(0.06, 0.42, length(q)) * 0.8);
    color = mix(color, tint(3u), smoothstep(0.02, 0.32, r.x) * 0.7);
    // Satin: a wide soft shine on what faces the light, shade on what turns from it.
    let shine = smoothstep(0.0, 0.8, tilt);
    let shade = smoothstep(0.0, -0.8, tilt);
    color += (color - a_color * 0.5) * 1.2 * dark() * shine * shine;
    color = mix(color, vec3<f32>(1.0), (1.0 - dark()) * 0.5 * shine * shine);
    color = mix(color, a_color * mix(0.97, 0.75, dark()), 0.4 * shade);
    color = mix(a_color, color, rune_param(27u));
    let grain = random(vec2<i32>(in.pos.xy));
    return shown(vec4<f32>(clamp(color + (grain.x - grain.y) / 255.0, vec3<f32>(0.0), vec3<f32>(1.0)), 1.0));
}
