// Wiggle: a friendly hint. The element is nudged and swings like a sign on a spring, about a point above its middle. The
// side it leads with comes a touch nearer, its soft shadow slides the other way, and one narrow glint crosses it, as
// light does on a glossy card. Smooth motion tilts less, stays flat and has a fainter glint.
//
// Own params: 0 how far it tilts, 1 how much nearer its leading side comes, 2 how many swings, 3 how soft its shadow is.

/// The colors of a thin film from one side of the glint to the other: how much of each the light keeps.
fn film(x: f32) -> vec3<f32> {
    return 0.5 + 0.5 * cos(2.0 * PI * (x + vec3<f32>(0.0, 0.33, 0.67)));
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    // A spring let go: the same time to and fro, a little less far each time.
    let swing = sin(2.0 * PI * own(2u) * t) * pow(1.0 - between(0.0, 0.94, t), 1.5);
    let tilt = -own(0u) * swing;
    let lift = eased(0.0, 0.14, t) * (1.0 - eased(0.5, 0.94, t));

    // From the screen back to the picture: turned, then seen with one side nearer, and all of it lifted a little.
    let hung = vec2<f32>(size.x * 0.5, size.y * 0.15);
    let p = turned(px - hung, -tilt) / (1.0 + 0.4 * own(1u) * lift);
    let nearer = own(1u) * swing / (size.x * 0.5);
    let from = hung + p / (1.0 + nearer * p.x);
    var body = picture(from);

    if (body.a > 0.0) {
        // The glint runs from one top corner to the other bottom one, hurried and held back by the tilt.
        let slant = 0.32 * size.y;
        let run = glide(between(0.08, 0.7, t)) + 0.05 * swing;
        let wide = clamp(size.x * 0.03, 4.0, 15.0);
        let x = from.x + slant * (from.y / size.y) - mix(-3.0 * wide, size.x + slant + 3.0 * wide, run);
        let core = exp(-pow(x / (0.45 * wide), 2.0));
        let around = exp(-pow(x / (1.3 * wide), 2.0));
        let strong = select(0.5, 1.0, full() > 0.5);

        // It adds light to what's under it, but not to dark text on a light look, which would gray. White can't take more,
        // so there it splits into the colors of a thin film.
        let white = smoothstep(0.8, 1.0, min(body.r, min(body.g, body.b)));
        let bright = max(body.r, max(body.g, body.b));
        let light = mix(vec3<f32>(1.0), spark(), 0.65 * dark()) * strong * (0.5 * core + 0.12 * around)
            * mix(smoothstep(0.45, 0.85, bright), 1.0, dark());
        let colors = mix(vec3<f32>(1.0), film(x / (2.7 * wide) + 0.1), 0.24 * strong * around);
        body = vec4<f32>(mix(body.rgb + light * (vec3<f32>(body.a) - body.rgb), body.rgb * colors, white), body.a);

        // Where it crosses the edge, the edge catches it.
        let rim = sat((1.0 - abs(edge_of(from) + 0.7)) * ratio() + 0.5) * strong * around * body.a;
        body = over(vec4<f32>(mix(spark(), vec3<f32>(1.0), 0.5 * dark() * core), 1.0) * 0.8 * rim, body);
    }
    if (body.a >= 1.0) {
        return body;
    }

    let soft = own(3u);
    let slid = vec2<f32>(-0.6 * soft * swing, 0.55 * soft * lift);
    let under = edge_of(hung + turned(px - slid - hung, -0.6 * tilt)) + 0.2 * soft;
    let shade = (1.0 - smoothstep(-soft, soft, under)) * lift * mix(0.26, 0.5, dark());
    return over(body, vec4<f32>(0.0, 0.0, 0.0, shade));
}
