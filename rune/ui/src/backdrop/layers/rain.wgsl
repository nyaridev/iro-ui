// The rain layer (web/src/effects/backdrop/glsl/rain.ts): rain on a misted pane. Water that stays where it is, from fine
// droplets to beads, gathers, sits and dries; drops run down lanes, taking up what they touch and leaving loose beads
// and a cleared strip behind; each drop is lit through, flat in its middle and bent at its rim. Settings: amount,
// size, mist.

/// A drop that runs down a lane, seen from a point: `at` is the point from the drop's middle, `r` the drop's size (0
/// for none), `pace` how fast it runs, about 0 to 2, and `id` its own number.
struct Runner {
    at: vec2<f32>,
    r: f32,
    pace: f32,
    id: vec2<i32>,
}

/// How far a trail reaches above its drop.
fn rain_reach() -> f32 {
    return 330.0 * setting(1u);
}

/// The big (k 0) or the small (k 1) drop that runs in the lane at `px`. Each kind keeps to a side of the lane, far
/// enough from the other and from the lane's edge that no two drops ever touch.
fn rain_runner(px: vec2<f32>, k: i32) -> Runner {
    let amount = setting(0u);
    let size = setting(1u);
    let t = now();
    let big = k == 0;
    let wide = 118.0 * size;
    let tall = select(520.0, 640.0, big) * size;
    let across = px.x / wide;
    let lane = i32(floor(across));
    let h = random(vec2<i32>(lane, 77 + k * 31));
    // The lane's drops come down together at one speed; each is a little ahead or behind by its own rhythm.
    // shortcut: after a day of running, a float's steps make the fall uneven; wrap the clock if that ever shows.
    let speed = mix(26.0, 46.0, h.x) * select(0.8, 1.25, big) * size;
    let fall = t * speed;
    let stretch = floor((px.y - fall) / tall + h.y * 9.0);
    let id = vec2<i32>(lane + 300, i32(stretch) + k * 7100);
    let g = random(id);
    if (g.x > select(0.55, 0.36, big) * amount) {
        return Runner(vec2<f32>(0.0), 0.0, 0.0, id);
    }
    // The two waves' shares sum to under 1, so it slows and lets go but never climbs.
    let part = vec2<f32>(0.6, 0.34);
    let rate = vec2<f32>(1.1, 2.3);
    let beat = t * rate + g.y * vec2<f32>(40.0, 70.0);
    let pace = 1.0 + dot(part, cos(beat));
    let head = (stretch - h.y * 9.0 + 0.86) * tall + fall + dot(part / rate, sin(beat)) * speed;
    // Glass is nearly even: it wanders a little, over a long way, and no two drops the same.
    let bend = sin(px.y / (131.0 * size) + g.y * 30.0) + 0.45 * sin(px.y / (57.0 * size) + g.y * 50.0);
    let side = select(1.0, -1.0, random(vec2<i32>(lane, 13)).x < 0.5);
    let middle = 0.5 + side * select(0.25, -0.2, big) + (random(id + vec2<i32>(60)).x - 0.5) * 0.1 + 0.034 * bend;
    let r = select(mix(6.0, 9.0, g.y), mix(9.5, 14.0, g.y), big) * size;
    return Runner(vec2<f32>((fract(across) - middle) * wide, px.y - head), r, pace, id);
}

/// How much the running drops have taken up what's at `px`, a bead `room` big: 1 once a drop touched it, back to 0 at
/// the trail's end.
fn rain_wiped(px: vec2<f32>, room: f32) -> f32 {
    let size = setting(1u);
    var wiped = 0.0;
    for (var k = 0; k < 2; k++) {
        let run = rain_runner(px, k);
        let near = run.r + room;
        if (run.r == 0.0 || run.at.y > near || -run.at.y > rain_reach()) {
            continue;
        }
        let edge = run.r * (0.94 + 0.1 * sin(px.y / (9.0 * size) + f32(run.id.x))) + room * 1.2;
        // The mist itself has no edge to cut: it thins out toward the middle of the strip.
        let soft = select(0.6 * run.r, 0.0, room > 0.0);
        let strip = 1.0 - smoothstep(edge - soft, edge + 3.0 * size, abs(run.at.x));
        let behind = 1.0 - smoothstep(0.1, 1.0, -run.at.y / rain_reach());
        wiped = max(wiped, strip * behind * (1.0 - smoothstep(near * 0.35, near, run.at.y)));
    }
    return wiped;
}

