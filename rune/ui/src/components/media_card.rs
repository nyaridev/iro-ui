//! MediaCard: a picture card with its title and type over the picture, as a grid of models or files shows them.
//! Without a picture it shows the empty face in its color. A mark pins a status pill to the corner and outlines the
//! card in its tone; NSFW pictures stay blurred until clicked while the blur is on. The info and favorite buttons show
//! while the card is pointed at or holds focus, and a favorite's heart stays. Mirrors
//! `web/src/components/media-card/MediaCard.tsx`.

use std::rc::Rc;

use iro_style::value::{call, number, split};
use iro_style::{Computed, Node};
use rune::{Color, El, Icon, IntoPressHandler, LoopSpec, Pixels, SurfaceFit, el, row};

use super::image_compare::{blur, scale};
use super::section_title::words;
use super::{AvatarColor, FallbackFace, IconButton, IconSize, IconVariant, Part, glyph};
use crate::paint::{Looks, anim, decorate, font, inset_shadows, transition};
use crate::{Within, headless, icons};

/// What a mark says: done, needs a look, or under way (pulsing).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum MediaCardTone {
    Success,
    Warning,
    Accent,
}

impl MediaCardTone {
    fn name(self) -> &'static str {
        match self {
            MediaCardTone::Success => "success",
            MediaCardTone::Warning => "warning",
            MediaCardTone::Accent => "accent",
        }
    }
}

/// A status pill in the top-right corner, with the card outlined in its tone.
#[derive(Clone, Debug)]
pub struct MediaCardMark {
    pub label: String,
    pub icon: &'static Icon,
    pub tone: MediaCardTone,
}

type Hook<'a> = Box<dyn FnOnce(El) -> El + 'a>;
type ButtonHook = Box<dyn FnOnce(IconButton) -> IconButton>;

/// A picture card for a grid: `MediaCard::new("wai", "WAI Illustrious v14", "Checkpoint", &icons::CUBE)
/// .picture(|c| PlaceholderArt::new("wai14").build(c)).tag("IL").selected(true).on_press(|s: &mut App| …)
/// .build(look)`.
pub struct MediaCard<'a> {
    key: String,
    title: String,
    type_label: String,
    icon: &'static Icon,
    color: AvatarColor,
    src: Option<Pixels>,
    picture: Option<Part<'a>>,
    tag: Option<String>,
    meta: Option<String>,
    mark: Option<MediaCardMark>,
    selected: bool,
    nsfw: bool,
    blur_nsfw: bool,
    revealed: bool,
    ratio: f32,
    footer: Option<Part<'a>>,
    favorite: bool,
    info_label: String,
    main: Option<Box<dyn FnOnce(headless::Button) -> headless::Button + 'a>>,
    hooks: Vec<Hook<'a>>,
    reveal: Option<Box<dyn FnOnce(headless::Button) -> headless::Button + 'a>>,
    on_favorite: Option<ButtonHook>,
    on_info: Option<ButtonHook>,
}

