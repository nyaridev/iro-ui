//! The prompt syntax's tokenizer (A1111 and ComfyUI conventions), from `web/src/components/syntax-text/tokenize.ts`:
//!   (tag)  ((tag))  (tag:1.3)    emphasis, or an explicit weight
//!   [tag]                        de-emphasis
//!   \( \) \[ \]                  literal brackets
//!   <lora:name>  <lora:name:0.8> a LoRA, with an optional strength
//!   __path/name__                a wildcard
//!   {red|blue}                   one of the options, picked per image
//!   BREAK                        a new 75-token chunk
//! Unbalanced brackets and malformed LoRA tags come back as `Invalid`, with a message. Offsets are UTF-8 bytes; every
//! mark the syntax looks for is ASCII, so the web's patterns are scanned byte by byte here.

/// What a stretch of the prompt is.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Kind {
    Paren,
    Bracket,
    Weight,
    Lora,
    LoraName,
    LoraStrength,
    Wildcard,
    Choice,
    Break,
    Escape,
    Invalid,
}

impl Kind {
    /// The class it draws with (`syntax-text.css`).
    pub fn class(self) -> &'static str {
        match self {
            Kind::Paren => "iro-syntax-paren",
            Kind::Bracket => "iro-syntax-bracket",
            Kind::Weight => "iro-syntax-weight",
            Kind::Lora => "iro-syntax-lora",
            Kind::LoraName => "iro-syntax-lora-name",
            Kind::LoraStrength => "iro-syntax-lora-strength",
            Kind::Wildcard => "iro-syntax-wildcard",
            Kind::Choice => "iro-syntax-choice",
            Kind::Break => "iro-syntax-break",
            Kind::Escape => "iro-syntax-escape",
            Kind::Invalid => "iro-syntax-invalid",
        }
    }
}

#[derive(Clone, Debug, PartialEq)]
pub struct Token {
    pub from: usize,
    pub to: usize,
    pub kind: Kind,
    /// Nesting depth for parens and brackets (1-based); 0 for the rest.
    pub depth: usize,
    pub message: Option<String>,
}

impl Token {
    fn new(from: usize, to: usize, kind: Kind) -> Token {
        Token {
            from,
            to,
            kind,
            depth: 0,
            message: None,
        }
    }

    fn invalid(from: usize, to: usize, message: impl Into<String>) -> Token {
        Token {
            message: Some(message.into()),
            ..Token::new(from, to, Kind::Invalid)
        }
    }

    /// Its classes (`classes.ts`): `iro-syntax-<kind>`, and a paren's depth up to 3.
    pub fn classes(&self) -> Vec<&'static str> {
        let mut names = vec!["span", self.kind.class()];
        if self.kind == Kind::Paren {
            names.push(["iro-syntax-d1", "iro-syntax-d2", "iro-syntax-d3"][self.depth.clamp(1, 3) - 1]);
        }
        names
    }
}

fn is_lora(b: &[u8], i: usize) -> bool {
    b.len() >= i + 6 && b[i..i + 6].eq_ignore_ascii_case(b"<lora:")
}

/// The end of a number at the start of `s` (`[+-]?(\d+\.?\d*|\.\d+)`), after leading white space.
fn number_end(s: &str) -> Option<usize> {
    let b = s.as_bytes();
    let mut i = s.len() - s.trim_start().len();
    if i < b.len() && (b[i] == b'+' || b[i] == b'-') {
        i += 1;
    }
    let digits = |mut i: usize| {
        while i < b.len() && b[i].is_ascii_digit() {
            i += 1;
        }
        i
    };
    if i < b.len() && b[i].is_ascii_digit() {
        i = digits(i);
        if i < b.len() && b[i] == b'.' {
            i = digits(i + 1);
        }
        Some(i)
    } else if i + 1 < b.len() && b[i] == b'.' && b[i + 1].is_ascii_digit() {
        Some(digits(i + 1))
    } else {
        None
    }
}

/// A LoRA strength: a number, maybe followed by `:` and anything.
fn is_strength(s: &str) -> bool {
    number_end(s).is_some_and(|end| {
        let rest = s[end..].trim_start();
        rest.is_empty() || rest.starts_with(':')
    })
}

/// Where a group's `:1.2` weight starts in `inner` (`WEIGHT_TAIL`); also `.5`, `+1.2` and `1.`.
pub fn weight_tail(inner: &str) -> Option<usize> {
    inner.match_indices(':').map(|(at, _)| at).find(|&at| {
        let rest = &inner[at + 1..];
        number_end(rest).is_some_and(|end| rest[end..].trim().is_empty())
    })
}

