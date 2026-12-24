# Program site template: how to build a site from it

This folder is a working site for a made up program ("Template High Hawks"). Copy it, replace
the data, give it the program's own look. Read SITE-RULES.md first: the truth rules and the look
rules there apply to everything below.

Every name, score, date and number in the template is a PLACEHOLDER. None of it may survive in a
real site. Search your folder for `Placeholder`, `Template High`, `Hawk`, `Sampleville` and
`example.com` before you call it done (the word Sample stays only where a feature is a demo).

## 1. Copy it

From the worktree root. `<slug>` is your folder name (for example `dematha`). Your folder may
already hold `research/` and `_work/`: this copy leaves them alone.

```
rsync -a --exclude dist --exclude TEMPLATE.md hs-programs/_template/ hs-programs/<slug>/
```

Do not run `npm install`. Every site shares `hs-programs/node_modules`. Do not edit
`.claude/launch.json` or anything outside your folder.

## 2. Build and preview

```
cd hs-programs/<slug> && ../node_modules/.bin/vite build
```

Preview with the in-app browser: `preview_start` with the launch name `hs-<slug>` (already in
`.claude/launch.json`, one port per site). Open ONE tab of your own with `tabs_create`, pass its
tabId on every call, close it and `preview_stop` when you finish. Never start a browser or any
other app from Bash.

Every page has a real address: `/schedule`, `/championships`, `/season-2024-25`. `vercel.json`
sends them all to the app and marks the site noindex. `index.html` also carries the noindex tag.
Leave both.

## 3. What is in the folder

```
index.html            fonts link only. Title, description and colors fill in from the data
vite.config.js        fills index.html from src/data/site.js and src/theme.css. Leave it
public/               logo.svg, mark.svg, photos/, logos/ (opponent logos, optional)
src/theme.css         THE LOOK: every color, font and shape token
src/own.css           this program's own touches (empty in the template)
src/site.css, src/pages.css, src/pages/stats.css   layout. No colors of their own
src/data/             EVERY program fact. The only place you type facts
src/lib/derive.js     arithmetic over the data (records, next game, milestones)
src/lib/statsSim.js   the sample stats engine for the stats page
src/pages/            one file per page
src/App.jsx           top bar, menu, footer, page switching
```

## 4. The data files (`src/data/`)

Pages never hold a program fact. Fill these files and the pages follow. Each file starts with a
comment that describes its shape in full. An empty list always gives an honest empty state
("Roster posts here"), so leave out what you could not confirm instead of guessing.

| File | Holds | Short example |
|---|---|---|
| `site.js` | Identity, hero words, social links, `flags`, `nav`, optional home overrides | `mascot: "Hawks"`, `season: "2026-27"`, `timeZone: "America/New_York"` |
| `schedule.js` | This season's games | `{ iso: "2026-12-29T18:00:00-05:00", opp: "Mock Heights", site: "N", place: "Sample Arena", type: "tournament", event: "Holiday Classic" }` then `result: { us: 61, them: 55, ot: 1 }` when final |
| `roster.js` | Varsity roster | `{ num: "3", name: "Casey Demo", pos: "G", ht: "6-0", cls: "So." }` |
| `coaches.js` | `headCoach`, `staff`, `coachHistory` | `careerBase: { w: 359, l: 167, through: "2025-26" }`, `milestones: [{ n: 300, date: "2023-01-10", text: "Win 300, on the road." }]` |
| `seasons.js` | One row per season, plus `seasonDetail` (older seasons with game data) | `{ season: "2025-26", w: 24, l: 5, coach: "Chris Sample", league: "11-1", finish: "Conference and district champions", postseason: "State quarterfinal" }` |
| `lastSeason.js` | The season that just ended, game by game | `games: [{ date: "2025-12-05", opp: "Demo Academy", site: "H", us: 62, them: 46, tag: "Conference", top: "Quinn Lorem 25" }]` |
| `titles.js` | `levels` (kinds of banner), `titles`, `deepRuns` | `{ year: 2019, season: "2018-19", level: "state", coach: "Chris Sample", record: "27-2", opponent: "Ipsum Catholic", score: "61-55", site: "State Arena" }` |
| `records.js` | `records` (groups of rows) and `thousand` | `{ label: "Points", value: "47", holder: "Morgan Tester", when: "Jan. 23, 1987", note: "vs Sample Valley" }`, `{ name: "Morgan Tester", points: 1912, classOf: 1987 }` |
| `alumni.js` | `college`, `pros`, `greats`, `hall`, `alumniAsOf` | `{ name: "Taylor Proxy", classOf: 2023, school: "Ipsum University", level: "NCAA Division I", pos: "F", year: "Sr.", line: "17 points, 9 rebounds vs Demo State", lineDate: "2026-12-21" }` |
| `moments.js` | Dated moments for "on this date" | `{ month: 3, day: 23, year: 2019, text: "A second state title.", href: "/championships" }` |
| `press.js` | Links to published stories | `{ date: "2026-12-19", outlet: "Sampleville Gazette", title: "Headline as printed", url: "https://...", season: "2026-27" }` |
| `photos.js` | `gallery`, `wall` (home), `heads` (photo behind a page heading), `photoCredit` | `{ src: "/photos/2026-huddle.jpg", alt: "The team huddles before tip off", w: 1600, h: 1067, season: "2026-27", pos: "50% 20%" }` |
| `news.js` | Short posts written for the site | `{ date: "2026-12-22", title: "...", tag: "Recap", body: ["Paragraph."] }` |
| `history.js` | `historyIntro` and `eras` for the timeline | `{ years: "1961 to 1979", title: "The first teams", text: ["..."], points: [{ year: 1968, text: "First conference title." }] }` |
| `standings.js` | League table, with the date checked | `{ team: "Template High", w: 5, l: 1, cw: 3, cl: 0, us: true }` |
| `rivalry.js` | All time records against opponents | `{ opp: "Sample Valley", w: 71, l: 48, first: 1961, rival: true, name: "The Valley Game", meetings: [{ date: "2026-12-08", us: 61, them: 55, site: "A" }] }` |
| `jerseys.js` | Who wore each number, `retired` | `"23": [{ name: "Jordan Example", years: "2023 to 2026" }]` |
| `camps.js` | Camp sessions. `campsReal: false` labels them Sample | `{ id: "summer-1", name: "Summer Camp, Week 1", dates: "June 21 to 24, 2027", time: "9:00 AM to 12:00 PM", ages: "Grades 3 to 5", price: 120, where: "Example Fieldhouse" }` |
| `store.js` | Sample store items | `{ id: "tee", name: "Warm up tee", price: 22, sizes: ["S", "M", "L"] }` |
| `sponsors.js` | `sponsors` (REAL ones only, usually `[]`), `sponsorLevels` (sample), `supportWays` | `{ name: "Banner", price: "$1,000", gets: ["Banner in the gym all season"] }` |
| `statsDemo.js` | The made up team on the stats page | `{ num: "12", name: "Devon Mockup", role: "forward", start: true }`, `seed: 7` |

