//! Icon: one icon in the style's drawing (line in kami and kon, solid in sumi), as the web `Icon` draws it (ADR-0009).

// ── Dependencies ──────────────────────────
use gpui_kit::prelude::*;
use gpui_kit::{App, ElementId, Hsla, IntoElement, Pixels, Role, SharedString, Window, px, svg};

use crate::icons::{IconName, icon_path};
use crate::root::IroExt;
use crate::tokens::Tokens;

// ── Constants ─────────────────────────────
/// The web `Icon`'s default size.
const SIZE: f32 = 16.;

// ── Types ─────────────────────────────────
/// An icon in the style's look: `Icon::new(IconName::Search)`. Needs `iro_ui::Assets` as the app's asset source.
#[derive(IntoElement)]
pub struct Icon {
    name: IconName,
    size: Pixels,
    color: Option<Hsla>,
    stroke: Option<f32>,
    label: Option<SharedString>,
    group_hover: Option<(SharedString, Hsla)>,
}

// ── Public API ────────────────────────────
impl Icon {
    /// The icon, 16 px, in the text color.
    pub fn new(name: IconName) -> Self {
        Self {
            name,
            size: px(SIZE),
            color: None,
            stroke: None,
            label: None,
            group_hover: None,
        }
    }

    /// Width and height.
    pub fn size(mut self, size: Pixels) -> Self {
        self.size = size;
        self
    }

    /// Its color; `fg` when left out (an svg in GPUI doesn't take its parent's text color).
    pub fn color(mut self, color: Hsla) -> Self {
        self.color = Some(color);
        self
    }

    /// The line drawing's stroke on the 24 px grid; the style's `icon-stroke` when left out.
    pub fn stroke(mut self, stroke: f32) -> Self {
        self.stroke = Some(stroke);
        self
    }

    /// Names the icon for screen readers; left out, it's decoration.
    pub fn label(mut self, label: impl Into<SharedString>) -> Self {
        self.label = Some(label.into());
        self
    }
}

impl Icon {
    /// Its color while the pointer is over the element named `group`: a control's hover color reaches its icon.
    pub(crate) fn group_hover_color(mut self, group: &'static str, color: Hsla) -> Self {
        self.group_hover = Some((group.into(), color));
        self
    }

    /// The asset path of the drawing the style shows (`icon-line` is `none` in a solid style), at its stroke.
    fn path(&self, tokens: &Tokens) -> SharedString {
        let solid = tokens.icon_line.as_ref() == "none";
        icon_path(self.name, solid, self.stroke.unwrap_or(tokens.icon_stroke))
    }
}

impl RenderOnce for Icon {
    fn render(self, _: &mut Window, cx: &mut App) -> impl IntoElement {
        let tokens = cx.tokens();
        let drawing = svg()
            .path(self.path(tokens))
            .size(self.size)
            .flex_none()
            .text_color(self.color.unwrap_or(tokens.fg))
            .when_some(self.group_hover, |drawing, (group, color)| {
                drawing.group_hover(group, move |style| style.text_color(color))
            });
        match self.label {
            Some(label) => drawing
                .id(ElementId::Name(
                    format!("iro-icon-{}", self.name.name()).into(),
                ))
                .role(Role::Image)
                .aria_label(label)
                .into_any_element(),
            None => drawing.into_any_element(),
        }
    }
}

// ── Tests ─────────────────────────────────
#[cfg(test)]
mod tests {
    use super::*;
    use crate::tokens::{resolve, styles};

    fn tokens_of(style: &str) -> Tokens {
        let style = styles().iter().find(|each| each.name == style).unwrap();
        resolve(
            style.name,
            &format!("{}/{}/normal", style.themes[0], style.accents[0]),
            None,
        )
    }

    /// kami and kon draw lines at their own stroke, sumi solid shapes; a stroke asked for wins.
    #[test]
    fn each_style_picks_its_drawing() {
        let search = Icon::new(IconName::Search);
        assert_eq!(
            search.path(&tokens_of("kami")),
            "iro-ui/icons/search/line/2.svg"
        );
        assert_eq!(
            search.path(&tokens_of("kon")),
            "iro-ui/icons/search/line/1.75.svg"
        );
        assert!(search.path(&tokens_of("sumi")).contains("/solid/"));
        let thick = Icon::new(IconName::Search).stroke(2.5);
        assert_eq!(
            thick.path(&tokens_of("kon")),
            "iro-ui/icons/search/line/2.5.svg"
        );
    }
}
