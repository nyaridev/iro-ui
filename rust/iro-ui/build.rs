//! Turns `design/tokens.json` (exported from the web CSS, ADR-0025) into the `Tokens` struct, and fails the build when
//! the file is incomplete: a contract name with no value in a style, an unknown name or kind.

// ── Dependencies ──────────────────────────
use std::fmt::Write as _;
use std::path::PathBuf;

use serde_json::{Map, Value};

// ── Constants ─────────────────────────────
const DESIGN: &str = "design/tokens.json";
/// Each kind the export writes: the Rust type it becomes, its reader in `src/tokens/value.rs`, its `TokenValue`, and
/// whether that borrows the field.
const KINDS: &[(&str, &str, &str, &str, bool)] = &[
    ("color", "Hsla", "color", "Color", false),
    ("paint", "Paint", "paint", "Paint", true),
    ("shadow", "Vec<BoxShadow>", "shadow", "Shadow", true),
    ("length", "Pixels", "length", "Length", false),
    ("em-length", "EmLength", "em_length", "EmLength", false),
    ("percent", "f32", "percent", "Percent", false),
    ("number", "f32", "number", "Number", false),
    ("edges", "Edges<Pixels>", "edges", "Edges", true),
    ("size", "Measure", "measure", "Measure", true),
    ("duration", "Duration", "duration", "Duration", false),
    ("easing", "Easing", "easing", "Easing", true),
    ("text", "SharedString", "text", "Text", true),
];
/// Reserved words a field name may not be as is; `crate`, `self`, `super` and `Self` can't even be raw identifiers.
const KEYWORDS: &[&str] = &[
    "abstract", "as", "async", "await", "become", "box", "break", "const", "continue", "do", "dyn",
    "else", "enum", "extern", "false", "final", "fn", "for", "gen", "if", "impl", "in", "let",
    "loop", "macro", "match", "mod", "move", "mut", "override", "priv", "pub", "ref", "return",
    "static", "struct", "trait", "true", "try", "type", "typeof", "unsafe", "unsized", "use",
    "virtual", "where", "while", "yield",
];
const NOT_RAW: &[&str] = &["crate", "self", "super", "Self"];

// ── Private helpers ───────────────────────
fn fail(message: String) -> ! {
    panic!("{DESIGN}: {message}. Rerun `pnpm export:design` in web/ (ADR-0025).");
}

fn object<'a>(value: &'a Value, what: &str) -> &'a Map<String, Value> {
    value
        .as_object()
        .unwrap_or_else(|| fail(format!("{what} isn't an object")))
}

fn field_name(name: &str) -> String {
    if !name.starts_with(|c: char| c.is_ascii_lowercase())
        || !name
            .chars()
            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
    {
        fail(format!("`{name}` isn't a kebab-case name"));
    }
    let snake = name.replace('-', "_");
    if NOT_RAW.contains(&snake.as_str()) {
        fail(format!("`{name}` can't be a Rust field name"));
    }
    if KEYWORDS.contains(&snake.as_str()) {
        format!("r#{snake}")
    } else {
        snake
    }
}

/// Every name in `values` must be in the contract.
fn check_known(values: &Map<String, Value>, known: &[&str], what: &str) {
    if let Some(name) = values.keys().find(|name| !known.contains(&name.as_str())) {
        fail(format!("{what} sets `{name}`, which isn't in the contract"));
    }
}

// ── Entry point ───────────────────────────
fn main() {
    println!("cargo:rerun-if-changed={DESIGN}");
    let text = std::fs::read_to_string(DESIGN).unwrap_or_else(|e| fail(e.to_string()));
    let design: Value = serde_json::from_str(&text).unwrap_or_else(|e| fail(e.to_string()));
    let contract = design["contract"]
        .as_array()
        .unwrap_or_else(|| fail("no contract".into()));

    let mut fields = String::new();
    let mut reads = String::new();
    let mut each = String::new();
    let mut names = Vec::new();
    for token in contract {
        let [name, group, description, kind] =
            ["name", "group", "description", "kind"].map(|key| {
                token[key]
                    .as_str()
                    .unwrap_or_else(|| fail(format!("a token has no {key}")))
            });
        let (_, ty, reader, variant, borrowed) = KINDS
            .iter()
            .find(|(each, ..)| *each == kind)
            .unwrap_or_else(|| {
                fail(format!(
                    "`{name}` has the kind `{kind}`, which the Rust library can't read yet"
                ))
            });
        let field = field_name(name);
        let doc = format!("{description} (`--iro-{name}`, {group}).");
        writeln!(fields, "    #[doc = {doc:?}]\n    pub {field}: {ty},").unwrap();
        writeln!(
            reads,
            "            {field}: value::{reader}(get, {name:?}),"
        )
        .unwrap();
        let borrow = if *borrowed { "&" } else { "" };
        writeln!(
            each,
            "            Token {{ name: {name:?}, group: {group:?}, description: {description:?}, \
             value: TokenValue::{variant}({borrow}self.{field}) }},"
        )
        .unwrap();
        names.push(name);
    }

    for style in design["styles"]
        .as_array()
        .unwrap_or_else(|| fail("no styles".into()))
    {
        let style_name = style["name"]
            .as_str()
            .unwrap_or_else(|| fail("a style has no name".into()));
        let base = object(&style["base"], &format!("{style_name}'s base"));
        if let Some(name) = names.iter().find(|name| !base.contains_key(**name)) {
            fail(format!("{style_name} has no value for `{name}`"));
        }
        check_known(base, &names, &format!("{style_name}'s base"));
        for section in ["looks", "motions"] {
            for (key, values) in object(&style[section], &format!("{style_name}'s {section}")) {
                check_known(object(values, key), &names, &format!("{style_name} {key}"));
            }
        }
    }

    let code = format!(
        "/// Every design token of one look, named as in the contract (`--iro-surface-2` is `surface_2`).\n\
         #[derive(Clone, Debug, PartialEq)]\n\
         pub struct Tokens {{\n{fields}}}\n\n\
         impl Tokens {{\n\
         \x20   /// Reads every token through `get`, which finds a token's value in the look.\n\
         \x20   pub(crate) fn read(get: value::Get) -> Self {{\n\
         \x20       Self {{\n{reads}        }}\n\
         \x20   }}\n\n\
         \x20   /// Every token with its contract entry, in the contract's order.\n\
         \x20   pub fn each(&self) -> Vec<Token<'_>> {{\n\
         \x20       vec![\n{each}        ]\n\
         \x20   }}\n\
         }}\n"
    );
    let out = PathBuf::from(std::env::var("OUT_DIR").unwrap()).join("tokens.rs");
    std::fs::write(out, code).unwrap();
}