Things the site works out for you, so never type them twice:
- This season's record, streak, next game, countdown and latest result come from `schedule.js`.
- All time wins = every season in `seasons.js` with a known record, plus this season's finals.
- Head coach wins = `careerBase` plus this season's finals. Set `careerBase.through` to last season.
- Title counts, the ticker, the count up numbers and the milestone bars come from `titles.js`,
  `seasons.js` and `coaches.js`. To write your own instead, fill `ticker`, `countUp` or `chase`
  in `site.js`.
- A season gets its own page (`/season-2024-25`) as soon as it has `games` in `seasonDetail`.
  The Every Season table and the Championships table link to it on their own.

Rules for the data:
- `iso` game times need the UTC offset of the home gym (`-05:00` Eastern in winter, `-06:00`
  Central, `-07:00` Mountain, `-08:00` Pacific) and `site.timeZone` must be that zone.
- Spell an opponent the same way in every file. Spell a coach the same way in `seasons.js`,
  `titles.js` and `coaches.js` (the filters and the coach page match on the name).
- A season with no confirmed record: `w: null, l: null`. It shows "Record not found" and stays out
  of the totals.
- Count against the source: if the school says 24 league titles, `titles.js` lists 24.
- Menu labels and a few headings accept `{mascot}`, `{league}`, `{stats}` and `{school}`.

## 5. Switching things off (`flags` in `site.js`)

- `flags.pages.<id>: false` removes that page from the menu, the footer, every link on other
  pages, and its address (which then shows the "page not found" view). Ids: schedule, roster,
  coaching, coach, news, lastseason, standings, press, photos, history, championships, seasons,
  records, thousand, nextlevel, alumni, rivalry, jerseys, camps, store, sponsors, support, follow,
  contact, policies, teamroom, playbook, alerts, stats.
- Three pages also need data and drop out by themselves when it is empty: `rivalry` (needs
  `series`), `jerseys` (needs real numbers in `jerseys`), `coach` (needs `headCoach.name`).
- `flags.home.<block>: false` removes a home block: countdown, lastResult, ticker, countUp,
  chase, banners, feature, upcoming, onThisDate, alumni, press, photoWall, teamRoom. A block with
  nothing to show also leaves itself out.
- `flags.editNote: false` drops the "Edit this site from your phone" explainer on the Team Room.
- The menu itself is `nav` in `site.js`: reorder it, rename groups, move pages between groups.

When history is thin, switch pages off instead of leaving a row of empty states in the menu.

## 6. The look (`src/theme.css`, `index.html`, `src/own.css`)

The template look (dark green and orange, slanted condensed type) is a stand in. No site may ship
with it. Change, in this order:

1. Colors in `src/theme.css`, taken from the program's real logo. `--primary` is the dark team
   color, `--accent` the bright one, `--on-accent` the text color that reads on the accent
   (dark on gold or orange, white on red or royal). Tint `--bg` and `--surface` toward the team
   color so the page is not plain black.
