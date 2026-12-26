// Melt: the window softens and runs down like warm wax. Its body thins as it hangs, its bottom edge sags in a slow wave
// and drips hang from it, round at the tip, a few of them long runners; the picture stretches down into each drip while
// the top edge sags after them, until it all runs past the room below. The wet edge has a soft darker rim, a thin
// highlight just inside it, a glint on each tip and a faint shadow below. The edge is a distance field (the sheet and
// the three nearest drips, smoothly joined), and each pixel finds the row it came from in closed form. It draws only
// from `t`, so opening plays the close backwards and a reversal retraces it.
//
// Kept lean for DX12's first-play compile: two hashes a drip, one sample of the picture, no structs.

const MELT_CELL: f32 = 58.0;

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = select(progress(), 1.0 - progress(), opening());
    if (t <= 0.0) {
        return picture(px);
    }
    if (t >= 1.0) {
        return vec4<f32>(0.0);
    }
    let size = window_size();
    let h = size.y;
    let below = room().w;
    let calm = full();
    let s = fract(seed() * 0.6180339) * 97.0;

    // The drips lead from the start and speed up; the body stretches; the top sags, more in the middle, then
    // everything slides past the room below.
    let travel = (h + below) * 1.04;
    let reach = mix(0.4, 1.0, calm) * max(below * 1.5, h * 0.7) * pow(t, 1.3);
    let grow = smoothstep(0.0, 0.15, t);
    let sag = travel * t * t * t;
    let top_edge = sag + 0.25 * min(sag, 0.3 * h) * sin(PI * sat(px.x / size.x));
    let base = h + sag + 0.22 * h * mix(0.5, 1.0, calm) * pow(t, 1.6);
    // Two slow waves along the bottom, whose slope is known exactly.
    let wave_size = 7.0 * grow * mix(0.5, 1.0, calm);
    let wave = wave_size * (0.6 * sin(px.x / 41.0 + s) + 0.4 * sin(px.x / 23.0 + 1.7 * s));
    let wave_slope = wave_size * (0.6 / 41.0 * cos(px.x / 41.0 + s) + 0.4 / 23.0 * cos(px.x / 23.0 + 1.7 * s));

    // The drips of the three nearest cells, one in each at a random place, width and length. Each is a capsule
    // hanging from inside the sheet; `near` keeps the closest one's distance, offset, radius and tip.
    // The cells fit the window exactly, so no drip from beyond its sides is pushed in where its cell's neighbours
    // can't see it.
    let cells = max(round(size.x / MELT_CELL), 1.0);
    let cell_w = size.x / cells;
    let cell = i32(floor(px.x / cell_w));
    let from_y = base - 30.0;
    var near = vec4<f32>(1e9, 1e9, 1.0, base);
    var stretch = 0.0;
    for (var j = -1; j <= 1; j++) {
        let i = cell + j;
        let p = random(vec2<i32>(i * 977, i32(seed())));
        let q = random(vec2<i32>(i * 977 + 31, i32(seed()) + 7919));
        let r = mix(5.5, 11.0, p.y) * mix(0.75, 1.0, calm);
        let edge = corner() + r + 2.0;
        let cx = clamp((f32(i) + 0.5 + 0.7 * (p.x - 0.5)) * cell_w, edge, max(edge, size.x - edge));
        let real = i >= 0 && f32(i) < cells;
        let runner = step(0.8, q.y) * (0.6 + 0.4 * fract(q.y * 5.0));
        // Its round end reaches this far past the sheet's edge, with a bead there once it starts.
        let hang = reach * (0.05 + 0.45 * q.x * sqrt(q.x) + runner) + 0.5 * r * grow;
        let tip_y = max(base + hang - r, from_y);
        let dx = px.x - cx;
        let gap = length(vec2<f32>(dx, px.y - clamp(px.y, from_y, tip_y))) - r;
        near = select(near, vec4<f32>(gap, dx, r, tip_y), real && gap < near.x);
        // The picture stretches over a little more than the drip's width, smoothly.
        let w = sat(1.0 - dx * dx / (4.84 * r * r)) * select(0.0, 1.0, real);
        stretch = max(stretch, hang * w * w);
    }
    let drip_q = vec2<f32>(near.y, px.y - clamp(px.y, from_y, near.w));
    let drip_out = drip_q / max(length(drip_q), 0.0001);

    // The edge: the sheet's wavy bottom, smoothly joined to the drips.
    let lean = sqrt(1.0 + wave_slope * wave_slope);
    let sheet = (px.y - base - wave) / lean;
    let sheet_out = vec2<f32>(-wave_slope, 1.0) / lean;
    let join = 9.0 * grow + 0.01;
    let blend = sat(0.5 + 0.5 * (near.x - sheet) / join);
    let d = mix(near.x, sheet, blend) - join * blend * (1.0 - blend);
    let out_ = normalize(mix(drip_out, sheet_out, blend));

    // The row y came from. The sheet, `a` tall from its sagging top, holds the picture evenly down to its last `band`
    // points; those run on into the drip below, `stretch` longer, stretching most at the tip, which keeps the last
    // row. Both meet with the same stretch, so there is no crease.
    let y = px.y - top_edge;
    let a = base + wave - top_edge;
    let band = min(28.0, 0.3 * a);
    let v = sat((y - (a - band)) / (band + stretch));
    let row_ = select(h - band * h / a * pow(1.0 - v, (band + stretch) / band), y * h / a, y < a - band);
    // A drip keeps a row a little above the last, whose ends the window's rounded corners have already cut away.
    let row = clamp(row_, 0.5 / ratio(), h - 0.5 / ratio() - 0.5 * max(corner(), 12.0) * (1.0 - blend));
    let c = picture(vec2<f32>(px.x, row));

    // Light from the upper left. A drip is round across, so its left side catches the light and its right turns
    // away; the rim darkens where the liquid curls under; a highlight runs just inside it, brightest where the edge
    // faces down and left; each tip has a glint.
    let wet = mix(0.45, 1.0, calm) * grow;
    let depth = -d;
    let across = clamp(near.y / near.z, -1.0, 1.0);
    let hanging = sat((px.y - base) / 10.0) * step(abs(near.y), near.z);
    var rgb = c.rgb * (1.0 - wet * hanging * (0.09 * across + 0.06 * across * across));
    rgb *= 1.0 - 0.1 * wet * (1.0 - smoothstep(0.0, 5.0, depth));
    // The highlight is where the edge turns down and left, toward the light coming through: it fades around the rest,
    // so it never rings the drip like an outline.
    let toward = sat(dot(out_, vec2<f32>(-0.7071, 0.7071)));
    let facing = toward * toward * toward;
    let rim = (depth - 2.6) / 1.0;
    let glint_at = vec2<f32>(px.x - near.y - 0.35 * near.z, near.w + 0.05 * near.z);
    let glint_d = px - glint_at;
    let glint = exp(-dot(glint_d, glint_d) / (0.12 * near.z * near.z)) * hanging * calm;
    let light = vec3<f32>(1.0, 0.98, 0.94) * ((0.5 * exp(-rim * rim) * facing + 0.35 * glint) * wet * c.a);

    let inside = sat(depth * ratio() + 0.5) * sat(y * ratio() + 0.5);
    let body = vec4<f32>(rgb + light, c.a) * inside;
    // A soft shadow on what's behind, cast down from the light above: it falls below the tips, hardly beside them.
    // The drips keep clear of the window's rounded corners; the sheet's part is held to them by its bottom row.
    let column = max(sat(0.5 - edge_of(vec2<f32>(px.x, h - 1.0)) * ratio()), 1.0 - blend);
    let cast = 0.25 + 0.75 * sat(out_.y);
    let shadow = 0.13 * wet * column * cast * (1.0 - smoothstep(0.0, 9.0, d)) * step(0.0, d);
    // It fades over the last of the run, and where the drips near the room's end.
    let fade = (1.0 - smoothstep(0.6, 1.0, t)) * (1.0 - smoothstep(h + below * 0.45, h + below, px.y));
    return over(body, vec4<f32>(0.0, 0.0, 0.0, shadow)) * fade;
}
