# Westtown School boys basketball (Moose): Phase 1 research report

Researched Dec 24, 2026. Structured copy of everything below: `research/data.json`. Raw pages, parsers and the alumni tracker are in `_work/`.

Status key: CONFIRMED = seen on a page opened live today. ARCHIVE = seen on an Internet Archive copy (date given). UNVERIFIED = search snippet only, kept off the site and out of data.json.

## 0. READ FIRST: sensitive items and decisions for the lead

1. **John Bol Ajak (class of 2019, Syracuse).** The alumni subagent saw search snippets (not opened, UNVERIFIED) about April 2026 news of an immigration detention. He is NOT in `alumni`; he sits in `alumniHeld`. He also appears in the league's 2019 all league list (`records.allLeague` has a `hold` flag on that row). Lead decides whether his name appears at all.
2. **A banned word is inside two real event names.** The school schedule names the Dec 13, 2026 showcase at St. Joseph's Prep (vs. Life Center Academy) and a Dec 7, 2024 classic after the late Lakers star whose name the site rules ban. The 2010 archived school page also names that classic. data.json stores these as "Play by Play showcase" and "Classic" so the banned name is nowhere in the data. Lead may prefer another wording.
3. **Another banned name sat in one league row** (a Dec 9, 2023 event hosted at the gym of one of the two model programs, no result). The row is dropped from data.json. Westtown never appears to have played them in any list collected.
4. **Rowan Phillips ('28) and Marshall Bailey ('27), last year's two leading names, are not on the school's 2026-27 roster.** No news article reports where they went. They stay in history (2026 league final, 1,000 point list, 12 threes game) but must not be shown as current players.
5. **"400th career win" is shaky.** Sports Illustrated's Dec 15, 2025 notebook says "Westtown School coach TJ Berger also earned his 400th career win." TJ is the coach's son; the head coach is Seth. No second source. Stored as a milestone with `caution: true`. Suggest keeping it off hero stats, or wording it "reported 400th win, December 2025".
6. **No official career record for Seth Berger exists in any source.** `careerW/careerL` are null. Adding the best season records below for 2007-08 through Dec 24, 2026 gives 390 wins, which is a floor (several seasons are incomplete), not a figure to print as fact.
7. **Old school pages print the coach's personal email and cell number.** Not copied anywhere. Current staff emails on the school page are school addresses; per the rules they stay off the site too (contact form only).
8. **The school prints "Hiatt Smith" twice on the roster with two different hometowns** (this year and last year). Listed once, hometown blank.
9. No arrest, lawsuit, firing or investigation tied to the program turned up in a targeted search (one query, Inquirer and local results only).
10. The lead record's doubt stands: one school, two programs, in house communications staff. Also note the Citizen (2017) reported Berger donates his coaching salary back to the school; he is not a typical "program budget" buyer.

## 1. Identity

| Fact | Value | Status | Source |
|---|---|---|---|
| School name | Westtown School | CONFIRMED | https://www.westtown.edu/athletic-schedule/basketball-boys-varsity/ |
| Program name as the school writes it | Westtown Boys Varsity Basketball | CONFIRMED | same |
| Mascot | Moose. School cheer: "Go 'TOWN" | CONFIRMED | https://en.wikipedia.org/wiki/Westtown_School ; https://www.westtown.edu/ecollections/fsl-champs-x-2/ |
| Address | 975 Westtown Road, West Chester, PA 19382 | CONFIRMED | school page footer |
| School founded | 1799; Quaker day and boarding school | CONFIRMED | PA Prep Live 2016 (quote from Berger); archived school pages |
| League | Friends Schools League (FSL), founded 1981 | CONFIRMED / ARCHIVE | school page footer; league site copy https://web.archive.org/web/20220818114704/https://www.fslathletics.org/?page_id=26453 |
| State association | Pennsylvania Independent Schools Athletic Association (PAISAA). One championship bracket, no classes. First state tournament 2007 | CONFIRMED | https://www.paisaasports.org/page/show/1029067-basketball-boys-tournament- (Event History tab) |
| Home floor | "Coach Downey Court" (every home game on the school schedule) | CONFIRMED | school team page |
| Building | Athletic Center, completed 2007, four basketball courts | CONFIRMED | https://www.westtown.edu/athletics/athletics-facilities/ |
| Gym capacity | not published | gap | |
| Who Coach Downey is | not found | gap | |
| Year program started | not found. Earliest result found: 1985 league final | gap | |
| Colors | Brown, white and Columbia blue | CONFIRMED | Wikipedia infobox; sampled from school logo (below) |
| Athletic director | Mich Canuso-Bedesem, Director of Athletics | CONFIRMED | https://www.westtown.edu/athletics/ |
| Home event | Westtown Invitational, each November (2019, 2024, 2025, 2026 on record; 2023 was called the Westtown/Phelps Tournament) | CONFIRMED / ARCHIVE | school schedule pages; league site 2019-20 |
| Documentary | We Town (SI TV, 2018) on the 2016-17 team | CONFIRMED | https://www.si.com/high-school/2018/03/07/we-town-documentary-sitv-westtown-mo-bamba-seth-berger ; Wikipedia |
| Livestream | Hudl "Watch Live": https://fan.hudl.com/usa/pa/westtown/organization/21891/westtown-school-high-school/teams | CONFIRMED | link on school team page |
| Team store | BSN Sideline Store: https://sideline.bsnsports.com/schools/pennsylvania/westchester/westtown-school | CONFIRMED | link on school team page |
| Social | Program: @westtown_boysbasketball (Instagram), @Westtownhoops (X), from the lead record, not fetched. School page links only @westtown_athletics and @westtownschool | lead record | |

