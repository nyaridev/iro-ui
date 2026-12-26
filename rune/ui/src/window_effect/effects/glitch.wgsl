// A digital glitch cuts the window out. The picture is sliced into bands of uneven heights that
// shift sideways in jolts, split their red and blue a few points apart and drop out one by one.
// Every choice is a hash of the band and a stepped time, so a reversal retraces the same frames.
// Past the two early returns it has no branches, and its three samples share one color conversion: both keep
// DX12's first compile short.

/// What the hashes are salted with: the holder's size, the same for a close and the open that turns it back.
/// shortcut: `seed()` would vary the glitch per play, but the Lab starts a new round (a new seed) when a play turns
/// back, so a seeded glitch would jump to other bands there; salt with `seed()` once a reversal keeps its round.
fn salt() -> i32 {
    return i32(u_rune.size.x) * 13 + i32(u_rune.size.y) * 7;
}

/// The holder's texel at px as Rune stores it (linear, premultiplied): `picture` without its conversion.
fn texel(px: vec2<f32>) -> vec4<f32> {
    return rune_sample((px + room().xy) / u_rune.size);
}

/// Two numbers from 0 to 1 for band or step `a` at time step `b`, the `k`th draw, salted with `s`: one scalar hash,
/// lighter to compile than `random`, sixteen bits for each.
fn roll(a: i32, b: i32, k: i32, s: i32) -> vec2<f32> {
    var h = (u32(a * 977 + k * 31 + s) * 0x9e3779b1u) ^ (u32(b * 7919 + k * 131) * 0x85ebca77u);
    h = (h ^ (h >> 15u)) * 0x2c1b3c6du;
    h ^= h >> 12u;
    return vec2<f32>(f32(h & 0xffffu), f32(h >> 16u)) / 65536.0;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = select(progress(), 1.0 - progress(), opening());
    if (t <= 0.0) {
        return picture(px);
    }
    if (t >= 1.0) {
        return vec4<f32>(0.0);
    }
    let lively = full() > 0.5;
    let sl = salt();

    // The bands are recut a few times while it plays; the shifts and flashes change on a finer step.
    let layout = i32(floor(t * select(3.0, 5.0, lively)));
    let steps = select(8.0, 14.0, lively);
    let s = i32(floor(t * steps));
    let ts = f32(s) / steps;

    // Rows 40 points tall, each cut once at a hashed height and its taller part cut again: bands of 4 to 36 points.
    let y = px.y + roll(layout, 0, 1, sl).x * 40.0;
    let row = floor(y / 40.0);
    let f = y - row * 40.0;
    let cut = roll(i32(row), layout, 2, sl);
    let c1 = mix(4.0, 36.0, cut.x);
    let upper = f < c1;
    let lo = select(c1, 0.0, upper);
    let hi = select(40.0, c1, upper);
    let again = hi - lo >= 16.0;
    let c2 = mix(lo + 4.0, hi - 4.0, cut.y);
    let first = !again || f < c2;
    let height = select(hi - c2, select(hi - lo, c2 - lo, again), first);
    let band = i32(row) * 4 + select(1, 0, upper) + select(2, 0, first);

    // Each band has its own moment to drop out, the last just before the end.
    let own_ = roll(band, layout, 3, sl);
    let kept = select(0.0, 1.0, t < mix(0.1, 0.96, own_.x));

    // Some steps are jolts: more bands jump, farther, and the colors split wider.
    let jolt = roll(s, 7, 4, sl).x < mix(0.3, 0.7, ts) * select(0.6, 1.0, lively);
    let pick = roll(band, s, 5, sl);
    let reach = select(14.0, 40.0, lively) * (0.08 + 0.92 * pow(ts, 1.3));
    let moving = pick.x < select(0.08, mix(0.35, 0.75, ts), jolt);
    let shift = select((own_.y * 2.0 - 1.0) * reach * 0.2, (pick.y * 2.0 - 1.0) * reach, moving);
    let at = vec2<f32>(px.x - round(shift * ratio()) / ratio(), px.y);

    let split = select(0.8, mix(1.5, 4.0, ts), jolt) * select(0.5, 1.0, lively);
    let red = texel(at + vec2<f32>(split, 0.0));
    let mid = texel(at);
    let blue = texel(at - vec2<f32>(split, 0.0));
    // The split moves color within the window's shape only: where a channel's sample falls past the window, that
    // channel keeps the middle sample's, so the outer edges get no saturated fringe.
    let base = mid.rgb / max(mid.a, 0.0001);
    let r = select(base.r, red.r / max(red.a, 0.0001), red.a > 0.01);
    let b = select(base.b, blue.b / max(blue.a, 0.0001), blue.a > 0.01);
    let straight = vec3<f32>(r, base.g, b);
    // As `rune_to_srgb` converts, once for all three.
    var rgb = select(rune_linear_to_srgb(straight), straight, u_rune.srgb_blend != 0u) * mid.a;

    // For one step a thin band may show inverted or as a flat bar of the accent.
    let flash = roll(band, s, 6, sl);
    let inverted = jolt && lively && flash.x < 0.035 && height <= 16.0;
    let bar = jolt && !inverted && flash.y < select(0.012, 0.025, lively) && height <= 9.0;
    rgb = select(rgb, mix(rgb, vec3<f32>(mid.a) - rgb, 0.7), inverted);
    let alpha = select(mid.a, 0.85 * mid.a, bar);
    rgb = select(rgb, accent() * alpha, bar);

    // Faint scan lines, a point thick every three, in the text color so they show on light and dark looks.
    let line = sat((1.0 - gmod(px.y, 3.0)) * ratio());
    let scan = 0.07 * eased(0.0, 0.2, t) * select(0.6, 1.0, lively);
    return vec4<f32>(mix(rgb, fg() * alpha, line * scan), alpha) * kept;
}
