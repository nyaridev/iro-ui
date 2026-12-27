//! The cascade on the real styles: the values a browser computes for the same markup.

use crate::{Look, Node, Ps, Settings, Style};

fn look(style: Style, theme: Option<&str>, accent: Option<&str>) -> Look {
    Look::new(
        style,
        Settings {
            theme: theme.map(Into::into),
            accent: accent.map(Into::into),
            ..Settings::default()
        },
    )
}

fn hex(c: Option<crate::Rgba>) -> String {
    c.map(|c| c.hex()).unwrap_or_default()
}

#[cfg(feature = "cobalt")]
#[test]
fn cobalt_tokens_themes_and_accents() {
    let dark = look(Style::Cobalt, None, None);
    assert_eq!(hex(dark.root().color("--iro-bg")), "#080a0d");
    assert_eq!(hex(dark.root().color("--iro-accent")), "#2050e0");
    let slate = look(Style::Cobalt, Some("slate"), Some("green"));
    assert_eq!(hex(slate.root().color("--iro-bg")), "#11151a");
    assert_eq!(hex(slate.root().color("--iro-accent")), "#00a050");
    // Derived colors follow the accent they're mixed from.
    assert_eq!(hex(slate.root().color("--iro-accent-soft")), "#00a05026");
}

#[cfg(feature = "cobalt")]
#[test]
fn cobalt_button_states() {
    let l = look(Style::Cobalt, None, None);
    let node = |variant: &str| {
        Node::new(&["button", "iro-button"])
            .attr("data-variant", Some(variant))
            .attr("data-size", Some("md"))
    };
    let primary = l.root().child(node("primary"));
    assert_eq!(hex(primary.color("background-color")), "#2050e0");
    assert_eq!(primary.length("height", 0.0), Some(32.0));
    assert_eq!(primary.length("padding-left", 0.0), Some(12.0));
    let secondary = l.root().child(node("secondary"));
    assert_eq!(hex(secondary.color("background-color")), "#1a2029");
    let hover = l.root().child(node("secondary").state(Ps::Hover, true));
    assert_eq!(hex(hover.color("background-color")), "#212834");
    // `:hover:not(:disabled)` doesn't reach a disabled one.
    let off = l
        .root()
        .child(node("secondary").state(Ps::Hover, true).state(Ps::Disabled, true));
    assert_ne!(hex(off.color("background-color")), "#212834");
}

#[cfg(feature = "clean")]
#[test]
fn clean_shapes_its_button_in_its_own_layer() {
    let l = look(Style::Clean, None, None);
    let button = l.root().child(
        Node::new(&["button", "iro-button"])
            .attr("data-variant", Some("primary"))
            .attr("data-size", Some("md")),
    );
    let pill = button.length("border-top-left-radius", 0.0).unwrap();
    assert!(pill >= 16.0, "clean's buttons are pills, got {pill}");
    let names = Style::Clean.names("data-iro-theme");
    assert_eq!(names.first(), Some(&"light"));
    assert!(names.contains(&"dark"));
}

#[cfg(feature = "clean")]
#[test]
fn a_node_after_a_sibling_takes_its_plus_rule() {
    let l = look(Style::Clean, None, None);
    let sheet = l.root().child(Node::new(&["div", "iro-sheet"]));
    let body = || Node::new(&["div", "iro-sheet-body"]);
    let alone = sheet.child(body().nth(0, 1));
    let under = sheet.child(Node {
        prev: Some(Box::new(Node::new(&["header", "iro-sheet-header"]))),
        ..body().nth(1, 2)
    });
    // `.iro-sheet-header + .iro-sheet-body`: 4px under a header, the usual 16px without one.
    assert_eq!(alone.length("padding-top", 0.0), Some(16.0));
    assert_eq!(under.length("padding-top", 0.0), Some(4.0));
}

#[cfg(feature = "clean")]
#[test]
fn a_slot_places_its_child_among_siblings() {
    let l = look(Style::Clean, None, None);
    let group = l
        .root()
        .child(Node::new(&["div", "iro-button-group"]).attr("data-orientation", Some("horizontal")));
    let primary = || {
        Node::new(&["button", "iro-button"])
            .attr("data-variant", Some("primary"))
            .attr("data-size", Some("md"))
    };
    let first = group.slot(0, 2, None).child(primary());
    assert_eq!(first.length("margin-left", 0.0), None);
    assert_eq!(first.length("border-top-right-radius", 0.0), Some(0.0));
    let slot = group.slot(1, 2, Some(primary().nth(0, 2)));
    let second = slot.child(primary().state(Ps::Hover, true));
    // `[primary] + [primary]`: held apart by a sliver of the page, not overlapped.
    assert_eq!(second.length("margin-left", 0.0), Some(2.0));
    assert_eq!(slot.built(), vec![primary().nth(1, 2)]);
    // `:not(a + a)` and `:not(:has(+ a))` can't be read: they don't round every box of a code.
    let otp = l.root().child(Node::new(&["div", "iro-otp-field"]));
    let middle = otp.slot(1, 3, Some(Node::new(&["input", "iro-otp-field-box"])));
    let middle = middle.child(Node::new(&["input", "iro-otp-field-box"]));
    assert_eq!(middle.length("border-top-left-radius", 0.0), Some(0.0));
    assert_eq!(middle.length("margin-left", 0.0), Some(-1.0));
}

