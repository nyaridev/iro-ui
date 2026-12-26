// Success: two points of light leave the middle of the top edge, race down either side and meet at the bottom. Where they
// touch, a glint opens and a soft wave runs up through the element, bending its picture. The rim closes behind the wave
// into one even line, clicks shut at the top, holds a beat and lets go. Smooth motion has a shallower wave, less glow
// and no glint streak.

/// When the two lights meet, when the rim has closed, and when it starts to let go.
const MET: f32 = 0.37;
const CLOSED: f32 = 0.64;
const LETS_GO: f32 = 0.74;
/// A tail ends where its head was this long ago, so it stretches as the head gathers speed and runs in after it.
const LAG: f32 = 0.16;
/// The line runs this far inside the edge.
const INSET: f32 = 0.75;

/// The line round the element, from its middle: half its size, its corner, where its corners' centers are, and how long
/// it is from the middle of the top down one side to the middle of the bottom.
struct Track {
    half_: vec2<f32>,
    corner: f32,
    inner: vec2<f32>,
    length_: f32,
}

fn track_of() -> Track {
    let half_ = window_size() * 0.5 - INSET;
    let r = max(corner() - INSET, 0.0);
    let inner = half_ - r;
    return Track(half_, r, inner, 2.0 * (inner.x + inner.y) + PI * r);
}

/// How far along the track the nearest point to `p` is; `p` is on the right half.
fn along(k: Track, p: vec2<f32>) -> f32 {
    let c = vec2<f32>(p.x, abs(p.y)) - k.inner;
    var s = k.inner.x + k.corner * atan2(c.x, c.y);
    if (min(c.x, c.y) <= 0.0) {
        // Inside a corner one side's place runs into the other's, so the glow there has no crease.
        let soft = max(-max(c.x, c.y), 0.001);
        let side = k.inner.x + PI * 0.5 * k.corner - c.y;
        s = mix(clamp(p.x, 0.0, k.inner.x), side, smoothstep(-soft, soft, c.x - c.y));
    }
    return select(s, k.length_ - s, p.y > 0.0);
}

/// The point `s` along the track, on the right half.
fn point_at(k: Track, s: f32) -> vec2<f32> {
    let u = min(s, k.length_ - s);
    let arc = PI * 0.5 * k.corner;
    var p = vec2<f32>(u, k.half_.y);
    if (u > k.inner.x + arc) {
        p = vec2<f32>(k.half_.x, k.inner.y - (u - k.inner.x - arc));
    } else if (u > k.inner.x) {
        let angle = (u - k.inner.x) / max(k.corner, 0.001);
        p = k.inner + k.corner * vec2<f32>(sin(angle), cos(angle));
    }
    return vec2<f32>(p.x, select(-p.y, p.y, s > k.length_ * 0.5));
}

/// How far the lights have come at `t`, 0 to 1: they gather speed and arrive with it.
fn run(t: f32) -> f32 {
    return pow(sat(t / MET), 1.75);
}

/// How much of a line `width` thick covers a point `far` from its middle; thinner than a pixel, it fades.
fn covered(far: f32, width: f32) -> f32 {
    return sat((width * 0.5 - far) * ratio() + 0.5) * min(width * ratio(), 1.0);
}

