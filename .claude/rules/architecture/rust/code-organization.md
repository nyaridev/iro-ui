---
paths:
  - "rust/**/*.rs"
---

# Rust code organization

## Size

- Up to 1000 lines: fine. 1001–1200: split when there's a clear seam, otherwise say why it stays whole. Over 1200:
  always split. The size test in `check.ps1` enforces it.
- Before adding to a file over 1000 lines, split it first or put the new code in its own file.

## One job per file

- One component or helper per file, named for what it does. `lib.rs` and `mod.rs` only declare and re-export.

## Section order

Header (`//!`, 1–3 lines on what the file is for) → Dependencies (`use`) → Constants → Types → Private helpers →
Public API → Tests (`#[cfg(test)] mod tests`). Leave out sections a file doesn't need; files under about 40 lines may
skip dividers.

```rust
// ── Public API ────────────────────────────
```

## Comments and naming

- Comment why, not what, in one line. Every public item gets a one-line `///` doc comment.
- No commented-out code, no stray `println!` or `dbg!`.
- `cargo fmt` formats; `cargo clippy -- --deny warnings` passes.
