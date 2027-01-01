# The program site kit: how to build a site from it

This folder is a working site for a made up program, the Template High Zephyrs of Sampleville.
Copy it, replace the data, and give it the program's own first screen, colors, type and signature.
Every name, score, date and picture in it is a PLACEHOLDER. None of it may survive in a real site.

BUILD.md says what a finished site has to be. This file says how the kit works. Read it once from
top to bottom before you type anything.

**`Hero.jsx`, `Signature.jsx` and the order in `HomePage.jsx` are yours. Write them for this
program.** Everything else is there so you can spend your time on those three and on the facts.

Contents: 1 Start. 2 Order of work. 3 What is in the folder. 4 Data files. 5 From `data.json` to the
data files. 6 What the site works out by itself. 7 Switches and menu. 8 The home page. 9 The look.
10 Player pages. 11 Pictures. 12 Link preview. 13 Team Room samples. 14 The audit. 15 Leftovers.
16 Phone checks.

## 1. Start

`<slug>` is your folder name. From the worktree root:

```
rsync -a --exclude dist --exclude TEMPLATE.md hs-programs/_template2/ hs-programs/<slug>/
```

Your folder already holds `research/` and perhaps `_work/`. This copy leaves them alone. Run it
once: a second run would put the placeholders back. `tools/` comes along because the audit is loaded
from your own folder. Install nothing, every site shares `hs-programs/node_modules`.

- **Preview**: `preview_start` with the launch name `n10-<slug>`. Open ONE tab of your own with
  `tabs_create` and pass its tabId on every call. Edits show up without a reload.
- **Build** (into the scratch folder, never into the repo, then delete it):

```
cd hs-programs/<slug> && node ../node_modules/vite/bin/vite.js build --outDir <scratch>/<slug> --emptyOutDir
```

Every page has a real address: `/schedule`, `/season-2024-25`, `/player/first-last`. `vercel.json`
sends them all to the app and marks the site noindex, `index.html` carries the same tag. Leave both,
and never add `cleanUrls`.

## 2. Order of work

1. `site.js`, then the data files, straight from `research/data.json` (sections 4 and 5).
2. `theme.css` and the fonts (section 9). The site is recognizably theirs from here on.
3. Pictures (section 11), the real logo first.
4. `Hero.jsx`, `Signature.jsx`, the block order, `own.css` (sections 8 and 9).
5. `public/og.jpg` (section 12).
6. Audit at 375 and 1280, scrub, phone checks (sections 14 to 16). Then look at every page yourself.

## 3. What is in the folder

```
index.html             the fonts link. The rest fills in from the data
vite.config.js         fills index.html from site.js and theme.css. Leave it
public/                logo.svg, mark.svg, og.jpg, photos/, logos/ (opponents, optional)
src/data/              EVERY program fact. The only place you type facts
src/theme.css          every color, font and shape token. The only file with hex colors
src/grounds.css        which color set each ground uses. Leave it
src/own.css            this program's own touches, loaded last. Empty in the kit
src/home/Hero.jsx      the first screen, with hero.css. YOURS
src/home/Signature.jsx the one block only this program has. YOURS
src/home/blocks.jsx    the shared home page blocks
src/pages/HomePage.jsx the list of blocks. The order is YOURS
src/pages/             one file per page
src/shared/            ui.jsx (headings, numbers, filters, search), photos.jsx (faces, galleries,
                       the viewer, credits), SamplePlayer.jsx
src/lib/               arithmetic over the data. No facts in it
src/site.css home.css pages.css pages/stats.css     layout. No colors of their own
tools/audit.js         the page audit
```

A page never holds a program fact. If you are about to type a name, a year or a number in a page, it
belongs in a data file. Only the headline words of your hero and your signature may sit in their own files.

## 4. Data files (`src/data/`)

Each file starts with a comment that gives its full shape. An empty list always gives an honest
empty state or switches the page off, so leave out what is not confirmed. Never guess.