impl<'a> MediaCard<'a> {
    pub fn new(
        key: impl Into<String>,
        title: impl Into<String>,
        type_label: impl Into<String>,
        icon: &'static Icon,
    ) -> MediaCard<'a> {
        MediaCard {
            key: key.into(),
            title: title.into(),
            type_label: type_label.into(),
            icon,
            color: AvatarColor::Blue,
            src: None,
            picture: None,
            tag: None,
            meta: None,
            mark: None,
            selected: false,
            nsfw: false,
            blur_nsfw: false,
            revealed: false,
            ratio: 3.0 / 4.0,
            footer: None,
            favorite: false,
            info_label: "Info".into(),
            main: None,
            hooks: Vec::new(),
            reveal: None,
            on_favorite: None,
            on_info: None,
        }
    }

    /// The empty face's palette color (default blue).
    pub fn color(mut self, c: AvatarColor) -> MediaCard<'a> {
        self.color = c;
        self
    }

    /// The picture, covering the card's; without it (or [`Self::picture`]) the card shows its empty face.
    pub fn src(mut self, p: &Pixels) -> MediaCard<'a> {
        self.src = Some(p.clone());
        self
    }

    /// Drawn in place of a picture: a PlaceholderArt, a video's poster.
    pub fn picture(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> MediaCard<'a> {
        self.picture = Some(Box::new(f));
        self
    }

    /// A short tag in the picture's top-left corner (a base model).
    pub fn tag(mut self, t: impl Into<String>) -> MediaCard<'a> {
        self.tag = Some(t.into());
        self
    }

    /// Small text at the end of the type line (a file size).
    pub fn meta(mut self, m: impl Into<String>) -> MediaCard<'a> {
        self.meta = Some(m.into());
        self
    }

    pub fn mark(mut self, m: MediaCardMark) -> MediaCard<'a> {
        self.mark = Some(m);
        self
    }

    pub fn selected(mut self, on: bool) -> MediaCard<'a> {
        self.selected = on;
        self
    }

    /// The picture is NSFW: veiled while `blur` is on and it hasn't been revealed. The app holds what was revealed
    /// and forgets it when the blur switches, so switching it back blurs everything, as on the web.
    pub fn nsfw(mut self, blur: bool, revealed: bool) -> MediaCard<'a> {
        self.nsfw = true;
        self.blur_nsfw = blur;
        self.revealed = revealed;
        self
    }

    /// A click on the veil.
    pub fn on_reveal<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> MediaCard<'a> {
        self.reveal = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    /// The picture's width over its height (default 3 / 4).
    pub fn ratio(mut self, r: f32) -> MediaCard<'a> {
        self.ratio = r;
        self
    }

    /// Under the picture, past a line (a source's stats).
    pub fn footer(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> MediaCard<'a> {
        self.footer = Some(Box::new(f));
        self
    }

    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> MediaCard<'a> {
        self.main = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn on_double_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> MediaCard<'a> {
        self.hooks.push(Box::new(move |e| e.on_double_press(f)));
        self
    }

    /// A middle click (open in the background, as a browser does), anywhere on the card.
    pub fn on_middle_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> MediaCard<'a> {
        self.hooks.push(Box::new(move |e| e.on_middle_press(f)));
        self
    }

    /// Shows the heart button; `favorite` keeps it on.
    pub fn on_favorite<M: 'static>(mut self, favorite: bool, f: impl IntoPressHandler<M> + 'static) -> MediaCard<'a> {
        self.favorite = favorite;
        self.on_favorite = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    /// Shows the info button beside the heart.
    pub fn on_info<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> MediaCard<'a> {
        self.on_info = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    /// What the info button opens (default "Info").
    pub fn info_label(mut self, l: impl Into<String>) -> MediaCard<'a> {
        self.info_label = l.into();
        self
    }

    pub fn build(mut self, within: &impl Within) -> El {
        let has_picture = self.src.is_some() || self.picture.is_some();
        let veiled = has_picture && self.nsfw && self.blur_nsfw && !self.revealed;
        let node = Node::new(&["div", "iro-media-card"])
            .flag("data-selected", self.selected)
            .attr("data-mark", self.mark.as_ref().map(|m| m.tone.name()))
            .style("--card-ratio", self.ratio.to_string());
        let card = Looks::of(within.computed(), node.clone());
        let corner = card.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0);
        let mut e = decorate(rune::col(), &card)
            .key(self.key.clone())
            .clip_rounded(corner)
            .child(self.main(&card));
        // clean's hairline (`::after`) lies over the picture.
        let after = Looks::of(&card.rest, node.pseudo("after"));
        if after.rest.get("content").is_some() {
            // shortcut: the hairline's darker edge while the card is pointed at isn't drawn (a box-shadow on hover);
            // add it with hover shadows.
            e = e.child(cover(decorate(el(), &after)));
        }
        if self.selected || self.mark.is_some() {
            let node = Node::new(&["span", "iro-media-card-ring"]);
            let ring = card.part(node.clone());
            if !ring.rest.is("display", "none") {
                // Rune draws an outer shadow under the whole ring, where it would tint the picture (cobalt's glow):
                // the ring keeps its inset shadows, and the card's own copy of the glow draws the part outside.
                let bare = card.part(node.style("box-shadow", "none"));
                let mut r = cover(inset_shadows(decorate(el(), &bare), &ring.rest));
                if ring.rest.get("animation").is_some_and(|a| a.contains("iro-pulse")) {
                    r = r.looping(LoopSpec::opacity(2.0, 0.0, 1.0, 0.5));
                }
                e = e.child(r);
            }
        }
        if veiled {
            e = e.child(self.veil(&card));
        }
        if self.on_favorite.is_some() || self.on_info.is_some() {
            e = e.child(self.corner(&card));
        }
        if let Some(f) = self.footer {
            let footer = card.part(Node::new(&["div", "iro-media-card-footer"]));
            e = e.child(decorate(el(), &footer).child(f(&footer.rest)));
        }
        for hook in self.hooks {
            e = hook(e);
        }
        e
    }

    /// The card's button: the picture at its ratio, the shade and the words over it.
    fn main(&mut self, card: &Looks) -> El {
        let veiled = (self.src.is_some() || self.picture.is_some()) && self.nsfw && self.blur_nsfw && !self.revealed;
        let mut node = Node::new(&["button", "iro-media-card-main"]);
        let empty = self.src.is_none() && self.picture.is_none();
        if empty {
            node = node.has(Node::new(&["div", "iro-fallback-face"]));
        }
        let m = card.part(node);
        let p = m.part(Node::new(&["span", "iro-media-card-picture"]).flag("data-veiled", veiled));
        let child = p.part(if empty {
            Node::new(&["div", "iro-fallback-face"])
        } else {
            Node::new(&["img"])
        });
        let fill = || el().pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0));
        let mut art = match (self.picture.take(), &self.src) {
            (Some(f), _) => fill().child(f(&p.rest).w_full().h_full()),
            (None, Some(src)) => fill().pixels_fit(src, SurfaceFit::Fill),
            (None, None) => fill().child(
                FallbackFace::new(self.icon)
                    .color(self.color)
                    .build(&p.rest)
                    .w_full()
                    .h_full(),
            ),
        };
        // The picture leans in a little, slowly, while the card is pointed at (clean).
        if let Some(s) = scale(&child.hover).filter(|s| (*s - 1.0).abs() > 1e-3) {
            art = art
                .group_scale(s)
                .scale_motion(anim(transition(&child.rest, "transform")));
        }
        let tx = m.part(Node::new(&["span", "iro-media-card-text"]));
        let title = tx.part(Node::new(&["span", "iro-media-card-title"]));
        let mut text = vec![words(&title.rest, &self.title).max_lines(2).w_full()];
        let ty = tx.part(Node::new(&["span", "iro-media-card-type"]));
        let mut type_row = decorate(row(), &ty)
            .child(glyph(&ty, &["svg", "iro-icon"], self.icon, 11.0))
            .child(words(&ty.rest, &self.type_label));
        if let Some(meta) = &self.meta {
            let mt = ty.part(Node::new(&["span", "iro-media-card-meta"]));
            type_row = type_row
                .child(el().grow(1.0))
                .child(words(&mt.rest, meta).font(font(&mt.rest)).max_lines(1));
        }
        text.push(type_row.w_full());
        let mut face = decorate(el(), &m)
            .w_full()
            .aspect_ratio(self.ratio)
            .clip_rounded(0.0)
            .child(veil_filter(art, &p.rest));
        let shade = m.part(Node::new(&["span", "iro-media-card-shade"]));
        if !shade.rest.is("display", "none") {
            let mut s = el().pin(Some(0.0), None, Some(0.0), Some(0.0)).h_frac(0.667).inert();
            if let Some(stops) = gradient(&shade.rest) {
                s = s.linear_gradient(0.0, stops);
            }
            face = face.child(s);
        }
        face = face.child(
            decorate(rune::col(), &tx)
                .pin(Some(0.0), None, Some(0.0), Some(0.0))
                .items_stretch()
                .inert()
                .children(text),
        );
        if let Some(t) = &self.tag {
            face = face.child(pill(&m, "iro-media-card-tag", None, t));
        }
        if let Some(mark) = &self.mark {
            face = face.child(pill(&m, "iro-media-card-mark", Some(mark.icon), &mark.label));
        }
        // Named as the web's button is, by its text: the title first.
        let mut name = vec![self.title.clone(), self.type_label.clone()];
        name.extend(self.meta.clone());
        name.extend(self.tag.clone());
        name.extend(self.mark.as_ref().map(|m| m.label.clone()));
        let mut b = headless::Button::new(face.label(name.join(" "))).pressed(self.selected);
        if let Some(f) = self.main.take() {
            b = f(b);
        }
        crate::paint::own_focus_ring(b.build(), &card.rest, Node::new(&["button", "iro-media-card-main"]))
    }

    /// The cover over a veiled picture: a click reveals it.
    fn veil(&mut self, card: &Looks) -> El {
        let v = card.part(Node::new(&["button", "iro-media-card-reveal"]));
        let tag = v.part(Node::new(&["span", "iro-media-card-reveal-tag"]));
        let hint = v.part(Node::new(&["span", "iro-media-card-reveal-hint"]));
        let mut t = decorate(row(), &tag);
        let svg = tag.rest.child(Node::new(&["svg", "iro-glyph"]));
        if !svg.is("display", "none") {
            t = t.child(glyph(&tag, &["svg", "iro-glyph"], &icons::EYE_OFF, 12.0));
        }
        t = t.child(words(&tag.rest, "NSFW"));
        let content = decorate(rune::col(), &v)
            .pin(Some(0.0), Some(0.0), Some(0.0), None)
            .aspect_ratio(self.ratio)
            .items_center()
            .justify_center()
            .child(t)
            .child(words(&hint.rest, "Click to reveal"))
            .label("NSFW Click to reveal");
        let mut b = headless::Button::new(content);
        if let Some(f) = self.reveal.take() {
            b = f(b);
        }
        b.build().key(format!("{}-reveal", self.key))
    }

    /// Info and the heart, in the top-right corner (under the mark's pill), shown while the card is pointed at.
    fn corner(&mut self, card: &Looks) -> El {
        let c = card.part(Node::new(&["div", "iro-media-card-corner"]));
        let side = |s: &str| c.rest.length(s, 0.0);
        let mut e = decorate(row(), &c).pin(None, side("top"), side("right"), None);
        let button = |icon: &'static Icon, label: String, class: &'static str, pressed: Option<bool>, f: ButtonHook| {
            let mut names = vec!["button", "iro-icon-button"];
            if !class.is_empty() {
                names.push(class);
            }
            let node = Node::new(&names)
                .attr("data-variant", Some("overlay"))
                .attr("data-size", Some("sm"))
                .attr("aria-pressed", pressed.map(|p| p.to_string()));
            let rest = Looks::of(&c.rest, node).rest.number("opacity").unwrap_or(1.0);
            let mut b = IconButton::new(icon, label)
                .variant(IconVariant::Overlay)
                .size(IconSize::Sm);
            if !class.is_empty() {
                b = b.class(class);
            }
            if let Some(p) = pressed {
                b = b.active(p);
            }
            // shortcut: clean also blurs (4 pt) and shrinks (88 %) the hidden buttons; add them with the other
            // hover-group motion that isn't opacity.
            let b = f(b).build(&c.rest);
            if rest < 1.0 {
                b.opacity(1.0).group_opacity(rest, 1.0)
            } else {
                b
            }
        };
        if let Some(f) = self.on_info.take() {
            e = e.child(button(
                &icons::INFO,
                format!("{}: {}", self.info_label, self.title),
                "",
                None,
                f,
            ));
        }
        if let Some(f) = self.on_favorite.take() {
            // shortcut: the web fills the heart's line drawing; the solid heart stands in, without the reward bounce.
            let heart = if self.favorite {
                icons::solid::of("heart").unwrap_or(&icons::HEART)
            } else {
                &icons::HEART
            };
            e = e.child(button(
                heart,
                format!("Favorite: {}", self.title),
                "iro-media-card-heart",
                Some(self.favorite),
                f,
            ));
        }
        e
    }
}

