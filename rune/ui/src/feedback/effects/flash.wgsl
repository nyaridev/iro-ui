// Flash: a highlighter runs over the element once, in one slanted sweep of a few broad passes, each a touch behind the
// one above. On a light look it leaves clear ink that darkens the surface as a marker does paper: denser where it
// starts, along the element's rim and right behind the wet edge, with a faint grain. On a dark look ink can't show, so
// the sweep is light: a narrow gold band with a glow trailing behind it, which leaves a thin warm line along the rim.
// Either rests long enough to be read, then goes from where it started. Smooth motion has no grain and a calmer edge.
//
// Only the surface takes it: a picture and the text keep their own colors.

/// When the sweep has crossed, and when what it left starts to go.
const CROSSED: f32 = 0.38;
const DRIES: f32 = 0.5;
/// How much later the bottom starts than the top, and how much of that the passes take in steps. Light has no steps.
const BEHIND: f32 = 0.05;
const STEPS: f32 = 0.2;

/// How much of `color` is the plain surface or the text on it, from 1 down to 0 for anything with a color of its own:
/// how far it is from the line between the background's color and the text's.
fn plain(color: vec4<f32>) -> f32 {
    let line = fg() - bg();
    let from_ = color.rgb / max(color.a, 0.001) - bg();
    let along = dot(from_, line) / max(dot(line, line), 0.0001);
    return 1.0 - smoothstep(0.02, 0.07, length(from_ - line * along));
}

/// The same with what's around it: a white spot in a photograph isn't the surface.
fn surface(px: vec2<f32>, color: vec4<f32>) -> f32 {
    let near = plain(picture(px + vec2<f32>(5.0, 5.0))) + plain(picture(px + vec2<f32>(-5.0, 5.0)))
        + plain(picture(px + vec2<f32>(5.0, -5.0))) + plain(picture(px + vec2<f32>(-5.0, -5.0)));
    return plain(color) * smoothstep(0.8, 1.8, near);
}

/// Light added up to `much`: nearly white where it's strongest, and a deeper amber as it fades, as in `pulse.wgsl`. A
/// yellow that only got dimmer would turn olive.
fn glowing(under: vec4<f32>, much: f32) -> vec4<f32> {
    let heat = 1.0 - exp(-much);
    let pure = tinted() / max(max(tinted().r, max(tinted().g, tinted().b)), 0.01);
    let deep = pow(pure, vec3<f32>(mix(2.0, 0.9, heat)));
    return lit(under, mix(deep, vec3<f32>(1.0), 0.75 * smoothstep(0.6, 1.0, heat)) * heat);
}

struct Stroke {
    /// Whether px is in the pass's row, and how far behind its wet edge: under zero ahead of it.
    within: f32,
    behind: f32,
}

/// The pass in row `row` of `rows`, each `tall` high.
fn pass_at(px: vec2<f32>, row: f32, rows: f32, tall: f32) -> Stroke {
    let size = window_size();
    if (row < 0.0 || row >= rows) {
        return Stroke(0.0, -1000.0);
    }
    let calm = mix(0.35, 1.0, full());
    let s = seed() + row * 7.0;
    // The top and the bottom one run off the element.
    let from_middle = (px.y - (row + 0.5) * tall) / tall;
    let past = select(0.0, 1.0, (row < 0.5 && from_middle < 0.0) || (row > rows - 1.5 && from_middle > 0.0));
    let overlap = min(tall * 0.05, 3.5) * mix(0.5, 1.0, full());
    let wavy = calm * overlap * 0.7 * noise(vec2<f32>(px.x / 60.0, s));
    let within = (0.5 - abs(from_middle) + past) * tall + overlap + wavy;

    // It leaves fast and slows to a stop past the far side. All the passes lean on one line, a small step apart.
    let inked = 1.0 - dark();
    let down = mix(px.y, (row + 0.5) * tall, STEPS * inked) / size.y;
    let gone = 1.0 - pow(1.0 - sat((progress() - BEHIND * down) / (CROSSED - BEHIND)), 2.0);
    let lean = min(size.y * 0.2, 60.0);
    let tip = mix(-lean, size.x + lean, gone) - lean * (down - 0.5) - inked * tall * 0.6 * pow(abs(from_middle), 5.0)
        + calm * min(tall * 0.03, 2.0) * noise(vec2<f32>(px.y / mix(17.0, 45.0, dark()), seed()));
    return Stroke(smoothstep(-0.8, 1.2, within), tip - px.x);
}