| File | Holds | One row, for example |
|---|---|---|
| `site.js` | identity, `host`, hero words, socials (each with `by`), `sources`, `photoSources`, `grounds`, `flags`, `nav`, `homeFeature` | `mascot: "Zephyrs"`, `season: "2026-27"`, `timeZone: "America/New_York"`, `social: [{ label, handle, url, by: "school" }]` |
| `schedule.js` | `games`, `opponents` (logo files), `scheduleNote` | `{ iso: "2026-12-29T18:00:00-05:00", opp: "Mock Heights", site: "N", place: "Sample Arena", type: "tournament", event: "Holiday Classic", result: { us: 61, them: 55, ot: 1 } }` |
| `roster.js` | this season's varsity | `{ num: "3", name: "Casey Demo", pos: "G", ht: "6-0", cls: "So." }` |
| `players.js` | everything published about those players (section 10) | `{ name, photo, honors: [], seasons: [], log: [] }` |
| `coaches.js` | `headCoach`, `staff`, `staffPhotos`, `coachHistory`, `coachHistoryNote` | `careerBase: { w: 359, l: 167, through: "2025-26", source: "the state coaches association" }` |
| `seasons.js` | one row per season, `programBase` (a printed total with its `source`), `seasonDetail` (older seasons game by game) | `{ season: "2025-26", w: 24, l: 5, coach: "Chris Sample", league: "11-1", finish: "Conference champions", postseason: "State quarterfinal" }` |
| `lastSeason.js` | the season that just ended, game by game | `{ date: "2025-12-05", opp: "Demo Academy", site: "H", us: 62, them: 46, tag: "SVC", top: "Quinn Lorem 25" }` |
| `titles.js` | `levels` (kinds of banner, `minor: true` for tournaments), `titles`, `deepRuns` | `{ year: 2019, season: "2018-19", level: "state", opponent: "Specimen East", score: "62-51", site: "State Arena", coach: "Chris Sample", photos: [] }` |
| `albums.js` | photo sets (section 11) | `{ id: "state-2019", title, season: "2018-19", year: 2019, level: "state", photos: [] }` |
| `photos.js` | `gallery`, `wall`, `heads`, `figures`, `creditLines`, `moreCredits` | `{ src: "/photos/2026-huddle.jpg", w: 1200, h: 800, alt, caption, who: [] }` |
| `records.js` | `records` (groups), `recordsNote`, `thousand`, `thousandSub`, `thousandNote`, `scorers` (every scorer by season) | `{ label: "Points", value: "47", holder: "Morgan Tester", when: "Jan. 23, 1987", note: "vs Sample Valley" }` |
| `honors.js` | all state, all league, players of the year (`who: "coach"` or `"team"` on a row that is not a player) | `{ year: 2026, name: "Blake Example", honor: "All conference", team: "First team", by: "Conference coaches" }` |
| `playoffs.js` | every postseason game of any association, `postseasonTotals` (records a source prints) | `{ year: 2019, season: "2018-19", comp: "State", round: "Final", final: true, opp: "Specimen East", us: 62, them: 51 }` |
| `rosters.js` | every past roster | `{ season: "2018-19", record: "27-2", players: [{ name, num, pos, cls, ht, college }] }` |
| `alumni.js` | `portraits` (faces), `college`, `pros`, `greats`, `hall`, `alumniAsOf` | `{ name: "Morgan Draft", classOf: 2023, school: "Ipsum University", level: "NCAA Division I", pos: "F", year: "Sr.", line: "17 points, 9 rebounds vs Demo State", lineDate: "2026-12-21" }` |
| `history.js` | `historyIntro`, `eras` for the timeline | `{ years: "1961 to 1979", title, text: [], points: [{ year: 1969, text }] }` |
| `moments.js` | dated moments for "on this date" | `{ month: 3, day: 23, year: 2019, text, href: "/championships" }` |
| `press.js` | links to published stories, newest first | `{ date: "2026-12-19", outlet, title, url, season: "2026-27" }` |
| `rivalry.js` | records against opponents, `seriesSub`, `seriesNote` | `{ opp: "Sample Valley", w: 71, l: 48, first: 1961, source: "the league record book", rival: true, name: "The Valley Game", note, meetings: [] }` |
| `standings.js` | the league's own table, with its date | `{ team: "Template High", w: 5, l: 1, cw: 3, cl: 0, us: true }` |
| `jerseys.js` | who wore each number, `retired`, `jerseysIntro` | `"23": [{ name: "Jordan Example", years: "2023 to 2026" }]` |
| `news.js` | short posts written for the site | `{ date: "2026-12-22", title, tag: "Recap", body: ["Paragraph."] }` |
| `camps.js` | camp sessions. `campsReal: false` labels them Sample | `{ id, name, dates, time, ages, price: 120, where }` |
| `sponsors.js` | `sponsors` (REAL ones only, usually `[]`), `sponsorLevels`, `supportWays` | `{ name: "Banner", price: "$1,000", gets: [] }` |
| `store.js` | sample store items | `{ id: "tee", name: "Warm up tee", price: 22, sizes: ["S", "M"] }` |
| `statsDemo.js` | the made up team on the stats page. Leave the names alone | `seed: 7` |

Rules that hold everywhere:

- **Names join the files.** Spell a player, a coach and an opponent the same way in every file. Faces,
  player pages, photo tags, the filters and the coach page all match on the name.
