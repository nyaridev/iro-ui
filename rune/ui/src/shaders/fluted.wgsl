// A ray that misses the painted area falls back to the local color. Work in linear light
// and restore the original coverage once, so the colored fringes stay inside the silhouette.
fn ray(uv: vec2<f32>, offset: vec2<f32>, base: vec3<f32>) -> vec3<f32> {
    let inset = 0.5 / (u_rune.size * u_rune.scale);
    let tap = rune_sample(clamp(uv + offset / u_rune.size, inset, 1.0 - inset));
    return tap.rgb + (1.0 - tap.a) * base;
}

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let source = rune_sample(in.uv);
    if (source.a <= 0.0) { return source; }
    let base = source.rgb / source.a;
    let width = rune_param(0u);
    let power = rune_param(1u);
    let dispersion = rune_param(2u);

    // Sample toward the center of the cylinder. Round off its shoulders so both lenses
    // converge on the same point at a join, even at maximum refraction.
    let across = vec2<f32>(cos(rune_param(3u)), sin(rune_param(3u)));
    let x = fract(dot((in.uv - 0.5) * u_rune.size, across) / width + 0.5) * 2.0 - 1.0;
    let edge = abs(x);
    let slope = x * (0.78 + 0.22 * x * x) * (1.0 - smoothstep(0.72, 1.0, edge));
    let offset = -0.5 * width * power * slope;
    var light = ray(in.uv, offset * across, base);
    if (dispersion > 0.0) {
        let fringe = clamp(offset * 0.42, -4.0, 4.0) * dispersion;
        light.r = ray(in.uv, (offset - fringe) * across, base).r;
        light.b = ray(in.uv, (offset + fringe) * across, base).b;
    }

    // A broad reflection and a thin glint face the light. The opposite side falls into shade.
    let pixel = 2.0 / (width * u_rune.scale);
    let spread = max(0.105, pixel);
    let glint = (1.0 - smoothstep(0.0, spread, abs(x + 0.74))) * (0.105 / spread);
    let shine = 1.0 - smoothstep(0.0, 0.54, abs(x + 0.43));
    let shade = smoothstep(0.0, 0.91, x) * (1.0 - smoothstep(0.82, 1.0, edge));
    let valley = smoothstep(1.0 - max(0.14, pixel), 1.0, edge);
    light *= 1.0 - power * (0.23 * shade + 0.38 * valley);
    let reflected = min(rune_param(4u) * power * (0.085 * shine + 0.31 * glint) * (1.0 - 0.38 * in.uv.y), 1.0);
    light = mix(light, vec3<f32>(1.0), reflected);
    return vec4<f32>(source.a * light, source.a);
}
