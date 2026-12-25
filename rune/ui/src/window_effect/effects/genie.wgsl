// Genie (web/src/effects/window/genie.ts): a window minimizing into a target (a dock or taskbar button) the way a genie
// pours back into its lamp, and back out. Its sides curve into a funnel that ends at the target, then the window slides
// down inside it, each line as wide as the funnel is there, turning away from the light as it narrows. Opening plays it
// backwards. Smooth motion plays a shorter version with straighter sides.
//
// Everything is worked out as if the target were below: `down` runs from the window's far side toward the target. Own
// params: 0-3 the target's box, in the window's points.

struct Funnel {
    mouth: vec2<f32>,
    depth: f32,
    upright: bool,
    flipped: bool,
    bend: f32,
}

fn funnel_of(size: vec2<f32>) -> Funnel {
    let target_ = vec4<f32>(own(0u), own(1u), own(2u), own(3u));
    let middle = target_.xy + target_.zw * 0.5;
    let dx = (middle.x - size.x * 0.5) / size.x;
    let dy = (middle.y - size.y * 0.5) / size.y;
    // Which side of the window the target lies off.
    let upright = abs(dy) >= abs(dx);
    let below = select(dx >= 0.0, dy >= 0.0, upright);
    let start = select(target_.y, target_.x, upright);
    let across = select(target_.w, target_.z, upright);
    var depth = 0.0;
    if (upright) {
        depth = select(size.y - (target_.y + target_.w) + 4.0, target_.y + 4.0, below);
    } else {
        depth = select(size.x - (target_.x + target_.z) + 4.0, target_.x + 4.0, below);
    }
    return Funnel(
        vec2<f32>(start, start + max(4.0, across)),
        max(depth, 1.0),
        upright,
        !below,
        select(0.5, 1.0, full() > 0.5),
    );
}

/// How far in the funnel's sides are at `down`: 0 as wide as the window, 1 as wide as the target.
fn funnel(f: Funnel, pinch: f32, down: f32) -> f32 {
    let u = sat(down / f.depth);
    let curve = u * u * u * (u * (u * 6.0 - 15.0) + 10.0);
    return pinch * mix(u, pow(curve, max(f.bend, 1.0)), min(f.bend, 1.0));
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let f = funnel_of(size);
    let t = select(progress(), 1.0 - progress(), opening());
    let pinch = glide(sat(t / 0.55));
    let slide = pow(sat((t - 0.18) / 0.82), 2.2);

    var q = select(px.yx, px, f.upright);
    let whole = select(size.yx, size, f.upright);
    if (f.flipped) {
        q.y = whole.y - q.y;
    }

    let in_ = funnel(f, pinch, q.y);
    let left = mix(0.0, f.mouth.x, in_);
    let right = mix(whole.x, f.mouth.y, in_);
    let across = (q.x - left) / (right - left);
    var at = vec2<f32>(across * whole.x, q.y - slide * f.depth);

    // The sides turn away from the light where the funnel is steep, as cloth drawn through a ring does.
    let narrow = 1.0 - (right - left) / whole.x;
    let rim = pow(abs(across * 2.0 - 1.0), 3.0);
    let shade = 1.0 - narrow * (0.05 + 0.2 * rim) - 0.12 * narrow * narrow * between(0.6, 1.0, q.y / f.depth);
    let sheen = 0.025 * narrow * exp(-pow((across - 0.36) / 0.13, 2.0));

    if (f.flipped) {
        at.y = whole.y - at.y;
    }
    var color = picture(select(at.yx, at, f.upright));
    color = vec4<f32>(color.rgb * shade + sheen * color.a, color.a);
    // It goes in at the target; until the funnel is there, nothing is cut off under the window.
    let end = f.depth + (1.0 - pinch) * 160.0;
    return color * (1.0 - smoothstep(end - 6.0, end, q.y));
}
