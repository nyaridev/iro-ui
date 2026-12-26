// A ray that misses the painted area falls back to the local color. Work in linear light
// and restore the original coverage once, so the colored fringes stay inside the silhouette.
fn ray(uv: vec2<f32>, offset: f32, base: vec3<f32>) -> vec3<f32> {
    let inset = 0.5 / (u_rune.size.x * u_rune.scale);
    let x = clamp(uv.x + offset / u_rune.size.x, inset, 1.0 - inset);
    let tap = rune_sample(vec2<f32>(x, uv.y));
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
    let x = fract((in.uv.x - 0.5) * u_rune.size.x / width + 0.5) * 2.0 - 1.0;
    let edge = abs(x);
    let slope = x * (0.78 + 0.22 * x * x) * (1.0 - smoothstep(0.72, 1.0, edge));
    let offset = -0.5 * width * power * slope;
    var light = ray(in.uv, offset, base);
    if (dispersion > 0.0) {
        let fringe = clamp(offset * 0.42, -4.0, 4.0) * dispersion;
        light.r = ray(in.uv, offset - fringe, base).r;
        light.b = ray(in.uv, offset + fringe, base).b;
    }

    // A broad reflection and a thin glint face the light. The opposite side falls into shade.
    let pixel = 2.0 / (width * u_rune.scale);
    let spread = max(0.105, pixel);
    let glint = (1.0 - smoothstep(0.0, spread, abs(x + 0.74))) * (0.105 / spread);
    let shine = 1.0 - smoothstep(0.0, 0.54, abs(x + 0.43));
    let shade = smoothstep(0.0, 0.91, x) * (1.0 - smoothstep(0.82, 1.0, edge));
    let valley = smoothstep(1.0 - max(0.14, pixel), 1.0, edge);
    light *= 1.0 - power * (0.23 * shade + 0.38 * valley);
    let reflected = power * (0.085 * shine + 0.31 * glint) * (1.0 - 0.38 * in.uv.y);
    light = mix(light, vec3<f32>(1.0), reflected);
    return vec4<f32>(source.a * light, source.a);
}
