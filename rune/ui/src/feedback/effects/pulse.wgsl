// Pulse: a beacon. The edge wakes with a soft light from above, brightest along the top, and two waves leave it, one
// after the other, over the page around the element: each a thin crisp crest with a soft skirt trailing in, slowing and
// thinning as it goes. Inside, a faint glow answers from the edge. Smooth motion sends one wave, closer in.

/// Light laid on as pigment, for a light look, where added light doesn't show.
fn inked(under: vec4<f32>, color: vec3<f32>, much: f32) -> vec4<f32> {
    let a = sat(much);
    return over(vec4<f32>(color * a, a), under);
}

/// Light added up to `much`, for a dark look: nearly white where it's strongest, and a deeper, warmer color as it
/// fades, as an ember cools. Fading toward the page in one color would turn a yellow to olive on the way.
fn glowing(under: vec4<f32>, color: vec3<f32>, much: f32) -> vec4<f32> {
    let heat = 1.0 - exp(-much);
    let pure = color / max(max(color.r, max(color.g, color.b)), 0.01);
    let deep = pow(pure, vec3<f32>(mix(2.0, 0.9, heat)));
    return lit(under, mix(deep, vec3<f32>(1.0), 0.75 * smoothstep(0.6, 1.0, heat)) * heat);
}

/// How strongly the edge glows, `since` a wave left it: up at once, then slowly down.
fn woken(since: f32) -> f32 {
    return eased(0.0, 0.07, since) * pow(1.0 - between(0.07, 0.62, since), 1.6);
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    let under = picture(px);
    let edge = edge_of(px);
    let size = window_size();
    let small = min(size.x, size.y);
    // How far in the answering glow reaches: short of where text starts.
    let deep = clamp(small * 0.3, 6.0, 16.0);
    if (t <= 0.0 || t >= 1.0 || edge < -deep) {
        return under;
    }
    let f = full();
    // The wave gets this far, and less off a button than off a window.
    let reach = clamp(12.0 + small * 0.09, 14.0, room().x - 6.0) * mix(0.55, 1.0, f);
    let second = 0.27;
    let tint = tinted();
    let vivid = mix(tint, tint / max(max(tint.r, max(tint.g, tint.b)), 0.01), 0.5);
    let past = sat(edge * ratio() + 0.5);

    // Lit from above: full along the top, and less the farther down the element.
    let down = sat(px.y / size.y);
    let above = mix(1.0, 0.3, down * (2.0 - down));

    // On a light look each part is laid on as pigment; on a dark one they add up to one light, laid on at the end.
    var color = under;
    var light = 0.0;
    let count = select(1, 2, f > 0.5);
    for (var i = 0; i < count; i++) {
        let left = 0.03 + second * f32(i);
        let u = between(left, left + mix(0.86, 0.68, f), t);
        if (u <= 0.0 || u >= 1.0) {
            continue;
        }
        // Fast off the edge, then slower and slower.
        let front = reach * (1.0 - pow(1.0 - u, 2.6));
        let power = eased(0.0, 0.1, u) * pow(1.0 - u, 1.15) * mix(1.0, 0.75, f32(i)) * mix(0.25, 1.0, above);
        let behind = front - edge;
        let thick = mix(1.5, 0.7, u) * clamp(small / 120.0, 0.65, 1.0);
        // Crisp ahead, softer behind.
        let sharp = select(0.6, 1.5, behind > 0.0) * thick;
        let crest = exp(-behind * behind / (sharp * sharp));
        // The skirt hangs from the crest back toward the element, longer as the wave spreads, with clear page behind it.
        let skirt = select(0.0, exp(-behind / (2.0 + 0.2 * front)), behind > 0.0);
        light += power * past * (3.4 * crest + 0.7 * skirt + 1.0 * exp(-abs(behind) / 6.0));
        color = inked(color, vivid, power * past * (0.38 * skirt + 0.1 * exp(-abs(behind) / 4.0)));
        color = inked(color, tint, power * past * 0.75 * crest);
    }

    // The edge itself, waking from the top down, and again a little as the second wave leaves.
    let late = 0.06 * down;
    let awake = max(woken(t - late), 0.75 * f * woken(t - second - late)) * (1.0 - eased(0.8, 1.0, t));
    let line = sat((0.8 - abs(edge)) * ratio() + 0.5);
    let bloom = exp(-abs(edge) / mix(2.5, 5.0, awake));
    let fades = sat(1.0 + edge / deep);
    // Answering inside: fainter, a moment later, and gone before the text.
    let answer = eased(0.03, 0.2, t) * (1.0 - eased(0.35, 0.9, t)) * above * (1.0 - past) * fades * fades;
    if (dark() > 0.5) {
        light += awake * above * (2.6 * line + 0.9 * past * bloom) + 0.4 * answer;
        // Gone before the room ends.
        return glowing(under, tint, light * (1.0 - eased(0.8, 1.0, edge / room().x)));
    }
    color = inked(color, vivid, awake * above * mix(0.0, 0.42, sat(edge + 0.5)) * bloom);
    color = inked(color, vivid, 0.2 * answer);
    return inked(color, tint, awake * above * 0.8 * line);
}
