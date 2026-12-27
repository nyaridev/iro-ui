//! DropZone: an area to drop files on or press to pick them; it lights up while files are dragged over it. Mirrors
//! `web/src/components/drop-zone/DropZone.tsx`. Drops aren't filtered by `accept` (only the picker is): check the
//! files you get.
//! shortcut: clean's dots don't drift while files wait over it and its icon doesn't lift; upgrade with a moving
//! texture offset in Rune.

use std::path::PathBuf;
use std::rc::Rc;

use iro_style::{Computed, Node, Ps, Rgba};
use rune::{El, ElementShader, FileDialogOptions, Tx, col, el, text};

use super::glyph;
use crate::icons;
use crate::paint::{Looks, color, decorate, font, ink};
use crate::shaders::dot_field;
use crate::{Within, headless};
use rune::Icon;

/// Whether files are over the zone.
#[derive(Clone, Debug, Default, PartialEq)]
pub struct DropState {
    pub over: bool,
}

type Lens<S> = Rc<dyn for<'b> Fn(&'b mut S) -> &'b mut DropState>;
type Take<S> = Rc<dyn Fn(&mut S, Vec<PathBuf>)>;

/// A drop target that's also a button opening the file picker.
pub struct DropZone<'a> {
    key: String,
    state: &'a DropState,
    title: String,
    hint: Option<String>,
    icon: &'static Icon,
    multiple: bool,
    accept: Option<(String, Vec<String>)>,
    disabled: bool,
    compact: bool,
    icon_only: bool,
    wire: Option<Wire<'a>>,
}

/// The app's handlers on the button (a press picks) and the zone (drops).
struct Wire<'a> {
    press: Box<dyn Fn(headless::Button) -> headless::Button + 'a>,
    drop: Box<dyn Fn(El) -> El + 'a>,
}

impl<'a> DropZone<'a> {
    /// What it asks for: "Drop an image".
    pub fn new(key: impl Into<String>, title: impl Into<String>, state: &'a DropState) -> DropZone<'a> {
        DropZone {
            key: key.into(),
            state,
            title: title.into(),
            hint: None,
            icon: &icons::UPLOAD,
            multiple: false,
            accept: None,
            disabled: false,
            compact: false,
            icon_only: false,
            wire: None,
        }
    }

    /// A muted line under the title: formats, sizes.
    pub fn hint(mut self, h: impl Into<String>) -> DropZone<'a> {
        self.hint = Some(h.into());
        self
    }

    pub fn icon(mut self, i: &'static Icon) -> DropZone<'a> {
        self.icon = i;
        self
    }

    /// Takes every file, not only the first.
    pub fn multiple(mut self, on: bool) -> DropZone<'a> {
        self.multiple = on;
        self
    }