#[cfg(feature = "clean")]
#[test]
fn any_sibling_before_is_a_place_after_the_first() {
    let l = look(Style::Clean, None, None);
    let group = l
        .root()
        .child(Node::new(&["div", "iro-avatar-group"]).style("--avatar-size", "28px"));
    let at = |i| group.child(Node::new(&["span", "iro-avatar"]).nth(i, 3));
    // `.iro-avatar-group > * + *`: every avatar but the first tucks under the one before.
    assert_eq!(at(0).length("margin-left", 0.0).unwrap_or(0.0), 0.0);
    let tuck = at(1).length("margin-left", 0.0).unwrap();
    assert!((tuck + 28.0 * 0.12).abs() < 0.01, "got {tuck}");
}

/// An app's own rule, outside every layer: `.iro-button { padding-left: 99px }`.
static OWN: &[crate::sheet::Rule] = &[crate::sheet::Rule {
    sels: &[crate::sheet::S {
        spec: 100,
        steps: &[crate::sheet::St {
            comb: crate::sheet::C::None,
            c: crate::sheet::Co {
                names: &["iro-button"],
                conds: &[],
                pseudo: None,
            },
        }],
    }],
    decls: &[crate::sheet::D("padding-left", "99px", false)],
    at: &[],
}];
static OWN_FILES: &[(crate::sheet::Layer, &[crate::sheet::Rule])] = &[(crate::sheet::Layer::Unlayered, OWN)];

#[cfg(all(feature = "clean", feature = "cobalt"))]
#[test]
fn motion_modes_set_the_moves_as_the_browser_does() {
    // Measured on the web Lab's column: reduced and off stop the moves, and every mode keeps the durations.
    for style in [Style::Clean, Style::Cobalt] {
        for (motion, moves) in [
            (None, 1.0),
            (Some("full"), 1.0),
            (Some("smooth"), 1.0),
            (Some("reduced"), 0.0),
            (Some("off"), 0.0),
        ] {
            let look = Look::new(
                style,
                Settings {
                    motion: motion.map(Into::into),
                    ..Settings::default()
                },
            );
            assert_eq!(look.root().number("--iro-move"), Some(moves), "{style:?} {motion:?}");
            assert_eq!(
                look.root().get("--iro-dur").as_deref(),
                Some("240ms"),
                "{style:?} {motion:?}"
            );
        }
    }
}

#[cfg(feature = "clean")]
#[test]
fn an_apps_own_sheet_and_font_lay_over_the_style() {
    let plain = Look::new(Style::Clean, Settings::default());
    let own = Look::new(
        Style::Clean,
        Settings {
            sheet: crate::Sheet(OWN_FILES),
            font: Some("Inter, sans-serif".into()),
            ..Settings::default()
        },
    );
    let button = |l: &Look| l.root().child(Node::new(&["button", "iro-button"]));
    // Unlayered, it wins over the style's layered rule; the plain look keeps the style's.
    assert_eq!(button(&own).length("padding-left", 0.0), Some(99.0));
    assert_ne!(button(&plain).length("padding-left", 0.0), Some(99.0));
    assert_eq!(own.root().get("--iro-font-ui").as_deref(), Some("Inter, sans-serif"));
}

#[cfg(feature = "clean")]
#[test]
fn kept_values_follow_the_window_they_are_measured_by() {
    struct Width(f32);
    let l = look(Style::Clean, None, None);
    let half = l
        .root()
        .child(Node::new(&["div"]).style("width", "50vw").style("font-size", "10vh"));
    let inside = half.child(Node::new(&["span"]).style("width", "2em"));
    let fixed = l.root().child(Node::new(&["div"]).style("width", "40px"));
    let width = |c: &std::rc::Rc<crate::Computed>| c.kept(|c| Width(c.length("width", 0.0).unwrap_or(0.0))).0;
    crate::value::set_viewport(1000.0, 200.0);
    assert_eq!((width(&half), width(&inside), width(&fixed)), (500.0, 40.0, 40.0));
    crate::value::set_viewport(600.0, 100.0);
    assert_eq!((width(&half), width(&inside), width(&fixed)), (300.0, 20.0, 40.0));
    // What nothing in it is measured by the window for is read once.
    let again = || fixed.kept(|_| -> Width { panic!("read again") }).0;
    crate::value::set_viewport(1280.0, 800.0);
    assert_eq!(again(), 40.0);
}

#[cfg(feature = "clean")]
#[test]
fn a_slot_taken_again_holds_only_what_is_built_in_it_now() {
    let l = look(Style::Clean, None, None);
    let group = l.root().child(Node::new(&["div", "iro-button-group"]));
    let button = |variant: &str| Node::new(&["button", "iro-button"]).attr("data-variant", Some(variant));
    let first = group.slot(0, 2, None).child(button("primary"));
    let slot = group.slot(0, 2, None);
    slot.child(button("ghost"));
    assert_eq!(slot.built(), vec![button("ghost").nth(0, 2)]);
    // The same element as last time, so what was worked out for it is still there.
    assert!(std::rc::Rc::ptr_eq(
        &first,
        &group.slot(0, 2, None).child(button("primary"))
    ));
}
