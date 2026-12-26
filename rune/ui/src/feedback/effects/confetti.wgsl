// Confetti: two poppers go off at the element's lower corners, up and inward. Foil and paper fan out over it, slow in
// the air, flip and sway as they come down, and fade before they land. A few are near, large and a little soft, most are
// small and far; long ribbons curl among them. What sinks over the lower half fades first, so its text stays clear.
//
// No pixel goes through every piece. The air slows all of a layer's pieces alike, so they keep the order they were fired
// in: a grid that grows out of the popper, each piece in its own cell, each column of cells sinking at its own pace.
// Worked backward from a pixel, that names the four cells whose pieces can reach it.
//
// Own params: 0 how far the farthest piece is fired, 1-2 which way, inward and up, 3 how large everything is, 4 steps
// for the pieces: four cells in each of three depths for each popper, 5 how many ribbons, 6-20 five colors.

/// How quickly the air slows them, per second.
const DRAG: f32 = 3.2;
/// Toward the light: the top left.
const LIGHT: vec2<f32> = vec2<f32>(-0.55, -0.83);

/// How far of its way a piece has come after `time` seconds, 0 to 1.
fn flown(time: f32) -> f32 {
    return 1.0 - exp(-DRAG * time);
}

/// How far one has sunk that falls at `pace` once the air holds it.
fn sunk(pace: f32, time: f32) -> f32 {
    return pace * (time - flown(time) / DRAG);
}

/// One of six colors, by a number from 0 to 1.
fn color_of(pick: f32) -> vec3<f32> {
    let k = u32(pick * 5.999);
    if (k == 5u) {
        return spark();
    }
    return param3(42u + 3u * k);
}

/// How much of a piece at `at` still shows: it fades at the end of its `life`, or sooner where it sinks over the
/// element's lower half.
fn lasting(at: vec2<f32>, time: f32, life: f32) -> f32 {
    let size = window_size();
    let beside = smoothstep(-4.0, 10.0, max(-at.x, at.x - size.x));
    // On a button, that's all of it.
    let from_ = 0.46 * sat(size.y / 220.0 - 0.2);
    let low = eased(from_, from_ + 0.26, at.y / size.y) * eased(0.3, 0.6, time) * (1.0 - beside);
    return (1.0 - eased(life - 0.45, life, time)) * (1.0 - low) * (1.0 - eased(size.y, size.y + 24.0, at.y));
}

/// A flat piece seen at `q` from its middle, `half_` its size: tipped by the angle `tip` about its long side, with a
/// thin edge and a deeper back. Foil lets a sharp glint run across it as it turns to the light.
fn scrap(q: vec2<f32>, half_: vec2<f32>, disk: bool, tip: f32, turn: f32, color: vec3<f32>, foil: f32, soft: f32) -> vec4<f32> {
    let up = cos(tip);
    let over_ = sin(tip);
    let high = half_.y * abs(up);
    let thick = min(0.11 * half_.y + 0.25, 0.9) * abs(over_);
    // The face, and the edge below it that shows as it tips.
    let face = vec2<f32>(q.x, q.y + thick);
    var far = max(abs(q.x) - half_.x, abs(q.y) - high - thick);
    var face_far = max(abs(face.x) - half_.x, abs(face.y) - high);
    if (disk) {
        let round_ = half_.x * sqrt(max(1.0 - (q.x / half_.x) * (q.x / half_.x), 0.0)) * high / half_.x;
        far = max(abs(q.x) - half_.x, abs(q.y) - round_ - thick);
        face_far = abs(face.y) - round_;
    }
    let cover = sat(0.5 - far * ratio() / soft);
    let on_face = sat(1.5 - face_far * ratio() / soft);
    // Which way it leans on the screen, and how far that is toward the light.
    let lean = dot(turned(vec2<f32>(0.0, over_ * sign(up)), turn), LIGHT);
    var tone = color * select(0.8, 1.0, up > 0.0) * (0.98 + 0.2 * lean);
    let across = 0.6 * q.x / half_.x + 0.5 * face.y / max(high, 0.5);
    let glint = exp(-pow((across - 2.6 * lean + 0.9) * 2.6, 2.0));
    tone = mix(tone, vec3<f32>(1.0), glint * mix(0.18, mix(0.7, 0.92, dark()), foil));
    tone = mix(color * 0.62, tone, on_face);
    return vec4<f32>(clamp(tone, vec3<f32>(0.0), vec3<f32>(1.0)) * cover, cover);
}

