// The black hole (web/src/effects/window/black-hole.ts): the window falls into a hole at its center. Every point of it
// drops in free fall and winds into a spiral, drawn out thin near the hole, where light bends around the edge and what's
// falling lights up as a tilted disk, its far side lifted over the hole. Then the hole closes in a flash. Opening, the
// window flies back out of it. Bits of the window come loose and trail it, each in the picture's color where it was.
// Smooth motion plays a shorter version that turns less, without the bits.

/// From a glow's faint edge to its hottest: the look's colors, then white.
fn embers(t: f32) -> vec3<f32> {
    var color = mix(glow2(), accent(), smoothstep(0.0, 0.4, t));
    color = mix(color, spark(), smoothstep(0.35, 0.75, t));
    return mix(color, vec3<f32>(1.0), smoothstep(0.7, 1.25, t));
}

struct Fall {
    t: f32,
    u: f32,
    fallen: f32,
    hole: f32,
}

/// Where the fall is at `progress`: how far through the fall and the closing, how far it has all fallen, and the
/// hole's radius.
fn fall_at(p: f32, size: vec2<f32>) -> Fall {
    let f = full() > 0.5;
    let open = opening();
    let reach = length(size) / 2.0;
    // How far everything has fallen once the window's corners are in.
    let all = pow(reach, 1.5) * 1.04;
    let most = min(48.0, max(12.0, min(size.x, size.y) * 0.13));
    var falls = select(select(700.0, 1120.0, f), select(460.0, 720.0, f), open);
    var closes = select(select(240.0, 380.0, f), select(60.0, 120.0, f), open);
    let elapsed = select(p, 1.0 - p, open) * (falls + closes);
    let t = sat(elapsed / falls);
    let u = sat((elapsed - falls) / closes);
    let fallen = all * select(pow(t, 2.1), pow(t, 1.7), open);
    let hole = most * eased(0.0, select(0.45, 0.7, open), t) * (1.0 - pow(sat(u / 0.4), 2.0));
    return Fall(t, u, fallen, hole);
}

fn falling(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let reach = length(size) / 2.0;
    let fl = fall_at(progress(), size);
    let wind = select(0.5, 1.15, full() > 0.5);
    let feed = eased(0.04, 0.4, fl.t) * (1.0 - fl.u * fl.u);
    let clock = progress() * duration();
    let flash = select(sat((fl.u - 0.22) / 0.78), 0.0, opening());
    let hole = fl.hole;
    let sd = seed();

    let p = px - size * 0.5;
    let r = max(length(p), 0.001);
    var color = vec4<f32>(0.0);

    if (r > hole) {
        // Light bends around the hole, so what's by it is seen from the far side of where it is.
        let seen = max(r - hole * hole * 0.55 / r, 0.001);
        // Free fall: from rest, r^1.5 shrinks evenly. The winding grows with how many times nearer it came.
        let start = pow(pow(seen, 1.5) + fl.fallen, 2.0 / 3.0);
        let turn = wind * log(start / seen);
        color = picture(size * 0.5 + turned(p, turn) * start / r);
        // Light climbing out from near the hole is dimmed; what's drawn out glows.
        let near = hole / r;
        var rgb = color.rgb * sqrt(max(1.0 - near * 0.92, 0.0));
        rgb += embers(0.55) * color.a * feed * 0.5 * pow(near, 1.6);
        color = vec4<f32>(rgb, color.a);
    }

    if (hole > 0.3) {
        let edge = r / hole;
        // The glow it all stands in.
        let haze = exp(-(edge - 1.0) * 0.85) * step(1.0, edge) * feed;
        color = lit(color, embers(0.2) * haze * mix(0.3, 0.5, dark()));

        // The disk's far side, its light lifted over the hole and a fainter copy under it.
        let q = turned(p, 0.32);
        let beam = 1.0 - 0.62 * q.x / r;
        let lifted = select(0.42, 1.0, q.y < 0.0);
        let halo = exp(-pow((edge - 1.36) / 0.17, 2.0)) * mix(lifted, 1.0, smoothstep(0.3, 0.0, abs(q.y) / r) * 0.5);
        // The thin ring of light that went right round.
        let ring = exp(-pow((edge - 1.06) * hole / 1.1, 2.0));
        var bright = (halo * 0.72 + ring * 0.95) * beam * feed;

        // The disk itself, seen nearly from its edge: streaks that go round faster the nearer they are.
        let e = vec2<f32>(q.x, q.y / 0.2);
        let far = length(e) / hole;
        if (far > 1.4 && far < 7.0) {
            let way = turned(e / hole, clock * 7.0 / pow(far, 1.5));
            let streaks = 0.7 + 0.55 * noise(way * 1.15 + sd) + 0.4 * noise(vec2<f32>(far * 2.6, sd));
            let band = smoothstep(1.4, 1.9, far) * exp(-(far - 1.7) * 0.72) * smoothstep(7.0, 4.5, far);
            // Its near side crosses in front of the hole; its far side is behind.
            let in_front = select(smoothstep(0.98, 1.04, edge), 1.0, q.y > 0.0);
            bright = max(bright, band * streaks * (1.0 - 0.6 * e.x / (far * hole)) * in_front * feed * 1.15);
        }

        let solid = smoothstep(hole + 0.7, hole - 0.7, r);
        color = over(vec4<f32>(0.0, 0.0, 0.0, solid), color);
        let strong = sat(bright * 1.3);
        color = vec4<f32>(embers(bright) * strong, strong) + color * (1.0 - strong * 0.75);
    }

    // The flash as it closes: a point, a flare along the disk, and a ring running out.
    if (flash > 0.0 && flash < 1.0) {
        let fade = (1.0 - flash) * (1.0 - flash);
        let q = turned(p, 0.32);
        let point = (exp(-r / (3.0 + 7.0 * fade)) + 0.25 * exp(-r / (reach * 0.12))) * fade;
        let flare = exp(-abs(q.y) / 1.2) * exp(-abs(q.x) / (reach * 0.26)) * fade * 1.2;
        let out_ = reach * 0.62 * (1.0 - pow(1.0 - flash, 3.0));
        let ring = exp(-pow((r - out_) / (1.0 + 2.0 * flash), 2.0)) * fade * 0.7;
        let light = point * 1.4 + flare + ring;
        let strong = sat(light);
        color = over(vec4<f32>(embers(0.35 + light) * strong, strong), color);
    }
    return color;
}

