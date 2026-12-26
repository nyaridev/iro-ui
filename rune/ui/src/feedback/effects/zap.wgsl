// Zap: lightning jumps around the element's edge. A few bolts strike one after another on different stretches of it,
// each jagged, forking away from the edge, and dying out as the next one lands. The first lights the face from its
// edges and jolts it by a point. Smooth motion has one bolt, with no forks and no jolt.
//
// Own params: 0 how many bolts, 1 how far they stray from the edge in points, 2 how many forks, 3 a fork's length,
// 4 how many stretches a bolt strikes.

/// A jagged line, about -1 to 1: straight between random heights, `cells` of them round the lap, so its ends meet.
fn jagged(u: f32, cells: f32, k: i32) -> f32 {
    let at = u * cells;
    let i = i32(floor(at));
    let n = i32(cells);
    let a = random(vec2<i32>(((i % n) + n) % n, k)).x;
    let b = random(vec2<i32>((((i + 1) % n) + n) % n, k)).x;
    return 2.0 * mix(a, b, fract(at)) - 1.0;
}

/// How strong bolt `i` is at `t`: there at once, then dying out.
fn power(i: f32, t: f32) -> f32 {
    let from_ = 0.17 * i;
    let life = between(from_, from_ + 0.48, t);
    return eased(0.0, 0.05, life) * pow(1.0 - life, 1.3);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let first = power(0.0, t);
    let jolt = full() * first * vec2<f32>(sin(t * 90.0), cos(t * 71.0)) * 1.3;
    let at = px + jolt;
    let under = picture(at);
    let edge = edge_of(px);
    let size = window_size();
    let small = min(size.x, size.y);
    let depth = clamp(small * 0.2, 7.0, 46.0);
    if (edge < -depth * 1.6) {
        return under;
    }
    let sd = i32(seed()) * 13;
    let lap = 4.0 * lap_quarter();
    let u = lap_at(px - size * 0.5);
    let stray = own(1u);
    let scale = clamp(pow(small / 70.0, 0.3), 0.8, 1.45);

    // How near the nearest bolt is, and how much light they all throw here.
    var core = 0.0;
    var halo = 0.0;
    for (var k = 0; k < i32(own(0u)); k++) {
        let much = power(f32(k), t);
        if (much <= 0.0) {
            continue;
        }
        // Each bolt jumps to a new shape a few times as it dies.
        let shape = sd + k * 101 + i32(floor(t * 16.0)) * 7;
        let zig = 0.62 * jagged(u, max(round(lap / 34.0), 5.0), shape) + 0.28 * jagged(u, max(round(lap / 13.0), 9.0), shape + 1)
            + 0.14 * jagged(u, max(round(lap / 5.0), 15.0), shape + 2);
        // Each strikes along its stretches of the edge, leaving it and landing on it again.
        var there = 0.0;
        for (var j = 0; j < i32(own(4u)); j++) {
            let half_ = (0.055 + 0.075 * chance(k * 2 + j, 7)) * (1.0 + 0.6 * (1.0 - full()));
            let way = u - fract(chance(k, 6) + f32(j) / own(4u) + 0.14 * chance(k * 2 + j, 8));
            there = max(there, sat(1.0 - abs(way - round(way)) / half_));
        }
        let arch = sqrt(there);
        let off = abs(edge - stray * arch * (zig + 0.45));
        there = smoothstep(0.0, 0.35, there);
        core = max(core, much * there * sat((scale * mix(0.35, 1.15, there * much) - off) * ratio() * 0.7 + 0.5));
        halo += much * there * (0.6 * exp(-off / (2.4 * scale)) + 0.3 * exp(-off / (7.5 * scale)));
    }
    // Forks: short bolts that leave the edge outward.
    for (var k = 0; k < i32(own(2u)); k++) {
        let much = power(f32(k % i32(own(0u))), t);
        if (much <= 0.02 || edge < 0.0) {
            continue;
        }
        var way = u - chance(k, 3);
        way = (way - round(way)) * lap;
        let long = own(3u) * mix(0.55, 1.0, chance(k, 4));
        let out_ = edge / long;
        if (out_ > 1.0 || abs(way) > long * 1.6) {
            continue;
        }
        let lean = (chance(k, 5) - 0.5) * 1.7 * long;
        let kinks = 0.24 * long * jagged(sat(out_), 5.0, sd + k * 29 + i32(floor(t * 16.0))) * sat(out_ * 4.0);
        let off = abs(way - lean * out_ - kinks) * 0.75;
        let thin = pow(1.0 - out_, 0.7);
        core = max(core, much * thin * sat((scale * 0.8 * thin - off) * ratio() * 0.7 + 0.5));
        halo += much * thin * 0.4 * exp(-off / (2.6 * scale));
    }

    let pale = pale_of(under);
    let hue = tinted();
    let light = mix(hue, vec3<f32>(1.0), 0.22 * (1.0 - pale));
    var color = under;
    // The first bolt lights the face from all four sides at once, so no crease runs in from the corners.
    let sides = exp(-at / (0.36 * depth)) + exp((at - size) / (0.36 * depth));
    let face = 1.0 - (1.0 - sat(sides.x)) * (1.0 - sat(sides.y));
    color = shine(color, light, 0.42 * first * face * sat(0.5 - edge_of(at) * ratio()), pale);
    // The room ends 34 points out, and so does all the light. Inside it ends before the middle, where the sides meet.
    let deep = min(depth * 1.6, small * 0.42);
    color = shine(color, light, halo * (1.0 - eased(16.0, 32.0, edge)) * (1.0 - eased(0.25 * deep, deep, -edge)), pale);
    // White-hot where that shows; on a light page the bolt is its own color with a pale heart.
    let hot = mix(vec3<f32>(1.0), mix(hue, vec3<f32>(0.0), 0.12), pale);
    return over(vec4<f32>(hot, 1.0) * sat(core * 1.5), color);
}
