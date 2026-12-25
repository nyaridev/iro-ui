//! Image: a picture that holds its shape while it loads (a pulsing placeholder), fades in when it arrives and shows its
//! alt text when it can't load. With a preview, the small picture shows at once and the large one covers it, in the
//! same box, once it's there. Mirrors `web/src/components/image/Image.tsx`; the app loads the pictures (Rune's
//! `ImageCache`) and says when one failed.

use std::rc::Rc;

use iro_style::value::transitions;
use iro_style::{Computed, Node};
use rune::{El, LoopSpec, Pixels, Shape, SurfaceFit, Transition, col, el};

use super::section_title::words;
use super::{Part, Skeleton, glyph};
use crate::paint::{Looks, anim, decorate, ink, transition};
use crate::{Within, icons};

/// How a picture fills a box of another shape.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum ImageFit {
    /// Covers the box, cut around its middle.
    #[default]
    Cover,
    /// The whole picture, with room around it.
    Contain,
}

/// A picture with its loading and failed states: `Image::new("Green hills").src(&hills).ratio(16.0 / 9.0)
/// .build(look).w(240.0)`. Loading until the picture (or its preview) has pixels.
pub struct Image<'a> {
    alt: String,
    src: Option<Pixels>,
    preview: Option<Pixels>,
    failed: bool,
    ratio: Option<f32>,
    fit: ImageFit,
    caption: Option<String>,
    fallback: Option<Part<'a>>,
}

impl<'a> Image<'a> {
    /// `alt` is read out, and shown if the picture fails.
    pub fn new(alt: impl Into<String>) -> Image<'a> {
        Image {
            alt: alt.into(),
            src: None,
            preview: None,
            failed: false,
            ratio: None,
            fit: ImageFit::default(),
            caption: None,
            fallback: None,
        }
    }

    /// The picture; without it, it's loading.
    pub fn src(mut self, p: &Pixels) -> Image<'a> {
        self.src = Some(p.clone());
        self
    }

    /// A small picture shown at once; the large one swaps in over it, without a jump, once it has pixels.
    pub fn preview(mut self, p: &Pixels) -> Image<'a> {
        self.preview = Some(p.clone());
        self
    }

    /// It couldn't load: the icon and the alt text show in its place.
    pub fn failed(mut self, on: bool) -> Image<'a> {
        self.failed = on;
        self
    }

    /// Width over height; keeps the space while it loads.
    pub fn ratio(mut self, r: f32) -> Image<'a> {
        self.ratio = Some(r);
        self
    }

    /// How it fills a `ratio` box (default cover).
    pub fn fit(mut self, f: ImageFit) -> Image<'a> {
        self.fit = f;
        self
    }

    pub fn caption(mut self, c: impl Into<String>) -> Image<'a> {
        self.caption = Some(c.into());
        self
    }

    /// In place of the icon and alt text when it fails.
    pub fn fallback(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Image<'a> {
        self.fallback = Some(Box::new(f));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let ready = |p: &Option<Pixels>| p.as_ref().filter(|p| p.size() != (0, 0)).cloned();
        let first = ready(if self.preview.is_some() {
            &self.preview
        } else {
            &self.src
        });
        let state = match (self.failed, &first) {
            (true, _) => "failed",
            (false, Some(_)) => "loaded",
            (false, None) => "loading",
        };
        let fit = match self.fit {
            ImageFit::Cover => "cover",
            ImageFit::Contain => "contain",
        };
        let figure = |state: &'static str| {
            let mut n = Node::new(&["figure", "iro-image"])
                .attr("data-state", Some(state))
                .attr("data-fit", Some(fit))
                .flag("data-ratio", self.ratio.is_some())
                .flag("data-preview", self.preview.is_some());
            if let Some(r) = self.ratio {
                n = n.style("--image-ratio", r.to_string());
            }
            n
        };
        let l = Looks::of(within.computed(), figure(state));
        let frame = l.part(Node::new(&["div", "iro-image-frame"]));
        let corner = frame.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let mut box_ = decorate(col(), &frame).clip_rounded(corner);
        if let Some(r) = self.ratio {
            box_ = box_.aspect_ratio(r);
        }
        let surface = match (self.ratio, self.fit) {
            (Some(_), ImageFit::Contain) => SurfaceFit::Fit,
            _ => SurfaceFit::Fill,
        };
        let fill = || el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));

        if state == "loading" && self.preview.is_none() {
            box_ = box_.child(placeholder(&frame.rest));
        }
        if state == "failed" {
            let failed = frame.part(Node::new(&["div", "iro-image-failed"]));
            let mut face = decorate(col(), &failed).items_center().justify_center().grow(1.0);
            face = match self.fallback {
                Some(f) => face.child(f(&failed.rest)),
                None => face
                    .child(glyph(&failed, &["svg", "iro-glyph"], &icons::IMAGE, 24.0).a11y_hidden())
                    .child(words(&failed.rest, &self.alt).wrap().align(rune::Align::Center)),
            };
            box_ = box_.child(face.role("img").label(self.alt.clone()));
        }
        if let Some(p) = &first
            && state == "loaded"
        {
            let img = frame.part(Node::new(&["img", "iro-image-img"]));
            let mut pic = match self.ratio {
                Some(_) => fill().pixels_fit(p, surface),
                None => el().w_full().pixels(p),
            };
            pic = pic.role("img").label(self.alt.clone());
            // It arrives as the waiting picture turns into the shown one: from clean's blur and scale, or the fade.
            pic = if self.preview.is_some() {
                pic.transition(Transition::none())
            } else {
                let waiting = Looks::of(within.computed(), figure("loading"));
                let waiting = waiting.part(Node::new(&["div", "iro-image-frame"]));
                let waiting = waiting.part(Node::new(&["img", "iro-image-img"]));
                arrival(pic, &waiting.rest, &img.rest)
            };
            box_ = box_.child(pic);
            if let Some(large) = ready(&self.src).filter(|_| self.preview.is_some()) {
                let sharp = frame.part(Node::new(&["img", "iro-image-sharp"]));
                let fade = sharp
                    .rest
                    .get("animation")
                    .and_then(|a| transitions(&a, None).first().map(|t| (t.duration, t.ease.clone())));
                let mut cover = fill().pixels_fit(&large, surface).a11y_hidden();
                cover = match fade {
                    Some(f) => cover.transition_opacity_motion(anim(Some(f)), anim(None)),
                    None => cover.transition(Transition::none()),
                };
                box_ = box_.child(cover);
            }
        }

        let mut e = decorate(col(), &l).items_stretch().child(box_);
        if let Some(c) = &self.caption {
            let cap = l.part(Node::new(&["figcaption", "iro-image-caption"]));
            e = e.child(words(&cap.rest, c).wrap());
        }
        e
    }
}