/// How many bits trail the window here, against the web's 700.
const BITS: i32 = 140;

/// Where a bit that starts `start` out at `angle` is once `gone` has fallen: how far out, and at what angle.
fn bit_at(start: f32, angle: f32, gone: f32, wind: f32) -> vec2<f32> {
    let left = pow(start, 1.5) - gone;
    let r = select(0.0, pow(max(left, 0.0), 2.0 / 3.0), left > 0.0);
    // As `falling` winds it, the other way: from where it was to where it is.
    return vec2<f32>(r, angle - wind * log(max(start, 1.0) / max(r, 1.0)));
}

/// The bits: they fall a little later than the window around them, so they come loose past its torn edge, and they
/// catch up as the hole closes. A light window's bits would be white on white: the accent shows them.
fn bits_at(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let fl = fall_at(progress(), size);
    let wind = select(0.5, 1.15, full() > 0.5);
    var color = vec4<f32>(0.0);
    if (full() < 0.5 || fl.t < 0.02) {
        return color;
    }
    let middle = size * 0.5;
    let mine = length(px - middle);
    // A bound DX12's compiler can't see (the look is never under 0) keeps it from trying to copy the loop out 140
    // times, which stalled the first play.
    for (var i = 0; i < BITS + i32(min(dark(), 0.0)); i++) {
        let start = vec2<f32>(chance(i, 0), chance(i, 1)) * size;
        let out_ = length(start - middle);
        let angle = atan2(start.y - middle.y, start.x - middle.x);
        let late = mix(0.62, 0.97, chance(i, 2));
        let gone = fl.fallen * (late + (1.0 - late) * fl.u);
        let here = bit_at(out_, angle, gone, wind);
        let r = here.x;
        if (r < fl.hole * 1.02 + 1.0 || abs(mine - r) > 30.0) {
            continue;
        }
        // Shown once the window has gone on without it: how far past the window's torn edge it is.
        let under = pow(pow(r, 1.5) + fl.fallen, 2.0 / 3.0);
        let round_ = here.y + wind * log(under / r);
        let past = max(abs(cos(round_) * under) - size.x / 2.0, abs(sin(round_) * under) - size.y / 2.0);
        let loose = sat(past / 14.0) * sat(1.0 - fl.u * 2.4);
        if (loose <= 0.0) {
            continue;
        }
        let was = bit_at(out_, angle, gone * 0.955, wind);
        let at = middle + vec2<f32>(cos(here.y), sin(here.y)) * r;
        let back = middle + vec2<f32>(cos(was.y), sin(was.y)) * was.x;
        let heat = sat(fl.hole * 2.2 / r - 0.45);
        let own_ = picture(start);
        var tint = own_.rgb / max(own_.a, 0.001);
        tint = select(mix(tint, accent(), 0.6), tint, dark() > 0.5);
        tint += (1.0 - tint) * heat * 0.7;
        color = over(streak(px, back, at, mix(0.8, 2.4, chance(i, 3)), 2.5 * heat, tint, loose * 0.95), color);
    }
    return color;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    return over(bits_at(px), falling(px));
}
