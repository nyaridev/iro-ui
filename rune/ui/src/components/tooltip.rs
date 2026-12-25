//! Tooltip: a small popup with one line of text, shown while the pointer rests on its control. Rune draws it
//! (`El::help`, with its delay and placement); this gives it the style's look, from `web/src/components/tooltip/`
//! and the shared popup surface.
//!
//! ```ignore
//! fn view(s: &App, cx: &mut Cx<App>) -> El {
//!     cx.help_look(iro_ui::help_look(&look));
//!     iro_ui::tooltip(Button::new("Save").build(&look), "Save the file")
//! }
//! ```
//! shortcut: Rune keeps one tooltip look per window, so a window that shows two styles shows the tooltips of the one
//! it set; per-element looks wait for Rune.

use iro_style::Node;
use rune::{El, HelpLook, Shadow};

use crate::Within;
use crate::paint::{color, font, ink};

/// The tooltip's distance from its control (`Tooltip.tsx`'s `OFFSET`).
const OFFSET: f32 = 6.0;

/// How the style draws tooltips, for `Cx::help_look`.
pub fn help_look(within: &impl Within) -> HelpLook {
    let root = within.computed();
    let positioner = root.child(Node::new(&["div", "iro-positioner", "iro-positioner-gap"]));
    let c = positioner.child(Node::new(&["div", "iro-popup", "iro-tooltip"]));
    let dark = c.get("color-scheme").is_some_and(|s| s.contains("dark"));
    let px = |p: &str| c.length(p, 0.0).unwrap_or(0.0);
    let mut look = HelpLook::system(dark)
        .fill(ink(&c, "background-color"))
        .ink(ink(&c, "color"))
        .radius(px("border-top-left-radius"))
        .padding(px("padding-left"), px("padding-top"))
        .font(font(&c))
        .max_width(c.length("max-width", 0.0))
        .gap(OFFSET);
    let border = px("border-top-width");
    if border > 0.0 {
        look = look.ring(border, ink(&c, "border-top-color"));
    }
    let shadows = c
        .get("box-shadow")
        .and_then(|v| iro_style::value::shadows(&v, c.current()))
        .unwrap_or_default();
    look.shadows(shadows.into_iter().map(|s| Shadow {
        x: s.x,
        y: s.y,
        blur: s.blur,
        spread: s.spread,
        color: color(s.color),
        inset: s.inset,
    }))
}

/// `el` with a tooltip of `text`.
pub fn tooltip(el: El, text: impl Into<String>) -> El {
    el.help(text)
}