/// Light on the picture: added on a dark look, laid on as pigment on a light one, where added light doesn't show.
fn shine(under: vec4<f32>, color: vec3<f32>, much: f32) -> vec4<f32> {
    let a = sat(much);
    if (dark() > 0.5) {
        return lit(under, color * a);
    }
    return over(vec4<f32>(color * a, a), under);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let calm = mix(0.6, 1.0, full());
    // A button gets a smaller light than a window.
    let scale = clamp(sqrt(small / 220.0), 0.5, 1.4);

    // The wave leaves the meeting, fast at first, and is spent as it passes the far corners.
    let from_ = px - vec2<f32>(size.x * 0.5, size.y);
    let r = length(from_);
    let reach = length(vec2<f32>(size.x * 0.5, size.y));
    let wide = clamp(reach * 0.16, 10.0, 80.0);
    let gone = between(MET, 0.8, t);
    let front = (reach + 2.0 * wide) * (1.0 - pow(1.0 - gone, 1.7));
    let z = (r - front) / wide;
    let strength = eased(0.0, 0.12, gone) * pow(1.0 - gone, 0.8) * sat(r / wide);
    let crest = exp(-z * z) * strength;
    let slope = z * crest * 2.33;
    let bend = clamp(small * 0.014, 1.0, 6.0) * mix(0.4, 1.0, full()) * (1.0 - 0.6 * gone);
    // Everything below is drawn on the bent element, so the rim stays on its edge.
    let at = px - from_ / max(r, 0.001) * slope * bend;
    var color = picture(at);

    let edge = edge_of(at);
    let within = sat(0.5 - edge * ratio());
    let tint = tinted();
    // The same hue as bright as it goes: what the light looks like where it's strongest.
    let vivid = mix(tint, tint / max(tint.r, max(tint.g, tint.b)), mix(0.55, 0.8, dark()));

    // The wave leans on the light: one side of it is in shade, and its front carries the color.
    color = vec4<f32>(color.rgb * (1.0 - 0.025 * sat(-slope) * within), color.a);
    let carried = exp(-(z - 0.35) * (z - 0.35) * 1.6) * strength * within;
    color = shine(color, vivid, carried * mix(0.17, 0.15, dark()) * calm);

    // Where on the line this is, the left half being the right one in a mirror.
    let k = track_of();
    let p = vec2<f32>(abs(at.x - size.x * 0.5), at.y - size.y * 0.5);
    let s = along(k, p);
    let far = abs(edge + INSET);
    // Light spilling off the line is gone before the room ends, and before the middle, where the sides would show a seam.
    let outside = 1.0 - eased(0.4, 1.0, edge / (room().x - 2.0));
    let inside = 1.0 - sat(-edge / (small * 0.5));
    let spill = outside * inside * inside;

    // The tail: thin and faint where it ends, thick and bright at the head.
    let head = run(t) * k.length_;
    let end = run(t - LAG) * k.length_;
    let ahead = max(s - head, 0.0);
    let body = sat((s - end) / max(head - end, 0.01)) * eased(0.0, 0.03, t);
    let tail = body * body;
    // The rim closes from the meeting back up to the top, as the wave does.
    let shut = 1.0 - pow(1.0 - between(MET, CLOSED, t), 2.0);
    let closing = 1.25 * (1.0 - shut);
    let let_go = 1.0 - glide(between(LETS_GO, 1.0, t));
    let rim = smoothstep(closing - 0.25, closing, s / k.length_) * eased(MET, MET + 0.04, t) * let_go;
    let click = eased(CLOSED - 0.08, CLOSED, t) * (1.0 - eased(CLOSED, CLOSED + 0.16, t));

    // The glow under the line. Closing, it draws in tight to the edge; letting go, it loosens again.
    let loose = mix(4.0, 8.0, 1.0 - let_go) + 4.0 * click;
    let glow = 0.5 * tail * exp(-length(vec2<f32>(far, ahead)) / (scale * mix(3.0, 8.0, body)))
        + rim * (0.26 + 0.2 * click) * exp(-far / (scale * loose));
    color = shine(color, vivid, glow * spill * calm);
    let run_ = tail * covered(far, scale * mix(0.5, 3.4, tail * body)) * sat(1.0 - ahead * ratio());
    let line = max(run_, rim * covered(far, sqrt(scale) * (1.5 * let_go + 0.4 * click)));
    color = over(vec4<f32>(mix(tint, vivid, max(0.25 + 0.3 * click, run_)) * line, line), color);

    // The heads, both seen from here so their light crosses the middle, and the glint they become.
    let lights = point_at(k, head);
    let near = length(p - lights);
    let other = length(p - vec2<f32>(-lights.x, lights.y));
    let since = t - MET;
    let alight = eased(0.0, 0.04, t) * (1.0 - eased(0.0, 0.05, since));
    let flash = eased(0.0, 0.02, since) * pow(1.0 - between(0.02, 0.26, since), 2.2);
    let halo = scale * (4.5 + 7.0 * flash);
    let glare = exp(-near / halo) + exp(-other / halo);
    color = shine(color, vivid, (0.5 * alight + 0.4 * flash) * glare * outside * calm);
    // The glint opens along the edge, thinning to nothing at both tips.
    let tip = sat(1.0 - p.x / (scale * mix(20.0, 72.0, eased(0.0, 0.1, since))));
    let ray = flash * full() * select(0.0, 1.0, p.y > 0.0);
    // Each point is white where it's hottest and the color round it, with no edge between the two.
    let hot = min(near, other) / (scale * calm);
    let grown = 1.0 + 0.9 * flash;
    let point = max(alight, flash) * sat(1.7 * exp(-hot * hot / (4.6 * grown * grown)));
    let pigment = max(point, ray * covered(far, scale * 5.0 * tip * tip));
    color = over(vec4<f32>(vivid * pigment, pigment), color);
    var white = max(alight, flash) * exp(-hot * hot / (1.9 * grown * grown));
    white = max(white, ray * covered(far, scale * 3.0 * tip * tip * tip));
    // And so is the start of its tail, down the middle of the line.
    let blaze = pow(body, 10.0) * sat(1.0 - ahead * ratio()) * alight;
    white = max(white, mix(0.6, 0.85, dark()) * blaze * covered(far, scale * 1.6 * blaze));
    return over(vec4<f32>(vec3<f32>(white), white) * 0.95, color);
}
