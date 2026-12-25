// The contour lines layer (web/src/effects/backdrop/glsl/contours.ts): the lines of a slowly shifting map's heights,
// every fifth one bolder, each sheet of the stack a little fuller the higher it is and in the shadow of the next. Where
// lines crowd they blend into the tone they'd average to. Settings: density, scale, width.

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let density = setting(0u);
    let scale_ = setting(1u);
    let width_ = setting(2u);
    let scale = u_rune.scale;
    let p = px / (250.0 * scale_);
    let t = now() * 0.012;
    let warp = vec2<f32>(noise(p * 0.7 + vec2<f32>(t, 0.0)), noise(p * 0.7 + vec2<f32>(3.1, -t)));
    let h = fbm(p + warp * 0.45 + vec2<f32>(-t * 0.5, t * 0.3), 4);
    let levels = (h + 1.0) * 17.0 * density;
    // Distance to the nearest contour, in device pixels.
    let spacing = max(length(vec2<f32>(dpdx(levels), dpdy(levels))), 1e-4);
    let step_ = fract(levels);
    let dist = min(step_, 1.0 - step_) / spacing;
    let major = 1.0 - step(0.5, gmod(floor(levels + 0.5), 5.0));
    let width = mix(0.45, 0.85, major) * width_ * scale;
    var line = 1.0 - smoothstep(width - 0.6, width + 0.6, dist);
    // On a hilltop too flat to have one, a line would be a blot.
    line *= smoothstep(0.0015, 0.006, spacing * scale);
    // Where lines crowd under about three pixels apart, each would shimmer; they blend into the tone they'd average to
    // instead, so none drops out.
    let crowd = smoothstep(0.3, 0.6, spacing);
    line = mix(line, min(2.0 * width * spacing, 1.0), crowd);
    let glow = exp(-dist * dist / (24.0 * scale * scale)) * major * dark() * 0.12 * (1.0 - crowd);

    var tinted = mix(tint(1u), tint(2u), (1.0 - smoothstep(-0.35, 0.0, h)) * 0.6);
    tinted = mix(tinted, tint(3u), smoothstep(0.12, 0.45, h) * 0.55);
    let a = min(line * mix(0.24, 0.55, mix(major, 0.2, crowd)) + glow, 1.0);
    let color = vec4<f32>(mix(tinted, vec3<f32>(1.0), dark() * 0.15) * a, a);

    // Each sheet of the stack: a little fuller the higher it is, in the shadow of the next at its uphill side.
    let sheet = floor(levels) / (17.0 * density) - 1.0;
    let wash = smoothstep(-0.4, 0.55, sheet) * mix(0.09, 0.13, dark());
    let shadow = exp(-(1.0 - step_) / spacing / (5.0 * scale)) * mix(0.07, 0.3, dark()) * (1.0 - crowd)
        * smoothstep(0.004, 0.012, spacing * scale);
    let stack = over(vec4<f32>(0.0, 0.0, 0.0, shadow), vec4<f32>(tinted * wash, wash));
    return over(color, stack);
}
