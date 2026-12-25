//! Dialog and AlertDialog: a window over a dimmed page that holds the focus until it closes. Mirrors
//! `web/src/components/dialog/Dialog.tsx` and `alert-dialog/AlertDialog.tsx` (Base UI's dialogs): a title row
//! with the ×, a description, the body and a footer. Esc and a press outside close a Dialog; an AlertDialog closes
//! only by its buttons.

use std::rc::Rc;

use iro_style::{Computed, Node};
use rune::{El, IntoPressHandler, col, el, row, text};

use super::{Button, IconButton, IconSize, Part, Variant, Wire};
use crate::paint::{Looks, decorate, font, ink};
use crate::{Within, headless, icons};

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum DialogSize {
    Sm,
    #[default]
    Md,
    Lg,
}

/// A dialog, shown while `open`. Its body and footer are built inside it, so they take its values.
pub struct Dialog<'a> {
    key: String,
    open: bool,
    title: Option<String>,
    description: Option<String>,
    label: Option<String>,
    size: DialogSize,
    width: Option<f32>,
    close_label: String,
    body: Option<Part<'a>>,
    footer: Option<Part<'a>>,
    close: Option<Wire<'a, headless::Dialog, IconButton>>,
}

impl<'a> Dialog<'a> {
    pub fn new(key: impl Into<String>, open: bool) -> Dialog<'a> {
        Dialog {
            key: key.into(),
            open,
            title: None,
            description: None,
            label: None,
            size: DialogSize::Md,
            width: None,
            close_label: "Close".into(),
            body: None,
            footer: None,
            close: None,
        }
    }

    pub fn title(mut self, t: impl Into<String>) -> Dialog<'a> {
        self.title = Some(t.into());
        self
    }

    pub fn description(mut self, d: impl Into<String>) -> Dialog<'a> {
        self.description = Some(d.into());
        self
    }

    /// The accessible name when there's no title.
    pub fn label(mut self, l: impl Into<String>) -> Dialog<'a> {
        self.label = Some(l.into());
        self
    }

    pub fn size(mut self, s: DialogSize) -> Dialog<'a> {
        self.size = s;
        self
    }

    /// A width of its own, in points, in place of the size's.
    pub fn width(mut self, w: f32) -> Dialog<'a> {
        self.width = Some(w);
        self
    }

    /// The ×'s accessible name (default "Close").
    pub fn close_label(mut self, l: impl Into<String>) -> Dialog<'a> {
        self.close_label = l.into();
        self
    }

    pub fn body(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Dialog<'a> {
        self.body = Some(Box::new(f));
        self
    }

    /// The buttons along the bottom.
    pub fn footer(mut self, f: impl FnOnce(&Rc<Computed>) -> El + 'a) -> Dialog<'a> {
        self.footer = Some(Box::new(f));
        self
    }

    /// What closing does (the ×, Esc, a press outside).
    pub fn on_close<S: 'static>(mut self, f: impl Fn(&mut S) + Clone + 'static) -> Dialog<'a> {
        self.close = Some(Box::new(move |d, x| {
            (d.on_close(f.clone()), x.on_press(move |s: &mut S| f(s)))
        }));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        if !self.open {
            return;
        }
        let size = match self.size {
            DialogSize::Sm => "sm",
            DialogSize::Md => "md",
            DialogSize::Lg => "lg",
        };
        let mut node = Node::new(&["div", "iro-dialog"]).attr("data-size", Some(size));
        if let Some(w) = self.width {
            node = node.style("--dialog-width", format!("{w}px"));
        }
        let l = Looks::of(within.computed(), node);
        let mut panel = decorate(col(), &l);
        let mut x = IconButton::new(&icons::CLOSE, self.close_label.clone())
            .size(IconSize::Sm)
            .tooltip(false);
        let mut d = headless::Dialog::new(self.key);
        if let Some(close) = self.close {
            (d, x) = close(d, x);
        }
        if let Some(title) = &self.title {
            let head = l.part(Node::new(&["header", "iro-dialog-header"]));
            let t = head.part(Node::new(&["h2", "iro-dialog-title"]));
            // The header holds the title's row with the ×, and the description under them, inside its padding.
            let top = row()
                .w_full()
                .items_center()
                .child(
                    decorate(row(), &t)
                        .grow(1.0)
                        .child(text(title.clone()).font(font(&t.rest)).color(ink(&t.rest, "color"))),
                )
                .child(x.build(&head.rest));
            let mut h = decorate(col(), &head).child(top);
            if let Some(desc) = &self.description {
                let dsc = head.part(Node::new(&["p", "iro-dialog-description"]));
                h = h.child(
                    decorate(row(), &dsc).child(
                        text(desc.clone())
                            .font(font(&dsc.rest))
                            .color(ink(&dsc.rest, "color"))
                            .wrap(),
                    ),
                );
            }
            panel = panel.child(h);
        }
        if let Some(body) = self.body {
            let b = l.part(Node::new(&["div", "iro-dialog-body"]));
            panel = panel.child(decorate(col(), &b).child(body(&b.rest)));
        }
        if let Some(footer) = self.footer {
            let f = l.part(Node::new(&["footer", "iro-dialog-footer"]));
            panel = panel.child(decorate(row(), &f).child(footer(&f.rest)));
        }
        let scrim = decorate(
            el(),
            &Looks::of(within.computed(), Node::new(&["div", "iro-dialog-backdrop"])),
        );
        d = d.open(true).scrim(scrim).content(panel);
        d = match self.title.or(self.label) {
            Some(name) => d.label(name),
            None => d,
        };
        if let Some(desc) = self.description {
            d = d.description(desc);
        }
        d.build(layer);
    }
}

