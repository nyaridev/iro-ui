//! A look: a style with its theme, accent, contrast and motion, as `IroRoot` sets them on the web
//! (`data-iro-style`, `data-iro-theme`…), and the root element every component's values descend from.

use std::rc::Rc;
use std::sync::{Mutex, OnceLock};

use crate::cascade::{Computed, Env, Index, Node};
use crate::sheet::{K, Layer, Ps, Rule, Sheet};

/// A style this build has (each one is a feature).
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
pub enum Style {
    #[cfg(feature = "clean")]
    Clean,
    #[cfg(feature = "cobalt")]
    Cobalt,
}

impl Style {
    /// Every style this build has, the default first.
    pub const ALL: &'static [Style] = &[
        #[cfg(feature = "clean")]
        Style::Clean,
        #[cfg(feature = "cobalt")]
        Style::Cobalt,
    ];

    /// Its name, as `data-iro-style` takes it.
    pub fn name(self) -> &'static str {
        match self {
            #[cfg(feature = "clean")]
            Style::Clean => "clean",
            #[cfg(feature = "cobalt")]
            Style::Cobalt => "cobalt",
        }
    }

    pub(crate) fn files(self) -> &'static [(Layer, &'static [Rule])] {
        match self {
            #[cfg(feature = "clean")]
            Style::Clean => crate::generated::clean::FILES,
            #[cfg(feature = "cobalt")]
            Style::Cobalt => crate::generated::cobalt::FILES,
        }
    }

    fn index(self) -> &'static Index {
        static INDEX: [OnceLock<Index>; 2] = [OnceLock::new(), OnceLock::new()];
        let slot = Style::ALL.iter().position(|s| *s == self).unwrap_or(0);
        INDEX[slot].get_or_init(|| Index::new(self.files(), &[]))
    }

    /// The style's rules with an app's own over them. Each pair is indexed once and kept: an app has a sheet or two.
    fn index_with(self, sheet: Sheet) -> &'static Index {
        if sheet.0.is_empty() {
            return self.index();
        }
        static MORE: Mutex<Vec<(Style, Sheet, &'static Index)>> = Mutex::new(Vec::new());
        let mut more = MORE.lock().unwrap_or_else(|e| e.into_inner());
        if let Some((.., index)) = more.iter().find(|(s, sh, _)| *s == self && *sh == sheet) {
            return index;
        }
        let index: &'static Index = Box::leak(Box::new(Index::new(self.files(), sheet.0)));
        more.push((self, sheet, index));
        index
    }

    /// The values a root attribute takes in this style's own files, in the order they're written: its themes
    /// (`data-iro-theme`) or accents (`data-iro-accent`). The default theme comes first, named by its color-scheme.
    pub fn names(self, attr: &str) -> Vec<&'static str> {
        let mut out: Vec<&'static str> = Vec::new();
        if attr == "data-iro-theme" {
            let root = Look::new(self, Settings::default());
            if let Some(scheme) = root.root().get("color-scheme") {
                out.push(if scheme.contains("dark") { "dark" } else { "light" });
            }
        }
        // `[data-iro-theme="dark"]`, also inside `:is()` (clean groups its dark themes).
        fn collect(conds: &'static [K], attr: &str, out: &mut Vec<&'static str>) {
            for k in conds {
                match k {
                    K::Attr(name, Some(v)) if *name == attr && !out.contains(v) => out.push(v),
                    K::Is(list) => list.iter().for_each(|c| collect(c.conds, attr, out)),
                    _ => {}
                }
            }
        }
        let own = self.files().iter().filter(|(layer, _)| *layer == Layer::Tokens);
        for (_, rules) in own {
            for sel in rules.iter().flat_map(|r| r.sels) {
                if let Some(step) = sel.steps.first() {
                    collect(step.c.conds, attr, &mut out);
                }
            }
        }
        out
    }
}

/// What `IroRoot` takes besides the style: none set means the style's defaults.
#[derive(Clone, Debug, Default, PartialEq, Eq, Hash)]
pub struct Settings {
    pub theme: Option<String>,
    pub accent: Option<String>,
    /// High contrast (`data-iro-contrast="more"`, ADR-0018).
    pub more_contrast: bool,
    /// `smooth`, `reduced` or `off` (ADR-0006); none follows the system.
    pub motion: Option<String>,
    /// The UI text's font, as a CSS font-family list; none keeps the style's (`IroRoot`'s `font`).
    pub font: Option<String>,
    /// The app's own rules over the style's, as the app's CSS is on the web; empty by default.
    pub sheet: Sheet,
    pub env: Env,
}

/// A style with its settings: the root every component's values descend from.
pub struct Look {
    style: Style,
    settings: Settings,
    root: Rc<Computed>,
}

impl Look {
    pub fn new(style: Style, settings: Settings) -> Look {
        let mut node = Node::new(&["iro-root"])
            .attr("data-iro-style", Some(style.name()))
            .attr("data-iro-theme", settings.theme.clone())
            .attr("data-iro-accent", settings.accent.clone())
            .attr("data-iro-contrast", settings.more_contrast.then_some("more"))
            .attr("data-iro-motion", settings.motion.clone())
            .state(Ps::Root, true);
        if let Some(font) = &settings.font {
            node = node.style("--iro-font-ui", font.clone());
        }
        let root = Computed::root(style.index_with(settings.sheet), settings.env, node);
        Look { style, settings, root }
    }

    pub fn style(&self) -> Style {
        self.style
    }

    pub fn settings(&self) -> &Settings {
        &self.settings
    }

    /// The root element (`.iro-root`): its tokens, background and text.
    pub fn root(&self) -> &Rc<Computed> {
        &self.root
    }
}
