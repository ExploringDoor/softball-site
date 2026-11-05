# Dying-platform lead list, November 2026

`dying-platforms-2026-11.csv` holds 182 youth and adult sports organisations whose current website sits on a platform that has shut down, is being retired, or has been abandoned by its owner. All 182 are season-long leagues, governing bodies, or operators with three or more events a year. Single-event tournament directors were skipped on purpose. Built 2026-11-04 from governing-body directories, re-verified by a second independent fetch of every URL the same day.

106 of the 182 rows carry a published email or phone (71 emails, 68 phones). The rest name the organisation and its directory entry; the directory or the archived site is where to look for a person.

## Counts

| Sport | Rows |
|---|---|
| Softball | 88 |
| Baseball | 55 |
| Basketball | 33 |
| Multi-sport | 6 |

| Platform family | Rows |
|---|---|
| LeagueLineup (dead) | 72 |
| FrontPage-era / hand-coded static | 20 |
| Dead, hijacked or parked domain | 18 |
| Blue Sombrero / Sports Connect legacy | 17 |
| SportsEngine Sitebuilder legacy | 12 |
| Google Sites | 9 |
| GoDaddy Website Builder | 9 |
| HomeTeamsONLINE (dead) | 8 |
| Other stale | 4 |
| Homestead | 3 |
| Weebly | 3 |
| TeamPages (legacy Active) | 3 |
| Wix | 3 |
| eteamz (dead) | 1 |

Top states:

| State | Rows |
|---|---|
| NJ | 29 |
| PA | 26 |
| MD | 13 |
| NY | 13 |
| FL | 10 |
| MA | 10 |
| OH | 10 |
| CA | 7 |
| VA | 6 |
| CT | 5 |
| IL | 5 |
| TX | 5 |

Verification: 180 of 182 rows `confirmed` by the second fetch, 2 marked `check` (see Detection rules).

## Columns

| Column | Meaning |
|---|---|
| organization | Legal or common name, with town in parentheses where the name alone is ambiguous |
| sport | Softball, Baseball, Basketball, or Multi-sport |
| state | Two-letter code |
| size_signal | What was visible: teams, divisions, age groups, member orgs, events per year |
| platform | Platform family detected (see Detection rules) |
| detection_evidence | What the researcher saw: redirect target, HTML marker, generator tag, Wayback snapshot date |
| url | The URL the directory links to, or the organisation's own domain |
| contact_name, email, phone | Only as published on the site, the archived site, or the directory. Nothing guessed. |
| site_does_today | What the current site actually offers, or "nothing" if it errors |
| multi_event_or_season | Y for every row by construction |
| reason_to_buy | One line on why a league site is worth money to them now |
| source_directory | The directory page the organisation was found in |
| verified_by, verify_status, verify_evidence | Second-fetch result from the merge script, 2026-11-04 |

## Sources used

Researchers started from directories, harvested every outbound member-league or operator link, and tested each link. Google-style search was used only to find the directories themselves and to recover contact names.

**Veins that produced rows**

