# ADR-0024: The Rust library draws on gpui-base, with gpui pinned through gpui-kit

**Status:** Accepted (one dependency more: ADR-0027)
**Date:** 2026-12-06

## Context

The Rust library should feel native in standalone Rust apps and look like the web library in every style. GPUI (Zed's
GPU UI framework) renders natively on Windows, macOS and Linux, but its crates.io release (0.2.2) is a year old.
Longbridge's gpui-kit publishes pinned GPUI snapshots (`gpui-pre`) with three layers on top: **gpui-base**, unstyled
behavior (its own docs call it GPUI's Base UI), **gpui-component**, a styled library, and gpui-shell. The R0 spike
(gpui-kit 0.12, `gpui-pre` 0.3.15) showed on this PC: a window that is never shown can be drawn into an image;
gpui-base's Input takes typing, keys and set_value in a headless test; a gpui-base Checkbox reports its role, name
and checked state; AccessKit is wired into gpui on Windows. The pin needs a newer Rust than 1.97.

## Decision

- **Behavior from gpui-base, drawing by iro-ui**, as ADR-0003 does on the web: every component wraps a gpui-base
  control (Button, Checkbox, Switch, Input, Select, Dialog…) and draws it only from iro's tokens (ADR-0025).
  gpui-component isn't used.
- **One dependency:** `gpui-kit` with default features off and `gpui-pre` on. iro-ui re-exports `gpui_kit`, so an app
  takes GPUI from iro-ui and can't mix two GPUI versions. Moving to a new gpui-kit is its own change, with the Lab
  captures compared before and after.
- **Rust 1.100.1** is pinned in `rust/rust-toolchain.toml`, beside the PC's default toolchain.
- **Crates:** `rust/iro-ui/` (the library: `tokens/`, `root/` with the `Iro` global for style, theme, accent, motion
  and contrast, `components/`, `icons/`, `fonts/`, `design/` exported) and `rust/iro-lab/` (the Lab app, and a capture
  mode for checks).
- **Capturing without a window on screen:** open the window hidden, resize it once (a hidden window keeps a 1×1 px
  target), draw a frame by hand through the untyped window update, then `render_to_image()`. That needs gpui's
  `test-support` feature, so it lives only in tests and the Lab's capture mode, never in the library's own features.
- **Left out for now:** effects (custom shaders), charts, tables, chat, and side-by-side looks in one window (a GPUI
  global can't change per column; the Rust Lab shows one look at a time).

## Options considered

- **gpui-component, themed from iro's tokens:** its look is its own; kon and sumi need more than colors.
- **Upstream gpui from Zed's repo by commit:** no unstyled behavior layer; every focus, keyboard and accessibility
  detail would be built by hand.
- **Another Rust UI toolkit (egui, Iced, Slint):** not what Nari asked for.

## Consequences

- **Easier:** focus, keyboard, accessibility and text editing come tested; iro-ui owns only the look.
- **Harder:** one vendor, released weekly, before 1.0; a gpui-kit update can break the build. gpui-base doesn't style
  `hover` while disabled, so components guard it with `when(!disabled, ..)`.
- **Later:** a new component is a file in `components/` over its gpui-base control; a new style comes from the web
  export with no Rust change.
- **Rules:** `.claude/rules/architecture/rust/modules.md`, `rust/components.md`.
