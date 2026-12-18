# Fast Wizards Softball demo: sources

Built 2026-12-18. Every fact on the site comes from one of the pages below. Nothing was made up.

## The club's own site (fastsoftball.org, a Wix site), read 2026-12-18

| Fact group | Where it came from |
| --- | --- |
| 20 teams, age groups, head coaches (2026/2027 season) | https://www.fastsoftball.org/ourteams |
| Longer team names (Gold Evolution, Gold Knockouts, Elite Havoc 2K11, Elite 09) | "Meet our teams" table on https://www.fastsoftball.org/ |
| Our Story, staff names, titles and bios, Board of Directors, Wizards World description and feature list, founded 2007 | https://www.fastsoftball.org/copy-of-our-teams (the About page) |
| Staff phone numbers and emails, address | "Contact Us" on https://www.fastsoftball.org/ |
| Pro shop paragraph | https://www.fastsoftball.org/more-about-me (an older About page, not in the menu) |
| Three tournaments: 2027 dates, entry fees, gate fees, game guarantees, Tourney Machine links | https://www.fastsoftball.org/tournaments |
| NWO Spring Softball League (2027 dates, fees, rules) | https://www.fastsoftball.org/spring-ball |
| Wizard Fall Ball League (2026 dates, fees) | https://www.fastsoftball.org/fallball |
| Practice sites: Wizards World, Church Fields at 13101 Five Point Rd. | https://www.fastsoftball.org/all-calendars |
| College Prospect Camp text and the 2024 flyer (date, place, six schools) | https://www.fastsoftball.org/collegeprospectcamp (not in the menu) |
| Six parent questions and answers, what the Wizard fee covers | https://www.fastsoftball.org/faq-s (not in the menu) |
| Facebook, X and Spirit Wear store links | header and footer of fastsoftball.org |
| List of every page on the site | https://www.fastsoftball.org/pages-sitemap.xml and /event-pages-sitemap.xml |

## Images (all from the club's own site, static.wixstatic.com/media/1f664e_...)

- `img/logo-color.webp` (blue script logo), `img/logo-white.webp` (white script logo), `img/w-mark.webp` and `img/icon.png` (the W): home page, About page and site header.
- `img/staff/*.webp`: the eight Board of Directors photos on the About page. Matched to names by their order in the page source (photo, then name).
- `img/facility/*.webp`: the Wizards World photo collage on the About page. `collage.webp` is the whole image; the other five are its panels, cut apart, not cropped into.
- `img/events/rizing-starz.webp`, `farley-memorial.webp`, `wind-down.webp`: tournament logos from the Tournaments page.
- `img/events/prospect-camp-2024.webp`: the flyer on the College Prospect Camp page, shown whole.
- There are no player or game photos on the club's site, so the demo uses none.

## Rosters (19 players on 2 teams)

- Source: the club's SportsRecruits organization page "Wizards Fastpitch" (Holland, OH, website fastsoftball.org, Director Lizzie Smith, coach Mike Wilkin), as archived by the Wayback Machine on 2026-03-09:
  http://web.archive.org/web/20260309000153/https://sportsrecruits.com/organization/wizardsfastpitch
- "WIZARDS ELITE 09 - SMITH (2027/28)": 9 players. Used for the club's 17U "Wizards Elite 09" (Lizzie Smith).
- "WIZARDS ELITE 2011 - WILKIN": 10 players. Used for the club's 15U "Wizards Elite Havoc 2K11" (Mike Wilkin).
- Carried over: jersey number, name, grad year, positions. Nothing else.
- The 2025 event list on the recruiting page ("Showcases the club played in 2025") is from the same archived page.
- IMPORTANT: on 2026-12-18 the live addresses sportsrecruits.com/organization/wizardsfastpitch and its two team pages return "Page Not Found", while other clubs' pages there load normally. The roster was public in March 2026 and is still in search results, but the club may have taken the page down since. These are also last season's lists, so the 2026/2027 rosters may differ. If that is a worry, emptying `players` in `js/rosters.js` turns both teams back to "Roster posts here".
- The other 18 teams: no public roster found. They show "Roster posts here".

## Commits and alumni

- None shown, and there is no commits page. The club's site has no commits or alumni list.
- sportsrecruits.com/committed/wizardsfastpitch exists but loads its list by script; no names could be read.
- FieldLevel has a "FAST Wizard Softball" placements page (fieldlevel.com/j3d6m76w/softball/placements) that a search result summarized as listing Owens CC, Adrian, Bethany, Schoolcraft and Siena Heights, but the page is script drawn and no names could be read or checked. Left out.
- A University of Toledo 2022 roster lists a player whose club was "Bellevue FAST Wizards". Could not confirm that is this club. Left out.

## Checked and found blocked or empty

- USSSA, PGF, Alliance Fastpitch, Triple Crown, Perfect Game, NSA: searches found no Fast Wizards team pages. The club's tournaments are USA Softball sanctioned, and USA Softball has no public rosters.
- Five Tool Youth has 2024 team profiles ("Wizards Devine 2024", "Fast Wizards B & B 2024") but answers with a Cloudflare check (403). Not pushed.
- sports.bluesombrero.com (an older Wizards site): 403. Not pushed.
- softballconnected.com team pages for the club: zero players listed.
- The club's Facebook and X pages were not read (no browser tools on this job).

## Where the club's own site disagrees with itself

1. Octavia Abraham's team is "13u" on the Our Teams page and "14u" in the home page table. The demo uses 13U (the page titled 2026/2027 season).
2. Lizzie Smith's team is "Wizards Elite - Smith 17u" on Our Teams and "Wizards Elite 09 - Smith" on the home page.
3. The first tournament is "Rising Starz, May 14-16, 2027" on the home page and "Rizing Starz, May 15-16, 2027" on the Tournaments page (and "Rizing Starz" on its logo). The demo uses the Tournaments page.
4. The About page says a 5600 sq. ft. "turf Infield"; the older /more-about-me page says a 5600 sq. ft. "Dirt Infield". The demo uses turf (the photos show turf).
5. Martin Drain's bio says he founded Fast Wizards in 2007; the Spring Ball page says the spring league is in its 28th year. Both are shown as written.
6. The Spring Ball page says the league serves "NW Ohio and SW Michigan". Left out of the demo.
7. The Fall Ball page still describes the 2026 season (started August 16, 2026). Shown as the 2026 season.
8. softballconnected.com lists a different phone number (419-861-0100). The demo uses the numbers on the club's site.

## Small edits to quoted text

- Martin's bio: "He's love and passion" changed to "His love and passion". Lizzie's bio: "has a head coach" changed to "as a head coach".
- FAQ: "Wizard PLayer Fees" to "Wizard Player Fees", "8 month" to "8 months", "payment play" to "payment plan".
- Prospect camp text: "design specifically" to "designed specifically".

## Left out because it could not be confirmed

- Dues in dollars (the club posts none), tryout dates (none posted), a date for the next prospect camp (none posted).
- Assistant coaches (none listed anywhere), sponsor names (logos only, no names in the page text).
- The city for Church Fields, 13101 Five Point Rd. (the club gives no city).
- Three "unassigned" players on the archived SportsRecruits page (no team given).
