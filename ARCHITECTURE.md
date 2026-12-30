# Architecture

How this codebase is organised, the rules that keep it that way, and how the game is put
together. The short version lives in [`CLAUDE.md`](CLAUDE.md). The first half is the same as
Invictus: Tournament Maker's, so code is found in the same place in both.

---

## Top level

Six folders, one on top of the other. A file may import from its own folder and from the
ones below it, never from above:

```
src/
  main.ts         Startup.
  app/            App.vue, the route table, the layout (header, bottom nav, busy overlay,
                  error boundary) and what only startup uses.
  pages/          One folder per screen, with everything only that screen uses.
  features/       Parts that more than one screen uses, one folder per subject.
  data/           What is kept: Pinia stores, saves, mods.
  shared/         Knows nothing about this app's screens or stores.
    ui/           Design-system primitives. The ONLY place reka-ui may be imported.
    composables/  App-wide composables (haptics, dialogs, toasts, back button).
    i18n/  lib/
  domain/         The game itself and its types. No Vue, no stores, no DOM.

  assets/style/   Global CSS: design tokens, base/elements/layout/utilities. Nothing else.
```

The tests are in `tests/`, next to `src/`. See Testing.

### Where does this go?

Ask in this order and stop at the first yes:

1. Is it a rule of the game, with no Vue and no IO? `domain/`
2. Does it keep, save, load or fetch something? `data/<subject>/`
3. Does only one screen use it? `pages/<screen>/`
4. Do several screens use it? `features/<subject>/`
5. Would it make sense in a completely different app? `shared/`

Start in the page. When a second screen needs the same thing, move it to a feature then, not
before.

### Inside the domain

```
src/domain/
  core/         What everything else stands on: rng, text, ranking, the shared types.
  static/       The bundled dataset: nations, clubs, players, name pools, stadiums, real
                draws in progress on the start date.
  match/        Minute-by-minute match engine and commentary.
  competition/  Competition runtime and every competition's definition (defs/).
  calendar/     Dates and the FIFA international windows.
  players/      Ability, development, retirement, youth intake, the club market.
  clubs/        Club profiles and the manager's goodwill with clubs.
  ai/           Squad and line-up selection for AI coaches.
  career/       Objectives, confidence, sacking, job offers, training camp, legacy.
  world/        The world state, the day-by-day loop, federations and stadiums.
```

There is no `domain/index.ts`: import the file you need (`@/domain/world/world`). The
folders have many names in common (`types.ts`, `runtime.ts`), and a barrel would hide which
one is meant.

---

## Inside a page, feature or data folder

A `.vue` file and a `.ts` file never share a folder. Every feature and page is split by kind:

```
src/features/competitions/
  components/     .vue files, and a .css that two or more of them share
  composables/    use*.ts, may be reactive
  utils/          every other .ts: pure helpers, constants.ts
```

A page's folder holds its `XPage.vue` at the top and the same three folders next to it. A
folder that would be empty is left out. `data/` has no `.vue` files, so its folders are flat.

A file outside `composables/` must not be reactive: it will be read as a plain function.

When one part of a page grows its own set of components, give that part a subfolder named
after what it does.

### Pages

| Folder                                                        | Screen                                        |
| ------------------------------------------------------------- | --------------------------------------------- |
| `main-menu`, `load-game`, `new-game`                          | Before a career is open                       |
| `home`, `inbox`, `more`, `settings`, `not-found`              | The desk, the news and the rest of the app    |
| `career`, `job-offers`, `achievements`, `legacy`, `farewell`  | The manager                                   |
| `federation`, `staff`, `review`                               | The federation he works for                   |
| `squad`, `call-up`, `tactics`, `eligible`, `prospects`, `u21` | His players                                   |
| `match`, `report`                                             | A live match, and a finished one              |
| `competitions`, `competition`, `youth`, `draw`, `fixtures`    | Competitions, one of them, its draws, matches |
| `ranking`, `honours`, `invitational`                          | The FIFA ranking, winners, an own tournament  |
| `nation`, `stadiums`, `player`, `clubs`, `club`               | The world, one page each                      |
| `coaches`, `coach`                                            | The coaches of the AI world                   |
| `mods`, `mod-editor`, `save-editor`, `mod-market`             | Mods, the two editors, the online mod market  |

