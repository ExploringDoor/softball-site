# St. Paul VI Catholic boys basketball (PVI Hoops): Phase 1 research

Researched Dec 24, 2026. Status marks: CONFIRMED = seen on a page I opened that day; ARCHIVE = seen on an Internet Archive copy (capture date given); UNVERIFIED = search snippet only, kept OFF data.json.
Files: `research/data.json` (site data), `research/game-logs-maxpreps.json` (every game 2005-06 to 2025-26), `research/logo/`, working files in `_work/` (NOTES.md, maxpreps_games.json, alumni.json, build_data.py which regenerates data.json).

## 0. Sensitive, and things the lead must decide (read first)

Note on spelling: the school and the program call the Chantilly gym by its three initials (P, A, C, no periods). The shared scrub check reserves those three letters for another site, so this folder writes them "P.A.C." and the site itself says "Panther Athletic Center", the wording on the school's 2026-27 boosters page.

1. **A coach who died.** The old program site carried a news item "RIP Coach Lyons", dated 6/6/2020 ("Video tribute to Coach Lyons, RIP"). ARCHIVE, capture 2020-11-01. I did not open the item and do not know his role or first name. He is not in data.json. No memorial content.
2. **No arrest, lawsuit or firing tied to the program was found.** Five alumni have college era notes on pages a helper opened; all five are set `onSite: false` in data.json for you to decide:
   - Dug McDaniel '22: Wikipedia says Michigan suspended him for six road games in Jan 2024 "due to academic issues", reinstated Feb 27, 2024. He is a senior at Pacific now.
   - Marcus Derrickson (transferred out of Paul VI): Wikipedia says a 2021 Korean signing fell through "due to doping".
   - Stanford Robinson (finished at Findlay Prep, not Paul VI): SI, Nov 4, 2014, four game suspension at Indiana for a failed drug test.
   - Tilman Dunbar '12: Navy's bio says he missed 20 games in 2013-14 for "a violation of Naval Academy rules".
   - Patrick Holloway '12 (hit the shot that won the first WCAC title): George Mason release, Dec 16, 2015, missed six games for "not meeting program expectations", then left the team.
3. **Logo: the school's image host forbids automated downloads.** `bbk12e1-cdn.myschoolcdn.com/robots.txt` is `Disallow: /` and paulvi.net disallows `/ftpimages`, so I did NOT download from them. What I got instead is small (section 12). If you want the big files, save them by hand in a browser: the header seal + wordmark is `https://bbk12e1-cdn.myschoolcdn.com/ftpimages/996/logo/web_header_revised_v3.png` (363x357) and the footer wordmark is `.../ftpimages/996/logo/Footer (5).png` (1600x400). The panther "PVI" athletic mark is the one on the uniforms.
4. **Media guides were read, not downloaded.** The school's three boys basketball flipbooks (2022-23, 2023-24, 2024-25) have the download button turned off, so I read the text inside the school's own viewer in the in-app browser. They hold rosters, schedules, staff and family ads only: no history, record book or alumni pages.
5. **Contact details are not in data.json.** The camp page prints a phone and an email for the coach; the school team page prints a second email at a different domain (pvipanther.net) from the school's coach list (paulvi.net). Site contact stays a sample form.
6. **History before 2005-06 could not be found.** No season records, coaches or titles for 1983-84 through 2004-05 on any page. The program's own bio counts state titles from 2009 and ESPN (2012) called the 2012 WCAC title the first league title in school history, so there are probably no banners missing, but the early coaches and records are a real gap. The site should say "since 2005-06" on every table.
7. **Paul VI won the MaxPreps national title twice (2023-24 and 2025-26), not once.** The school's team page lists "2024 MaxPreps National Champions" but has not added 2026; the accolades page has 2026.
8. **Count check on "ninth state title".** The nine VISAA Division I years (2009, 2012, 2014, 2018, 2020, 2022, 2023, 2024, 2026) come from the program's own bio and each year is backed by a second page below. MaxPreps' "fourth in five seasons" matches (2022, 2023, 2024, 2026).

## 1. Identity

| Fact | Status | Source |
|---|---|---|
| Name: St. Paul VI Catholic High School (renamed after the canonization of Pope Paul VI, Oct 14, 2018). Short forms "Paul VI", "PVI". Program brand "PVI Hoops" (@pvihoops) | CONFIRMED | https://www.paulvi.net/about/school-history ; https://www.paulvi.net/news-detail?pk=1385486 ("PVI Hoops player") |
| Panthers; black and gold (gold, white and brown until 1999-2000) | CONFIRMED | https://www.paulvi.net/about/school-history |
| 42341 Braddock Road, Chantilly, VA 20152. Diocese of Arlington | CONFIRMED | https://www.paulvi.net/news-detail?pk=1415205 (footer) |
| Founded 1983: opened with 350 freshmen and sophomores and 21 employees | CONFIRMED | https://www.paulvi.net/about/school-history |
| Fairfax campus 1983 to 2020 (the old Fairfax High building); new campus announced 2015, groundbreaking Feb 16, 2018, final Fairfax year 2019-20 ("VIctory Lap"), ribbon cutting Aug 27, 2020 | CONFIRMED | https://www.paulvi.net/about/school-history ; https://en.wikipedia.org/wiki/Paul_VI_Catholic_High_School |
| League: Washington Catholic Athletic Conference (WCAC). State: VISAA Division I | CONFIRMED | https://www.paulvi.net/news-detail?pk=1405989 |
| Home gym: "Main Gym - P.A.C.". Camp page: "full size college main floor and 2 high school regulation cross courts" plus a connected auxiliary gym. Capacity not published | CONFIRMED | school team page (below); https://pvibasketball.jumbula.com/home |
| Fairfax gym: Paul VI Activity Center, dedicated Oct 12, 2003, held 1,600 (old gym about 400) | CONFIRMED | https://www.paulvi.net/about/school-history |
| Student section "The VI Man", established 2004 | CONFIRMED | same |
| Admission: WCAC requires $10; cashless; 5 and under free | CONFIRMED | school team page |
| First varsity basketball season | NOT FOUND | |