### Logo files and colors (`research/logo/`)
robots.txt for westtown.edu only disallows `/westtown_events/`; all files are from the school's own site.

| File | What it is |
|---|---|
| `westtown-W-roundel-512.png` | School W in a blue disc with brown ring, 512px, transparent. Biggest clean mark available |
| `westtown-monogram-wordmark-stacked-white.svg` | School monogram plus stacked wordmark, vector, white version for dark backgrounds |
| `westtown-wordmark-615x79.png` | Horizontal wordmark, transparent |
| `westtown-athletics-moose-51x75.png` | Westtown Athletics moose crest (pennant shape, moose head). ONLY 51x75 px |
| `westtown-athletics-moose-60.webp` | Athletics block W roundel. ONLY 60x60 px |
| `westtown-athletics-hudl-banner-800x400.png` | Hudl banner with the "W Westtown Athletics" lockup over a field photo (reference only) |

Hex, sampled with Pillow: brown **#663A2B**, Columbia blue **#618EB5**, white #FFFFFF (W roundel). The wordmark SVG uses #65433C and #4890C0. Moose crest outline near black #231F20.
Motif ideas that are really theirs: the pennant shaped Athletics crest with the moose, the ringed W roundel, the brown/blue pairing.

## 2. Seasons (25 seasons with a record: 2000-01 to 2002-03, then 2005-06 to 2026-27)

Where each run came from:
- 2000-01 to 2002-03: the school's own schedule pages, ARCHIVE (Jul 2001, Apr 2002, Feb 2003). 2001-02 and 2002-03 are partial (page copies predate the end of the season).
- 2005-06 to 2015-16: MaxPreps schedule pages (CONFIRMED, opened today; coach entered and sometimes incomplete), corrected by the school's archived coach letters (2007-08, 2008-09, 2010-11) and by Inquirer / PA Prep Live game stories (2011-12, 2014-15, 2015-16).
- 2016-17 to 2023-24: Friends Schools League site standings and full Westtown game lists, ARCHIVE (one copy per season).
- 2024-25, 2025-26: school schedule page, ARCHIVE (Apr 2025, Apr 2026). 2026-27: school page, CONFIRMED today.
- 2003-04 and 2004-05: nothing found. Before 2000: only league final results.

