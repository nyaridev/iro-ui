// Every window effect under reduced motion (web/src/effects/window/state.ts): the window fades.

fn effect(px: vec2<f32>) -> vec4<f32> {
    let t = progress();
    return picture(px) * select(1.0 - t, t, opening());
}
