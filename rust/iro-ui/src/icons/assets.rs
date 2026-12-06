//! `Assets`: the asset source an app hands to GPUI, so `svg()` finds iro-ui's icons; it passes every other path to
//! the app's own source.

// ── Dependencies ──────────────────────────
use std::borrow::Cow;
use std::io;

use gpui_kit::{AssetSource, Result, SharedString};

use super::generated::IconName;

// ── Constants ─────────────────────────────
/// Where the icons live among the assets: `iro-ui/icons/<name>/<line|solid>/<stroke>.svg`.
const PREFIX: &str = "iro-ui/icons/";
/// What wraps the line drawing (`web/scripts/export-icons.ts`); its stroke width becomes the one asked for.
/// The spinner's arc (the web `Spinner`): a faint ring with a quarter drawn over it.
pub(crate) const SPINNER_PATH: &str = "iro-ui/spinner.svg";
const SPINNER: &str = r#"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.25" stroke-width="2.5"/><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>"#;
const LINE_OPEN: &str = r#"<g class="iro-line" stroke-width="1.75">"#;

// ── Types ─────────────────────────────────
/// iro-ui's assets, in front of the app's own: `application().with_assets(iro_ui::Assets::with(MyAssets))`, or
/// `Assets::default()` when the app has none.
#[derive(Default)]
pub struct Assets {
    app: Option<Box<dyn AssetSource>>,
}

// ── Private helpers ───────────────────────
/// A path under the icons that names no drawing.
fn not_found(message: String) -> io::Error {
    io::Error::new(io::ErrorKind::NotFound, message)
}

/// The svg for `<name>/<drawing>/<stroke>.svg`.
fn icon_svg(path: &str) -> Result<String> {
    let parts: Vec<&str> = path.trim_end_matches(".svg").split('/').collect();
    let [name, drawing, stroke] = parts[..] else {
        return Err(not_found(format!("not an iro-ui icon path: {path}")).into());
    };
    let icon = IconName::ALL
        .iter()
        .find(|icon| icon.name() == name)
        .ok_or_else(|| not_found(format!("no iro-ui icon `{name}`")))?;
    let (line, solid) = icon.drawings();
    match drawing {
        "solid" => Ok(solid.to_owned()),
        "line" => {
            let stroke: f32 = stroke.parse()?;
            Ok(line.replacen(
                LINE_OPEN,
                &format!(r#"<g class="iro-line" stroke-width="{stroke}">"#),
                1,
            ))
        }
        _ => Err(not_found(format!(
            "an iro-ui icon is `line` or `solid`, not `{drawing}`"
        ))
        .into()),
    }
}

// ── Public API ────────────────────────────
impl Assets {
    /// iro-ui's assets in front of `app`'s.
    pub fn with(app: impl AssetSource) -> Self {
        Self {
            app: Some(Box::new(app)),
        }
    }
}

/// The asset path of an icon's drawing at a stroke width.
pub(crate) fn icon_path(icon: IconName, solid: bool, stroke: f32) -> SharedString {
    let drawing = if solid { "solid" } else { "line" };
    format!("{PREFIX}{}/{drawing}/{stroke}.svg", icon.name()).into()
}

impl AssetSource for Assets {
    fn load(&self, path: &str) -> Result<Option<Cow<'static, [u8]>>> {
        if path == SPINNER_PATH {
            return Ok(Some(Cow::Borrowed(SPINNER.as_bytes())));
        }
        match (path.strip_prefix(PREFIX), &self.app) {
            (Some(icon), _) => Ok(Some(Cow::Owned(icon_svg(icon)?.into_bytes()))),
            (None, Some(app)) => app.load(path),
            (None, None) => Ok(None),
        }
    }

    fn list(&self, path: &str) -> Result<Vec<SharedString>> {
        match (path.starts_with(PREFIX), &self.app) {
            (false, Some(app)) => app.list(path),
            _ => Ok(Vec::new()),
        }
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;

    /// Every icon loads in both drawings, and the line drawing takes the stroke asked for.
    #[test]
    fn every_icon_loads() {
        let assets = Assets::default();
        for icon in IconName::ALL {
            let (line, _) = icon.drawings();
            assert!(
                line.contains(LINE_OPEN),
                "{} lost its line wrapper",
                icon.name()
            );
            for solid in [false, true] {
                let svg = assets.load(&icon_path(*icon, solid, 2.)).unwrap().unwrap();
                let svg = std::str::from_utf8(&svg).unwrap();
                assert!(
                    svg.starts_with("<svg") && !svg.contains(LINE_OPEN),
                    "{}",
                    icon.name()
                );
            }
        }
        assert!(assets.load("iro-ui/icons/nope/line/2.svg").is_err());
        assert!(assets.load(SPINNER_PATH).unwrap().is_some());
        assert!(assets.load("app/logo.svg").unwrap().is_none());
    }
}