    /// The picker's filter: `("Images", &["png", "jpg"])`.
    pub fn accept(mut self, name: impl Into<String>, extensions: &[&str]) -> DropZone<'a> {
        self.accept = Some((name.into(), extensions.iter().map(|e| e.to_string()).collect()));
        self
    }

    /// Working on the last files: no drops or presses until it's done.
    pub fn disabled(mut self, on: bool) -> DropZone<'a> {
        self.disabled = on;
        self
    }

    /// Less padding, for a side panel.
    pub fn compact(mut self, on: bool) -> DropZone<'a> {
        self.compact = on;
        self
    }

    /// Only the icon tile, for a small well; the title becomes its name and tooltip.
    pub fn icon_only(mut self, on: bool) -> DropZone<'a> {
        self.icon_only = on;
        self
    }

    /// Binds it to its state in the app's; `take` hears the dropped or picked files, one unless `multiple`.
    pub fn on_files<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut DropState + 'static,
        take: impl Fn(&mut S, Vec<PathBuf>) + 'static,
    ) -> DropZone<'a> {
        let lens: Lens<S> = Rc::new(state);
        let take: Take<S> = Rc::new(take);
        let (multiple, accept) = (self.multiple, self.accept.clone());
        let (l2, l3, t1) = (lens.clone(), lens, take.clone());
        self.wire = Some(Wire {
            press: Box::new(move |b| {
                let (take, accept) = (t1.clone(), accept.clone());
                b.on_press(move |_: &mut S, tx: &mut Tx| pick(tx, multiple, accept.as_ref(), take.clone()))
            }),
            drop: Box::new(move |zone| {
                let (l2, l3, take) = (l2.clone(), l3.clone(), take.clone());
                zone.on_drop_hover(move |s: &mut S, over, _: &mut Tx| l2(s).over = over)
                    .on_drop_files(move |s: &mut S, files: &[PathBuf], _: &mut Tx| {
                        l3(s).over = false;
                        let files: Vec<PathBuf> = files
                            .iter()
                            .take(if multiple { usize::MAX } else { 1 })
                            .cloned()
                            .collect();
                        if !files.is_empty() {
                            take(s, files);
                        }
                    })
            }),
        });
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let over = self.state.over && !self.disabled;
        let node = Node::new(&["button", "iro-drop-zone"])
            .flag("data-over", over)
            .flag("data-compact", self.compact)
            .flag("data-icon-only", self.icon_only)
            .state(Ps::Disabled, self.disabled);
        let l = Looks::of(within.computed(), node.clone());
        let tile = l.part(Node::new(&["span", "iro-drop-zone-icon"]));
        let corner = l.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let border = l.rest.length("border-top-width", 0.0).unwrap_or(0.0);
        let mut zone = decorate(col(), &l)
            .items_center()
            .justify_center()
            .clip_rounded(corner - border);
        // clean's dot texture is the zone's `::before`, under its words.
        let before = l.part(node.pseudo("before"));
        if before.rest.get("content").is_some_and(|c| &*c != "none") {
            zone = zone.child(
                decorate(el(), &before)
                    .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                    .shader(texture(&before.rest, over)),
            );
        }
        zone = zone.child(
            decorate(rune::row(), &tile)
                .justify_center()
                .items_center()
                .child(glyph(&tile, &["svg", "iro-glyph"], self.icon, 16.0)),
        );
        if !self.icon_only {
            let title = l.part(Node::new(&["span", "iro-drop-zone-title"]));
            zone = zone.child(words(&title.rest, &self.title));
            if let Some(h) = &self.hint {
                let hint = l.part(Node::new(&["span", "iro-drop-zone-hint"]));
                zone = zone.child(words(&hint.rest, h));
            }
        }
        let mut b = headless::Button::new(zone.key(self.key)).disabled(self.disabled);
        let wire = self.wire.filter(|_| !self.disabled);
        if let Some(w) = &wire {
            b = (w.press)(b);
        }
        let mut zone = b.build().label(&self.title);
        if self.icon_only {
            zone = zone.help(self.title.clone());
        }
        match &wire {
            Some(w) => (w.drop)(zone),
            None => zone,
        }
    }
}

fn words(c: &Computed, t: &str) -> El {
    text(t).font(font(c)).color(ink(c, "color")).align(rune::Align::Center)
}

/// Opens the file picker; `take` hears what's picked.
fn pick<S: 'static>(tx: &mut Tx, multiple: bool, accept: Option<&(String, Vec<String>)>, take: Take<S>) {
    let mut options = FileDialogOptions::new();
    if let Some((name, exts)) = accept {
        let exts: Vec<&str> = exts.iter().map(String::as_str).collect();
        options = options.filter(name.clone(), &exts);
    }
    if multiple {
        tx.open_files(options, move |s: &mut S, r, _: &mut Tx| {
            if let Ok(Some(files)) = r
                && !files.is_empty()
            {
                take(s, files);
            }
        });
    } else {
        tx.open_file(options, move |s: &mut S, r, _: &mut Tx| {
            if let Ok(Some(file)) = r {
                take(s, vec![file]);
            }
        });
    }
}

/// clean's dot texture, in the color it has now (blue with files over it), faded out toward the middle as its
/// `mask-image` fades it.
pub(crate) fn texture(c: &Computed, over: bool) -> ElementShader {
    let ink = if over {
        c.color("--clean-dot").map(|d| Rgba { a: d.a * 0.7, ..d })
    } else {
        c.color("--iro-fg").map(|f| Rgba { a: f.a * 0.11, ..f })
    }
    .unwrap_or(Rgba {
        r: 0.0,
        g: 0.0,
        b: 0.0,
        a: 0.1,
    });
    // `radial-gradient(ellipse, transparent 48%, black 100%)`: where the fade starts.
    let clear = c
        .get("mask-image")
        .and_then(|m| {
            m.split("transparent")
                .nth(1)?
                .trim()
                .split('%')
                .next()?
                .trim()
                .parse::<f32>()
                .ok()
        })
        .map_or(0.48, |p| p / 100.0);
    let step = c.length("--clean-dots-step", 0.0).unwrap_or(12.0);
    dot_field(color(ink), step, clear)
}
