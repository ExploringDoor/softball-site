# Wheeler High School boys basketball (Marietta, GA): research report

Researched Dec 24, 2026. Status marks: CONFIRMED = seen on a page opened today. CONFIRMED (WF) = the host blocks direct fetches (ajc.com, eastcobbnews.com), so the page was read through the WebFetch reader, not raw HTML. DERIVED = worked out from confirmed numbers, method stated. UNVERIFIED = search snippet or lead note only, stays off the site. No Internet Archive copies were needed, so nothing is marked ARCHIVE.

Structured copy of everything below: `research/data.json` (built by `_work/bin/build_data.py` from the saved pages in `_work/pages/`).

## 0. Sensitive, and things the lead must decide (read first)

1. **Death in the head coach's family.** Coach Larry Thompson's son, Khalil Hardison, drowned in August 2022; the 2023 title season was dedicated to him and Isaiah Collier (Thompson's nephew) spoke about it after the final. Source: Cobb Schools, "Wildcats Win Another Title, This Time for Khalil", https://www.cobbk12.org/_ci/p/81285 CONFIRMED. I kept this OFF the site data (no moment, no press link, no mention). Lead decides whether the 2023 banner copy should stay plain ("State champions, 78-58 over Cherokee").
2. **Forfeit in the 2025-26 record.** The 27-6 record includes a forfeit loss to Marietta on Feb 10, 2026. AJC: Wheeler won that game on the court but forfeited "as a penalty for playing too many games" (more than the 25 regular season games the GHSA allows). MaxPreps lists it "L 1-0 (FF)". Sources: https://www.ajc.com/sports/2026/03/uconn-signee-wills-wheeler-to-11th-state-championship/ and https://www.ajc.com/sports/2026/02/wheeler-boys-basketball-team-to-play-in-high-profile-post-season-tournament CONFIRMED (WF); https://www.maxpreps.com/ga/marietta/wheeler-wildcats/basketball/25-26/schedule/ CONFIRMED. It is a scheduling penalty, not a conduct matter. Suggest: show 27-6 (the school's own number) and list the game plainly as "Forfeit" in the results table, no hero use.
3. **Amir Abdur-Rahim (class of 2000) died Oct 24, 2024** (Wikipedia). He is in the alumni list as a history row only: no photo, no feature.
4. **Doug Lipscomb left after 2016-17. No cloud found.** Every source says he "stepped away" (NHSCA Hall of Fame, East Cobb News, AJC 2020). Two searches for investigation, suspension, sanctions, lawsuit or arrest tied to the program returned nothing beyond the forfeit above. The home gym is named for him, so he is safe to feature as history. He is NOT in the Wheeler Athletic Hall of Fame lists on the association site (not a problem, just do not claim it).
5. **A mascot to keep out of visible text.** Grayson and Newton (both recent state tournament opponents) share a nickname that is on the banned word list (the male sheep). Never print an opponent mascot for them. data.json has been checked: zero hits for the banned words.
6. **Kota Suttle Jr.** was on Wheeler rosters 2021-22 to 2024-25 but UNLV lists his last school as Southern California Academy. He is left out of the alumni list.
7. **Name of the school.** Wikipedia records a 2020 to 2021 push to rename the school because of its namesake. Not basketball; keep the site on "Wheeler" and "Wildcats" and do not write out the namesake.
8. **Coach's Greenforest title count is disputed** (see conflicts). Do not print a career title total or a Greenforest count. Five titles at Wheeler is solid.
9. **Coach email**: the school prints Larry.Thompson@cobbk12.org on the Cobb athletic directory. Site rule says contact route is a sample form, so it is not in data.json.

## 1. Identity

| Fact | Value | Source | Status |
|---|---|---|---|
| School name | Wheeler High School (formal: Joseph Wheeler High School) | https://en.wikipedia.org/wiki/Wheeler_High_School_(Georgia) ; https://www.cobbk12.org/wheeler | CONFIRMED |
| Mascot | Wildcats | same | CONFIRMED |
| Colors | Navy, Gold and White | Wikipedia infobox | CONFIRMED |
| Hex | Navy #0A1F3F, Gold #F3C414, White (also #EFBF03 gold and #001A41 navy in the association header mark) | sampled with Pillow from the logo files in `research/logo/` | DERIVED |
| Address | 375 Holt Rd NE, Marietta, GA 30068 | MaxPreps, association site footer | CONFIRMED |
| District | Cobb County School District | Wikipedia, cobbk12.org | CONFIRMED |
| Opened | 1965 | Wikipedia; Cobb Schools HOF story ("since 1965") https://www.cobbk12.org/_ci/p/94271 | CONFIRMED |
| Association, class | GHSA, Class 7A (AAAAAAA) in 2026-27, Region 5 | https://www.ghsa.net/schedule-ranking-view/boys-basketball/rankings/77 ("Wheeler AAAAAAA") ; MaxPreps ("AAAAAAA Region 5") | CONFIRMED |
| Region opponents 2026-27 | North Paulding, Walton, Paulding County, North Cobb, Cherokee, Etowah, Marietta | MaxPreps schedule (games marked region) | CONFIRMED |
| Gym | Douglas L. Lipscomb Gymnasium, "home of the Wheeler Wildcats basketball program". Cobb Schools also wrote "Wheeler Arena" in 2023 | https://www.cobbk12.org/_ci/p/120232 ; https://www.cobbk12.org/_ci/p/81285 | CONFIRMED |
| Gym capacity, year opened | not found. Jaylen Brown (class of 2015) spoke of "the old gym with no AC"; the new school building opened Aug 2013 (Patch) | https://www.cobbk12.org/sports/wheeler-honors-nba-champ-jaylen-brown.123942 | GAP |
| Program start | first state tournament team on record 1967 (GHSBP). First season not found | http://www.ghsbp.com/state/teams/wheeler.html | GAP |
| Nike Elite | "Nike Elite HS" badge image sits on the association's boys basketball page; Thompson: "we are a Nike Elite team" | https://www.wheelerhighsports.org/Default.aspx?tabid=1931437 ; https://itgnext.com/?p=49441 | CONFIRMED |

## 2. Seasons (40 rows in data.json, 34 with a record)

Where each run came from:
- **2005-06 to 2026-27 (22 seasons): MaxPreps season pages**, one page per season, every game with date, opponent, score and site (676 games saved in `gameLogs`, plus last season and this season). https://www.maxpreps.com/ga/marietta/wheeler-wildcats/basketball/25-26/schedule/ (swap the season). CONFIRMED. Region records come from the same headers.
- **1967 to 2024 state tournament years: Georgia High School Basketball Project (GHSBP)** team page plus 35 bracket pages (every Wheeler state tournament game with date, site, score, and often the record entering the game). http://www.ghsbp.com/state/teams/wheeler.html and http://www.ghsbp.com/state/brackets/1994aaaab.html (pattern year + class + b). CONFIRMED. GHSBP is an independent newspaper research site, not the GHSA.
- **Records before 2005-06 are DERIVED** from the bracket pages (record entering the last state game, plus that game) except 1994 (19-11), 2002 (27-3) and 2003 (30-2), which GHSBP prints as the champion's final record, and 1991-92 (4-20) and 1992-93 (15-12), which come from Lipscomb's NHSCA Hall of Fame bio https://nhscahof.com/?p=964.
- **No record found** for 1966-67, 1971-72, 1973-74, 1976-77, 1997-98, 1999-00 (state tournament result only). **No data at all** for 1965-66, 1967-71, 1972-73, 1974-76, 1977-90, 1996-97 (did not reach the state tournament; no source lists them).

| Season | Record | Region | Coach | Postseason |
|---|---|---|---|---|
| 1966-67 | n/a | | n/a | State opening round (lost to Druid Hills 58-50) |
| 1971-72 | n/a | | Ken Brewer | State round of 16 |
| 1973-74 | n/a | | Ken Brewer | State round of 16 |
| 1976-77 | n/a | | Ken Brewer | State round of 16 |
| 1990-91 | 24-5 (derived) | | Matt Miller | State quarterfinals (beat Brookwood 73-68, first state tournament win on record) |
| 1991-92 | 4-20 | | n/a | none |
| 1992-93 | 15-12 | | Doug Lipscomb (first season) | none |
| 1993-94 | 19-11 | | Lipscomb | STATE CHAMPION (AAAA) |
| 1994-95 | 26-8 (derived) | | Lipscomb | State runner-up |
| 1995-96 | 30-1 (derived) | | Lipscomb | State semifinals; 30-0 entering |
| 1997-98 | n/a | | Lipscomb | State round of 16 |
| 1998-99 | 22-7 (derived) | | Lipscomb | State quarterfinals |
| 1999-00 | n/a | | Lipscomb | State round of 16 |
| 2000-01 | 26-5 (derived) | | Lipscomb | State quarterfinals |
| 2001-02 | 27-3 | | Lipscomb | STATE CHAMPION (AAAAA) |
| 2002-03 | 30-2 | | Lipscomb | STATE CHAMPION (AAAAA) |
| 2003-04 | 23-5 (derived) | | Lipscomb | State first round |
| 2004-05 | 31-1 (derived) | | Lipscomb | STATE CHAMPION (AAAAA) |
| 2005-06 | 29-2 | 20-0 | Lipscomb | State semifinals |
| 2006-07 | 22-7 | 10-0 | Lipscomb | State first round |
| 2007-08 | 30-3 | 10-0 | Lipscomb | State runner-up |
| 2008-09 | 25-7 MaxPreps / 26-7 GHSBP | 10-1 | Lipscomb | STATE CHAMPION (AAAAA) |
| 2009-10 | 24-6 MaxPreps / 23-6 GHSBP | 10-2 | Lipscomb | State round of 16 |
| 2010-11 | 23-7 MaxPreps / 22-6 GHSBP | 12-1 | Lipscomb | State quarterfinals |
| 2011-12 | 17-11 | 11-1 | Lipscomb | State round of 16 |
| 2012-13 | 19-9 MaxPreps / 21-9 GHSBP | 9-4 | Lipscomb | State semifinals |
| 2013-14 | 28-6 | 13-1 | Lipscomb | State runner-up |
| 2014-15 | 30-3 | 16-0 | Lipscomb | STATE CHAMPION (AAAAAA) |
| 2015-16 | 23-6 MaxPreps / 22-6 GHSBP | 16-0 | Lipscomb | State first round |
| 2016-17 | 21-9 | 7-3 | Lipscomb (last season) | State quarterfinals |
| 2017-18 | 18-11 | 8-2 | Larry Thompson | State quarterfinals |
| 2018-19 | 17-12 | 6-6 | Thompson | State round of 16 |
| 2019-20 | 24-7 | 8-2 | Thompson | STATE CHAMPION (AAAAAAA) |
| 2020-21 | 27-5 | 15-1 | Thompson | STATE CHAMPION (AAAAAA) |
| 2021-22 | 25-6 | 16-0 | Thompson | State quarterfinals |
| 2022-23 | 27-7 (26-6 at the title) | 10-0 | Thompson | STATE CHAMPION (AAAAAAA) |
| 2023-24 | 25-6 | 9-1 | Thompson | State semifinals |
| 2024-25 | 29-3 | 12-0 | Thompson | STATE CHAMPION (AAAAAA) |
| 2025-26 | 27-6 | 11-1 | Thompson | STATE CHAMPION (AAAAAA) |
| 2026-27 | 7-2 (Dec 24) | 3-0 | Thompson | in progress |

Every state tournament game for each of those years (round, date, site, opponent, score) is in `seasons[].playoffGames`.

Final state rankings seen on GHSBP (partial lists): No. 1 AAAA 1994 (Atlanta Tipoff Club), No. 5 AAAA 1997, No. 1 AAAAA 2002 (AJC), No. 3 AAAAA 2006 and No. 2 AAAAA 2008 (GaSports.com coaches poll). http://www.ghsbp.com/state/rankings/1994final.html etc. CONFIRMED, but boys/girls columns should be rechecked before any of these is printed; they are not in data.json.
National: finished No. 11 in 2025-26 (Cobb Schools, poll not named); No. 13 MaxPreps at the time of the final (AJC); 2007-08 team No. 18 in USA Today (Wikipedia, DeQuan Jones). Lipscomb's teams were "nationally ranked by USA Today six times" (NHSCA).

## 3. Championships

**11 GHSA state titles, counted on the GHSA champions table** https://www.ghsa.net/node/166 CONFIRMED: 1994 (AAAA), 2002, 2003, 2005, 2009 (AAAAA), 2015 (AAAAAA), 2020 (7A), 2021 (6A), 2023 (7A), 2025 (6A), 2026 (6A). Cobb Schools says the same ("For the eleventh time in school history", "fifth GHSA title in seven years") https://www.cobbk12.org/sports/wheeler-wildcats-win-11th-state-title.127025 CONFIRMED.

| Year | Final | Date, site | Coach | Record | Source |
|---|---|---|---|---|---|
| 1994 | Wheeler 62, Valdosta 57 | Mar 12, 1994, Alexander Memorial Coliseum (Georgia Tech) | Lipscomb | 19-11 | http://www.ghsbp.com/state/brackets/1994aaaab.html |
| 2002 | Wheeler 69, Lakeside (Atlanta) 55 | Mar 9, 2002, Macon Coliseum | Lipscomb | 27-3 | .../2002aaaaab.html |
| 2003 | Wheeler 63, Jonesboro 56 | Georgia Tech. GHSBP prints "March 9" (a Sunday): use year only | Lipscomb | 30-2 | .../2003aaaaab.html |
| 2005 | Wheeler 63, Norcross 47 (Norcross was 31-0) | Mar 4, 2005, Gwinnett Arena, Duluth | Lipscomb | 31-1 derived | .../2005aaaaab.html |
| 2009 | Wheeler 73, Milton 53 | Mar 13, 2009, Gwinnett Arena | Lipscomb | 26-7 GHSBP | .../2009aaaaab.html |
| 2015 | Wheeler 59, Pebblebrook 58 (Jaylen Brown, two free throws with 0.6 left) | Mar 7, 2015, Macon Coliseum | Lipscomb | 30-3 | .../2015aaaaaab.html ; Cobb preview story ; Wikipedia (Brown) |
| 2020 | Wheeler 60, Grayson 59 | Mar 7, 2020, Macon Coliseum | Thompson | 24-7 | .../2020aaaaaaab.html ; FOX 5 ; ITG Next |
| 2021 | Wheeler 71, Kell 61 | Mar 12, 2021, Macon Coliseum | Thompson | 27-5 | .../2021aaaaaab.html |
| 2023 | Wheeler 78, Cherokee 58 | Mar 11, 2023, Macon Coliseum | Thompson | 26-6 at the title | .../2023aaaaaaab.html ; GPB |
| 2025 | Wheeler 61, Newton 56 (Kevin Savage 19) | Mar 8, 2025, Macon Coliseum | Thompson | 29-3 | Cobb Schools ; MaxPreps story |
| 2026 | Wheeler 62, Pebblebrook 52 (Landrew 29 and 12, MVP) | Mar 14, 2026, Macon Coliseum | Thompson | 27-6 | Cobb Schools ; AJC |

Runner-up: 1995 (Dunwoody 67-65), 2008 (Norcross 57-54), 2014 (Tift County 63-49). Final Fours: 18 (1994, 95, 96, 2002, 03, 05, 06, 08, 09, 13, 14, 15, 20, 21, 23, 24, 25, 26). State tournament teams: 37. All CONFIRMED from GHSBP brackets plus MaxPreps for 2025 and 2026.

Region titles: **24** per the AJC list of Feb 23, 2026 ("Region 5: Wheeler - 24 (2025)", number of titles and the most recent before 2026) https://www.ajc.com/sports/2026/02/droughts-broken-to-dynasties-cool-facts-about-the-112-basketball-region-champs CONFIRMED (WF). Whether 24 includes 2026 is not spelled out; print "24 region titles" with the AJC named, or leave the count off. 2026 region final: Wheeler 85, Cherokee 62, Feb 19, 2026 (MaxPreps). Year by year region list: GAP. Lipscomb had 12 region titles through 2012 (Patch, NHSCA).

National events (not titles): April 2015 game vs Huntington Prep WV (L 73-70) and April 2023 games vs Roselle Catholic NJ (W 78-68) and Sidwell Friends DC (L 57-53) are on MaxPreps; event names UNVERIFIED. Invited to The Throne (Mar 19 to 21, 2026, East Rutherford NJ) per AJC; results not found.

## 4. Coaches

| Coach | Years | Record | Notes | Source | Status |
|---|---|---|---|---|---|
| Ken Brewer | coach of the 1972, 1974, 1977 state tournament teams | n/a | full tenure not found | GHSBP team page | CONFIRMED (partial) |
| Matt Miller | coach of the 1991 quarterfinal team | n/a | full tenure not found | GHSBP | CONFIRMED (partial) |
| Doug Lipscomb | 1992-93 to 2016-17 (25 seasons) | "more than 600" wins; 493-111 at the time of the NHSCA bio | 6 state titles (1994, 2002, 2003, 2005, 2009, 2015), 12 region titles through 2012, 500th Wheeler win Dec 11, 2012 vs Etowah (81-67). 2005 National Boys Coach of the Year (StudentSports.com), coached the East in the 2005 McDonald's game, Atlanta Tipoff Club coach of the year 1995 and 2003, Georgia Sports Writers 5A coach of the year 2003, 2005, 2009, NHSCA coach of the year 2012. Gainesville HS and Middle Tennessee State (1984) graduate; seven seasons as a Gainesville assistant. Coached Maynard Jackson in 2018-19 (AJC) | https://nhscahof.com/?p=964 ; https://patch.com/georgia/eastcobb/wheeler-coach-reaches-milestone ; https://eastcobbnews.com/wheeler-hires-new-boys-basketball-coach-to-succeed-doug-lipscomb/ (WF) ; AJC Jan 29, 2020 (WF) | CONFIRMED |
| Larry Thompson | 2017-18 to now | 226-65 at Wheeler through Dec 24, 2026 (DERIVED: MaxPreps season headers added up; label "per MaxPreps") | 5 state titles (2020, 2021, 2023, 2025, 2026) | see below | CONFIRMED |

**Head coach 2026-27: Larry Thompson. CONFIRMED by three 2026 pages**: the association boys basketball page ("Wheeler Boys Basketball 2026-2027 Head Coach Larry Thompson") https://www.wheelerhighsports.org/Default.aspx?tabid=1931437 ; the Cobb athletic directory https://www.cobbk12.org/wheeler/athletic-directory ; MaxPreps staff page.
Bio facts: hired July 2017 (East Cobb News, July 21, 2017; principal announced it "Thursday evening", so July 20). Came from Greenforest-McCalep Christian Academy, Decatur. Played at South Alabama; mother coached high school girls basketball and softball (ITG Next, Mar 23, 2021, https://itgnext.com/?p=25981). "Thompson's fourth since coming to the school in 2017" (Cobb, 2025); "his fifth title with Wheeler and second back-to-back", "seventh Final Four win with Wheeler", uncle of Isaiah Collier (Cobb, March 2026). Schedules a national trip most years; "we are a Nike Elite team" (ITG Next, Apr 1, 2025). No career record, age, or awards found: GAP.

Staff 2026-27: assistants Richarde McCray, Frank Pinson, Joshua Astarita ("Coach A"). Athletic director Barry Bowdre. https://www.wheelerhighsports.org/Default.aspx?tabid=1841266 and MaxPreps staff page. CONFIRMED.

## 5. Record book (thin: the school publishes none)

No school record book, 1,000 point list or all time roster is online. What is confirmed:
- Sharaud Curry (2005): "third all-time scorer with over 1,800 points in three seasons", 530 assists, two state titles, 2005 Class 5A Player of the Year (AJC, MDJ, Georgia Sports Writers). https://www.cobbk12.org/sports/wheeler-hof-class-of-2026-spans-decades.125951 CONFIRMED. The two players ahead of him are not named.
- Jermareo Davidson broke the single season blocks and rebounds records in 2002-03 (totals not given). Cobb HOF story. CONFIRMED.
- Season lines: Shareef Abdur-Rahim 31 ppg, 12.4 rpg, 4 bpg (1994-95); Jaylen Brown 28 and 12 (2014-15), 24.1 ppg (2013-14); JJ Hickson 25.9 ppg, 13.8 rpg (2006-07); Colben Landrew 24.9 ppg, 6.8 rpg, 3.2 apg (2025-26, MaxPreps); Isaiah Collier 19.6 ppg, 6.8 apg, 5.5 rpg (2022-23, Cobb Schools); Darius Perry 20.2 ppg (2016-17); DeQuan Jones 15.2 ppg, 4.0 bpg (2007-08); Richard Howell 16.5 ppg (2008-09). Wikipedia player pages except where noted. CONFIRMED (Wikipedia level).
- Team marks (DERIVED from the game data): best record 31-1 (2004-05); 30-0 start in 1995-96; five 30 win seasons; 118 points vs Meadowcreek (Feb 19, 2005); 103-30 at North Cobb (Dec 6, 2024), the largest margin since 2005-06; ten 100 point games since 2005-06; 21 game win streak in 2024-25 (Cobb Schools); 510-139 from 2005-06 through 2025-26 per MaxPreps.
- Mr. Georgia Basketball: Shareef Abdur-Rahim 1994 and 1995, Jaylen Brown 2015, Isaiah Collier 2023, Colben Landrew 2026. https://en.wikipedia.org/wiki/Mr._Georgia_Basketball CONFIRMED.
- McDonald's All Americans with a source: JJ Hickson 2007, Jelan Kendrick 2010, Jaylen Brown 2015, Isaiah Collier 2023. (Abdur-Rahim 1995, E.J. Montgomery 2018 and Landrew 2026: not seen on an opened page, UNVERIFIED.)
- Collier 2023: Naismith High School Player of the Year, Gatorade Georgia POY, MaxPreps Georgia POY, consensus No. 1 recruit (Cobb Schools). Brown 2015: Parade All American, Gatorade Georgia POY.
- **Retired numbers (only two): No. 0 Jaylen Brown (Jan 16, 2026) and No. 4 Isaiah Collier (story dated Feb 11, 2026).** Cobb Schools. CONFIRMED.
- Wheeler Athletic Hall of Fame, basketball: Shareef Abdur-Rahim (2008-09 class), D.A. Layne (2010-11), 1994 AAAA state team (2018-19), Jermareo Davidson (2023-24), Jaylen Brown and Sharaud Curry (2026). Association class pages and Cobb Schools. CONFIRMED.

## 6. Alumni (25 in data.json)

NBA (6): Shareef Abdur-Rahim '95, Jermareo Davidson '03, JJ Hickson '07, DeQuan Jones '08, Jaylen Brown '15, Isaiah Collier '23. Lipscomb bio: "Over 30 of Lipscomb's players have earned Division 1 scholarships".
Pro overseas or G League: Richard Howell '09, Sharaud Curry '05, Jelan Kendrick '10, Charles Mitchell '12, Romello White '16, Darius Perry '17, Jordan Usher '17, Jordan Tucker '17, E.J. Montgomery '18.
Division I (history): D.A. Layne '98 (Georgia), Amir Abdur-Rahim '00 (Southeastern Louisiana; deceased).
Sources: each player's Wikipedia page (opened through the API; each says he attended Wheeler), the school Wikipedia page, Cobb Schools, Patch.

**Playing right now (2026-27), each confirmed on the college's own roster page as a Wheeler product; stat line is the most recent game in ESPN's game log as of Dec 24, 2026 (dates in US Eastern time):**

| Player | Class of | Team, year | Latest game |
|---|---|---|---|
| Jaylen Brown | 2015 | Philadelphia 76ers (traded from Boston, July 2026) | Dec 23 vs Houston (L 124-97): 20 pts, 5 reb, 6 ast |
| Isaiah Collier | 2023 | Utah Jazz, third season | Dec 18 at Boston (L 144-129): 8 pts, 2 reb, 1 ast |
| Colben Landrew | 2026 | UConn, Fr. | Dec 23 vs Georgetown (W 87-63): 13 pts, 9 reb, 3 ast |
| Tylis Jordan | 2025 | Georgia Tech, So. (was at Ole Miss) | Dec 22 vs Longwood (W 84-74): 16 pts, 3 reb, 1 ast |
| Arrinten Page | 2023 | Providence, Sr. (prev. Northwestern; began at USC) | Dec 22 at Villanova (L 73-64): 18 pts, 6 reb, 3 ast |
| Jelani Hamilton | 2023 | Florida Atlantic, Sr. (prev. Iowa State, Georgia State) | Dec 20 vs Colorado State (L 96-74): 32 pts, 4 reb |
| Jacob Taylor | 2025 | Charleston Southern, So. | Dec 22 at IU Indianapolis (L 98-78): 2 pts, 4 reb, 1 ast |
| Jaron Saulsberry | 2026 | Ole Miss, Fr. | Dec 22 vs Southern Miss (W 85-56): 2 pts in 2 min |
| Amare James | 2026 | Clemson, Fr. | Dec 6 vs Le Moyne (W 64-40): 1 reb in 1 min (2 games played) |
| Josh Hill | 2024 | Oakland, Jr. (prev. Robert Morris) | on the roster, no 2026-27 game logged |

Roster pages: uconnhuskies.com, ramblinwreck.com (Jordan bio), friars.com, fausports.com, csusports.com, olemisssports.com, clemsontigers.com, goldengrizzlies.com (all /sports/mens-basketball/roster). Game logs: ESPN athlete API, ids in data.json. CONFIRMED.
Not placed: LaMarrion Lewis, LJ Montoban, Ashanti Walker (2026), Mansur McClain, Dorian Starks (2025), Ricky McKenzie (Marist 2025-26, not on the 2026-27 roster), Julian Ormond, David Clark (2024), Damion Mitchell (2023). GAP.

## 7. This season and last season

2026-27: 7-2, 3-0 region, MaxPreps national rank 29 and Georgia rank 5 as of Dec 24, 2026. Home 3-0, away 2-0, neutral 2-2. Full 25 game schedule with dates and times in data.json (MaxPreps, "last updated Dec 21, 2026"; home, away and neutral checked against the GHSA results page). Results so far: Cedar Grove W 86-51, Eagle's Landing W 80-42, McEachern L 67-69 (neutral), Cross Creek W 69-58 (neutral), Bishop O'Connell VA W 50-46 (neutral, tournament), Sierra Canyon CA L 58-69 (neutral), at North Paulding W 74-57, Walton W 49-36, at Paulding County W 86-50. Next: Les Schwab Invitational, Portland, Oregon, Dec 26 (Parkrose, 4:30pm as listed) to Dec 30, then region play Jan 5 to Feb 9. Event names and venues for the four neutral games are not published by MaxPreps or GHSA: GAP (the lead record says "at Sierra Canyon in Chatsworth"; GHSA marks it neutral, so no venue is printed).
Roster (13): number, name, class, position, height from MaxPreps (updated Nov 18, 2026). Weights are published there and left out on purpose.
2025-26: all 33 games with dates, sites and scores in `lastSeason.games`; record 27-6, region 11-1, region champion, state champion. Leaders: only Landrew's season line is published (MaxPreps POY story); MaxPreps team stats say "Player Stats Not Entered". State final scorers and quarter scores from the AJC are in data.json.

## 8. Moments (26 dated, in data.json)

Covers 1967 to March 2026: first state tournament team (1967), first state tournament win (Feb 27, 1991), the 11 title games (10 with exact dates; 2003 has no confirmed date and is left out), the 30-0 start (Mar 2, 1996), 118 points (Feb 19, 2005), Lipscomb's 500th (Dec 11, 2012), Thompson's hiring (July 20, 2017), Collier drafted (June 26, 2024), 103-30 (Dec 6, 2024), Landrew to UConn (Oct 15, 2025), No. 0 retired (Jan 16, 2026), 101-36 (Feb 4, 2026), region title (Feb 19, 2026), all Cobb Final Four (Mar 7, 2026), title No. 11 (Mar 14, 2026), Landrew POY (Mar 18, 2026). Two dates are DERIVED from wording: July 20, 2017 ("Thursday evening" before a July 21 story) and Jan 16, 2026 ("the Friday before Martin Luther King Jr. Day").

## 9. Rivalries

No source gives an all time series record. Since 2005-06 (added up from MaxPreps logs): Walton 33-4, McEachern 7-7, Norcross 5-3, Kell 16-2, Marietta 10-3 (one of the three is the forfeit), Grayson 4-4, Pebblebrook 6-9. Suggested feature: Pebblebrook (state finals 2015 and 2026, "Pebblebrook versus Wheeler goes back a long way") and McEachern (2023 quarterfinal, 2024 and 2026 semifinals). Patch (2012) names Walton and Lassiter as Wheeler's "biggest East Cobb rivals". Norcross: six state tournament meetings 2003 to 2011 including two finals.

## 10. Program business

- Booster: Wheeler Athletic Association, Inc (all sports). Sponsorship levels and prices printed on its Donate page (Wildcat $10,000, Gold $5,000, Navy $2,500, White $1,000). Boys basketball page has a team donate QR code. Registration listings: Varsity $0.00, JV and 9th Grade $350.00. CONFIRMED.
- Tickets: GoFan https://gofan.co/app/school/GA5387 . Team store: "Wildcat Threads" on BSN Sideline. Livestream: NFHS Network link on MaxPreps. CONFIRMED.
- Camps and clinics: none found. GAP (any camp page on the site must be labelled Sample).
- Sponsors: the association home page shows six sponsor logo images with no names in the HTML; none are basketball specific. Left empty.
- Social: only the association accounts are linked from school pages (instagram.com/wheelerathleticassociation, x.com/WheelerAthAssn). Program handles @wheelerhoopsga and @WheelerHoops come from the lead record: UNVERIFIED by me (not fetched, per the rules).

## 11. Press (27 items, headline and link only, in data.json)

Cobb Schools (10), AJC (3), MaxPreps (4), East Cobb News (2), ITG Next (2), GPB (2), FOX 5 Atlanta, High School On SI, Forsyth County News, 92.9 The Game, Patch. Each page was opened and the headline read from it. Dates: the Forsyth County News story has no date in its HTML (it covers the Feb 28, 2026 game); the Cobb "2024-25 Basketball Recap" shows no date (listed as 2025); the MaxPreps Grayson 2020 story is listed as March 2020.

## 12. Conflicts

| Item | Source A | Source B | What data.json does |
|---|---|---|---|
| 2008-09 record | MaxPreps 25-7 | GHSBP 26-7 (printed as champion's final record) | both stored, `conflict: true`; keep off headline numbers |
| 2009-10 record | MaxPreps 24-6 | GHSBP bracket 23-6 | same |
| 2010-11 record | MaxPreps 23-7 | GHSBP bracket 22-6 | same |
| 2012-13 record | MaxPreps 19-9 (one game without a result) | GHSBP 21-9 | same |
| 2015-16 record | MaxPreps 23-6 | GHSBP 22-6 | same |
| 2013-14 record | MaxPreps and GHSBP 28-6 | Wikipedia (Jaylen Brown) 29-5 | 28-6 used, note kept |
| 2022-23 record | MaxPreps 27-7 (with two April national games) | East Cobb News 26-6 at the state title | both explained in the note |
| Thompson's Greenforest titles | East Cobb News 2017: 2013, 2016, 2017 (three) | ITG Next 2021: two. Cobb 2023 called the 2023 title his fifth overall (fits two) | no count printed |
| Thompson's first Wheeler title timing | ITG Next 2021 says the 2020 title came "in his second season" and calls him a "sixth-year head coach" | hired July 2017, so 2019-20 was his third Wheeler season | use the hiring date and the season list |
| Titles in recent years | Cobb Schools: fifth in seven years | GPB: "six of the last eight" | GHSA table shows five (2020, 21, 23, 25, 26); five used |
| 2025-26 final national rank | Cobb Schools: No. 11 | AJC: No. 13 MaxPreps at the final; MaxPreps header: 10; AJC Feb 28: No. 15 | print one with its source or none |
| 2025 semifinal score vs Grayson | MaxPreps headline 66-53 | MaxPreps schedule and Cobb Schools 68-53 | 68-53 used |
| Site of the 2026 semifinal | MaxPreps: at McEachern | Cobb Schools: at Georgia State University | GSU used |
| Lipscomb Final Fours | NHSCA bio: eight | GHSBP shows nine through 2009 | GHSBP list used, no "eight" printed |
| Pebblebrook 2025-26 record | AJC 24-9 | East Cobb News 23-9 | not used |
| Region titles | AJC: 24 | Patch/NHSCA: 12 under Lipscomb through 2012 (no full list anywhere) | 24 stored with the AJC named |
| MaxPreps auto text for Nov 21 and Nov 28, 2026 | calls Wheeler (then Cross Creek) the host | GHSA results page marks both neutral | neutral used |

## 13. Logo files and colors

`research/logo/`:
- `wheeler-basketball-roundel-320.png`: the program's own "WHEELER BASKETBALL" roundel, transparent PNG, 320x320, from the association boys basketball page (dt5602vnjxv0c.cloudfront.net/portals/82814/images/boys%20basketball/basketball.png). Best program mark, but small.
- `cobb-district-wheeler-logo.png`: wildcat head, transparent PNG, 157x140, from the Cobb district school page.
- `waa-site-logo.png`: "WHEELER HALL OF FAME" roundel with the wildcat head, 140x140, the association site header.
- `wheeler-hs-seal.jpg`: school seal, 151x150, district page.
- `nike-elite-hs-badge-from-program-page.jpg`: the Nike Elite HS badge the program shows on its page (Nike's mark, reference only, do not use as art).
robots.txt checked: wheelerhighsports.org allows all; cloudfront and the district blob host serve the files publicly. No SVG and nothing above 320px exists on the school's own pages. The MaxPreps mascot file is only 200px.
Colors: navy #0A1F3F, gold #F3C414, white.

## 14. IMAGE GAPS

- No large logo (largest is 320px). A hero sized mark needs the roundel redrawn or a file from the coach.
- Photos on the association boys basketball page are the school's own but only 640px wide. Saved for review in `_work/photos/whs/` (not for use until the lead looks): `img_0121.jpeg.jpeg` whole team with the GHSA Champions sign at Macon (best one); `img_4292.jpg` bench celebrating in the home gym; `img_4561.jpg` team send off in the school lobby (young children in frame); `img_3732.jpg` Coach Thompson with players (looks like a press photographer's frame, credit unknown: skip); `img_5908.jpg` has an "UP TEN MEDIA" watermark (skip); `img_3730/3731/3733.png` are photo collages (skip).
- Nothing yet in `_work/ig/`.
- No photo of the gym, the banner wall, the two retired number banners, a coach portrait, or any alumni.

## 15. Could not get

Seasons before 1990-91 other than four state tournament years; any record for 1996-97, 1997-98, 1999-00; head coaches from 1965 to 1991 beyond two names; Lipscomb's exact final record; Thompson's career record and awards; a school record book, 1,000 point club and all time scoring list; all state teams by year; the year by year region titles; gym capacity and the year the current gym opened; camps; basketball specific sponsors; event names for this season's neutral games; Wheeler's results at The Throne (March 2026); college homes for several 2024 to 2026 graduates.

## 16. Weak spot in their current web presence (verified today)

The 11 time state champions' only web page is a single tab on the athletic association's registration portal: it shows "STATE CHAMPIONS 2026", the coach's name, a few 640 pixel photos, a donate QR code and two sign up listings, with no schedule, roster, results, banners, record book or alumni, and MaxPreps shows "Player Stats Not Entered" for the defending champs.

## 17. Phase 2 addendum (Dec 24, 2026): facts added while building

Sources looked at during the build, beyond Phase 1:

| Fact on the site | Source | Status |
|---|---|---|
| Shareef Abdur-Rahim's No. 33 was retired (third retired number, after 0 and 4) | Cobb Schools sports Instagram graphic "Wheeler Basketball Jersey Retirement, Shareef Abdur-Rahim" with the framed No. 33 jersey: `_work/ig/014.jpg`, post /cobb_sports/p/Df5S8-Glw3n/ | CONFIRMED (image the lead pulled). "November 2026" is DERIVED from its place between the Nov 17 and Nov 21, 2026 posts. No story found on cobbk12.org yet |
| Kevin Savage III passed 1,000 career points | Program Instagram graphic "1000 career points, Kevin Savage III": `_work/ig/003.jpg`, post /wheelerhoopsga/p/Dg1dsuHsuhZ/ | CONFIRMED (image). "December 2026" is DERIVED from its place between the Dec 11 and Dec 15 game posts |
| Nov 21 vs McEachern was at Holy Innocents' Episcopal School, 8:20 PM, a tipoff classic | Program graphic `_work/ig/013.jpg` and its caption ("in Holy Innocents' Episcopal School") | CONFIRMED. The event's full name is partly hidden in the graphic, so the site says only "Tipoff Classic" |
| Nov 28 vs Cross Creek was at Meadowcreek High School, 8:30 PM, Holiday Hoopsgiving | Program graphic `_work/ig/012.jpg` | CONFIRMED |
| Dec 4 (Bishop O'Connell) and Dec 5 (Sierra Canyon, 5:15 PM) were at Hoophall Puerto Rico in San Juan | Program graphics `_work/ig/009.jpg`, `007.jpg`, `010.jpg` ("Hoophall Puerto Rico, San Juan, PR, Dec. 2 to 6") | CONFIRMED. This replaces the Phase 1 gap on neutral sites |
| Region 5 standings (8 teams) as of Dec 23, 2026 | https://www.maxpreps.com/ga/basketball/26-27/region/aaaaaaa-region-5/?leagueid=dfa72f78-41b6-4f79-bbc5-e113c46fd1c7 | CONFIRMED |
| Jersey numbers by player, 2006-07 to 2026-27 | MaxPreps roster pages for each season (`/basketball/YY-YY/roster/`); 2005-06 has no roster | CONFIRMED |
| Dec 26 tip time is 4:30 PM Eastern | MaxPreps game page start time 2026-12-26T21:30Z | CONFIRMED |
| Cross Creek is the defending Class 3A champion | GHSA champions table, 2026 row | CONFIRMED |

Corrections to Phase 1:
- 2013-14: MaxPreps lists the Feb 25, 2014 Shiloh playoff game twice, so its 28-6 header is one win high against its own list (27-6). GHSBP also prints 28-6. The site shows 28-6 "per MaxPreps and GHSBP" with a note, and the game list shows the game once. This also makes the "510-139 since 2005-06" figure in section 5 one win high; that figure is not used on the site.
- 2012-13: the MaxPreps list is complete (the "TBA" row is a stray entry), so all five disputed seasons are shown with the record the MaxPreps game list adds up to, and the GHSBP figure in a note.
- "Only two retired numbers" (Cobb Schools, Feb 2026) is now three.
- 2005-06 to 2008-09: MaxPreps kept no home or neutral sites, so those season pages mark road games only.
- Instagram photos: all 30 files in `_work/ig/` are game day graphics, score cards, or photos credited to another account (Ellie Warren, Cobb Sports). None is used as a photo.
- One real player on the 2014-15 roster is named Khalil Hawkins: the template placeholder grep for "hawk" hits his name in `src/data/jerseys.js`. It is a real name, not a leftover.

## 18. Lead's review follow up (Dec 24, 2026)

- **Class and region, re-opened today.** The March 2026 title was Class 6A: the GHSA champions table (https://www.ghsa.net/node/166) lists Wheeler in the 6A column for 2026 (6A is the top column that year), and Cobb Schools calls it the "GHSA 6A state championship". For 2026-27 Wheeler is in Region 5-AAAAAAA (Class 7A, 8 teams: Cherokee, Etowah, Marietta, North Cobb, North Paulding, Paulding County, Walton, Wheeler) on the GHSA's own page https://www.ghsa.net/2026-2027-region-alignments ; the GHSA results page and MaxPreps agree. Both statements on the site are true. The history page and the standings page now say so in a sentence.
- **Dates worked out from Instagram post order are gone from the site.** No. 33's retirement and the 1,000 point milestone now read "2026-27 season" (or no date) everywhere: record book, all time greats, who wore it, history, news.

## 19. Photo pass (Dec 24, 2026): alumni and championship pictures

Originals are in `_work/alumni_src/` and `_work/champ_src/`; site copies in `public/photos/` and `public/photos/alumni/` (portraits 400x500). robots.txt read for every host before downloading.

| Person or title | Photo | Source |
|---|---|---|
| Colben Landrew | yes | UConn roster page https://uconnhuskies.com/sports/mens-basketball/roster (lists Wheeler (Ga.)) |
| Tylis Jordan | yes | Georgia Tech bio page https://ramblinwreck.com/sports/m-baskbl/roster/player/tylis-jordan (names Wheeler) |
| Arrinten Page | yes | Providence roster page https://friars.com/sports/mens-basketball/roster (Wheeler High School '23) |
| Jelani Hamilton | yes | Florida Atlantic roster page https://fausports.com/sports/mens-basketball/roster (last school Wheeler) |
| Jacob Taylor | yes | Charleston Southern roster page https://csusports.com/sports/mens-basketball/roster (Wheeler HS) |
| Jaron Saulsberry | yes | Ole Miss roster page https://olemisssports.com/sports/mens-basketball/roster (Wheeler) |
| Amare James | yes | Clemson bio page https://clemsontigers.com/sports/mens-basketball/roster/player/amare-james (High School Wheeler) |
| Josh Hill | no | Oakland's headshot sits under /images/ on goldengrizzlies.com, which its robots.txt disallows |
| Jaylen Brown | yes | Commons, Hameltion, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Celtics_at_Wizards_2024-12-015_(cropped)_(cropped).jpg |
| JJ Hickson | yes | Commons, Keith Allison, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:JJHickson.jpg |
| DeQuan Jones | yes | Commons, Mike (Flickr), CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:DeQuan_Jones,_Washington_at_Orlando_033.jpg |
| Charles Mitchell | yes | Commons, SneakinDeacon, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Charles_Mitchell_Maryland.jpg (small and a little soft) |
| E.J. Montgomery | yes | Commons, Thomas Savoja, CC BY 2.0, https://commons.wikimedia.org/wiki/File:E.J._Montgomery.jpg |
| Jordan Usher | yes | Commons, Zafer, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Jordan_Usher_8_Esenler_Erokspor_(basketball)_20261003_(2)_(cropped).JPG |
| Jermareo Davidson | yes | Cobb Schools, 2024 hall of fame story https://www.cobbk12.org/_ci/p/94271 (name tag reads Jermareo Davidson; no watermark) |
| Sharaud Curry | yes | Cobb Schools, 2026 hall of fame story https://www.cobbk12.org/sports/wheeler-hof-class-of-2026-spans-decades.125951 (poster reads Sharaud Curry; no watermark) |
| Shareef Abdur-Rahim | no | Commons lead photo is a still from a YouTube video (not allowed); the two free photos of him are 185 and 130 pixels wide with the face too small. The Cobb Sports jersey retirement picture is a graphic |
| Isaiah Collier | no | Nothing on Commons (the Commons category by that name is a jazz musician). Cobb Schools photos of his jersey night all carry the district watermark |
| Richard Howell | no | Commons photo (CC BY-SA 2.0) shows him from behind on a layup, no face |
| Romello White | no | Commons photo shows his back only |
| Darius Perry | no | A CC BY-SA 2.0 Commons photo exists (SneakinDeacon) but Wikimedia refused the download three times (rate limit) |
| Jelan Kendrick, Jordan Tucker, D.A. Layne | no | No Commons photo, no school photo found |
| 2026 title | yes | Wheeler Athletic Association boys basketball page (team with trophy and GHSA Champions sign; same uniforms and people as the Cobb Schools 2026 title photos) |
| 2025 title | yes | Cobb Schools, cover photo of https://www.cobbk12.org/_ci/p/110338 (no watermark) |
| 2023 title | yes | Cobb Schools, photo in https://www.cobbk12.org/_ci/p/81285 (no watermark; team photo only) |
| 2021, 2020, 2015 and earlier titles | no | No Cobb Schools or school page story with a photo found for those titles; nothing on Commons |
| Banners in the gym, retired number banners | no | The only photos (Cobb Schools, Feb 2026) carry the district watermark |

Decisions for the lead:
- **Cobb Schools watermark.** Ten 2026 title photos, the Jaylen Brown and Isaiah Collier jersey nights, the retired number banners (0 and 4 on the gym wall) and Colben Landrew's commitment are all on cobbk12.org at 1600px, but each has a small "Cobb County School District" mark in the corner. PHOTOS.md says no watermark, so none is used. They are saved in `_work/champ_src/` if the lead rules the district's own mark is acceptable.
- **A Jaylen Brown high school photo** (No. 0 in a Wheeler uniform, no watermark) is on the Cobb Schools 2026 hall of fame story with the line "photos provided by Wheeler High School Athletics Hall of Fame". Not used because the original photographer is unknown; saved as `_work/champ_src/hof26_brown1.jpg`.
- **Sidearm roster sites** (UConn, Providence, FAU, Charleston Southern, Ole Miss): each college's own robots.txt disallows /images/ on its own host, but the headshots on the roster pages are served from images.sidearmdev.com, which has no robots.txt. I downloaded from that host. Georgia Tech and Clemson allow everything.
- **Second Instagram batch (`_work/ig2/`)**: 11 files, all graphics (store flyer, Atlanta Tipoff Club cards, 6A All State cards). None usable as a photo.

## 20. Photo pass, round two (lead's ruling: Cobb County School District photos are allowed with the district mark)

Added from `_work/champ_src/`, each captioned "Photo: Cobb County School District":
- 2026 title: Amare James (11) with the state trophy (`t26_5709`) and Colben Landrew's dunk in the final (`t26_5182`), beside the 2026 title on Championships and in Photos. The team photo beside the title stays the Wheeler Athletic Association one (the whole team). Left out: `t26_5643`, `t26_5692` and `t26_5635` (the photographer's framing cuts heads at the edges) and the action frames centred on the opponent.
- Retired number banners 0 and 4 on the gym wall (`collier_07683`): Championships ("Also on the wall"), Who Wore It (numbers 0 and 4) and Photos.
- Jaylen Brown's jersey night: Brown with his framed No. 0 (`brown_06535`, the black side bars cropped off) on Who Wore It and Photos; Brown speaking to the school (`brown_06527`) in Photos.
- Isaiah Collier's jersey night (`collier_07694`, cropped to the group): Who Wore It (number 4) and Photos. His portrait is a crop of the same photo, 154x192 pixels, so it is small but clean. `collier_07668` is not used (a young child is in the frame).
- Jaylen Brown in his Wheeler No. 0 uniform (`hof26_brown1`): Who Wore It (number 0) and Photos, captioned "Photo provided by the Wheeler Hall of Fame".
- Darius Perry: retried once more, Wikimedia answered 429 again. Still no photo.

## 21. Pass 2 (player pages, coach photos, more alumni photos, stats page block, many more photos)

### Player stats: what is published
- MaxPreps 2026-27 team stats: "Player Stats Not Entered". MaxPreps athlete stats pages (13 players): only Kevin Savage III has one, and it holds one line from 2023-24 (1 game, 0 points, 1 rebound), which is not a usable season line and is not shown. The other 12 athlete stats addresses answer 404.
- MaxPreps game pages for 2026-27 carry no player lines. Two web searches for box scores or game stories with scorers for the nine games so far found none.
- Real points on record for current players, all shown on the player pages with their source: Kevin Savage III 19 points in the 2025 state final (MaxPreps story), 1 point in the 2026 state final (AJC); Shamar Madden 6 points in the 2026 state final (AJC).
- So 2 of 13 current players have any real numbers (points in state finals only), 0 have season stats. The other 11 pages show the real bio, earlier varsity seasons (MaxPreps rosters by year), the team's results so far and the one labelled sample panel (made up player from the stats demo, no jersey number on it).
- Earlier varsity seasons come from the MaxPreps roster of each year. Cedric Tillis is listed as "CJ Tillis" on the 2023-24 to 2025-26 rosters (same number 23, same class track) and the district preview calls him "senior C.J. Tillis".

### New facts used, with source
- Kevin Savage signed with Purdue in November 2026: Cobb Schools, "Built for Beyond: 100+ Cobb Athletes Sign to Take the Next Step", December 3, 2026 (cobbk12.org/sports/built-for-beyond-100-cobb-athletes-sign-to-take-the-next-step.141704). The district preview of November 5, 2026 calls him a "four-star, Purdue commit" who "returns to lead the team" and quotes assistant coach Joshua Astarita on Savage and Tillis (cobbk12.org/sports/cobb-boys-basketball-2026-27-season-preview.140496).
- Georgia Basketball Coaches Association Class 6A honors for 2026, from the program's own graphics in `_work/ig2/` (GBCA logo on each): Coach of the Year Larry Thompson, Player of the Year Colben Landrew, All State Amare James, Kevin Savage III, Jaron Saulsberry, Lamarrion Lewis. Added to the record book, last season, the coach's honors and Savage's page.
- No. 33 retirement: Cobb Schools story of November 12, 2026 (cobbk12.org/sports/shareef-abdur-rahim-takes-his-place-in-wheeler-basketball-history.140782) says it was unveiled "during halftime of a recent game". No exact date is given, so the site still shows the season only. The same story says the 33 banner hangs across the court from the 11 championship banners, beside Brown and Collier.
- 2025 send off: Cobb Schools, "Wheeler Heads to Macon with a Huge Sendoff from Cluster Schools" (cobbk12.org/_ci/p/110264): stops at Sedalia Park Elementary, East Cobb Middle and Eastvalley Elementary, then the send off at Wheeler, the day before the final.
- 2026 semifinal played at Georgia State University on Saturday, March 7, 2026 (Cobb Schools final preview). 2023 quarterfinal at McEachern, 79-71 (Cobb Schools, cobbk12.org/sports/_ci/p/80850).

### Coach and staff photos
- Larry Thompson: yes. Crop of `img_3732.jpg` from the Wheeler Athletic Association boys basketball page, where the image sits in the same block as "Head Coach Larry Thompson" (184x230 pixels, shown no wider than that). The program's own GBCA graphic naming him shows the same coach.
- Richarde McCray, Frank Pinson, Joshua Astarita: no individual photos. No source pairs a face with any of the three names. The Cobb Schools photo captioned "Colben Landrew poses with his Wheeler basketball coaches" is on the staff page as a group photo with that caption and no names.

### Alumni photos
- Added: Shareef Abdur-Rahim (crop of the district's photo of him speaking at the No. 33 ceremony) and Darius Perry (Commons, File:Darius_Perry_(cropped).jpg, SneakinDeacon, CC BY-SA 2.0, cropped; credit added).
- Still none: Josh Hill (Oakland's only copy is under a path its robots.txt disallows), Richard Howell and Romello White (Commons has only back views), Jelan Kendrick, Jordan Tucker and D.A. Layne (nothing on Commons; no school or district page shows them). Commons was searched again through its HTML search page with a descriptive User-Agent; the API search answered "too busy" for over half an hour.

### Photos added in pass 2 (all read from the page that carries them; district photos credited "Photo: Cobb County School District")
| Set | Count | Source page |
|---|---|---|
| 2026 final: celebration, James at the rim, Landrew interview, athletic director and principal with the trophy | 4 | Wheeler Wildcats Win 11th State Title |
| 2026 ring | 1 | Cobb Boys Basketball 2026-27 Season Preview |
| 2026 semifinal against McEachern | 5 | Cobb vs Cobb 6A Basketball Final Will Be Epic Rematch |
| 2025 send off | 5 | Wheeler Heads to Macon with a Huge Sendoff from Cluster Schools |
| 2023 quarterfinal at McEachern | 3 | Cobb Advances Two Teams to 7A Final Four |
| No. 33 ceremony (speech, framed jersey, banner, three banners, current players) | 5 | Shareef Abdur-Rahim Takes His Place in Wheeler Basketball History |
| Kevin Savage III (two action, signing day, portrait crop) | 4 | season preview and signing day stories |
| Jaylen Brown as a Wildcat (two more), Hall of Fame wall, classes of 2026 and 2024, Collier's framed jerseys | 6 | Hall of Fame and jersey night stories |
| Colben Landrew's college day (with family at the table, with teammates, with coaches) | 3 | Wheeler's Colben Landrew Makes His College Commitment Known |
| Larry Thompson portrait | 1 | Wheeler Athletic Association |
| Alumni portraits (Abdur-Rahim, Perry) | 2 | above |
Left out on purpose: frames centred on the other team, the GPB framed graphic that is the cover of the 2023 story, the "UP TEN MEDIA" marked huddle, send off and family frames where small children are the subject, the courtesy NBA photo in the No. 33 story, and every flyer or score graphic.

Counts, before and after pass 2: championship photos 5 to 23; current player photos 0 to 5 (four of Kevin Savage III, one of the current team greeting Abdur-Rahim); alumni portraits 16 to 18; photo files on the site 30 to 69.
Where the school has nothing more online: no team photo or game photo for the 2020 and 2021 titles or any title before 2023 on the district, association or GHSA pages; no media day set; no photo that names any current player other than Kevin Savage; the Instagram batches on file (`_work/ig/`, `_work/ig2/`) are all graphics. `_work/ig3/` had not arrived when this pass was finished.

### Stats page block
"Built by a coach who uses it" is on the stats page right after the intro and before the scorer's table, with the owner's exact words and the link to the owner's own program site (new tab). The scrub now reports 12 hits, all of them those words in `src/pages/StatsPage.jsx` and in the built bundle. Nowhere else.

## 22. Pass 2, part 6 with the third Instagram batch (`_work/ig3/`) and the old college roster headshots

### What the batch holds (110 slides, each caption and posting account read from `captions.json`)
| Posting account | Slides | Used |
|---|---|---|
| wheelerhoopsga (the program's own) | 10 | 5: the 2025 champions with their rings on the football field, the ring hands, two freshman and junior varsity award photos, the Tylis Jordan senior spotlight. Not used: three blank dark frames, two summer camp frames where young campers are the subject |
| cobb_sports (the district's sports account) | 5 | 3 frames from 2: the No. 33 banner unveiling, and one two photo slide split into Abdur-Rahim with a current player and the greeting line. Not used: the title card with lettering, the memorabilia frame, and a repeat of a photo already on the site |
| A photographer's account that tags the program (35 slides, this season and last) | 35 | 0, photographer's repost |
| Another photographer's 2026 title set | 12 | 0, photographer's repost |
| Scouting, event, media and fan accounts, the UConn team account, one player's own account | 48 | 0 |
Nothing in the batch is from the 2021 or 2020 titles or earlier.

### Names proven by number
- The district slide of the greeting line on the No. 33 night shows white home jerseys 10 and 11 facing the camera. The published 2026-27 roster has 10 Jeffery Boyce and 11 Zyiear Broomes, so both are named in the caption. Broomes also gets a small portrait cropped from it (160x200). The third player's number is half hidden and the player with Abdur-Rahim in the other frame shows no number, so neither is named.
- No caption in the batch names an assistant coach.

### Old college roster headshots (lead's ruling), each taken as the roster page embeds it, robots.txt read first
| Alumnus | Roster page | Image host |
|---|---|---|
| Richard Howell | gopack.com/sports/mens-basketball/roster/richard-howell/623 (2011-12) | images.sidearmdev.com, 105x145 |
| Jelan Kendrick | unlvrebels.com/sports/mens-basketball/roster/2014-15 | images.sidearmdev.com, 105x145 |
| Romello White | olemisssports.com/sports/mens-basketball/roster/2020-21 | images.sidearmdev.com, 300x425 |
| Jordan Tucker | butlersports.com/sports/mens-basketball/roster/2019-20 | butlersports.com/images (allowed by its robots.txt) |
| D.A. Layne | georgiadogs.com roster pages for 1999-00 and 2000-01 open but list no players | none found |

Counts after this step: championship photos 25, current player photos 7 (two players with a portrait, a third named in a group photo), alumni portraits 22, photo files on the site 82.
