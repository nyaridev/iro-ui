// The two halves of the picture slide behind the jambs. All the light and woodwork travel with
// the paper, so reversing at 1 - progress retraces the same frame, even across a new round.
fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = select(progress(), 1.0 - progress(), opening());
    if (t <= 0.0) {
        return picture(px);
    }
    let size = window_size();
    let center = size.x * 0.5;
    let gap = center * glide(t);
    let x = px.x - center;
    let seam = abs(x) - gap;
    if (t >= 1.0 || seam * ratio() <= -0.5) {
        return vec4<f32>(0.0);
    }

    let at = px - vec2<f32>(select(-gap, gap, x >= 0.0), 0.0);
    let c = picture(at);
    // Fit whole panes to each door, with no sliver at the top or bottom.
    let panel = vec2<f32>(center, size.y);
    let cell = panel / max(round(panel / vec2<f32>(42.0, 32.0)), vec2<f32>(1.0));
    let bars = abs(fract(vec2<f32>(seam, px.y) / cell + 0.5) - 0.5) * cell;
    let lattice = sat((0.7 - min(bars.x, bars.y)) * ratio() + 0.5);
    let rail = sat((3.0 - seam) * ratio() + 0.5);
    let rim = sat((1.0 - seam) * ratio() + 0.5);
    let light = vec3<f32>(1.0, 0.91, 0.74);
    let paper = mix(bg(), light, 0.22 + 0.41 * (1.0 - smoothstep(0.0, 36.0, seam)));
    let wood = mix(fg(), light, 0.24);
    let wash = mix(c.rgb, paper * c.a, 0.38);
    let frame = mix(wash, wood * c.a, max(0.26 * lattice, 0.75 * rail));
    let lit_edge = mix(frame, light * c.a, rim);
    let strength = smoothstep(0.0, 0.3, t) * mix(0.52, 1.0, full());

    // Both halves can cover the same pixel as the doors meet. Keep the original rounded opening.
    let cover = sat(seam * ratio() + 0.5) + sat((-abs(x) - gap) * ratio() + 0.5);
    let clip = mix(1.0, sat(0.5 - edge_of(px) * ratio()), sat(gap * ratio()));
    return vec4<f32>(mix(c.rgb, lit_edge, strength), c.a) * (cover * clip);
}
