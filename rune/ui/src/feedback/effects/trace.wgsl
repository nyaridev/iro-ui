// Trace: one bright point leaves the middle of the left side and runs a lap of the edge clockwise, gathering speed and
// drawing a fine line that shifts from cyan through purple to pink. It meets its start with a small spark, the whole
// line lights evenly, and a narrow sheen crosses the face once, as a hologram seal catches the light. Smooth motion has
// no sheen and less glow.
//
// Own params: 0-2 the first color, 3-5 the second, 6-8 the third (all linear).

/// When the lap closes, when the whole line is lit, and when it starts to fade.
const MET: f32 = 0.56;
const LIT: f32 = 0.66;
const FADES: f32 = 0.76;

fn own_color(k: u32) -> vec3<f32> {
    return rune_linear_to_srgb(vec3<f32>(own(k), own(k + 1u), own(k + 2u)));
}

/// The line's color `u` of the way round, 0 to 1. The last of the lap turns back to the first color, so the ends match.
fn hue(u: f32) -> vec3<f32> {
    let at = fract(u);
    let there = mix(own_color(0u), own_color(3u), smoothstep(0.05, 0.42, at));
    let back = mix(own_color(6u), own_color(0u), smoothstep(0.86, 1.0, at));
    return mix(there, back, smoothstep(0.45, 0.78, at));
}

/// As bright as `color` goes, for light rather than pigment.
fn bright(color: vec3<f32>) -> vec3<f32> {
    return mix(color, color / max(max(color.r, max(color.g, color.b)), 0.01), 0.75);
}

/// How much light has to be laid on as pigment over `under`, 0 to 1: added light doesn't show on what's light. A light
/// look can hold a dark button, so it goes by the picture and, past the edge, by the look.
fn pale(under: vec4<f32>) -> f32 {
    let shows = dot(under.rgb, vec3<f32>(0.3, 0.6, 0.1)) + (1.0 - under.a) * (1.0 - dark());
    return smoothstep(0.4, 0.8, shows);
}

/// Light on what's there, added or as `pigment`.
fn shine(under: vec4<f32>, color: vec3<f32>, much: f32, pigment: f32) -> vec4<f32> {
    let a = sat(much);
    return mix(lit(under, bright(color) * a), over(vec4<f32>(color * a, a), under), pigment);
}

/// How far round a point is, 0 to 1 clockwise from the middle of the left side; `p` runs from the element's middle,
/// `quarter` is a quarter of the lap.
fn round_at(p: vec2<f32>, inner: vec2<f32>, quarter: f32) -> f32 {
    let c = abs(p) - inner;
    var s = select(quarter - abs(p.y), abs(p.x), c.y >= c.x);
    if (c.x > 0.0 && c.y > 0.0) {
        s = inner.x + corner() * atan2(c.x, c.y);
    }
    // `s` runs from the middle of the top or bottom to the middle of a side.
    if (p.y > 0.0) {
        s = 2.0 * quarter - s;
    }
    if (p.x < 0.0) {
        s = -s;
    }
    return fract(s / (4.0 * quarter) + 0.25);
}

