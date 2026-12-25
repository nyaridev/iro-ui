// Ripple (web/src/effects/window/ripple.ts): a drop falls on the window (its center, or where it was clicked) and rings
// of water spread across it. The water is worked out, not drawn: each wavelength runs at its own speed, so fine ripples
// hurry ahead of the long ones. It bends the picture, focuses the light into bright lines and glints from the top left,
// while the window washes away under it from the drop outward and leaves a thin film. Opening, the window wells up from
// the drop. Smooth motion makes shallower ripples and plays quicker.
//
// The web works the water out at 256 places in JavaScript each frame; here each pixel works out its own, from the same
// 40 wavelengths. Own params: 0-1 where the drop falls.

/// How many wavelengths make the water, and how far past the farthest corner its front runs.
const WAVES: i32 = 40;
const PAST: f32 = 1.35;
/// A smaller drop follows the first: how much later, and how strong.
const SECOND_AFTER: f32 = 0.17;
const SECOND_STRENGTH: f32 = 0.7;

/// Toward the light: the top left, and halfway from there to you.
const LIGHT: vec3<f32> = vec3<f32>(-0.55, -0.6, 0.58);
const HALFWAY: vec3<f32> = vec3<f32>(-0.31, -0.338, 0.889);

/// How high a round wave stands `x` radians from its center: the Bessel function J0 (Abramowitz & Stegun 9.4).
fn bessel(x: f32) -> f32 {
    if (x < 3.0) {
        let y = (x / 3.0) * (x / 3.0);
        return 1.0 + y * (-2.2499997 + y * (1.2656208 + y * (-0.3163866 + y * (0.0444479 - y * 0.0039444))));
    }
    let y = 3.0 / x;
    let high = 0.79788456 + y * (-0.00000077 + y * (-0.0055274 + y * (-0.00009512 + y * 0.00137237)));
    let turn = x - 0.78539816 + y * (-0.04166397 + y * (-0.00003954 + y * (0.00262573 - y * 0.00054125)));
    return high * cos(turn) / sqrt(x);
}

/// The drop's water, out to `reach` from it: its height at r, and at r ± a step, the front being `PAST` times as far as
/// the reach at time 1.
struct Water {
    wave: f32,
    length_: f32,
    apart: f32,
}

fn water_of(reach: f32) -> Water {
    let length_ = min(62.0, max(24.0, reach * 0.12));
    return Water(2.0 * PI / length_, length_, (reach + 60.0) / 254.0);
}

/// The heights at `r - apart`, `r` and `r + apart`, all at `time`.
fn heights(w: Water, reach: f32, r: f32, time: f32) -> vec3<f32> {
    var whole = 0.0;
    var high = vec3<f32>(0.0);
    let landed = SECOND_STRENGTH * eased(0.0, 0.06, time - SECOND_AFTER);
    for (var i = 0; i < WAVES; i++) {
        let q = 0.3 + 2.4 * f32(i) / f32(WAVES - 1);
        let strength = exp(-((q - 1.0) / 0.45) * ((q - 1.0) / 0.45)) * q;
        let speed = PAST * reach * w.wave * sqrt((q + q * q * q) / 2.0);
        let dies = 0.55 * q * q;
        whole += strength;
        var left = 0.0;
        if (time > 0.0) {
            left = cos(speed * time) * exp(-dies * time);
        }
        let later = time - SECOND_AFTER;
        if (later > 0.0) {
            left += landed * cos(speed * later) * exp(-dies * later);
        }
        let k = q * w.wave;
        high += strength * left
            * vec3<f32>(bessel(k * max(r - w.apart, 0.0)), bessel(k * r), bessel(k * (r + w.apart)));
    }
    return high / whole;
}