/// Keeps the first bead that covers a point: where in it the point is, -1 to 1, how covered, and how big it is. The
/// big ones come first, so a small one never bites into their rims.
fn rain_bead(off: vec2<f32>, r: f32, bead: ptr<function, vec4<f32>>) {
    if (r < 0.35 || (*bead).z > 0.0) {
        return;
    }
    let cover = 1.0 - smoothstep(1.0 - 1.3 / max(r, 1.3), 1.0, length(off) / r);
    if (cover > 0.0) {
        *bead = vec4<f32>(off / r, cover, r);
    }
}

fn layer(px: vec2<f32>, size_: vec2<f32>) -> vec4<f32> {
    let amount = setting(0u);
    let size = setting(1u);
    let mist = setting(2u);
    let t = now();
    var bead = vec4<f32>(0.0);

    // Water that stays where it is, from fine droplets to beads: it gathers, sits and dries, or is taken up.
    for (var k = 0; k < 3; k++) {
        var cell = 5.5;
        var turn = 0.79;
        var share_of = 0.78;
        if (k == 0) {
            cell = 32.0;
            turn = 0.46;
            share_of = 0.26;
        } else if (k == 1) {
            cell = 14.0;
            turn = 1.07;
            share_of = 0.45;
        }
        cell *= size;
        // Each size's rows are turned their own way and start at places of their own, so no grid shows.
        let turned = mat2x2<f32>(cos(turn), -sin(turn), sin(turn), cos(turn));
        let to = turned * px;
        let row = floor(to.y / cell);
        let shift = random(vec2<i32>(i32(row), 40 + k)).x * cell;
        let at = vec2<f32>(floor((to.x + shift) / cell), row);
        let id = vec2<i32>(at) + vec2<i32>(k * 500);
        // Each time around, another bead gathers at another place.
        let h = random(id);
        let around = h.x + t * 0.02 * (0.6 + h.y);
        let here = id + vec2<i32>(900, i32(floor(around)) * 131);
        let g = random(here);
        if (g.x > share_of * amount) {
            continue;
        }
        let life = fract(around);
        let grown = smoothstep(0.0, 0.3, life) * (1.0 - smoothstep(0.85, 1.0, life));
        // Most are small and a few are big, and it's anywhere it fits in its cell.
        let share = mix(0.1, 0.26, g.y * g.y);
        var middle = (at + 0.5 + (random(here + vec2<i32>(700)) - 0.5) * (1.0 - 2.6 * share)) * cell - vec2<f32>(shift, 0.0);
        middle = middle * turned;
        var r = cell * share * grown;
        var off = px - middle;
        if (dot(off, off) > 1.9 * r * r) {
            continue;
        }
        r *= 1.0 - rain_wiped(middle, r);
        // Few are round: a bead sags and spreads as it likes.
        off += off.yx * vec2<f32>(0.4, 0.25) * (h.x - 0.5);
        rain_bead(off * vec2<f32>(0.86 + 0.26 * h.x, 0.92), r, &bead);
    }

    for (var k = 0; k < 2; k++) {
        let run = rain_runner(px, k);
        if (run.r == 0.0 || run.at.y > run.r * 1.3) {
            continue;
        }
        // What it leaves behind: loose beads that stay where they are and dry, no two alike.
        let past = -run.at.y / rain_reach();
        if (past > 0.0 && past < 1.0) {
            let every = run.r * 2.1;
            let row = i32(floor(px.y / every));
            let own = vec2<i32>(run.id.x * 7 + k, row + run.id.y * 13);
            let b = random(own);
            let c = random(own + vec2<i32>(0, 5000));
            if (b.x < 0.62) {
                let off = vec2<f32>(run.at.x - (b.y - 0.5) * run.r * 0.9, px.y - (f32(row) + 0.5 + (c.y - 0.5) * 0.5) * every);
                let left = run.r * mix(0.12, 0.42, c.x * c.x) * smoothstep(0.02, 0.07, past);
                rain_bead(off * vec2<f32>(1.0, 0.9), left * (1.0 - smoothstep(0.25, 1.0, past)), &bead);
            }
        }
        // The drop: heavy at its foot and narrower above, longer the faster it runs.
        let up = sat(-run.at.y / (run.r * 2.0));
        let long_ = select(1.0, 1.0 / (1.2 + 0.18 * run.pace), run.at.y < 0.0);
        var drop = vec4<f32>(0.0);
        rain_bead(vec2<f32>(run.at.x * (1.0 + 0.2 * up), run.at.y * long_), run.r, &drop);
        if (drop.z > 0.0) {
            bead = drop;
        }
    }

    // The mist on the pane. Small drops hardly wipe it: a strip behind each would look like a tail.
    let strip = 0.38 * sat(1.6 * size - 0.6) * rain_wiped(px, 0.0);
    let fog = (0.62 + 0.5 * fbm(px / 150.0 + 3.0, 3)) * (1.0 - strip) * mist;
    let breath = mix(mix(tint(1u), vec3<f32>(0.45), 0.55), mix(tint(1u), vec3<f32>(0.75), 0.45), dark());
    var a = sat(fog * mix(0.13, 0.12, dark()));
    let color = vec4<f32>(breath * a, a);
    if (bead.z <= 0.0) {
        return color;
    }

    // A drop, lit through: flat in its middle, bent at its rim, and it gathers the light from the far side.
    let q = bead.xy;
    let bent = dot(q, q);
    let rim = bent * bent;
    let seen = (px - q * 60.0) / 190.0;
    var glow = mix(tint(1u), tint(2u), smoothstep(-0.3, 0.3, noise(seen + t * 0.01)));
    glow = mix(glow, tint(3u), 0.5 * smoothstep(0.1, 0.5, noise(seen + 9.0)));
    let foot = smoothstep(-0.35, 1.0, q.y);
    // Fine droplets are only a glimmer.
    let body = smoothstep(0.8, 4.0, bead.w);
    // Its outline shows all around: a thin dark line on a light pane, a faint lit one on a dark one.
    let line = body * smoothstep(0.62, 1.0, bent);
    var light = foot * mix(0.34, 0.3 + 0.7 * rim, body);
    light = mix(light * (1.0 - 0.8 * line), max(max(light, 0.1 * body), 0.34 * line), dark());
    var shade = (1.0 - foot) * mix(0.1, 0.12 + mix(0.42, 0.2, dark()) * rim, body);
    shade = max(shade, 0.5 * line * (1.0 - dark()));
    let bright = mix(mix(glow, vec3<f32>(1.0), 0.9), mix(glow, vec3<f32>(1.0), 0.25), dark());
    let deep = mix(glow * 0.42, vec3<f32>(0.0), dark());
    light *= mix(0.95, 0.85, dark());
    a = light + shade * (1.0 - light);
    var lit = bright * light + deep * shade * (1.0 - light);
    // The window it hangs in, seen in it: too small to see in a small bead.
    var glint = 1.0 - smoothstep(0.08, 0.24, length((q - vec2<f32>(-0.3, -0.42)) * vec2<f32>(1.0, 1.3)));
    glint *= 0.15 * body + 0.65 * smoothstep(3.0, 7.0, bead.w);
    lit = mix(lit, vec3<f32>(1.0), glint);
    a = mix(a, 1.0, glint);
    return over(vec4<f32>(lit, a) * bead.z, color);
}