- `iso` times carry the UTC offset of the home gym (`-05:00` Eastern in winter, `-06:00` Central,
  `-07:00` Mountain, `-08:00` Pacific) and `site.timeZone` is that same zone.
- Scores are written with this program first, everywhere. When only the winner is known, leave the score out
  and write `won: true` or `won: false` (in `schedule.js`: `result: { won: true }`).
- An unknown record is `w: null, l: null`. The page says so and it never counts as 0-0. `league`
  can still be filled when only the league record is known.
- A season is always written `"2018-19"`. `year` is always the year it ended.
- `site.firstSeason` only when a source says when the program started. Never the oldest row you have.
- An independent has `league: ""` and `leagueShort: ""`. The words and the Standings page then drop out.
- Headlines: a long dash or a " - " in the original becomes a comma or a colon.
- A line the pages join from parts (`team`, `detail`, `note`, `finish`, a `source`) may end with or without
  a period: the pages never print two.

### Totals: printed, or added up here

One rule, the same in every file. **Big type, the ticker, a count up and a milestone bar carry only a
total that a source prints, and the data file names that source.** A total this site adds up itself
(a coach's seasons, "record in known seasons", a decade, a playoff record, a head to head tally) shows
as ONE small line that says it was added up here, or not at all. You switch a total to "printed" by
giving it a `source`:

| Total | Where | Printed looks like | Without `source` |
|---|---|---|---|
| Program record | `programBase` in `seasons.js` | `{ w: 1046, l: 628, through: "2021-22", source: "the league's all time records" }` (`since: 1975` when it does not start with the program) | `null`: the sum of the season rows is a small line on History and Every Season. No tile, no ticker, no bar |
| Coach's career | `careerBase` in `coaches.js` | `{ w: 376, l: 167, through: "2025-26", source: "..." }` | no career number, no "road to" bar, no count up |
| Coach's record here, and every past coach | rows of `coachHistory` | `{ name, years, w: 228, l: 89, source: "...", current: true }` | no record in the lists. For this season's coach the sum of the seasons is a small line on the coach page |
| Coach's other stops | `stops` in `coaches.js` | `{ school, years, w, l, source }` | the stop is listed without a record |
| Postseason record | `postseasonTotals` in `playoffs.js` | `{ label: "State tournament", w: 70, l: 46, through: "2025-26", source: "..." }` | the page counts games, postseasons and finals. The sum of the rows is a small line |
| Series record | a row of `series` in `rivalry.js` | `{ opp, w, l, source: "...", through: "2025-26" }` | your own count: a small line and a table row, named under the table as counted here. Say what it covers in `what` |
| Season record | `w`, `l` in `seasons.js` | as a source prints it | a record you added up from a game list is not one: `null`, and say so in `note` |

Never type a sum of your own into `w` and `l` with a made up `source`. The audit lists every total that
has a record and no source (kind `data`).

**Every number that moves with a final prints its day.** Career wins, a win total, a milestone bar, a
count up and the coach's record here all say "as of December 30, 2026", the day of the latest final on
`schedule.js` (`asOf()` in `lib/games.js`). Career points say "through" the player's own `through`
date, and without that date they are not shown. You never type these dates.

## 5. From `research/data.json` to the data files

| In the research | Goes to | Watch out |
|---|---|---|
| `identity`, `colors`, `social` | `site.js`, `theme.css` | see `firstSeason` and independents above |
| `seasons[]` | `seasons.js`, oldest first | `leagueW` and `leagueL` become `league: "11-1"`. A known league record does not make the overall one known. Two printed records: the better source in `w` and `l`, the other in `note: "20-12 per MaxPreps"` |
| `titles[]` | `titles.js` | There is no season in the row: 2019 is `"2018-19"`. Opponent, score and place sit inside `detail`: pull them out, our score first. "Runner-up", "finalist" and "final four" rows go in `deepRuns`, not `titles`. One level per kind of title, biggest first. A banner is narrow: mark where a long word may split, `short: "Super\u00ADsectional"` |
| `coaches[]` | `coachHistory` | Give the coach of this season `current: true`. `w`, `l` and `source` only for a record a source prints. A record the research added up from seasons stays out |
| `headCoach` | `headCoach` | `careerBase` needs `source`. Read `careerNote` first. The total often INCLUDES this season's games: take them out, so `careerBase` stands at the END of a season (`through: "2025-26"`). Through last season already: use it as it is. A number from the middle of a season ("542 wins as of January 31, 2025"): `careerBase: null`, and the number goes in `milestones` with its date. Only wins known: `l: null`. The current row of `coachHistory` also stands at the end of last season |
| `records.career`, `season`, `game`, `team` | `records` | `value` is the number alone ("1,912"), words go in `note`. No number printed: leave `value` out, `note: "School leader, total not published"`. A top ten list is a group of its own without `label` |
| `records.thousandPoint` | `thousand` | `points: null` when the total is not printed |
| `records.honors` | `honors.js` | "All-State second team (Providence Journal)" becomes `honor: "All state"`, `team: "Second team"`, `by: "Providence Journal"`. Aim for six kinds of `honor` or fewer. Keep "first team" when the source says it. A coach or a team award gets `who: "coach"` or `who: "team"`. A tournament MVP is not a player of the year |
| `records.hallOfFame` | `hall` in `alumni.js` | |
| `alumni[]` | `college`, `pros`, `greats` | `lastGame` becomes `line` and `lineDate`. `level`, `now` and `current` decide which list. Someone who has finished playing belongs in `greats` |
| `schedule2026_27[]` | `schedule.js` | Time unknown: write 19:00 and `tbd: true`. Site unknown: leave `site` out. A score may be printed winner first, turn it around. Postponed or canceled: `off`. Count: the results must add up to the record in `season2026_27` |
| `roster2026_27[]` | `roster.js` | Heights as `"5-10"`, classes as `"Sr."`, numbers as text |
| `playerStats[]` | `players.js` | One line per season, the box scores in `log`. A published high without a box score is a sentence in `notes` |
| `lastSeason`, `gamesBySeason`, `gameLogs`, `championshipSeasons` | `lastSeason.js`, `seasonDetail` | Every season with games gets its own page: the title seasons first |
| `postseasonGames[]`, `stateTournamentGames[]` | `playoffs.js` | A printed tournament record goes in `postseasonTotals` with its source. Name a round only as the source names it |
| `moments[]`, `timeline[]` | `moments.js`, `history.js` | Only a full date (month, day and year) fits `moments.js`. The rest are `points` of an era |
| `rivalries[]` | `rivalry.js` | "18-3 since 2007-08" is `w: 18, l: 3, what: "Since 2007-08"`, with `source` when a page prints that record and without when the research counted it. No record: leave `w` and `l` out, the story and the games still show |
| `standings` | `standings.js` | Only a table the league or the association publishes. Part of a table stays out |
| `press[]` | `press.js` | newest first |
| `camps`, `sponsors`, `boosters`, `store`, `tickets`, `livestream` | `camps.js`, `sponsors.js`, `store.js`, `site.social` | `campsReal: true` only when the program posted those dates and prices |

**Rows marked `disputed`**: two sources do not agree. Read what they disagree about, then:

- A played game with two scores STAYS IN, or the record is wrong. Use the school's own score, or write
  only who won: `result: { won: true }`.
- A game still to come with two dates or two opponents: the school's own schedule decides. If that does not
  settle it, leave the game out.
- A season, a record or a title: in a table with "per <source>" in its `note`, never in big type, the ticker
  or a milestone bar.

Several programs have extra lists (`stateFinalsLost`, `pros`, `traditions`, `signatureIdeas`): read the whole
file, then decide where they fit.

## 6. What the site works out by itself

Never type these, and never type a number the site can count:

- **This season**: record, league record, home and away, streak, points a game, next game, countdown,
  latest result, all from `schedule.js`. Home and away show only when every final has a `site`.
- **All time record**: only from a printed total. Set
  `programBase = { w: 1046, l: 628, t: 3, through: "2021-22", source: "the league's all time records" }`:
  the site starts there, adds every later season and this one, and shows the number big with its day.
  The label follows the facts: "All time wins", or "Wins since 1975" with `since`. Without `programBase`
  the seasons are added up into one small line ("Added up from the seasons listed: ..."), nothing more.
- **Head coach**: `careerBase` (with `source`), plus later seasons, plus this season's finals, with the
  day. The next milestone and the bar follow. The record at this school is big only when the `current`
  row of `coachHistory` has a `source`. Added up from the seasons it is a small line on the coach page.
- **The game after tip off**: a game is "next" until two hours after its start time. Then it reads
  "Result not posted", counts in nothing, and the next game line moves to the game after it. The
  latest result on a first screen takes its label from `lastLabel()`: "Last game", or "Last result"
  while a later game has been played and not posted.
- **As of dates** for every count that includes this season (see "Totals" in section 4).
- **A season page** shows points a game and the margin only when every game of that season has a
  score. A season without a printed record says how many games were found in a small line.
- **A player page** shows a "best game" only from four games with that number and a value of three or
  more, and shows no numbers at all for a line of zeros.
- Title counts, banners, ticker, count up numbers and milestone bars. To write your own, fill
  `ticker`, `countUp` or `chase` in `site.js`: then the rule for totals is yours to keep, and a number
  that moves carries its day in your own words (`live: true` on a `countUp` item prints it for you).
  A kind of title marked `minor` in `levels` (an in season tournament) is listed with its years and is
  never added into a count of championships. The site never adds different kinds of title into one number.
- **Pages**: a season with games gets `/season-2024-25`, a roster row gets `/player/first-last`. A name
  in the honors, the records, the leaders and the 1,000 point club links to the player page, with the
  player's photo where the list has faces, as long as the player is on the roster and the year fits.
- **Stat leaders** from the season lines in `players.js`: this season's, or last season's with that label.
  A category needs two players with a number, and a leader has played at least half as many games as
  the busiest teammate.
- **Highs and career points** on a player page. Career points only when every season has a printed total.
- **Credits** for every Wikimedia Commons picture.

## 7. Switches and menu (`site.js`)

- `flags.pages.<id>: false` takes a page out of the menu, the footer, every link and its address.
- These also switch themselves off while they have nothing: `coach`, `rivalry`, `jerseys`, `rosters`,
  `playoffs`, `honors`, `photos` (the credits then stand on Policies), and `standings` when there is
  neither a league nor a table.
- `flags.home.<block>: false` drops a home block. A block with nothing to show leaves itself out anyway.
- `nav` is the menu: reorder it, rename groups, move pages. Labels may use `{mascot}`, `{league}`,
  `{school}` and `{stats}`.
- `grounds` sets what the top bar, the inner page headings and the footer stand on (section 9).
- `flags.editNote: false` drops the "Edit this site" explainer on the Team Room page.

A page that would only say "posts here" is better switched off than left in the menu.

## 8. The home page

### Hero.jsx
What ships is a plain stand in. Throw it away, with `hero.css`, and write the first screen this program
deserves: BUILD.md says what it may not look like. Keep one `<h1>` with the program's name, the logo big,
a wide photo on a desktop and a tall one on a phone (`<picture>`), words beside the photo or on solid
color, never over a face, and something real in the first phone screen. Add any keys you need to
`site.hero`.

If the first screen prints the latest result and the next game, as most do: the label of the result
comes from `lastLabel()`, never typed ("Last game" is false the morning after a game nobody posted),
the next game from `nextGame()`, and a win total there is a printed one with `asOf()` beside it.

### Signature.jsx
An empty slot. Write the one block no other site can have: a rivalry, a building, a streak, a season,
a uniform. Its facts go in a data file (add one if you need it). Use it twice or on another page if the
idea carries.

### HomePage.jsx
A list. The kit shows every block once so you can see them all, which makes the page about 11,000px tall
on a phone. A finished home page uses the eight to twelve blocks this program has a story for, in its own
order, with grounds that give it a rhythm: `<BannerWall title="Twenty nine banners" className="field" />`.

Every block takes `title` (leave it out for the default, `""` for none), `kicker` (a small label) and
`className` (a ground, and any class of your own). Two have no heading: `ResultStrip` takes `kicker` (in place
of the word Final) and `className`, `Ticker` only `className`.

| Block | Shows | Extra props | Main classes |
|---|---|---|---|
| `NextTicket` | next game with the live clock, or the final record | | `.next`, `.next-when`, `.next-vs`, `.clock` |
| `ResultStrip` | the latest final in one line | | `.strip` |
| `Ticker` | the slow line of titles, the only loop on the site | `items` | `.marquee` |
| `CountUps` | big numbers that count up once | `items` | `.stats`, `.stat` |
| `BannerWall` | one banner per title, newest last | `limit` 14 | `.banners`, `.banner` |
| `TitlePhoto` | one championship picture, whole | `year`, `level` | `.title-photo`, `.big` |
| `Feature` | a photo beside a big number (`homeFeature`) | | `.feature`, `.big` |
| `Pair` | puts two blocks side by side: `<Pair><Upcoming /><SeasonNumbers /></Pair>` | | `.pair` |
| `Upcoming` | the next few games | `limit` 6, `skipNext` | `.gamerow` |
| `SeasonNumbers` | this season in numbers, the latest news post | `news={false}` | `.stats.compact` |
| `StatLeaders` | points, rebounds, assists and so on | `limit` 3, `always` (ignores the switch, the roster page uses it) | `.leaders`, `.leader` |
| `Chase` | milestone bars | `items` | `.chase-row`, `.bar` |
| `OnThisDate` | the next date from `moments.js` | | `.date-block`, `.date-cal` |
| `AlumniStrip` | latest college and pro lines with faces | `limit` 4 | `.alum` |
| `PressList` | latest stories | `limit` 3 | `.row` |
| `PhotoWall` | up to four whole photos (`wall`) | `limit` 4, `row` 330 | `.gallery` |
| `CoachBlock` | face, name, one sentence | | `.coach-block` |
| `RosterStrip` | the team: faces on a desktop, two columns of names on a phone | | `.squad`, `.mate` |
| `TeamRoomLinks` | playbook, stats, alerts, support | | `.lines`, `.line` |

To give a block another layout, restyle its classes in `own.css`. When that is not enough, copy the
component into its own file in `src/home/`, rename it and rewrite the markup: all the arithmetic is in
`src/lib/derive.js`, so a copy stays short. Do this for the blocks people see first.

## 9. The look

### Grounds
A page is built from grounds: a background with its own inks. Put one in the `className` of any section
and everything inside reads on it, tables, forms, buttons and banners included.

- `deep`: the dark ground. `band`: a darker step of the team color, with the motif.
- `field`: a full field of the team color. `paper`: a light section.

Home blocks take it as `className`. On an inner page it is one word in the file: `<Section className="paper" ...>`.
The top bar, the page headings and the footer are set in `grounds` in `site.js`.

### `theme.css`, in this order
1. **Fills**: `--primary`, `--primary-deep`, `--spark` with their `--on-` colors, from the real logo.
   Banners, tiles, the ticker and the calendar leaf use them.
2. **The three sets** `--deep-*`, `--paper-*`, `--field-*`. Each has the same names: ink, heading, muted,
   rule, accent, on-accent, win, loss. Accent is also used for small text, so it needs 4.5 to 1 on its ground.
   Tint `--deep` and `--paper` toward the team color: plain black and plain white look unfinished.
3. **THE PAGE** block: which set the whole site stands on. For a light site change every `deep` in that
   block to `paper` and `color-scheme` to `light`, then set `grounds` in `site.js` (for example mast `paper`,
   heads `field`, foot `field`). The kit was tested that way. A light top bar needs a logo made for light.
4. **Type**: put the families in the Google Fonts link in `index.html` AND in `--font-display`,
   `--font-label`, `--font-body`. Then `--display-weight` (one the face really has), `--display-style`,
   `--display-case`, `--label-case`, the trackings, and `--display-scale`: 1 for a condensed face, about
   .72 for a wide one. **Set `--glyph` whenever the display face changes**: long numbers shrink by it, and a
   wrong value makes them spill. Run this in the browser and add .07 to the answer:

```
const c = getComputedStyle(document.documentElement), v = (n) => c.getPropertyValue(n), s = document.createElement("span");
s.style.cssText = `position:absolute;font:${v("--display-style")} ${v("--display-weight")} 100px ${v("--font-display")}`;
s.textContent = "0123456789"; document.body.append(s); s.getBoundingClientRect().width / 1000
```

5. **Shape**: `--skew` (slanted buttons), `--corner` (keep 0), `--rule-weight`, `--mast-rule`.
6. **The program's marks**: `--motif` (the faint pattern on bands and headings), `--banner-clip` (the shape
   of a banner), `--mark-w`, `--mark-h`, `--mark-clip` (the small mark before labels and in the ticker),
   `--mono-clip` (opponent monograms), `--watermark` (faint picture in page headings, normally the logo).

