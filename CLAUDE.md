# Invictus: National Manager

Vue 3 + TypeScript + Pinia + Capacitor (Android only). Manage one of the 211 FIFA
members' senior national teams — or one of the 11 outside FIFA that play in a
confederation or regional federation — from 1 September 2026, inspired by True Football National
Manager. Package manager: **pnpm**. English and Portuguese; every language is a folder.

Full reasoning behind these rules: [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Commands

```bash
pnpm dev                # vite dev server on :2010
pnpm lint               # eslint + import rules (dependency-cruiser)
pnpm exec vue-tsc -b    # type check
pnpm test               # vitest run (LONGRUN=1 adds the 20-season soak and per-confed matrices)
pnpm build              # vue-tsc -b && vite build (does not run the tests)
pnpm gen:world          # regenerate src/domain/static from scripts/raw (deterministic)
pnpm release            # shipeasy: lint, types, tests, then bump, changelog, tag, push (release:dry to preview)
```

## Where code goes

```
scripts/          One-off data builders (generate-world.ts) and their raw inputs.
src/
  app/            App.vue, router, layout, startup only.
  pages/<screen>/     A screen and everything only it uses.
  features/<subject>/ What more than one screen uses (players, nations, competitions, squad,
                      match, notices, saves, support …).
  data/<subject>/     Pinia store, saving, loading (world, settings, legacy, mods, market).
  shared/         ui, composables, i18n, lib. Knows no store and no screen.
    i18n/         vue-i18n setup. One folder per language in locales/<code>/ (index.ts,
                  meta.ts, ui.ts, engine.ts, commentary.ts): a new folder is picked up by itself.
  domain/         The game itself. No Vue, no stores, no DOM. Well tested.
    core/         rng, text, ranking and the shared types.
    static/       The bundled dataset: nations, clubs, starting players, name pools,
                  real draws in progress on the start date (start.ts), stadiums.
    match/  competition/  calendar/  players/  clubs/  ai/  career/  world/
  assets/style/   Global CSS only: tokens, base, layout, utilities.
tests/            All tests, in folders that follow src/.
```

First yes wins: a rule of the game → `domain`; keeps, saves or fetches → `data`; one screen
uses it → that page; several screens → a feature; fits any app → `shared`.

Never put a `.vue` and a `.ts` file in the same folder. Inside a feature or a page:

```
components/     .vue, and a .css shared by several of them. A page's own XPage.vue stays
                at the top of its folder.
composables/    use*.ts. Only these may be reactive.
utils/          Every other .ts, constants.ts included.
```

`data/` folders are flat.

## Rules

**Domain** — pure and seeded. Every random draw goes through `domain/core/rng.ts` streams
derived from the world seed and a key; never `Math.random` in game logic. No module-level
mutable config.

**World state** — `World` (domain/world/world.ts) owns `WorldState` and mutates it in
place. The Pinia store keeps it `markRaw` and bumps `tick`; read it through
`world.derive(fn, fallback)`. Saves are written by hand to IndexedDB slots
(data/world/saves.ts); the world store opts out of the persistence plugin.

**Imports** — always `@/`. `./sibling` and `../types` are fine; `../../` or deeper is not.
Import the file itself: no `index.ts` barrels except `shared/ui` and `shared/i18n`.

**Dependency direction** — `app` → `pages` → `features` → `data` → `shared` → `domain`, never
back up. Pages never import each other; features may, one way only; no runtime import cycles.
`pnpm lint:deps` enforces it.

**UI** — nothing outside `shared/ui` imports `reka-ui`. Compose the wrappers in
`@/shared/ui`; everything there is prefixed `App`. Mobile first: design for 360–767px; the bottom bar is the navigation.

**Styling** — `<style scoped>` for one component; a sibling `.css` for a folder; tokens
in `src/assets/style/`. Use `var(--token)`, never literal hex (pitch colours are tokens).

**Text** — no literal prose in components or the domain. Screens use `t('key')`. The domain
stores what the player reads as a `Text` (`domain/core/text.ts`: a `msg(key, params)`, not a
string) and the UI turns it into words with `$tx()`; add the key to every language's
`engine.ts`. Competition names are `compText`, nations `nationText`, stages `stageText`.

**Tests** — all in `tests/` at the project root, in folders that follow `src/`
(`tests/domain/match/`, `tests/features/squad/`). Never inside `src/`. The domain's tests are
plain function tests. Shared fixtures: `@tests/domain/helpers`.

## Conventions

- Conventional Commits (commitlint + husky).
- Prettier + ESLint run on staged files via lint-staged.
- Order in SFCs: `<script>`, `<template>`, `<style>`.
