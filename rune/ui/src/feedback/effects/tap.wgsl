// Tap: a press on a pane of firm gel. It gives under a fingertip at its middle, in a shallow dimple that draws the
// picture in, springs back, and lets one clean ring go. The ring is a ridge in the surface, not a painted line: it
// bends the picture as it passes, glints where it's turned to the light and shades itself where it's turned away. It
// leaves fast, slows and thins, and the pane's own rim catches a last bit of light where it arrives. A second, much
// weaker ring follows. In smooth motion there's no second ring, and the first barely bends anything.
//
// The dimple and the rings are one surface: all that's drawn comes from how steep it is at a pixel, and which way.

/// Toward the light, across the pane: the top left.
const LIGHT: vec2<f32> = vec2<f32>(-0.6, -0.8);
/// The part of it that's the press going down; then the surface lets go.
const PRESS: f32 = 0.11;
/// How much later the second ring leaves, and how strong it is.
const SECOND_AFTER: f32 = 0.17;
const SECOND: f32 = 0.25;

/// How steep a round bump `x` widths from its middle is: 1 at its steepest, on the side past the middle.
fn steep(x: f32) -> f32 {
    return 2.3316 * x * exp(-x * x);
}

/// A ring on its way out: where it is, how wide and how strong.
struct Ring {
    at: f32,
    wide: f32,
    strong: f32,
}

/// The ring `u` of its way from the fingertip to the corners.
fn ring_at(u: f32, touch: f32, reach: f32) -> Ring {
    let left = 1.0 - sat(u);
    return Ring(
        mix(reach, touch * 0.55, pow(left, 2.3)),
        touch * mix(0.12, 0.3, left),
        eased(0.0, 0.14, u) * pow(left, 1.25),
    );
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    let out_ = edge_of(px);
    if (t <= 0.0 || t >= 1.0 || out_ > 0.5) {
        return picture(px);
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let f = full();
    let d = px - size * 0.5;
    let r = length(d);
    let way = d / max(r, 0.001);
    let touch = min(small * 0.42, 36.0 + 0.05 * max(size.x, size.y));

    // The dimple goes down with the finger, then springs back a hair too far and settles.
    let free = max(t - PRESS, 0.0);
    let spring = exp(-8.0 * free) * (cos(13.0 * free) + 0.615 * sin(13.0 * free));
    let down = sat(t / PRESS);
    let dent = down * (2.0 - down) * spring * (1.0 - eased(0.6, 0.95, t)) * mix(0.6, 1.0, f);

    // The rings, as it lets go.
    let u = free / (1.0 - PRESS);
    let reach = length(size) * 0.5;
    let a = ring_at(u, touch, reach);
    let b = ring_at((u - SECOND_AFTER) / (1.0 - SECOND_AFTER), touch, reach);
    let strong_a = a.strong * mix(0.55, 1.0, f);
    let strong_b = b.strong * SECOND * f;
    let slope_a = -steep((r - a.at) / a.wide) * strong_a;
    let slope_b = -steep((r - b.at) / b.wide) * strong_b;
    let slope_dent = steep(r / touch) * dent;

    // It bends the picture as a lens would: a ridge draws it larger, a dimple smaller. The pane's own edge holds still.
    let loose = 1.0 - smoothstep(-min(small * 0.2, 14.0), -1.0, out_);
    // The rings bend less the farther they are, so text they cross stays text.
    let bend = loose * mix(0.35, 1.0, f)
        * (0.17 * touch * slope_dent + 0.21 * (a.wide * slope_a * strong_a + b.wide * slope_b * strong_b));
    let color = picture(px + way * bend);

    // Lit from the top left: a soft shade on what's turned away, a fine glint on what's turned to it. Glass shades a
    // little wherever it's steep, which closes the ring on a white card, where no glint shows.
    let inside = sat(0.5 - out_ * ratio());
    let turned_ = -dot(way, LIGHT);
    let ridge = slope_a + slope_b;
    let facing = turned_ * ridge;
    let dip = turned_ * slope_dent;
    let line = exp(-pow((out_ + 1.0) / 0.8, 2.0));
    // The rim catches light where the ring reaches it, less on something small, where it would crowd the label.
    let arrives = line * strong_a * exp(-pow((r - a.at) / (a.wide * 1.6), 2.0)) * (0.35 + 0.65 * abs(turned_))
        * clamp(small / 140.0, 0.45, 1.0);
    let shade = inside * (0.2 * max(-facing, 0.0) + 0.2 * max(-dip, 0.0) + 0.06 * abs(ridge + slope_dent)
        + 0.22 * (1.0 - dark()) * arrives);
    let glint = 0.75 * pow(max(facing, 0.0), 4.0) + 0.14 * pow(max(dip, 0.0), 1.5) + 0.6 * dark() * arrives;
    return lit(
        vec4<f32>(color.rgb * (1.0 - shade * vec3<f32>(1.0, 0.86, 0.62)), color.a),
        vec3<f32>(0.94, 0.97, 1.0) * glint * inside * color.a,
    );
}
