//! The light feedback throws (`web/src/effects/feedback/light.ts` and each feedback's own): shadows around the edge
//! that follow its corners, bands that cross it behind its content, the pool under a bounce, the tap's ink, the flash's
//! stroke, the heartbeat's warmth, success's comets and a trace around a control.

use rune::{
    Beat, Color, Easing, El, ElementShader, Live, LoopSpec, Sequence, Shadow, ShadowBeat, ShadowSequence, Transition,
    el,
};

use super::{Parts, Played, kept, layer, rim, sampled, smooth, warmth};
use crate::paint::shader;

/// When success's comets meet, 0 to 1.
pub(super) const MET: f32 = 0.4;

/// Room around the edge for the glow of the comets and the trace.
const GLOW_ROOM: f32 = 10.0;

impl Played {
    /// A layer throwing `shadow`, its offset and strength played by `beats`; the blur and spread stay the shadow's own.
    pub(super) fn lit(&self, radius: f32, shadow: Shadow, beats: Vec<ShadowBeat>) -> El {
        let beats = beats
            .into_iter()
            .map(|b| ShadowBeat {
                blur: shadow.blur,
                spread: shadow.spread,
                ..b
            })
            .collect();
        self.shine(radius, shadow, beats)
    }

    /// A layer throwing `shadow`, played by `beats` as they are.
    fn shine(&self, radius: f32, shadow: Shadow, beats: Vec<ShadowBeat>) -> El {
        let seq = ShadowSequence::new(kept_shadows(beats)).delay(f64::from(self.round % 2) * 1e-4);
        // Outside the box only, as CSS draws an outer shadow: the element may be see-through.
        layer(0.0)
            .radius(radius)
            .box_shadow(shadow)
            .shadow_outside()
            .shadow_sequence(seq)
    }

    /// A thin line of light on the edge, strong as `at(t)` gives its first number, and two bands that have left it,
    /// each `(how far out, how strong)`: the farther they are the softer, by `soft` of the way they've come.
    pub(super) fn waves(
        &self,
        p: &mut Parts,
        color: Color,
        seconds: f32,
        soft: f32,
        at: impl Fn(f32) -> (f32, [(f32, f32); 2]),
    ) {
        let r = self.radius;
        let rim_beats = shadow_beats(44, seconds, |t| (0.0, at(t).0));
        if rim_beats.iter().any(|b| b.alpha > 0.0) {
            p.behind.push(self.lit(r, rim(color), rim_beats));
        }
        for wave in 0..2 {
            let beats: Vec<ShadowBeat> = (0..=44)
                .map(|i| {
                    let t = i as f32 / 44.0;
                    let (out, alpha) = at(t).1[wave];
                    ShadowBeat {
                        at: f64::from(t * seconds),
                        x: 0.0,
                        y: 0.0,
                        blur: 1.0 + out * soft,
                        spread: out,
                        alpha: alpha.clamp(0.0, 1.0),
                        easing: Easing::LINEAR,
                    }
                })
                .collect();
            let shadow = Shadow {
                x: 0.0,
                y: 0.0,
                blur: 1.0,
                spread: 0.0,
                color,
                inset: false,
            };
            p.behind.push(self.shine(r, shadow, beats));
        }
    }

    /// Under reduced motion, a glow fading in and out around the rim, `blur` points soft and spread `spread`: a tight
    /// light, a wide one and a faint far one, as light falls off, and a little on the element's own edge.
    pub(super) fn glow(&self, p: &mut Parts, color: Color, blur: f32, spread: f32, seconds: f32) {
        let parts = [
            (blur * 0.35, spread * 0.5, 0.5, false),
            (blur, spread, 0.32, false),
            (blur * 2.6, spread * 1.5, 0.18, false),
            (blur * 0.8, 0.0, 0.2, true),
        ];
        for (blur, spread, share, inset) in parts {
            let shadow = Shadow {
                x: 0.0,
                y: 0.0,
                blur,
                spread,
                color,
                inset,
            };
            let s = f64::from(seconds);
            let beat = |at: f64, alpha: f32| ShadowBeat {
                at,
                x: 0.0,
                y: 0.0,
                blur,
                spread,
                alpha,
                easing: Easing::EASE_IN_OUT,
            };
            let lit = self.shine(
                self.radius,
                shadow,
                vec![beat(0.0, 0.0), beat(s / 2.0, share), beat(s, 0.0)],
            );
            if inset { p.under.push(lit) } else { p.behind.push(lit) }
        }
    }

