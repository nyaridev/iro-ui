// Whoosh: the element draws back, then flicks forward and sends off a paper plane. The plane swoops low over it, climbs
// out past its top edge with a fine trail behind it, and is gone. Smooth motion has a smaller plane, a shorter trail and
// no flick.
//
// Own params: 0 the plane's length in points, 1 how far over the top edge it goes, 2 how many pieces its trail has.

/// When the plane leaves, and when it's out of sight.
const LEAVES: f32 = 0.14;
const AWAY: f32 = 0.9;

/// Where the plane is, `u` of its way along.
fn flight(u: f32) -> vec2<f32> {
    let size = window_size();
    let from_ = size * vec2<f32>(0.2, 0.6);
    let low = size * vec2<f32>(0.66, 0.98);
    let to = vec2<f32>(size.x * 0.9, -own(1u));
    return mix(mix(from_, low, u), mix(low, to, u), u);
}

/// From `p` to the line between `a` and `b`.
fn from_line(p: vec2<f32>, a: vec2<f32>, b: vec2<f32>) -> f32 {
    let way = b - a;
    return length(p - a - way * sat(dot(p - a, way) / dot(way, way)));
}

/// How far from the edge of a paper plane one unit from its middle to its nose, flying to the right; under zero inside.
fn plane(p: vec2<f32>) -> f32 {
    let q = vec2<f32>(p.x, abs(p.y));
    let nose = vec2<f32>(1.0, 0.0);
    let tip = vec2<f32>(-0.8, 0.75);
    let notch = vec2<f32>(-0.45, 0.0);
    let off = min(from_line(q, nose, tip), from_line(q, tip, notch));
    let inside = q.y * (tip.x - nose.x) > (q.x - nose.x) * tip.y && q.y * (tip.x - notch.x) < (q.x - notch.x) * tip.y;
    return select(off, -off, inside);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let f = full();

    // It draws back, flicks past its place and settles.
    let give = clamp(size.x * 0.014, 2.5, 6.0) * f;
    let after = max(t - LEAVES, 0.0);
    let flick = 1.7 * exp(-9.0 * after) * sin(17.0 * after) - eased(0.0, LEAVES, t) * exp(-14.0 * after);
    // The top moves further than the bottom, so it leans into it.
    let lean = 1.0 + 0.5 * (0.5 - px.y / size.y);
    var color = picture(px - vec2<f32>(give * flick * lean, 0.0));

    // The trail and the plane, over it all.
    let u = eased(0.0, AWAY, t);
    let shows = eased(LEAVES - 0.03, LEAVES + 0.08, t) * (1.0 - eased(0.76, AWAY, t));
    if (shows <= 0.0) {
        return color;
    }
    let long = own(0u) * mix(0.55, 1.0, eased(LEAVES, 0.45, t));
    let pieces = own(2u);
    let tail = max(u - mix(0.24, 0.42, f), 0.0);
    var trail = 0.0;
    var a = flight(tail);
    for (var k = 1; k <= i32(pieces); k++) {
        let along = f32(k) / pieces;
        let b = flight(mix(tail, u, along));
        let way = b - a;
        let at = clamp(dot(px - a, way) / max(dot(way, way), 0.001), 0.0, 1.0);
        let here = along - (1.0 - at) / pieces;
        let half_ = long * 0.095 * here;
        trail = max(trail, here * sat((half_ - length(px - a - way * at)) * ratio() + 0.5));
        a = b;
    }
    let hue = tinted();
    let light = mix(hue, vec3<f32>(1.0), 0.25 * dark());
    // Pale over a dark spot and blue over a pale one, so the trail shows on a picture too.
    let under = dot(color.rgb, vec3<f32>(0.3, 0.6, 0.1)) + (1.0 - color.a) * (1.0 - dark());
    let ink_ = mix(vec3<f32>(1.0), mix(hue, vec3<f32>(1.0), 0.25), smoothstep(0.6, 0.9, under));
    color = over(vec4<f32>(ink_, 1.0) * trail * 0.8 * shows, color);

    let nose = flight(min(u + 0.012, 1.0)) - flight(max(u - 0.012, 0.0));
    let ahead = nose / max(length(nose), 0.001);
    let d = px - flight(u) - ahead * long * 0.2;
    // Seen a little from the side as it banks.
    let p = vec2<f32>(dot(d, ahead), dot(d, vec2<f32>(-ahead.y, ahead.x)) / 0.86) / long;
    let edge = plane(p) * long;
    // It's cut out with a white border, like a sticker, and casts a shadow: it stays in sight over anything.
    let border = clamp(long * 0.11, 1.3, 2.6);
    let rim = sat((border - edge) * ratio() + 0.5);
    let below = d - vec2<f32>(0.0, long * 0.22);
    let fall = max(plane(vec2<f32>(dot(below, ahead), dot(below, vec2<f32>(-ahead.y, ahead.x)) / 0.86) / long) * long, 0.0);
    color = over(vec4<f32>(0.0, 0.0, 0.0, 0.3 * exp(-fall / (long * 0.2)) * (1.0 - eased(3.0, 9.0, fall)) * shows), color);
    let body = sat(-edge * ratio() + 0.5);
    // The fold down its middle, open at the back.
    let fold = body * sat((0.055 * (0.62 - p.x) - abs(p.y)) * long * ratio() + 0.5);
    color = over(vec4<f32>(1.0) * rim * shows, color);
    color = over(vec4<f32>(light, 1.0) * body * shows, color);
    return over(vec4<f32>(1.0) * fold * shows, color);
}
