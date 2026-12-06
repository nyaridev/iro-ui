# ADR-0033: One version and one tag for both libraries, and Rust apps install from it

**Status:** Accepted (replaces ADR-0023's separate versions and `rust-v*` tags)
**Date:** 2026-12-06

## Context

R9 makes the Rust library's first release. ADR-0023 gave each library its own version and the Rust library its own
`rust-v*` tags, and nothing says how a Rust app gets the crate. The workspace sets `publish = false`. The web library
installs from a release tag on GitHub, never from a path (ADR-0006, ADR-0023), and Nari's projects take a released
copy of a framework, never a link into its folder. Nari wants iro-ui to have one version: the web library's next
release is `2.0.0`, so the Rust library starts there too.

## Decision

- **One version for both libraries.** `web/package.json` and `rust/Cargo.toml`'s `[workspace.package]` always hold
  the same version, and a release tags `vX.Y.Z` on a commit where both are ready. Each library keeps its own
  `CHANGELOG.md`; a release that leaves one library unchanged says so in its changelog.
- **Semver over both public surfaces:** a breaking change in either library makes a major for both.
- **A Rust app names the tag in a git dependency:**
  `iro-ui = { git = "https://github.com/nyaridev/iro-ui", tag = "v2.0.0" }`. Cargo finds the crate under
  `rust/iro-ui/` and builds it from the tag's files: the design export, icons and fonts are all inside the crate.
  Tags before `v2.0.0` hold no Rust library.
- **Not on crates.io.** The workspace keeps `publish = false`.
- **Tags only.** `main` between releases isn't a supported install, as on the web.
- **The app's Rust is at least the crate's `rust-version`** (1.100). Apps pin it in their own `rust-toolchain.toml`,
  since `rust/rust-toolchain.toml` doesn't reach them.

## Options considered

- **Separate versions and tags (ADR-0023):** each library releases on its own, but the same number means different
  things in each, and an app using both has to match two versions. Replaced by Nari.
- **Separate tags kept at the same number:** two tags per release for one version. No gain over one tag.
- **crates.io:** the usual way for Rust, and `cargo add` works. But publishing is public and permanent, a gpui-kit
  pin before 1.0 makes breaks likely, and no app outside Nari's uses it yet. Left for later.
- **A path dependency on this repo:** ties an app to this PC's folders. Rejected.
- **Copying the crate into each app:** every fix is copied by hand. Rejected.

## Consequences

- **Easier:** one number says which web and Rust libraries go together; one tag, one release, nothing to publish.
- **Harder:** a release waits until both libraries pass their checks. A gpui-kit update that breaks the Rust API is a
  major for the web library too, with no web change. `cargo update` can't find newer versions by itself: an app
  changes the tag. The first build clones the repo, the web library included.
- **Rules:** `.claude/rules/architecture/overview.md` → Versions; `AGENTS.md` → Releasing; `docs/adopting-rust.md`.
