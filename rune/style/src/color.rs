//! CSS colors after `var()` substitution: hex, `rgb()`, `hsl()`, names and `color-mix()` in `srgb` or `oklab`,
//! mixed with premultiplied alpha as browsers do.

use crate::value::{call, number, split};

/// A color in gamma-encoded sRGB, channels and straight alpha from 0 to 1, as CSS writes it.
#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Rgba {
    pub r: f32,
    pub g: f32,
    pub b: f32,
    pub a: f32,
}

impl Rgba {
    pub const TRANSPARENT: Rgba = Rgba {
        r: 0.0,
        g: 0.0,
        b: 0.0,
        a: 0.0,
    };

    pub const fn new(r: f32, g: f32, b: f32, a: f32) -> Rgba {
        Rgba { r, g, b, a }
    }

    /// As `#rrggbb` or `#rrggbbaa`.
    pub fn hex(self) -> String {
        let c = |v: f32| (v.clamp(0.0, 1.0) * 255.0).round() as u8;
        let base = format!("#{:02x}{:02x}{:02x}", c(self.r), c(self.g), c(self.b));
        if self.a < 1.0 {
            format!("{base}{:02x}", c(self.a))
        } else {
            base
        }
    }

    /// This color painted over `under`, as a browser composites them (in sRGB, source over).
    pub fn over(self, under: Rgba) -> Rgba {
        let a = self.a + under.a * (1.0 - self.a);
        if a <= 0.0 {
            return Rgba::TRANSPARENT;
        }
        let ch = |top: f32, low: f32| (top * self.a + low * under.a * (1.0 - self.a)) / a;
        Rgba::new(ch(self.r, under.r), ch(self.g, under.g), ch(self.b, under.b), a)
    }
}

// ── Spaces ────────────────────────────────

fn to_linear(c: f32) -> f32 {
    if c <= 0.04045 {
        c / 12.92
    } else {
        ((c + 0.055) / 1.055).powf(2.4)
    }
}

fn from_linear(c: f32) -> f32 {
    if c <= 0.003_130_8 {
        c * 12.92
    } else {
        1.055 * c.powf(1.0 / 2.4) - 0.055
    }
}

fn to_oklab(c: Rgba) -> [f32; 3] {
    let (r, g, b) = (to_linear(c.r), to_linear(c.g), to_linear(c.b));
    let l = (0.412_221_46 * r + 0.536_332_55 * g + 0.051_445_995 * b).cbrt();
    let m = (0.211_903_5 * r + 0.680_699_5 * g + 0.107_396_96 * b).cbrt();
    let s = (0.088_302_46 * r + 0.281_718_85 * g + 0.629_978_7 * b).cbrt();
    [
        0.210_454_26 * l + 0.793_617_8 * m - 0.004_072_047 * s,
        1.977_998_5 * l - 2.428_592_2 * m + 0.450_593_7 * s,
        0.025_904_037 * l + 0.782_771_77 * m - 0.808_675_77 * s,
    ]
}

fn from_oklab([ll, aa, bb]: [f32; 3], a: f32) -> Rgba {
    let l = (ll + 0.396_337_78 * aa + 0.215_803_76 * bb).powi(3);
    let m = (ll - 0.105_561_346 * aa - 0.063_854_17 * bb).powi(3);
    let s = (ll - 0.089_484_18 * aa - 1.291_485_5 * bb).powi(3);
    let r = 4.076_741_7 * l - 3.307_711_6 * m + 0.230_969_94 * s;
    let g = -1.268_438 * l + 2.609_757_4 * m - 0.341_319_38 * s;
    let b = -0.004_196_086_3 * l - 0.703_418_6 * m + 1.707_614_7 * s;
    let enc = |v: f32| from_linear(v).clamp(0.0, 1.0);
    Rgba {
        r: enc(r),
        g: enc(g),
        b: enc(b),
        a,
    }
}

fn hsl(h: f32, s: f32, l: f32, a: f32) -> Rgba {
    let h = h.rem_euclid(360.0);
    let f = |n: f32| {
        let k = (n + h / 30.0) % 12.0;
        l - s * l.min(1.0 - l) * (k - 3.0).min(9.0 - k).clamp(-1.0, 1.0)
    };
    Rgba {
        r: f(0.0),
        g: f(8.0),
        b: f(4.0),
        a,
    }
}

// ── Parsing ───────────────────────────────

fn hex(s: &str) -> Option<Rgba> {
    let h = s.strip_prefix('#')?;
    let digit = |i: usize, w: usize| {
        u8::from_str_radix(h.get(i..i + w)?, 16).ok().map(|v| {
            let v = f32::from(v);
            if w == 1 { v * 17.0 / 255.0 } else { v / 255.0 }
        })
    };
    let (w, n) = match h.len() {
        3 | 4 => (1, h.len()),
        6 | 8 => (2, h.len() / 2),
        _ => return None,
    };
    let ch = |i: usize| digit(i * w, w);
    Some(Rgba {
        r: ch(0)?,
        g: ch(1)?,
        b: ch(2)?,
        a: if n == 4 { ch(3)? } else { 1.0 },
    })
}

