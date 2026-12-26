// Shred: a copy of the element is fed out through its bottom edge in strips, which stream past, swing, then drop one by
// one and fade. The element grays as it goes, over a line of red where it's cut, and comes back. Smooth motion has
// shorter strips that don't swing, and no rattle.
//
// Own params: 0 how wide a strip is, 1 how far the strips hang, in points.

/// When the copy starts through, and when all of it is.
const FEEDS: f32 = 0.05;
const DONE: f32 = 0.6;

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let f = full();
    let hue = tinted();
    let running = eased(FEEDS, FEEDS + 0.08, t) * (1.0 - eased(DONE - 0.06, DONE + 0.06, t));
    let gray = eased(FEEDS, 0.35, t) * (1.0 - eased(0.66, 1.0, t));

    // The element rattles a hair while it runs, and loses its color from the bottom up.
    let rattle = f * running * 0.7 * vec2<f32>(0.4 * sin(t * 260.0), sin(t * 310.0));
    var card = picture(px + rattle);
    let faded = gray * mix(0.45, 0.85, sat(px.y / size.y));
    let level = dot(card.rgb, vec3<f32>(0.3, 0.6, 0.1));
    card = vec4<f32>(mix(card.rgb, vec3<f32>(level), faded), card.a);
    // The cut: red light along the bottom edge, inside it.
    let edge = edge_of(px);
    let up = size.y - px.y;
    // The cut follows the round corners a little way up.
    let round_x = min(px.x, size.x - px.x) < corner();
    let line = select(up, -edge, round_x);
    let along = select(1.0, 1.0 - eased(0.3, 0.8, up / max(corner(), 0.01)), round_x);
    let cut = running * sat(0.5 - edge * ratio());
    card = over(vec4<f32>(hue, 1.0) * cut * (0.32 * exp(-max(up, 0.0) / 9.0) + 0.9 * along * sat((1.6 - line) * ratio() + 0.5)), card);

    // The strips hang below it.
    let hangs = own(1u);
    let wide = size.x / max(round(size.x / own(0u)), 1.0);
    let i = i32(floor(px.x / wide));
    // Each from where the edge is at its middle. Where that slopes, it starts higher, behind the element.
    let higher = drawn_in((f32(i) + 0.5) * wide, size.x);
    let hidden = min(higher, wide);
    let down = px.y - size.y + higher;
    if (px.x < 0.0 || px.x > size.x || down < -hidden - 1.5 || card.a > 0.997) {
        return card;
    }
    let luck = chance(i, 1);
    // Each lets go in its own time, and falls faster and faster.
    let fall = between(DONE - 0.04 + 0.12 * chance(i, 2), 1.0, t);
    let drop = 0.75 * hangs * fall * fall;
    let fed = 1.05 * size.y * pow(between(FEEDS, DONE, t), 1.25);
    let at = down - drop;
    let end = min(fed, hangs * mix(0.45, 1.0, luck));
    // They swing more the further down they are, but never into each other.
    let slack = min(1.7, wide * 0.2) * f;
    let swing = slack * sin(at * 0.075 + 6.28 * chance(i, 3) + t * 21.0) * sat(at / 16.0);
    let x = px.x - (f32(i) + 0.5) * wide - swing;
    let half_ = wide * 0.5 - slack * 0.55 - 0.5;
    let there = sat((half_ - abs(x)) * ratio() + 0.5) * sat((end - at) * ratio() + 0.5) * sat((at + hidden) * ratio() + 1.0) * behind_it(edge);
    if (there <= 0.0) {
        return card;
    }
    // What's printed on it streams by, as the copy goes through.
    let across = clamp(px.x - swing, corner() * 0.4 + 1.0, size.x - corner() * 0.4 - 1.0);
    let in_ = min(drawn_in(across, size.x) + 3.0, size.y * 0.5);
    var strip = picture(vec2<f32>(across, clamp(size.y + at - fed, in_, size.y - in_)));
    // An element with no fill comes out as thin paper.
    strip = over(strip, vec4<f32>(mix(hue, vec3<f32>(1.0), 0.3), 1.0) * 0.2);
    let round_ = x / max(half_, 0.1);
    // Curled a little, so its sides are in shade, and darker right under the edge it comes out of.
    let shade = (1.0 - 0.26 * round_ * round_) * (1.0 - 0.34 * exp(-max(at, 0.0) / 5.0)) * mix(0.93, 1.0, f32(i & 1));
    // More of the red on a dark look, whose strips are near the page's own shade.
    strip = vec4<f32>(mix(strip.rgb, hue * strip.a, mix(0.07, 0.26, dark())) * shade, strip.a);
    return over(card, strip * there * (1.0 - eased(0.25, 1.0, fall)));
}