/// An element over the whole card that takes no pointer.
fn cover(e: El) -> El {
    e.pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0)).inert()
}

/// A tag or the mark, on a dark backing in a top corner.
fn pill(m: &Looks, class: &'static str, icon: Option<&'static Icon>, label: &str) -> El {
    let p = m.part(Node::new(&["span", class]));
    let side = |s: &str| p.rest.length(s, 0.0);
    let mut e = decorate(row(), &p)
        .items_center()
        .pin(side("left"), side("top"), side("right"), None)
        .inert();
    if let Some(i) = icon {
        e = e.child(glyph(&p, &["svg", "iro-icon"], i, 11.0));
    }
    e = e.child(words(&p.rest, label).font(font(&p.rest)));
    if let Some(b) = p.rest.get("backdrop-filter").and_then(|f| blur(&f)) {
        e = e.backdrop_blur(b);
    }
    e
}

/// A veiled picture is blurred, dimmed and larger (`filter: blur() saturate() brightness(); scale`), easing there.
fn veil_filter(art: El, c: &Computed) -> El {
    let filter = c.get("filter").unwrap_or_default();
    let ease = anim(transition(c, "filter"));
    let mut art = art.blur(0.0).brightness(1.0).blur_motion(ease).brightness_motion(ease);
    for f in split(&filter, None) {
        art = match call(f) {
            Some(("blur", a)) => art.blur(iro_style::value::length(a, 0.0, 0.0).unwrap_or(0.0)),
            Some(("saturate", a)) => art.saturate(number(a).unwrap_or(1.0)),
            Some(("brightness", a)) => art.brightness(number(a).unwrap_or(1.0)),
            _ => art,
        };
    }
    art.scale(c.number("scale").unwrap_or(1.0))
        .scale_motion(anim(transition(c, "scale")))
}