/// The point `u` of the way round, from the element's middle.
fn point_at(u: f32, inner: vec2<f32>, quarter: f32) -> vec2<f32> {
    // From the middle of the top, one way or the other.
    let s = (u - 0.25) * 4.0 * quarter;
    let turn = select(s, s - 4.0 * quarter, s > 2.0 * quarter);
    let far = abs(turn);
    let q = min(far, 2.0 * quarter - far);
    let arc = PI * 0.5 * corner();
    var p = vec2<f32>(q, inner.y + corner());
    if (q > inner.x + arc) {
        p = vec2<f32>(inner.x + corner(), quarter - q);
    } else if (q > inner.x) {
        let angle = (q - inner.x) / max(corner(), 0.001);
        p = inner + corner() * vec2<f32>(sin(angle), cos(angle));
    }
    return vec2<f32>(select(-p.x, p.x, turn > 0.0), select(-p.y, p.y, far > quarter));
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    var color = picture(px);
    if (t <= 0.0 || t >= 1.0) {
        return color;
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let f = full();
    let calm = mix(0.6, 1.0, f);
    // A button gets a finer light than a window.
    let scale = clamp(pow(small / 70.0, 0.35), 0.75, 1.5);
    let edge = edge_of(px);
    let within = sat(0.5 - edge * ratio());
    let left = 1.0 - glide(between(FADES, 1.0, t));

    // The sheen: a slanted band of the line's colors, white in its middle, across the face once the line is lit.
    let band = clamp(size.x * 0.07, 7.0, 34.0);
    let crossed = eased(MET + 0.03, 0.93, t);
    // It starts and ends clear of the face, slant and all.
    let clear = 3.0 * band + 0.225 * size.y;
    let across = (px.x + 0.45 * (px.y - size.y * 0.5) - mix(-clear, size.x + clear, crossed)) / band;
    let sheen = f * within * exp(-across * across);
    if (sheen > 0.002) {
        // By what the face is made of, just under its top edge: a white label on a dark button takes no color from it.
        let face = pale(picture(vec2<f32>(size.x * 0.5, 3.0)));
        color = shine(color, hue(0.42 - 0.3 * across), 0.2 * sheen, face);
        color = shine(color, vec3<f32>(1.0), 0.1 * sheen * sheen * sheen, face);
    }

    // Deep inside and far outside there's only the sheen.
    let glows = 26.0;
    if (abs(edge) > glows) {
        return color;
    }
    let p = px - size * 0.5;
    let inner = size * 0.5 - corner();
    let quarter = inner.x + inner.y + PI * 0.5 * corner();
    let lap = 4.0 * quarter;
    let u = round_at(p, inner, quarter);
    let head = pow(sat(t / MET), 1.5);
    // How far behind the head this is, in points: what's ahead isn't drawn yet.
    let behind = (head - u) * lap;
    let drawn = sat(behind * ratio() + 0.5) * eased(0.0, 0.03, t);
    let fresh = exp(-max(behind, 0.0) / (0.16 * lap)) * (1.0 - eased(MET, LIT, t));
    let seal = eased(MET, LIT, t);
    let flash = seal * (1.0 - eased(LIT, FADES + 0.12, t));

    // The line's own glow, more on the page than on the face. It ends before the middle, where the sides would show a
    // seam, and before the room does.
    let far = abs(edge);
    let ends = 1.0 - eased(0.3, 1.0, far / min(glows, select(glows, small * 0.5, edge < 0.0)));
    // Once it's closed, the colors slide on round the line a little.
    let tone = hue(u + 0.22 * seal * (t - MET) * 2.0);
    // Where nothing is drawn yet, the light comes from whichever end of the line is nearer: its head or its start.
    let to_start = (1.0 - u) * lap;
    let from_start = behind < 0.0 && to_start < -behind;
    let gap = select(max(-behind, 0.0), to_start, from_start);
    let warm = select(fresh, exp(-head / 0.16) * (1.0 - seal), from_start);
    let off = length(vec2<f32>(far, gap));
    let pigment = pale(color);
    color = shine(color, tone, (0.45 * warm * exp(-off / (scale * mix(2.5, 5.0, warm)))
        + 0.14 * exp(-off / (scale * 3.0))) * eased(0.0, 0.05, t) * ends * calm * left, pigment);
    color = shine(color, tone, 0.4 * flash * exp(-far / (scale * 5.0)) * ends * calm * left, pigment);
    let thick = scale * (1.3 + 1.1 * fresh * fresh + 0.7 * flash);
    let line = sat((thick * 0.5 - far) * ratio() + 0.5) * drawn * left * mix(0.8, 1.0, max(fresh, flash));
    color = over(vec4<f32>(mix(tone, bright(tone), max(0.4, flash)), 1.0) * line, color);

    // The head: white where it's hottest, its color round it, and light falling off from there.
    let since = t - MET;
    let alight = eased(0.0, 0.04, t) * (1.0 - eased(0.0, 0.05, since));
    let spark_ = eased(-0.01, 0.015, since) * pow(1.0 - between(0.015, 0.2, since), 2.0);
    let way = p - point_at(head, inner, quarter);
    let near = length(way) / (scale * calm);
    let here = hue(head);
    color = shine(color, here, (0.55 * alight + 0.6 * spark_) * exp(-near / (3.6 + 3.0 * spark_)) * ends * calm, pigment);
    // The spark throws four short rays.
    let arm = scale * 20.0 * eased(-0.01, 0.06, since);
    let rays = f * spark_ * max(
        exp(-abs(way.y) * 1.8) * pow(1.0 - sat(abs(way.x) / max(arm, 0.01)), 2.0),
        exp(-abs(way.x) * 1.8) * pow(1.0 - sat(abs(way.y) / max(arm, 0.01)), 2.0));
    let power = max(alight, spark_);
    let body = max(power * sat(1.7 * exp(-near * near / 4.0)), rays);
    color = over(vec4<f32>(bright(here), 1.0) * body, color);
    let hot = max(power * exp(-near * near / (1.5 + spark_)), rays * rays);
    return over(vec4<f32>(0.95 * hot), color);
}