A page never imports another page.

### Features

| Folder                         | Subject                                                           |
| ------------------------------ | ----------------------------------------------------------------- |
| `players`                      | Faces, the player row, how ratings and form are shown             |
| `nations`                      | Flags, the academy card, head to head                             |
| `competitions`                 | Tables, fixture rows, qualification zones                         |
| `squad`                        | The pitch, formations, chemistry, availability                    |
| `match`                        | What the live match, the report and the tactics page share        |
| `notices`                      | The popups that stop the calendar, or wait on the home screen     |
| `camp`, `career`, `challenges` | The training camp, the board's verdict, challenge goals           |
| `clubs`, `stadiums`, `mods`    | Club crests, hosting levels, the panels of the two editors        |
| `saves`                        | The slot list, and leaving the game                               |
| `ads`, `support`, `winter`     | Ad moments, supporting the game and the other game, winter season |
| `guide`                        | How to play                                                       |

A feature may use another one, but only one way: if `match` imports `players`, `players` never
imports `match`. When that gets in the way, the file in question usually belongs in the other
folder. There is no `common` feature: what several features need has an owner, or it is
`shared/`, `data/` or `domain/`.

### Data

One folder per subject. `store.ts` is its Pinia store; saving, formats and helpers lie next
to it: `world/` (the career on screen and its save slots), `settings/`, `legacy/`, `mods/`,
`market/` (the online mod market: Firestore on Android, a stand-in under `pnpm dev`; its
server side is `firestore.rules`).

The bundled dataset is read through `shared/lib/statics.ts`, not a store: it is never saved, and
`shared/i18n` needs it to put a nation into words.

---

## Imports

**Always use the `@/` alias.** `./sibling` and `../types` are fine and preferred for files
next to each other. Two levels or more (`../../`) means you have left your neighbourhood.
`no-restricted-imports` enforces this.

### Direction

```
app  →  pages  →  features  →  data  →  shared  →  domain
```

An import may skip levels but never goes back up. Pages do not import each other, features do
not form a cycle, and no two files import each other at runtime.

dependency-cruiser checks this in `pnpm lint:deps`, which `pnpm lint` runs. The rules are in
`.dependency-cruiser.mjs`, and there are no exceptions.

A feature that needs the current route asks `useRouter()`; it never imports `app/router`.

### No barrels

Import the file you need (`@/features/players/components/PersonFace.vue`). A folder has no
`index.ts` that re-exports its files. The exceptions are `shared/ui`, whose `index.ts` is its
public surface, and `shared/i18n`, which also installs the template helpers. The name pools
(`domain/static/names`), the competition definitions (`domain/competition/defs`) and each
language's `index.ts` put data together, so they stay.

---

## UI components

Nothing outside `src/shared/ui/` imports `reka-ui`. Compose the wrappers in `@/shared/ui`; if
one does not cover a case, extend it with a variant or a slot rather than rebuilding the
primitive. Everything in `shared/ui` is prefixed `App`. Its components are in
`shared/ui/components/`.

Styles live in one of three places, in order of preference: `<style scoped>` in the component,
a sibling `.css` shared by two or more components in the folder, and `src/assets/style/` for
tokens, resets and utilities. Use `var(--token)`, not literal colours.

---

## Testing

All tests are in `tests/` at the root of the project, run by Vitest. Its folders follow `src/`,
without the `components/`, `composables/` and `utils/` level:

```
src/domain/match/lanes.ts               tests/domain/match/lanes.test.ts
src/features/squad/utils/chemistry.ts   tests/features/squad/chemistry.test.ts
```

A test imports the code through `@/` and a shared fixture through `@tests/`
(`@tests/domain/helpers`, `@tests/domain/stretch`). Never put a test inside `src/`.

`pnpm build` runs `vue-tsc -b && vite build`. It does not run the tests; `pnpm release` does,
together with lint and the type check, before it touches the version.

---

## The loop

The game is a calendar. `World.nextDay()` (domain/world/world.ts) moves the date on by
one day and runs whatever that day holds:

1. AI fixtures dated today are played by the match engine.
2. Competitions advance: draws due today are made, finished rounds produce the next,
   finished competitions produce outcomes (champions, qualifiers, next tiers).
3. Month start: ranking snapshot, board objectives refreshed, finished stadium works open.
4. 1 January: veterans retire and the year's youngsters come through (listed in the inbox);
   federations decide on new stadium works.
   1 July: season rollover — a season of development and the summer transfers.
5. Mondays: the abstract club week (form, sharpness, injuries).
6. 24 days before a window: friendlies arranged for every free date.
7. 10 days before a nation's next fixture: its squad is named.

`World.advance()` repeats that until the user is needed — a job offer arrives or his nation
is awarded a tournament (both shown as popups wherever he is), his call-up is due, his team
plays today, or he is out of work with offers waiting — and returns an `Interrupt`.
The store's `proceed(step)` runs it one day at a time — 1, 7 or 30 days, or up to the
next match (Settings → Continue moves on) — painting each day.

## Static data

`scripts/generate-world.ts` builds `src/domain/static/{nations,clubs,players}.json` once, from:

- the official FIFA men's ranking of 20 July 2026 (api.fifa.com), all 211 members;
- `scripts/data/non-fifa.ts`: the 11 confederation and regional members outside FIFA,
  appended after the FIFA members, with points from their Elo. They never enter World
  Cup qualifying and their matches do not move the FIFA ranking (`NationDef.nonFifa`);
- eloratings.net (the strength signal, blended 70/30 with FIFA points);
- `scripts/data/nation-meta.ts`: flags, regional federations, naming cultures;
- `src/domain/static/names`: ~55 naming cultures (the runtime needs them for newgens too);
- `scripts/data/leagues.ts`: every nation's real clubs, names changed a little (R. Madrid,
  Manchester U), placed in tiers by real strength. Club moves draw from their own stream,
  so editing these lists never changes the players.

Every nation gets 80 players drawn from its strength. The best of them are real
(`scripts/data/real-players`: about 1,800, from 40 for the biggest nations to one or two
for the smallest), each name changed a little (Cristiano Rolando), at his real club. The
rest of the pool — back-ups and youngsters — is fictional. A nation's real players keep
their order and gaps but are moved together to the strength its Elo gives it, so the
balance between nations stays as it was. The seed is fixed, so the output is
byte-identical on every run. Real draws already made on the start date
(Nations League 2026–27 leagues, AFCON 2027 qualifying groups, Asian Cup 2027 groups,
awarded hosts) live in `src/domain/static/start.ts`.

## Match engine

`domain/match/engine.ts` plays a match one minute at a time. The eleven on the pitch are
rolled up into defence, midfield and attack units by the role each fills (fit, fatigue,
form, home advantage, mentality). Each minute:

- possession is contested in midfield;
- the side on the ball may attack (attack vs defence edge, tempo, mentality);
- an attack breaks down, goes offside, wins a penalty, or becomes a shot whose quality
  (xG) depends on the edge; the shooter's finishing against the keeper decides it;
- fouls (pressing, temperament) bring cards and set pieces; players tire and get hurt.

Every player has a **style** (`domain/players/style.ts`) read from his attributes. Each
factor is the gap between an attribute and what his position and overall predict, so it
needs no saved state. It shades his share of the side's defence, midfield and attack, who
shoots, assists, heads, tackles and fouls, and finishing or shot-stopping by a point or two.
Factors average out to 1 per position, so mixed squads keep the calibration below and only
lopsided ones feel different. Badges (Big-game player, Reliable, Erratic, Injury-prone,
Tires early) are read from character and age.

**Bonds** (`domain/players/bonds.ts`) say who gets on with whom: club mates, friends by chance,
feuds rarer and likelier between two hot-headed players. They come from the players' ids and
clubs, so they need no saved state and never change. On the pitch each bond moves both players
by a point or so (capped at +2 and −2.5), recalculated whenever the eleven changes through a
substitution, red card or injury. The tactics page shows the eleven's spirit and every tie in
it, and what each candidate would add; the call-up page and the player card show who a player
is friends or at odds with.