/// The shade's `linear-gradient(to top, …)` stops, bottom first; a stop without a place spreads evenly, as CSS does.
// shortcut: reads only `to top` gradients of colors with optional percentages, all this card's styles write.
fn gradient(c: &Computed) -> Option<Vec<(f32, Color)>> {
    let bg = c.get("background-image").or_else(|| c.get("background"))?;
    let (_, args) = call(bg.trim()).filter(|(f, _)| *f == "linear-gradient")?;
    let mut parts = split(args, Some(','));
    if parts.first().is_some_and(|p| p.trim().starts_with("to ")) {
        parts.remove(0);
    }
    let n = parts.len();
    let stops: Vec<(Option<f32>, Color)> = parts
        .iter()
        .filter_map(|s| {
            let words = split(s, None);
            let (place, ink) = match words.last().and_then(|w| w.strip_suffix('%')) {
                Some(pct) if words.len() > 1 => (pct.parse::<f32>().ok().map(|p| p / 100.0), &words[..words.len() - 1]),
                _ => (None, &words[..]),
            };
            let rgba = iro_style::color::color(&ink.join(" "), c.current())?;
            Some((place, crate::paint::color(rgba)))
        })
        .collect();
    if stops.len() < 2 {
        return None;
    }
    Some(
        stops
            .iter()
            .enumerate()
            .map(|(i, (place, ink))| (place.unwrap_or(i as f32 / (n - 1) as f32), *ink))
            .collect(),
    )
}

#[cfg(test)]
mod tests {
    use iro_style::{Look, Settings, Style};

    use super::*;

    #[test]
    fn reads_the_shade() {
        let look = Look::new(Style::Clean, Settings::default());
        let shade = look
            .root()
            .child(Node::new(&["div", "iro-media-card"]))
            .child(Node::new(&["button", "iro-media-card-main"]))
            .child(Node::new(&["span", "iro-media-card-shade"]));
        let stops = gradient(&shade).expect("a gradient");
        let places: Vec<f32> = stops.iter().map(|s| s.0).collect();
        assert_eq!(places, [0.0, 0.38, 0.72, 1.0]);
        assert!(stops[0].1.a > stops[2].1.a && stops[3].1.a == 0.0);
    }
}