/// Every token in a prompt, sorted by where it starts (outer before inner).
pub fn tokenize(text: &str) -> Vec<Token> {
    let b = text.as_bytes();
    let n = b.len();
    let mut tokens = Vec::new();
    let mut covered = vec![false; n];
    let cover = |covered: &mut [bool], from: usize, to: usize| covered[from..to].fill(true);

    // An escaped bracket, or an escaped backslash (so in "\\(" the bracket is real).
    let mut i = 0;
    while i + 1 < n {
        if b[i] == b'\\' && matches!(b[i + 1], b'\\' | b'(' | b')' | b'[' | b']') {
            tokens.push(Token::new(i, i + 2, Kind::Escape));
            cover(&mut covered, i, i + 2);
            i += 2;
        } else {
            i += 1;
        }
    }
    // A LoRA tag stays on one line: one left open must not swallow the lines after it.
    let stop = |i: usize, set: &[u8]| (i..n).find(|&j| set.contains(&b[j])).unwrap_or(n);
    let mut i = 0;
    while i < n {
        if !is_lora(b, i) {
            i += 1;
            continue;
        }
        let name_from = i + 6;
        let name_to = stop(name_from, b":>\n");
        let (strength, to) = match b.get(name_to) {
            Some(b'>') => (None, name_to + 1),
            Some(b':') => {
                let s_to = stop(name_to + 1, b">\n");
                match b.get(s_to) {
                    Some(b'>') => (Some(&text[name_to + 1..s_to]), s_to + 1),
                    _ => {
                        i += 1;
                        continue;
                    }
                }
            }
            _ => {
                i += 1;
                continue;
            }
        };
        let name = &text[name_from..name_to];
        if name.trim().is_empty() {
            tokens.push(Token::invalid(i, to, "LoRA tag has no name"));
        } else if strength.is_some_and(|s| !is_strength(s)) {
            tokens.push(Token::invalid(i, to, "LoRA strength must be a number"));
        } else {
            tokens.push(Token::new(i, to, Kind::Lora));
            tokens.push(Token::new(name_from, name_to, Kind::LoraName));
            if let Some(s) = strength {
                tokens.push(Token::new(name_to + 1, name_to + 1 + s.len(), Kind::LoraStrength));
            }
        }
        cover(&mut covered, i, to);
        i = to;
    }
    let mut i = 0;
    while i < n {
        if !is_lora(b, i) {
            i += 1;
            continue;
        }
        let to = stop(i + 6, b">\n");
        if b.get(to) == Some(&b'>') {
            i += 1;
            continue;
        }
        if !covered[i] {
            tokens.push(Token::invalid(i, to, "LoRA tag is missing its closing >"));
            cover(&mut covered, i, to);
        }
        i = to;
    }
    // `__x__`: no white space inside, and not starting with another underscore.
    let mut i = 0;
    while i + 1 < n {
        let first = (b[i] == b'_' && b[i + 1] == b'_')
            .then(|| text[i + 2..].chars().next())
            .flatten()
            .filter(|c| !c.is_whitespace() && *c != '_');
        let Some(first) = first else {
            i += 1;
            continue;
        };
        let mut p = i + 2 + first.len_utf8();
        let end = loop {
            if text[p..].starts_with("__") {
                break Some(p + 2);
            }
            match text[p..].chars().next() {
                Some(c) if !c.is_whitespace() => p += c.len_utf8(),
                _ => break None,
            }
        };
        match end {
            Some(to) => {
                if !covered[i] {
                    tokens.push(Token::new(i, to, Kind::Wildcard));
                    cover(&mut covered, i, to);
                }
                i = to;
            }
            None => i += 1,
        }
    }
    // An innermost {…|…} group: the braces and bars are marked; what's inside keeps its syntax.
    let mut i = 0;
    while i < n {
        if b[i] != b'{' {
            i += 1;
            continue;
        }
        let close = stop(i + 1, b"{}");
        if b.get(close) != Some(&b'}') || !b[i + 1..close].contains(&b'|') {
            i += 1;
            continue;
        }
        if !covered[i] {
            for j in i..=close {
                if !covered[j] && matches!(b[j], b'{' | b'}' | b'|') {
                    tokens.push(Token::new(j, j + 1, Kind::Choice));
                    covered[j] = true;
                }
            }
        }
        i = close + 1;
    }
    // `BREAK` as a word of its own.
    let word = |j: usize| b.get(j).is_some_and(|c| c.is_ascii_alphanumeric() || *c == b'_');
    let mut i = 0;
    while i + 5 <= n {
        if &b[i..i + 5] == b"BREAK" && (i == 0 || !word(i - 1)) && !word(i + 5) {
            if !covered[i] {
                tokens.push(Token::new(i, i + 5, Kind::Break));
                cover(&mut covered, i, i + 5);
            }
            i += 5;
        } else {
            i += 1;
        }
    }

    // Bracket matching on what's left.
    let mut stack: Vec<(u8, usize)> = Vec::new();
    for i in 0..n {
        if covered[i] {
            continue;
        }
        match b[i] {
            ch @ (b'(' | b'[') => stack.push((ch, i)),
            ch @ (b')' | b']') => {
                let want = if ch == b')' { b'(' } else { b'[' };
                match stack.last() {
                    Some(&(top, at)) if top == want => {
                        stack.pop();
                        let depth = stack.iter().filter(|(c, _)| *c == want).count() + 1;
                        let kind = if want == b'(' { Kind::Paren } else { Kind::Bracket };
                        tokens.push(Token {
                            depth,
                            ..Token::new(at, at + 1, kind)
                        });
                        tokens.push(Token {
                            depth,
                            ..Token::new(i, i + 1, kind)
                        });
                        if want == b'(' {
                            let inner = &text[at + 1..i];
                            if let Some(w) = weight_tail(inner) {
                                tokens.push(Token::new(at + 1 + w, i, Kind::Weight));
                            }
                        }
                    }
                    _ => tokens.push(Token::invalid(i, i + 1, format!("Unmatched \"{}\"", ch as char))),
                }
            }
            _ => {}
        }
    }
    for (ch, at) in stack {
        tokens.push(Token::invalid(
            at,
            at + 1,
            format!("\"{}\" is never closed", ch as char),
        ));
    }

    tokens.sort_by(|a, b| a.from.cmp(&b.from).then(b.to.cmp(&a.to)));
    tokens
}

