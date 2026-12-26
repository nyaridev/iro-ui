// CRT (web/src/effects/window/crt.ts): a window switching off like an old tube screen, and back on. Its glass bulges,
// its phosphor dots and scan beams show and its colors lose their aim; then the picture collapses into a line that gets
// brighter as it gets thinner, the line pulls into a dot, and what was on the screen glows on for a moment. On: a dot
// sparks, stretches into a line, the picture rolls open from it and settles with a wobble. Smooth motion plays it calmer
// and shorter. The beam is the effect's own color.

struct Tube {
    left: vec2<f32>,
    tube: f32,
    burn: f32,
    shown_: f32,
    ghost: f32,
    shaky: f32,
    line: vec3<f32>,
}

fn part(a: f32, b: f32, t: f32) -> f32 {
    return sat((t - a) / (b - a));
}

fn ease_out(t: f32) -> f32 {
    return 1.0 - pow(1.0 - t, 3.0);
}

/// Past 1 a little, then back: the picture's roll open.
fn overshoot(t: f32) -> f32 {
    return 1.0 + 2.2 * pow(t - 1.0, 3.0) + 1.2 * (t - 1.0) * (t - 1.0);
}

/// Switching off, `t` of the way, on a window `width` wide.
fn switch_off(t: f32, width: f32, f: bool) -> Tube {
    let flat_ = pow(part(0.12, 0.44, t), 2.4);
    let pinch = eased(0.45, 0.68, t);
    let wide = (1.0 + select(0.0, 0.05, f) * flat_) * mix(1.0, 0.004, pinch);
    let lit_ = eased(0.26, 0.44, t) * (1.0 - eased(0.7, 1.0, t));
    return Tube(
        vec2<f32>(wide, mix(1.0, 0.006, flat_)),
        eased(0.0, 0.12, t),
        flat_ * select(0.6, 1.0, f),
        1.0 - part(0.46, 0.54, t),
        eased(0.2, 0.44, t) * pow(1.0 - part(0.44, 0.98, t), 2.2),
        select(0.0, eased(0.02, 0.2, t) * 0.5, f),
        vec3<f32>(
            (width / 2.0) * wide * (1.0 - pinch) + 1.5 * pinch,
            mix(0.6, 1.8, pinch) * (1.0 - 0.6 * part(0.7, 1.0, t)),
            lit_,
        ),
    );
}

/// Switching on.
fn switch_on(t: f32, width: f32, f: bool) -> Tube {
    let spark_ = ease_out(part(0.0, 0.14, t));
    let stretch = eased(0.12, 0.34, t);
    let roll = part(0.32, 0.72, t);
    let open = select(ease_out(roll), overshoot(roll), f);
    return Tube(
        vec2<f32>(1.0 + select(0.0, 0.05, f) * (1.0 - roll), mix(0.006, 1.0, open)),
        1.0 - eased(0.7, 1.0, t),
        (1.0 - ease_out(roll)) * select(0.6, 1.0, f),
        part(0.3, 0.36, t),
        0.0,
        select(0.0, 0.9 * pow(1.0 - part(0.4, 0.92, t), 2.0), f),
        vec3<f32>(
            mix(1.5, width / 2.0, stretch),
            mix(1.8, 0.6, stretch) * spark_,
            spark_ * (1.0 - eased(0.34, 0.5, t)),
        ),
    );
}

