// Burn (web/src/effects/window/burn.ts): the window catches fire at its bottom edge and burns away upward along a
// ragged line. Ahead of the fire it browns, then chars, and the char glows in its cracks; flames climb off the burning
// edge, past the window too. Opening plays it backwards: the window forms out of the flame. Smooth motion burns quicker,
// with low flames and few embers. The embers that break off it rise, cool from white to red and go out as ash.

/// The color of something this hot, from 0 (cold) to 1 (white-hot).
fn blackbody(t: f32) -> vec3<f32> {
    return vec3<f32>(min(t * 2.3, 1.0), pow(t, 1.9) * 1.02, pow(t, 4.5) * 0.92) * smoothstep(0.0, 0.25, t);
}

/// Points the fire still has to go to reach px; under zero where it has burned.
fn ahead(px: vec2<f32>, sway: f32, level: f32) -> f32 {
    let s = seed();
    let n = noise4(px / 150.0 + s, px / 58.0 - s, vec2<f32>(0.0), vec2<f32>(0.0), 2);
    return window_size().y - px.y + sway * (n.x + 0.4 * n.y) - level;
}

/// 0, in a way DX12's compiler can't see through (the look is never under 0), so that it keeps a loop bounded by it
/// as one loop instead of copying its body for each turn.
fn unseen_zero() -> i32 {
    return i32(min(dark(), 0.0));
}

/// `count` (up to four) noises through one copy of `noise`: DX12's compiler inlines every call, and a copy for each
/// of the fire's noises stalled the first play.
fn noise4(a: vec2<f32>, b: vec2<f32>, c: vec2<f32>, d: vec2<f32>, count: i32) -> vec4<f32> {
    var out_ = vec4<f32>(0.0);
    for (var k = 0; k < count + unseen_zero(); k++) {
        let p = select(select(a, b, k == 1), select(c, d, k == 3), k >= 2);
        out_ += vec4<f32>(f32(k == 0), f32(k == 1), f32(k == 2), f32(k == 3)) * noise(p);
    }
    return out_;
}

/// How `fbm` turns each octave.
const OCTAVE: mat2x2<f32> = mat2x2<f32>(1.6, 1.2, -1.2, 1.6);

/// `fbm`, kept a loop for the same reason.
fn fbm_looped(start: vec2<f32>, octaves: i32) -> f32 {
    var p = start;
    var sum = 0.0;
    var share = 0.5;
    for (var i = 0; i < octaves + unseen_zero(); i++) {
        sum += share * noise(p);
        p = OCTAVE * p + 17.3;
        share *= 0.5;
    }
    return sum;
}