### `own.css`
Loaded last, so it wins. It lists the hooks that are safe to restyle: page headings, the number tile, banners,
the ticker, the top bar, faces. This is where the signature idea travels to the inner pages. Read colors from
the names (`var(--accent)`, `var(--team)`), and use `color-mix(in srgb, var(--heading) 20%, transparent)` for a
tint, never white or black with alpha: that breaks on the other ground. No hex color outside `theme.css`.
A portrait is never drawn wider than its file: the kit reads the width of every face and of the player
portrait from the file and caps it there. Resize a face with `--face` (`.coach-block .face { --face: 200px; }`),
never with `width` or `min-width`, and the cap keeps working.

### Rules the kit already keeps, and you keep too
No canvas, no blur, no video, no autoplay. Motion moves things with `transform`, only the ticker loops, and
nothing starts at opacity 0. Square corners. Rows, tables and lists, not grids of equal boxes. No rail that
scrolls sideways. Footer under one phone screen, with its credit line as it is. No emoji and no long dashes.

## 10. Player pages (`players.js`)

Every roster row has a page, reached from the roster, the home page, the leaders and any list with the name.
Number, class, position and height come from `roster.js`: never type them again. One record per player who has
something published:

```
{
  name: "Blake Example",                       // exactly as in roster.js
  photo: "/photos/players/blake-example.jpg",  // or "": a number tile in the team color shows
  photoPos: "50% 15%", photoNote: "Media day, November 2026.",
  shots: [{ src, w, h, alt, caption, pos }],   // more pictures of the player
  honors: ["All conference first team, 2025-26"],   // leave it out: the rows in honors.js show
  notes: ["Season high 31 points against Demo Academy, per the state stats service."],
  seasons: [{ season: "2026-27", gp: 6, ppg: 17.5, rpg: 5.2, pts: 105, fg: "48%", source: "..." }],
  log: [{ date: "2026-12-22", opp: "Ipsum Catholic", site: "A", res: "W 59-51 (OT)", pts: 21, reb: 6 }],
  logTitle: "From the game stories",           // only when the lines are not box scores
  source: "Box scores from ...", through: "2026-12-22",
}
```

