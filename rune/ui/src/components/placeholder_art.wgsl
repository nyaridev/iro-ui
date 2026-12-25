// PlaceholderArt's picture (web/src/components/placeholder-art/art.ts): a linear base, four soft spots of light over it
// and film grain on top, blended as the web's background layers are (`background-blend-mode`), in sRGB.
//
// Params as placeholder_art.rs gives them, every color sRGB and straight: 0-3 the base's start, 4-7 its end, 8 its
// angle in radians; then for each spot, top first, 12 + 8i its x, y and size (shares of the box), 16 + 8i its color.

fn p4(at: u32) -> vec4<f32> {
    return vec4<f32>(rune_param(at), rune_param(at + 1u), rune_param(at + 2u), rune_param(at + 3u));
}

/// `radial-gradient(S% S% at X% Y%, color, transparent 70%)`: the spot's color, and how much of it is there.
fn spot(px: vec2<f32>, size: vec2<f32>, i: u32) -> vec4<f32> {
    let g = p4(12u + 8u * i);
    let c = p4(16u + 8u * i);
    let d = length((px - g.xy * size) / max(g.z * size, vec2<f32>(1e-3)));
    return vec4<f32>(c.rgb, c.a * sat(1.0 - d / 0.7));
}

fn screen(b: vec3<f32>, s: vec3<f32>) -> vec3<f32> {
    return b + s - b * s;
}

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let size = u_rune.size;
    let px = in.uv * size;
    // `linear-gradient(<angle>deg, …)`: along the angle, over the length that reaches both corners.
    let a = rune_param(8u);
    let dir = vec2<f32>(sin(a), -cos(a));
    let span = abs(size.x * sin(a)) + abs(size.y * cos(a));
    let t = sat(dot(px - 0.5 * size, dir) / max(span, 1e-3) + 0.5);
    var color = mix(p4(0u).rgb, p4(4u).rgb, t);
    // The bottom spot lies on the base as it is; the three over it lighten what's under them.
    let low = spot(px, size, 3u);
    color = mix(color, low.rgb, low.a);
    for (var i = 3u; i > 0u; i = i - 1u) {
        let s = spot(px, size, i - 1u);
        color = mix(color, screen(color, s.rgb), s.a);
    }
    // shortcut: the web's grain is an SVG turbulence (white, at half its noise's alpha) laid over in overlay mode; noise
    // of the same fineness stands in, and overlay of white is worked here by hand (twice the dark, all of the light).
    let n = 0.5 + 0.35 * (0.6 * noise(px * 0.85) + 0.4 * noise(px * 1.7 + 13.0));
    let grain = 0.5 * sat(n);
    let lit = select(vec3<f32>(1.0), 2.0 * color, color <= vec3<f32>(0.5));
    color = mix(color, lit, grain);
    return shown(vec4<f32>(color, 1.0));
}