fn burning(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let f = full() > 0.5;
    let p = progress();
    let t = select(p, 1.0 - p, opening());
    let flames = min(select(34.0, 74.0, f), 24.0 + size.y * 0.2);
    let sway = min(size.y * 0.22, 95.0);
    let from_ = -sway * 0.72;
    let to = size.y + sway * 0.8 + 14.0;
    let level = from_ + (to - from_) * pow(t, 1.15);
    // The flames always climb, whichever way the window goes.
    let clock = p * duration() + 5.0;
    let heat = sat(t / 0.05) * sat((1.0 - t) / 0.08);
    let sd = seed();

    let rough = ahead(px, sway, level);
    if (rough > 150.0) {
        return picture(px);
    }
    if (rough < -40.0) {
        return vec4<f32>(0.0);
    }
    // The noises it's all made of, four at a time.
    let n1 = noise4(px / 3.6, vec2<f32>(px.x / 19.0, (px.y + clock * 190.0) / 27.0),
        vec2<f32>(px.x / 23.0 + 9.0, (px.y + clock * 170.0) / 21.0), px / 9.0 + 31.0, 4);
    let n2 = noise4(px / 3.1, px / 6.5 + 70.0, vec2<f32>(px.x / 30.0, px.y / 30.0 - clock * 2.6),
        vec2<f32>(px.x / 26.0 + clock * 1.7, px.y / 26.0 + clock * 2.3), 4);
    let n3 = noise4(vec2<f32>(px.x / 50.0, px.y / 60.0 + clock * 2.0), vec2<f32>(px.x / 74.0 + sd, clock * 1.5),
        vec2<f32>(px.x / 44.0, (px.y + clock * 150.0) / 62.0), vec2<f32>(0.0), 3);

    // The edge itself is ragged, as torn paper is.
    let s = rough + 11.0 * fbm_looped(px / 17.0 + sd, 3) + 2.5 * n1.x;

    // The air shimmers over the heat, and bends what's behind it.
    let hot = exp(-max(s, 0.0) / 42.0) * heat;
    let shimmer = n1.yz;
    var color = picture(px + shimmer * 3.2 * hot * full());

    // Browning, then black, with cracks still glowing in it.
    let grain = 7.0 * n1.w + 3.0 * n2.x;
    let brown = 1.0 - smoothstep(8.0, 64.0, s + grain * 1.6);
    let black = 1.0 - smoothstep(1.0, 19.0, s + grain);
    var rgb = color.rgb * mix(vec3<f32>(1.0), vec3<f32>(0.62, 0.4, 0.22), vec3<f32>(brown));
    rgb *= 1.0 - 0.93 * black;
    let crack = pow(1.0 - min(abs(n2.y) * 2.4, 1.0), 5.0);
    let pulse = 0.55 + 0.45 * n2.z;
    rgb += blackbody(0.52 * pulse) * crack * black * smoothstep(17.0, 3.0, s) * color.a * heat;
    let there = smoothstep(-0.8, 0.8, s);
    color = vec4<f32>(rgb, color.a) * there;

    // The burning edge, brightest in the gusts.
    let gust = 0.72 + 0.4 * n2.w;
    var rim = exp(-abs(s - 0.6) / 1.9) + 0.35 * exp(-abs(s) / 6.0);

    // What's burning is straight below: flames only climb off the window, not off the empty air beside it.
    let below = px.y + s;
    var fuel = smoothstep(-4.0, 14.0, below) * smoothstep(size.y + 14.0, size.y - 2.0, below);
    let lean = 7.0 * n3.x * sat(s / 30.0);
    let beside = abs(px.x + lean - size.x * 0.5) - size.x * 0.5;
    let around = fuel * smoothstep(46.0, -40.0, beside);
    fuel *= smoothstep(6.0, -10.0, beside) * smoothstep(size.y + 1.0, size.y - 4.0, px.y);
    rim *= smoothstep(1.0, -1.0, beside) * smoothstep(-1.0, 1.0, below) * step(px.y, size.y) * heat;

    // Tongues: noise that streams upward and is pulled thin the higher it gets.
    let tall = flames * (0.72 + 0.55 * n3.y) * fuel * heat;
    let rise = s / max(tall, 1.0);
    var fire = 0.0;
    if (rise < 1.6 && tall > 1.0) {
        var q = vec2<f32>(px.x / 25.0, (px.y + clock * 235.0) / 58.0);
        q.x += 0.75 * n3.z * sat(rise + 0.2);
        let turmoil = fbm_looped(q + sd, 4);
        fire = sat(1.12 - rise + turmoil * (0.9 + 0.9 * sat(rise))) * exp(min(s, 0.0) / 5.0);
        // Thin at its root, where the paper shows through, and stronger in the gusts.
        fire *= fire * smoothstep(1.6, 0.9, rise) * mix(0.5, 1.0, smoothstep(0.0, 16.0, s)) * (0.62 + 0.5 * gust);
    }
    let warmth = max(sat(fire * 0.95), rim * gust * 0.95);
    let light = blackbody(sat(warmth));
    // Thick flame hides what's behind it; thin flame only lights it.
    let solid = sat(warmth * 1.25);
    color = vec4<f32>(light * solid, solid) + color * (1.0 - solid * 0.82);

    // Its glow on the window and in the air around.
    let glow = exp(-max(s, 0.0) / (flames * 0.75)) * exp(min(s, 0.0) / 9.0) * around * heat * (0.8 + 0.3 * gust);
    return lit(color, vec3<f32>(1.0, 0.36, 0.08) * glow * mix(0.1, 0.17, dark()));
}

