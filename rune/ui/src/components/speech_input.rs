//! SpeechInput: a dictation button, an IconButton with a microphone that shows when it listens (danger red, or in
//! clean pressed in soft gray with the sky-blue dot). Mirrors `web/src/components/speech-input/SpeechInput.tsx`.
//! The web listens through the browser's speech recognition; Rune has none, so the app keeps whether it listens,
//! starts and stops its own recognizer in `on_toggle`, and says with `supported(false)` when it has none.
//! shortcut: the listening ring that swells and fades (`iro-speech-ring`, clean's `iro-clean-speech-live`) is a CSS
//! keyframe animation the cascade doesn't bring over, and clean's dot fades without its pop; draw them when Rune
//! takes keyframes.

use iro_style::Node;
use rune::{El, Spring, el};

use super::{IconButton, IconSize};
use crate::paint::{Looks, decorate, transition};
use crate::{Within, icons};

type Toggle = Box<dyn FnOnce(IconButton, bool) -> IconButton>;

pub struct SpeechInput {
    key: Option<String>,
    listening: bool,
    supported: bool,
    size: IconSize,
    label: String,
    stop_label: String,
    unsupported_label: String,
    toggle: Option<Toggle>,
}

impl SpeechInput {
    /// The button, listening or not.
    pub fn new(listening: bool) -> SpeechInput {
        SpeechInput {
            key: None,
            listening,
            supported: true,
            size: IconSize::Md,
            label: "Dictate".into(),
            stop_label: "Stop dictating".into(),
            unsupported_label: "Dictation isn't available in this browser".into(),
            toggle: None,
        }
    }

    pub fn key(mut self, key: impl Into<String>) -> SpeechInput {
        self.key = Some(key.into());
        self
    }

    /// Sm, Md (default) or Lg.
    pub fn size(mut self, s: IconSize) -> SpeechInput {
        self.size = s;
        self
    }

    /// Whether the app can listen; without it, the button is disabled and says so.
    pub fn supported(mut self, on: bool) -> SpeechInput {
        self.supported = on;
        self
    }

    /// Its name while idle (default "Dictate").
    pub fn label(mut self, l: impl Into<String>) -> SpeechInput {
        self.label = l.into();
        self
    }

    /// Its name while listening (default "Stop dictating").
    pub fn stop_label(mut self, l: impl Into<String>) -> SpeechInput {
        self.stop_label = l.into();
        self
    }

    /// Its name where the app can't listen.
    pub fn unsupported_label(mut self, l: impl Into<String>) -> SpeechInput {
        self.unsupported_label = l.into();
        self
    }

    /// A press asks to start (`true`) or stop listening.
    pub fn on_toggle<S: 'static>(mut self, f: impl Fn(&mut S, bool) + 'static) -> SpeechInput {
        self.toggle = Some(Box::new(move |b, listening| {
            b.on_press(move |s: &mut S| f(s, !listening))
        }));
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let label = match (self.supported, self.listening) {
            (false, _) => self.unsupported_label,
            (true, true) => self.stop_label,
            (true, false) => self.label,
        };
        let listening = self.listening.then(|| ("data-listening", String::new()));
        let mut b = IconButton::new(&icons::MIC, label)
            .size(self.size)
            .active(self.listening)
            .disabled(!self.supported)
            .markup(
                "iro-speech-input",
                listening.into_iter().collect(),
                &["svg", "iro-icon"],
            );
        if let Some(key) = &self.key {
            b = b.key(key.clone());
        }
        if let Some(toggle) = self.toggle {
            b = toggle(b, self.listening);
        }
        let button = b.build(within);
        // Clean's live dot, at the top right corner: always there, so it can also leave.
        let mut node = Node::new(&["button", "iro-icon-button", "iro-speech-input"])
            .attr("data-variant", Some("ghost"))
            .attr("data-size", Some(size_name(self.size)));
        if self.listening {
            node = node.attr("data-listening", Some(""));
        }
        let host = Looks::of(within.computed(), node.clone());
        let after = Looks::of(&host.rest, node.pseudo("after"));
        if after.rest.get("content").is_none() {
            return button;
        }
        let at = |side: &str| after.rest.length(side, 0.0);
        let mut dot = decorate(el(), &after)
            .a11y_hidden()
            .pin(None, at("top"), at("right"), None);
        if !self.listening {
            dot = dot.opacity(0.0);
        }
        if let Some(key) = &self.key {
            dot = dot.key(format!("{key}-dot"));
        }
        if let Some((d, _)) = transition(&after.rest, "opacity") {
            dot = dot.motion(Spring::new(d, 0.0));
        }
        button.child(dot)
    }
}

fn size_name(s: IconSize) -> &'static str {
    match s {
        IconSize::Xs => "xs",
        IconSize::Sm => "sm",
        IconSize::Md => "md",
        IconSize::Lg => "lg",
        IconSize::Tall => "tall",
    }
}
