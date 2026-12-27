//! StatusDot: a small colored dot for a state (running, stopped, syncing). With a pulse, rings ripple out of it like
//! a heartbeat: slowly when idle, steadily when working, fast when something's wrong. Mirrors
//! `web/src/components/status-dot/StatusDot.tsx`.

use iro_style::Node;
use rune::{Beat, El, LoopSpec, Sequence, el};

use crate::Within;
use crate::paint::{Looks, decorate, ink};

/// The dot's color; `Neutral` by default.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub enum DotTone {
    #[default]
    Neutral,
    Accent,
    Success,
    Warning,
    Danger,
    Info,
}

impl DotTone {
    pub const ALL: [DotTone; 6] = [
        DotTone::Neutral,
        DotTone::Accent,
        DotTone::Success,
        DotTone::Warning,
        DotTone::Danger,
        DotTone::Info,
    ];

    pub fn name(self) -> &'static str {
        match self {
            DotTone::Neutral => "neutral",
            DotTone::Accent => "accent",
            DotTone::Success => "success",
            DotTone::Warning => "warning",
            DotTone::Danger => "danger",
            DotTone::Info => "info",
        }
    }
}

/// How fast the rings ripple out.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Pulse {
    Slow,
    Steady,
    Fast,
}

impl Pulse {
    fn name(self) -> &'static str {
        match self {
            Pulse::Slow => "slow",
            Pulse::Steady => "steady",
            Pulse::Fast => "fast",
        }
    }

    /// `--dot-beat`, the same in every style: a fixed-pace cue, like the spinner.
    fn index(self) -> usize {
        match self {
            Pulse::Slow => 0,
            Pulse::Steady => 1,
            Pulse::Fast => 2,
        }
    }
}

const BEATS: [f64; 3] = [3.6, 2.4, 1.2];

/// `iro-status-ripple`: an outline ring that grows out of the dot and fades by three quarters of the beat.
const fn ripple(beat: f64) -> [Beat; 3] {
    [
        Beat::new(0.0).opacity(0.7).scale(0.9),
        Beat::new(beat * 0.75).opacity(0.0).scale(2.6),
        Beat::new(beat).opacity(0.0).scale(2.6),
    ]
}

/// Clean's `clean-status-halo`: a disc of the dot's color that breathes out and fades by 70% of the beat.
const fn halo(beat: f64) -> [Beat; 3] {
    [
        Beat::new(0.0).opacity(0.4),
        Beat::new(beat * 0.7).opacity(0.0).scale(2.9),
        Beat::new(beat).opacity(0.0).scale(2.9),
    ]
}

static RIPPLES: [[Beat; 3]; 3] = [ripple(BEATS[0]), ripple(BEATS[1]), ripple(BEATS[2])];
static HALOS: [[Beat; 3]; 3] = [halo(BEATS[0]), halo(BEATS[1]), halo(BEATS[2])];

/// A status dot: `StatusDot::new(DotTone::Success)`.
pub struct StatusDot {
    tone: DotTone,
    pulse: Option<Pulse>,
    label: Option<String>,
}

impl StatusDot {
    pub fn new(tone: DotTone) -> StatusDot {
        StatusDot {
            tone,
            pulse: None,
            label: None,
        }
    }

    /// Rings ripple out at this pace; left out, the dot is still.
    pub fn pulse(mut self, p: Pulse) -> StatusDot {
        self.pulse = Some(p);
        self
    }

    /// What the state is, for screen readers ("Hub running"); without it the dot is decoration.
    pub fn label(mut self, l: impl Into<String>) -> StatusDot {
        self.label = Some(l.into());
        self
    }

    pub fn build(self, within: &impl Within) -> El {
        let node = Node::new(&["span", "iro-status-dot"])
            .attr("data-tone", Some(self.tone.name()))
            .attr("data-pulse", self.pulse.map(Pulse::name));
        let l = Looks::shown(within.computed(), node);
        let mut e = decorate(el(), &l);
        if let Some(p) = self.pulse {
            for late in [false, true] {
                let ring = l.part(Node::new(&["span", "iro-status-dot-ring"]).flag("data-late", late));
                if ring.rest.is("display", "none") {
                    continue;
                }
                // An outline ripples (the default); a filled halo breathes out (clean).
                let frames = if ring.rest.length("border-top-width", 0.0).unwrap_or(0.0) > 0.0 {
                    &RIPPLES[p.index()]
                } else {
                    &HALOS[p.index()]
                };
                let mut beat = Sequence::new(frames).repeating();
                if late {
                    beat = beat.delay(BEATS[p.index()] / 2.0);
                }
                let r = decorate(el(), &ring)
                    .pin(Some(0.0), Some(0.0), Some(0.0), Some(0.0))
                    .radius(dot_size(&l) / 2.0)
                    // At rest it's hidden (`opacity: 0`); the beats show it.
                    .opacity(1.0);
                e = e.child(r.looping(LoopSpec::sequence(beat)));
            }
        }
        let core = l.part(Node::new(&["span", "iro-status-dot-core"]));
        let size = dot_size(&l);
        let mut c = decorate(el(), &core).w(size).h(size).radius(size / 2.0);
        // shortcut: the default core's radial gradient is drawn as its end color, which is all it shows while no
        // style lights the dot (`--iro-status-glow: 0`); paint the gradient when one does.
        if core
            .rest
            .get("background-image")
            .is_some_and(|v| v.contains("gradient"))
        {
            c = c.fill(ink(&l.rest, "--dot-tone"));
        }
        e = e.child(c);
        match self.label {
            Some(name) => e.role("img").label(name),
            None => e.a11y_hidden(),
        }
    }
}

fn dot_size(l: &Looks) -> f32 {
    l.rest.length("--dot-size", 0.0).unwrap_or(8.0)
}