/// How the picture comes in: from what it is while waiting (`waiting`: clean's blur and scale, else hidden) on the
/// shown picture's transitions.
fn arrival(pic: El, waiting: &Computed, shown: &Computed) -> El {
    let mut t = Transition::opacity();
    if let Some(b) = waiting.get("filter").as_deref().and_then(blur_of).filter(|b| *b > 0.0) {
        t = t.combined(Transition::blur(b));
    }
    if let Some(s) = waiting
        .get("transform")
        .as_deref()
        .and_then(|t| {
            t.trim()
                .strip_prefix("scale(")?
                .strip_suffix(')')
                .and_then(iro_style::value::number)
        })
        .filter(|s| (*s - 1.0).abs() > 1e-3)
    {
        t = t.combined(Transition::scale(s));
    }
    let motion = transition(shown, "filter").or_else(|| transition(shown, "opacity"));
    pic.transition(t)
        .transition_motion(anim(motion), anim(None))
        .transition_opacity_motion(anim(transition(shown, "opacity")), anim(None))
}

/// `blur(14px)`'s length.
fn blur_of(filter: &str) -> Option<f32> {
    let inner = filter.trim().strip_prefix("blur(")?;
    iro_style::value::length(inner.split(')').next()?, 0.0, 0.0)
}

/// What fills the frame while the picture loads: the skeleton, or clean's breathing dots.
fn placeholder(frame: &Rc<Computed>) -> El {
    let ph = frame.child(
        Node::new(&["span", "iro-skeleton", "iro-image-placeholder"])
            .attr("data-iro-animate", Some("pulse"))
            .attr("data-shape", Some("block")),
    );
    let pinned = |e: El| e.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));
    if ph.get("mask-image").is_none() {
        return pinned(Skeleton::new().build(frame).h_full().radius(0.0));
    }
    // `radial-gradient(closest-side, scrim, transparent)`: full in the middle, gone at the nearest edges.
    let mut e = pinned(dots(&ph, |d| 1.0 - d));
    if ph.get("animation").is_some_and(|a| a.contains("iro-pulse")) {
        // The shared pulse, as Skeleton's: from full to half and back, after its wait.
        e = e.looping(LoopSpec::opacity(2.0, 0.3, 1.0, 0.5));
    }
    e.a11y_hidden()
}

/// Clean's field of dots (`--clean-dots`: 1 pt dots of 11 % ink every `--clean-dots-step`, a tile on the middle),
/// masked by `mask` of the distance from the middle, as a share of the way to the nearest side (`closest-side`).
// shortcut: drawn from clean's recipe, as the cascade doesn't read gradients (EmptyState draws it the same way); read
// the dots and their mask once it does.
pub(crate) fn dots(c: &Computed, mask: impl Fn(f32) -> f32 + 'static) -> El {
    dots_at(c, 0.5, mask)
}

/// [`dots`] with the mask's middle `middle` of the way down (FallbackFace's `--face-middle`).
pub(crate) fn dots_at(c: &Computed, middle: f32, mask: impl Fn(f32) -> f32 + 'static) -> El {
    let step = c.length("--clean-dots-step", 0.0).unwrap_or(12.0);
    let mut dot = ink(c, "--iro-fg");
    dot.a *= 0.11;
    el().inert().shape_with(move |[w, h], _| {
        let mut s = Shape::new();
        let (cx, cy) = (w / 2.0, h * middle);
        // `closest-side` of an ellipse: to the nearer side across, and the nearer one down.
        let (rx, ry) = (w / 2.0, cy.min(h - cy).max(1.0));
        let first = |mid: f32| mid - (mid / step).floor() * step;
        let mut y = first(h / 2.0);
        while y < h {
            let mut x = first(w / 2.0);
            while x < w {
                let d = ((x - cx) / rx).hypot((y - cy) / ry);
                let a = mask(d).clamp(0.0, 1.0);
                if a > 0.0 {
                    let mut ink = dot;
                    ink.a *= a;
                    s = s.rounded_rect([x - 1.15, y - 1.15, 2.3, 2.3], 1.15, ink);
                }
                x += step;
            }
            y += step;
        }
        s
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_the_blur_a_filter_names() {
        assert_eq!(blur_of("blur(14px)"), Some(14.0));
        assert_eq!(blur_of("none"), None);
    }
}
