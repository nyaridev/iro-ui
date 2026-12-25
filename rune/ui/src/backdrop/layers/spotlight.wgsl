// The spotlight layer (web/src/effects/backdrop/glsl/spotlight.ts): a soft light that follows the pointer, stretched a
// little the way it moves, with threads of light where two slow waves cross and specks of dust drifting up through it.
// Nothing shows while the pointer is away. Settings: size, specks.

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let spot_size = setting(0u);
    let specks = setting(1u);
    let lit_at = pointer();
    let on = lit_at.z;
    if (on < 0.002) {
        return vec4<f32>(0.0);
    }
    let time = now();
    var d = (px - lit_at.xy) / spot_size;
    let moving = drift();
    let speed = length(moving);
    if (speed > 1.0) {
        let way = moving / speed;
        let along = dot(d, way);
        d = d - way * along + way * along / (1.0 + min(speed / 1400.0, 0.7));
    }
    let r2 = dot(d, d);
    let core = exp(-r2 / 3200.0);
    // Falls off quickly at first and slowly after, as light does.
    let halo = 0.6 * exp(-r2 / 17000.0) + 0.4 * exp(-r2 / 52000.0);

    let q = px / 210.0;
    let flow = vec2<f32>(noise(q + vec2<f32>(time * 0.06, -time * 0.04)), noise(q * 1.3 - vec2<f32>(time * 0.05, 0.0) + 3.0));
    var tinted = mix(tint(1u), tint(2u), smoothstep(-0.4, 0.4, flow.x));
    tinted = mix(tinted, tint(3u), smoothstep(0.05, 0.55, flow.y) * 0.35);
    tinted = mix(tinted, vec3<f32>(1.0), core * 0.3 * dark());
    // Where two slow waves cross, their threads of light.
    var net = 1.0 - abs(noise(px / 62.0 + 1.6 * flow + time * 0.07));
    net *= 1.0 - abs(noise(px / 47.0 - 1.3 * flow.yx - time * 0.06 + 8.0));
    // They're light, so on a light background they're where the tint thins out.
    net = pow(net, 7.0) * mix(-0.55, 0.6, dark());

    // Dust: one speck in some 16 px cells, drifting up and twinkling, seen only where the light falls.
    let drifting = px + vec2<f32>(sin(time * 0.3) * 6.0, time * 9.0);
    let cell = vec2<i32>(floor(drifting / 16.0));
    let seed = random(cell);
    let spot = (vec2<f32>(cell) + 0.25 + 0.5 * random(cell + vec2<i32>(500))) * 16.0;
    let speck = step(0.86, seed.x) * exp(-dot(drifting - spot, drifting - spot) / 1.2)
        * (0.5 + 0.5 * sin(time * 2.5 + seed.y * 60.0)) * halo * specks;

    var a = (halo * mix(0.24, 0.34, dark()) * (0.9 + 0.35 * flow.x + net) + core * 0.2) * on;
    let color = tinted * a + mix(tint(3u), vec3<f32>(1.0), 0.6) * speck * mix(0.5, 0.9, dark()) * on;
    a = min(a + speck * 0.5 * on, 1.0);
    return vec4<f32>(min(color, vec3<f32>(a)), a);
}
