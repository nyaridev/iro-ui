// Level up: a broad arrowhead of light climbs the element from its bottom edge, two fainter lines behind it, and lifts
// it off the page. As it breaks through the top, three plain chevrons pop out over the edge one after another, light up
// in turn and rise away, and the element comes down. Smooth motion has one arrowhead, one chevron and hardly a lift.
//
// Own params: 0 how many chevrons, 1 half a chevron's width in points, 2 how far the element lifts.

/// When the light is through the top, and when the chevrons go.
const THROUGH: f32 = 0.46;
const GOES: f32 = 0.74;

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let f = full();
    let hue = tinted();

    // Up with the light, down softly, with a hair of a bounce where it lands.
    let landed = max(t - 0.8, 0.0);
    let lift = own(2u) * (eased(0.1, THROUGH, t) * (1.0 - eased(0.62, 0.8, t)) + 0.25 * sin(PI * between(0.0, 0.13, landed)));
    let at = px + vec2<f32>(0.0, lift);
    var color = picture(at);
    let edge = edge_of(at);
    let inside = sat(0.5 - edge * ratio());
    let pale = pale_of(color);
    let light = mix(hue, vec3<f32>(1.0), 0.2 * (1.0 - pale));

    // The arrowhead: how far below its front this is, in points. It points up, its arms falling away to the sides.
    let slope = min(size.y * 0.42, size.x * 0.2) / (size.x * 0.5);
    let arms = abs(px.x - size.x * 0.5) * slope;
    let trail = clamp(size.y * 0.3, 12.0, 90.0);
    let falls = size.x * 0.5 * slope;
    // It's under way from the first frame, from right below the edge.
    let under = eased(-0.05, THROUGH + 0.06, 0.0);
    let front = size.y + 2.0 - (size.y + falls + trail) * (eased(-0.05, THROUGH + 0.06, t) - under) / (1.0 - under);
    let below = at.y - front - arms;
    let glow = select(0.0, exp(-below / (trail * 0.3)), below > 0.0);
    let climbs = 1.0 - eased(THROUGH, THROUGH + 0.14, t);
    // The lines are thicker at the point and thin out along the arms. A button has room for the first one only.
    let arm = (1.0 - 0.75 * abs(px.x / size.x - 0.5) * 2.0) * clamp(small / 160.0, 0.55, 1.0);
    let more = f * eased(20.0, 50.0, trail);
    let space = trail * 0.3;
    let bar = max(sat((2.2 * arm - abs(below - 2.2 * arm)) * ratio() + 0.5), more * max(
        0.55 * sat((1.5 * arm - abs(below - space)) * ratio() + 0.5), 0.28 * sat((1.1 * arm - abs(below - 2.0 * space)) * ratio() + 0.5)));
    color = shine(color, light, inside * climbs * 0.3 * glow, pale);
    color = over(vec4<f32>(mix(light, vec3<f32>(1.0), 0.45 * (1.0 - pale)), 1.0) * inside * climbs * bar * 0.92, color);

    // The edge lights as the front goes by, and goes out from the bottom.
    let passed = smoothstep(0.0, 24.0, below) * (1.0 - eased(0.4, 0.84, t + 0.16 * px.y / size.y));
    let ends = 1.0 - eased(8.0, 22.0, abs(edge));
    let rim = passed * (0.4 * exp(-abs(edge) / clamp(small * 0.03, 2.5, 8.0)) * select(1.0, 0.45, edge < 0.0) * ends);
    color = shine(color, light, rim, pale);
    color = over(vec4<f32>(light, 1.0) * passed * 0.8 * sat((0.9 - abs(edge)) * ratio() + 0.5), color);
    if (color.a > 0.997) {
        return color;
    }

    // Its shadow, once it's off the page.
    let gap = max(edge_of(px - vec2<f32>(0.0, 1.0)) + 5.0, 0.0);
    var behind = vec4<f32>(0.0, 0.0, 0.0, mix(0.16, 0.42, dark()) * sat(lift / 5.0) * exp(-gap * gap / 80.0));

    // The chevrons over the top edge, from the lowest up. They come from behind it.
    let half_ = own(1u);
    let thick = half_ * 0.42;
    let count = i32(own(0u));
    for (var k = 0; k < count; k++) {
        let i = f32(k);
        let from_ = THROUGH - 0.1 + 0.05 * i;
        let x = max(t - from_, 0.0) / 0.3;
        if (x <= 0.0) {
            continue;
        }
        let out_ = 1.0 - exp(-7.0 * x) * (cos(8.0 * x) + 0.6 * sin(8.0 * x));
        let away = glide(between(GOES + 0.02 * (f32(count) - 1.0 - i), 1.0, t));
        let place = half_ * (0.95 + 0.86 * i);
        let middle = vec2<f32>(size.x * 0.5, -lift + half_ * 0.8 - (place + half_ * 0.8) * out_ - half_ * 0.7 * away);
        let d = px - middle;
        let side = abs(d.x);
        // Two arms at 40 degrees off flat, cut straight at their ends.
        let arm = max(abs(d.y - side * 0.72) * 0.81 - thick * 0.5, side - half_);
        let body = sat(-arm * ratio() + 0.5) * (1.0 - away) * upper(px);
        // Each brightens as the light goes up through them.
        let glint = f * exp(-pow((t - (THROUGH + 0.14 + 0.045 * i)) / 0.045, 2.0));
        behind = over(vec4<f32>(mix(light, vec3<f32>(1.0), glint * mix(0.3, 0.75, dark())), 1.0) * body, behind);
    }
    return over(color, behind * behind_it(edge));
}
