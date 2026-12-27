//! iro-ui's components for Rune, in the clean and cobalt styles (ADR-0024).
//!
//! Each component builds the element tree its web markup has, with the same classes and attributes, and paints
//! each part from what the web CSS computes for it (`iro-style`). Rune's headless parts give the behavior, as
//! Base UI does on the web.
//!
//! ```ignore
//! let look = Look::new(Style::Cobalt, Settings::default());
//! let save = Button::new("Save").variant(Variant::Primary).on_press(|s: &mut App| s.save()).build(&look);
//! iro_ui::root(&look, col().child(save), layer)
//! ```

pub mod animate;
pub mod backdrop;
pub mod components;
pub mod feedback;
pub mod fonts;
#[rustfmt::skip]
pub mod icons;
pub mod paint;
mod shaders;
pub mod window_effect;

use std::rc::Rc;

pub use animate::{Animate, shine};
pub use backdrop::{Backdrop, Layer};
pub use components::*;
pub use feedback::Feedback;
pub use iro_style::value::{set_viewport, sized_by_viewport};
pub use iro_style::{self as style, Computed, Look, Node, Ps, Settings, Style};
pub use rune;
pub use rune_headless as headless;
pub use shaders::{FlutedGlass, Frost, ScreenColors, Screentone};
pub use window_effect::WindowEffect;

use rune::El;

/// Every shader iro-ui draws with: the backdrops, window effects, feedback and picture effects. Pass them to
/// `App::prewarm_shaders` so each compiles in the background after the first frame, instead of stalling the window
/// the first time it plays.
pub fn shader_specs() -> Vec<rune::ShaderSpec> {
    backdrop::specs()
        .chain(window_effect::specs())
        .chain(feedback::specs())
        .chain(shaders::specs())
        .collect()
}

/// Where a component's values descend from: a look's root, or a part of another component.
pub trait Within {
    fn computed(&self) -> &Rc<Computed>;
}

impl Within for Look {
    fn computed(&self) -> &Rc<Computed> {
        self.root()
    }
}

impl Within for Rc<Computed> {
    fn computed(&self) -> &Rc<Computed> {
        self
    }
}

/// A look, built once per style and settings and kept: its values are kept with it, so a view that runs every
/// change pays for each element's cascade only the first time.
pub fn look(style: Style, settings: &Settings) -> Rc<Look> {
    thread_local! {
        static LOOKS: std::cell::RefCell<std::collections::HashMap<(Style, Settings), Rc<Look>>> = Default::default();
    }
    LOOKS.with(|m| {
        m.borrow_mut()
            .entry((style, settings.clone()))
            .or_insert_with(|| Rc::new(Look::new(style, settings.clone())))
            .clone()
    })
}

/// The look's root around a view (`IroRoot`): its background, text color and font, with the layer its popups
/// open in above the body.
pub fn root(look: &Look, body: El, layer: Vec<El>) -> El {
    let c = look.root();
    let body = body
        .w_full()
        .h_full()
        .fill(paint::ink(c, "background-color"))
        .color(paint::ink(c, "color"))
        .font(paint::font(c));
    headless::root(body, layer)
}