- `through` is required with a line for this season: career points and a bar that include it show only with that date.
- One scoreless game, or a season line of zeros, shows nothing. Leave such a record out.
- Leave out every number the source does not print. A column nobody has disappears, a single gap says "n/a".
- Averages may be left out when totals and games are there. Both are fine when both are printed.
- `team` on a season line is for another school or level: it stays out of career points and leaders.
- Pictures in `albums.js`, `titles.js` and `gallery` whose `who` names the player show up by themselves.
- A player with no record still gets a finished page: tile, facts, the team's results, the sample panel. Do not
  add empty records.
- The panel "What this page shows once the managers keep stats" is a made up player on purpose. It comes from
  `statsDemo.js`. Never put a real name on it, and never remove its label.

## 11. Pictures

Get them only with `tools/photos.py` in `hs-programs` (its first lines explain it). Look at every file before
you list it: right team, right person, right year, no head cut off.

**The same photo object everywhere**: `{ src, w, h, alt, caption, who, pos }`. `w` and `h` are the real pixel size.
`alt` is one plain sentence. `caption` says who, what, when. `who` lists names that are PROVEN. `pos` is the
object-position for the places that crop, near `"50% 20%"`. A Commons picture adds
`from: "commons", author, license, licenseUrl, url` (the file page).

