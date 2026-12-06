//! The exported design (`design/tokens.json`, ADR-0025), read once: the styles with their themes and accents, and
//! the tokens of any look.

// ── Dependencies ──────────────────────────
use std::collections::HashMap;
use std::sync::LazyLock;

use serde_json::Value;

use super::generated::Tokens;

// ── Constants ─────────────────────────────
static DESIGN: LazyLock<Value> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../../design/tokens.json"))
        .expect("design/tokens.json is valid JSON")
});
static STYLES: LazyLock<Vec<Style>> = LazyLock::new(|| {
    let names = |value: &'static Value| {
        value
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(Value::as_str)
            .collect()
    };
    DESIGN["styles"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|style| Style {
            name: style["name"].as_str().unwrap_or_default(),
            themes: names(&style["themes"]),
            accents: names(&style["accents"]),
        })
        .collect()
});

// ── Types ─────────────────────────────────
/// A style in the design, with its themes and accents; the first of each is the style's default.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Style {
    /// Its name: `kami`, `sumi`, `kon`…
    pub name: &'static str,
    /// Its themes, the default first (`light` in kami, `dark` in sumi and kon).
    pub themes: Vec<&'static str>,
    /// Its accents, the default first.
    pub accents: Vec<&'static str>,
}

// ── Public API ────────────────────────────
/// Every style the design has.
pub fn styles() -> &'static [Style] {
    &STYLES
}

/// The tokens of one look: the style's base, then the look's changes (`theme/accent/contrast`), then the motion
/// mode's (`smooth`, `reduced`; `None` for the style's own). The names must be the style's; `root/` checks them.
pub(crate) fn resolve(style: &str, look: &str, motion: Option<&str>) -> Tokens {
    let style = DESIGN["styles"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|each| each["name"] == style)
        .unwrap_or_else(|| panic!("the design has no style `{style}`"));
    let layers = [
        Some(&style["base"]),
        style["looks"].get(look),
        motion.and_then(|m| style["motions"].get(m)),
    ];
    let values: HashMap<&str, &'static Value> = layers
        .into_iter()
        .flatten()
        .filter_map(Value::as_object)
        .flat_map(|layer| layer.iter().map(|(name, value)| (name.as_str(), value)))
        .collect();
    // build.rs checked that every base has every token.
    Tokens::read(&|name| values[name])
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// Every token reads in every look and motion mode: a value of the wrong shape would panic.
    #[test]
    fn every_look_resolves() {
        let mut count = 0;
        for style in styles() {
            for theme in &style.themes {
                for accent in &style.accents {
                    for contrast in ["normal", "more"] {
                        for motion in [None, Some("smooth"), Some("reduced")] {
                            resolve(style.name, &format!("{theme}/{accent}/{contrast}"), motion);
                            count += 1;
                        }
                    }
                }
            }
        }
        assert!(!styles().is_empty());
        assert!(count >= styles().len() * 6, "only {count} looks");
    }

    /// A look's changes and the motion mode's land on top of the base.
    #[test]
    fn layers_override_the_base() {
        let kami = &styles()[0];
        let base = format!("{}/{}/normal", kami.themes[0], kami.accents[0]);
        let dark = format!("{}/{}/normal", kami.themes[1], kami.accents[0]);
        assert_ne!(
            resolve(kami.name, &base, None).bg,
            resolve(kami.name, &dark, None).bg
        );
        assert_eq!(resolve(kami.name, &base, Some("reduced")).r#move, 0.);
    }
}
