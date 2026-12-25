// The mesh gradient layer (web/src/effects/backdrop/glsl/mesh.ts): four color points (the three colors and a blend of
// the first two) drift on slow loops over the background, and each pixel blends them smoothly by distance, in Oklab
// so no blend turns muddy, through a gentle noise warp; long folds of light run across it, as on hanging silk. Opaque:
// it replaces the background. Settings: scale.

fn to_oklab(c0: vec3<f32>) -> vec3<f32> {
    let c = pow(c0, vec3<f32>(2.2));
    var lms = mat3x3<f32>(0.4122, 0.2119, 0.0883, 0.5363, 0.6807, 0.2817, 0.0514, 0.1074, 0.6300) * c;
    lms = pow(max(lms, vec3<f32>(0.0)), vec3<f32>(1.0 / 3.0));
    return mat3x3<f32>(0.2105, 1.9780, 0.0259, 0.7936, -2.4286, 0.7828, -0.0041, 0.4506, -0.8087) * lms;
}

fn from_oklab(lab: vec3<f32>) -> vec3<f32> {
    var lms = mat3x3<f32>(1.0, 1.0, 1.0, 0.3963, -0.1056, -0.0895, 0.2158, -0.0639, -1.2915) * lab;
    lms = lms * lms * lms;
    let c = mat3x3<f32>(4.0767, -1.2684, -0.0042, -3.3077, 2.6098, -0.7034, 0.2310, -0.3413, 1.7076) * lms;
    return pow(clamp(c, vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
}

/// How much of a point shows at squared distance d2: wide and soft, so the colors meet in long gradients.
fn mesh_weight(d2: f32, reach: f32) -> f32 {
    let scale = setting(0u);
    return exp(-d2 / (reach * scale * scale));
}

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let scale = setting(0u);
    let c1 = tint(1u);
    let c2 = tint(2u);
    let c3 = tint(3u);
    let back = bg();
    let aspect = size.x / size.y;
    var p = px / size;
    p.x *= aspect;
    let t = now() * 0.06;
    let n = p / scale;
    let warp = vec2<f32>(fbm(n * 0.9 + vec2<f32>(t, -t * 0.7), 2), fbm(n * 0.9 + vec2<f32>(-t * 0.8, t) + 5.2, 2));
    p += warp * 0.3 * scale;
    let a = vec2<f32>(aspect * (0.18 + 0.16 * sin(t * 1.10)), 0.20 + 0.14 * cos(t * 0.90));
    let b = vec2<f32>(aspect * (0.84 + 0.12 * cos(t * 0.80 + 1.3)), 0.82 + 0.12 * sin(t * 1.20 + 0.4));
    let c = vec2<f32>(aspect * (0.82 + 0.14 * sin(t * 0.70 + 2.1)), 0.16 + 0.12 * cos(t * 1.00 + 2.7));
    let d = vec2<f32>(aspect * (0.20 + 0.14 * cos(t * 0.95 + 4.0)), 0.86 + 0.10 * sin(t * 0.75 + 1.9));
    let wa = mesh_weight(dot(p - a, p - a), 0.22);
    let wb = mesh_weight(dot(p - b, p - b), 0.2);
    let wc = mesh_weight(dot(p - c, p - c), 0.04);
    let wd = mesh_weight(dot(p - d, p - d), 0.16);
    // The background carries a steady share, so the colors float in it instead of filling every corner.
    let strength = mix(0.5, 0.66, dark());
    var lab = to_oklab(back) * 0.42;
    lab += to_oklab(mix(back, c1, strength)) * wa;
    lab += to_oklab(mix(back, c2, strength * 0.85)) * wb;
    lab += to_oklab(mix(back, mix(c1, c2, 0.5), strength * 0.7)) * wd;
    lab /= 0.42 + wa + wb + wd;
    // Folds of silk: long ridges that bend with the warp, bright on the side to the light and falling off past the top.
    let run = dot(n, vec2<f32>(0.85, 1.25)) * 6.4 + 6.4 * fbm(n * 0.75 + warp * 0.8 + vec2<f32>(t * 0.5, -t * 0.3), 2) + t;
    let ridge = 0.5 + 0.5 * sin(run + 0.55 * sin(run));
    let fine = 0.5 + 0.5 * sin(run * 2.7 + 6.0 * warp.x + 1.3);
    let fold = 0.72 * ridge * ridge + 0.28 * fine * ridge - 0.36;
    lab.x *= 1.0 + mix(0.06, 0.34, dark()) * fold;
    var color = from_oklab(lab);
    // The third color is often a warm one, which turns olive mixed into blues: it's a light on the silk instead, and
    // keeps its own color.
    let lamp = wc * (0.75 + 0.5 * fold);
    let shine = mix(c3, vec3<f32>(1.0), 0.5) * 0.5 * lamp;
    color = mix(mix(color, c3, 0.42 * lamp), 1.0 - (1.0 - color) * (1.0 - shine), dark());
    return vec4<f32>(color, 1.0);
}
