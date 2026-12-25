// Peel (web/src/effects/window/peel.ts): the window comes off like a sticker. Its bottom right corner lifts, and the
// sheet winds itself into a roll that runs across to the far corner, its back showing with the print faint through it,
// lit as it bends and dropping a shadow ahead. The finished roll slips away. Opening rolls it back out flat. Smooth
// motion peels it straight up, on a wider roll.

/// How far past the sheet's edges its shadow goes.
const PEEL_PAST: f32 = 40.0;

/// How much of the sheet is at a point, 0 or 1, soft at its edge.
fn sheet(px: vec2<f32>) -> f32 {
    return sat(0.5 - edge_of(px) * ratio());
}

/// The back of the sheet at a point of it: paper, with the print faint through it.
fn back(px: vec2<f32>) -> vec3<f32> {
    let paper = mix(bg(), fg(), mix(0.03, 0.13, dark()));
    let print = picture_soft(px, 1.5);
    let fiber = 1.0 + 0.03 * noise(px / 2.1) + 0.03 * noise(px / vec2<f32>(31.0, 7.0));
    return mix(paper, print.rgb + paper * (1.0 - print.a), 0.16) * fiber;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let f = full() > 0.5;
    let t = select(progress(), 1.0 - progress(), opening());
    // From the bottom right corner, more across than up whatever the window's shape; straight up in smooth motion.
    let lean = select(PI / 2.0, 0.62, f);
    let way = vec2<f32>(cos(lean), sin(lean));
    let reach = (size.x * way.x + size.y * way.y) / 2.0;
    let widest = min(46.0, max(15.0, min(size.x, size.y) * select(0.12, 0.085, f)));
    // It winds up from a tight curl to a full roll.
    let gone_ = sat((t - 0.82) / 0.18);
    let wound = 0.4 * glide(sat(t / 0.92)) + 0.6 * sat(t / 0.92);
    let r = widest * (0.34 + 0.66 * min(1.0, wound * 1.8));
    let roll = reach + r - (2.0 * reach + r * 2.0 + PEEL_PAST * 0.3) * wound;
    let gone = gone_ * gone_;

    // Along the way it peels, from the window's middle; the roll's shadow and light go by how far from it.
    let along = dot(px - size * 0.5, way);
    let off = along - roll;
    var color = vec4<f32>(0.0);

    // The sheet that's still flat, in the roll's shadow.
    if (off < r) {
        var flat_ = picture(px);
        // Under the roll the sheet has already bent up.
        let under = select(1.0, 0.0, off > 0.0);
        let shade = 0.5 * exp(-max(-off - r * 0.55, 0.0) / (r * 0.9));
        flat_ = vec4<f32>(flat_.rgb * (1.0 - shade * mix(0.75, 1.0, dark())), flat_.a);
        color = flat_ * under;
    }

    // Its shadow on the page it has left, as wide as the sheet is there.
    let foot = px - way * off;
    let wide = smoothstep(r * 0.6, -r * 0.6, edge_of(foot));
    let fall = 0.34 * exp(-max(off - r * 0.4, 0.0) / (r * 1.1)) * step(0.0, off) * wide;
    color = over(color, vec4<f32>(0.0, 0.0, 0.0, fall));

    // The roll: each turn lies under the last, and where the last has no sheet the one inside it shows.
    let s = off / r;
    if (abs(s) < 1.0) {
        let turn = asin(s);
        let soft = sat((1.0 - abs(s)) * r * ratio());
        // Up the near side first: the front of the sheet, bending away.
        let rise = px + way * (r * turn - off);
        if (s > 0.0) {
            var front = picture(rise) * sheet(rise) * soft;
            front = vec4<f32>(front.rgb * (0.35 + 0.65 * cos(turn)), front.a);
            color = over(front, color);
        }
        // Then over the top and around, its back to you.
        for (var i = 2; i >= 0; i--) {
            let at = px + way * (r * (PI - turn + 2.0 * PI * f32(i)) - off);
            let here = sheet(at) * soft;
            if (here <= 0.0) {
                continue;
            }
            var paper = back(at);
            // The light is up and to the left: it runs along the roll as a sheen, and the far side turns from it.
            let facing = cos(turn + 0.55);
            let light = 0.46 + 0.6 * max(facing, 0.0);
            let sheen = pow(max(cos(turn + 0.42), 0.0), 22.0);
            paper = paper * light + mix(vec3<f32>(0.16), mix(accent(), vec3<f32>(1.0), 0.45) * 0.34, dark()) * sheen;
            // Turns further in lie in the shade.
            paper *= 1.0 - 0.18 * f32(i);
            color = over(vec4<f32>(min(paper, vec3<f32>(1.0)) * here, here), color);
        }
    }
    return color * (1.0 - gone);
}
