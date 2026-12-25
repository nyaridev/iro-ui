// The paper layer (web/src/effects/backdrop/glsl/paper.ts): a sheet of handmade washi. Fine tooth, the cloudy
// unevenness of pressed pulp, long fibers that lie across it, each with a lit side and a shaded one, and now and then a
// fleck of bark; light backgrounds get a warm tint, the first color. Still by default, lit from the top left; animated,
// the light sways slowly back and forth. Settings: animated (0 or 1), fibers, warmth.

fn paper_tooth(px: vec2<f32>) -> f32 {
    return 0.5 * noise(px / 1.9) + 0.6 * noise(px / 4.6 + 11.0) + 0.9 * noise(px / vec2<f32>(15.0, 11.0) + 3.0);
}

/// The light and shade of the fibers lying over px, in a net of cells this large: at most one in each.
fn paper_fibers(px: vec2<f32>, cell: f32, thick: f32, salt: f32, toward: vec2<f32>) -> f32 {
    let many = setting(1u);
    let own = floor(px / cell);
    var light = 0.0;
    for (var y = -1; y <= 1; y++) {
        for (var x = -1; x <= 1; x++) {
            let id = vec2<i32>(own) + vec2<i32>(x, y) + i32(salt);
            let a = random(id);
            let b = random(id + vec2<i32>(4096));
            if (a.x > 0.34 * many + 0.1 * step(0.01, many)) {
                continue;
            }
            let d = px - (own + vec2<f32>(f32(x), f32(y)) + 0.2 + 0.6 * b) * cell;
            let angle = a.y * 2.0 * PI;
            let way = vec2<f32>(cos(angle), sin(angle));
            let across = vec2<f32>(-way.y, way.x);
            // It lies in a loose curve, thinner toward its ends.
            let u = dot(d, way) / (cell * 0.5);
            let bend = (b.x - 0.5) * 0.7 * u * u + 0.09 * sin(u * 5.0 + a.y * 40.0);
            let v = dot(d, across) - bend * cell * 0.5;
            let there = 1.0 - smoothstep(0.55, 1.0, abs(u) + 0.35 * b.y);
            let half_ = thick * (0.6 + 0.8 * b.y);
            let rise = exp(-v * v / (half_ * half_));
            // Round, so one side faces the light and the other turns from it.
            light += there * rise * (0.3 - 1.5 * v / half_ * dot(across, toward));
        }
    }
    return light;
}

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let animated = setting(0u);
    let many = setting(1u);
    let warmth = setting(2u);
    // The light comes from the top left; animated, it sways around that.
    let angle = 0.785 + animated * 0.7 * sin(now() * 0.12);
    let toward = -vec2<f32>(cos(angle), sin(angle));
    let h = paper_tooth(px);
    let slope = vec2<f32>(paper_tooth(px + vec2<f32>(0.8, 0.0)), paper_tooth(px + vec2<f32>(0.0, 0.8))) - h;
    var shade = -dot(slope, toward) * 0.75;
    shade += mix(1.7, 1.1, dark())
        * (paper_fibers(px, 92.0, 0.85, 0.0, toward) + 1.35 * paper_fibers(px + 37.0, 170.0, 1.25, 900.0, toward));
    // Pressed pulp: thicker here, thinner there.
    shade += 0.75 * fbm(px / 95.0 + 4.0, 4) + 0.25 * noise(px / 17.0);
    shade = clamp(shade, -1.6, 1.6);
    let strength = mix(0.085, 0.1, dark());
    var color = vec4<f32>(0.0, 0.0, 0.0, -shade * strength * mix(1.0, 3.0, dark()));
    if (shade > 0.0) {
        color = vec4<f32>(shade * strength);
    }
    // Flecks of bark left in the pulp.
    let id = vec2<i32>(floor(px / 64.0));
    let chance = random(id + vec2<i32>(77));
    var d = px - (vec2<f32>(id) + 0.15 + 0.7 * random(id + vec2<i32>(311))) * 64.0;
    let turn = chance.y * 6.0;
    d = mat2x2<f32>(cos(turn), sin(turn), -sin(turn), cos(turn)) * d / vec2<f32>(1.7 + 2.0 * chance.y, 0.75);
    let fleck = (1.0 - smoothstep(0.7, 1.2, length(d) + 0.5 * noise(px / 1.6))) * step(chance.x, 0.09 * min(many, 2.0));
    let mark = fleck * mix(0.3, 0.2, dark());
    color = over(vec4<f32>(mix(vec3<f32>(0.36, 0.27, 0.18), vec3<f32>(0.85, 0.8, 0.72), dark()) * mark, mark), color);
    // A warm sheet on light backgrounds.
    let warm = min((1.0 - dark()) * 0.07 * warmth, 1.0);
    return over(color, vec4<f32>(tint(1u) * warm, warm));
}
