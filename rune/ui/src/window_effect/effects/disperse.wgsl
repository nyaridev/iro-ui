// Disperse (web/src/effects/window/disperse.ts): a gust takes the window apart. It lights up along a ragged front that
// crosses it against the wind, and what the front reaches comes loose as grains, each still in the window's own
// colors: they lift off, swirl, shrink and fade downwind. Opening blows them back into place. Smooth motion lets them
// drift only a little.
//
// The web draws tens of thousands of grains, one quad each; Rune has no instancing, so each pixel works out which
// grain landed on it instead: for each of three speeds, it follows the gust back to where it came from, and draws the
// grain there as a dot.
// shortcut: a grain's own small head start (the web's `0.05 * random`) is left out, so grains of one speed fly in
// streams rather than each its own way; give each its head start back once Rune draws instances.

/// How long a grain flies, of the whole.
const LIFE: f32 = 0.44;
/// How many speeds the grains fly at, and how many steps back each pixel follows the gust.
const SPEEDS: i32 = 3;
const STEPS_BACK: i32 = 6;

fn cell_size() -> f32 {
    let size = window_size();
    return max(2.5, sqrt(size.x * size.y / 60000.0));
}

/// When the front reaches the grain at `p`: the side the wind blows to goes first.
fn taken(p: vec2<f32>) -> f32 {
    let at = p / window_size();
    let way = 0.82 * (1.0 - at.x) + 0.18 * at.y;
    let ragged = 0.5 + 0.8 * fbm(p / 90.0 + seed(), 3);
    return (1.0 - LIFE) * clamp(0.02 + 0.76 * way + 0.2 * ragged + 0.025, 0.0, 1.0);
}

/// Where a grain that starts at `p` has flown to at `t`, as speed `k` of `SPEEDS` carries it, and how far into its
/// flight it is.
fn flown(p: vec2<f32>, t: f32, k: i32) -> vec3<f32> {
    let pace = mix(0.55, 1.3, (f32(k) + 0.5) / f32(SPEEDS));
    let age = (t - taken(p)) / (LIFE * 0.85);
    if (age <= 0.0) {
        return vec3<f32>(0.0, 0.0, age);
    }
    let a = min(age, 1.0);
    let s = seed();
    // The gust carries it up and away, faster and faster; eddies toss it, wide slow ones and small quick ones.
    var way = vec2<f32>(1.0, -0.42) * 300.0 * pow(a, 1.8) * pace;
    let wide = p / 110.0 + vec2<f32>(-1.6 * t, 0.9 * t) + s;
    let small = p / 26.0 + vec2<f32>(-3.0 * t, 1.4 * t) + s;
    way += vec2<f32>(noise(wide), noise(wide + 37.0)) * 130.0 * pow(a, 1.3);
    way += vec2<f32>(noise(small), noise(small + 37.0)) * 34.0 * a;
    return vec3<f32>(way * mix(0.4, 1.0, full()), age);
}

/// The part of the window that's still whole.
fn rest(px: vec2<f32>, t: f32) -> vec4<f32> {
    let own_ = picture(px);
    // The window's shadow goes with it.
    if (edge_of(px) > 0.5) {
        return own_ * (1.0 - smoothstep(0.0, 0.35, t));
    }
    let cell = cell_size();
    let left = taken((floor(px / cell) + 0.5) * cell) - t;
    if (left <= 0.0) {
        return vec4<f32>(0.0);
    }
    // It glows just before it goes.
    let heat = exp(-left / 0.016) * step(0.0001, t) * mix(0.4, 0.62, dark());
    let light = mix(accent(), spark(), 0.5 + 0.5 * noise(px / 38.0));
    return vec4<f32>(mix(own_.rgb, light * own_.a, heat), own_.a);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    // The last grains are too faint to open with: it starts a little before them.
    let t = select(progress(), 0.88 * (1.0 - progress()), opening());
    var color = rest(px, t);
    let cell = cell_size();
    let size = window_size();
    for (var k = 0; k < SPEEDS; k++) {
        // Back along the gust to where a grain of this speed came from, a half step at a time.
        var start = px;
        for (var i = 0; i < STEPS_BACK; i++) {
            let f = flown(start, t, k);
            start += 0.5 * (px - f.xy - start);
        }
        if (start.x < 0.0 || start.y < 0.0 || start.x > size.x || start.y > size.y) {
            continue;
        }
        let grain = vec2<i32>(floor(start / cell));
        let h = random(grain + vec2<i32>(4096));
        // Each grain flies at one of the speeds.
        if (i32(floor(h.y * f32(SPEEDS))) != k) {
            continue;
        }
        let middle = (vec2<f32>(grain) + 0.5) * cell;
        let f = flown(middle, t, k);
        let age = f.z;
        if (age <= 0.0 || age >= 1.0) {
            continue;
        }
        // One in forty comes toward you; the rest shrink to dots of their color.
        let near = step(0.975, h.x);
        let grow = mix(1.0, mix(0.62, 1.6, near), smoothstep(0.0, 0.5, age));
        let round_ = smoothstep(0.0, 0.2, age);
        let solid = 1.0 - smoothstep(0.45, 1.0, age);
        let lit_ = smoothstep(0.0, 0.35, age);
        let at = (px - (middle + f.xy)) / (cell * 0.5 * grow);
        if (max(abs(at.x), abs(at.y)) > 1.0) {
            continue;
        }
        // A grain starts as its own piece of the window and ends as a dot of its color.
        var own_ = picture(middle + at * cell * 0.5 * (1.0 - round_));
        let dot_ = 1.0 - smoothstep(0.55, 1.0, length(at));
        own_ *= mix(1.0, dot_, round_) * solid;
        let light = mix(accent(), spark(), h.y);
        own_ = vec4<f32>(mix(own_.rgb, light * own_.a, lit_ * mix(0.5, 0.72, dark())), own_.a);
        color = over(own_, color);
    }
    return color;
}
