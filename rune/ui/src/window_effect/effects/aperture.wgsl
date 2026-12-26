// Eight overlapping leaves form a camera iris. The opening is the intersection of eight equal
// disks. Each disk's center travels on a circle about its hinge as the opening changes size.
fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = select(1.0 - progress(), progress(), opening());
    if (t <= 0.0) { return vec4<f32>(0.0); }
    let c = picture(px);
    if (t >= 1.0 || c.a <= 0.0) { return c; }

    let half_ = window_size() * 0.5;
    let p = px - half_;
    let r = length(p);
    let reach = max(1.0, length(half_));
    let extent = reach * eased(0.0, 1.0, t);
    let band = max(1.0, min(half_.x, half_.y) * mix(0.31, 0.54, full()));
    if (r < extent - 6.0) { return c; }

    // Both arms of the hinge triangle are the same length. Fold the octagon onto its two
    // nearest axes so finding the leading edge costs one distance test regardless of overlap.
    let bend = reach * 1.4;
    let offset = bend - extent;
    let tilt = offset / (reach * mix(5.2, 2.8, full()));
    let axis = vec2<f32>(sqrt(1.0 - tilt * tilt), tilt);
    let q = vec2<f32>(dot(p, axis), dot(p, vec2<f32>(-axis.y, axis.x)));
    let projected = max(max(abs(q.x), abs(q.y)), (abs(q.x) + abs(q.y)) * 0.70710678);
    let edge = sqrt(r * r + offset * (offset + 2.0 * projected)) - bend;
    if (edge >= band) { return vec4<f32>(0.0); }
    let shade = 1.0 - 0.22 * smoothstep(-6.0, 0.0, edge) * smoothstep(0.0, 6.0, reach - extent);
    let exposed = vec4<f32>(c.rgb * shade, c.a) * sat(extent * ratio());
    if (edge * ratio() < -0.5 || r == 0.0) { return exposed; }

    // The disk crossing this radius last clockwise is the leaf on top. Its leading edge
    // continues into the seam between adjacent leaves, with a bright lip on the raised side.
    let step_ = PI * 0.25;
    let cosine = (bend * bend - offset * offset - r * r) / max(2.0 * offset * r, 0.0001);
    let crossing = atan2(q.y, q.x) + acos(clamp(cosine, -1.0, 1.0));
    let leaf = floor(crossing / step_) * step_;
    let n = turned(axis, leaf);
    let next = vec2<f32>(n.x - n.y, n.x + n.y) * 0.70710678;
    let lip = abs(length(p + offset * n) - bend);
    let seam = abs(length(p + offset * next) - bend);
    let light = 0.5 + 0.5 * dot(n, vec2<f32>(-0.6, -0.8));
    let glint = light * light * light;
    let steel = mix(vec3<f32>(0.14, 0.16, 0.19), accent(), 0.10);
    let face = steel * (0.66 + 0.62 * light + 0.5 * dark()) + vec3<f32>(0.12 * glint);
    let shadow = 1.0 - 0.66 * (1.0 - smoothstep(0.0, 5.0, seam));
    let polish = (1.0 - smoothstep(0.0, 1.5, lip * ratio())) * (0.24 + 0.68 * glint);
    let metal = mix(face * shadow, vec3<f32>(0.9, 0.96, 1.0), polish);
    let opacity = (1.0 - smoothstep(0.18 * band, band, edge)) * smoothstep(0.0, 0.24, t);
    let blade = vec4<f32>(metal, 1.0) * (opacity * c.a);
    return mix(exposed, blade, sat(0.5 + edge * ratio()));
}
