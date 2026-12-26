// Burst: a small firework goes off behind the element. A flash swells around it in soft shafts and lights its rim, the
// element gives one small pop, and sparks shoot out from its outline in uneven clusters: streaks with hot heads and
// small embers, which slow in the air, fall and burn out one by one. As they go, a few four-pointed glints twinkle on.
// All of it passes behind the element, so its content stays clear.
//
// Every spark has its own stretch of the outline to leave from, so each pixel only looks at those that left near it.
//
// Own params: 0 how far the farthest spark flies, 1 how far it has fallen by the end, 2 points of outline to each
// stretch, 3 how many of them a pixel looks at, 4-6 and 7-9 two more colors, 10 how many glints.

/// How quickly the air slows a spark, per second.
const DRAG: f32 = 5.0;
/// Sparks that leave together, from nearly one place.
const CLUSTER: i32 = 6;

/// The outline as two halves that mirror each other through the middle, each a long side, a corner, a short side and
/// a corner. `half_way` is the length of one.
fn half_way() -> f32 {
    let straight = window_size() - 2.0 * corner();
    return straight.x + straight.y + PI * corner();
}

struct Edge {
    at: vec2<f32>,
    out_: vec2<f32>,
}

/// The place `along` the outline, clockwise from the top left, and which way is out there.
fn outline_at(along: f32) -> Edge {
    let size = window_size();
    let c = corner();
    let flat_ = size * 0.5 - c;
    let arc = 0.5 * PI * c;
    let turned_over = along >= half_way();
    let u = along - select(0.0, half_way(), turned_over);
    var middle = vec2<f32>(flat_.x, flat_.y);
    var angle = 0.5 * PI;
    let side = 2.0 * flat_.x + arc;
    if (u < side) {
        angle = max(u - 2.0 * flat_.x, 0.0) / max(c, 0.001);
        middle = vec2<f32>(min(u, 2.0 * flat_.x) - flat_.x, -flat_.y);
    } else {
        let v = u - side;
        angle += max(v - 2.0 * flat_.y, 0.0) / max(c, 0.001);
        middle.y = min(v, 2.0 * flat_.y) - flat_.y;
    }
    let out_ = vec2<f32>(sin(angle), -cos(angle));
    let from_middle = (middle + out_ * c) * select(1.0, -1.0, turned_over);
    return Edge(size * 0.5 + from_middle, out_ * select(1.0, -1.0, turned_over));
}

/// How far along the outline the nearest place to `px` is, for a px outside it.
fn along_of(px: vec2<f32>) -> f32 {
    let size = window_size();
    let c = corner();
    let flat_ = size * 0.5 - c;
    let arc = 0.5 * PI * c;
    var q = px - size * 0.5;
    var start = 0.0;
    if (q.x < -flat_.x || (q.x <= flat_.x && q.y > 0.0)) {
        q = -q;
        start = half_way();
    }
    if (q.x <= flat_.x) {
        return start + q.x + flat_.x;
    }
    let past = q - flat_;
    if (q.y < -flat_.y) {
        return start + 2.0 * flat_.x + atan2(past.x, -(q.y + flat_.y)) * c;
    }
    let side = start + 2.0 * flat_.x + arc + min(q.y, flat_.y) + flat_.y;
    return side + select(0.0, atan2(past.y, past.x) * c, q.y > flat_.y);
}

/// One of its three colors: the spark's own most of the time.
fn color_of(pick: f32) -> vec3<f32> {
    if (pick < 0.5) {
        // Deeper on a light look, to stand out from the flash of the same color.
        return mix(param3(40u), tinted(), mix(0.6, 1.0, dark()));
    }
    // A deep color glows a little on a dark look.
    return mix(param3(select(43u, 40u, pick < 0.76)), vec3<f32>(1.0), 0.18 * dark());
}

/// A tapering spark from its tail `a` to its head `b`, bent by `bow` at its middle: hot at its head on a dark look,
/// deep in color on a light one.
fn ember(px: vec2<f32>, a: vec2<f32>, b: vec2<f32>, bow: vec2<f32>, girth: f32, color: vec3<f32>, solid: f32) -> vec4<f32> {
    let way = b - a;
    let flat_ = clamp(dot(px - a, way) / max(dot(way, way), 0.0001), 0.0, 1.0);
    let at = px - bow * 4.0 * flat_ * (1.0 - flat_);
    let along = clamp(dot(at - a, way) / max(dot(way, way), 0.0001), 0.0, 1.0);
    let far = length(at - a - way * along);
    let half_ = girth * 0.5 * mix(0.3, 1.0, along);
    let body = sat((half_ - far) * ratio() + 0.5) * min(half_ * 2.0 * ratio(), 1.0);
    let off = (px - b) / (girth * 2.4);
    let shine = mix(0.12, 0.42, dark()) * exp(-dot(off, off));
    let alpha = solid * max(body * sqrt(mix(0.01, 1.0, along)), shine);
    let hot = body * smoothstep(0.5, 1.0, along) * mix(0.0, 0.9, dark());
    return vec4<f32>(mix(color, vec3<f32>(1.0), hot) * alpha, alpha);
}

