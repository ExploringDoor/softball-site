# Cincy Legends Baseball demo: sources

Everything about the real club came from the pages below, read on 2026-12-18 with plain `curl`. Nothing about the real club, its teams, players, commits or coaches was invented.
All club facts live in `js/data.js`.

One extra team, "16U Sample", is invented from top to bottom and is labeled as sample data everywhere it shows. It is described in the last section, "Sample data".

## Club identity, logo, colors
- Wordmark (`img/logo-white.png`, black copy `img/logo-black.png`), LB icon (`img/icon.png`), LB crest with motto (`img/lb-crest.jpg`): https://cincylegendsbaseball.com/ (files under `/wp-content/uploads/2022/08/` and `/2023/02/lb.png`).
- Black and white palette: the logo, and the club's own media day headshots (black LB backdrop, black jerseys).
- Motto ("Legends exist to last forever; but only by integrity, hustle, dedication, education and selflessness."): home page.
- "2027 boasts 12 high level competitive teams": home page. The 12 team names: the site menu.
- Facebook link, BSN Sideline team store link, sponsor names (State Farm, Akadema, Clean Eatz West Chester, Weisbrot Family Dentistry, Ulland Insurance, First In Last Out CPR): home page sponsor block (image file names and link targets).

## Club leaders
- Kyle Chapman (President), Wes Milburn (Director of Player Development), their email and phone: https://cincylegendsbaseball.com/tryouts/
- Danny Bell (Vice President), Jessica Buringrud (Treasurer): https://cincylegendsbaseball.com/about-us/ (page last edited 2022 and not in the menu, so these two may be out of date).
- Strength trainers Ben and Julie, West Chester Fitness Club: https://cincylegendsbaseball.com/strength-trainers/

## Teams, coaches, rosters
Public K Sports team profiles (Playbook365), found through the 2027 K Sports Spring League and Turfmania 2 team lists:
- 9U: head coach Matt Brisben. https://play.ksportspro.com/public/team/details/2027-tournaments/3c1cbc9c-eb18-4b7d-874f-f06851ec8252 (profile lists one player only, so the demo says "Roster posts here").
- 10U Johnson: Rusty Johnson, Aaron Tiplady, Jeffrey Benhase, 12 players with number, class and position. https://play.ksportspro.com/public/team/details/2027-tournaments/a49cd361-4247-4e92-883a-0633914660d8
- 12U Franke: Jon Franke, Greg Sulesky, level AA, 14 players. https://play.ksportspro.com/public/team/details/2027-tournaments/4f65de4b-ab8b-4bb5-8e3e-02f79a1e565e
- 13U Blinn: head coach Brian Blinn. https://play.ksportspro.com/public/team/details/2027-tournaments/ea9ebb5c-e730-4cdb-899f-a00eedb422a8
- 14U Price: head coach Jay Price, level AAA. https://play.ksportspro.com/public/team/details/2027-tournaments/b5c3a843-e8f5-4dbd-9d3b-6cc11cc0e831
- Class of 2028 for nine 17U Haberthier players (Bohman, Osterberger, Phillips, Jeffries, Ryan, Lassen, Blanton, Grubenhoff, Hoch): https://play.ksportspro.com/public/team/details/2027-tournaments/ca13b949-b1c2-41a8-aa08-afa0440752cd

Club team pages:
- 17U Haberthier, 15 players with numbers and positions, coaches Nate Haberthier and Wes Milburn: https://cincylegendsbaseball.com/16u-haberthier/
- 15U Chapman, 13 players, coaches Kyle Chapman, Josh Beason, Charlie May, 2026 schedule: https://cincylegendsbaseball.com/14u-chapman/
- 15U Weisbrot, 12 players with positions: https://cincylegendsbaseball.com/14u-weisbrot/
- 13U Blinn, 3 players: https://cincylegendsbaseball.com/12u-blinn/
- 13U Kattelman, 3 players, Jon Kattelman phone: https://cincylegendsbaseball.com/13u-kattelman/
- 12U Franke coach contact and level: https://cincylegendsbaseball.com/franke/
- 16U Milburn/Ortiz (last names only), 14U Maus, 10U Johnson, 12U Kruthaupt: their club pages hold no roster.

Player photos (41, in `img/players/`): the club's own roster headshots from the team pages above. Only shown for players whose photo the club published.

Shown per player: number, name, positions, class year, team. No school, city, height, weight or birthday was carried over, even where a directory listed them.

## Schedule
- 2027 events entered (7): K Sports public team lists, for example https://play.ksportspro.com/public/events/2027-turfmania-2-all-turf-mason-oh-04-02-2027/teams and https://play.ksportspro.com/public/events/2027-k-sports-spring-league-mason-oh-03-29-2027/teams (also Great American Championship, Kings May Slugfest, USSSA Kings Spring Slugfest, Kings Summer Slugfest, Kings Island Invitational). Dates are from each event page title.
- 15U Chapman 2026 season list: the "View Schedule" pop up on https://cincylegendsbaseball.com/14u-chapman/

## Tryouts and the form
- June and July 2026 tryout dates, fields, coach contacts, private workout notes: https://cincylegendsbaseball.com/tryouts/ and https://cincylegendsbaseball.com/franke/
- Form questions, the grading areas, the American / National / Elite levels and the waiver wording: the club's try-out sheet, https://cincylegendsbaseball.com/wp-content/uploads/2026/06/2027-tryout-LB.pdf (the page button still links the 2023 copy, `/2023/05/Legends-Tryout-Form.pdf`).

