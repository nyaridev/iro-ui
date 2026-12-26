// Freeze: frost ferns grow in from the edges, clouding what's under them, and a rim of ice stands a little past the
// edge. It holds, glinting, then thaws back to the edge and is gone. Smooth motion has shorter ferns and no glints.
//
// Own params: 0 how far in the ferns grow, in points; 1 how many neighbors each point looks at; 2-4 the ice's shade
// (linear).

/// When it's grown, and when it starts to thaw.
const GROWN: f32 = 0.42;
const THAWS: f32 = 0.6;

/// How much of a line `half_` thick to each side covers a point `off` from its middle.
fn covers(off: f32, half_: f32) -> f32 {
    return sat((half_ - off) * ratio() + 0.5) * min(half_ * 2.0 * ratio(), 1.0);
}

/// The ferns at `along` points round the edge and `deep` in from it, about `wide` apart and `long` long: the ice, and
/// a little more around it. Each is a stem with barbs that lean inward, both thinning toward their tips.
fn ferns(along: f32, deep: f32, lap: f32, wide: f32, long: f32, salt: i32) -> vec2<f32> {
    let count = max(round(lap / wide), 3.0);
    let n = i32(count);
    let at = along / lap * count;
    let cell = i32(floor(at));
    var most = vec2<f32>(0.0);
    for (var j = 0; j < i32(own(1u)); j++) {
        let k = cell + j - 1;
        let luck = random(vec2<i32>(((k % n) + n) % n, salt));
        let tip = long * (0.45 + 0.55 * luck.y);
        let left = 1.0 - deep / max(tip, 0.01);
        if (left <= 0.0 || deep < -0.5) {
            continue;
        }
        // Each leans its own way and curls over further along.
        let lean = luck.x - 0.5;
        let x = (at - f32(k) - 0.5 - 0.6 * lean) * lap / count - lean * (1.1 * deep + 0.9 * deep * deep / max(long, 0.01));
        let side = abs(x);
        let stem = 0.25 + 0.65 * left;
        // A barb leaves the stem every few points, 30 degrees off straight across.
        let gap = clamp(wide * 0.17, 2.6, 5.0);
        let root = deep - 0.58 * side;
        // No two barbs are as long, on either side.
        let own_ = random(vec2<i32>(i32(floor(root / gap)) * 2 + i32(x > 0.0), k * 7 + salt)).x;
        let reach = 0.72 * wide * pow(left, 0.8) * (0.35 + 0.65 * own_);
        let out_ = 1.0 - side / max(reach, 0.01);
        let barb = abs(fract(root / gap) - 0.5) * gap * 0.87;
        var here = vec2<f32>(covers(side, stem), covers(side, stem + 0.9));
        if (out_ > 0.0 && root > 0.0) {
            here = max(here, vec2<f32>(covers(barb, 0.15 + 0.45 * out_), 0.8 * covers(barb, 0.7 + 0.6 * out_)));
        }
        most = max(most, here);
    }
    return most;
}

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    let edge = edge_of(px);
    let reach = own(0u);
    if (t <= 0.0 || t >= 1.0 || edge > 8.0 || edge < -reach * 1.3) {
        return picture(px);
    }
    let grown = (1.0 - pow(1.0 - between(0.0, GROWN, t), 2.6)) * (1.0 - glide(between(THAWS, 1.0, t)));
    let stays = 1.0 - eased(0.86, 1.0, t);
    let rough = fbm(px / clamp(reach * 0.5, 7.0, 26.0) + seed(), 3);
    let ice = rune_linear_to_srgb(vec3<f32>(own(2u), own(3u), own(4u)));

    var color = picture(px);
    let inside = sat(0.5 - edge * ratio());
    if (inside > 0.0 && grown > 0.0) {
        // The cloud under the ferns: soft, uneven, thickest at the edge.
        let cloud = pow(sat(1.0 + edge / (reach * (0.85 + 0.5 * rough) * grown + 0.01)), 1.3) * stays;
        color = mix(color, picture_soft(px + vec2<f32>(rough, -rough) * 2.0 * cloud, 1.5), sat(cloud * 1.6));
        let veil = mix(ice, vec3<f32>(1.0), mix(0.62, 0.3, dark()) + 0.25 * rough);
        color = over(vec4<f32>(veil, 1.0) * inside * cloud * mix(0.8, 0.5, dark()), color);

        // Big ferns, and small ones between them.
        let lap = 4.0 * lap_quarter();
        let along = lap_at(px - window_size() * 0.5) * lap;
        let wide = clamp(reach * 0.62, 9.0, 34.0);
        let salt = i32(seed()) * 5;
        let big = ferns(along, -edge, lap, wide, reach * 0.95 * grown, salt + 1);
        let little = ferns(along, -edge, lap, wide * 0.55, reach * 0.55 * grown, salt + 2);
        let frost = max(big, little * 0.8) * stays * inside;
        // A shade of blue around each, so white ice shows on a white face too.
        color = over(vec4<f32>(mix(ice, vec3<f32>(1.0), 0.15), 1.0) * frost.y * mix(0.34, 0.2, dark()), color);
        color = over(vec4<f32>(mix(ice, vec3<f32>(1.0), 0.88), 1.0) * frost.x * mix(0.95, 0.8, dark()), color);
    }

    // The rim: ice standing uneven past the edge, with a bright line where the edge is.
    let iced = eased(0.02, 0.3, t) * (1.0 - eased(THAWS + 0.05, 0.96, t));
    let stands = (1.8 + 3.2 * sat(rough + 0.4)) * mix(0.6, 1.0, full()) * sat(reach / 24.0 + 0.4);
    let outer = sat((stands * iced - edge) * ratio() * 0.6) * sat(edge * ratio() + 0.5) * iced;
    color = over(vec4<f32>(mix(ice, vec3<f32>(1.0), 0.35 + 0.4 * sat(edge / max(stands, 0.1))), 1.0) * outer * 0.9, color);
    let line = sat(1.0 - abs(edge + 0.8) / 1.4) * iced;
    color = over(vec4<f32>(mix(ice, vec3<f32>(1.0), 0.8), 1.0) * line * 0.7, color);

    // Glints: here and there one lights as a small star and goes.
    let cell = 22.0;
    let id = vec2<i32>(floor(px / cell));
    let luck = random(id + i32(seed()));
    let when = random(id * 3 + 71);
    let from_ = 0.24 + 0.34 * when.x;
    let life = between(from_, from_ + 0.2, t);
    let way = abs(px - (vec2<f32>(id) + 0.25 + 0.5 * luck) * cell);
    let star = exp(-way.y * 1.7 - way.x * 0.42) + exp(-way.x * 1.7 - way.y * 0.42);
    let glint = full() * step(when.y, 0.4) * sin(PI * life) * sat(star) * sat(1.6 + 2.0 * edge / reach) * inside;
    return over(vec4<f32>(1.0) * sat(glint), color);
}
