// Bounce: something new has arrived. The element crouches, leaps with a slight stretch, hangs, and lands squashed from
// its bottom edge; each hop is lower and quicker than the last, and it settles like a spring. It stands on a ground seen
// almost from the side: its shadow lies there, tight and dark when it's down, wide and faint when it's up. Smooth motion
// makes one low hop.
//
// Own params: 0 how high the first hop goes, 1 how far the hardest landing squashes it, 2 how deep it stands on the
// ground, 3 how far from there its shadow is gone, 4 how flat the ground is seen, 5 how many hops, then three for each
// hop: when it leaves, when it lands, and how high it goes, of the first.

/// How much it stretches when it's fastest, of its hardest squash.
const STRETCH: f32 = 0.45;

struct Body {
    /// How high it is, of the first hop.
    up: f32,
    /// How squashed it is, of the hardest landing; under zero, stretched.
    squash: f32,
}

struct Hop {
    leaves: f32,
    lands: f32,
    high: f32,
}

fn hop(i: i32) -> Hop {
    let k = 6u + 3u * u32(i);
    return Hop(own(k), own(k + 1u), own(k + 2u));
}

fn body_at(t: f32) -> Body {
    // It crouches slowly and leaves at once.
    let crouch = t / hop(0).leaves;
    if (crouch < 1.0) {
        let push = between(0.6, 1.0, crouch);
        let deep = 0.75 * sqrt(hop(0).high);
        return Body(0.0, deep * eased(0.0, 0.65, crouch) - (deep + STRETCH * sqrt(hop(0).high)) * push * push);
    }
    let count = i32(own(5u));
    for (var i = 0; i < count; i++) {
        let h = hop(i);
        // How fast it goes at the ground, of the first hop.
        let speed = sqrt(h.high);
        if (t < h.lands) {
            let v = abs(2.0 * between(h.leaves, h.lands, t) - 1.0);
            return Body(h.high * (1.0 - pow(v, 2.3)), -STRETCH * speed * v * v);
        }
        if (i + 1 < count && t < hop(i + 1).leaves) {
            let u = between(h.lands, hop(i + 1).leaves, t);
            return Body(0.0, speed * sin(PI * u) - STRETCH * mix(speed, sqrt(hop(i + 1).high), u));
        }
    }
    // The last landing rings out.
    let last = hop(count - 1);
    let since = (t - last.lands) * duration();
    let ring = exp(-since / 0.05) * (1.0 - eased(0.4, 0.8, between(last.lands, 1.0, t)));
    return Body(0.0, sqrt(last.high) * ring * (1.5 * sin(since * 42.0) - STRETCH * cos(since * 42.0)));
}

/// The picture lifted and squashed. Its bottom edge gives most, and swells a little to the sides.
fn body(px: vec2<f32>, b: Body) -> vec4<f32> {
    let size = window_size();
    let squash = b.squash * own(1u);
    let above = size.y - px.y - b.up * own(0u);
    let s = sat(above / (size.y - squash));
    let wider = 1.0 + 1.1 * squash * (1.0 - 0.7 * s) / size.x;
    return picture(vec2<f32>(
        size.x * 0.5 + (px.x - size.x * 0.5) / wider,
        size.y - above - squash * s * (2.0 - s),
    ));
}

/// How far px, taken as a place on the ground, is from the foot of the element: under zero below it.
fn from_foot(px: vec2<f32>) -> f32 {
    let size = window_size();
    let deep = own(2u);
    let q = abs(vec2<f32>(px.x - size.x * 0.5, (px.y - size.y) / own(4u))) - vec2<f32>(size.x * 0.5 - corner() * 0.5, deep)
        + deep;
    return length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0) - deep;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let b = body_at(t);
    let color = body(px, b);
    let far_ = from_foot(px);
    let height = b.up * own(0u);
    if (color.a >= 1.0 || far_ >= own(3u)) {
        return color;
    }

    // The shadow: softer, wider and fainter with height, and darkest right where it touches the ground.
    let settled = eased(hop(i32(own(5u)) - 1).lands, 0.93, t);
    let soft = 11.0 + height;
    let pool = (1.0 - smoothstep(-soft, soft, far_ - 0.3 * height)) * mix(0.34, 0.2, sat(height / 24.0));
    let touch = (1.0 - smoothstep(-6.0, 9.0, far_)) * 0.3 * exp(-height / 3.0);
    let shade = (1.0 - (1.0 - pool) * (1.0 - touch)) * eased(0.0, hop(0).leaves, t) * (1.0 - settled);
    return over(color, vec4<f32>(0.0, 0.0, 0.0, shade));
}