fn bright(rgb: vec3<f32>) -> f32 {
    return dot(rgb, vec3<f32>(0.2126, 0.7152, 0.0722));
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let t = progress();
    let f = full() > 0.5;
    var u = switch_off(t, size.x, f);
    if (opening()) {
        u = switch_on(t, size.x, f);
    }
    let clock = t * duration();
    let beam = tinted();

    let half_ = size * 0.5;
    let c = px - half_;
    // The glass bulges toward you.
    let n = c / half_;
    let bulged = c * (1.0 + u.tube * 0.05 * n.yx * n.yx);
    var at = bulged / u.left;

    // Rows slip sideways as the tube loses its hold on them.
    let slip = u.shaky * (3.5 * noise(vec2<f32>(at.y / 7.0, clock * 38.0)) + 9.0 * noise(vec2<f32>(at.y / 60.0, clock * 11.0 + 7.0)));
    // Less as the picture flattens: squeezed onto a few rows, the same slip would tear its edge.
    at.x += slip * full() * u.left.y;
    at += half_;

    // Red and blue land beside green, more so toward the edges.
    let off = (at - half_) / half_ * u.tube * (1.1 + 5.0 * u.shaky);
    var color = picture(at);
    if (u.tube > 0.0) {
        // Past the picture's edge there's no other place to land.
        let red = picture(at + off);
        let blue = picture(at - off);
        color.r = red.r + color.r * (1.0 - red.a);
        color.b = blue.b + color.b * (1.0 - blue.a);
    }
    let inside = 1.0 - smoothstep(-0.5, 0.5, edge_of(at));
    // Its shadow goes: there's only the tube now.
    color *= mix(1.0 - sat(u.tube * 3.0), 1.0, inside);
    var rgb = min(color.rgb, vec3<f32>(color.a));

    // Phosphor: triads of red, green and blue, with the scan beam's rows across them.
    let triad = 0.74 + 0.26 * cos(2.0 * PI * (bulged.x / 3.0 - vec3<f32>(0.0, 1.0, 2.0) / 3.0));
    let rows = 0.76 + 0.24 * cos(2.0 * PI * bulged.y / 3.0);
    // Bright phosphor blooms over the gaps between them.
    let mesh = u.tube * mix(0.55, 1.0, full()) * mix(1.0, 0.3, bright(rgb));
    rgb *= mix(vec3<f32>(1.0), triad * rows * 1.62, vec3<f32>(mesh));
    // Darker into the corners of the glass.
    rgb *= 1.0 - u.tube * 0.3 * sat(dot(n * n, n * n) * 0.5);

    // The same light on fewer rows: it burns out toward the beam's color. Everything brightens and nothing clips, so
    // the picture is still one when it's nearly white.
    rgb = 1.0 - pow(1.0 - min(rgb, vec3<f32>(1.0)), vec3<f32>(1.0 + 2.2 * u.burn));
    rgb = mix(rgb, bright(rgb) * mix(vec3<f32>(1.0), beam, 0.35), vec3<f32>(0.55 * u.burn));
    rgb += u.burn * u.burn * mix(vec3<f32>(1.0), beam, 0.45) * mix(0.12, 0.55, dark()) * color.a;
    color = vec4<f32>(min(rgb, vec3<f32>(color.a)), color.a) * u.shown_;

    // What was on the screen glows on in the phosphor, softer every moment.
    if (u.ghost > 0.0) {
        let was = picture_soft(bulged + half_, 1.0);
        let glass = 1.0 - smoothstep(-0.5, 0.5, edge_of(bulged + half_));
        // On a light look light can't show, so it's the picture's dark parts that stay, as a print in the beam's color.
        let print = 0.05 + 0.75 * mix(was.a - bright(was.rgb), bright(was.rgb), dark());
        let still = u.ghost * glass * print * rows;
        color = over(color, vec4<f32>(beam * still, still));
    }

    if (u.line.z <= 0.0) {
        return color;
    }
    // The line, its bloom, and the flare a lens draws along it.
    let q = vec2<f32>(max(abs(c.x) - u.line.x, 0.0), max(abs(c.y) - u.line.y, 0.0));
    let far = length(q);
    let core = exp(-far * far / 1.6);
    let bloom = 0.62 * exp(-far / 5.0) + 0.3 * exp(-far / 20.0);
    let flare = 0.5 * exp(-abs(c.y) / 1.5) * exp(-q.x / 46.0);
    var glow = beam * (bloom + flare) + mix(vec3<f32>(1.0), beam, 0.12) * core;
    // It's all gone before the holder ends.
    glow *= u.line.z * smoothstep(0.0, 24.0, 70.0 - max(edge_of(px), 0.0));
    return lit(color, glow);
}