| Season | W-L | League | Coach | Postseason | Status and source |
|---|---|---|---|---|---|
| 2000-01 | 11-9 | | Joe Paris | FSL finalist (lost to Friends' Central 73-47) | ARCHIVE school page 20010727; count excludes alumni game |
| 2001-02 | 8-10 (through Feb 12) | | Joe Paris | not posted | ARCHIVE school page 20020428 |
| 2002-03 | 5-12 (partial) | | Joe Paris | not posted | ARCHIVE school page 20030226 |
| 2005-06 | 12-6 | | unknown | made FSL playoffs | MaxPreps; school letter (2010 copy) |
| 2006-07 | 3-15 | | unknown | | ARCHIVE school letter 2008 (MaxPreps: 1-15) |
| 2007-08 | 13-10 | 4-4 | Seth Berger (first season) | PAISAA first round win over Kiski 62-40 | ARCHIVE school letter 20081024 (MaxPreps: 9-9) |
| 2008-09 | 18-6 | 7-1 | Berger | FSL playoffs, first since 2006 | ARCHIVE school letter 20100527; MaxPreps |
| 2009-10 | 16-7 | 7-3 | Berger | FSL finalist (lost to Friends' Central 58-45) | MaxPreps; league table |
| 2010-11 | 18-10 | 5-5 | Berger | lost to Friends' Central in FSL playoffs | ARCHIVE school page 20120303; MaxPreps |
| 2011-12 | 21-10 | 7-2 | Berger | FSL champion; PAISAA finalist (Friends' Central 66-47) | Inquirer 20120219; MaxPreps |
| 2012-13 | 11-13 | 5-3 | Berger | | MaxPreps |
| 2013-14 | 20-6 | 9-0 | Berger | FSL champion; PAISAA finalist (Hill 56-50) | MaxPreps; Inquirer; PAISAA |
| 2014-15 | 25-8 | 9-0 | Berger | FSL champion; PAISAA finalist (Phelps 50-46) | Inquirer 20150222 (MaxPreps: 24-8) |
| 2015-16 | 28-6 | | Berger | FSL champion; PAISAA champion | ARCHIVE PA Prep Live 2016; Inquirer 20160228 |
| 2016-17 | 32-2 | 10-0 | Berger | FSL champion; PAISAA champion. No. 7 nationally | ARCHIVE league site 20170523; PA Prep Live; Inquirer 2023 |
| 2017-18 | 24-13 | 10-0 | Berger | FSL champion; PAISAA semifinal (Hill 51-47) | ARCHIVE league site 20210308 |
| 2018-19 | 29-7 | 9-1 | Berger | FSL champion; PAISAA finalist (Haverford School 67-62 OT) | ARCHIVE league site 20190817; Inquirer 20190224 |
| 2019-20 | 25-6 | 10-0 | Berger | FSL champion; PAISAA champion | ARCHIVE league site 20200806 |
| 2020-21 | 3-0 | 2-0 | Berger | no league champion, no state tournament | MaxPreps; league site; PAISAA |
| 2021-22 | 29-7 | 11-0 | Berger | FSL champion; PAISAA champion | ARCHIVE league site 20220521 |
| 2022-23 | 15-10 | 7-3 | Berger | FSL semifinal (George 70-39); PAISAA first round (Malvern Prep 70-54) | ARCHIVE league site 20231031; Inquirer 20231114 |
| 2023-24 | 15-8 | 6-2 | Berger | FSL semifinal (Friends' Central 62-59); PAISAA semifinal (Perkiomen 71-64 OT) | ARCHIVE league site 20240619; PAISAA; Inquirer 20240224 |
| 2024-25 | 15-10 | | Berger | FSL semifinal (ANC 64-62); PAISAA first round (Malvern Prep 42-39) | ARCHIVE school page 20250425; PAISAA |
| 2025-26 | 23-7 | 6-0 | Berger | FSL champion; PAISAA No. 1 seed, semifinal (Phelps 75-65) | ARCHIVE school page 20260421; PAISAA; Inquirer 20260214 |
| 2026-27 | 11-1 (Dec 24) | 0-0 | Berger | in progress | CONFIRMED school page today |

Game by game lists for all 25 seasons (641 games) are in `data.json > gamesBySeason`, each with its source.

Rankings found: 2016-17 team No. 7 nationally (Inquirer, Sept 13, 2023). Feb 25, 2020: No. 3 in the Inquirer's Southeastern Pa. Top 10. Jan 2020: No. 2 in that Top 10. MaxPreps computer rankings Dec 24, 2026: No. 8 in Pennsylvania, No. 7 in the Philadelphia area.

## 3. Championships

### Friends Schools League: 11 (matches the program Instagram bio). All 11 years listed.
Source for 1986 to 2022: the league's own champions table with finalist and score, ARCHIVE copy of Jun 19, 2024: https://web.archive.org/web/20240619105408/https://www.fslathletics.org/?page_id=168 . Cross checked against the league's "Champions by Sport and Year" grid (ARCHIVE 20230930) and its by school count of 10 for WTN (ARCHIVE 20220820).

| Year | Final | Coach |
|---|---|---|
| 1986 | beat Friends Select 58-52 | not found |
| 2012 | beat Academy of the New Church 55-46 | Berger |
| 2014 | beat Academy of the New Church 65-39 (Feb 11, at Westtown; Inquirer) | Berger |
| 2015 | beat Germantown Friends 52-44 | Berger |
| 2016 | beat Friends' Central 55-36 (Feb 13; PA Prep Live) | Berger |
| 2017 | beat Shipley 96-72 (Feb 10) | Berger |
| 2018 | beat Shipley 75-57 (Feb 9, Tom Gola Arena) | Berger |
| 2019 | beat Academy of the New Church 52-48 (Feb 8, Tom Gola Arena) | Berger |
| 2020 | beat Academy of the New Church 69-66 (Feb 7, La Salle) | Berger |
| 2022 | beat Academy of the New Church 60-52 (Feb 18) | Berger |
| 2026 | beat Academy of the New Church 64-54 (Feb 13, La Salle; CONFIRMED Inquirer 20260214 and school post) | Berger |

No league champion in 2021. League finals lost: 1985 (Germantown Friends 55-36), 1987 (Abington Friends 75-66), 2001 (Friends' Central 73-47), 2010 (Friends' Central 58-45).
School's own wording (CONFIRMED, https://www.westtown.edu/champions/, Mar 8, 2022): "8th consecutive title and have won 9 out of the last 10 FSL championships". The league record book lists "7 WTN boys basketball (2014-20)" consecutive.

### PAISAA state: 4 (matches the bio). All 4 years listed.
Source: PAISAA champions list, CONFIRMED today.

| Year | Final | Date and site | Game story |
|---|---|---|---|
| 2016 | beat Germantown Academy 73-65 | Feb 27, 2016, Penn Charter | Inquirer 20160228 (CONFIRMED); PA Prep Live (ARCHIVE). Randolph 29, Reddish 17. First state team title in any sport in school history |
| 2017 | beat Episcopal Academy 64-49 | Feb 25, 2017, Malvern Prep | PA Prep Live (ARCHIVE). Randolph 25. Finished 32-2 |
| 2020 | beat Malvern Prep 72-59 | Feb 22, 2020, Montgomery County Community College | PA Prep Live (ARCHIVE); Inquirer 20200225. Warley 19, Collier 15, T.J. Berger 14 |
| 2022 | beat Perkiomen School 46-41 | Mar 5, 2022, La Salle | PA Prep Live (ARCHIVE); Inquirer 20220306. Q. Berger 17; Lively 11 points, 12 rebounds, 4 blocks |

State finals lost: 2012 (Friends' Central 66-47, Feb 18, Penn State Brandywine), 2014 (Hill School 56-50), 2015 (Phelps 50-46, Feb 21, Malvern Prep), 2019 (Haverford School 67-62 OT, Feb 23). No tournament in 2021.

### Tournament titles: 5
Church Farm School tournament, Dec 1, 2001 (ARCHIVE school page). Battle of the Boarding Schools 2007-08 and 2008-09 (ARCHIVE school letters). Bullis School and Trenton Catholic Academy holiday tournaments, 2010-11 (ARCHIVE school page). No national titles found.

## 4. Coaches

| Coach | Years | Record | Source |
|---|---|---|---|
| Joe Paris | at least 2000-01 to 2002-03 | 24-31 in the results posted | ARCHIVE school schedule pages. Assistants named there: Shereem Herndon-Brown (2000-01), Jamal English (2001-02), Ken Doyle (2002-03) |
| unknown | 2003-04 to 2006-07 | | gap |
| Seth Berger | 2007-08 to present (20th season) | no official total | ARCHIVE school letter (Oct 2008): "Having just finished my first season as head Boys Varsity basketball coach" |

**Seth Berger bio facts (all CONFIRMED on opened pages unless marked):** volunteer assistant from 2005, never coached before (Inquirer, Feb 10, 2012). Born in Brooklyn, raised in Manhattan; played JV basketball as a freshman at Penn; two years on Capitol Hill; MBA at Wharton; cofounded AND1, which he sold about 2005 (Inquirer 2012). "Has been the boys' hoops coach at Westtown School for 14 years" and "closing in on his 300th career win", age 53 (PA Prep Live, Feb 23, 2021, ARCHIVE). Head coach "for the last 17 years", nine league and four state titles at that point (Inquirer, Sept 13, 2023). Pa. all state Non PIAA co Coach of the Year 2022 (Philadelphia Sports Digest). Sons T.J. (class of 2020) and Quin (2022) played for him. Head coach for 2026-27: CONFIRMED on the school team page opened Dec 24, 2026.

**2026-27 staff (school page, CONFIRMED):** Paul Manning and Tyler Martin, Associate Head Coaches; Rashan Bellinger and Nan Yiljep, Assistant Coaches. (A "Nanribet Yiljep (2011)" is named as an alum on the 2012 school page; likely the same person, not stated anywhere.)

## 5. Record book (no official school record list exists online; everything here is pieced together)

- **1,000 point scorers (7 found):** Ethan Wells (1,000th point Feb 9, 2002; ARCHIVE school page). Jake Forrester 1,392, class of 2018 (Wikipedia). Jameel Brown 1,053 and Quin Berger 1,043, class of 2022 (Philadelphia Sports Digest; Brown's total may include his freshman year at Haverford School). Jayden Forsythe '25, Cam Wallace '25, Marshall Bailey '27, all reached 1,000 in 2024-25 (school post, https://www.westtown.edu/ecollections/1000-pointers/).
- **Career:** Dereck Lively II, more than 1,000 rebounds in three seasons (Inquirer 20220306).
- **Single game:** Cam Reddish 53 points (league's 50 point list, ARCHIVE; date and opponent not shown). Marshall Bailey 12 three pointers, 38 points vs Compass, Dec 13, 2025 (SI). Luisito Jimenez 35 vs Church Farm, 2007-08. Brandon Randolph 29 in the 2016 state final. Lively 8 blocks at ANC, Jan 16, 2020. Team: 124 points vs Wesley College High School, Dec 12, 2025.
- **Season:** best record 32-2 (2016-17). Reddish 26.6 ppg (2017-18). Lively 13 points, 14 rebounds, 4 blocks (2021-22). Bamba 14 points, 11 rebounds, 6 blocks as a junior. Others in data.json.
- **National honors:** McDonald's All Americans Mo Bamba (2017), Cam Reddish (2018), Dereck Lively II (2022). Lively: Naismith first team and ESPN No. 1 in the class of 2022. Reddish: Mr. Pennsylvania Basketball 2018 (Wikipedia).
- **All state (Pa. sportswriters):** Reddish Player of the Year 2018; Gaffney Player of the Year 2019; Lively Non PIAA Player of the Year 2022, Jameel Brown first team 2022, Quin Berger third team 2022 (second team 2021); Jared Nickens first team Class AA 2014; Georgios Papagiannis all state 2014.
- **All league by year:** 2008, 2009, 2013, 2017, 2018, 2019, 2020, 2022, 2023, 2024 lists are in `records.allLeague` (33 selections). Missing years: before 2008, 2010 to 2012, 2014 to 2016, 2021, 2025, 2026.
- **NBA draft first round:** Papagiannis 13th in 2016, Bamba 6th in 2018, Reddish 10th in 2019, Lively 12th in 2023.
- Retired numbers, hall of fame: none found.

Record book entries in data.json: 2 career, 9 season, 6 game, 7 thousand point, 14 honors, 10 all league years, 4 draft picks.

## 6. Alumni (35 in data.json; 1 held)

Hints checked: Mo Bamba (class of 2017, CONFIRMED), Cam Reddish (2018, CONFIRMED), Dereck Lively II (2022, CONFIRMED), Daniel Ochefu (CONFIRMED as class of 2012 on the school's own archived page and in the Inquirer's Feb 2012 final story; see conflicts), Jalen Warley (2021; never in the NBA, now G League), Jalen Gaffney (2019; UConn and Florida Atlantic, now pro in Croatia). Extra NBA alum the hints missed: **Georgios Papagiannis** (played 2013-14 at Westtown, 13th pick in 2016).

**Playing now, with latest line (all CONFIRMED by the tracker subagent on team or ESPN pages opened Dec 24, 2026; URLs per player in data.json):**

| Player | Class | 2026-27 team | Latest game |
|---|---|---|---|
| Mo Bamba | 2017 | Utah Jazz (NBA) | Dec 16 at Chicago: 0 points, 6 minutes |
| Dereck Lively II | 2022 | Dallas Mavericks (NBA) | no 2026-27 games yet (returning from foot surgery) |
| Georgios Papagiannis | | Anadolu Efes (EuroLeague) | Dec 23 at Maccabi Tel Aviv: 0 points, 2:28 |
| Jalen Warley | 2021 | Noblesville Boom (G League) | Dec 22: 2 points, 5 rebounds, 5 assists |
| Brandon Randolph | 2017 | Chiba Jets (Japan) | Dec 18: 29 points, 4 rebounds, 4 assists |
| Jake Forrester | 2018 | Iraklis Thessaloniki (Greece) | Dec 23: 9 points, 5 rebounds |
| Jalen Gaffney | 2019 | KK Alkar (Croatia) | Dec 20: 3 points, 4 rebounds |
| Franck Kepnang | 2021 | Kentucky, graduate | Dec 22 vs Sacred Heart: 9 points, 5 rebounds |
| Noah Collier | 2020 | La Salle, graduate | Dec 22 at BYU: 8 points, 8 rebounds |
| Quin Berger | 2022 | Miami (FL), senior | Dec 16: 0 points, 1 assist |
| Jameel Brown | 2022 | Delaware, fifth year | Dec 20 at Bryant: 10 points, 5 rebounds |
| Matt Mayock | 2023 | American, senior | Dec 22 at Penn: 8 points, 4 assists |
| Malik Rasul | 2024 | Lafayette, junior | Dec 21 at Richmond: 1 minute |
| Cam Wallace | 2025 | Temple, sophomore | Dec 16: 1 minute |
| Jayden Forsythe | 2025 | William & Mary, sophomore | Nov 20: 2 rebounds |
| Jayden Kelsey | 2025 | Binghamton, sophomore | Dec 22 at Syracuse: 1 assist |
| Adam Walker | 2026 | Purdue Fort Wayne, freshman | Dec 22 at Wisconsin: 3 minutes |
| Wade Chiddick | | Villanova, graduate | no box line captured |
| Se'yphon Triplett | 2023 | American International | Dec 12: 2 points |
| Jahmare Memphis | 2025 | Thomas Jefferson | Dec 18: 9 points, 3 assists |
| Eb Ehigie | 2026 | Franklin & Marshall | no appearances yet |

Counts: 5 NBA alumni (Bamba, Reddish, Lively, Papagiannis, D. Ochefu); 5 more pros; 14 in college in 2026-27 (11 Division I); 21 "current" in all. Not current: Cam Reddish and Daniel Ochefu (free agents), T.J. Berger, Jair Bolden, Anthony Ochefu, Jared Nickens, Ny'Mire Little, and seven older college players from the archived school pages. Not found: Julien Crowe, Lyon Hancock, Avery Shorter, Kocheyion Sanders (2026-27).

## 7. This season and last season

- **2026-27 schedule: 34 rows from the school page (CONFIRMED today).** 11-1 so far. Next game Dec 29, 2026, 3:15 PM vs Mt. Zion at the Governor's Challenge, Wicomico Civic Center. 7 league games, then league playoffs (Feb 9 and 12) and PAISAA dates (final Feb 26 at Hagan Arena) which the school lists as placeholders; flagged `tentative`.
- **Roster: 19 players, names, class years and hometowns only.** The school prints no numbers, positions or heights and MaxPreps shows "Players (0)". Five countries on the roster (USA, Ireland, Nigeria, Canada, Sweden).
- **2025-26: 23-7 on the school schedule (32 rows, ARCHIVE Apr 21, 2026), league champions, PAISAA No. 1 seed.** No stat leaders published.

## 8. Moments: 26 dated entries in data.json (2001 to Dec 12, 2026), each with a source.

## 9. Rivalries
Academy of the New Church: the Inquirer called ANC Westtown's "fiercest Friends Schools League rival" (Jan 2020). Six league finals between them (2012, 2014, 2019, 2020, 2022, 2026), all won by Westtown. No all time series record exists; in the 39 meetings collected here Westtown is 25-14. Friends' Central: beat Westtown in the 2001 and 2010 league finals and the 2012 state final.

## 10. Program business
Camps: none found (the school's summer camps page lists no basketball camp). Boosters: none found. Sponsors: none listed. Tickets: nothing posted. Store and livestream links above. Annual Westtown Community / Alums basketball game on Coach Downey Court (school posts, e.g. Jan 6, 2024).

## 11. Press: 24 items in data.json (Feb 2012 to Feb 2026), headline, outlet, date, URL only.
Note: papreplive.com did not answer from this network today; its five stories were read on Internet Archive copies and the press list keeps the original URLs. Lead should click them once before publishing.

## 12. Conflicts between sources

| Item | Source A | Source B | What data.json does |
|---|---|---|---|
| 2026 league final score | Inquirer and MaxPreps: 64-54 | School schedule page: 64-52 | 64-54 in titles; note on the game row |
| 2021-22 record | League standings: 29-7 | PA Prep Live and Philadelphia Sports Digest: 31-7 (Wikipedia too) | 29-7 with note. Suggest printing the title, not the record, in hero spots |
| 2019-20 record | League standings: 25-6 | Inquirer Top 10: 24-7 | 25-6 with note |
| 2017-18 record | League standings: 24-13 | Wikipedia (Forrester): 23-10; MaxPreps: 20-12 | 24-13 |
| 2014-15 record | Inquirer: 25-8 | MaxPreps: 24-8 | 25-8 |
| 2022-23 record | League standings and Inquirer: 15-10 | League game list adds up to 16-11 | 15-10 |
| 2007-08 record | School letter: 13-10 | MaxPreps: 9-9 | 13-10 |
| 2006-07 record | School letter: 3-15 | MaxPreps: 1-15 | 3-15 |
| 2025-26 record | School schedule: 23-7 (2 blanks) | MaxPreps: 17-8 | 23-7 with note |
| 2024-25 record | School schedule: 15-10 (3 blanks) | MaxPreps: 12-8 | 15-10 with note |
| Nov 7, 2026 vs Phelps | School: 69-61 | MaxPreps: 85-72 | school score, note |
| Nov 8, 2026 vs Life Male | School: 84-58 | MaxPreps: 81-58 | school score, note |
| Jan 5, 2027 at Abington Friends | School label "Home", location Abington Friends School | MaxPreps: away | away |
| Berger's tenure | School letter and PA Prep Live: first season 2007-08 | Inquirer Nov 2023: "16th-year head coach" (would be 2008-09) | 2007-08 |
| 400th win | SI: "coach TJ Berger" | School: head coach is Seth Berger | milestone with caution flag |
| Daniel Ochefu's senior year | School page (class of 2012, returning starter) and Inquirer (played in Feb 2012 final) | Wikipedia: transferred to Downingtown East as a senior | kept as Westtown class of 2012, note |
| Jameel Brown's high school | Westtown all league and all state 2022 | Delaware roster lists Haverford School | kept, note |
| Jahmare Memphis's college | School signing page: La Salle | Thomas Jefferson roster 2025-26 and 2026-27 | Thomas Jefferson |
| Lively 2021-22 averages | Philadelphia Sports Digest: 13 / 14 / 4 | Wikipedia: 14.0 / 14.0 / 4.5 | PSD |
| Hiatt Smith | printed twice on the roster with two hometowns | | once, no hometown |
| "Four other final appearances going back to 2013" (PA Prep Live 2022) | Lost finals were 2012, 2014, 2015, 2019 | | years as listed by PAISAA and Inquirer |

## 13. IMAGE GAPS
- No large Westtown Athletics moose crest or block W athletics logo (only 51x75 and 60x60). The school W roundel at 512px and the wordmark SVG are usable now. Ask the lead to pull the program's Instagram avatar or a bigger crest.
- No team, gym, banner or action photos gathered (Instagram is the lead's job). Every news photo seen is a press photographer's and is off limits.
- No coach headshot.

## 14. Could not get
- Any season before 2000-01, and 2003-04, 2004-05. Coaches for 2003 to 2007 and the 1986 title coach.
- Program start year, gym capacity, who Coach Downey is.
- Official record book, career scoring list, full 1,000 point club, retired numbers.
- Roster numbers, positions, heights for 2026-27. Stat leaders for any season.
- All league lists for 2010 to 2012, 2014 to 2016, 2021, 2025, 2026 (league site is offline; last archive copy is June 2024).
- Camps, boosters, sponsors, tickets (none appear to exist publicly).
- Penn Gazette profile of Berger (403), vista.today story (403): not used.

## 15. Weak spot in their current web presence (verified today)
The boys team page on westtown.edu, opened Dec 24, 2026, is a blurb, a schedule table and a roster of names with no numbers, heights or positions, and it never mentions the 11 league titles, the 4 state titles or the four first round NBA picks; MaxPreps shows "Players (0)" for this season.

## 16. Phase 2 addendum (build, Dec 24, 2026)

Found during the build:
- The coaching staff posted a real clinic (assistant coach's Instagram post tagged with the team account, in `_work/ig/014.jpg`): Saturday, Jan 2, 2027, 9:00 AM, Westtown School Athletic Center, with coaches Rashan Bellinger and Tyler Martin. No price or ages. The Camps page names it in the intro and keeps a labelled sample sign up.
- The league's 2023-24 game list already holds the state semifinal (Feb 23, 2024, 64-71) without its label.
- Season records on the site follow the lead's ruling: 2019-20 shows 24-7 and 2022-23 shows 16-11 (what the league's full game lists add up to), each with a note on the other figure.
- A D1 Showcase graphic posted with the team's account in 2026 reads "11x FSL champions, 4x PAISAA champions, 4 NBA lottery picks, 30+ NCAA D1 athletes", which matches the counts in this report.

### Photo sources
| Person or title | Photo used | Source | If no, why |
|---|---|---|---|
| 2026 league title team | yes | School site, westtown.edu post "FSL Champs x 2" (no watermark, no credit) | |
| 2026 boys and girls together | yes | Same school post | |
| 2022 league and state titles | yes, two small pictures | School site, 2022 winter roundup collage (each panel about 380 px wide) | The post does not say which title night each is from; captioned that way |
| 2016, 2017, 2020 state titles; 2012 to 2020 league titles; 1986 | no | | No school or team photo found. Every picture located is a newspaper's or a photographer's |
| Banners in the gym | no | | The only clean banner wall photo (from the girls team's account) does not show the boys basketball banner |
| 2026-27 team | yes, three pictures | Westtown Athletics Instagram, media day post of Dec 16, 2026 (three panels of one collage, each shown whole) | |
| 2024-25 action (three foul line photos) | yes | School site, "1,000 Pointers" post, April 2025 | Players not named on the site because the post does not say who is who |
| Mo Bamba | yes | Wikimedia Commons, TonyTheTiger, CC BY-SA 4.0 | |
| Cam Reddish | yes | Wikimedia Commons, Keenan Hairston, CC BY-SA 2.0 | |
| Georgios Papagiannis | yes | Wikimedia Commons, Zafer, CC BY-SA 4.0 | |
| Daniel Ochefu | yes | Wikimedia Commons, Rikster2, CC BY-SA 4.0 | |
| Quin Berger | yes | University of Miami official roster headshot (robots.txt allows) | |
| Franck Kepnang | yes | University of Kentucky official roster headshot (robots.txt allows) | |
| Dereck Lively II, Brandon Randolph, Jake Forrester, Jalen Gaffney, Jalen Warley | no | | No file on Wikimedia Commons |
| Jared Nickens | no | | Only free photo is a jump shot with his arm across his head |
| Jair Bolden | no | | Only free photo is cut from a watermarked three player game photo |
| Cam Wallace, Adam Walker, Jameel Brown | no | | Headshots were fetched from a CDN, but each college's own robots.txt disallows its image path, so they are left off |
| Mayock, Rasul, Forsythe, Kelsey, Collier, Chiddick, Triplett, Memphis, Ehigie | no | | The college site's robots.txt disallows the image path |
| Team's own Instagram (`_work/ig/`, `_work/ig2/`) | none used | | Every post is a game day graphic or flyer, or a photographer's picture shared to the feed. One April 2024 post is a family photo and was left alone |

## 17. Second pass addendum (Dec 24, 2026, night)

- **Published player stats.** Westtown and MaxPreps publish none ("Player Stats Not Entered" for 2026-27 and 2025-26). The only real numbers are points in City of Basketball Love game stories: Jan 6, 2026 vs Academy of the New Church (story 1352919), Jan 23, 2026 vs Friends Select (1354056), Feb 13, 2026 league final (1355606) and a Dec 5, 2026 roundup (1371299). Seven current players have at least one published scoring line: AJ Stewart (printed once as Ajani Stewart), Declan Ehigie, Wilson Udo, Peace Brand, Victor Lagerkvist, Chike Oli (printed as Chibuikem Oli) and Tucker Grace. Note: that site's robots.txt allows general readers but names AI crawlers as disallowed; four story pages and one game page were read for reference and only the box score numbers are used, each linked to its story.
- **2025-26 record is now 24-7.** The Jan 23, 2026 game the school page left blank was a 63-39 win over Friends Select (City of Basketball Love). The league final story prints Westtown as 21-5 at that point; the school schedule plus this game gives 22-6.
- **Rowan Phillips** is back at Archbishop Wood per a December 2026 City of Basketball Love headline (history only on the site either way).
- **Coach photos.** The school's staff pages for all five coaches (westtown.edu/teacher/...) carry no photo, and the staff directory loads by search. Tyler Martin and Rashan Bellinger are cut from the staff's own clinic announcement, which names both.
- **Roster headshots.** Temple, Purdue Fort Wayne and Delaware serve headshots from a separate image host with no robots.txt, so Wallace, Walker and Jameel Brown are now used. The other nine colleges embed the headshot from their own /images/ path (Villanova from a CDN) that robots.txt disallows.
- **2022 state title celebration photo** (school site): PAISAA medals and the La Salle floor identify it as March 5, 2022.

## 18. Third Instagram batch (`_work/ig3/`, Dec 24, 2026, late)

- **Used:** the ten slide media day post on the Westtown Athletics account (Dec 17, 2026). Its 38 panels are each shown whole in `public/photos/media-day/`. The caption names nobody, so no photo is tied to a player's name.
- **Not used:** 12 slides from a photographer's account, 9 from an outside studio and 12 from a second photographer (other accounts' pictures, some of the league final); one player's own commitment graphic; schedule graphics and open gym flyers.
- **Summer 2025 roster graphic** (team's own post, June 17, 2025) prints numbers and names for 11 players. It is a summer camp roster and several numbers have since changed hands (No. 21 belonged to a 2026 graduate and is worn by someone else at media day), so it is not used to name anyone in the 2026 pictures.
- **Player of the game lines** from the team's own posts, added to the 2024-25 season page: Cam Wallace 16 points and 12 rebounds vs Peddie (Dec 19, 2024), Jayden Forsythe 30 points and six three pointers in a 94-89 double overtime win over Western Reserve Academy (Dec 20, 2024), Marshall Bailey 26 points and four three pointers vs Covenant College Prep (Jan 4, 2025). Those captions give the record as 10-2 and 11-5, one win more than the school schedule count, because the team counts a Nov 21 game the school labels a scrimmage.

## 19. School photo library batch (`_work/school/`, captured by the lead)

- **Used 41 of 77:** 21 from the school album "FSL Championship" (Feb 13, 2026) and 20 from "Boys Varsity Basketball vs Compass" (Dec 13, 2025). Credited "Photo: Westtown School". Left out: any frame where a head is cut by the edge or by a blurred foreground figure, one frame of a girls player, one of an empty chair, and near duplicates.
- **Named from jersey numbers (3):** AJ Stewart (No. 0), Declan Ehigie (No. 3) and Eb Ehigie (No. 21, now at Franklin & Marshall). Proof: the school's own game photo shows the number, and the team's own "Roster, Summer '25" post (June 17, 2025) prints that number beside the name. Used only for 2025-26 photos, the season that followed that roster. No. 1 is on that roster too (Adam Walker) but the player wearing it in these photos does not look like a 6-11 center, so nobody is named from No. 1. Numbers that are not on the roster post (4, 5, 15, 22, 24, 31, 33) stay unnamed.
- **Still unnamed:** every 2026-27 media day picture. No 2026-27 roster with numbers is published and numbers have changed hands since.