2. Fonts: put the Google Fonts link for your assigned display font and a body font in
   `index.html`, and name the same families in `--font-display`, `--font-label` and
   `--font-body`. Then set `--display-style` (italic or normal), `--display-weight`,
   `--display-case`, and `--display-scale` (1 suits condensed faces, a wide face needs about .72
   so headings do not shout). `--glyph` is the average letter width (about .5 condensed, .62 wide):
   it keeps the hero words inside a phone screen whatever their length.
3. Shape: `--skew` (0deg for upright buttons), `--rule-weight`, `--mast-rule`. Keep `--corner` 0.
4. Signature motif hooks, all in `theme.css`: `--motif` (the faint pattern on bands, page heads
   and the hero), `--banner-clip` (pennant, swallowtail, shield or flat banners), `--mark-clip`
   (the small mark before labels and between ticker items), `--mono-clip` (opponent monograms),
   `--court` (the strip behind the home schedule), `--watermark`, `--grain`.
5. `site.hero.layout` in `site.js`: "stack", "split" or "center". `site.footWord` is the big faint
   word across the footer.
6. Anything the tokens cannot do goes in `src/own.css` (loaded last). It lists the safe hooks.
   Read colors from the variables there too.

Do not put a hex color anywhere except `theme.css` (the scrub check fails on it). White and black
with alpha (`rgba(255,255,255,.2)`) are fine.

## 7. Logo and photos

- Logo: the school's own file, transparent, made for a dark background. Save it in `public/`
  and point `site.logo` at it (`/logo.png` or `/logo.svg`). Set `--watermark: url(/logo.png)` in
  `theme.css` to match. Replace `public/mark.svg` (the browser tab icon) or point `site.mark` at
  the logo. The logo is never stretched: every place it shows uses its own proportions.
- Photos go in `public/photos/`. Delete the four `placeholder-*.svg` files when real ones are in.
  Look at every photo (Read tool) before listing it.
- `site.hero.photoWide` shows on big screens, `photoTall` on phones. With both "" the hero falls
  back to the motif and still looks finished.
- Every cropped photo takes `pos` (object-position). Keep it near "50% 20%" so heads stay in.
  Mark a whole team photo `whole: true` in the gallery and never use it in a cropped slot.
- The gallery viewer fits tall photos to the screen (`max-height: calc(100dvh - 96px)`). Do not
  change that.
- `heads` in `photos.js` puts a photo behind a page heading. Pages without one show the logo
  watermark.

## 8. The Team Room demos

- Stats page (`/stats`): named by `site.statsName` (keep it neutral, for example
  "<Mascot> Stats"). It takes the program's name, logo and colors by itself. The team on it is
  made up on purpose: keep the names in `statsDemo.js` obviously fake and never put a real
  player there. Change `seed` to get a different sample season. Every number is counted from one
  simulated play by play, so the page always adds up. Do not hand edit numbers into the page.
- Playbook (`/playbook`): generic teaching diagrams only. Never add a real play.
- Alerts, contact, camps and store: sample forms. They send nothing, store nothing, and ask for
  no card. Keep the "Sample" notes and the confirmation wording.

## 9. Scrub check

From `hs-programs`:

```
bash scrub.sh <slug>
```

It scans your source, your `research/` folder and your built `dist` for anything from the two
model sites, colors outside `theme.css` and long dashes. It must end with `SCRUB: 0 hits`.
Build first so `dist` is current. Then clear the template's own placeholders:

```
/usr/bin/grep -rniE "placeholder|template high|hawk|sampleville|example\.com|chris sample" hs-programs/<slug>/src hs-programs/<slug>/public hs-programs/<slug>/index.html
```

(Use `/usr/bin/grep`. The shell's own grep can skip ignored folders.) The only hits allowed are
code comments in the data files that explain a shape. `Hawk` must be gone unless your mascot is
a hawk.

## 10. Phone checks (375 wide first, then about 1280)

Run these in your own preview tab on every page in the menu, plus one address that does not
exist:

- No sideways scroll: `document.documentElement.scrollWidth` equals the window width. Wide
  tables (box score, every season) scroll inside their own frame, not the page.
- The hero words fit on one line each at 375. If not, shorten `hero.line1` / `line2` or lower
  `--glyph` only after checking the real font.
- The logo is big and never stretched, in the top bar, the hero, the next game ticket (desktop)
  and the footer.
- No head cut off in any photo slot. The gallery viewer shows a tall photo whole.
- The countdown ticks, the latest result strip shows the right final, the ticker moves slowly,
  the count up numbers land on the real values, the milestone bars fill.
- Every menu item opens a page. Every button and row that looks clickable goes somewhere. Check
  the phone menu (it scrolls) and the desktop drop downs.
- Forms on dark blend in (no white boxes). Each sample form reaches its "nothing was sent"
  confirmation.
- The footer is under one phone screen and carries the line "Sample site built for <Program> by
  Main Line Web Design. Not the school's official site."
- No console errors, no broken images.
- No dashes as punctuation and no emoji in any visible text. A quick test in the page:
  `document.querySelector("#root").innerText.match(/—|–| - /g)` must be null on every page.
- Turn a few flags off and on once to be sure the menu and the home page still read well.