    /// Under reduced motion: a ring in `color` 2 points out, flashing `times` times over `seconds`.
    pub(super) fn outline(&self, color: Color, times: usize, seconds: f32) -> El {
        let mut stops = vec![0.0];
        for i in 0..times {
            stops.push(0.9);
            stops.push(if i + 1 == times { 0.0 } else { 0.15 });
        }
        let step = f64::from(seconds) / (stops.len() - 1) as f64;
        let beats = stops
            .iter()
            .enumerate()
            .map(|(i, o)| Beat::new(i as f64 * step).opacity(*o).easing(Easing::LINEAR))
            .collect();
        layer(4.0)
            .radius(self.radius + 4.0)
            .border(2.0, color)
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))).essential(true))
    }

    /// A band of light crossing the element behind its content, from `span.0` to `span.1` of `seconds`.
    pub(super) fn sheen(&self, color: Color, alpha: f32, seconds: f32, span: (f32, f32)) -> El {
        let w = self.size.0;
        let beats = sampled(30, seconds, |t| {
            Beat::new(0.0).translate((-1.0 + 2.0 * smooth(span.0, span.1, t)) * w, 0.0)
        });
        let band = layer(0.0)
            .linear_gradient(
                105f32.to_radians(),
                [
                    (0.25, color.alpha(0.0)),
                    (0.5, color.alpha(alpha)),
                    (0.75, color.alpha(0.0)),
                ],
            )
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))));
        self.cut().child(band)
    }

    /// A layer behind the content, cut to the element's corners.
    fn cut(&self) -> El {
        layer(0.0).radius(self.radius).clip_rounded(self.radius)
    }

    /// The flash's stroke: three times as wide as the element (a long tail that thins out, the wash, and the wet
    /// front), across quickly, a slow drift while it's read, and off.
    pub(super) fn stroke(&self, color: Color, seconds: f32) -> El {
        let w = self.size.0;
        let beats = sampled(48, seconds, |t| {
            let along = -70.0
                + 45.0 * (1.0 - (1.0 - (t / 0.32).min(1.0)).powf(2.4))
                + 4.0 * t
                + 66.0 * smooth(0.42, 1.06, t).powf(1.3);
            Beat::new(0.0)
                .translate(along / 100.0 * 3.0 * w, 0.0)
                .opacity(1.0 - smooth(0.62, 1.0, t))
        });
        let stroke = el()
            .pin(Some(0.0), Some(0.0), None, Some(0.0))
            .w(3.0 * w)
            .linear_gradient(
                100f32.to_radians(),
                [
                    (0.02, color.alpha(0.0)),
                    (0.22, color.alpha(0.17)),
                    (0.62, color.alpha(0.24)),
                    (0.67, color.alpha(0.6)),
                    (0.69, color.alpha(0.0)),
                ],
            )
            .transition(Transition::none())
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))));
        self.cut().child(stroke)
    }

    /// The flash under reduced motion: a wash that lights up and fades, without sweeping.
    pub(super) fn wash(&self, color: Color, seconds: f32) -> El {
        let s = f64::from(seconds);
        let beats = vec![
            Beat::new(0.0).opacity(0.0),
            Beat::new(s * 0.12).opacity(1.0).easing(Easing::EASE_OUT),
            Beat::new(s).opacity(0.0).easing(Easing::EASE_IN_OUT),
        ];
        self.cut()
            .fill(color.alpha(0.26))
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
    }

    /// The heartbeat's warmth behind the content, rising with each beat.
    pub(super) fn flush(&self, color: Color, seconds: f32) -> El {
        let (w, h) = self.size;
        let beats = sampled(30, seconds, |t| Beat::new(0.0).opacity(warmth(t)));
        self.cut()
            .radial_gradient(
                [0.5, 0.6],
                [w * 1.2, h * 1.3],
                [
                    (0.0, color.alpha(0.34)),
                    (0.6, color.alpha(0.12)),
                    (1.0, color.alpha(0.05)),
                ],
            )
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
    }

    /// The pool of light on the ground, which stays put while the element hops over it.
    pub(super) fn pool(&self, color: Color, height: f32, full: bool, seconds: f32) -> El {
        let beats = sampled(48, seconds, |t| {
            let (up, landed) = super::hop(t, full);
            Beat::new(0.0)
                .translate(0.0, height * up)
                .scale(0.86 + 0.2 * up + 0.16 * landed)
                .opacity((0.5 - 0.3 * up + 0.5 * landed) * smooth(0.0, 0.08, t) * (1.0 - smooth(0.8, 1.0, t)))
        });
        el().pin(
            Some(self.size.0 * 0.04),
            Some(self.size.1 + 2.0),
            Some(self.size.0 * 0.04),
            None,
        )
        .h(12.0)
        .radial_gradient(
            [0.5, 0.5],
            [self.size.0 * 0.46, 6.0],
            [(0.0, color), (1.0, color.alpha(0.0))],
        )
        .transition(Transition::none())
        .inert()
        .a11y_hidden()
        .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
    }

    /// The tap's ink: a circle from the middle out past the corners, a bright front with a faint wash behind it.
    pub(super) fn ink(&self, color: Color, seconds: f32, reduced: bool) -> El {
        let (w, h) = self.size;
        let radius = (w / 2.0).hypot(h / 2.0);
        // A button's circle is strong; across a whole window the same ink would gray it out.
        let strength = 0.4 + 0.6 * self.within(1.0, 60.0);
        let s = f64::from(seconds);
        let beats = if reduced {
            vec![
                Beat::new(0.0).opacity(0.0),
                Beat::new(s * 0.5).opacity(0.16 * strength).easing(Easing::LINEAR),
                Beat::new(s).opacity(0.0).easing(Easing::LINEAR),
            ]
        } else {
            vec![
                Beat::new(0.0).scale(0.05).opacity(0.75 * strength),
                Beat::new(s * 0.6)
                    .scale(0.95)
                    .opacity(0.42 * strength)
                    .easing(Easing::cubic(0.2, 0.55, 0.35, 1.0)),
                Beat::new(s).scale(1.2).opacity(0.0).easing(Easing::EASE_OUT),
            ]
        };
        let circle = el()
            .pin(Some(w / 2.0 - radius), Some(h / 2.0 - radius), None, None)
            .w(2.0 * radius)
            .h(2.0 * radius)
            .radius(radius)
            .transition(Transition::none());
        let circle = if reduced {
            circle.fill(color)
        } else {
            circle.radial_gradient(
                [0.5, 0.5],
                radius,
                [
                    (0.0, color.alpha(0.26)),
                    (0.55, color.alpha(0.14)),
                    (0.84, color.alpha(0.3)),
                    (0.95, color.alpha(0.85)),
                    (1.0, color.alpha(0.0)),
                ],
            )
        };
        let circle = circle.looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))));
        self.cut().child(circle)
    }

    /// Success's two comets: they leave the middle of the top edge, run down either side and meet at the bottom, with
    /// a faint line staying behind them, drawn from `progress`.
    pub(super) fn comets(&self, color: Color, progress: &Live<f32>) -> El {
        let (w, h) = self.size;
        let spec = comets();
        let shader = ElementShader::new(spec)
            .uniform_color(color)
            .live_f32(progress)
            .uniform_vec4([w, h, self.radius, GLOW_ROOM]);
        layer(GLOW_ROOM).fill(Color::TRANSPARENT).shader(shader)
    }

    /// One circuit, measured on the layer itself so it follows the actual control through a resize.
    pub(super) fn trace(&self, colors: [Color; 3], progress: &Live<f32>, full: bool) -> El {
        let [cyan, purple, pink] = colors;
        let trace = ElementShader::new(trace())
            .uniform_color(cyan)
            .uniform_color(purple)
            .uniform_color(pink)
            .live_f32(progress)
            .uniform_vec2([self.radius, GLOW_ROOM])
            .uniform_f32(if full { 1.0 } else { 0.0 });
        layer(GLOW_ROOM).fill(Color::TRANSPARENT).shader(trace)
    }
}