| Where you list it | Where it shows | Cropped |
|---|---|---|
| `logo.svg` or `logo.png` in `public/`, `site.logo` | top bar, hero, ticket, footer, watermark. Transparent, made for the ground it stands on, never stretched | no |
| `mark.svg`, `site.mark` | the browser tab | no |
| `titles.js`, `photos` of a title | "Title nights" on Championships, `TitlePhoto`, that season's page, Photos, players named in `who` | no |
| `albums.js`, a set | Photos page, that season's page, and with `year` and `level` the "Title nights" of that title | no |
| `players.js`, `photo` | player page, roster, leaders, `RosterStrip` | portrait 4 by 5 |
| `players.js`, `shots` | player page | no |
| `coaches.js`, `photo` of the head coach and the staff | coach page, coaching page, `CoachBlock` | portrait 4 by 5 |
| `coaches.js`, `photos` of the head coach, `staffPhotos` | coach page, coaching page | no |
| `alumni.js`, `portraits` | next to that name on Next Level, All Time Greats, the pros, honors, the 1,000 point club and the home page | portrait 4 by 5 |
| `photos.js`, `gallery` | Photos page by season, that season's page | no |
| `photos.js`, `wall` | `PhotoWall`: mix tall and wide | no |
| `photos.js`, `heads` | beside the heading of a page, by page id. Wide action pictures | yes |
| `photos.js`, `figures` | whole, under the heading of a page. `roster` is this season's team photo | no |
| `homeFeature` in `site.js` | `Feature` | yes |