/// The light of a pass at px: a narrow band at its edge, spilling a little ahead, and a glow trailing behind.
fn sweep(p: Stroke) -> f32 {
    let trail = window_size().x * 0.13;
    let narrow = clamp(trail * 0.12, 2.0, 7.0);
    let ahead = 2.6 * exp(min(p.behind, 0.0) / (narrow * 0.4));
    let after = 2.1 * exp(-max(p.behind, 0.0) / narrow) + 0.5 * exp(-max(p.behind, 0.0) / trail);
    return p.within * select(after, ahead, p.behind < 0.0);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    let color = picture(px);
    let out_ = edge_of(px);
    if (t <= 0.0 || t >= 1.0 || out_ > 0.5 || color.a <= 0.0) {
        return color;
    }
    let size = window_size();
    let rows = clamp(round(size.y / 76.0), 1.0, 7.0);
    let tall = size.y / rows;
    let row = floor(px.y / tall);
    let one = pass_at(px, row, rows, tall);
    let other = pass_at(px, row + select(-1.0, 1.0, fract(px.y / tall) > 0.5), rows, tall);
    let ink_one = one.within * smoothstep(-0.8, 1.2, one.behind);
    let ink_other = other.within * smoothstep(-0.8, 1.2, other.behind);
    let laid = max(ink_one, ink_other);
    let wet = 1.0 - eased(CROSSED - 0.1, DRIES, t);

    // It dries from the start on, the same way, a little unevenly.
    let s = seed();
    let grain = full() * (0.06 * noise(vec2<f32>(px.x / 70.0, px.y / 3.0 + s)) + 0.04 * noise(px / vec2<f32>(3.0, 1.1) - s));
    let wide = size.x * 0.8;
    let dry = mix(-wide - 30.0, size.x + 30.0, glide(sat((t - DRIES) / (1.0 - DRIES))));
    let left = eased(0.0, wide, px.x - dry + 26.0 * noise(px / 46.0 + s) + 120.0 * grain) * surface(px, color);

    if (dark() > 0.5) {
        // What rests is the rim, and a faint lift beside it that clears before the text.
        let line = sat((0.7 - abs(out_ + 0.7)) * ratio() + 0.5);
        let lift = exp(min(out_, 0.0) / clamp(min(size.x, size.y) * 0.03, 2.5, 8.0));
        let rests = laid * (0.75 * line + 0.13 * lift);
        let light = max(sweep(one), sweep(other)) * wet * (1.0 + grain);
        return glowing(color, (rests + light) * left);
    }
    let edge = exp(-max(max(one.behind * one.within, other.behind * other.within), 0.0) / 22.0) * wet;
    let rim = exp(min(out_, 0.0) / 7.0);
    let begun = exp(-max(px.x, 0.0) / 40.0);
    let ink_ = laid * left * (0.3 + grain + 0.05 * min(ink_one, ink_other) + 0.12 * rim + 0.14 * begun + 0.32 * edge);
    // The marker's own color is clearer than the look's yellow.
    let most = max(max(tinted().r, tinted().g), max(tinted().b, 0.01));
    let marker = pow(tinted() / most, vec3<f32>(0.6));
    return vec4<f32>(color.rgb * mix(vec3<f32>(1.0), marker, sat(ink_)), color.a);
}
