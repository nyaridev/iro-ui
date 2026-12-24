# ADR-0004: Releases are tags that carry their build, and the version stays 1.x

**Status:** Accepted
**Date:** 2026-12-24

## Context

Several apps depend on iro-ui, each updating when it suits that app. An update must never break an app without
saying so: not its code (renamed props or exports) and not its look (a token renamed or a style changed by accident).
The workspace rule for frameworks: releases are `v*` git tags, and projects use a released version, never a path link
into `frameworks/`.

A package installed from git can't build itself on install: pnpm runs its scripts only when the app lists it in
`allowBuilds` with the exact commit hash, and the build would download iro-ui's dev tools into every app.

Nari wants iro-ui to stay at 1: a new first number would announce a different library each time a style or a name
goes, while it's still one library finding its shape.

## Decision

- **Public surface:** the exports of `src/index.ts`, `src/effects/index.ts`, `src/icons/index.ts` and
  `src/editor/index.ts` and their props, every `--iro-*` name, the `data-iro-*` attributes and their values, and the
  entry paths (`iro-ui/effects`, `iro-ui/icons`, `iro-ui/editor`, `iro-ui/styles/*`). Class names and files are
  internal.
- **The version stays 1.x.** A patch fixes. A minor adds or changes: a component, a prop, a token, a theme, an accent,
  an intended look change. A minor may also remove or rename; that changelog line starts with `Breaking:` and says
  how apps update.
- **Deprecate before removing:** a renamed prop or export keeps the old name as an alias for at least one minor (with
  a development-only console warning); a renamed token keeps `--iro-old: var(--iro-new)`.
- **Apps install a tag:** `pnpm add "github:nyaridev/iro-ui#v1.0.0&path:/web"`, and update by changing it. `main`
  between releases isn't a supported install.
- **Tags carry the build.** `dist/` is tracked in git and rebuilt only when releasing: a release commit holds the
  source and its build, and the tag points at it. There is no `prepare` script. Style CSS (`iro-ui/styles/*`,
  `iro-ui/tailwind.css`) is served from `src/`; it has no build step.
- **Releasing:** move the changelog's lines under the version, set it in `package.json`, run `pnpm build` and the
  checks, commit `Release vX.Y.Z` with the new `dist/`, and tag `vX.Y.Z`. Pushing waits for Nari's yes.
- **Checks that guard the surface:** `tests/api.test.ts` snapshots the export list and the token names, so any change
  shows in review and needs a version decision; the Lab's screenshot tests catch unintended visual changes.
- **The repo is public (MIT)**, so public apps can depend on it.

## Options considered

- **Semver majors for breaking changes:** an app tells a break from the number alone, but every style or name that
  goes adds a major. Rejected by Nari.
- **0.x, semver's way of saying anything may break:** reads as unreleased. Rejected.
- **Build on install (`prepare`):** a per-app, per-commit `allowBuilds` entry, and the dev tools in every install.
- **A tarball on each GitHub release, or npm:** fine later; it changes nothing for apps but the install line.
- **Copying the source into each app:** never breaks, but updates become manual merges.
- **No deprecation step:** simpler, but every rename would force all apps to update at once.

## Consequences

- **Easier:** apps update on their own schedule, installs are quick and need no config, and every release is 1.x.
- **Harder:** the number doesn't say whether a minor breaks an app: before updating to a new minor, an app reads the
  `Breaking:` lines in `web/CHANGELOG.md`. A patch is always safe. Each public change needs a version decision and a
  changelog line. `dist/` in `main` matches the last release, so `pnpm build` runs only in a release.
- **Rules:** `AGENTS.md` → Releasing; `.claude/rules/architecture/web/modules.md` → Public surface;
  `docs/adopting-web.md` → Updating.