- **Title nights.** One picture goes in the title's own `photos`. Several from the same night go in a set in
  `albums.js` with the same `year` and `level`. The page puts them together, newest title first.
- **Faces of alumni.** One entry in `portraits`, keyed by the name exactly as the lists spell it, with `from`:
  `"college"` (official roster headshot, with `url`), `"school"` or `"commons"`. No entry: a tile with initials.
  Two alumni with one name: add `classOf`.
- **Credits** build themselves on the Photos page and under the alumni lists: each Commons picture by name, author
  and license, then `creditLines.college` and `creditLines.school`. A Commons picture written straight into
  `Hero.jsx` or `Signature.jsx` goes in `moreCredits`.
- Team photos show whole. Never list one in a cropped place.
- The viewer opens from every gallery and fits tall photos to the screen. Leave its sizes alone.
- Delete the `placeholder-*.svg` files when the real ones are in.
- Opponent logos are optional (`opponents` in `schedule.js`). Without one a clean monogram shows.

## 12. Link preview

`site.host` is the address given to you, without `https://` and without a slash. `vite.config.js` turns it into the
full addresses the preview needs, together with the title and `site.description`. The picture is `public/og.jpg`,
1200 by 630, under 300 KB, made with Pillow from the real logo and a real photo or the signature idea. The one in the
kit is a placeholder. Look at yours at 150px wide: the name or the logo still has to read.

## 13. Team Room samples

