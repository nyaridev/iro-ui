// Unlock: the element turns into a padlock for a moment. A shackle rises out of its top edge, strains twice, then pops:
// it jumps up and swings open, the element drops under it and springs back, and light runs down from the lock along its
// edge. The shackle sinks away again. Smooth motion has no strain and a calmer pop.
//
// Own params: 0 the shackle's radius in points, 1 how thick it is.

/// When the shackle is up, when it pops, and when it goes.
const UP: f32 = 0.16;
const POPS: f32 = 0.32;
const GOES: f32 = 0.72;

/// Points from the shackle's edge, under zero inside; `p` from between its feet, y up. Its left leg goes further down,
/// so it stays in the lock when the shackle jumps; its right one ends at the foot.
fn shackle(p: vec2<f32>) -> f32 {
    let r = own(0u);
    let leg = 0.45 * r;
    var d = abs(length(p - vec2<f32>(0.0, leg)) - r);
    if (p.y < leg) {
        let left = vec2<f32>(p.x + r, min(p.y + 1.6 * r, 0.0));
        let right = vec2<f32>(p.x - r, min(p.y + 0.35 * r, 0.0));
        d = min(length(left), length(right));
    }
    return d - own(1u) * 0.5;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let f = full();
    let r = own(0u);
    let after = max(t - POPS, 0.0);
    let popped = step(POPS, t);
    // Out to 1 with a spring past it.
    let sprung = popped * (1.0 - exp(-11.0 * after) * cos(mix(9.0, 24.0, f) * after));

    // The pop kicks the element down, and it springs back.
    let kick = clamp(small * 0.014, 1.5, 4.5) * mix(0.4, 1.0, f) * popped * exp(-9.0 * after) * sin(20.0 * after);
    let at = px - vec2<f32>(0.0, kick);
    var color = picture(at);
    let edge = edge_of(at);
    let hue = tinted();

    // Light leaves the lock and runs down both sides, brightest at its front.
    let u_ = lap_at(at - size * 0.5);
    let away = 2.0 * min(u_, 1.0 - u_);
    let front = 1.25 * (1.0 - pow(1.0 - between(POPS, 0.74, t), 2.0));
    let lit_ = popped * smoothstep(-0.02, 0.12, front - away) * exp(-max(front - away, 0.0) * 1.9) * (1.0 - eased(0.6, 0.95, t));
    let glows = clamp(small * 0.05, 5.0, 14.0);
    // Off all four sides at once, so no crease runs in from the corners.
    let sides = exp(-at / glows) + exp((at - size) / glows);
    // And it ends before the middle of an icon, where the two sides' light would meet in a crease.
    let inner = sat(0.5 - edge * ratio()) * (1.0 - eased(0.16, 0.4, -edge / small)) * 0.5 * (1.0 - (1.0 - sat(sides.x)) * (1.0 - sat(sides.y)));
    let line = sat((1.1 - abs(edge)) * ratio() + 0.5);
    let light = mix(hue, vec3<f32>(1.0), 0.15 * dark());
    color = over(vec4<f32>(light, 1.0) * sat(lit_ * inner), color);
    let outer = select(0.0, 0.42 * exp(-edge / (glows * 0.6)) * (1.0 - eased(8.0, 20.0, edge)), edge > 0.0);

    // The shackle stands behind the element, on the middle of its top edge.
    // From rest, a little past its place, and back.
    let x = t / UP;
    let rises = 1.0 - exp(-6.0 * x) * (cos(8.0 * x) + 0.75 * sin(8.0 * x));
    let sinks = glide(between(GOES, 0.98, t));
    let strain = f * (1.0 - popped) * eased(UP, UP + 0.03, t) * sin((t - UP) * 78.0);
    let tall = 1.45 * r + own(1u);
    let lifts = 0.5 * r * sprung;
    let base = vec2<f32>(size.x * 0.5, kick + tall * (1.0 - rises) - lifts - 0.09 * r * abs(strain) + (tall + lifts + 2.0) * sinks);
    // It swings about its left leg.
    let hinge = vec2<f32>(-r, 0.0);
    let p = turned((px - base) * vec2<f32>(1.0, -1.0) - hinge, -(0.42 * sprung + 0.035 * strain)) + hinge;
    let d = shackle(p);
    let metal = sat(-d * ratio() + 0.5) * upper(px);

    // Three short strokes fly off the pop.
    let u = between(0.0, 0.2, after);
    let middle = vec2<f32>(size.x * 0.5 + r * 0.8, -0.95 * r);
    let q = px - middle;
    // To the side it opens to, the middle one a little up.
    let angle = atan2(-q.y, q.x);
    let slice = 0.52;
    let nearest = clamp(round((angle - 0.36) / slice), -1.0, 1.0);
    let ray = turned(q * vec2<f32>(1.0, -1.0), -(0.36 + nearest * slice));
    let from_ = r * (0.75 + 0.9 * (1.0 - pow(1.0 - u, 2.5)));
    let long = r * 0.55 * (1.0 - u);
    let off = length(vec2<f32>(ray.x - clamp(ray.x, from_, from_ + long), ray.y));
    let strokes = f * popped * step(u, 0.999) * sat((own(1u) * 0.32 - off) * ratio() + 0.5);

    var behind = vec4<f32>(light, 1.0) * outer * lit_;
    behind = over(vec4<f32>(light, 1.0) * strokes, behind);
    behind = over(vec4<f32>(light, 1.0) * metal, behind);
    color = over(color, behind * behind_it(edge));
    return over(vec4<f32>(light, 1.0) * line * sat(lit_ * 1.2), color);
}
