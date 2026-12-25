//! The fonts the styles name, bundled so nothing loads from the network (ADR-0002): Geist and Geist Mono in Latin
//! and its extension. `node scripts/sync-rune.ts` copies them from the web package.

/// The font files, for `AppSpec::fonts`.
pub static FILES: &[&[u8]] = &[
    include_bytes!("../fonts/geist-latin-wght-normal.woff2"),
    include_bytes!("../fonts/geist-latin-ext-wght-normal.woff2"),
    include_bytes!("../fonts/geist-mono-latin-wght-normal.woff2"),
    include_bytes!("../fonts/geist-mono-latin-ext-wght-normal.woff2"),
];

/// The sans and mono families, for `AppSpec::families`.
pub const FAMILIES: (&str, &str) = ("Geist", "Geist Mono");

/// A family as Rune knows it: the web's `@font-face` names for the bundled fonts are their own names here, and the
/// generic families Rune doesn't take fall to its sans slot.
pub fn alias(name: &str) -> String {
    match name {
        "Geist Variable" => "Geist".into(),
        "Geist Mono Variable" => "Geist Mono".into(),
        "system-ui" | "-apple-system" | "sans-serif" => "Geist".into(),
        "ui-monospace" | "monospace" => "Geist Mono".into(),
        other => other.into(),
    }
}