/// The pieces over px, the nearest first.
fn pieces(px: vec2<f32>, time: f32) -> vec4<f32> {
    let size = window_size();
    let big = own(3u);
    let s = i32(seed());
    var color = vec4<f32>(0.0);
    for (var n = 0; n < i32(own(4u)); n++) {
        let layer = n / 4;
        let near = f32(2 - layer / 2);
        let right = layer % 2;
        // The right one goes off a moment later.
        let age = time - 0.07 * f32(right);
        if (age <= 0.0) {
            continue;
        }
        let grown = flown(age);
        // Cells of 36, 56 and 112 points once they've spread.
        let cell = big * (36.0 + near * (2.0 + 18.0 * near)) * grown;
        let from_ = vec2<f32>(size.x * f32(right), size.y);
        let inward = 1.0 - 2.0 * f32(right);
        let column = i32(floor((px.x - from_.x) * inward / cell - 0.5)) + n % 2;
        let lane = random(vec2<i32>(column * 131 + layer * 7919, s));
        let drop = sunk(big * (105.0 + 26.0 * near) * mix(0.7, 1.3, lane.x), age);
        let row = i32(floor((from_.y - px.y + drop) / cell - 0.5)) + (n / 2) % 2;
        let id = vec2<i32>(column * 131 + row * 17389 + layer * 7919, s + 31);
        let one = random(id);
        // Where it was fired to, and whether that's within the fan: thick in its middle, ragged at its edges.
        let fired = (vec2<f32>(f32(column), f32(row)) + 0.5 + 0.8 * (one - 0.5)) * cell / grown;
        let out_ = length(fired);
        let two = random(id + vec2<i32>(5, 7));
        let wide = dot(fired, vec2<f32>(own(1u), own(2u))) / max(out_, 0.001);
        let thick = smoothstep(0.76, 0.96, wide) * mix(0.72, 0.95, 0.5 * near);
        if (two.x > thick || out_ > own(0u) * mix(0.8, 1.0, two.y) || out_ < mix(0.34, 0.48, two.y) * own(0u)) {
            continue;
        }
        let three = random(id + vec2<i32>(11, 3));
        let four = random(id + vec2<i32>(17, 13));
        // It never leaves the reach of its cell, so it starts small and sways only as far as there's room.
        let half_size = min(big * (2.3 + near * (0.3 + 1.1 * near)) * mix(0.85, 1.25, three.x), 0.24 * cell);
        let beat = mix(2.4, 4.4, three.y);
        let sway = min(big * (9.0 + 5.0 * near), 0.58 * cell - 1.5 * half_size) * sin(age * beat + 6.3 * four.x) * eased(0.1, 0.9, age);
        let at = from_ + vec2<f32>(fired.x * inward * grown + sway, drop - fired.y * grown);
        if (distance(px, at) > 1.5 * half_size + 1.5) {
            continue;
        }
        let shown_ = lasting(at, age, duration() * mix(0.7, 0.95, two.y * 7.0 - floor(two.y * 7.0)));
        if (shown_ <= 0.0) {
            continue;
        }
        let turn = 6.3 * four.y + (three.x - 0.5) * 5.0 * age + 0.5 * cos(age * beat + 6.3 * four.x);
        // It tumbles fast while it's thrown, slower as it floats.
        let tip = 6.3 * one.x + mix(4.5, 9.0, four.x) * (age + 0.8 * grown);
        let kind = fract(four.y * 9.0);
        var shape = vec2<f32>(half_size, 0.8 * half_size);
        if (kind < 0.45) {
            shape = vec2<f32>(1.3 * half_size, 0.55 * half_size);
        }
        let soft = 1.0 + 1.6 * near * max(near - 1.0, 0.0);
        color = over(color, scrap(turned(px - at, -turn), shape, kind > 0.8, tip, turn, color_of(three.y), step(0.4, one.y), soft) * shown_);
        if (color.a > 0.99) {
            break;
        }
    }
    return color;
}

