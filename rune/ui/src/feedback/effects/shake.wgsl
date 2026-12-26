// Shake: no. The element is knocked from side to side between two walls, at once and with a slight lean, each swing
// shorter than the last. The side that hits gives a hair and flares: a hot line at that edge, its light falling off
// inward, and a glow that stays a moment on the wall it hit. The rest of the outline keeps a faint ember until it has
// come to rest. Smooth motion makes shorter swings and one soft flare on each side.
//
// Own params: 0 how far the first swing goes, 1 how far it leans, 2 how many swings, 3 how many of its hits flare.

/// How far the swings still go, of the first.
fn left_at(t: f32) -> f32 {
    return pow(1.0 - between(0.0, 0.92, t), 1.6);
}

/// The picture where the hit side is pressed in by `give` points; `side` is 1 on the right and -1 on the left.
fn pressed(q: vec2<f32>, side: f32, give: f32) -> vec2<f32> {
    let wide = window_size().x;
    let from_edge = select(q.x, wide - q.x, side > 0.0);
    let near = 1.0 - sat(from_edge / (0.4 * wide));
    return vec2<f32>(q.x + side * give * near * near, q.y);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let f = full() > 0.5;
    let reach = own(0u);
    let phase = 2.0 * PI * own(2u) * t;
    let left = left_at(t);
    // Straight between the walls and sharp at them, as a thing that hits turns around.
    let swing = asin(0.94 * sin(phase)) / asin(0.94);
    let at = reach * left * swing;

    let lean = own(1u) * left * sin(phase - 0.7) * eased(0.0, 0.08, t);
    let q = turned(px - vec2<f32>(at, 0.0) - size * 0.5, -lean) + size * 0.5;
    let hit = left * smoothstep(0.72, 1.0, abs(swing));
    let from = pressed(q, sign(swing), 0.35 * reach * hit);
    var body = picture(from);
    // Only at its fastest, a short smear along the way it goes.
    let smear = 0.17 * reach * left * smoothstep(0.75, 1.0, abs(cos(phase)));
    if (f && smear > 0.4) {
        body = 0.4 * body;
        for (var k = 1; k <= 2; k++) {
            let d = vec2<f32>(smear * 0.5 * f32(k), 0.0);
            let weight = 0.2 - 0.1 * f32(k - 1);
            body += weight * (picture(from - d) + picture(from + d));
        }
    }

    // The light of the hits so far: on each side of the element, and on the walls.
    var flare = vec2<f32>(0.0);
    var wall = 0.0;
    for (var i = 0; i < i32(own(3u)); i++) {
        let when = (f32(i) + 0.5) / (2.0 * own(2u));
        let since = (t - when) * duration();
        if (since < -0.016) {
            break;
        }
        let bright = pow(left_at(when), 0.8) * smoothstep(-0.016, 0.004, since)
            * exp(-max(since, 0.0) / select(0.09, 0.05, f));
        let right = i % 2 == 0;
        flare += bright * select(vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0), right);
        let past = select(-px.x, px.x - size.x, right) - reach * left_at(when);
        wall += bright * exp(-past * past / 22.0);
    }
    let over_ = 1.0 - eased(0.72, 0.97, t);
    flare = min(flare, vec2<f32>(1.0)) * over_;

    let edge = edge_of(from);
    // A side's light is strongest at its middle and lets go before the corners.
    let tall = abs(px.y - size.y * 0.5) / (size.y * 0.5);
    let along = 1.0 - smoothstep(0.35, 1.05, tall);
    let deep = clamp(size.x * 0.05, 7.0, 22.0);
    let bend = corner() + 12.0;
    let near = vec2<f32>(max(from.x, 0.0), max(size.x - from.x, 0.0));
    let inward = dot(flare, exp(-near / deep)) * along;
    let lined = dot(flare, 1.0 - smoothstep(vec2<f32>(0.0), vec2<f32>(bend), near)) * mix(0.35, 1.0, along);
    let ember = 0.3 * eased(0.0, 0.1, t) * (1.0 - eased(0.6, 0.97, t)) * select(0.6, 1.0, f);

    let line = sat((1.0 - abs(edge + 0.8)) * ratio() + 0.5);
    let soft = select(0.75, 1.0, f);
    let hot = sat(line * lined * soft);
    let much = sat(line * ember + hot + 0.5 * soft * inward);
    // On a dark look the line burns out toward white; on a light one it's all pigment.
    let color = mix(tinted(), vec3<f32>(1.0), 0.6 * hot * dark());
    body = over(vec4<f32>(color, 1.0) * much * body.a, body);
    if (body.a >= 1.0) {
        return body;
    }

    let out_ = max(edge, 0.0);
    let halo = (0.3 * ember + 0.35 * soft * lined) * exp(-out_ * out_ / 20.0) * (1.0 - smoothstep(8.0, 13.0, out_));
    let glow = sat(halo + 0.45 * soft * wall * along * over_);
    return over(body, vec4<f32>(tinted(), 1.0) * glow);
}