## Commitments and showcases
- 52 commitments (name, class, college): https://cincylegendsbaseball.com/college-commitments/
- PBR Future Games 2025 and 2024: https://cincylegendsbaseball.com/pbr-future-games/
- PG National Showcase: https://cincylegendsbaseball.com/pg-national-showcase/
- Spelling of Jack Ujvagi and Isaac Vargo follows the public PBR tournament roster: https://tournaments.prepbaseballreport.com/public/team/details/2025/79835a4e-4b87-4f6e-9438-92187703cbc3 (club page has "Uvjagi" and "Issac"). College names with clear typos were corrected (Thomas More, Wittenberg, Walters State).

## Camp and photos
- Winter Camp (December 12, 2026, noon to 4, $100, 40 campers, no high school ages, waiver): https://cincylegendsbaseball.com/camp/
- Photos in `img/photos/`: https://cincylegendsbaseball.com/photos/ , the 9U team photo from /8u-brisben/, the Future Games graphic from /pbr-future-games/.

## Could not confirm, so left out or left blank
- Perfect Game: the site refused automated requests (403), so I stopped. No PG rosters were used.
- Rosters for 9U Brisben, 12U Kruthaupt, 14U Maus, 14U Price, 16U Milburn/Ortiz: none public that I could tie to the 2027 team.
- The club's "9U Brisben" page shows 11 players, but they are the spring 2025 9U team (same team photo, coach Nichting's group). Left out.
- The club's "12U Kruthaupt" page lists Mark Nichting, Ryan Young and Grant Saunders as coaches with five of those same 2025 9U players. Looks copied from another page. Left out; the demo shows "Coach Kruthaupt" only.
- The club's "13U Blinn" and "14U Price" pages both list the same four coaches (Brennan Ryan, Jeremy Riddle, Bryan Brumagen, Adam Stephens) and the same 2026 schedule. Left out. Head coaches come from K Sports instead.
- An unlinked page, /13u-ryan/, has a full 12 player 2026 roster and schedule (coaches Brennan Ryan, Adam Stephens, Bryan Brumagen, Drew Maus). It is probably this year's 14U Maus or 14U Price group, but nothing public says which. Left out.
- 15U Chapman page also lists a #5 Parker Burns in an older block; #5 in the current block is Gabe McDermitt. Burns left out.
- First names for coaches Kruthaupt, Maus, Weisbrot, Ortiz and which Milburn coaches 16U: not posted.
- Class years for 15U Chapman, 15U Weisbrot, 13U players and six 17U players: not posted, shown as "Posts here".
- 12U Franke: K Sports lists class of 2031 for four players (Humphrey, T. Sulesky, N. Sulesky, Bell), which does not fit a 12U team. Their class is left blank.
- Kemper Sports Park street number: the club page gives both 4644 and 4664 E. Kemper Rd. Number left off.
- Tryout dates for next summer, 2027 schedules for the 13U to 17U teams, the next camp date, dues: none posted. The demo says "posts here" and gives no numbers.
- Founding year and club history: nothing public. Left out.
- Akadema and "Great Lakes" sponsor logos: Great Lakes sponsor name is only an image, so it is not listed.

## Sample data
One team is made up so the club can see a completely filled in team page and player page. All of it lives in one file, `js/sample.js`, apart from the real club facts in `js/data.js`.

- Team: "16U Sample", at `team.html?id=16u-sample`. It is not one of the club's twelve teams and is not counted with them.
- Invented on that team page: the 22-10 record, all 32 games with scores, box scores, opponents and tournament names, the five 2027 events, the team leaders, the season stats, the roster of 12, the coach note ("Sample coach note") and the "Sample coach".
- Invented player pages (12): `player.html?id=` nolan-whitaker, theo-castellano, marcus-ellery, desmond-okafor, caleb-rourke, jonah-pruitt, rafael-montoya, garrett-lindqvist, isaiah-tran, brooks-hadley, emmett-bergstrom, xavier-vasquez. Names, numbers, positions, class years, height, weight, scouting notes, measurables, season lines, game logs and spray charts are all made up.
- Other places the sample shows, each with a "Sample" or "Sample data" tag: a "See a full team page" card on the home page and the teams page, the 12 sample players on the player board (`players.html`, team filter "16U Sample (sample data)"), and one line under the schedule page list that links to the sample team.
- Where it never shows: the commits page, the showcases page, the coaches page, the tryout form, the twelve real team pages, and the real counts on the home page (12 teams, 72 players, 52 commitments).
- No real person has invented data. No sample player shares a full name or a last name with any real player, commit or coach in `js/data.js`.
- Opponent names and tournament names are generic and made up. No result is claimed at any real tournament.
- The numbers were generated once by a small script that played out each game one batter at a time, then written into `js/sample.js`. Season lines, averages, the record and the leaders are added up from those game rows by `js/site.js`, so they always agree with the box scores. ERA is per 7 innings.
- Pictures in `img/sample/` (`headshots.jpg`, `team.jpg`, `action1.jpg`, `action2.jpg`, `action3.jpg`) are generated pictures of nobody, not club photos. If a file is missing the page shows a plain number tile in its place.
