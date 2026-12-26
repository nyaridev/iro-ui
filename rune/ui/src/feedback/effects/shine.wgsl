// Light an effect lays on the element and the page around it.

/// Light on `under`: added where it's dark, laid on as pigment where it's light and added light wouldn't show.
fn shine(under: vec4<f32>, color: vec3<f32>, much: f32, pale: f32) -> vec4<f32> {
    let a = sat(much);
    return mix(lit(under, color * a), over(vec4<f32>(color * a, a), under), pale);
}

/// How light `color` is, 0 to 1, for `shine`; where it's clear, the page shows.
fn pale_of(color: vec4<f32>) -> f32 {
    return smoothstep(0.35, 0.75, dot(color.rgb, vec3<f32>(0.3, 0.6, 0.1)) + (1.0 - color.a) * (1.0 - dark()));
}