/// A shadow's offset and strength at `count + 1` moments of `seconds`.
pub(super) fn shadow_beats(count: usize, seconds: f32, at: impl Fn(f32) -> (f32, f32)) -> Vec<ShadowBeat> {
    (0..=count)
        .map(|i| {
            let t = i as f32 / count as f32;
            let (x, alpha) = at(t);
            ShadowBeat {
                at: f64::from(t * seconds),
                x,
                y: 0.0,
                blur: 0.0,
                spread: 0.0,
                alpha: alpha.clamp(0.0, 1.0),
                easing: Easing::LINEAR,
            }
        })
        .collect()
}

fn kept_shadows(beats: Vec<ShadowBeat>) -> &'static [ShadowBeat] {
    use std::cell::RefCell;
    use std::collections::HashMap;
    thread_local! {
        static KEPT: RefCell<HashMap<String, &'static [ShadowBeat]>> = RefCell::default();
    }
    let id = format!("{beats:?}");
    KEPT.with(|m| {
        *m.borrow_mut()
            .entry(id)
            .or_insert_with(|| Box::leak(beats.into_boxed_slice()))
    })
}

pub(super) fn comets() -> rune::ShaderSpec {
    shader("iro-comets", include_str!("comets.wgsl"))
}

pub(super) fn trace() -> rune::ShaderSpec {
    shader("iro-trace", include_str!("trace.wgsl"))
}
