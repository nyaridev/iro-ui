// Shatter (web/src/effects/window/shatter.ts): the window breaks like a pane of glass struck at a point (its center, or
// where it was clicked). Cracks race out from a crushed, frosted spot; the pane holds for a beat, each shard a hair out
// of place and catching the light its own way; then they fall under gravity, tumbling, the picture bending in their
// bevels, with splinters among them. Opening plays it backwards. Smooth motion lets the shards drop a little and fade,
// without tumbling.
//
// The web breaks the glass in JavaScript, charts it on a texture and draws each shard as a turned quad. Rune has no
// instancing or second texture, so each pixel works out the same break from the seed and finds, of every shard, the one
// nearest it whose turned plane it sees there. Own params: 0-1 where it was struck, 2 the five samples of a bevel.
// shortcut: a shard's hinge is the middle of its part of the break, kept inside the window, where the web takes the
// middle of its box; and the glass's thickness (its side, seen as it turns) isn't drawn. Draw shards as instances
// with their boxes and sides once Rune can.

const BANDS: i32 = 5;
/// Toward the light: up, to the left, and in front.
const SHARD_LIGHT: vec3<f32> = vec3<f32>(-0.45, -0.62, 0.64);
/// How many splinters fly, against the web's 170.
const SPLINTERS: i32 = 90;

/// How the glass breaks: how many spokes, where the first would be unshifted, the angle between them and how far the
/// window reaches from the blow. Each spoke's own numbers come from `chance` when asked for, not from a table: DX12's
/// compiler turns a table into registers and every look-up into a pass over all of them, which made the first play
/// stall for seconds.
struct Glass {
    count: i32,
    start: f32,
    step_: f32,
    reach: f32,
}

var<private> glass: Glass;

fn break_glass(reach: f32) {
    glass.count = 10 + i32(floor(chance(0, 0) * 4.0));
    glass.start = chance(0, 1) * 2.0 * PI;
    glass.step_ = 2.0 * PI / f32(glass.count);
    glass.reach = reach;
}

/// Spoke i's angle at the blow. Each wedge runs from its spoke to the next one.
fn spoke_at(i: i32) -> f32 {
    return glass.start + (f32(i) + mix(-0.32, 0.32, chance(i + 1, 2))) * glass.step_;
}

/// Spoke i's angle `r` out from the blow, as it bends.
fn angle_of(i: i32, r: f32) -> f32 {
    return spoke_at(i) + mix(-0.16, 0.16, chance(i + 1, 5)) / glass.reach * r;
}

/// A wedge of the break: the angles of its spoke and the next one at the blow, its three cross cracks out from the
/// blow (0 for none) and the way they lean, and where it is split farther out (9 for not at all).
struct Wedge {
    from_: f32,
    to: f32,
    crossing: vec4<f32>,
    split: f32,
}

fn wedge(i: i32) -> Wedge {
    let from_ = spoke_at(i);
    let to = spoke_at((i + 1) % glass.count);
    // The last wedge runs on round to the first spoke.
    let wide = select(to + 2.0 * PI, to, i + 1 < glass.count) - from_;
    var split = 9.0;
    if (wide > glass.step_ * 0.85 && chance(i + 1, 3) < 0.75) {
        split = from_ + wide * mix(0.38, 0.62, chance(i + 1, 4));
    }
    let reach = glass.reach;
    let crossing = vec4<f32>(
        select(0.0, reach * mix(0.1, 0.19, chance(i + 1, 7)), chance(i + 1, 6) < 0.85),
        select(0.0, reach * mix(0.28, 0.42, chance(i + 1, 9)), chance(i + 1, 8) < 0.6),
        reach * mix(0.52, 0.72, chance(i + 1, 10)),
        mix(-0.24, 0.24, chance(i + 1, 11)),
    );
    return Wedge(from_, to, crossing, split);
}

/// 0, in a way DX12's compiler can't see through (the look is never under 0), so that it keeps a loop bounded by it
/// as one loop instead of copying its body for each turn.
fn unseen_zero() -> i32 {
    return i32(min(dark(), 0.0));
}

