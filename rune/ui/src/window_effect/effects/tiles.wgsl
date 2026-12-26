// Flipping tiles: the window is a wall of square tiles that turn over in a wave from the top-left corner. Each tile
// swings about its upright axis in perspective, its right side staying near while its left falls away, its face
// catching the light and then darkening; past edge-on it shows its back, a plain card in the look's surface color,
// which settles, shrinks and fades over a soft shadow. Opening plays the close backwards, so a reversal retraces the
// same frames.
//
// Each tile's turn is worked out from t alone, and each pixel belongs to one tile: a tile turns away from the eye with
// its near side no taller than its cell, so it never reaches over a neighbor and there's no loop over tiles.

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = select(progress(), 1.0 - progress(), opening());
    if (t <= 0.0) {
        return picture(px);
    }
    if (t >= 1.0) {
        return vec4<f32>(0.0);
    }
    let f = full();
    let r = ratio();
    let size = window_size();

    // Whole tiles across and down, about 48 points, so no sliver at an edge. The wave runs from the top-left corner;
    // smooth motion runs a shorter one.
    let count = max(round(size / 48.0), vec2<f32>(1.0));
    let cell = size / count;
    let index = clamp(floor(px / cell), vec2<f32>(0.0), count - 1.0);
    let center = (index + 0.5) * cell;
    let wave = mix(0.3, 0.55, f);
    let delay = wave * (index.x + index.y) / max(count.x + count.y - 2.0, 1.0);
    let u = sat((t - delay) / (1.0 - wave));
    let flat = u <= 0.0;

    let c = cos(PI * glide(sat(u / 0.7)));
    let s = sqrt(max(1.0 - c * c, 0.0));
    let shrink = 1.0 - mix(0.3, 0.45, f) * glide(sat((u - 0.45) / 0.55));
    let fade = 1.0 - glide(sat((u - 0.6) / 0.4));
    // Half the seam each tile opens around itself as it starts to turn.
    let half_ = cell * 0.5 - mix(0.6, 1.0, f) * sat(u * 12.0);
    // The eye's distance: nearer in full motion, for more perspective.
    let eye = cell.x * mix(7.0, 2.6, f);

    // Undo the turn about the tile's upright middle. A point x along it sits (half - x)·s away from the eye, so its
    // right edge stays where it was in depth, and is seen at x·c·k, k = eye / (eye + (half - x)·s).
    let q = (px - center) / shrink;
    let back = eye + half_.x * s;
    let den = eye * c + q.x * s;
    let x = q.x * back / select(1.0e-4, den, abs(den) > 1.0e-4);
    let k = eye / (back - x * s);
    let y = q.y / k;
    // Soft edges a pixel wide on the screen: across, a point of the tile spans c·k²·back/eye points there.
    let across = sat((half_.x - abs(x)) * abs(c) * k * k * back / eye * shrink * r + 0.5);
    let down = sat((half_.y - abs(y)) * k * shrink * r + 0.5);
    // A tile still flat is exactly the picture, with no seam; the same math reads it, so it costs no second read.
    let src = select(center + vec2<f32>(x, y), px, flat);
    let cover = select(across * down * fade * sat(0.5 - edge_of(src) * r) * select(0.0, 1.0, k > 0.0), 1.0, flat);

    // Light from the top left, in front: the face's normal is (-s, 0, c), the back's the opposite. The face takes it
    // fully; the card's matte back, a little.
    let face = c >= 0.0;
    let lit_ = (0.45 * s + 0.7 * c) * select(-1.0, 1.0, face);
    let shade = max(1.0 + select(0.14, 0.32, face) * (lit_ / 0.7 - 1.0), 0.0);
    let card = vec4<f32>(mix(bg(), fg(), 0.06 + 0.04 * dark()), 1.0);
    let tile = select(card, picture(src), face) * vec4<f32>(vec3<f32>(shade), 1.0) * cover;

    // A soft shadow under the card as it lifts and shrinks away from its cell.
    let lift = sat(u * 3.0) * fade;
    let blur = 2.0 + 6.0 * sat(u * 2.0);
    let footprint = cell * 0.5 * vec2<f32>(max(abs(c), 0.2), 1.0) * shrink;
    let box = abs(px - center - vec2<f32>(0.0, 3.0 * lift)) - footprint + blur;
    let away = length(max(box, vec2<f32>(0.0))) + min(max(box.x, box.y), 0.0) - blur;
    let shadow = 0.16 * mix(1.0, 1.6, dark()) * lift * (1.0 - smoothstep(-blur, blur, away));
    return over(tile, vec4<f32>(0.0, 0.0, 0.0, shadow));
}