/// A four-pointed glint, `size` from its middle to a point.
fn glint(q: vec2<f32>, size: f32, color: vec3<f32>, solid: f32) -> vec4<f32> {
    let p = abs(q);
    let long_ = max(p.x, p.y) / size;
    let thin = 0.24 * size * pow(max(1.0 - long_, 0.0), 2.2);
    let body = sat((thin - min(p.x, p.y)) * ratio() + 0.5) * step(long_, 1.0) * min(thin * 2.0 * ratio(), 1.0);
    let far = length(q) / size;
    let shine = mix(0.2, 0.38, dark()) * exp(-far * far * 5.0);
    let alpha = solid * max(body, shine);
    let hot = body * (1.0 - 0.8 * sat(far)) * mix(0.35, 0.95, dark());
    return vec4<f32>(mix(color, vec3<f32>(1.0), hot) * alpha, alpha);
}

/// Where a spark is, `age` seconds after it left `start` on its way `far`: it slows in the air and falls.
fn flight(start: vec2<f32>, far: vec2<f32>, age: f32) -> vec2<f32> {
    let flown = 1.0 - exp(-DRAG * age);
    return start + far * flown + vec2<f32>(0.0, own(1u) * (age - flown / DRAG) / (duration() - 1.0 / DRAG));
}

/// How likely a cluster is to leave from here, 0 to 1: most do at the corners and along the upper half.
fn crowd(at: vec2<f32>) -> f32 {
    let half_ = window_size() * 0.5;
    let from_middle = (at - half_) / half_;
    let corner_ = smoothstep(0.6, 0.95, min(abs(from_middle.x), abs(from_middle.y)));
    let upper = smoothstep(1.0, -0.3, from_middle.y);
    return mix(0.15, 0.62, upper) + 0.5 * corner_ * mix(0.3, 1.0, upper);
}

/// Every spark over px, `time` seconds in: a few long streaks, some shorter ones and small embers.
fn sparks(px: vec2<f32>, time: f32) -> vec4<f32> {
    let reach = own(0u);
    let big = clamp(reach / 84.0, 0.75, 1.3);
    let whole = 2.0 * half_way();
    let count = max(i32(whole / (own(2u) * f32(CLUSTER))), 1) * CLUSTER;
    let apart = whole / f32(count);
    let looks = min(i32(own(3u)), count);
    let first = i32(floor(along_of(px) / apart)) - looks / 2;
    let middle = window_size() * 0.5;
    let s = i32(seed());
    var color = vec4<f32>(0.0);
    for (var k = 0; k < looks; k++) {
        let i = (first + k + count) % count;
        // Its cluster leaves from around the middle of its stretch, the sparks a little apart.
        let member = i % CLUSTER;
        let all = random(vec2<i32>((i - member) * 977 + 11, s));
        let one = random(vec2<i32>(i * 977, s));
        let edge = outline_at((f32(i - member) + f32(CLUSTER) * mix(0.34, 0.66, all.x) + one.x - 0.5) * apart);
        // A button has room for few clusters, so all of them leave.
        let crowded = crowd(edge.at);
        let likely = max(crowded, 1.5 - f32(count) / 50.0);
        if (distance(px, edge.at) > reach + own(1u) + 18.0 || all.y > likely || one.y > 0.84) {
            continue;
        }
        let two = random(vec2<i32>(i * 977 + 31, s));
        let three = random(vec2<i32>(i * 977 + 62, s));
        let four = random(vec2<i32>(i * 977 + 93, s));
        // What it is: how far it flies, how thick it is, how long it burns and how far behind its tail runs.
        var kind = vec4<f32>(mix(0.12, 0.5, two.y), mix(1.3, 1.9, three.x), mix(0.35, 0.72, three.y), 0.06);
        var late = 0.16 * four.x;
        if (two.x < select(0.06, 0.72, member % 3 == 0)) {
            kind = vec4<f32>(mix(0.72, 1.0, two.y), mix(2.3, 2.8, three.x), mix(0.55, 0.8, three.y), 0.18);
            late = 0.05 * four.x;
        } else if (two.x < 0.5) {
            kind = vec4<f32>(mix(0.36, 0.78, two.y), mix(1.8, 2.4, three.x), mix(0.4, 0.68, three.y), 0.12);
            late = 0.1 * four.x;
        }
        // The clusters don't all go off at once.
        let age = time - late - 0.07 * fract(all.y * 13.0);
        let life = kind.z * duration();
        if (age <= 0.0 || age >= life) {
            continue;
        }
        // Out from the element's middle, the cluster fanning wide, but never back over it.
        let five = random(vec2<i32>(i * 977 + 124, s));
        var way = turned(normalize(normalize(edge.at - middle) + 0.7 * edge.out_), 0.3 * (f32((member * 5 + 2) % CLUSTER) - 2.5 + 1.4 * (five.x - 0.5)));
        way = normalize(way + edge.out_ * max(0.4 - dot(way, edge.out_), 0.0));
        // Some clusters are weak and some strong, the strongest at the corners.
        let power = min(mix(0.5, 1.0, fract(all.x * 11.0)) + max(crowded - 0.62, 0.0), 1.0);
        let far = way * reach * kind.x * power;
        let start = edge.at - edge.out_ * 3.0;
        let part = age / life;
        let girth = kind.y * big * (1.0 - 0.4 * part);
        let head = flight(start, far, age);
        // Its tail is where it was a moment ago, longer as it slows, and never shorter than it's thick.
        let back = max(age - kind.w * (1.0 + 0.6 * part), 0.0);
        let flown = head - flight(start, far, back);
        let tail = head - flown * max(girth * 2.2 / max(length(flown), 0.01), 1.0);
        let bow = flight(start, far, 0.5 * (age + back)) - (head - 0.5 * flown);
        let flicker = 1.0 - 0.35 * part * (0.5 + 0.5 * sin(four.y * 40.0 + age * 50.0));
        let solid = (1.0 - part * part * part) * flicker;
        color = over(ember(px, tail, head, bow, girth, color_of(five.y), solid), color);
    }
    return color;
}

