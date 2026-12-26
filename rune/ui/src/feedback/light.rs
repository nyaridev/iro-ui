//! What feedback shows in reduced motion, where nothing moves: an outline, a glow around the edge, a wash, the
//! heartbeat's warmth and the tap's ink. The outline also stands in for a shader that gets no `progress`.

use rune::{Beat, Color, Easing, El, LoopSpec, Sequence, Shadow, ShadowBeat, ShadowSequence};

use super::{Parts, Played, kept, layer, sampled, warmth};

impl Played {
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

    /// A layer behind the content, cut to the element's corners.
    fn cut(&self) -> El {
        layer(0.0).radius(self.radius).clip_rounded(self.radius)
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

    /// The tap under reduced motion: its ink lights up over the content and fades, without spreading.
    pub(super) fn ink(&self, color: Color, seconds: f32) -> El {
        // A button's ink is strong; across a whole window the same would gray it out.
        let strength = 0.4 + 0.6 * (60.0 / self.size.0.max(self.size.1)).min(1.0);
        let s = f64::from(seconds);
        let beats = vec![
            Beat::new(0.0).opacity(0.0),
            Beat::new(s * 0.5).opacity(0.16 * strength).easing(Easing::LINEAR),
            Beat::new(s).opacity(0.0).easing(Easing::LINEAR),
        ];
        self.cut()
            .fill(color)
            .looping(LoopSpec::sequence(self.again(Sequence::new(kept(beats)))))
    }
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