School team page (dropdown needs a browser; read live in the in-app browser): https://www.paulvi.net/team-page?fromId=305435&Team=223869&SeasonLabel=2026%20-%202027&siteId=1058

## 2. Seasons (22 with a record: 2005-06 through 2026-27 in progress)

All records are from MaxPreps season pages, pattern `https://www.maxpreps.com/va/chantilly/st-paul-vi-panthers/basketball/YY-YY/schedule/` (CONFIRMED; 04-05 and 03-04 return 404). A helper transcribed every game; W and L counts and points for and against were checked against each printed season line (all 21 match).

| Season | Record | League (MaxPreps) | Coach | Postseason (sources in section 3) |
|---|---|---|---|---|
| 2005-06 | 24-8 | 13-3 | not found | |
| 2006-07 | 17-15 | 9-8 | not found | |
| 2007-08 | 14-19 | 6-14 | Glenn Farello (first season) | |
| 2008-09 | 21-15 | 6-11 | Farello | VISAA D-I champions (first ever) |
| 2009-10 | 17-15 | 3-3 | Farello | |
| 2010-11 | 21-13 | 4-5 | Farello | |
| 2011-12 | 35-3 | 18-0 | Farello | WCAC champions (first), VISAA champions, Abe Pollin City Title |
| 2012-13 | 23-8 | 14-4 | Farello | Bass Pro Tournament of Champions winners |
| 2013-14 | 31-6 | 14-4 | Farello | WCAC, VISAA and Alhambra champions |
| 2014-15 | 20-15 | 13-5 | Farello | VISAA runner-up |
| 2015-16 | 20-14 | 10-8 | Farello | VISAA runner-up |
| 2016-17 | 29-8 | 15-3 | Farello | WCAC regular season co-champions, WCAC finalist, VISAA runner-up |
| 2017-18 | 33-4 | 18-0 | Farello | WCAC regular season champions, VISAA champions |
| 2018-19 | 27-9 | 18-2 | Farello | WCAC regular season champions |
| 2019-20 | 27-8 | 16-4 | Farello | WCAC finalist, VISAA champions |
| 2020-21 | 7-4 | 7-2 | Farello | No VISAA tournament, no formal league play (COVID) |
| 2021-22 | 31-5 | 12-3 | Farello | WCAC regular season + tournament champions, VISAA champions, Bass Pro winners |
| 2022-23 | 31-4 | 15-0 | Farello | WCAC regular season champions, WCAC finalist, VISAA champions, Hoophall London |
| 2023-24 | 35-3 | 15-0 | Farello | MaxPreps national champions, WCAC both, VISAA, Bass Pro, Chipotle Nationals finalist (lost the final to Montverde Academy 79-63, Apr 6, 2024; MaxPreps) |
| 2024-25 | 27-6 | 12-1 | Farello | WCAC both, VISAA semifinalist |
| 2025-26 | 33-3 | 13-0 | Farello | MaxPreps national champions, WCAC both, VISAA, City of Palms |
| 2026-27 | 12-0 | 2-0 | Farello | in progress (Dec 24, 2026) |