- **Senior Softball-USA league directory** (`seniorsoftball.com/<region>` and `?league=ID` pages). About 300 member leagues nationally with team counts, named commissioners, phones, and a "Visit website" link. Produced most of the adult softball rows. The region pages return HTTP 404 but still render the full list.
- **Wayback Machine CDX index of LeagueLineup** (`web.archive.org/cdx/search/cdx?url=leaguelineup.com/welcome.asp*&from=2025`). 479 organisation slugs captured in 2025 or 2026. Each slug's last snapshot gave the name, divisions, schedule year and contacts. Today every one of these URLs redirects to stacksports.com and returns 403. Fetch snapshots with a Safari user agent; the default curl agent is blocked by Incapsula.
- **Babe Ruth Southeast Region network** (`brlseregion.com/sernetwork`). Links the region's nine state bodies, all on 1990s templates, with commissioner emails. Virginia's state site in turn links its eleven district sites.
- **American Legion Baseball state links** (`legion.org`). A clean sweep of 51 state programmes; seven were dead, hijacked, parked, or on legacy SportsEngine.
- **Babe Ruth Mid-Atlantic and New England region pages**, Southern New Jersey Babe Ruth's Blue Sombrero site (links two dead LeagueLineup districts), and Northern New Jersey Babe Ruth.
- **softballconnected.com/tournament-organizations**. 241 named fastpitch tournament operators in IL, IN, KY, MO, OH, TN with phones. Returns 403 to curl but the list is readable in a browser; operators' own domains were then probed.
- **Township and county "sports organizations" pages** in PA, NJ, MD, VA, GA, OH, MI (South Park Twp, Winslow Twp, Deptford Twp, North Whitehall Twp, York Twp, Barnegat, Ocean City NJ, Hanover County VA, St. Mary's County MD, Henry County GA). Many still link dead LeagueLineup URLs with the president's name and phone beside them.
- **Archdiocese CYO pages** (Philadelphia regions 11 and 19, Newark's Essex County league, Baltimore CYO). Parish leagues of 20 to 50 teams on hand-coded sites or dead LeagueLineup pages.
- **norristownsoftball.com/2023area.html**. A volunteer-maintained list of 35 southeast Pennsylvania adult leagues with team counts. No links, but it surfaced Millennium Softball (36 teams) and Bux-Mont (15). Blocked to curl; readable by browser.
- **NESB (USA Softball New York) RegisterPlay event API**, read in the browser. 305 regional listings grouped by director surfaced season-long leagues and multi-event operators whose own sites were then found and tested.
- **Member-club pages** that link their league: Bux-Mont Connie Mack (Homestead), AABC Travel Baseball (Google Sites), CRAB League (LeagueLineup), York County Baseball (Google Sites hub with six dead LeagueLineup league sites).

**Veins that were dead ends, so nobody repeats them**

- USA Softball state association sites are now RegisterPlay portals behind a Cloudflare JavaScript challenge. curl and WebFetch both get 403, and the portals no longer have "Leagues" or "Links" pages at all. The national usasoftball.com state pages list commissioners only.
- USSSA, NSA/Global Sports, ISA, TAAF, Nations Baseball state pages list events, not affiliated leagues, and carry no director site links.
- AAU district pages (`aausports.org`) return 403 to every fetch method.
- Dixie Youth (now Diamond Youth Baseball) is entirely on the modern TeamPass platform with no member-league links. PONY zone sites are Blue Sombrero shells run by HQ with no league directory.
- eteamz.com no longer resolves at all, and no directory still linking to it turned up. One eteamz row survived via the SSUSA directory.
- Baltimore County rec councils, Culpeper VA, Gwinnett GA, Middlesex NJ, and most .gov parks pages block curl.
- The Little League league finder has no district contact data; see "What is deliberately not here".

## Detection rules

Every row's URL was fetched twice: once by the researcher who found it, and once more by the merge script on 2026-11-04 with `curl -sL -m 20` and a desktop Chrome user agent. The merge script's result is in the three trailing columns (`verified_by`, `verify_status`, `verify_evidence`). `confirmed` means the second fetch independently showed the same platform marker or the same dead result. `check` means the second fetch did not reproduce the marker (often a WAF block, a redirect to Facebook, or a platform detected from a sub-page rather than the home page); treat those rows as probable and look before you call.

| Platform label | What counts as evidence |
|---|---|
| LeagueLineup (dead link) | A directory still links to `leaguelineup.com`, and the URL now fails, parks, or redirects to the shutdown notice. LeagueLineup closed 2026-08-31. Size and contact details for these rows come from the directory listing or the last Wayback Machine snapshot, and the snapshot date is in the evidence column. |
| eteamz (dead) | `eteamz.com` or `eteamz.active.com` URL that no longer resolves. Active Network retired the product. |
| HomeTeamsOnline (dead) | `hometeamsonline.com` sites returning a platform-wide connection error during the whole research window. A second homeless-league wave worth watching. |
| Weebly | Host on `*.weebly.com`, or HTML containing `weebly.com`, `_W.configDomain`, `editmysite`, or "Powered by Weebly". |
| Wix free | Host on `*.wixsite.com`, or `wixstatic` assets plus the free-plan ad banner. Paid Wix on a custom domain is listed only when the content is at least two seasons stale. |
| SportsEngine Sitebuilder legacy | Host on `*.sportngin.com`, or `sportngin` assets with the old `ngin` markup, or a SportsEngine page whose latest season is a past one. |
| Blue Sombrero / Sports Connect legacy | `bluesombrero.com` assets or a `*.bluesombrero.com` host (the old DotNetNuke shell), as opposed to the current Sports Connect `clubs.bluesombrero.com` sites, which were rejected when current. |
| FrontPage / old static | `<meta name="GENERATOR" content="Microsoft FrontPage">` or a similar generator (CuteHTML, CoffeeCup, Word HTML), or table layout with no viewport meta and a copyright before 2021. Also Homestead, Tripod, Angelfire, Boardhost. |
| Google Sites / GoDaddy builder / IONOS / TeamPages | Host or asset markers (`sites.google.com`, `wsimg.com`, `godaddysites`, IONOS MyWebsite, `teampages.com`). Kept only when the org is a season-long or multi-event operator with no registration or standings tooling. |
| Dead link (domain hijacked / parked) | The directory's link now serves spam, a casino redirect, or a registrar parking page. The organisation still exists in the directory and usually on Facebook. |
| Other stale | Any platform whose latest visible season is 2024 or earlier. The stale year is in the evidence column. |

Rows were rejected when the second fetch showed a current, maintained site on TeamSnap, LeagueApps, current SportsEngine or Sports Connect, Squarespace, Crossbar, TeamPass, or a WordPress site updated this year.

## What is deliberately not here

- Little League districts and Little League chartered leagues. Adam's direction on 2026-11-04: no money in them. Two research veins (24 Northeast rows plus a stopped Midwest/South/West run) were dropped before the merge.
- Single-event tournament directors.
- Organisations whose only web presence is Facebook with no prior site to detect a platform on. Several large ones turned up (North Jersey Senior Softball Conference, 72 teams; Union County NJ Senior Softball, 20 teams) and are listed at the end of this README as "no site at all" prospects rather than in the CSV.

## Ten best leads

Ranked on size, urgency of the platform failure, and whether a named person with an email or phone is already in the row.

1. **Babe Ruth Leagues of Virginia** (VA, baseball + softball). State body with 72 leagues in its 2026 database and 11 districts, running on a 2005 hand-coded template; two district sites are on the same template and one returns 503. Commissioner email published. One sale covers a state plus eleven districts.
2. **Babe Ruth League Southeast Region** (SC, nine state networks). The region hub and all nine state bodies share the same 1990s template; Florida's softball body is dead LeagueLineup. Emails published for every state commissioner. The region's annual meeting is 6 to 7 November 2026 in Myrtle Beach, which is this week.
3. **Harris County Senior Softball League** (TX). 28 teams in four divisions on legacy Blue Sombrero; email published. The largest single adult league in the file.
4. **York County Baseball** (PA). An umbrella for six leagues (13-19, 12U, and others) whose Google Sites landing page links six separate dead LeagueLineup sites under one president, with name, email and phone published. Six sites to replace with one.
5. **Bux-Mont Connie Mack Baseball League** (PA). 27 to 40 member organisations across Bucks and Montgomery counties on a Homestead site; email published. In Adam's backyard.
6. **Millennium Softball / USA Softball of PA district** (PA). 36-team Sunday league in six divisions plus a 32-team event, standings living on a Boardhost forum. Contact name published, no email; the Norristown area page lists the commissioner. Local.
7. **POPS Softball (Past Our Prime)** (NY). 38 teams in 40+ and 50+ divisions on Google Sites, with a named contact and email.
8. **Cape Cod Youth Basketball League** (MA). Nine town programmes and about 125 teams on a 2003 hand-coded site; president's name, email and phone published.
9. **North/West Bergen/Passaic Basketball League** (NJ). Multi-town travel league, grades 2 to 8, charging $1,675 per team, whose standings, schedule and roster apps all 404. Contact name, email and phone published. The fee level says they have budget.
10. **New Hampshire American Legion Baseball** (NH). 38 teams in Senior and Junior districts on Microsoft Word-generated HTML from 2007; state contacts published. One of seven Legion state programmes in the file.

Close behind: Hudson Mohawk District 7 Travel Softball League (NY, USA Softball district travel league 8U to 17U, stale GoDaddy site, full contact); USA Softball of Connecticut (state association on GoDaddy with PDF forms, commissioner phone and email); Long Island Senior Softball Association (33 teams, dead domain, phone); Pennsylvania Babe Ruth League state body (dead LeagueLineup, email); NYC Middle School Basketball League (26-year citywide league, dead LeagueLineup, full contact).

## "No site at all" prospects (not in the CSV)

These surfaced in directories with real size but no website to detect a platform on, so they fail the file's own rule. They are still worth a call.

- North Jersey Senior Softball Conference, 72 teams (SSUSA directory)
- Union County NJ Senior Softball, 20 teams, about 500 players, standings only via goleader.com
- Capital District NY senior softball, 14 teams
- Lanco Senior Modified (PA), 12 teams
- Sylvania OH senior softball, 17 teams
- Lehigh Valley Knee-Hi Basketball League (PA), about 22 teams
- Muhlenberg Sunday (27 teams), Del Val Synagogue (18), Palmer Twp Easton (15), Kingston Rec (15), Upper Merion Coed (13) adult softball leagues on the Norristown area list

## Follow-ups a second pass could add

- The remaining ~190 SSUSA league pages (Florida and California heaviest) were not fetched to stay inside the request budget.
- About 25 multi-event operators from the USA Softball New York event feed (In The Net, Palmyra PA, 28 events; WJW/Olaff NJ, 18; Prime Events NJ, 14; Kelbaugh, Hagerstown MD; JT Wheatley, Delmar DE, 10) could not be matched to a website once the search budget ran out.
- A Facebook check of the 35 LeagueLineup orphans before outreach, to confirm none has quietly moved.
- Nine league domains from Connecticut and New Jersey district pages that were NXDOMAIN (Killingly, Mansfield/Ashford, Pomfret, Killingworth, Hackensack, Kenilworth, Watchung, Geddes) were left out because a dead domain alone is not a platform.

## How it was built

Eight researchers each took one directory vein, fetched every candidate's home page with curl, and wrote a CSV with the shared header. A merge script deduplicated by host and by LeagueLineup slug, dropped Little League rows and one Canadian league, normalised the sport labels, then fetched every remaining URL a second time and recorded the result in the three trailing columns. No outreach was made and no one was contacted.