/// A few glints that twinkle on where the sparks have been, as those go out: two large ones, the rest small. They hang
/// over the upper half, turning and sinking a little.
fn glints(px: vec2<f32>) -> vec4<f32> {
    let reach = own(0u);
    let count = i32(own(10u));
    let big = clamp(reach / 84.0, 0.75, 1.3);
    let size = window_size();
    // From halfway down one side, over the top, to halfway down the other.
    let side = half_way() - size.x + 2.0 * corner();
    let run = size.x - 2.0 * corner() + side;
    let large = i32(3.0 * chance(count, 0));
    var color = vec4<f32>(0.0);
    for (var k = 0; k < count; k++) {
        let one = random(vec2<i32>(k * 977 + 7, i32(seed()) + 5077));
        let two = random(vec2<i32>(k * 977 + 38, i32(seed()) + 5077));
        let along = run * (f32(k) + mix(0.15, 0.85, one.x)) / f32(count) - 0.5 * side;
        let edge = outline_at(select(along, along + 2.0 * half_way(), along < 0.0));
        let part = between(mix(0.26, 0.46, two.x), mix(0.83, 0.92, two.y), progress());
        let at = edge.at + edge.out_ * reach * mix(0.16, 0.44, one.y) + vec2<f32>(0.0, 0.1 * reach * part);
        if (part <= 0.0 || part >= 1.0 || distance(px, at) > 18.0) {
            continue;
        }
        let whole = select(mix(5.0, 6.5, fract(two.x * 9.0)), 9.5, k % 3 == large) * big;
        // Bright at once, and once more before it goes.
        let breath = 0.78 + 0.22 * cos(part * 3.0 * PI);
        let now = whole * eased(0.0, 0.16, part) * (1.0 - eased(0.78, 1.0, part)) * breath;
        if (now > 0.3) {
            let turn = (one.x - 0.5) * (1.2 + 2.0 * part);
            color = over(glint(turned(px - at, turn), now, color_of(fract(two.y * 7.0)), sat(now)), color);
        }
    }
    return color;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let time = progress() * duration();
    // The flash stays closer than the farthest sparks.
    let reach = 0.78 * own(0u);

    // One small pop, a point or two at the edges and never more on a big window.
    let pop = min(0.018, 5.0 / max(size.x, size.y)) * eased(0.0, 0.07, time) * (1.0 - eased(0.07, 0.36, time));
    let at = size * 0.5 + (px - size * 0.5) / (1.0 + pop);
    var color = picture(at);
    var light = vec4<f32>(0.0);

    let d = edge_of(at);
    let flash = eased(0.0, 0.06, time) * pow(1.0 - eased(0.03, 0.46, time), 1.6);
    if (flash > 0.0) {
        // Shafts of light, cut by one noise that runs along the outline.
        let from_middle = at - size * 0.5;
        let nearest = at - from_middle * max(d, 0.0) / max(length(from_middle), 0.001);
        let shaft = 0.5 + 0.5 * noise(nearest / 21.0 + seed());
        let hue = tinted();
        // It lights a thin rim of the element itself, thinner on a button, clear of its label.
        let deep = min(4.0, 0.06 * min(size.x, size.y));
        let rim = flash * exp(min(d, 0.0) / deep) * mix(0.4, 0.55, dark()) * color.a * step(d, 0.5);
        color = over(vec4<f32>(mix(hue, vec3<f32>(1.0), 0.45 * dark() * flash) * rim, rim), color);

        let swell = reach * (0.12 + 0.36 * (1.0 - exp(-9.0 * time))) * (0.55 + 0.9 * shaft);
        let glow = flash * exp(-max(d, 0.0) / swell) * (1.0 - smoothstep(0.6 * reach, reach, d)) * mix(0.62, 0.8, dark());
        let hot = mix(hue, vec3<f32>(1.0), 0.65 * dark() * flash * exp(-max(d, 0.0) / (0.2 * reach)));
        light = vec4<f32>(hot * glow, glow);
    }
    // Under the element nothing would show.
    if (color.a < 0.996) {
        light = over(glints(px), over(sparks(px, time), light));
    }
    return over(color, light);
}
