// The gradient of each wave bends the light ray. Its second derivatives stretch a patch of
// sunlight along the wave direction. Pack the symmetric stretch matrix as xx, xy, yy.
fn wave(p: vec2<f32>, k: vec2<f32>, phase: f32, power: f32) -> vec3<f32> {
    let curve = cos(dot(p, k) + phase) * (power / dot(k, k));
    return vec3<f32>(k.x * k.x, k.x * k.y, k.y * k.y) * curve;
}

fn pool(p: vec2<f32>, t: f32, focus: f32) -> vec2<f32> {
    var m = wave(p, vec2<f32>(2.7, 0.6), t * 1.24, 0.52)
          + wave(p, vec2<f32>(1.4, -2.6), t * 0.96, 0.54)
          + wave(p, vec2<f32>(0.6, 3.8), t * 0.75, 0.46)
          + wave(p, vec2<f32>(4.5, -2.5), -t * 1.6, 0.37)
          + wave(p, vec2<f32>(3.7, 4.6), t * 1.8, 0.32)
          + wave(p, vec2<f32>(-6.5, 1.2), t * 1.45, 0.20);
    m += vec3<f32>(0.53, 0.0, 0.53);
    // Folds focus light where the projected area approaches zero. The finite size of
    // the sun softens the bright line into a wider halo.
    let area = abs(m.x * m.z - m.y * m.y);
    let sharp = area * (16.0 + 20.0 * focus);
    return vec2<f32>(1.0 / (1.0 + sharp * sharp), 1.0 / (1.0 + area * 7.0));
}

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let uv = px / size;
    let t = now() * 0.43;
    let focus = setting(1u);
    let q = (px - 0.5 * size) / (69.0 * setting(0u));
    let swell = sin(q.yx * vec2<f32>(1.3, 0.78) + vec2<f32>(t * 0.56, -t * 0.63));
    let p = vec2<f32>(q.x, q.y * 1.32) + 0.46 * swell
        + 0.12 * sin(q.yx * 3.28 + swell - t * 0.8);
    let rays = pool(p, t, focus);
    let depth = smoothstep(0.0, 1.3, uv.y * 0.62 + uv.x * 0.74 + 0.13 * swell.x + 0.07 * swell.y);
    let shaft = pow(sat(1.0 - abs(uv.x - uv.y * 0.37 - 0.21 + 0.055 * swell.y)), 5.0);
    let near = mix(vec3<f32>(0.47, 0.91, 0.85), vec3<f32>(0.04, 0.48, 0.57), dark());
    let far = mix(vec3<f32>(0.04, 0.42, 0.79), vec3<f32>(0.012, 0.06, 0.21), dark());
    let water = mix(near, far, depth);
    let bed = mix(water, tint(2u), 0.075) + vec3<f32>(0.16, 0.12, 0.08) * shaft;
    let light = (0.36 * rays.y + 0.58 * rays.x) * (0.57 + 0.43 * focus) * (1.0 - 0.63 * depth);
    let beam = mix(vec3<f32>(1.0, 1.0, 0.94), vec3<f32>(0.52, 0.96, 1.0), dark());
    let a = 0.91;
    return vec4<f32>(mix(bed, beam, sat(light)) * a, a);
}
