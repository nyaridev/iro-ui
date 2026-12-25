// What every iro shader starts with (web/src/effects/noise.ts): the noise the web's effects are made of, and how colors
// lay over each other. Colors are worked in sRGB, premultiplied, as the web's shaders work them.

const PI: f32 = 3.14159265;

fn sat(x: f32) -> f32 {
    return clamp(x, 0.0, 1.0);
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

/// A premultiplied sRGB color, as Rune blends it.
fn shown(color: vec4<f32>) -> vec4<f32> {
    let a = clamp(color.a, 0.0, 1.0);
    if (a <= 0.0) {
        return vec4<f32>(0.0);
    }
    return rune_from_srgb(vec4<f32>(clamp(color.rgb / a, vec3<f32>(0.0), vec3<f32>(1.0)), a));
}
