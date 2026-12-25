// The dot grid layer (web/src/effects/backdrop/glsl/grid.ts): a grid of dots that waves of light cross, each dot as big
// and as bright as the wave is high there; around the pointer the dots swell and light up, as under a lens. Fades at the
// edges. Settings: gap, size, reach, lens.

fn layer(px: vec2<f32>, size: vec2<f32>) -> vec4<f32> {
    let gap = setting(0u);
    let dot_size = setting(1u);
    let reach = setting(2u);
    let lens_power = setting(3u);
    let scale = u_rune.scale;
    let time = now();
    let lit_at = pointer();
    let d = px - lit_at.xy;
    let lens = exp(-dot(d, d) / (reach * reach)) * lit_at.z;
    // Sampling nearer the pointer magnifies the dots there.
    let s = px - d * 0.3 * lens * lens_power;
    let cell = floor(s / gap + 0.5);
    let dist = length(s - cell * gap);

    // Waves of light cross the grid: each dot is as big and as bright as the wave is high there.
    let at = cell * gap / 240.0;
    let sway = noise(at * 0.8 + vec2<f32>(time * 0.05, -time * 0.035));
    var wave = 0.5 + 0.5 * sin(dot(at, vec2<f32>(2.1, 1.5)) + 4.2 * sway - time * 0.32);
    wave = wave * wave * (0.6 + 0.4 * wave);

    let radius = mix(mix(0.75, 1.35, wave), 2.0, lens) * dot_size;
    let soft = 0.75 / scale;
    let dot_shape = 1.0 - smoothstep(radius - soft, radius + soft, dist);
    let halo = exp(-dist * dist / (14.0 * dot_size * dot_size)) * max(lens * 0.45, wave * wave * 0.1 * dark());

    let uv = px / size;
    let edges = smoothstep(0.0, 0.16, uv.x) * smoothstep(0.0, 0.16, 1.0 - uv.x)
        * smoothstep(0.0, 0.16, uv.y) * smoothstep(0.0, 0.16, 1.0 - uv.y);

    var hot = mix(tint(1u), tint(2u), smoothstep(-reach, reach, d.x));
    hot = mix(hot, tint(3u), smoothstep(0.0, reach, -d.y) * 0.45);
    let crest = mix(tint(1u), tint(2u), smoothstep(-0.4, 0.4, sway));
    let tinted = mix(mix(muted(), crest, 0.75 * wave), hot, smoothstep(0.0, 0.6, lens));
    let a = min(dot_shape * mix(mix(0.2, 0.75, wave) * edges, 1.0, lens) + halo * mix(edges, 1.0, lens), 1.0);
    return vec4<f32>(tinted * a, a);
}
