//! NativeSelect: on the web, the browser's own select in the Select field look, for long forms and phones. Rune has
//! no system list, so it opens the list the web draws where the browser lets a page draw it (`::picker(select)`),
//! which is the shared popup rows again. Options under a group are an `<optgroup>`. Mirrors
//! `web/src/components/native-select/NativeSelect.tsx`.

use iro_style::{Node, Ps};
use rune::{El, Tx, row, text};
use rune_headless::SelectState;

use super::popup_rows;
use super::single_select::list;
use super::{SelectOption, Size, glyph};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

/// The list's distance from the field: the picker's `margin-block` (`space-1` and a pixel).
const OFFSET: f32 = 5.0;

type Wire<'a> = Box<dyn FnOnce(headless::Select) -> headless::Select + 'a>;

/// The browser-style select. With no value it shows the first option, as a browser does.
pub struct NativeSelect<'a> {
    key: String,
    options: &'a [SelectOption],
    value: Option<&'a str>,
    state: &'a SelectState,
    label: Option<String>,
    size: Size,
    invalid: bool,
    disabled: bool,
    width: f32,
    wire: Option<Wire<'a>>,
}

impl<'a> NativeSelect<'a> {
    pub fn new(key: impl Into<String>, options: &'a [SelectOption], state: &'a SelectState) -> NativeSelect<'a> {
        NativeSelect {
            key: key.into(),
            options,
            value: None,
            state,
            label: None,
            size: Size::Md,
            invalid: false,
            disabled: false,
            width: 240.0,
            wire: None,
        }
    }

    pub fn value(mut self, v: Option<&'a str>) -> NativeSelect<'a> {
        self.value = v;
        self
    }

    /// Where its state lives in the app's state, and what to do with a pick.
    pub fn on_choose<S: 'static>(
        mut self,
        state: impl for<'b> Fn(&'b mut S) -> &'b mut SelectState + 'static,
        choose: impl Fn(&mut S, &str, &mut Tx) + Clone + 'static,
    ) -> NativeSelect<'a> {
        let snapshot = self.state;
        self.wire = Some(Box::new(move |h: headless::Select| {
            h.open_state(snapshot, state).on_choose(choose)
        }));
        self
    }

    /// The accessible name when it isn't inside a Field.
    pub fn label(mut self, l: impl Into<String>) -> NativeSelect<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn size(mut self, s: Size) -> NativeSelect<'a> {
        self.size = s;
        self
    }

    /// Marks it wrong; inside a Field with an error, pass it too.
    pub fn invalid(mut self, on: bool) -> NativeSelect<'a> {
        self.invalid = on;
        self
    }

    pub fn disabled(mut self, on: bool) -> NativeSelect<'a> {
        self.disabled = on;
        self
    }

    /// Its width in points (default 240), which its list opens at least as wide as.
    pub fn width(mut self, w: f32) -> NativeSelect<'a> {
        self.width = w;
        self
    }

    /// The field in place, and its list in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) -> El {
        let open = self.state.is_open() && !self.disabled && self.wire.is_some();
        let input = Node::new(&["select", "iro-native-select-input"])
            .flag("data-invalid", self.invalid)
            .attr("aria-invalid", self.invalid.then_some("true"))
            .state(Ps::Disabled, self.disabled);
        // shortcut: `:has(> :open)` lights the open field; the cascade has no `:open`, so the field takes
        // `data-popup-open`, whose Select rules say the same, until it does.
        let field = Node::new(&["span", "iro-select", "iro-native-select"])
            .attr("data-size", Some(self.size.name()))
            .flag("data-invalid", self.invalid)
            .flag("data-popup-open", open)
            .has(input.clone())
            .style("width", format!("{}px", self.width));
        let l = Looks::of(within.computed(), field);
        let shown = l.part(input);
        let picked = self
            .options
            .iter()
            .find(|o| Some(o.value.as_str()) == self.value)
            .or(self.options.first());
        let words = picked.map(|o| o.label.clone()).unwrap_or_default();
        // Its text centered, as the browser draws a select's (and `align-items: center` does for `base-select`).
        let select = decorate(row(), &shown).items_center().min_w(0.0).child(
            text(words)
                .font(font(&shown.rest))
                .color(ink(&shown.rest, "color"))
                .truncate(),
        );
        // The chevron lies over the end (`position: absolute; right: space-1`), centered as the field centers it.
        let chevron = l.part(Node::new(&["span", "iro-select-icon"]));
        let svg = chevron.rest.child(Node::new(&["svg", "iro-icon", "iro-glyph"]));
        let px = |p: &str| l.rest.length(p, 0.0).unwrap_or(0.0);
        let (border, height) = (px("border-left-width"), px("height"));
        let size = chevron.rest.length("width", 0.0).unwrap_or(24.0);
        let right = chevron.rest.length("right", 0.0).unwrap_or(4.0);
        let icon = decorate(row(), &chevron)
            .absolute(
                self.width - 2.0 * border - right - size,
                (height - 2.0 * border - size) / 2.0,
            )
            .child(popup_rows::rotated(
                glyph(&chevron, &["svg", "iro-icon", "iro-glyph"], &icons::CHEVRON_DOWN, 15.0),
                &svg,
            ));
        let trigger = popup_rows::field_focus(decorate(row(), &l), &l)
            .child(select)
            .child(icon);
        let name = self
            .label
            .clone()
            .unwrap_or_else(|| picked.map(|o| o.label.clone()).unwrap_or_default());
        let h = list(
            &l.rest,
            &self.key,
            self.options,
            picked.map(|o| o.value.as_str()),
            self.width,
            OFFSET,
        )
        .label(name)
        .disabled(self.disabled)
        .trigger(trigger);
        match self.wire {
            Some(wire) => wire(h).build(layer),
            None => h.build(layer),
        }
    }
}
