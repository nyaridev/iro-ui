// Trace: a comet of light runs a lap of the edge, clockwise from the middle of the top, strongest at its head (white on
// a dark look) with a long tail that thins to nothing. Coming home it runs on a little and melts into the edge, which lights softly all round
// once and goes out. Smooth motion has a shorter tail and less glow.

/// When the comet starts to melt, when it has, and when the whole edge is lit.
const MELTS: f32 = 0.56;
const MELTED: f32 = 0.78;
const LIT: f32 = 0.72;
/// Where the head is when it stops, in laps: past its start, so it never stands still while it can be seen.
const LAPS: f32 = 1.2;

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    let under = picture(px);
    let edge = edge_of(px);
    let far = abs(edge);
    let glows = 26.0;
    if (t <= 0.0 || t >= 1.0 || far > glows) {
        return under;
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let calm = mix(0.65, 1.0, full());
    // A button gets a finer light than a window.
    let scale = clamp(pow(small / 70.0, 0.35), 0.8, 1.6);
    let p = px - size * 0.5;

    let head = LAPS * eased(0.0, 0.84, t);
    let tail = max(0.0, head - mix(0.3, 0.46, full()));
    // The nearest point of the comet: the edge right beside this one, or whichever of its ends is closer round the lap.
    let u = lap_at(p);
    let turn = round((head + tail) * 0.5 - u);
    let here = clamp(u + turn, tail, head);
    let off = select(length(p - lap_point(here)), far, here == u + turn);
    // 0 at the end of the tail, 1 at the head.
    let along = sat((here - tail) / max(head - tail, 0.0001));
    let bright = pow(along, 1.7) * eased(0.02, 0.16, t) * (1.0 - eased(MELTS, MELTED, t));

    // Inside, the light ends well before the middle, where the sides would show a seam; and before the room does.
    let inner = select(glows, min(glows, small * 0.3), edge < 0.0);
    let ends = 1.0 - eased(0.2, 1.0, far / inner);
    // What's under decides how the light is laid: the page past the edge, the face just inside it.
    let face = picture(vec2<f32>(size.x * 0.5, 3.0));
    let pale = mix(1.0 - dark(), smoothstep(0.45, 0.8, dot(face.rgb, vec3<f32>(0.3, 0.6, 0.1))), sat(0.5 - edge));
    let hue = tinted();
    let light = mix(hue, vec3<f32>(1.0), 0.25 * (1.0 - pale));
    // Less of it on the face than on the page, so a label keeps its contrast.
    let share = select(1.0, 0.36, edge < 0.0) * ends * calm;

    var color = under;
    color = shine(color, light, bright * share * (0.6 * exp(-off / (scale * 3.0)) + 0.3 * exp(-off / (scale * 8.0))), pale);

    // The whole edge, as the comet melts into it.
    let closed = eased(MELTS - 0.04, LIT, t) * (1.0 - eased(LIT, 1.0, t));
    color = shine(color, light, closed * share * (0.34 * exp(-far / (scale * 3.5)) + 0.1 * exp(-far / (scale * 9.0))), pale);
    let rim = sat((0.75 * scale - far) * ratio() + 0.5) * closed * 0.75;
    color = over(vec4<f32>(light, 1.0) * rim, color);

    // The comet itself, thinner and fainter toward its tail. White at its head would vanish on a light page.
    let thick = scale * mix(0.35, 1.35, along);
    let body = sat((thick - off) * ratio() + 0.5) * min(1.6 * bright, 1.0);
    let hot = smoothstep(0.55, 1.0, along) * 0.85 * dark();
    return over(vec4<f32>(mix(light, vec3<f32>(1.0), hot), 1.0) * body, color);
}