Every attack comes down a **lane** (`domain/match/lanes.ts`): left, centre or right of the
attacking team. The lane follows where the side's attacking players are, how wide it is asked
to play, and the flank where the opponent is weakest; the players involved, and the defenders
who meet them, are those in or near that lane. Attacks, shots, goals and offsides carry it, so
the feed draws an arrow for each and the stats show where each side attacked from.

Team instructions (defensive line, width, counter-attack, next to mentality, pressing and
tempo) are read by `domain/match/matchup.ts`: each has a small cost and benefit of its own,
and meeting the opponent's way of playing adds matchups (balls in behind a high line,
a patient side pressed, a lone striker against three centre-backs, width against a back
five). Tests pin that no style is unbeatable and none is a free gain. AI coaches pick a
habit from their strength and their nation, so opponents differ.

Before a match the staff write a **scouting report** (`domain/match/scouting.ts`) on the
opponent's expected sheet: how they play, four players to watch (best, goal threat, creator,
weak link), and which matchups favour whom. The matchups are the same `RULES` table the
engine multiplies by, so the report cannot promise what the match will not deliver. The
assistant's advice tries every defensive line, width and counter-attack setting against the
opponent and suggests the best one if it is worth at least one per cent; tempo and pressing are
left alone because their costs are paid elsewhere. Looking changes nothing: squads are named ten
days before a match, and earlier the report uses who would be picked today. With "Assistant
picks the team" on, the assistant plays the advice himself.

The score is only what those events add up to. Knockout matches go to extra time and a
kick-by-kick shootout. The AI touchline chases games late, sits on leads and makes
planned changes; the user's side is left alone (injuries wait for him). Calibration is
pinned in `tests/domain/match/engine.test.ts` (≈2.6 goals, ≈12 shots a side, realistic upsets).

## Training camp

`domain/career/camp.ts`. Naming a squad opens one camp for it, which counts for three
matches. It is never an interrupt: Home shows a row, and on match morning the assistant runs
a half-strength camp if nobody did. Each focus is worth a few hundredths of a point per match
(`CAMP_TUNING`), so none is the obvious pick and skipping it is not punished. A camp may
bring one story with two answers, never the same kind twice running.

## Manager legacy

`domain/career/legacy.ts` reduces a career to a short record (jobs, trophies, challenge),
keyed by the world's seed. `data/legacy/store.ts` keeps the records outside the save
slots, so deleting a save loses nothing; a record is refreshed when its save is loaded or
written, and merging never takes anything away. Edited or modded careers are listed but earn
no points or stars. Stars open the harder challenges (`career/challenges.ts`).

## Competitions

`domain/competition/runtime.ts` is format-agnostic: a competition is a list of stages
(group stages and knockout stages). Each **definition** in `defs/` says, per edition, what
the stages are, when they are drawn, their dates and who enters (usually the outcome of
another competition). The runtime draws, schedules around clashes (never into the past),
and advances. Stage plans are matched to state by key, and structural choices (a
preliminary round or not) are fixed when an edition is created, so a saved competition
never reshapes itself.

Builders cover almost everything: `finalsDef` (groups then a bracket, best thirds, third
place), `qualifierDef` (optional preliminary round, groups, play-off paths, places to the
inter-confederation play-off), `nationsLeagueDef` (tiers with promotion and relegation).

Calendar: FIFA windows 2026–2030 are the published ones; later years follow the same
shape. Every edition after the known ones is generated from the same rules, with hosts
chosen in-game, so 2040 plays like 2028.

**Calendar revisions.** Federations keep changing dates, hosts and formats. A career keeps the
tournament calendar it began with: `WorldState.calendar` (missing in older saves: the first)
is set when it is created and never raised. `domain/calendar/revision.ts` names the latest.
`competitionDef(id, state or ctx)` and `competitionDefs(…)` return the definitions of that
calendar, and `ctx.awardedHosts` its hosts; `COMPETITION_DEFS` alone is only good for names and
kinds. A changed competition keeps its old definition beside the new one, built from the same
options (the `FIRST_` lists at the end of each file in `defs/`); a small difference inside a
plan asks `revised(ctx)`. To change the calendar again, raise `CALENDAR` and do the same:
never edit what a saved career is playing. `tests/domain/competition/calendar.test.ts` checks
both sides.

## Long-run consistency

