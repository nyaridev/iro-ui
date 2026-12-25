use super::*;

#[test]
fn calc_keeps_units_apart_until_the_box_is_known() {
    let d = dim("calc(100% - 2px - 2 * 4px)").unwrap();
    assert_eq!((d.pct, d.px), (100.0, -10.0));
    assert_eq!(length("calc(12px * 0)", 16.0, 0.0), Some(0.0));
    assert_eq!(length("0.5rem", 16.0, 0.0), Some(8.0));
    assert_eq!(length("1.15em", 20.0, 0.0), Some(23.0));
    assert_eq!(length("max(4px, 10px)", 16.0, 0.0), Some(10.0));
    assert_eq!(length("auto", 16.0, 0.0), None);
    set_viewport(400.0, 300.0);
    assert_eq!(length("min(calc(100vw - 2 * 16px), 520px)", 16.0, 0.0), Some(368.0));
    assert_eq!(length("88vh", 16.0, 0.0), Some(264.0));
}

#[test]
fn a_side_of_a_shorthand_held_in_one_var() {
    assert_eq!(side("-iro-side(3, 8px 10px 8px 20px)"), "20px");
    assert_eq!(side("-iro-side(1, 8px 10px)"), "10px");
    assert_eq!(side("-iro-side(3, 1px 2px 3px)"), "2px");
    assert_eq!(side("-iro-side(2, 4px)"), "4px");
    assert_eq!(side("12px"), "12px");
}

#[test]
fn times_and_numbers() {
    assert_eq!(time("240ms"), Some(0.24));
    assert_eq!(time("calc(240ms * 0)"), Some(0.0));
    assert_eq!(number("0.97"), Some(0.97));
    assert_eq!(number("15%"), Some(0.15));
}

#[test]
fn easings_as_css_writes_them() {
    assert_eq!(
        easing("cubic-bezier(0.2, 0.8, 0.2, 1)"),
        Some(Ease::Cubic(0.2, 0.8, 0.2, 1.0))
    );
    let Some(Ease::Stops(stops)) = easing("linear(0, 0.5, 1)") else {
        panic!()
    };
    assert_eq!(stops, vec![[0.0, 0.0], [0.5, 0.5], [1.0, 1.0]]);
    let Some(Ease::Stops(stops)) = easing("linear(0, 0.8 20%, 1)") else {
        panic!()
    };
    assert_eq!(stops, vec![[0.0, 0.0], [0.2, 0.8], [1.0, 1.0]]);
}

#[test]
fn shadows_and_transitions() {
    let s = shadows(
        "inset 0 1px 0 rgb(255 255 255 / 0.035), 0 8px 24px rgb(0 0 0 / 0.45)",
        Rgba::TRANSPARENT,
    )
    .unwrap();
    assert_eq!(s.len(), 2);
    assert!(s[0].inset && s[0].y == 1.0 && (s[0].color.a - 0.035).abs() < 1e-6);
    assert_eq!((s[1].y, s[1].blur), (8.0, 24.0));
    let t = transitions("color 140ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 240ms ease", None);
    assert_eq!(t[0].property, "color");
    assert!((t[1].duration - 0.24).abs() < 1e-6);
    let t = transitions("color 240ms ease, background-color 240ms ease", Some("140ms"));
    assert!(t.iter().all(|t| (t.duration - 0.14).abs() < 1e-6));
}

#[test]
fn animations_read_past_fill_and_take_a_delay_and_repeat() {
    let a = animations("iro-fade-in 200ms ease both, iro-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) 300ms infinite");
    assert_eq!(a.len(), 2);
    assert_eq!(a[0].name, "iro-fade-in");
    assert!((a[0].duration - 0.2).abs() < 1e-6 && !a[0].infinite);
    assert_eq!(a[1].name, "iro-pulse");
    assert!((a[1].delay - 0.3).abs() < 1e-6 && a[1].infinite);
    assert_eq!(a[1].ease, Ease::Cubic(0.4, 0.0, 0.6, 1.0));
    assert!(animations("none").is_empty());
}

#[test]
fn transition_longhands_repeat_their_lists() {
    let t = transition_longhands(
        "grid-template-rows, height, opacity",
        Some("150ms, 90ms"),
        Some("cubic-bezier(0.2, 0.8, 0.2, 1)"),
        None,
    );
    assert_eq!(t.len(), 3);
    assert_eq!(t[1].property, "height");
    assert!((t[1].duration - 0.09).abs() < 1e-6);
    // The third takes the first duration again, and every one the one easing.
    assert!((t[2].duration - 0.15).abs() < 1e-6);
    assert_eq!(t[2].ease, Ease::Cubic(0.2, 0.8, 0.2, 1.0));
}
