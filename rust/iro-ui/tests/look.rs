//! `set_look` picks the tokens: the default look after `init`, another style's values, reduced motion's, and an error
//! that changes nothing for a name the design doesn't have.

// ── Dependencies ──────────────────────────
use iro_ui::gpui::{self, TestAppContext};
use iro_ui::{IroExt, Look, Motion, set_look, styles};

// ── Tests ─────────────────────────────────
#[gpui::test]
fn init_sets_the_default_look(cx: &mut TestAppContext) {
    cx.update(|cx| {
        iro_ui::init(cx);
        let look = cx.iro().look();
        let kami = &styles()[0];
        assert_eq!(look.style, kami.name);
        assert_eq!(look.theme.as_deref(), Some(kami.themes[0]));
        assert_eq!(look.accent.as_deref(), Some(kami.accents[0]));
    });
}

#[gpui::test]
fn another_style_changes_the_tokens(cx: &mut TestAppContext) {
    cx.update(|cx| {
        iro_ui::init(cx);
        let kami = cx.tokens().clone();
        set_look(Look::new("sumi"), cx).unwrap();
        assert_ne!(cx.tokens().bg, kami.bg);
        assert_eq!(cx.iro().look().theme.as_deref(), Some("dark"));
    });
}

#[gpui::test]
fn reduced_motion_stops_movement(cx: &mut TestAppContext) {
    cx.update(|cx| {
        iro_ui::init(cx);
        set_look(Look::new("sumi").motion(Motion::Reduced), cx).unwrap();
        assert!(cx.reduce_motion());
        assert_eq!(cx.tokens().r#move, 0.);
        set_look(Look::new("sumi").motion(Motion::Full), cx).unwrap();
        assert!(!cx.reduce_motion());
        assert_ne!(cx.tokens().r#move, 0.);
    });
}

#[gpui::test]
fn an_unknown_name_changes_nothing(cx: &mut TestAppContext) {
    cx.update(|cx| {
        iro_ui::init(cx);
        let before = cx.iro().look().clone();
        assert!(set_look(Look::new("nope"), cx).is_err());
        let error = set_look(Look::new("kami").theme("sepia"), cx).unwrap_err();
        assert!(error.0.contains("light"), "{error}");
        assert_eq!(cx.iro().look(), &before);
    });
}
