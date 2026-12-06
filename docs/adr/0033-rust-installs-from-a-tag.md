# ADR-0033: Rust apps install iro-ui from a `rust-v*` tag

**Status:** Proposed
**Date:** 2026-12-06

## Context

R9 makes the Rust library's first release, and ADR-0023 and ADR-0024 don't say how an app gets it. The workspace
sets `publish = false`. The web library installs from a release tag on GitHub, never from a path (ADR-0006, ADR-0023),
and Nari's projects take a released copy of a framework, never a link into its folder.

## Decision

- **An app names the tag in a git dependency:**
  `iro-ui = { git = "https://github.com/nyaridev/iro-ui", tag = "rust-v0.1.0" }`. Cargo finds the crate under
  `rust/iro-ui/` and builds it from the tag's files: the design export, icons and fonts are all inside the crate.
- **Not on crates.io.** The workspace keeps `publish = false`.
- **Tags only.** `main` between releases isn't a supported install, as on the web.
- **The app's Rust is at least the crate's `rust-version`** (1.100). Apps pin it in their own `rust-toolchain.toml`,
  since `rust/rust-toolchain.toml` doesn't reach them.

## Options considered

- **crates.io:** the usual way for Rust, and `cargo add` works. But publishing is public and permanent, a gpui-kit
  pin before 1.0 makes every release a likely break, and no app outside Nari's uses it yet. Left for later.
- **A path dependency on this repo:** ties an app to this PC's folders. Rejected.
- **Copying the crate into each app:** every fix is copied by hand. Rejected.

## Consequences

- **Easier:** one place to release from (a tag), the same as the web; nothing to publish or sign in to.
- **Harder:** `cargo update` can't find newer versions by itself: an app changes the tag. The first build clones
  the repo, the web library included.
- **Rules:** `AGENTS.md` → Releasing; `docs/adopting-rust.md`.
