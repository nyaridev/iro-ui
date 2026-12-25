// What every window effect's shader has after `noise.wgsl` (web/src/effects/window/glsl.ts): the window's picture, the
// look's colors and the effect's place. The shader runs on a holder `room` larger than the window on each side, so what
// flies off has somewhere to go; `px` runs in points from the window's corner. Each effect gives
// `fn effect(px: vec2<f32>) -> vec4<f32>`, a premultiplied sRGB color.
//
// The web works out its uniforms in JavaScript every frame; here each effect works them out from `progress()` instead,
// so only that changes while it plays.
//
// Params: 0-3 the background, 4-7 the text color, 8-11 the accent, 12-15 the spark color, 16-19 the second glow, 20-23
// the effect's own color (all linear), 24 how far it has played (0-1), 25-28 the room on the left, top, right and
// bottom, 29 the window's corner radius, 30 1 on a dark look, 31 1 in full motion, 32 a new number every time it plays,
// 33 1 opening, 34 how long it plays in seconds (at speed 1), 36-63 its own.

fn param3(at: u32) -> vec3<f32> {
    return rune_linear_to_srgb(vec3<f32>(rune_param(at), rune_param(at + 1u), rune_param(at + 2u)));
}

fn bg() -> vec3<f32> {
    return param3(0u);
}

fn fg() -> vec3<f32> {
    return param3(4u);
}

fn accent() -> vec3<f32> {
    return param3(8u);
}

fn spark() -> vec3<f32> {
    return param3(12u);
}

fn glow2() -> vec3<f32> {
    return param3(16u);
}

/// The effect's own color: the ink, the beam.
fn tinted() -> vec3<f32> {
    return param3(20u);
}

fn progress() -> f32 {
    return rune_param(24u);
}

/// The room past the window: left, top, right and bottom.
fn room() -> vec4<f32> {
    return vec4<f32>(rune_param(25u), rune_param(26u), rune_param(27u), rune_param(28u));
}

/// The window's size.
fn window_size() -> vec2<f32> {
    let r = room();
    return u_rune.size - vec2<f32>(r.x + r.z, r.y + r.w);
}

fn corner() -> f32 {
    return min(rune_param(29u), min(window_size().x, window_size().y) * 0.5);
}

fn dark() -> f32 {
    return rune_param(30u);
}

fn full() -> f32 {
    return rune_param(31u);
}

fn seed() -> f32 {
    return rune_param(32u);
}

fn opening() -> bool {
    return rune_param(33u) > 0.5;
}

/// How long it plays, in seconds, at speed 1: for the clocks the web's effects keep.
fn duration() -> f32 {
    return rune_param(34u);
}

/// The effect's own param `k`.
fn own(k: u32) -> f32 {
    return rune_param(36u + k);
}

/// Points per window point on the screen, for edges a pixel wide.
fn ratio() -> f32 {
    return u_rune.scale;
}

fn between(a: f32, b: f32, x: f32) -> f32 {
    return sat((x - a) / (b - a));
}

/// The web's `smooth(a, b, t)`, for its timings.
fn eased(a: f32, b: f32, t: f32) -> f32 {
    let x = sat((t - a) / (b - a));
    return x * x * (3.0 - 2.0 * x);
}

/// Slow at both ends, with no jolt where it starts or stops.
fn glide(t: f32) -> f32 {
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

/// The window's picture at px; clear beyond the holder.
fn picture(px: vec2<f32>) -> vec4<f32> {
    let r = room();
    let c = rune_to_srgb(rune_sample((px + r.xy) / u_rune.size));
    return vec4<f32>(c.rgb * c.a, c.a);
}

/// The same, softer by `level` (0 the picture itself, 1 a copy half its size…).
/// shortcut: the web reads a smaller copy of the picture, and Rune's has no smaller copies; nine samples over as wide a
/// patch, weighted to its middle, stand in. Read a mipmap once Rune makes one for a shaded element.
fn picture_soft(px: vec2<f32>, level: f32) -> vec4<f32> {
    if (level <= 0.01) {
        return picture(px);
    }
    let d = 0.35 * exp2(level) / ratio();
    var sum = vec4<f32>(0.0);
    for (var y = -1; y <= 1; y++) {
        for (var x = -1; x <= 1; x++) {
            let weight = f32((2 - abs(x)) * (2 - abs(y)));
            sum += weight * picture(px + vec2<f32>(f32(x), f32(y)) * d);
        }
    }
    return sum / 16.0;
}

/// Points from the window's rounded edge: under zero inside.
fn edge_of(px: vec2<f32>) -> f32 {
    let half_ = window_size() * 0.5;
    let q = abs(px - half_) - half_ + corner();
    return length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0) - corner();
}

/// Light added on top: it brightens what's there, and shows on nothing as itself.
fn lit(under: vec4<f32>, light: vec3<f32>) -> vec4<f32> {
    return vec4<f32>(under.rgb + light, max(under.a, min(max(light.r, max(light.g, light.b)), 1.0)));
}

/// A spark at px (web/src/effects/window/sparks.ts): a streak from `a` to `b`, `girth` thick and glowing `glow` past
/// that, its tail thinner and fainter; premultiplied.
/// shortcut: the web draws hundreds of sparks as instances; Rune has none, so each effect loops over fewer of them in
/// its own shader. Draw them as instances once Rune can.
fn streak(px: vec2<f32>, a: vec2<f32>, b: vec2<f32>, girth: f32, glow: f32, color: vec3<f32>, solid: f32) -> vec4<f32> {
    let way = b - a;
    let along = clamp(dot(px - a, way) / max(dot(way, way), 0.0001), 0.0, 1.0);
    let far = length(px - a - way * along);
    // Thinner than a pixel, it fades instead of breaking up.
    let half_ = girth * 0.5 * mix(0.35, 1.0, along);
    let body = sat((half_ - far) * ratio() + 0.5) * min(half_ * 2.0 * ratio(), 1.0);
    var shine = 0.0;
    if (glow > 0.0) {
        shine = 0.35 * exp(-4.0 * far * far / (glow * glow));
    }
    let alpha = solid * max(body, shine) * mix(0.25, 1.0, along);
    return vec4<f32>(color * alpha, alpha);
}

/// A number from 0 to 1 that's the same for every pixel: the `k`th of spark or shard `i`, this time it plays.
fn chance(i: i32, k: i32) -> f32 {
    return random(vec2<i32>(i * 977 + k * 31, i32(seed()) + k * 7919)).x;
}

fn turned(p: vec2<f32>, angle: f32) -> vec2<f32> {
    let c = cos(angle);
    let s = sin(angle);
    return vec2<f32>(c * p.x - s * p.y, s * p.x + c * p.y);
}
