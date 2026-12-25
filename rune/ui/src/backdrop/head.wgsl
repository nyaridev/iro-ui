// What every backdrop shader starts with (web/src/effects/noise.ts and backdrop/layers.ts): the uniforms the Rust side
// gives in one order, the noise every layer is made of, and how layers lay over each other. Colors are worked in
// sRGB, premultiplied, as the web's shaders work them.
//
// Params: 0-3 the background, 4-7 the text color, 8-11 the muted text color, 12-23 the layer's three colors (all
// linear), 24 its clock where it started, 25 how fast its clock runs, 26 1 on a dark look, 27 its strength, 28-30 the
// pointer (x and y in points from the corner, and how lit, 0-1), 32-33 the pointer's drift, 34-39 its own settings in
// the order it lists them, 40 the grain's strength, 41 the glows' strength.

const PI: f32 = 3.14159265;

fn sat(x: f32) -> f32 {
    return clamp(x, 0.0, 1.0);
}

fn param3(at: u32) -> vec3<f32> {
    return rune_linear_to_srgb(vec3<f32>(rune_param(at), rune_param(at + 1u), rune_param(at + 2u)));
}

fn bg() -> vec3<f32> {
    return param3(0u);
}

fn fg() -> vec3<f32> {
    return param3(4u);
}

fn muted() -> vec3<f32> {
    return param3(8u);
}

/// The layer's color `i`, 1 to 3.
fn tint(i: u32) -> vec3<f32> {
    return param3(8u + 4u * i);
}

/// The layer's own clock, in seconds.
fn now() -> f32 {
    return rune_param(24u) + u_rune.time * rune_param(25u);
}

fn dark() -> f32 {
    return rune_param(26u);
}

fn pointer() -> vec4<f32> {
    return vec4<f32>(rune_param(28u), rune_param(29u), rune_param(30u), 0.0);
}

fn drift() -> vec2<f32> {
    return vec2<f32>(rune_param(32u), rune_param(33u));
}

/// The layer's setting `k`, in the order it lists them.
fn setting(k: u32) -> f32 {
    return rune_param(34u + k);
}

/// GLSL's `mod`: what's left after the last whole `b`, the same sign as `b`.
fn gmod(a: f32, b: f32) -> f32 {
    return a - b * floor(a / b);
}

/// Two even random numbers for a whole-number place.
fn random(cell: vec2<i32>) -> vec2<f32> {
    var v = vec2<u32>(cell) * 1664525u + 1013904223u;
    v.x += v.y * 1664525u;
    v.y += v.x * 1664525u;
    v ^= v >> vec2<u32>(16u);
    v.x += v.y * 1664525u;
    v.y += v.x * 1664525u;
    v ^= v >> vec2<u32>(16u);
    return vec2<f32>(v >> vec2<u32>(8u)) / 16777216.0;
}

/// Smooth gradient noise, about -1 to 1.
fn noise(p: vec2<f32>) -> f32 {
    let i = vec2<i32>(floor(p));
    let f = fract(p);
    let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    let a = dot(random(i) * 2.0 - 1.0, f);
    let b = dot(random(i + vec2<i32>(1, 0)) * 2.0 - 1.0, f - vec2<f32>(1.0, 0.0));
    let c = dot(random(i + vec2<i32>(0, 1)) * 2.0 - 1.0, f - vec2<f32>(0.0, 1.0));
    let d = dot(random(i + vec2<i32>(1, 1)) * 2.0 - 1.0, f - vec2<f32>(1.0, 1.0));
    return 1.4 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

/// Noise with finer noise on it, each octave turned so no direction shows. About -1 to 1.
fn fbm(start: vec2<f32>, octaves: i32) -> f32 {
    var p = start;
    var sum = 0.0;
    var share = 0.5;
    for (var i = 0; i < octaves; i++) {
        sum += share * noise(p);
        p = mat2x2<f32>(1.6, 1.2, -1.2, 1.6) * p + 17.3;
        share *= 0.5;
    }
    return sum;
}

fn over(top: vec4<f32>, under: vec4<f32>) -> vec4<f32> {
    return top + under * (1.0 - top.a);
}

/// A layer's color at a multiple of its strength, still a valid premultiplied color.
fn tone(color: vec4<f32>, amount: f32) -> vec4<f32> {
    let c = color * amount;
    let a = min(c.a, 1.0);
    return vec4<f32>(min(c.rgb, vec3<f32>(a)), a);
}

/// A premultiplied sRGB color, as Rune blends it.
fn shown(color: vec4<f32>) -> vec4<f32> {
    let a = clamp(color.a, 0.0, 1.0);
    if (a <= 0.0) {
        return vec4<f32>(0.0);
    }
    return rune_from_srgb(vec4<f32>(clamp(color.rgb / a, vec3<f32>(0.0), vec3<f32>(1.0)), a));
}
