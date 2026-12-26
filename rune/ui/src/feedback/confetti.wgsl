// Confetti (web/src/effects/feedback/confetti.ts): paper thrown up out of an element's middle slows in the air and
// flutters down. Some pieces are nearer than others: bigger, quicker and brighter. Each catches the light as it turns
// over. Strips, squares and disks, in five colors.
//
// Params: 0-19 the five colors (linear), 20 how far it has played (0 to 1). The layer reaches 420 points to each side of
// the element's middle, 400 above it and 480 below.

const COUNT: i32 = 110;
const LIFE: f32 = 2.8;
const DRAG: f32 = 3.4;
const FALL: f32 = 150.0;
const LIGHTS: f32 = 12.0;

/// An even number from 0 to 1 for piece `i`, another for each `k`: spread out, not random, so there are no clumps.
fn part(i: f32, k: f32) -> f32 {
    return fract(0.5 + i * (0.7548777 + 0.1031 * k) + k * 0.5698403);
}

/// How near piece `i` is, 0.7 to 1.3.
fn near(i: f32) -> f32 {
    return 0.7 + 0.6 * part(i, 10.0);
}

/// A color as paper tipped by `facing` (-1 to 1) shows it: its back is darker, and full on to the light it shines.
fn paper(rgb: vec3<f32>, facing: f32) -> vec3<f32> {
    var light = 0.6 - 0.12 * facing;
    if (facing > 0.0) {
        light = 0.66 + 0.34 * facing;
    }
    let shine = 0.45 * smoothstep(0.82, 1.0, facing);
    return rgb * light + (1.0 - rgb * light) * shine;
}

fn color_of(k: i32) -> vec3<f32> {
    let at = u32(k) * 4u;
    return rune_linear_to_srgb(vec3<f32>(rune_param(at), rune_param(at + 1u), rune_param(at + 2u)));
}

@fragment
fn fs_main(in: RuneShaderIn) -> @location(0) vec4<f32> {
    let t = rune_param(20u) * LIFE;
    if (t <= 0.0 || t >= LIFE) {
        return vec4<f32>(0.0);
    }
    let p = in.uv * u_rune.size - vec2<f32>(420.0, 400.0);
    // The nearest piece over this point is the one seen: the near ones fly in front of the far ones.
    var best = -1.0;
    var color = vec4<f32>(0.0);
    // t is over 0 here, but DX12's compiler can't see that: a bound it can't work out keeps it from trying to copy the
    // loop out 110 times, which stalled the first throw.
    for (var n = 0; n < COUNT + i32(min(t, 0.0)); n++) {
        let i = f32(n);
        let nearness = near(i);
        if (nearness <= best) {
            continue;
        }
        let angle = -1.5707963 + (part(i, 1.0) - 0.5) * 2.3;
        let speed = (460.0 + 620.0 * part(i, 2.0)) * nearness;
        let gone = (1.0 - exp(-DRAG * t)) / DRAG;
        // The lighter it falls, the wider it sways.
        let sway = 10.0 + 22.0 * part(i, 3.0);
        let beat = 3.0 + 3.0 * part(i, 4.0);
        let fluttering = 1.0 - exp(-1.6 * t);
        let at = vec2<f32>(
            cos(angle) * speed * gone + sin(t * beat + i) * sway * fluttering,
            sin(angle) * speed * gone + FALL * nearness * (0.7 + 0.6 * part(i, 5.0)) * (t - gone),
        );
        let size = (6.0 + 4.0 * part(i, 9.0)) * nearness;
        let d = p - at;
        // Too far to be under this point.
        if (dot(d, d) > size * size * 2.0) {
            continue;
        }
        let solid = smoothstep(0.0, 0.05, t)
            * (1.0 - smoothstep(LIFE * (0.55 + 0.2 * part(i, 8.0)), LIFE * (0.8 + 0.2 * part(i, 8.0)), t));
        if (solid <= 0.0) {
            continue;
        }
        let turn = i + (part(i, 6.0) - 0.5) * 9.0 * t + 0.5 * sin(t * beat + i);
        let tip = cos(t * (6.0 + 9.0 * part(i, 7.0)) + i * 2.0);
        // Edge on it's nearly gone, but never quite.
        let squash = max(abs(tip), 0.08);
        let local = vec2<f32>(cos(turn) * d.x + sin(turn) * d.y, -sin(turn) * d.x + cos(turn) * d.y);
        let q = vec2<f32>(local.x, local.y / squash);
        var edge = 0.0;
        if (n % 5 == 4) {
            edge = (length(q) - size * 0.5) * squash;
        } else {
            var long = size;
            var high = size;
            if (n % 3 == 0) {
                long = size * 1.7;
                high = size * 0.55;
            }
            // Drawn from its top at half its size up, as the web's rect is.
            let box = abs(q - vec2<f32>(0.0, -size * 0.5 + high * 0.5)) - vec2<f32>(long * 0.5, high * 0.5);
            edge = max(box.x, box.y * squash);
        }
        let cover = clamp(0.5 - edge, 0.0, 1.0);
        if (cover <= 0.0) {
            continue;
        }
        let facing = round((tip + 1.0) * 0.5 * (LIGHTS - 1.0)) / (LIGHTS - 1.0) * 2.0 - 1.0;
        best = nearness;
        color = vec4<f32>(paper(color_of(n % 5), facing), cover * solid);
    }
    return rune_from_srgb(vec4<f32>(clamp(color.rgb, vec3<f32>(0.0), vec3<f32>(1.0)), color.a));
}
