// Reveal (web/src/effects/window/reveal.ts): the window opens from its center like a drop of liquid glass spreading
// out. The drop's edge wobbles, bends the picture behind it as a lens does and splits its colors, light gathers along
// its rim, and just behind the rim the picture's lights and darks are turned around; inside, it sways and settles.
// Closing draws it back in, quicker. Smooth motion plays a calmer version.

/// A damped spring from 0 to 1: overshoots a little, then settles.
fn spring(t: f32) -> f32 {
    if (t >= 1.0) {
        return 1.0;
    }
    let damping = 0.5;
    let w = log(250.0) / damping;
    let wd = w * sqrt(1.0 - damping * damping);
    let decay = exp(-damping * w * t);
    return 1.0 - decay * (cos(wd * t) + (damping * w / wd) * sin(wd * t));
}

struct Drop {
    radius: f32,
    scale: f32,
    sway: f32,
    shown_: f32,
    glow: f32,
    flip: f32,
    wobble: f32,
}

fn drop_at(t: f32, most: f32) -> Drop {
    let f = full() > 0.5;
    if (opening()) {
        let there = 1.0 - pow(1.0 - t, 3.4);
        return Drop(
            most * there,
            select(0.97 + 0.03 * there, 0.92 + 0.08 * spring(t), f),
            select(24.0, 62.0, f) * pow(1.0 - t, 2.2),
            sat(t * 14.0),
            1.0 - eased(0.45, 0.95, t),
            select(0.0, 1.0 - eased(0.12, 0.5, t), f),
            select(0.45, 1.0, f) * (1.0 - eased(0.3, 0.9, t)),
        );
    }
    return Drop(
        most * (1.0 - pow(t, 2.2)),
        1.0 - 0.06 * t,
        select(16.0, 40.0, f) * t,
        1.0 - eased(0.88, 1.0, t),
        eased(0.0, 0.3, t),
        select(0.0, eased(0.2, 0.7, t), f),
        select(0.45, 1.0, f) * eased(0.0, 0.4, t),
    );
}

/// 0, in a way DX12's compiler can't see through (the look is never under 0), so that it keeps a loop bounded by it
/// as one loop instead of copying its body for each turn.
fn unseen_zero() -> i32 {
    return i32(min(dark(), 0.0));
}

/// `count` (up to four) noises through one copy of `noise`: DX12's compiler inlines every call, and a copy for each
/// stalled the first play.
fn noise4(a: vec2<f32>, b: vec2<f32>, c: vec2<f32>, d: vec2<f32>, count: i32) -> vec4<f32> {
    var out_ = vec4<f32>(0.0);
    for (var k = 0; k < count + unseen_zero(); k++) {
        let p = select(select(a, b, k == 1), select(c, d, k == 3), k >= 2);
        out_ += vec4<f32>(f32(k == 0), f32(k == 1), f32(k == 2), f32(k == 3)) * noise(p);
    }
    return out_;
}

/// How `fbm` turns each octave.
const OCTAVE: mat2x2<f32> = mat2x2<f32>(1.6, 1.2, -1.2, 1.6);

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let t = progress();
    let d = drop_at(t, length(size * 0.5) + 24.0);
    let clock = t * duration();
    let s = seed();

    let c = (px - size * 0.5) / d.scale;
    let r = length(c);
    let way = c / max(r, 0.001);
    // The noises it's made of: its edge's, then two octaves of each way it sways.
    let p = c / 92.0 + s;
    let across = p + vec2<f32>(clock * 0.9, 0.0);
    let down = p + vec2<f32>(7.3, clock * 0.8);
    let n1 = noise4(way * 0.9 + vec2<f32>(clock * 1.4, s), way * 2.1 - vec2<f32>(clock * 2.2, s), across,
        OCTAVE * across + 17.3, 4);
    let n2 = noise4(down, OCTAVE * down + 17.3, vec2<f32>(0.0), vec2<f32>(0.0), 2);
    // Its edge pulls to and fro, as a drop's does.
    let uneven = 0.1 * n1.x + 0.028 * n1.y;
    let edge = d.radius + min(d.radius, 260.0) * d.wobble * uneven;
    let deep = edge - r;
    let inside = sat(deep * d.scale + 0.5);

    // The window's own edges hold still: only what's in it bends.
    let own_edge = edge_of(size * 0.5 + c);
    let loose = 1.0 - smoothstep(-46.0, -2.0, own_edge);

    // Round toward its rim like a lens, with a few ripples running in from it.
    let wide = clamp(edge * 0.55, 8.0, 74.0);
    let up = 1.0 - sat(deep / wide);
    let bend = d.glow * loose
        * (46.0 * (1.0 - sqrt(max(1.0 - up * up, 0.0))) + 5.0 * sin(deep / 7.5) * exp(-max(deep, 0.0) / 42.0));
    // As `fbm` sums its octaves.
    let moved = d.sway * loose * vec2<f32>(0.5 * n1.z + 0.25 * n1.w, 0.5 * n2.x + 0.25 * n2.y);
    let at = size * 0.5 + c + moved;
    var color = picture(at - way * bend);
    if (d.glow > 0.0) {
        color.r = picture(at - way * bend * 1.16).r;
        color.b = picture(at - way * bend * 0.84).b;
        color = vec4<f32>(min(color.rgb, vec3<f32>(color.a)), color.a);
    }

    // Lights and darks turned around, each hue staying itself, in a band behind the rim.
    let band = 0.62 * d.flip * smoothstep(34.0, 6.0, deep) * loose;
    let light = dot(color.rgb, vec3<f32>(0.213, 0.715, 0.072));
    color = vec4<f32>(clamp(mix(color.rgb, color.rgb + color.a - 2.0 * light, vec3<f32>(band)), vec3<f32>(0.0), vec3<f32>(color.a)), color.a);
    color *= inside;

    // Its rim: light gathers in a thin line, more where it faces the light and across from there.
    let pane = 1.0 - smoothstep(-6.0, 6.0, own_edge);
    let side = dot(way, vec2<f32>(-0.6, -0.8));
    let faces = 0.45 + 0.55 * pow(abs(side), 3.0);
    let thin = exp(-pow((deep - 2.0) / 1.5, 2.0));
    let halo = select(exp(deep / 7.0), exp(-deep / 11.0), deep > 0.0);
    let bright = d.glow * pane;
    // On a light window the halo is a tint; on a dark one, light.
    let tint = (1.0 - dark()) * 0.42 * halo * bright;
    color = over(vec4<f32>(accent() * tint, tint), color);
    var shine = accent() * 0.6 * halo * dark() + mix(spark(), vec3<f32>(1.0), 0.45) * thin * faces;
    // A soft spot of light on the glass itself.
    shine += vec3<f32>(0.9, 0.95, 1.0) * 0.22 * pow(max(side, 0.0), 6.0) * smoothstep(0.1, 0.55, up) * inside;
    return lit(color, shine * bright) * d.shown_;
}