#[cfg(test)]
mod tests {
    use super::*;

    fn kinds(text: &str) -> Vec<String> {
        tokenize(text)
            .iter()
            .map(|t| format!("{}:{}", &t.kind.class()[11..], &text[t.from..t.to]))
            .collect()
    }

    // The web's `tokenize.test.ts`, case for case.
    #[test]
    fn reads_the_prompt_syntax() {
        assert_eq!(kinds("(silver hair:1.2)"), ["paren:(", "weight::1.2", "paren:)"]);
        let depths: Vec<usize> = tokenize("((a))")
            .iter()
            .filter(|t| t.kind == Kind::Paren)
            .map(|t| t.depth)
            .collect();
        assert_eq!(depths, [1, 2, 2, 1]);
        assert_eq!(
            kinds("<lora:detail:0.8>"),
            ["lora:<lora:detail:0.8>", "lora-name:detail", "lora-strength:0.8"]
        );
        assert_eq!(kinds("<lora:detail>"), ["lora:<lora:detail>", "lora-name:detail"]);
        assert_eq!(kinds("<lora::1>")[0], "invalid:<lora::1>");
        assert_eq!(kinds("x <lora:oops")[0], "invalid:<lora:oops");
        assert_eq!(kinds("<lora:a:abc>")[0], "invalid:<lora:a:abc>");
        assert_eq!(
            kinds("__outfits/fantasy__ BREAK x"),
            ["wildcard:__outfits/fantasy__", "break:BREAK"]
        );
        assert_eq!(kinds("\\(cinematic\\)"), ["escape:\\(", "escape:\\)"]);
        assert_eq!(kinds("a\\\\(cat)"), ["escape:\\\\", "paren:(", "paren:)"]);
        assert_eq!(kinds("a) (b"), ["invalid:)", "invalid:("]);
        assert_eq!(kinds("[a)"), ["invalid:[", "invalid:)"]);
        assert_eq!(
            kinds("<lora:x\nb, (c:1.2)"),
            ["invalid:<lora:x", "paren:(", "weight::1.2", "paren:)"]
        );
        assert_eq!(
            kinds("<lora:x\n<lora:y:1>"),
            ["invalid:<lora:x", "lora:<lora:y:1>", "lora-name:y", "lora-strength:1"]
        );
        assert!(!kinds("<lora:name(v2):1>").iter().any(|k| k.starts_with("paren")));
        assert_eq!(kinds("{red|blue}"), ["choice:{", "choice:|", "choice:}"]);
    }
}