/// The water's height and slope at r: its rings thin out as they widen, but keep more of their height than water's do,
/// to reach the corners.
fn water_at(w: Water, reach: f32, r_: f32, time: f32, strength: f32) -> vec2<f32> {
    let r = clamp(r_, 0.0, 254.0 * w.apart);
    let h = heights(w, reach, r, time);
    let kept = 2.6 * strength * pow(1.0 + r / w.length_, 0.42);
    return vec2<f32>(h.y, (h.z - h.x) / (2.0 * w.apart * w.wave)) * kept;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let t = progress();
    let f = full() > 0.5;
    let drop = vec2<f32>(clamp(own(0u), 0.0, size.x), clamp(own(1u), 0.0, size.y));
    let reach = length(vec2<f32>(max(drop.x, size.x - drop.x), max(drop.y, size.y - drop.y)));
    let w = water_of(reach);
    let time = t * (1.2 - 0.2 * t);
    let front = PAST * reach * time;
    let calm = eased(0.0, 0.05, t) * pow(1.0 - t, 0.5);
    let strength = calm * select(0.5, 1.0, f);
    let depth = select(10.0, 12.0, f);
    let shine = select(0.7, 1.0, f) * (1.0 - eased(0.8, 1.0, t));
    // The edge it washes away along is gone past the corners by the end, however ragged.
    let clear = front * (0.2 + 0.7 * t * t) - 14.0 * (1.0 - t);
    let edge = front * (0.75 + 0.25 * t) + 12.0;
    let wet = eased(0.0, 0.15, t) * (1.0 - eased(0.6, 1.0, t));
    let s = seed();

    let d = px - drop;
    let r = length(d);
    let way = d / max(r, 0.001);
    // No ring is quite round.
    let far = r + 5.0 * sat(r / 60.0) * noise(px / 70.0 + s);
    let here = water_at(w, reach, far, time, strength);
    let curve = (water_at(w, reach, far + 2.0, time, strength).y - water_at(w, reach, max(far - 2.0, 0.0), time, strength).y)
        * 0.25 + here.y / max(far, 8.0);

    // Behind the front, the window washes away along an uneven edge that the waves carry to and fro.
    let ragged = far + 22.0 * fbm(px / 46.0 + s, 3) + 9.0 * here.x;
    let outside = smoothstep(clear, edge, ragged);
    let shown_ = select(outside, 1.0 - outside, opening());
    var color = picture(px - way * here.y * depth) * shown_;

    let inside = 1.0 - smoothstep(-1.0, 0.5, edge_of(px));
    if (inside <= 0.0) {
        return color;
    }
    // Where the window is gone, a film of water is left.
    let film = mix(0.05, 0.075, dark()) * wet * (1.0 - shown_) * inside * smoothstep(front * 1.02, front * 0.7, far)
        * (1.0 + 0.6 * here.x);
    color = over(color, vec4<f32>(accent() * film, film));
    let body = max(color.a, 0.45 * wet * (1.0 - shown_) * inside * sat(abs(here.y) * 3.0));

    // Lit by how it's sloped, and by the light its curves gather below them.
    let normal = normalize(vec3<f32>(-way * here.y * 0.85, 1.0));
    let facing = dot(normal, LIGHT) / LIGHT.z;
    var rgb = color.rgb * mix(1.0, clamp(facing, 0.35, 1.5), mix(0.4, 0.55, dark()) * shine);
    let gathered = clamp(1.0 / max(1.0 + curve * 13.0, 0.3), 0.0, 2.6) - 1.0;
    rgb *= 1.0 + 0.42 * shine * gathered;
    let toward = max(dot(normal, HALFWAY), 0.0);
    // Still water shines back evenly: only what the waves add is seen.
    let glint = pow(toward, 60.0) * 1.1 + 0.3 * max(pow(toward, 9.0) - pow(HALFWAY.z, 9.0), 0.0);
    rgb += vec3<f32>(0.95, 0.98, 1.0) * glint * shine * body;
    return vec4<f32>(rgb, max(color.a, min(glint * shine * body, 1.0)));
}
