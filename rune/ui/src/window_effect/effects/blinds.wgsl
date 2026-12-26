// Venetian blinds: the window is cut into whole slats about 32 points tall, and each turns about its own middle until
// it's edge-on and gone, in a wave from the top. A slat's top edge leans toward you, so it stays the window's width
// while its far edge draws in a touch. The light is above and in front: a face darkens as it turns down from it, its
// top edge catches it near the end, and a faint shadow falls on what's behind. Everything comes from `t`, so opening
// retraces the close. Smooth motion turns them closer together, with softer light.
fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = select(progress(), 1.0 - progress(), opening());
    if (t <= 0.0) {
        return picture(px);
    }
    if (t >= 1.0) {
        return vec4<f32>(0.0);
    }

    let size = window_size();
    let n = max(1.0, round(size.y / 32.0));
    let h = size.y / n;
    let i = clamp(floor(px.y / h), 0.0, n - 1.0);
    let mid = (i + 0.5) * h;

    // Each slat waits its turn, and the last ends edge-on at t = 1.
    let stagger = select(0.0, mix(0.12, 0.36, full()), n > 1.0);
    let wait = stagger * i / max(n - 1.0, 1.0);
    let turn = eased(wait, wait + 1.0 - stagger, t);
    let angle = turn * PI * 0.5;
    let c = cos(angle);
    let s = sin(angle);

    // Seen from `eye` points away, scaled so the near (top) edge keeps its place and width.
    let eye = max(size.x, size.y) * mix(3.2, 1.8, full());
    let near_z = 0.5 * h * s;
    let top = mid - 0.5 * h * c;
    let bottom = mid + 0.5 * h * c * (eye - near_z) / (eye + near_z);
    let d = px.y - mid;
    let v = clamp(d * eye / max(c * (eye - near_z) - d * s, 0.001), -0.5 * h, 0.5 * h);
    let z = -v * s;
    let x = size.x * 0.5 + (px.x - size.x * 0.5) * (eye - z) / (eye - near_z);
    let src = picture(vec2<f32>(x, mid + v));

    // While a gap is under a pixel wide, a slat reaches its band's edge, so no seam shows between slats as they start.
    let gap_top = (top - i * h) * ratio();
    let gap_bottom = ((i + 1.0) * h - bottom) * ratio();
    let from_top = (px.y - top) * ratio() + 0.5 + (1.0 - sat(gap_top));
    let from_bottom = (bottom - px.y) * ratio() + 0.5 + (1.0 - sat(gap_bottom));
    let inside = sat(min(from_top, from_bottom)) * min((bottom - top) * ratio(), 1.0);

    // The face turns down, away from light 20 degrees above the view.
    let low = mix(0.82, 0.56, full());
    let shade = mix(low, 1.0, sat(cos(angle + 0.35) / cos(0.35)));
    // The top edge catches the light as it comes edge-on.
    let rim = 1.0 - smoothstep(0.0, 1.6, (px.y - top) * ratio());
    let glint = smoothstep(0.35, 0.95, turn) * rim * mix(0.3, 0.6, full()) * mix(1.0, 1.4, dark());
    let light = vec3<f32>(1.0, 0.97, 0.9) * glint * src.a;
    let slat = lit(vec4<f32>(src.rgb * shade, src.a), light) * inside;

    // A faint shadow under the slat, gone by the next slat's band and as the slat goes edge-on.
    let below = px.y - bottom;
    let reach = max((i + 1.0) * h - bottom, 0.001);
    let cast = exp(-below / (0.2 * h)) * sat(1.0 - below / reach) * step(0.0, below);
    let window_ = sat(0.5 - edge_of(px) * ratio());
    let shadow = mix(0.07, 0.16, full()) * sin(2.0 * angle) * cast * window_ * (1.0 - inside);
    return slat + vec4<f32>(0.0, 0.0, 0.0, shadow);
}
