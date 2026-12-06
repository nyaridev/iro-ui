//! The styles' fonts, built into the library and registered by `init`, and how a CSS font list becomes the gpui
//! family to draw with. Each is the upright variable TTF under the OFL beside it (`Geist-OFL.txt` covers Geist Mono).

// ── Dependencies ──────────────────────────
use std::borrow::Cow;

use gpui_kit::{App, SharedString};

// ── Constants ─────────────────────────────
/// From github.com/google/fonts (Cinzel, JetBrains Mono, Nunito Sans) and github.com/vercel/geist-font (Geist,
/// Geist Mono).
const FONTS: &[&[u8]] = &[
    include_bytes!("Cinzel.ttf"),
    include_bytes!("Geist.ttf"),
    include_bytes!("GeistMono.ttf"),
    include_bytes!("JetBrainsMono.ttf"),
    include_bytes!("NunitoSans.ttf"),
];
/// gpui's name for the platform's UI font.
const SYSTEM_UI: &str = ".SystemUIFont";
/// CSS names for the platform's UI font.
const SYSTEM_NAMES: &[&str] = &["system-ui", "-apple-system", "ui-sans-serif", "sans-serif"];

// ── Types ─────────────────────────────────
/// The look's font families, as gpui names them: its `font-ui`, `font-mono` and `font-display` tokens, each the first
/// family in the list that's available.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Fonts {
    /// Body and control text.
    pub ui: SharedString,
    /// Code, keys and numbers in columns.
    pub mono: SharedString,
    /// Titles.
    pub display: SharedString,
}

// ── Public API ────────────────────────────
/// Adds the styles' fonts to gpui's text system.
pub(crate) fn register(cx: &mut App) {
    let fonts = FONTS.iter().map(|font| Cow::Borrowed(*font)).collect();
    cx.text_system()
        .add_fonts(fonts)
        .expect("iro-ui's fonts load");
}

/// The first family in a CSS font list (`"Nunito Sans Variable", "Segoe UI", system-ui`) that `installed` has, as
/// gpui names it; the platform's UI font when none is.
pub(crate) fn pick_family(list: &str, installed: &[String]) -> SharedString {
    for name in list
        .split(',')
        .map(|name| name.trim().trim_matches(['"', '\'']))
    {
        if SYSTEM_NAMES.contains(&name) {
            return SYSTEM_UI.into();
        }
        // fontsource names its variable fonts "<family> Variable"; the TTF's family is the plain name.
        let family = name.strip_suffix(" Variable").unwrap_or(name);
        // DirectWrite names a font with a width axis by its width too: Nunito Sans is "Nunito Sans Normal".
        for candidate in [family.to_owned(), format!("{family} Normal")] {
            if installed.contains(&candidate) {
                return candidate.into();
            }
        }
    }
    SYSTEM_UI.into()
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn picks_the_first_installed_family() {
        let installed = ["Segoe UI".to_owned(), "Nunito Sans".to_owned()];
        assert_eq!(
            pick_family(r#""Nunito Sans Variable", "Segoe UI""#, &installed),
            "Nunito Sans"
        );
        assert_eq!(
            pick_family(r#""Missing", 'Segoe UI', system-ui"#, &installed),
            "Segoe UI"
        );
        assert_eq!(
            pick_family("system-ui, \"Segoe UI\"", &installed),
            SYSTEM_UI
        );
        assert_eq!(pick_family("\"Missing\", serif", &installed), SYSTEM_UI);
        let widths = ["Nunito Sans Normal".to_owned()];
        assert_eq!(
            pick_family("\"Nunito Sans Variable\"", &widths),
            "Nunito Sans Normal"
        );
    }
}