/// The most embers the window breaks into here, against the web's 1500.
const EMBERS: i32 = 160;

/// An ember's color as it cools: white-hot, orange, then deep red.
fn cooling(age: f32) -> vec3<f32> {
    let heat = 0.95 - 0.62 * age;
    return vec3<f32>(min(1.0, heat * 2.3), pow(heat, 1.9) * 1.02, pow(heat, 4.5) * 0.92);
}

/// Embers break off where the fire reaches, rise, cool from white to red, and go out; one in five is ash, bigger,
/// slower and soon dark.
fn embers_at(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let f = full() > 0.5;
    let t = select(progress(), 1.0 - progress(), opening());
    let sway = min(size.y * 0.22, 95.0);
    let from_ = -sway * 0.72;
    let to = size.y + sway * 0.8 + 14.0;
    let count = min(select(EMBERS / 4, EMBERS, f), i32(size.x * size.y / select(320.0, 95.0, f)));
    var color = vec4<f32>(0.0);
    for (var i = 0; i < count; i++) {
        let start = vec2<f32>(chance(i, 0), chance(i, 1)) * size;
        // Most of them rise; none comes down below where it broke off or far to the side.
        if (px.y > start.y + 12.0 || abs(px.x - start.x) > 110.0 || px.y < start.y - 420.0) {
            continue;
        }
        let ash = chance(i, 2) < 0.2;
        let when = pow(sat((ahead(start, sway, 0.0) - from_) / (to - from_)), 1.0 / 1.15);
        let life = select(mix(0.25, 0.95, chance(i, 3)), mix(0.5, 1.0, chance(i, 3)), ash);
        let age = (t - when) * duration();
        if (age < 0.0 || age > life) {
            continue;
        }
        let vx = mix(-22.0, 22.0, chance(i, 4));
        let rise = select(mix(50.0, 190.0, chance(i, 5)), mix(20.0, 60.0, chance(i, 5)), ash) * select(0.5, 1.0, f);
        let sway_ = chance(i, 6) * 2.0 * PI;
        let big = select(mix(0.7, 1.9, chance(i, 7)), mix(1.4, 2.8, chance(i, 7)), ash);
        let part = age / life;
        let back = max(0.0, age - 0.022);
        let wander = sin(sway_ + age * 6.0) * 9.0 + sin(sway_ * 3.0 + age * 13.0) * 3.0;
        let wander_back = sin(sway_ + back * 6.0) * 9.0 + sin(sway_ * 3.0 + back * 13.0) * 3.0;
        let at = start + vec2<f32>(vx * age + wander * age * 1.6, -rise * age - 70.0 * age * age);
        let was = start + vec2<f32>(vx * back + wander_back * back * 1.6, -rise * back - 70.0 * back * back);
        let flicker = 0.7 + 0.3 * sin(sway_ * 7.0 + age * 40.0);
        let cold = ash && part > 0.25;
        let tint = select(cooling(part), select(vec3<f32>(0.2, 0.17, 0.15), vec3<f32>(0.42, 0.38, 0.36), dark() > 0.5), cold);
        let solid = select(pow(1.0 - part, 0.8) * flicker, 0.55 * (1.0 - part), cold);
        let glow = select(big * 3.2 * (1.0 - part), 0.0, cold);
        color = over(streak(px, was, at, big * (1.0 - 0.45 * part), glow, tint, solid), color);
    }
    return color;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    return over(embers_at(px), burning(px));
}