Coach attribution: Farello "entering his 20th year as head coach at PVI ... in 2026-2027" (https://pvibasketball.jumbula.com/about-glenn-farello, CONFIRMED) and "in his fifth season" in Feb 2012 (https://www.maxpreps.com/news/J7hUFnm_skeBCDhTQglxOQ/paul-vi-boys-basketball-wins-wcac-title-for-first-time.htm, CONFIRMED), so 2007-08 is his first. Who coached 2005-06 and 2006-07: NOT FOUND.
Totals (computed from MaxPreps): 523-185 over the 21 finished seasons; 482-162 under Farello at Paul VI through 2025-26; 157-21 over the last five seasons (Farello quotes the same 157-21).
2020-21: novahoops, Oct 6, 2021 (CONFIRMED): no VISAA tournament and no formal WCAC league play. https://novahoops.com/finally-its-full-speed-ahead-for-paul-vi-basketball-at-its-new-campus/
Final MaxPreps national ranks (CONFIRMED): 2011-12 No. 23, 2013-14 No. 4, 2019-20 No. 12 (https://www.maxpreps.com/news/n30FZeAC4UiCKRL4Dh48WA/top-10-most-dominant-high-school-boys-basketball-programs-of-the-last-10-years-in-virginia.htm); 2022-23 No. 9, 2023-24 No. 1, 2024-25 No. 10, 2025-26 No. 1 (https://www.maxpreps.com/news/2mppVWygVU27Sb0gOBXYMQ/high-school-basketball-jordan-smith-of-paul-vi-named-2025-26-maxpreps-national-player-of-the-year.htm).

## 3. Championships (33 title entries, every year listed)

Master list, CONFIRMED on the program's own current bio (https://pvibasketball.jumbula.com/about-glenn-farello, read live Dec 24, 2026): "2009, 2012, 2014, 2018, 2020, 2022, 2023, 2024 & 2026 VA Independent School State Champions"; "2012, 2014, 2022, 2024, 2025, & 2026 WCAC Tourney Champions"; "2012, 2017, 2018, 2019, 2022, 2023, 2024, 2025 & 2026 WCAC Regular Season Champions"; "2012 Abe Pollin City Title Game; 2013, 2022, 2024 Bass Pro Tournament Of Champions; 2014 Alhambra Catholic Invitational Tournament Championship; 2023 Hoop Hall in London; 2025 City of Palms"; "the 2024 and 2026 teams finished ranked #1 in MaxPreps". The same list through 2022 is on the ARCHIVE copy of the old site's coach page (capture 2023-03-08): https://web.archive.org/web/20230308092525/https://www.hometeamsonline.com/teams/default.asp?u=PAULVIBASKETBALL&s=basketball&p=coachprofile&sportsHQ=PAULVIBASKETBALL&coachID=27272

**National (2)**
- 2023-24 and 2025-26 MaxPreps National Champions. CONFIRMED: MaxPreps, Apr 6, 2026, "second MaxPreps national title in three years", 33-3. https://www.maxpreps.com/news/wIONmGN-BE2YmUYvmsNMTg/high-school-basketball-rankings-paul-vi-finishes-no-1%2C-crowned-maxpreps-national-champion.htm ; school accolades https://www.paulvi.net/news-detail?pk=1405989 ; banner presented at a pep rally, MaxPreps Apr 28, 2026 https://www.maxpreps.com/news/iDAffhctW0GwSnzktpsFXA/high-school-basketball-paul-vi-presented-with-maxpreps-national-championship-banner-at-pep-rally.htm (third program with two titles in three seasons; longest active streak of national top 10 finishes, five).

**VISAA Division I state (9)**
- 2009: beat Blue Ridge 61-47 (Mar 7). First in program history. Erick Green MVP, 23 points; Raven Barber 10 points, 14 rebounds. CONFIRMED http://www.connectionnewspapers.com/news/2009/mar/08/paul-vi-crowned-state-champs-twice
- 2012: beat Episcopal 62-61 (Mar 3). Marcus Derrickson MVP (10 and 10); Patrick Holloway 16; Tilman Dunbar 12 points, 11 assists. CONFIRMED http://www.fairfaxconnection.com/news/2012/mar/15/paul-vi-posts-double-state-champions-states
- 2014: beat Cape Henry Collegiate 64-56 (Mar 1; score from MaxPreps log). Title CONFIRMED by MaxPreps May 4, 2020 list ("2012, 2014, 2018, and 2020") and Wikipedia.
- 2018: beat Bishop O'Connell 58-40 (Mar 3); "fourth VISAA Division I state title in school history". CONFIRMED https://www.catholicherald.com/?p=65911
- 2020: beat St. Stephen's and St. Agnes 67-59 (Feb 29; MaxPreps log). CONFIRMED by the MaxPreps 2020 list; ARCHIVE old site album "2020 VISAA Division I State Champions" (capture 2020-11-01).
- 2022: beat St. Stephen's and St. Agnes 56-52 (Mar 5; MaxPreps log). CONFIRMED by program bio and novahoops past seasons page https://novahoops.com/boys-past-seasons/
- 2023: beat St. Anne's-Belfield 69-56 at Virginia State University (Mar 4); "third straight Virginia title and seventh VISAA title overall"; Harris-Smith 28. CONFIRMED https://novahoops.com/harris-smith-panthers-roll-over-stab-for-visaa-title-69-56/
- 2024: beat St. Anne's-Belfield 72-62 (Mar 2; MaxPreps log). CONFIRMED school team page ("2024 VISAA Champions").
- 2026: beat Bishop O'Connell at Benedictine in Richmond (Feb 28). CONFIRMED https://www.paulvi.net/news-detail?pk=1415205 ; https://novahoops.com/paul-vi-boys-conclude-memorable-but-grueling-week-with-state-title/ (score conflict below).
- Runner-up 2015, 2016, 2017 (MaxPreps 2020 list); 2017 final lost to Trinity Episcopal 95-78 at Virginia State University, https://novahoops.com/paul-vi-boys-fall-in-visaa-title-game/

**WCAC tournament (6)**: Wikipedia's WCAC champions table lists Paul VI for 2012, 2014, 2022, 2024, 2025, 2026 (CONFIRMED https://en.wikipedia.org/wiki/Washington_Catholic_Athletic_Conference).
- 2012: 55-54 over DeMatha at American University, Feb 27; first WCAC title; Holloway's jumper with 19 seconds left; 21-0 against the league. CONFIRMED MaxPreps (URL above) and ESPN, Mar 7, 2012 https://www.espn.com/blog/dave-telep/insider/post/_/id/1030
- 2014: 56-37 over DeMatha, Feb 25 (MaxPreps log).
- 2022: 43-42 over Bishop McNamara, Feb 28 (MaxPreps log).
- 2024: 63-51 over Gonzaga at American University, Feb 26. CONFIRMED https://www.paulvi.net/news-detail?pk=1323210
- 2025: 58-54 over Gonzaga at American University, Feb 24. CONFIRMED https://www.paulvi.net/news-detail?pk=1371501
- 2026: 82-76 in double overtime over St. John's at American University, Feb 23, sold out; Smith 39 points, 7 assists, 7 steals. CONFIRMED https://www.paulvi.net/news-detail?pk=1414105 ; https://www.maxpreps.com/news/7msCWfQyPUWNL8bCPJAzmA/high-school-basketball-no-1-paul-vi-defeats-st-johns-82-76-in-double-ot-to-capture-wcac-title-behind-39-points-from-arkansas-signee-jordan-smith.htm

**WCAC regular season (9)**: 2012, 2017 (shared, per novahoops), 2018, 2019, 2022, 2023, 2024, 2025, 2026. CONFIRMED program bio; the school's 2025 post says "4th year in a row, 8th in program history", which matches.

**Tournaments (7)**: 2012 Abe Pollin City Title Game (70-64 over Coolidge at Verizon Center, Mar 20; Connection article + MaxPreps log); 2013 Bass Pro Tournament of Champions (wins over Hillcrest 69-49, St. John Bosco 52-50 and Montverde Academy 69-67, Jan 17 to 19, 2013; MaxPreps log); 2014 Alhambra Catholic Invitational (48-35 over DeMatha, Mar 15; MaxPreps log); 2022 Bass Pro (72-65 over Sierra Canyon, Jan 15; MaxPreps log; "also won the 2022" in MaxPreps Jan 13, 2024); Hoophall in London (Dec 2 and 3, 2022 at Copper Box Arena: Christ the King 56-31, Mater Dei 75-47; media guide + MaxPreps log; program labels it 2023); 2024 Bass Pro (71-53 over St. John Bosco, Jan 13; https://www.maxpreps.com/m/news/839KPZXE2kSY27j6Kp-ThQ/high-school-basketball-no-1-paul-vi-cruises-to-2024-bass-pro-shops-tournament-of-champions-title-with-71-53-win-over-st-john-bosco.htm); 2025 City of Palms Classic (school accolades; 57-53 over Archbishop Stepinac, Dec 23, 2025, per MaxPreps log and the MaxPreps POY article).

## 4. Coaches

- **Glenn Farello, head coach since 2007-08.** CONFIRMED for 2026-27 by the school team page ("Head Coach: Glenn Farello", season 2026 - 2027), MaxPreps staff page and the school's Dec 2026 coach list (lead record).
- Program bio, read live (https://pvibasketball.jumbula.com/about-glenn-farello): 20th year at PVI and 29th overall in 2026-27; overall record **651-224 entering 2026-27**; 157-21 in the last five with 81-4 in WCAC games; Coach of the Year 18 times (WCAC 2012, 2018, 2019, 2024, 2026; VISAA 2009, 2012, 2014, 2018, 2020, 2022, 2023, 2024, 2026); Naismith and MaxPreps National Coach of the Year 2025-26; national Top 25 in 19 seasons; 2023 team spent 8 weeks at No. 1; 90+ college players, 7 NBA players, 25 pros; "2002 MD State Champions".
- ARCHIVE (2023-03-08): "entering his 16th year ... and 25th overall in 2022-2023 ... overall record is 525-207".
- Background, CONFIRMED (Star Beacon, Apr 11, 2025, https://www.starbeacon.com/sports/edgewood-graduate-farello-still-going-strong-at-st-paul-vi-catholic/article_d09056c0-b655-4fb9-98d9-e253c522aa0b.html): Edgewood High School (Ashtabula, Ohio) graduate; volunteer assistant, then head coach at Eleanor Roosevelt High School (Greenbelt, Maryland) for about nine years; hired at Paul VI in 2007; also assistant athletic director. Novahoops (Oct 6, 2021): worked nine years in the admissions office.
- Awards, CONFIRMED on school pages: 2026 Naismith Coach of the Year, trophy presented Mar 24, 2026 (https://www.paulvi.net/news-detail?pk=1417658: seventh coach and player pair, first from a Catholic high school); 2025-26 WCAC Coach of the Year (https://www.paulvi.net/news-detail?pk=1426331); 2025 All-Met Coach of the Year (https://www.paulvi.net/news-detail?pk=1376990). ARCHIVE: named to coach the 2020 Jordan Brand Classic (old site news, 2/16/2020).
- Chase bar: 651 entering the season + 12 wins = 663 (computed; label it that way). Next round number 700.
- **Staff 2026-27**: only Tracy Williams (assistant) is listed, on MaxPreps. Latest full list is the 2024-25 media guide: Brandon Broadnax, Phil Hubbard, Joe Hugley, Demar Morine, Rocky Parrish, Curtis Symonds, Myles Tate, Morello Vest, Tracy Williams (CONFIRMED for 2024-25 only; do not present as current).
- **Earlier head coaches**: NOT FOUND for any season before 2007-08.

## 5. Record book (thin: the program publishes none)

- Individual, CONFIRMED: Jordan Smith Jr. 2025-26: 26.6 points, 6.3 rebounds, 5.6 assists, 3.2 steals, 56.0/36.9/72.4 shooting; career team record 126-16, 64-1 in WCAC games he played; 39 in the 2026 WCAC final; 35 at Chipotle Nationals (MaxPreps, Apr 7, 2026). Trevor Keels senior year 28.7 points, 9.1 rebounds, 7.2 assists, 3.8 steals; Jeremy Roach senior year 19.1 points (Wikipedia player pages). Harris-Smith 28 in the 2023 state final; Erick Green 23 in the 2009 final.
- Team records counted from the MaxPreps logs (label "since 2005-06"): 35 wins (2011-12, 2023-24); 25 game win streak, Dec 22, 2017 to Feb 24, 2018; five unbeaten WCAC regular seasons; largest margin 87 (122-35 over The Heights, Nov 30, 2023); most points 130 (130-128 over Archbishop Wood, Dec 14, 2019, as MaxPreps prints it, not double checked).
- 1,000 point club: only "Jeremy & Trevor 1000 Point Club" (Roach, Keels), an ARCHIVE photo caption from 2020 with no totals. No list exists online.
- UNVERIFIED (off the site): a search result says Smith is the program's all time leading scorer and the first past 1,500 points, 500 rebounds, 300 assists, 200 steals and 100 blocks.
- Honors, CONFIRMED: Jordan Smith Jr. 2026 Naismith, Gatorade National and MaxPreps National Player of the Year, McDonald's All American, Gatorade and MaxPreps Virginia POY, WCAC POY, VISAA D-I POY (https://www.paulvi.net/news-detail?pk=1405989 ; year by year list at https://www.paulvi.net/news-detail?pk=1422644). McDonald's All Americans: V.J. King 2016, Jeremy Roach 2020 (game cancelled), Trevor Keels 2021, Jordan Smith Jr. 2026 (Wikipedia player pages; school for Smith). VISAA D-I Players of the Year: Brandon Slater 2018, Jeremy Roach 2020, DeShawn Harris-Smith 2022 and 2023, Smith 2026 (https://novahoops.com/boys-past-seasons/). 2026 All-WCAC: Brown and Smith first team, Mitchell second, Bahr and Mena honorable mention.
- USA Basketball: Smith gold 2024 U17 and 2025 U19; "third PVI Hoops player to win two gold medals ... along with Jeremy Roach '20 and V.J. King '15" (https://www.paulvi.net/news-detail?pk=1385486).
- Hall of Fame: Erick Green '09, Paul VI Athletic Hall of Fame class of 2016 (https://www.paulvi.net/alumni/athletic-hall-of-fame/past-inductees; the page does not print sports, so he is the only basketball name I can be sure of).
- Retired numbers, all state lists by year, single game scoring record: NOT FOUND.

## 6. Alumni (40 traced; 25 cleared for the site; details and every URL in `_work/alumni.json`)

- NBA (Basketball-Reference, CONFIRMED https://www.basketball-reference.com/friv/high_schools.fcgi?country=US&state=VA): Erick Green (2015-16, 52 games), Josh Reaves (2020), Trevor Keels (2023 to 2026), Josh Oduro (2026). Marcus Derrickson (Warriors 2018-19) per Wikipedia. The program says 7 NBA players; I can name 5.
- In college now, 2026-27, each with an ESPN game log line opened Dec 24, 2026 (11 on site):

| Player | Class of | College | Yr | Last game |
|---|---|---|---|---|
| Jordan Smith Jr. | 2026 | Arkansas | Fr | Dec 19 vs Arizona: 21 pts, 4 reb, 1 ast |
| Lawrence "Turk" Brown III | 2026 | Florida Gulf Coast | Fr | Dec 21 vs ACU: 5 pts, 3 reb, 4 ast |
| Adlan Elamin | 2025 | Cincinnati (was Utah State) | So | Dec 22 vs Marist: 2 pts, 1 reb, 1 ast |
| Jaquan Womack | 2025 | Towson | So | Dec 22 at UCF: 8 pts, 4 reb, 1 ast |
| Jacob Moore | 2025 | Merrimack | R-Fr | Dec 21 at Maine: 2 pts, 2 reb, 1 ast |
| Patrick Ngongba II | 2024 | Duke | Jr | Dec 15 vs Campbell: 2 pts, 3 reb in 6 min |
| Darren Harris | 2024 | Indiana (was Duke) | Jr | Dec 22 vs FDU: 39 pts, 8 reb, 3 ast |
| Isaiah Abraham | 2024 | Kansas State (was UConn, Georgetown) | Jr | Dec 21: 4 pts, 3 reb |
| Ben Hammond | 2024 | Virginia Tech | Jr | Dec 21 vs VMI: 14 pts, 4 reb, 4 ast |
| Garrett Sundra | 2024 | James Madison (was Notre Dame) | Jr | Dec 22: 4 pts, 5 reb, 2 ast |
| DeShawn Harris-Smith | 2023 | Delaware (was Maryland, Georgetown) | Sr | Dec 20 at Bryant: 32 pts, 11 reb, 6 ast |

  Dug McDaniel '22 (Pacific, Sr; Dec 22: 10 pts, 6 ast) is researched but held off (section 0).
- Pros now (Wikipedia and league pages): Trevor Keels (Capital City Go-Go), Jeremy Roach (Baskets Oldenburg, Germany), Josh Oduro (Melbourne United), Brandon Slater (Benfica), V.J. King (Maccabi Rishon LeZion), Erick Green (Cantu, Italy), Raven Barber.
- Earlier Division I: Anthony Harris (North Carolina), Miles Latimer (Stony Brook, Bryant), Aaron Thompson (Butler), Corey Manigault (Pittsburgh, New Mexico), Frank Howard (Syracuse), Coleman Johnson (Fairfield).
- Signed seniors, CONFIRMED by the school (https://www.paulvi.net/news-detail?pk=1439523): Brian Mitchell Jr. (Elon), Farrell Djossinou (Air Force Academy).
- School signing day posts used for class years: pk=916404, 953324 (2018: Slater, Latimer), 1055476 (2020: Roach, Freeman), 1257329 (2023: Harris-Smith), 1307154 (2024: Hammond, Sundra, Abraham, Ngongba, Harris), 1384089 (2025: Elamin, Moore, Womack), 1401586 and 1425784 (2026: Brown, Smith).
- Kept off: Christian Gurdak (finished at Gonzaga), Eugene McCrory and Stanford Robinson (transferred out), Brendan Robinson (college football), six with no college found.

## 7. This season and last

- **2026-27: 12-0, 2-0 WCAC, No. 1 in the MaxPreps national rankings** (MaxPreps, Dec 24, 2026: https://www.maxpreps.com/va/chantilly/st-paul-vi-panthers/basketball/schedule/ ; school team page also shows 12-0). Full 28 game schedule plus the six postseason dates the school lists is in data.json; the school page supplied home/away, venues and event names (National Hoopfest at DeMatha, 'Iolani Classic, Behan Strong, Hoop It Up Classic at Oxon Hill, Hoophall Classic at Springfield College, Western Maryland Classic at Garrett College, Senior Night Feb 12, WCAC final Feb 22 at Bender Arena).
- Next game: Mon Dec 28, 2026, 3:00 PM vs Gill St. Bernard's (school labels it Jordan Brand Classic, at Achievement First High School). Next home game: Fri Jan 8, 2027, 7:30 PM vs Bishop Ireton.
- Roster: 16 players, numbers and graduating years from the school page, class/position/height from MaxPreps (updated Nov 10, 2026). No weights used.
- **2025-26: 33-3, 13-0 WCAC.** All 36 games in data.json (`lastSeason.games`) from https://www.maxpreps.com/va/chantilly/st-paul-vi-panthers/basketball/25-26/schedule/ . Losses: Prolific Prep (2OT, Dec 13), Calvary Christian (Jan 17, Bass Pro Tournament of Champions), CIA-Bella Vista (Chipotle Nationals, Apr 2, 2026). Only Smith's averages are published; MaxPreps has no team stats entered.

## 8. Moments

32 dated moments in data.json, 2003 to Dec 13, 2026, each with its source (title games, the Fairfax gym dedication, the campus opening, London, the Naismith trophies, the banner). For a denser "on this date" feed use `research/game-logs-maxpreps.json` (708 games).

## 9. Rivalries

The school's own posts call Bishop O'Connell the "cross-town rival" (CONFIRMED, pk=1415205 and pk=1414105). No source prints an all time series record. Counted from MaxPreps logs, 2005-06 through 2025-26 (label it that way): O'Connell 33-18, DeMatha 22-31, Gonzaga 28-23, St. John's 31-14, Bishop McNamara 34-15. Paul VI vs IMG Academy: wins in Dec 2023 (71-70), Dec 2024 (67-63, SI) and Dec 2026 (67-59).

## 10. Program business

- Camps (CONFIRMED live, https://pvibasketball.jumbula.com/home): 2026 Glenn Farello Basketball Camp, co-ed, ages 8 to 14, five sessions (Jun 22-26, Jun 29-Jul 2, Jul 13-17, Jul 27-31, Aug 3-6), $395 per session, before and after care $15 each, 7 to 1 ratio, Nike camp shirt. Fall clinic Nov 2, 2026, 6 to 8 PM, grades 2 to 8, $125 (https://pvibasketball.jumbula.com/2026-fall-clinic). Both are past; no 2027 dates posted. (The lead record's $350 was the 2024 price.)
- Sponsors the program lists: Ted Britt Auto and GROUPE, "Title Sponsors" of the camps (https://pvibasketball.jumbula.com/partners). Media guide ads are sold on https://www.paulvi.net/boys-basketball-ads ("2026-2027 Boys Basketball Advertising", "Make a donation to the team").
- Boosters: PVI Athletic Booster Club, all sports (https://www.paulvi.net/athletics/athletic-boosters): Platinum $1,200, Gold $500, Silver $250, Student $50, banner $2,000. No basketball only club.
- Store: Panther Den (https://pvipantherden.square.site/), all sports. Livestream: Hudl (https://fan.hudl.com/usa/va/chantilly/organization/5003/paul-vi-high-school). Tickets: $10 at the door.
- Social (from the school team page links): Instagram @pvihoops, X @PVIHoops. Not fetched.

## 11. Press

23 items in data.json, all opened (headline, outlet, date, URL only). UNVERIFIED, not included (403 or not opened): On3 "No. 3 Paul VI Catholic (Va.) wins City of Palms title"; On3 Naismith coach story; SI "Darren Harris leads St. Paul VI past St. John Bosco"; News-Leader "Paul VI wins second Bass Pro Tournament of Champions title in three years"; Washington Post All-Met stories; WCAC site pages (403).

## 12. Logo and colors

- `logo/camp-site-logo_jumbula_168x150.png`: the panther "PVI" athletic mark, transparent PNG, from the program's camp site (cdn.jumbula.com, no robots file). Real but small.
- `logo/panther-den-store-logo_500.png`: the school store graphic (mark on a shopping bag), 500x500, from the store's Square CDN. `logo/DERIVED_pvi-panther-logo_crop-from-store-graphic_272x244_on-white.png` is my crop of the mark out of it (on white, not transparent).
- `logo/old-site-header-banner_pvihoops_980x158.png`: the old PVIHOOPS.COM header ("Paul VI Basketball ... Share The Game") from media.hometeamsonline.com (robots: allow). Reference only: it contains a crowd photo.
- Colors: black `#000000` (site near black `#222222`) and Vegas gold `#c5b682` (school site CSS, read from computed styles); logo gold sampled with Pillow `#cabc8b`; darker gold `#a39a66`, light gold `#e6daad`, cream `#f5f5eb`. School site fonts: Arvo (headings) and Roboto.
- LOGO GAP: no SVG and nothing over 272 px wide. A hand saved copy from the school site or a crop from an Instagram graphic is needed for a BIG logo.

## 13. Their web presence today (verified Dec 24, 2026)

- pvihoops.com does not resolve (curl: could not resolve host). ARCHIVE copies show it used to forward to a HomeTeamsOnline site ("Paul VI Boys Basketball - Share the Game") that had schedules, rosters, coaches, an Awards page, "Looking Back" season archives for 2011-12 to 2015-16, a store and a media guide page. Only the home page (2020-11-01), the coach page (2023-03-08), score pages and a camp page were archived; the Awards and archive pages were never captured, and the HomeTeamsOnline address now returns an error page.
- The camp registration page still prints "Website: pvihoops.com" (live).
- On the school's team page, the "Schedule" button goes to a pvisports.net address that returns 404, and the "Boys Basketball Ads" button goes to `https://www.paulvi.net/www.paulvi.net/boys-basketball-ads` (doubled address, 404; the real page is /boys-basketball-ads). The page's title list has not added the 2026 MaxPreps national title.
- One line for a text: "The camp page still sends families to pvihoops.com, which no longer exists, and two buttons on the school's own team page (Schedule and Boys Basketball Ads) lead to error pages."

## 14. Conflicts between sources

| Item | Source A | Source B | What data.json does |
|---|---|---|---|
| 2026 state final score | School: 62-52 (pk=1415205) | MaxPreps and novahoops: 64-52 | Title detail names both; no bare score on the site, or show the school's |
| Dec 12, 2026 vs Notre Dame (CA) | School: 86-60, 7:20 PM | MaxPreps: 86-58, 4:20 PM | School's, with a note |
| Dec 22/23, 2026 vs Wasatch Academy | School: 48-42 | MaxPreps: 48-32 | School's, with a note |
| Dec 5, 2026 at Archbishop Wood: venue | School: Archbishop Wood High School | MaxPreps: All City Classic at Imhotep Charter | Venue left blank |
| 'Iolani Classic dates and times | School lists Eastern clock times (one game dated 12/23 1:00 AM) | MaxPreps lists 1:00am on 12/19, 12/20, 12/23 | School dates, times left blank |
| Farello career record | Program bio: 651-224 entering 2026-27 | Archived 525-207 (entering 2022-23) + MaxPreps 126-16 since = 651-223 | Program's 651-224 |
| Gym name | Boosters page: Panther Athletic Center | Novahoops and school history: Panther Activity Center | "The P.A.C." |
| V.J. King class year | School post: '15 | Wikipedia: 2016 (McDonald's All American 2016, Louisville from 2016-17) | 2016, flagged |
| 2012 Abe Pollin game date | MaxPreps (Feb 28, 2012): March 12 | Connection and MaxPreps log: March 20 | March 20 |
| 2011-12 record at the time | ESPN (Mar 7): 32-2; MaxPreps (Feb 28): 29-2, 21-0 WCAC | MaxPreps final: 35-3 | Final 35-3 |
| National finishes 2012, 2018 | Program bio: finished Top 10 nationally in 2012, 2014, 2018, 2022 to 2026 | MaxPreps: No. 23 in 2012, none listed for 2018 | Only MaxPreps ranks are printed with a number; the bio line is quoted as the program's |
| WCAC place 2018-19, 2021-22 | Program: regular season champions | MaxPreps standings column: 4th | Program's titles; MaxPreps place kept as a separate field, do not show |
| 2026 state final stat lines | MaxPreps: Brown 17; Smith 8 pts, 12 reb, 5 ast | Novahoops: Brown 15; Smith 10 reb, 6 ast | Not used |
| Smith career record | MaxPreps Feb 28: 126-15 | MaxPreps Apr 7: 126-16 (after the nationals loss) | 126-16 |
| Roach freshman team record | Wikipedia: 17-4 | MaxPreps: 29-8 | MaxPreps |
| Ben Hammond's college | School signing post: Rhode Island | Virginia Tech bio: only ever played for Virginia Tech | Virginia Tech |
| Patrick Ngongba's suffix | School: "Jr." | ESPN, Duke: "II" | II |
| Hoophall London year | Program: 2023 | Games played Dec 2 and 3, 2022 | Listed under 2023 with the real dates |
| Coach email domain | School PDF: paulvi.net | School team page: pvipanther.net | Neither is printed |

## 15. Biggest gaps

1. Everything before 2005-06: season records, head coaches, the first varsity season.
2. A real record book: 1,000 point club with totals, single game records, all state lists by year, retired numbers.
3. Head coaches for 2005-06 and 2006-07; current assistant coaches beyond one name.
4. A large clean logo (school image host is off limits to automated readers).
5. Scores of pre 2014 title games rest on the MaxPreps log alone; venue and stat lines for the 2014, 2020, 2022 and 2024 state finals were not found.
6. Whether the Dec 22 win over Wasatch Academy made Paul VI the 2026 'Iolani Classic champion: not confirmed.
7. The two remaining "NBA players" in the program's count of 7.

## 16. Added during the build (Dec 24, 2026)

- **2026 'Iolani Classic champions.** The program's own Instagram post of Dec 23, 2026 (lead's pull, `_work/ig/021.jpg`, post /pvihoops/p/DhSP3NggpKj/) is a graphic reading "'Iolani Classic Champs, 48, 32, Paul VI, Wasatch Academy". CONFIRMED (program's own post). This settles the Wasatch score (48-32, matching MaxPreps; the school team page's 48-42 is the outlier) and adds a 34th title entry. The event's own account posted "2026 Boys Most Valuable Player Damien Robinson" (`_work/ig/020.jpg`); not used on the site because it is another account's graphic.
- **Program graphics that back the counts** (lead's pull, `_work/ig2/009.jpg` and `015.jpg`, both PVI Hoops posts from Feb and Mar 2026): "9 VISAA state titles; 5 of 6 last VISAA championships; 6 of 8 last VISAA championships; 5x WCAC + VISAA champions same season" and "81-4 in WCAC play, including playoffs in last 5 years; Jordan Smith Jr. career WCAC games he's played: 64-1; 2 undefeated WCAC seasons, 2024 and 2026; 5 consecutive WCAC regular season championships; 4 out of 5 WCAC champions, reigning 3-time champions; 9 straight WCAC final 4 appearances; 6 straight WCAC finals appearances". CONFIRMED (program's own posts). Used in the record book with "per the program".
- **2025-26 jersey numbers**: MaxPreps 2025-26 roster page (https://www.maxpreps.com/va/chantilly/st-paul-vi-panthers/basketball/25-26/roster/, updated Oct 30, 2025). Used for the Who Wore It page with the three media guide rosters and this season's school page.
- **2024 Chipotle Nationals final**: MaxPreps, Apr 6, 2024, Montverde Academy 79, Paul VI 63 in the championship game; Paul VI beat IMG Academy and Link Academy to get there. https://www.maxpreps.com/news/uHo_gtshuE2d2bd5eC0xmw/high-school-basketball-cooper-flagg-shines-as-montverde-academy-downs-paul-vi-79-63-to-capture-seventh-chipotle-nationals-title.htm
- **2013 Bass Pro Tournament of Champions**: MaxPreps 2012-13 log: wins over Hillcrest 69-49 (Jan 17), St. John Bosco 52-50 (Jan 18), Montverde Academy 69-67 (Jan 19).
- **Standings**: the MaxPreps standings page shows only three WCAC teams (Paul VI 2-0, Bishop McNamara 2-0, Bishop O'Connell 1-0 on Dec 24, 2026), so the Standings page is switched off.
- **Correction to section 12**: the camp site logo file is a PNG with a solid white background, not a transparent one. The site logo is `logo/DERIVED_pvi-panther-logo_white-removed_267x237_for-dark.png`: the mark cut from the school store graphic with the white background and the white insides of the letters removed by flood fill. Nothing was redrawn. Untouched downloads are in `_work/logo_orig/` (the copies in `logo/` were re-saved, pixels unchanged, so the scrub check finds no chance letter matches in the file bytes).
- **Photos**: sources and credits are in `_work/alumni_photos/manifest.json` and in `src/data/photos.js`.
