// Paper fold (web/src/effects/window/fold.ts): the window is a sheet that folds up like a letter, in an accordion. It's
// one sheet all along: creases round over, panels bow a little as they move, the light falls on each by its angle and
// the valleys darken. The fold runs up from the bottom until it's a thin stack that lifts away. Opening unfolds it.
// Smooth motion folds it in two, without the lift.
//
// The web works the sheet's side view out in JavaScript each frame, as 90 lines; here each pixel works out the same
// lines for itself.

const FOLD_PAST: f32 = 40.0;

struct Sheet {
    lean: array<f32, 6>,
    panels: i32,
    panel: f32,
    crease: f32,
}

/// Which way the sheet runs at `s` from its top: eased over from one panel to the next, with a slight bow.
fn way_at(sh: Sheet, s: f32) -> f32 {
    let i = clamp(i32(floor(s / sh.panel)), 0, sh.panels - 1);
    let u = s - f32(i) * sh.panel;
    var angle = sh.lean[i];
    let above = select(angle, sh.lean[max(i - 1, 0)], i > 0);
    let below = select(angle, sh.lean[min(i + 1, 5)], i + 1 < sh.panels);
    if (u < sh.crease) {
        angle += (above - angle) * 0.5 * pow(1.0 - u / sh.crease, 2.0);
    } else if (u > sh.panel - sh.crease) {
        angle += (below - angle) * 0.5 * pow(1.0 - (sh.panel - u) / sh.crease, 2.0);
    }
    return angle + 0.2 * sin(sh.lean[i] * 2.0) * cos(PI * u / sh.panel);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let size = window_size();
    let steps = clamp(i32(own(0u)), 1, 87);
    let lines = steps + 3;
    let width = size.x;
    let height = size.y;
    let f = full() > 0.5;
    let t = select(progress(), 1.0 - progress(), opening());
    let panels = select(2, clamp(i32(round(height / 85.0)), 3, 6), f);

    // Each panel's lean, the bottom ones first: up, then back, in turn.
    var sh: Sheet;
    sh.panels = panels;
    sh.panel = height / f32(panels);
    sh.crease = min(9.0, sh.panel * 0.16);
    var folded = 0.0;
    for (var i = 0; i < 6; i++) {
        var wait = 0.0;
        if (f) {
            wait = 0.16 * f32(panels - 1 - i) / f32(max(1, panels - 1));
        }
        let most = select(1.42, 1.5, f);
        let sign_ = select(1.0, -1.0, i % 2 == 1);
        sh.lean[i] = sign_ * most * glide(sat((t - wait) / select(0.74, 0.56, f)));
        if (i < panels) {
            folded = max(folded, abs(sh.lean[i]) / 1.5);
        }
    }

    // The sheet from the side, top to bottom.
    var ys: array<vec4<f32>, 90>;
    var y = 0.0;
    var z = 0.0;
    var deep = 1e9;
    var near = -1e9;
    let step_ = height / f32(steps);
    for (var i = 0; i <= steps; i++) {
        let s = height * f32(i) / f32(steps);
        let angle = way_at(sh, s);
        ys[i + 1] = vec4<f32>(y, z, s, angle);
        deep = min(deep, z);
        near = max(near, z);
        let half_ = way_at(sh, s + step_ / 2.0);
        y += cos(half_) * step_;
        z += sin(half_) * step_;
    }
    // The window's own shadow runs on past both ends.
    let first = ys[1];
    let last = ys[steps + 1];
    ys[0] = vec4<f32>(first.x - FOLD_PAST * cos(first.w), first.y - FOLD_PAST * sin(first.w), -FOLD_PAST, first.w);
    ys[lines - 1] = vec4<f32>(last.x + FOLD_PAST * cos(last.w), last.y + FOLD_PAST * sin(last.w), height + FOLD_PAST, last.w);

    // It gathers toward the window's middle, and its panels lean evenly to and fro.
    let shift = height / 2.0 - last.x / 2.0;
    let away = select(sat((t - 0.72) / 0.28), sat((t - 0.74) / 0.26), f);
    let lift = select(0.0, 46.0 * away * away, f);
    let eye = max(width, height) * 2.2;
    let gone = away;

    // Project each line once and test the strip between it and the preceding line as we go.
    let middle = width * 0.5;
    var color = vec4<f32>(0.0);
    var nearest = 1e9;
    var previous = vec4<f32>(0.0);
    var ends = vec2<f32>(0.0);
    for (var i = 0; i < lines; i++) {
        let line = ys[i];
        let depth = 1.0 - (line.y - (near + deep) / 2.0) / eye + 0.1 * away;
        let screen = height / 2.0 + (line.x + shift - height / 2.0) / depth - lift;
        if (i == 1) { ends.x = screen; }
        if (i == lines - 2) { ends.y = screen; }
        // The light is up and in front: what faces up catches it, what faces down turns from it.
        let lit_ = cos(line.w) + 0.62 * sin(line.w);
        var valley = 0.0;
        if (near > deep) {
            valley = 1.0 - (line.y - deep) / (near - deep);
        }
        let brightness = min(1.08, max(0.42, lit_ * 0.62 + 0.38)) * (1.0 - 0.3 * folded * valley * valley);
        let a = previous;
        let b = vec4<f32>(screen, depth, line.z, brightness);
        previous = b;
        if (i == 0 || (px.y - a.x) * (px.y - b.x) > 0.0 || a.x == b.x) {
            continue;
        }
        let k = (px.y - a.x) / (b.x - a.x);
        let far = mix(a.y, b.y, k);
        // Where the sheet is folded over itself, the nearer panel is what's seen.
        if (far >= nearest) {
            continue;
        }
        let at = vec2<f32>(middle + (px.x - middle) * far, mix(a.z, b.z, k));
        let out_ = max(max(-at.x, at.x - width), max(-at.y, at.y - height));
        if (out_ > FOLD_PAST) {
            continue;
        }
        // Panels seen nearly from their edge show many lines of the window in each pixel.
        let level = max(log2(max(abs(b.z - a.z) / max(abs(b.x - a.x), 0.01), 1.0)) - 0.5, 0.0);
        var here = picture_soft(at, min(level, 5.0));
        // The window's own shadow stays behind.
        if (out_ > 0.0 && here.a < 0.98) {
            here *= 1.0 - sat(folded * 4.0);
        }
        if (here.a <= 0.0) {
            continue;
        }
        nearest = far;
        let grain = 1.0 + 0.035 * noise(at / 1.9) * folded;
        let light = mix(a.w, b.w, k);
        var rgb = here.rgb * light * grain;
        // Shade hardly shows on a dark sheet: there the light does, on what faces it.
        rgb += dark() * folded * here.a * (0.02 + 0.17 * smoothstep(0.62, 1.08, light)) * grain;
        color = vec4<f32>(rgb, here.a);
    }
    // The shadow it drops on the page, wider as it gathers.
    let half_ = vec2<f32>(width * 0.5, (ends.y - ends.x) * 0.5);
    let q = abs(px - vec2<f32>(middle, (ends.x + ends.y) * 0.5 + 7.0)) - half_ + 8.0;
    let off = length(max(q, vec2<f32>(0.0))) + min(max(q.x, q.y), 0.0) - 8.0;
    let shadow = 0.26 * folded * (1.0 - gone) * smoothstep(20.0, -8.0, off);
    color = vec4<f32>(min(color.rgb, vec3<f32>(color.a)), color.a);
    return over(color * (1.0 - gone), vec4<f32>(0.0, 0.0, 0.0, shadow));
}