- **Stats page**: takes the program's name, logo and colors by itself. The team on it is made up and every number is
  counted from one simulated play by play, so it always adds up. Keep the names in `statsDemo.js`, change only `seed`.
  `site.statsName` stays neutral ("<Mascot> Stats").
- The block "Built by a coach who uses it" is the only place on the site that names the builder's own program. Do not
  change a word of it. `scrub2.sh` checks.
- **Playbook**: general teaching diagrams. Never a real play.
- **Alerts, contact, camps, store**: sample forms. They send nothing, keep nothing and ask for no card. Keep the word
  Sample and the wording of the confirmations.

## 14. The audit

It walks every page that is switched on, each season and each player included, and lists only what is wrong. In your own
tab, with the preview running, set the width, load the site, then run:

```
await import("/tools/audit.js?" + Date.now()); (await window.__audit()).map((x) => `${x.kind} | ${x.page} | ${x.detail}`)
```

Once at 375 by 812 and once at 1280 by 800. Reload the page after changing the width. It takes a few seconds for 50 pages.
`__audit({ only: ["/roster"] })` checks one page, `{ skip: ["leftover words"] }` leaves a kind out.

| Kind | What it means and what to do |
|---|---|
| `data` | two files disagree, a title without a season, a photo without a size, a player who is not on the roster, a total with a record and no `source`, a season line with no `through`. Read every line: some are typing mistakes, some are real gaps in the sources |
| `sideways scroll`, `scrolls sideways inside` | the element named sticks out. Usually a long word or a fixed width in `own.css` or `hero.css` |
| `text spills out`, `text cut off`, `text on text`, `word broken` | a box is too narrow for its words. Shorten a value, mark a split with `\u00AD`, or check `--glyph` and `--display-scale` |
| `broken picture`, `picture too small`, `picture stretched`, `picture cropped hard`, `no alt` | the file is missing, is drawn over 1.3 times its size, has a wrong shape, or more than 45 percent of it is hidden. Use another slot or another file |
| `contrast` | under 4.5 to 1, or 3 for large text. Change the token of that ground, not the one element |
| `dead link` | a link to a page that is off, or to nothing |
| `small target` | something to tap that is under 32px tall |
| `dash`, `emoji or symbol`, `broken text`, `leftover words` | fix it in the data file |
| `footer too tall`, `menu does not open`, `headings`, `repeated id`, `hidden text`, `error` | as they say |
| `over a photo` | not a fault. The audit cannot measure it, so look at it yourself |
| `page heights` | always the last line, tallest first. A page far taller than the others needs a filter or fewer rows |

It sees each page as it opens. Opened menus are checked, but the viewer, forms after a tap and hover colors are yours.
`window.__site` and the data check exist only while previewing. They are not in the production build.

## 15. Leftovers

From `hs-programs`: `bash scrub2.sh <slug>`. It must end with `SCRUB: 0 hits`. It looks for the placeholder program,
the model sites, hex colors outside `theme.css`, long dashes, phone numbers, missing noindex tags, heavy pictures,
pictures nobody uses and pictures that are missing. A true word that trips it (a real opponent) goes in
`<slug>/scrub.allow`, one regular expression per line with a comment line above it that says why.

Replace the placeholder rows, not only the names in them: `/usr/bin/grep -rni "placeholder" src/data` should show nothing
but the comments that explain a shape, and those may go too. (Use `/usr/bin/grep`: the shell's own grep skips some folders.)

## 16. Phone checks

By hand at 375 wide, after the audit is clean. Take screenshots and read them like the head coach would. The big
numbers and the bars move once when a page first shows, and in a hidden tab that starts late: wait two seconds and take
the screenshot again before you call a number wrong.

- The first screen: whose site is it, without reading a word? Is the logo big and clean, is every head whole?
- Scroll the whole home page. No two sections in a row look the same, nothing repeats itself, it has an end.
- The countdown runs, the latest result is the right one, the count up numbers land on the real values.
- Open the menu. Every entry opens a page, and the page has something to say.
- Tap a player with stats, one without, then Previous and Next. Tap a title, a photo, the arrows in the viewer, Close.
- Sort the roster, filter the schedule, search the record book, the honors and the playoff games. "Show all" shows all.
- Count: the titles in big type, the banners and the rows in the table give the same number.
- Read every number in big type and ask who prints it. If the answer is "we added it up", it is in the wrong place.
- Next Level, Honors, All Time Greats and History open short, with a "Show all" button. The pros show their league under the name.
- Policies and Follow name only what this site has: check `sources`, `photoSources` and `by` in `site.js`.
- Send each sample form with nothing in it, then filled in. It must end with the note that nothing was sent.
- An address that does not exist (`/nothing`) shows the not found page.
- Then the main pages at 1280, the drop down menus included.