/// Four noises through one copy of `noise`: DX12's compiler inlines every call.
fn noise4(a: vec2<f32>, b: vec2<f32>, c: vec2<f32>, d: vec2<f32>) -> vec4<f32> {
    var out_ = vec4<f32>(0.0);
    for (var k = 0; k < 4 + unseen_zero(); k++) {
        let p = select(select(a, b, k == 1), select(c, d, k == 3), k >= 2);
        out_ += vec4<f32>(f32(k == 0), f32(k == 1), f32(k == 2), f32(k == 3)) * noise(p);
    }
    return out_;
}

/// From b to a, the short way round.
fn turn_to(a: f32, b: f32) -> f32 {
    return gmod(a - b + PI, 2.0 * PI) - PI;
}

/// Which shard px is on, and how far it is from that shard's edge (the web's chart).
fn chart(at: vec2<f32>, blow: vec2<f32>) -> vec2<f32> {
    let s = seed();
    // Cracks run nearly straight, with a slow wander and small kinks.
    let n = noise4(at / 70.0 + s, at / 70.0 - s, at / 13.0, at / 13.0 + 40.0);
    let px = at + 3.4 * n.xy + 1.1 * n.zw;
    let p = px - blow;
    let r = max(length(p), 0.01);
    let angle = atan2(p.y, p.x);
    var mine = 0;
    var least = 99.0;
    for (var i = 0; i < glass.count; i++) {
        let past = gmod(angle - angle_of(i, r), 2.0 * PI);
        if (past < least) {
            least = past;
            mine = i;
        }
    }
    let next = (mine + 1) % glass.count;
    // To the crack on either side: straight across to it, or to the blow when it runs the other way.
    var edge = r * min(sin(min(least, 1.57)), sin(min(gmod(angle_of(next, r) - angle, 2.0 * PI), 1.57)));
    let w = wedge(mine);
    let crossing = w.crossing;
    let middle = w.from_ + 0.5 * gmod(w.to - w.from_, 2.0 * PI) + crossing.w;
    let out_ = dot(p, vec2<f32>(cos(middle), sin(middle)));
    var band = 0;
    for (var i = 0; i < 3; i++) {
        if (crossing[i] <= 0.0) {
            continue;
        }
        edge = min(edge, abs(out_ - crossing[i]));
        if (out_ > crossing[i]) {
            band = i + 1;
        }
    }
    let split = w.split;
    if (split < 8.0 && out_ > crossing.z) {
        let past = turn_to(angle, split);
        edge = min(edge, r * abs(sin(clamp(past, -1.57, 1.57))));
        if (past > 0.0) {
            band = 4;
        }
    }
    return vec2<f32>(f32(mine * BANDS + band), edge);
}

