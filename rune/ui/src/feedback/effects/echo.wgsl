// Echo: copies of the element fan out from behind it, up and to the right, each a sheet further and more tinted, as if
// the pile under it had grown. They settle, then slide home and are gone behind it. The element gives a little the
// other way as they leave. Smooth motion has fewer sheets that go less far, without a spring.
//
// Own params: 0 how many sheets, 1-2 how far each is from the one before it.

/// When the sheets start for home, and when the last is there.
const LEAVES: f32 = 0.5;
const HOME: f32 = 0.96;

/// Out to 1 with a small spring past it, `x` from 0.
fn sprung(x: f32) -> f32 {
    return 1.0 - exp(-7.0 * x) * (cos(9.0 * x) + 0.5 * sin(9.0 * x));
}

/// Where sheet `i` is, from the element's own place; 0 is the element.
fn sheet_at(i: f32, t: f32) -> vec2<f32> {
    let x = max(t - 0.035 * (i - 1.0), 0.0) / 0.42;
    let out_ = mix(eased(0.0, 0.8, x), sprung(x), full());
    // The furthest leaves for home first, and they all land together.
    let back = glide(between(LEAVES + 0.05 * (own(0u) - i), HOME, t));
    return vec2<f32>(own(1u), own(2u)) * i * out_ * (1.0 - back);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    if (t <= 0.0 || t >= 1.0) {
        return picture(px);
    }
    let count = i32(own(0u));
    let first = sheet_at(1.0, t);
    let give = -0.16 * first * (1.0 - eased(0.1, 0.45, t));
    let top = picture(px - give);
    if (top.a > 0.997) {
        return top;
    }
    var color = vec4<f32>(0.0);
    // From the furthest sheet to the nearest, each in the shadow of the one over it.
    for (var k = count; k > 0; k--) {
        let i = f32(k);
        let at = sheet_at(i, t);
        let much = sat(length(at) / 5.0);
        if (much <= 0.0) {
            continue;
        }
        let edge = edge_of(px - at);
        if (k == count) {
            // The pile's own shadow on the page.
            let fall = max(edge_of(px - at * 0.8 - vec2<f32>(0.0, 5.0)), 0.0);
            color = vec4<f32>(0.0, 0.0, 0.0, mix(0.13, 0.34, dark()) * much * exp(-fall * fall / 90.0));
        }
        var sheet = picture(px - at);
        let wash = 0.05 + 0.13 * i;
        sheet = vec4<f32>(mix(sheet.rgb, tinted() * sheet.a, wash * much), sheet.a);
        let line = sat((0.6 - abs(edge + 0.6)) * ratio() + 0.5) * much;
        sheet = vec4<f32>(mix(sheet.rgb, tinted() * sheet.a, 0.4 * line), sheet.a);
        var over_ = sheet_at(i - 1.0, t);
        if (k == 1) {
            over_ = give;
        }
        let near = max(edge_of(px - over_ - vec2<f32>(0.0, 1.5)), 0.0);
        sheet = vec4<f32>(sheet.rgb * (1.0 - 0.34 * much * exp(-near / 5.0)), sheet.a);
        color = over(sheet, color * behind_it(edge));
    }
    return over(top, color * behind_it(edge_of(px - give)));
}
