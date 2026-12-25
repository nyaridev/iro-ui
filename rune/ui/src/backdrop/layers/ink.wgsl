// The ink wash layer (web/src/effects/backdrop/glsl/ink.ts): ink on wet paper, in three washes laid one over another.
// Where the paper is wet an edge bleeds away softly; where it has dried the pigment gathers in a dark line. In each wash
// the ink pools and thins, and settles in the paper's grain; a fainter wash of the second color runs beside them. The
// ink is the text color touched with the first color. Settings: scale, coverage.

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let scale = setting(0u);
    let coverage = setting(1u);
    let time = now();
    let p = px / max(size.x, size.y) * 2.0 / scale;
    let t = time * 0.018;
    let fibers = 0.6 * noise(px / vec2<f32>(9.0, 4.0)) + 0.4 * noise(px / 2.7 + 5.0);
    let grain = 0.6 * noise(px / 2.1 + 9.0) + 0.4 * noise(px / 6.5 + 2.0);
    // The waterline breathes, so pools spread and draw back.
    let waterline = mix(0.34, -0.3, coverage) + 0.03 * sin(time * 0.06);
    var clear = 1.0;
    var side = 0.0;
    for (var i = 0; i < 3; i++) {
        let wash_n = f32(i);
        let at = p * (1.0 + 0.35 * wash_n) + wash_n * 7.7;
        let q = vec2<f32>(fbm(at + vec2<f32>(0.0, t), 2), fbm(at + vec2<f32>(5.2, 1.3) - t, 2));
        let f = fbm(at + 1.5 * q + vec2<f32>(1.7, 9.2) + 0.4 * t, 4);
        let wet = smoothstep(-0.25, 0.35, noise(at * 1.4 + 4.0 + 0.6 * q));
        // The ink creeps along fibers, further where it's wet.
        let deep = f + mix(0.018, 0.05, wet) * fibers - waterline - 0.13 * wash_n;
        let body = smoothstep(0.0, mix(0.02, 0.24, wet), deep);
        // Deeper in a pool the pigment thins out again, as a wash does.
        let wash = body * (0.5 - 0.24 * smoothstep(0.08, 0.4, deep));
        let line = (deep - 0.018) / 0.02;
        let dry = (1.0 - wet) * exp(-line * line) * 0.5;
        let bloom = 0.16 * wet * body * smoothstep(0.05, 0.4, q.x + 0.4 * f);
        let density = (wash + dry + bloom) * (1.0 + 0.4 * grain) * mix(0.62, 0.46, dark());
        clear *= 1.0 - sat(density);
        if (i == 0) {
            side = smoothstep(0.02, 0.35, q.y) * (1.0 - body) * mix(0.2, 0.16, dark()) * (1.0 + 0.4 * grain);
        }
    }
    let a = 1.0 - clear;
    let pigment = mix(fg(), tint(1u), 0.28);
    return over(vec4<f32>(pigment * a, a), vec4<f32>(tint(2u) * side, side));
}