/// v turned by the unit quaternion q.
fn spun(q: vec4<f32>, v: vec3<f32>) -> vec3<f32> {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

/// Where the pane is, `seconds` in.
struct Timing {
    seconds: f32,
    hold: f32,
    loosened: f32,
    gravity: f32,
}

fn timing() -> Timing {
    let f = full() > 0.5;
    let crack = select(0.06, 0.09, f);
    let hold = select(select(0.18, 0.3, f), select(0.1, 0.2, f), opening());
    let fall = select(0.42, 0.8, f);
    let seconds = select(progress(), 1.0 - progress(), opening()) * (hold + fall);
    return Timing(seconds, hold, eased(0.0, crack * 1.6, seconds), select(1100.0, 2300.0, f));
}

/// A shard's hinge, turn, place and how much of it shows, `seconds` in.
struct Placed {
    hang: vec2<f32>,
    turn: vec4<f32>,
    moved: vec3<f32>,
    shown_: f32,
}

/// Shard `id`, in wedge `w`.
fn placed(id: i32, w: Wedge, blow: vec2<f32>, reach: f32, tm: Timing) -> Placed {
    let f = full() > 0.5;
    let size = window_size();
    let band = id % BANDS;
    let crossing = w.crossing;
    var wide = gmod(w.to - w.from_, 2.0 * PI);
    var middle = w.from_ + 0.5 * wide;
    // Out from the blow to the middle of its band.
    var inner = 0.0;
    var outer = reach;
    for (var i = 0; i < 3; i++) {
        if (crossing[i] > 0.0 && i < min(band, 3)) {
            inner = crossing[i];
        }
    }
    for (var i = 2; i >= 0; i--) {
        if (crossing[i] > 0.0 && i >= band) {
            outer = crossing[i];
        }
    }
    if (band >= 3) {
        let split = w.split;
        if (split < 8.0) {
            let before = gmod(split - w.from_, 2.0 * PI);
            middle = select(w.from_ + 0.5 * before, split + 0.5 * (wide - before), band == 4);
        }
    }
    let hang = clamp(blow + vec2<f32>(cos(middle), sin(middle)) * (inner + outer) * 0.5, vec2<f32>(6.0), size - 6.0);

    let k = id + 200;
    let d = hang - blow;
    let far = max(length(d), 1.0);
    let near = 1.0 - min(1.0, far / reach);
    let push = select(8.0, mix(25.0, 70.0, chance(k, 0)) + 190.0 * near * near, f);
    // Pushed in at the blow, a shard tips over the edge that's farthest from it, with some chance in it.
    let axis = normalize(vec3<f32>(
        -d.y / far + mix(-0.7, 0.7, chance(k, 1)),
        d.x / far + mix(-0.7, 0.7, chance(k, 2)),
        mix(-0.6, 0.6, chance(k, 3)),
    ));
    let delay = select(0.05, 0.13, f) * (1.0 - near) + 0.05 * chance(k, 4);
    let speed = vec3<f32>(
        d.x / far * push,
        d.y / far * push * 0.6 + select(0.0, mix(-60.0, 10.0, chance(k, 5)), f),
        select(0.0, mix(40.0, 130.0, chance(k, 6)) + 260.0 * near, f),
    );
    let spin = select(0.0, mix(2.2, 6.4, chance(k, 7)), f);
    let loose = mix(-1.0, 1.0, chance(k, 8));

    let s = max(0.0, tm.seconds - tm.hold - delay);
    let angle = spin * s + loose * 0.012 * tm.loosened;
    let turn = vec4<f32>(axis * sin(angle / 2.0), cos(angle / 2.0));
    let moved = vec3<f32>(
        speed.x * s + loose * 0.35 * tm.loosened,
        speed.y * s + 0.5 * tm.gravity * s * s,
        speed.z * s,
    );
    let shown_ = 1.0 - eased(select(0.12, 0.42, f), select(0.38, 0.74, f), s);
    return Placed(hang, turn, moved, shown_);
}

/// What of a shard's face px sees: where on the window, and how near (bigger nearer); none behind the eye.
fn seen_on(px: vec2<f32>, p: Placed, eye: f32) -> vec3<f32> {
    let size = window_size();
    let d = px - size * 0.5;
    let toward = vec3<f32>(-d / eye, 1.0);
    let normal = spun(p.turn, vec3<f32>(0.0, 0.0, 1.0));
    let lean = dot(normal, toward);
    if (abs(lean) < 0.02) {
        return vec3<f32>(-1e6, -1e6, -1e9);
    }
    let middle = vec3<f32>(p.hang + p.moved.xy, p.moved.z);
    let depth = dot(normal, middle - vec3<f32>(px, 0.0)) / lean;
    let point = vec3<f32>(px, 0.0) + toward * depth;
    let back = vec4<f32>(-p.turn.xyz, p.turn.w);
    return vec3<f32>(spun(back, point - middle).xy + p.hang, depth);
}

/// Where a face's `i`th sample of the chart is from where it is: there, then its four neighbours.
fn offset_of(i: i32) -> vec2<f32> {
    return vec2<f32>(f32(i == 1) - f32(i == 2), f32(i == 3) - f32(i == 4));
}

/// A shard's face at `at` on the window, lit (the web's PIECE_FRAGMENT), from how far `at` is from the shard's edge
/// and the slope of that distance.
fn face(at: vec2<f32>, p: Placed, blow: vec2<f32>, reach: f32, tm: Timing, far: f32, slope: vec2<f32>) -> vec4<f32> {
    let grown = reach * 1.25 * (1.0 - pow(1.0 - sat(tm.seconds / select(0.06, 0.09, full() > 0.5)), 3.0));
    let broken = eased(tm.hold - 0.02, tm.hold + 0.05, tm.seconds);
    let crushed = min(reach * 0.1, 22.0);
    // The grain of its glint, its crumbs and its frost.
    let grains = noise4(at / 23.0, at / 5.5 + seed(), at / 4.0, at / 1.6);
    // Away from the shard's edge, into it.
    let inward = slope / max(length(slope), 0.02);
    let r = length(at - blow);
    let cracked = smoothstep(grown, grown - 14.0, r);

    // The bevel: near its edge the glass curves away, and bends the picture under it.
    let bevel = exp(-far / 1.3) * mix(cracked * 0.3, 1.0, broken);
    var color = picture(at + inward * bevel * 3.5);
    var normal = normalize(spun(p.turn, vec3<f32>(-inward * bevel * 0.6, 1.0)));
    let back = normal.z < 0.0;
    if (back) {
        normal = -normal;
    }
    let solid = color.a;
    var rgb = color.rgb;

    // Lit by how it's turned to the light, against how the still pane is.
    let facing = dot(normal, SHARD_LIGHT) / SHARD_LIGHT.z;
    rgb *= mix(1.0, clamp(0.68 + 0.32 * facing, 0.64, 1.1), max(broken, cracked * 0.5));
    if (back) {
        rgb = rgb * 0.72 + vec3<f32>(0.04, 0.07, 0.07) * solid;
    }

    // A window with a cross in it, somewhere up to the left, mirrored in the glass.
    let mirror = reflect(vec3<f32>(0.0, 0.0, -1.0), normal);
    let pane = (mirror.xy - vec2<f32>(-0.5, -0.58)) / 0.3;
    let bars = smoothstep(vec2<f32>(0.03), vec2<f32>(0.09), abs(pane));
    let window_ = smoothstep(1.0, 0.82, max(abs(pane.x), abs(pane.y))) * bars.x * bars.y;
    let grazing = pow(1.0 - abs(normal.z), 4.0);
    let shine = 0.5 * window_ + grazing * (0.35 - 0.3 * mirror.y);
    rgb += vec3<f32>(0.93, 0.97, 1.0) * shine * solid * max(broken, cracked * 0.35);

    // Its broken edge: bright toward the light, dark away from it.
    let toward = dot(-inward, normalize(SHARD_LIGHT.xy));
    let width = mix(0.3, 0.85, exp(-r / 110.0));
    let line = smoothstep(width + 0.7, width - 0.2, far) * cracked;
    let glint = (0.62 + 0.38 * toward) * (0.8 + 0.3 * grains.x) * mix(0.85, 1.0, broken);
    rgb = mix(rgb, vec3<f32>(solid), sat(line * glint));
    // On a light window it's the dark side of a crack that shows.
    rgb *= 1.0 - mix(0.5, 0.3, dark()) * smoothstep(width + 1.5, width + 0.4, far) * cracked * sat(0.35 - toward);

    // Crushed to a frosted white where it was struck.
    let crumbs = smoothstep(0.13, 0.03, abs(grains.y)) * smoothstep(crushed * 1.5, crushed * 0.5, r)
        * cracked;
    rgb = mix(rgb * (1.0 - 0.45 * crumbs * (1.0 - dark())), vec3<f32>(solid), crumbs * mix(0.15, 0.55, dark()));
    let frost = smoothstep(crushed, crushed * 0.15, r + 3.0 * grains.z) * cracked;
    rgb = mix(rgb, vec3<f32>(solid), frost * (0.42 + 0.4 * grains.w));

    // Clear enough, once it tips, to see a little of what it falls past.
    color = vec4<f32>(rgb, color.a) * (1.0 - 0.16 * broken * smoothstep(0.02, 0.3, 1.0 - abs(normal.z)));
    let grain = 1.0 / ratio();
    let there = mix(1.0, sat((far - 0.3) / grain), broken) * p.shown_;
    color = clamp(color, vec4<f32>(0.0), vec4<f32>(1.0)) * there;
    return vec4<f32>(min(color.rgb, vec3<f32>(color.a)), color.a);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let blow = vec2<f32>(clamp(own(0u), 0.0, size.x), clamp(own(1u), 0.0, size.y));
    let reach = max(
        max(length(blow), length(vec2<f32>(size.x - blow.x, blow.y))),
        max(length(vec2<f32>(blow.x, size.y - blow.y)), length(size - blow)),
    );
    break_glass(reach);
    let tm = timing();
    let eye = max(size.x, size.y) * 2.2;

    // The window's shadow goes as the pane does.
    var color = vec4<f32>(0.0);
    if (edge_of(px) > 0.0 && (px.x < 0.0 || px.y < 0.0 || px.x > size.x || px.y > size.y)) {
        color = picture(px) * (1.0 - eased(tm.hold, tm.hold + 0.1, tm.seconds));
    }

    // Of the shards it could be on, the one nearest.
    var best = -1;
    var nearest = -1e9;
    var at = vec2<f32>(0.0);
    var shard: Placed;
    // Still in the pane, only the shard here can cover this pixel: id -1 looks up which. Once loose, try every shard.
    let loose = tm.seconds > tm.hold;
    var id = select(0, -1, !loose);
    var end = glass.count * BANDS;
    // Then the face's samples around where px is on the shard found.
    var sample = 0;
    var far = 0.0;
    var slope = vec2<f32>(0.0);
    // Every look-up of the chart is in this one loop: DX12's compiler inlines each call, and each copy of the chart
    // costs it about half a second on first play.
    loop {
        let finding = id < end;
        var q = px;
        var p: Placed;
        var seen = vec3<f32>(0.0);
        if (finding && id >= 0) {
            let w = wedge(id / BANDS);
            if (loose) {
                let band = id % BANDS;
                if ((band == 1 && w.crossing.x <= 0.0) || (band == 2 && w.crossing.y <= 0.0)
                    || (band == 4 && w.split > 8.0)) {
                    id++;
                    continue;
                }
            }
            p = placed(id, w, blow, reach, tm);
            if (p.shown_ <= 0.0) {
                id++;
                continue;
            }
            seen = seen_on(px, p, eye);
            if (loose) {
                // Far from the shard's part of the break, it isn't on it.
                if (seen.z <= nearest || seen.x < 0.0 || seen.y < 0.0 || seen.x > size.x || seen.y > size.y
                    || length(seen.xy - p.hang) > reach * 0.9) {
                    id++;
                    continue;
                }
            }
            q = seen.xy;
        } else if (!finding) {
            if (best < 0 || sample >= i32(own(2u))) {
                break;
            }
            q = at + offset_of(sample);
        }
        let chart_ = chart(q, blow);
        if (finding) {
            let mine = i32(chart_.x + 0.5);
            if (id < 0) {
                id = mine;
                end = mine + 1;
                continue;
            }
            if (mine == id) {
                best = id;
                nearest = seen.z;
                at = seen.xy;
                shard = p;
            }
            id++;
        } else {
            if (sample == 0) {
                far = min(chart_.y, 16.0);
            } else {
                slope += offset_of(sample) * chart_.y;
            }
            sample++;
        }
    }
    if (best >= 0) {
        color = over(face(at, shard, blow, reach, tm, far, slope), color);
    }

    // Splinters: some as the pane is struck, more as it gives way, from around the blow and along the cracks.
    if (full() > 0.5) {
        // Bounded by a constant, the compiler would try copying the loop out for every splinter.
        for (var i = 0; i < SPLINTERS + unseen_zero(); i++) {
            let first = i < SPLINTERS * 6 / 17;
            let angle = chance(i, 20) * 2.0 * PI;
            let r = select(reach * pow(chance(i, 21), 1.6) * 0.8, chance(i, 21) * 10.0, first);
            let start = blow + vec2<f32>(cos(angle), sin(angle)) * r;
            let pace = select(mix(20.0, 160.0, chance(i, 22)), mix(60.0, 420.0, chance(i, 22)), first);
            let way = vec2<f32>(cos(angle), sin(angle)) * pace - vec2<f32>(0.0, select(20.0, 60.0, first));
            let when = select(tm.hold + r / reach * 0.12, 0.0, first);
            let life = mix(0.25, 0.65, chance(i, 23));
            let s = tm.seconds - when;
            if (s <= 0.0 || s > life) {
                continue;
            }
            let big = mix(0.6, 1.9, chance(i, 24));
            let b = s - 0.012;
            let head = start + way * s + vec2<f32>(0.0, 0.35 * tm.gravity * s * s);
            if (length(px - head) > 40.0) {
                continue;
            }
            let tail = start + way * max(0.0, b) + vec2<f32>(0.0, 0.35 * tm.gravity * max(0.0, b) * max(0.0, b));
            let glint = 0.55 + 0.45 * sin(s * 60.0 + big * 40.0);
            color = over(streak(px, tail, head, big, 0.0, vec3<f32>(0.8, 0.88, 0.92), (1.0 - s / life) * glint), color);
        }
    }
    return color;
}