/// A channel or alpha: a number over `scale`, or a percentage.
fn channel(s: &str, scale: f32) -> Option<f32> {
    let s = s.trim();
    if let Some(p) = s.strip_suffix('%') {
        return Some(p.trim().parse::<f32>().ok()? / 100.0);
    }
    number(s).map(|v| v / scale)
}

/// `rgb(1 2 3 / 0.5)` or `rgb(1, 2, 3, 0.5)` as its parts.
fn components(args: &str) -> Vec<&str> {
    let comma = split(args, Some(','));
    if comma.len() > 1 {
        return comma;
    }
    let mut out = Vec::new();
    for (i, part) in split(args, Some('/')).into_iter().enumerate() {
        if i == 0 {
            out.extend(split(part, None))
        } else {
            out.push(part)
        }
    }
    out
}

/// `color-mix(in space, a [p%], b [q%])`.
fn mix(args: &str, current: Rgba) -> Option<Rgba> {
    let parts = split(args, Some(','));
    if parts.len() != 3 {
        return None;
    }
    let space = parts[0].strip_prefix("in")?.trim();
    // A weight is a percentage, written out or worked out (`calc(8% * 1.6)`).
    let weight = |x: &str| {
        crate::value::dim(x)
            .filter(|d| d.pct != 0.0 || x.trim() == "0%")
            .map(|d| d.pct / 100.0)
    };
    let side = |p: &str| -> Option<(Rgba, Option<f32>)> {
        let w = split(p, None);
        let pct = w.iter().find_map(|x| weight(x));
        let col: Vec<&str> = w.into_iter().filter(|x| weight(x).is_none()).collect();
        Some((color(&col.join(" "), current)?, pct))
    };
    let (c1, p1) = side(parts[1])?;
    let (c2, p2) = side(parts[2])?;
    let (mut w1, mut w2) = match (p1, p2) {
        (None, None) => (0.5, 0.5),
        (Some(a), None) => (a, 1.0 - a),
        (None, Some(b)) => (1.0 - b, b),
        (Some(a), Some(b)) => (a, b),
    };
    let sum = w1 + w2;
    if sum <= 0.0 {
        return None;
    }
    // Weights under 100 % fade the result; over 100 % they are scaled back (CSS Color 5).
    let fade = sum.min(1.0);
    w1 /= sum;
    w2 /= sum;
    let a = c1.a * w1 + c2.a * w2;
    let lanes = |c: Rgba| -> [f32; 3] {
        match space {
            "oklab" => to_oklab(c),
            _ => [c.r, c.g, c.b],
        }
    };
    let (l1, l2) = (lanes(c1), lanes(c2));
    // Premultiplied: a fade toward transparent keeps its hue.
    let m: [f32; 3] = std::array::from_fn(|i| {
        if a > 0.0 {
            (l1[i] * c1.a * w1 + l2[i] * c2.a * w2) / a
        } else {
            0.0
        }
    });
    let out = match space {
        "oklab" => from_oklab(m, a),
        "srgb" => Rgba {
            r: m[0],
            g: m[1],
            b: m[2],
            a,
        },
        _ => return None,
    };
    Some(Rgba { a: out.a * fade, ..out })
}

/// A color, with `currentColor` as `current`.
pub fn color(s: &str, current: Rgba) -> Option<Rgba> {
    let s = s.trim();
    if s.starts_with('#') {
        return hex(s);
    }
    let named = match s.to_ascii_lowercase().as_str() {
        "transparent" => Some(Rgba::TRANSPARENT),
        "currentcolor" => Some(current),
        "white" => Some(Rgba::new(1.0, 1.0, 1.0, 1.0)),
        "black" => Some(Rgba::new(0.0, 0.0, 0.0, 1.0)),
        _ => None,
    };
    if named.is_some() {
        return named;
    }
    let (name, args) = call(s)?;
    match name {
        "rgb" | "rgba" => {
            let p = components(args);
            Some(Rgba {
                r: channel(p.first()?, 255.0)?,
                g: channel(p.get(1)?, 255.0)?,
                b: channel(p.get(2)?, 255.0)?,
                a: p.get(3).map_or(Some(1.0), |a| channel(a, 1.0))?,
            })
        }
        "hsl" | "hsla" => {
            let p = components(args);
            let h = number(p.first()?.trim_end_matches("deg"))?;
            Some(hsl(
                h,
                channel(p.get(1)?, 100.0)?,
                channel(p.get(2)?, 100.0)?,
                p.get(3).map_or(Some(1.0), |a| channel(a, 1.0))?,
            ))
        }
        "color-mix" => mix(args, current),
        _ => None,
    }
}

#[cfg(test)]
#[path = "color_tests.rs"]
mod tests;
