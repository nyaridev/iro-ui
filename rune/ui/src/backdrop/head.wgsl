// What every backdrop shader has after `noise.wgsl` (web/src/effects/backdrop/layers.ts): the uniforms the Rust side
// gives in one order, and a layer's strength.
//
// Params: 0-3 the background, 4-7 the text color, 8-11 the muted text color, 12-23 the layer's three colors (all
// linear), 24 its clock where it started, 25 how fast its clock runs, 26 1 on a dark look, 27 its strength, 28-30 the
// pointer (x and y in points from the corner, and how lit, 0-1), 32-33 the pointer's drift, 34-39 its own settings in
// the order it lists them, 40 the grain's strength, 41 the glows' strength.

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

/// A layer's color at a multiple of its strength, still a valid premultiplied color.
fn tone(color: vec4<f32>, amount: f32) -> vec4<f32> {
    let c = color * amount;
    let a = min(c.a, 1.0);
    return vec4<f32>(min(c.rgb, vec3<f32>(a)), a);
}