A nation's `youthLevel` anchors its pool: newgens are drawn from the same distribution
as the starting pool, development follows an age curve shaped by professionalism, club
level and playing time, and decline and retirement mirror it. Success nudges a youth
level by at most ±4. `tests/domain/world/longrun.test.ts` (LONGRUN=1) plays twenty seasons and
checks pool sizes, ages and that national strength stays within a band.

## Persistence

The world is one JSON string per save slot (three slots) in IndexedDB, with a small meta
record for the slot list. It is written after every user match, call-up and `proceed()`.
Settings persist through `pinia-plugin-persistedstate-2`; the world store opts out.

Each time a slot opens, it is copied to its backup before anything is saved over it, so the
backup is always a save that opened. A slot that cannot be opened offers it instead.
`WORLD_VERSION` is the save format: raise it when an older version of the game could no longer
read what this one writes, and that version will ask for an update rather than try.
`tests/data/world/releases` holds careers written by released versions, which must keep opening.

Writing it takes seconds on a slow phone, so it is done in slices that leave the screen free.
An autosave the user overtakes by playing on is put off until he pauses again (two minutes at
most); leaving the app saves at one go.

## Keeping the screen free

A day can hold a hundred matches, two hundred squads or a new season. `World.advanceSteps()`
is `advance()` as a generator that stops every few milliseconds of work; the store's
`playInSlices` runs it 12 ms at a time. Whatever changes the world in between calls
`settleDay()` first, so the result is the same to the byte as a day played at once.

On a screen that moves, animate only `transform` and `opacity`: `left`, `top` and `width` make
the phone lay out and paint again on every frame. Long lists use `useProgressiveList`.

## Federations

Every nation has a federation reputation (1–10), in `domain/world/federation.ts`.
Reputation rises with trophies and qualifications and drifts back towards what the
ranking points suggest. Once a year it moves the academies' level (at most ±6 from where
the nation started).

## Stadiums and hosting

`domain/world/stadiums.ts`, after True Football National Manager. Every nation has grounds
city by city (`src/domain/static/stadiums.ts`: real grounds and capacities, a national stadium in
the capital for the rest, and the grounds being built on the start date). Their size sets
a stadium level (1–5), which gives the home advantage.

Tournaments ask their hosts, together, for a number of grounds above a size and one
showpiece (World Cup: 12 of 40,000 and one of 80,000; each confederation's cup and the
regional cups less). Hosts are picked among the nations whose grounds — counting works
under way — reach at least half of that, weighted by strength, stature and readiness; a
World Cup or continental host that falls short is joined by co-hosts from its
confederation. The user's federation can bid, which counts four times over.

Each 1 January a federation may start a project — expanding a ground or building a new
one, over one to four years — more often the higher its reputation and the more it
outperforms its ranking. A nation awarded a tournament builds what it still lacks, done
four months before kick-off. The user's nation being awarded one stops the calendar
with a popup.

## UEFA formats in transition

The 2026–27 Nations League is the last with four leagues: its promotion and relegation
fill three leagues of 18 (League D all goes up, nobody leaves C). From 2028–29 each league
is three groups of six, six matches each (`sixMatchRounds` in competition/draw.ts). Euro
2028 qualifying is twelve groups of four or five with the hosts playing and two places
reserved for them; it is drawn before the Nations League quarter-finals of the same March, so
their winners and losers are placeholders in the draw. From 2028 the European Qualifiers (`defs/uefaQualifiers.ts`) split UEFA
into League 1 (three Swiss groups of 12) and League 2 — World Cup 2030 qualifying and
Euro 2032 qualifying onwards. Where UEFA had not published a detail yet (the split
between direct places and play-offs, the Nations League quarter-finals with three
groups), the definitions say how it is modelled.

## Squads and draws

A squad is named once per period: a window, or a tournament. Friendlies in the window
just before a tournament (up to ~3½ weeks ahead) use the tournament squad, so the user
names one squad for both. With "Assistant picks the team" on, squads and elevens are
chosen by the AI coach logic and the loop never stops for them.

Draws involving the user stop the loop (`Interrupt` kind `draw`) so they can be watched
on the draw screen, which replays the already-made draw pot by pot. "Watch my draws"
turns the stop off.
