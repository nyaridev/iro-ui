use super::*;

const BLACK: Rgba = Rgba::new(0.0, 0.0, 0.0, 1.0);

#[test]
fn plain_colors() {
    assert_eq!(color("#2050e0", BLACK).unwrap().hex(), "#2050e0");
    assert_eq!(color("#fff", BLACK).unwrap().hex(), "#ffffff");
    assert_eq!(color("rgb(3 5 8 / 0.72)", BLACK).unwrap().hex(), "#030508b8");
    assert_eq!(color("rgba(0, 0, 0, 0.5)", BLACK).unwrap().hex(), "#00000080");
    assert_eq!(color("hsl(0 100% 50%)", BLACK).unwrap().hex(), "#ff0000");
    assert_eq!(
        color("currentColor", Rgba::new(1.0, 0.0, 0.0, 1.0)).unwrap().hex(),
        "#ff0000"
    );
}

/// Cobalt light's focused edge (`#2448c8` at 70 %) over a field's white fill, as a browser paints the border.
#[test]
fn over_composites_as_the_browser() {
    let edge = color("color-mix(in oklab, #2448c8 70%, transparent)", BLACK).unwrap();
    let white = Rgba::new(1.0, 1.0, 1.0, 1.0);
    let got = edge.over(white);
    for (c, want) in [(got.r, 101.7), (got.g, 126.9), (got.b, 216.5)] {
        assert!((c * 255.0 - want).abs() < 0.5, "{c} against {want}");
    }
    assert_eq!(got.a, 1.0);
    assert_eq!(Rgba::TRANSPARENT.over(white), white);
    assert_eq!(Rgba::TRANSPARENT.over(Rgba::TRANSPARENT), Rgba::TRANSPARENT);
}

/// Chromium's results for the same mixes.
#[test]
fn color_mix_matches_the_browser() {
    let srgb = color("color-mix(in srgb, #ffffff 20%, #000000)", BLACK).unwrap();
    assert_eq!(srgb.hex(), "#333333");
    // Toward transparent keeps the hue and fades alpha (premultiplied).
    let fade = color("color-mix(in oklab, #2050e0 15%, transparent)", BLACK).unwrap();
    assert_eq!(fade.hex(), "#2050e026");
    let ok = color("color-mix(in oklab, #ff0000 50%, #0000ff)", BLACK).unwrap();
    assert_eq!(ok.hex(), "#8c53a2");
    // A worked-out weight, as clean writes its pressed tint.
    let calc = color("color-mix(in srgb, #ffffff calc(10% * 2), #000000)", BLACK).unwrap();
    assert_eq!(calc.hex(), "#333333");
    // Weights under 100 % fade the result.
    let under = color("color-mix(in srgb, #ff0000 25%, #0000ff 25%)", BLACK).unwrap();
    assert_eq!(under.hex(), "#80008080");
}