/// Long ribbons that unroll as they're thrown, then curl slowly down.
fn ribbons(px: vec2<f32>, time: f32) -> vec4<f32> {
    let size = window_size();
    let big = own(3u);
    var color = vec4<f32>(0.0);
    for (var k = 0; k < i32(own(5u)); k++) {
        let right = k % 2;
        let age = time - 0.07 * f32(right) - 0.02;
        if (age <= 0.0) {
            continue;
        }
        let id = vec2<i32>(k * 977 + 41, i32(seed()) + 211);
        let one = random(id);
        let two = random(id + vec2<i32>(5, 7));
        let inward = 1.0 - 2.0 * f32(right);
        // Spread over the fan by turns, not by chance, so they never bunch up.
        let part = (f32(k / 2) + 0.2 + 0.6 * one.x) * 2.0 / own(5u);
        let aim = turned(vec2<f32>(own(1u), own(2u)), 0.6 * (part - 0.5));
        let far = own(0u) * mix(0.62, 0.92, one.y);
        let at = vec2<f32>(size.x * f32(right), size.y) + vec2<f32>(aim.x * inward, -aim.y) * far * flown(age)
            + vec2<f32>(9.0 * big * sin(age * 2.1 + 6.3 * two.x) * eased(0.2, 1.0, age), sunk(big * mix(70.0, 95.0, two.y), age));
        let half_ = big * mix(22.0, 34.0, two.x) * eased(0.0, 0.35, age);
        let curl = big * mix(4.0, 6.5, two.y) * eased(0.05, 0.5, age);
        if (distance(px, at) > half_ + curl + 3.0) {
            continue;
        }
        let shown_ = lasting(at, age, duration() * mix(0.78, 0.95, one.x));
        // It flies along its way, then hangs and rocks.
        let hang = turned(vec2<f32>(0.0, -1.0), 0.75 * sin(age * 1.7 + 6.3 * one.y));
        let along = normalize(mix(vec2<f32>(aim.x * inward, -aim.y), hang, eased(0.15, 0.8, age)));
        let d = px - at;
        let u = dot(d, along);
        let v = dot(d, vec2<f32>(-along.y, along.x));
        // A coil seen from its side: it runs to and fro, and shows its back on every way back.
        let around = u / (big * 4.6) + age * 5.0 + 6.3 * one.x;
        let slope = curl / (big * 4.6) * cos(around);
        let girth = big * mix(0.5, 1.7, abs(cos(around))) * sqrt(sat(1.15 - abs(u) / max(half_, 0.1)));
        let gap = abs(v - curl * sin(around)) / sqrt(1.0 + slope * slope) - girth;
        let cover = sat(0.5 - gap * ratio()) * sat((half_ - abs(u)) * ratio()) * shown_;
        if (cover > 0.0) {
            let front = smoothstep(-0.15, 0.15, cos(around));
            let tint = color_of(fract(two.x * 5.0));
            let glint = exp(-pow((sin(around + 0.6) - 0.35) * 4.0, 2.0)) * front;
            let tone = mix(tint * mix(0.72, 1.0, front), vec3<f32>(1.0), 0.75 * glint);
            color = over(color, vec4<f32>(tone * cover, cover));
        }
    }
    return color;
}

/// The poppers going off: a short burst of light from each lower corner, along the way they fire.
fn pops(px: vec2<f32>, time: f32) -> vec4<f32> {
    var color = vec4<f32>(0.0);
    for (var right = 0; right < i32(0.34 * own(5u)); right++) {
        let age = time - 0.07 * f32(right);
        let flash = eased(0.0, 0.05, age) * (1.0 - eased(0.05, 0.34, age));
        let d = (px - vec2<f32>(window_size().x * f32(right), window_size().y)) * vec2<f32>(1.0 - 2.0 * f32(right), -1.0);
        let far = length(d) / (own(3u) * 78.0 * (0.4 + 0.6 * eased(0.0, 0.2, age)));
        if (flash <= 0.0 || far >= 1.0) {
            continue;
        }
        let facing = dot(d, vec2<f32>(own(1u), own(2u))) / max(length(d), 0.001);
        let ray = 0.6 + 0.4 * noise(vec2<f32>(atan2(d.y, d.x) * 5.0, seed() + f32(right) * 9.0));
        let light = flash * pow(1.0 - far, 1.7) * mix(0.18, 1.0, smoothstep(0.45, 1.0, facing)) * ray * 0.9;
        let warm = mix(param3(45u), vec3<f32>(1.0), 0.75 * light);
        color = over(color, vec4<f32>(warm * light, light));
    }
    return color;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let under = picture(px);
    let time = progress() * duration();
    if (time <= 0.0 || progress() >= 1.0) {
        return under;
    }
    return over(over(pieces(px, time), over(ribbons(px, time), pops(px, time))), under);
}
