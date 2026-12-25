// Ink bleed (web/src/effects/window/ink-bleed.ts): water lands on the window as on a print. A wet front creeps out
// along the paper's fibers with pigment gathering at its edge; behind it the print runs, its colors each at their own
// speed, and settles into the paper's grain, then it washes out in pools that keep a darker rim to the last. Opening
// plays it backwards: pools spread and join, and the picture draws back up sharp. Smooth motion bleeds less and plays
// quicker. The ink is the effect's own color.

/// When the wet front gets to a place: from where each drop lands, along the fibers.
fn arrives(px: vec2<f32>) -> f32 {
    let size = window_size();
    var near = 9.0;
    for (var i = 0; i < 4; i++) {
        let drop = (0.12 + 0.76 * random(vec2<i32>(i32(seed()), i * 7 + 3))) * size;
        // They don't all land at once.
        near = min(near, length(px - drop) / (0.55 * length(size)) + 0.09 * f32(i));
    }
    let fibers = 0.5 * noise(vec2<f32>(px.x / 5.0, px.y / 17.0)) + 0.5 * noise(px / 3.0 + 31.0);
    return max(near + 0.26 * fbm(px / 60.0 + seed(), 4) + 0.035 * fibers, 0.0);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let f = full() > 0.5;
    let t = select(progress(), 1.0 - progress(), opening());
    let runs = select(0.45, 1.0, f);
    let dyed = select(0.24, 0.34, f);
    let rims = eased(0.0, 0.06, t) * (1.0 - eased(0.88, 1.0, t)) * select(0.6, 0.85, f);
    let ink = tinted();

    let p = px / 78.0 + seed();
    // Noise bent by noise: it swirls and fingers as pigment does in water.
    let bend = vec2<f32>(fbm(p, 3), fbm(p + 5.2, 3));
    let streak = noise(vec2<f32>(px.x / 13.0 + 3.0 * bend.x, px.y / 120.0 + seed()));
    let pools = fbm(p * 0.9 + 1.7 * bend, 4);

    let since = t * 1.75 - 0.72 * arrives(px);
    let wet = sat(since);
    let far = wet * wet * runs;
    // It runs down, further in streaks, and spreads to the sides.
    let run = vec2<f32>(42.0 * bend.x + 5.0 * streak, -(20.0 + 46.0 * max(streak + 0.35, 0.0)) + 26.0 * bend.y) * far;
    let soft = log2(1.0 + 3.0 * wet * runs);
    // The pigments part: some hold to the paper, some go with the water.
    var color = picture_soft(px + run, soft);
    let slow = picture_soft(px + run * 0.72, soft);
    let quick = picture_soft(px + run * 1.3, soft);
    // Past the window's edge there's no paper for them to be on.
    let solid = color.a;
    color.r = slow.r * solid + color.r * (1.0 - slow.a);
    color.b = quick.b * solid + color.b * (1.0 - quick.a);

    // They settle in the paper's grain, and the whole takes on the ink.
    let grain = 0.5 * noise(px / 1.7) + 0.5 * noise(px / 4.3 + 11.0);
    var rgb = mix(color.rgb, ink * color.a, vec3<f32>(wet * dyed * (1.0 + 0.9 * grain)));

    // The front's edge, feathered on its wet side.
    let line = smoothstep(0.0, 0.012, since) * exp(-max(since, 0.0) * 26.0);
    rgb = mix(rgb, ink * color.a, vec3<f32>(0.75 * line * rims * color.a));

    // It washes out where it's been wet longest and the paper holds least.
    let level = mix(-0.55, 0.42, 1.0 - pow(1.0 - between(0.3, 1.0, t), 1.6));
    let held = pools + 0.3 * (1.0 - wet) + 0.05 * grain - level;
    let keep = smoothstep(-0.02, 0.035, held);
    let rim = exp(-max(held, 0.0) * 15.0) * wet;
    rgb = mix(rgb, ink * color.a, vec3<f32>(sat(rim * rims)));
    // Past the rim a pale stain stays a moment longer.
    let stain = 0.22 * smoothstep(-0.17, 0.0, held) * wet * rims;
    color = vec4<f32>(rgb, color.a) * keep + vec4<f32>(ink, 1.0) * color.a * stain * (1.0 - keep);
    return color * (1.0 - smoothstep(0.88, 1.0, t));
}