/// A question that needs an answer before anything else: a title, what it means, and two buttons.
pub struct AlertDialog {
    key: String,
    open: bool,
    title: String,
    description: Option<String>,
    confirm: String,
    cancel: String,
    danger: bool,
    busy: bool,
    wire: Option<Wire<'static, Button, Button>>,
}

impl AlertDialog {
    pub fn new(
        key: impl Into<String>,
        open: bool,
        title: impl Into<String>,
        confirm: impl Into<String>,
    ) -> AlertDialog {
        AlertDialog {
            key: key.into(),
            open,
            title: title.into(),
            description: None,
            confirm: confirm.into(),
            cancel: "Cancel".into(),
            danger: true,
            busy: false,
            wire: None,
        }
    }

    pub fn description(mut self, d: impl Into<String>) -> AlertDialog {
        self.description = Some(d.into());
        self
    }

    pub fn cancel_label(mut self, l: impl Into<String>) -> AlertDialog {
        self.cancel = l.into();
        self
    }

    /// The confirm button in the accent, for a question that isn't destructive (default: the danger color).
    pub fn accent(mut self) -> AlertDialog {
        self.danger = false;
        self
    }

    /// Working on the answer: the confirm button spins and neither button takes a press.
    pub fn busy(mut self, on: bool) -> AlertDialog {
        self.busy = on;
        self
    }

    /// `cancel` closes it; `confirm` acts (and closes it, or sets `busy` until it's done).
    pub fn on_answer<M1: 'static, M2: 'static>(
        mut self,
        cancel: impl IntoPressHandler<M1> + 'static,
        confirm: impl IntoPressHandler<M2> + 'static,
    ) -> AlertDialog {
        self.wire = Some(Box::new(move |c, o| (c.on_press(cancel), o.on_press(confirm))));
        self
    }

    /// Mounts it in `layer` while open.
    pub fn build(self, within: &impl Within, layer: &mut Vec<El>) {
        if !self.open {
            return;
        }
        let l = Looks::of(
            within.computed(),
            Node::new(&["div", "iro-dialog", "iro-alert-dialog"]).attr("data-size", Some("sm")),
        );
        let t = l.part(Node::new(&["h2", "iro-dialog-title", "iro-alert-dialog-title"]));
        let mut panel = decorate(col(), &l).child(
            decorate(row(), &t).child(
                text(self.title.clone())
                    .font(font(&t.rest))
                    .color(ink(&t.rest, "color"))
                    .wrap(),
            ),
        );
        if let Some(desc) = &self.description {
            let d = l.part(Node::new(&["p", "iro-alert-dialog-description"]));
            panel = panel.child(
                decorate(row(), &d).child(
                    text(desc.clone())
                        .font(font(&d.rest))
                        .color(ink(&d.rest, "color"))
                        .wrap(),
                ),
            );
        }
        let actions = l.part(Node::new(&["footer", "iro-alert-dialog-actions"]));
        let mut cancel = Button::new(self.cancel.clone())
            .key(format!("{}-cancel", self.key))
            .disabled(self.busy);
        let mut confirm = Button::new(self.confirm.clone())
            .key(format!("{}-confirm", self.key))
            .variant(if self.danger { Variant::Danger } else { Variant::Primary })
            .loading(self.busy);
        if let Some(wire) = self.wire {
            (cancel, confirm) = wire(cancel, confirm);
        }
        panel = panel.child(
            decorate(row(), &actions)
                .child(cancel.build(&actions.rest))
                .child(confirm.build(&actions.rest)),
        );
        let scrim = decorate(
            el(),
            &Looks::of(within.computed(), Node::new(&["div", "iro-dialog-backdrop"])),
        );
        let mut d = headless::AlertDialog::new(self.key)
            .into_dialog()
            .open(true)
            .scrim(scrim)
            .content(panel)
            .label(self.title);
        if let Some(desc) = self.description {
            d = d.description(desc);
        }
        d.build(layer);
    }
}
