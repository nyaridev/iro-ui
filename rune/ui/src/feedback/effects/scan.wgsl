// Scan: four brackets close in on the element's corners, and a bar of light passes down it. Behind the bar the element's
// own outlines light up over a fine grid of dots, and fade. Once it's through, the brackets give one short pulse and go.
// Smooth motion has no grid and no bend under the bar.

/// When the bar enters and leaves, and when the brackets go.
const ENTERS: f32 = 0.1;
const THROUGH: f32 = 0.74;
const GOES: f32 = 0.84;

fn brightness(px: vec2<f32>) -> f32 {
    let c = picture(px);
    return dot(c.rgb, vec3<f32>(0.3, 0.6, 0.1));
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let size = window_size();
    let small = min(size.x, size.y);
    let edge = edge_of(px);
    let inside = sat(0.5 - edge * ratio());
    let hue = tinted();
    let light = mix(hue, vec3<f32>(1.0), 0.3 * dark());

    let trail = clamp(size.y * 0.42, 16.0, 130.0);
    let bar = mix(-8.0, size.y + 8.0, eased(ENTERS, THROUGH, t));
    // Points since the bar passed; under zero where it's still to come.
    let since = bar - px.y;
    // It lights only over the element, fading in and out at its ends.
    let on = eased(-2.0, 10.0, bar) * (1.0 - eased(size.y - 10.0, size.y + 2.0, bar));

    // What's right under the bar is bent, as through a glass rod.
    let rod = clamp(small * 0.05, 3.0, 9.0);
    let bend = full() * on * inside * since * exp(-since * since / (rod * rod)) * 0.55;
    var color = picture(px + vec2<f32>(0.0, bend));
    let pale = pale_of(color);

    // The outlines and the grid it leaves behind.
    let gone = 1.0 - eased(THROUGH, GOES + 0.08, t);
    if (inside > 0.0 && since > 0.0 && since < trail * 2.2 && gone > 0.0) {
        let fades = exp(-since / (trail * 0.45)) * (1.0 - eased(1.4, 2.2, since / trail)) * gone;
        let d = 0.6;
        let across = brightness(px + vec2<f32>(d, 0.0)) - brightness(px - vec2<f32>(d, 0.0));
        let down = brightness(px + vec2<f32>(0.0, d)) - brightness(px - vec2<f32>(0.0, d));
        let outline = smoothstep(0.1, 0.5, length(vec2<f32>(across, down)));
        let pitch = clamp(small * 0.03, 5.0, 9.0);
        let cell = (fract(px / pitch) - 0.5) * pitch;
        let dots = full() * sat((0.75 - length(cell)) * ratio() + 0.5);
        color = shine(color, light, inside * fades * (0.07 + 0.7 * outline + 0.42 * dots), pale);
    }

    // The bar: a thin bright line past both sides, light trailing off it above and a little below.
    let over_ = clamp(small * 0.05, 4.0, 12.0);
    let half_ = size.x * 0.5 - drawn_in(clamp(bar, 0.0, size.y), size.y);
    let sides = max(abs(px.x - size.x * 0.5) - half_, 0.0) / over_;
    let line = sat((0.9 - abs(since)) * ratio() + 0.5);
    let spill = select(exp(since / 3.0), exp(-since / (trail * 0.13)), since > 0.0);
    color = shine(color, light, on * inside * mix(0.42, 0.26, pale) * spill, pale);
    color = over(vec4<f32>(mix(light, vec3<f32>(1.0), 0.45 * (1.0 - pale)), 1.0) * line * on * pow(1.0 - sat(sides), 2.0), color);

    // The brackets: the corners of an outline a few points out.
    let arrives = 1.0 - pow(1.0 - between(0.0, 0.24, t), 3.0);
    let pulse = eased(THROUGH - 0.02, THROUGH + 0.04, t) * (1.0 - eased(THROUGH + 0.04, GOES + 0.04, t));
    let gap = clamp(small * 0.03, 4.0, 8.0);
    let out_ = gap + gap * 1.4 * (1.0 - arrives) * full() - 0.45 * gap * pulse;
    let from_corner = size * 0.5 + out_ - abs(px - size * 0.5);
    let arm = clamp(small * 0.13, 9.0, 30.0) + 0.3 * corner();
    let ends = sat((arm - max(from_corner.x, from_corner.y)) * ratio() + 0.5);
    let ring = sat((1.0 + 0.4 * pulse - abs(edge - out_)) * ratio() + 0.5) * ends;
    let shows = eased(0.0, 0.1, t) * (1.0 - eased(GOES, 1.0, t));
    color = shine(color, light, ends * pulse * 0.35 * exp(-abs(edge - out_) / 3.0), 1.0 - dark());
    return over(vec4<f32>(light, 1.0) * ring * shows, color);
}
