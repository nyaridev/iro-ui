//! PickerField: a field that shows what's picked (its picture, name and a second line such as a path) and opens a
//! picker when pressed: a dialog of cards, a file browser. Empty, it shows the placeholder and an icon in place of the
//! picture. Mirrors `web/src/components/picker-field/PickerField.tsx`.

use iro_style::{Node, Ps};
use rune::{El, Icon, IntoPressHandler, col, row, text};

use super::glyph;
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// A button that shows the picked item: `PickerField::new(Some("brand-kit"), "Pick a file").detail("…").build(look)`.
pub struct PickerField {
    title: Option<String>,
    placeholder: String,
    detail: Option<String>,
    picture: Option<El>,
    icon: &'static Icon,
    disabled: bool,
    key: Option<String>,
    press: Option<Box<dyn FnOnce(headless::Button) -> headless::Button>>,
}

impl PickerField {
    /// `title` is the picked item's name; `None` shows `placeholder`.
    pub fn new(title: Option<&str>, placeholder: impl Into<String>) -> PickerField {
        PickerField {
            title: title.map(str::to_string),
            placeholder: placeholder.into(),
            detail: None,
            picture: None,
            icon: &icons::STACK,
            disabled: false,
            key: None,
            press: None,
        }
    }

    /// A second line under the name, in monospace: a path, an id.
    pub fn detail(mut self, d: impl Into<String>) -> PickerField {
        self.detail = Some(d.into());
        self
    }

    /// The picked item's picture, filling the well; without one, the icon shows.
    pub fn picture(mut self, p: El) -> PickerField {
        self.picture = Some(p);
        self
    }

    /// Shown in place of a picture; a stack by default.
    pub fn icon(mut self, i: &'static Icon) -> PickerField {
        self.icon = i;
        self
    }

    pub fn disabled(mut self, on: bool) -> PickerField {
        self.disabled = on;
        self
    }

    pub fn key(mut self, key: impl Into<String>) -> PickerField {
        self.key = Some(key.into());
        self
    }

    /// Opens the picker.
    pub fn on_press<M: 'static>(mut self, f: impl IntoPressHandler<M> + 'static) -> PickerField {
        self.press = Some(Box::new(move |b| b.on_press(f)));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["button", "iro-picker-field"])
            .flag("data-empty", self.title.is_none())
            .state(Ps::Disabled, self.disabled);
        let l = Looks::of(within.computed(), node);
        let well = l.part(Node::new(&["span", "iro-picker-field-thumb"]));
        let mut thumb = decorate(row(), &well)
            .justify_center()
            .clip_rounded(well.rest.length("border-top-left-radius", 0.0).unwrap_or(0.0));
        thumb = match self.picture {
            Some(p) => thumb.child(p.w_full().h_full()),
            None => thumb.child(glyph(&well, &["svg", "iro-icon", "iro-glyph"], self.icon, 16.0)),
        };
        let words = l.part(Node::new(&["span", "iro-picker-field-text"]));
        let title = words.part(Node::new(&["span", "iro-picker-field-title"]));
        let name = self.title.clone().unwrap_or_else(|| self.placeholder.clone());
        // Rune's `grow` (the text's `flex: 1`) leaves a field that isn't stretched no room for its text, so the text
        // keeps its own width, beside the picture, and the chevron is pushed to the end; the text draws nothing of
        // its own.
        let mut lines = col().min_w(0.0).child(line(&title, &name));
        if let Some(d) = self.detail.as_deref().filter(|d| !d.is_empty()) {
            lines = lines.child(line(&words.part(Node::new(&["span", "iro-picker-field-detail"])), d));
        }
        let chevron_l = l.part(Node::new(&["span", "iro-picker-field-chevron"]));
        // shortcut: clean's chevron doesn't drop 1.5 points under the pointer; nudge it once Rune moves a part on its
        // group's hover.
        let chevron = decorate(row(), &chevron_l).child(glyph(
            &chevron_l,
            &["svg", "iro-icon", "iro-glyph"],
            &icons::CHEVRON_DOWN,
            16.0,
        ));
        let gap = l.rest.length("column-gap", 0.0).unwrap_or(0.0);
        let start = row()
            .gap(gap)
            .items_center()
            .min_w(0.0)
            .child(thumb.a11y_hidden())
            .child(lines);
        let mut content = decorate(row(), &l)
            .justify_between()
            .child(start)
            .child(chevron.a11y_hidden())
            .label(match &self.detail {
                Some(d) if self.title.is_some() => format!("{name}, {d}"),
                _ => name,
            });
        if let Some(k) = self.key {
            content = content.key(k);
        }
        let mut b = headless::Button::new(content).disabled(self.disabled);
        if let Some(press) = self.press {
            b = press(b);
        }
        b.build()
    }
}

/// One line, cut off with an ellipsis, in its part's look and following the field's hover.
fn line(l: &Looks, s: &str) -> El {
    let rest = ink(&l.rest, "color");
    let mut t = text(s.to_string()).font(font(&l.rest)).color(rest).truncate();
    let hover = ink(&l.hover, "color");
    if hover != rest {
        t = t.group_color(hover);
    }
    t
}
