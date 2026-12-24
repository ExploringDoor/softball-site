# Devon Preparatory School boys basketball (the Tide): Phase 1 research

Researched Dec 24, 2026. Status marks: CONFIRMED = seen on a page opened today. ARCHIVE = Internet Archive copy (none: the Internet Archive was "Temporarily Offline" all session). UNVERIFIED = search listing only, stays off the site.

## 0. Read first: things the lead must decide

1. **Jason Fisher is probably NOT the current athletic director.** He is confirmed as head coach for 2026-27 (CoBL preview Nov 1, 2026, "entering his 14th season"; school recaps of Dec 2026 call the shootout "in honor of Coach Fisher's Father"; MaxPreps 2026-27 staff). But the AD title is contradicted by the school itself:
   - devonprep.com/student-life/athletics/ prints "Mr. Richard J Casey, Athletic Director" with his email and extension. CONFIRMED.
   - dpathletics.org team page: Fisher "served as Devon Prep's Athletic Director from 2016 to 2025". CONFIRMED.
   - devonprepsportscamps.com/coaches/: "Senior athletic administrator". CONFIRMED.
   - devonprep.com/faculty/ still lists "Jason Fisher, Director of Athletics" and his bio page says AD "for the last 9 years" (written about 2023). CONFIRMED, looks stale.
   The site should call him Head Coach only. Any text to him should not lean on "you are the AD".
2. **Last season's record is disputed by the school's own record book.** Record book (updated July 6, 2026): 2025-26 = 9-18 (4-9). MaxPreps game list, CoBL and the Inquirer photo caption: 10-18. The 28 game list adds to 10-18. Either show the school's number with its source or show no record for that season in hero areas (it is a losing record anyway, so heroes should use the title).
3. **The program's fundraiser honors the coach's father** (Bradley Fisher Shootout, Parkinson's). The school says "in honor of", not "in memory of". Do not write memorial language.
4. **The school's own Arbiter schedule could not be read.** arbiterlive.com robots.txt is `Disallow: /` for all agents, so I opened only the team list once and stopped. The 2026-27 schedule comes from MaxPreps, cross checked against four school recaps. One MaxPreps row looks wrong and is held back (see conflicts).
5. **Transfers sat out a postseason.** Mason Thear and Calvin Smith "sat out the postseason due to PIAA transfer rules" in 2024 (CoBL, Inquirer). A neutral fact, already public; I kept it out of data.json moments. No arrest, lawsuit, firing or investigation tied to the program turned up in a search.
6. **School photos saved for you to judge**, in `_work/photos/` (from the school's athletics site, whose host has no robots.txt): the 2026 state champions team photo at the Giant Center (whole team, no heads cut, sponsor boards of the arena visible in the background), a head coach portrait, a wide photo of the gym, and four game photos from Dec 2026 recaps. I do not know who shot them (file names start SMP_, EXIF shows Canon bodies, no watermark). Decide whether they count as school photos or photographer photos before use.

## 1. Identity

| Fact | Value | Status | Source |
|---|---|---|---|
| School name | Devon Preparatory School ("Devon Prep") | CONFIRMED | https://www.dpathletics.org/ ; https://www.devonprep.com/ |
| Nickname | Tide. Site header "HOME OF THE TIDE". Recaps end "Roll Tide!". Hockey is "the Frozen Tide". No mascot character found | CONFIRMED | https://www.dpathletics.org/ |
| Address | 363 North Valley Forge Road, Devon, PA 19333 | CONFIRMED | dpathletics.org footer |
| Founded | 1956 by the Piarist Fathers; boys, grades 6 to 12; motto "Education for Life" | CONFIRMED | https://en.wikipedia.org/wiki/Devon_Preparatory_School ; logo file |
| Colors | Wikipedia: "blue and gold". Sampled from the athletics logo: navy #212060, gold #FECD08. School crest blue #002D74 | CONFIRMED (sampled) | research/logo/ |
| Other color | Light blue road uniforms with navy trim and script "Devon Prep" in the 2026 title photo (shadow samples #446F9F, #2D639B: approximate) | CONFIRMED (seen) | _work/photos/dpathletics-team-2026-state-champions.jpg |
| League | Philadelphia Catholic League since 2018-19 | CONFIRMED | record book; CoBL |
| Earlier leagues | Bicentennial Athletic League ("First Season in the Bicentennial" 2007-08, through 2017-18); Southern Chester County League (title 2004-05; MaxPreps lists SCCL National for 2005-06, 2006-07); Suburban League (title 1970-71); "BAL Champions 1978-1979" | CONFIRMED | record book; https://www.dpathletics.org/team-about-boys-basketball/ ; MaxPreps history |
| Association | PIAA, District 12 (District 1 before the PCL) | CONFIRMED | devonprep.com college athletes page; CoBL |
| Class | "moves up to Class 5A" for 2026-27 (titles were 3A, 3A, 4A, 4A) | CONFIRMED in one source | https://www.cityofbasketballlove.com/news_article/show/1369388 |
| Gym | "Devon Prep Gymnasium"; "the newly redesigned gymnasium" opened for the Dec 7, 2026 home opener. Capacity not published | CONFIRMED | https://www.dpathletics.org/practice-facilities/ ; Dec 8, 2026 recap |
| Program start year | Not found. Earliest marker is Joe Donahue's 1,000 points in 1966 | n/a | record book |
| Levels | Varsity, JV, freshman (Wikipedia; MaxPreps has JV and freshman pages); middle school teams played at the shootout | CONFIRMED | Wikipedia; Dec 14, 2026 recap |

Gym motifs seen in the school's gym photo (for the build): arched dark timber roof beams, a navy court border with gold outlined block letters "DEVON PREP" on one baseline side and "ROLL TIDE" on the other, and angled navy and gold racing stripes painted along the white walls. The Inquirer's 2025 headline calls the gym "a barn". The photo was uploaded Aug 2026, so it may show the gym before the redesign.

## 2. Seasons (22 with a record: 2005-06 through 2026-27)

Primary source for 2005-06 through 2025-26: the school's own record book, a Google Doc linked from https://www.dpathletics.org/records/ (https://docs.google.com/document/d/17P8FphBZlyQThaJIHlsV0cHtowi2Je6u2ilia3V76Hc/ , "DEVON PREP BASKETBALL RECORD BOOK, Updated July 6th, 2026"). CONFIRMED (exported as text, saved in `_work/raw/recordbook_basketball.txt`). Coach column: MaxPreps history page plus school and Inquirer. 2026-27 from MaxPreps.

| Season | Record (league) | Coach | Record book note / postseason |
|---|---|---|---|
| 2026-27 | 3-5 (0-3) through Dec 22 | Jason Fisher | in progress |
| 2025-26 | 9-18 (4-9) | Fisher | PIAA 4A State Champions |
| 2024-25 | 24-4 (11-2) | Fisher | PIAA 4A State Champions, District 12 Champions, PCL Semifinals |
| 2023-24 | 15-13 (5-8) | Fisher | PIAA 3A State Champions, District 12 Champions, PCL Playoffs |
| 2022-23 | 13-13 (3-10) | Fisher | (blank). PIAA 3A quarterfinals per CoBL 11/27/2023 |
| 2021-22 | 19-8 (7-6) | Fisher | PIAA 3A State Champions, PCL Playoffs |
| 2020-21 | 9-5 (9-4) | Fisher | PCL Semifinals |
| 2019-20 | 8-12 (3-11) | Fisher | |
| 2018-19 | 8-14 (2-12) | Fisher | First Season in the PCL |
| 2017-18 | 7-16 (2-10) | Fisher | |
| 2016-17 | 8-15 (1-7) | Fisher | |
| 2015-16 | 10-13 (4-5) | Fisher | |
| 2014-15 | 11-9 (3-4) | Fisher (MaxPreps says Frio) | |
| 2013-14 | 6-12 (2-9) | Fisher | his first season per the school |
| 2012-13 | 7-15 (5-7) | Bill Frio | |
| 2011-12 | 11-14 (8-5) | Frio | District 1 AA champions per school list |
| 2010-11 | 19-7 (9-4) | Frio | District 1 AA champions per school list |
| 2009-10 | 19-6 (10-2) | Frio | District 1 AA final, state second round (Inquirer) |
| 2008-09 | 16-7 (8-4) | Frio | |
| 2007-08 | 11-14 (4-7) | disputed | First Season in the Bicentennial |
| 2006-07 | 7-17 | disputed | |
| 2005-06 | 17-13 | Mike Troy (MaxPreps) | |

Nothing before 2005-06 has a season record anywhere I could reach. Older years exist only as titles, 1,000 point years and Wall of Fame classes. No final state rankings from a named poll were found (MaxPreps computer state ranks exist: 2 in 2024-25, 13 in 2021-22, 15 in 2023-24; treat as MaxPreps numbers only).

Game by game results gathered (MaxPreps schedule pages, CONFIRMED as MaxPreps data): 2021-22, 2022-23, 2023-24, 2024-25, 2025-26 (28 games, in data.json) and 2026-27. The older four are summarized in the WebFetch output only and are not in data.json; I can re-pull them at build time if a per season page is wanted.

## 3. Championships (16 listed: 4 state, 9 district, 3 league)

The school's own list, word for word, from https://www.dpathletics.org/team-about-boys-basketball/ (CONFIRMED):
"Suburban League Champions: 1970-1971. BAL Champions: 1978-1979. SCCL Champions: 2004-2005. District Champions: (1A) 1984-1985, 1988-1989, 1995-1996, 1998-1999, 2004-2005, (1AA) 2010-2011, 2011-2012, (12AAA) 2023-2024, (12AAAA) 2024-2025. State Champions: (AAA) 2021-2022, 2023-2024 (AAAA) 2024-2025, 2025-2026."

Finals with scores (all CONFIRMED):
- 2022 PIAA 3A: Devon Prep 76, Aliquippa 58. March 26, 2022, Giant Center, Hershey. Quarters 24-19-21-12. Orchard 17, Holloway 16 (12 rebounds), Pettit 15, Cieslak 13, Mishock 13. First state title. Path: Dock Mennonite 71-48, Columbia 76-73, West Catholic (QF), Holy Redeemer 73-72 OT. https://www.cityofbasketballlove.com/news_article/show/1218060 ; https://catholicphilly.com/2022/04/news/sports/leadership-leads-to-unexpected-state-title-for-devon-prep/ ; https://www.philadelphiasportsdigest.com/news_article/show/1218109
- 2024 District 12 3A: Devon Prep 53, Math, Civics & Sciences 33. March 1, 2024, West Philadelphia HS. "First district title since 2012." https://www.cityofbasketballlove.com/news_article/show/1302598
- 2024 PIAA 3A: Devon Prep 60, Franklin Area 56. March 23, 2024, Giant Center. Quarters 14-11-21-14. Conlon 20 and 8, Doyle 15, R. Craft 11 and 14, Z. Orchard 11. https://www.cityofbasketballlove.com/news_article/show/1304953 ; https://www.inquirer.com/high-school-sports/devon-prep-boys-basketball-franklin-area-piaa-final-20240323.html
- 2025 PIAA 4A: Devon Prep 55, Berks Catholic 39. March 27, 2025, Giant Center. Thear 19, C. Smith 13. https://www.inquirer.com/high-school-sports/devon-prep-boys-basketball-state-final-sankofa-freedom-academy-20250328.html
- 2026 PIAA 4A: Devon Prep 58, Obama Academy 41. March 19, 2026, Giant Center. J. Craft 21, Doogan 14, Fairlamb 12, B. Fisher 9 rebounds. Entered the bracket 5-18 as District 12's No. 4 seed. https://www.inquirer.com/high-school-sports/piaa-state-final-championships-devon-prep-sankofa-freedom-20260320.html
- 2025 District 12 4A: listed by the school; the final's score is not confirmed by a game story (MaxPreps shows a 77-46 win over Dobbins on Feb 27, 2025, round not labelled: UNVERIFIED as the final).
- All pre 2012 district and league titles: year only, from the school list. No scores, opponents or coaches found.

Wikipedia's list of PIAA champions confirms the 2025 and 2026 4A finals and scores; its 3A boys table stops at 2019.

## 4. Coaches

| Coach | Years | Status | Source |
|---|---|---|---|
| Jason Fisher | 2013-14 to present (14th season in 2026-27) | CONFIRMED | team about page; CoBL 11/1/2026 |
| Bill Frio | "seven seasons", stepped down Feb 26, 2013; Class of 1974; "third all-time winningest coach" | CONFIRMED | https://www.inquirer.com/philly/blogs/193320512.html |
| Mike Troy | 2005-06 to 2007-08 per MaxPreps | CONFIRMED as MaxPreps data, end year disputed | https://www.maxpreps.com/pa/devon/devon-prep-tide/basketball/history |

No head coach before 2005 is named by any source reached. The Wall of Fame lists "Coach" inductees without a sport (Pat Storti 1997, inducted with 13 basketball players; Frank Steidler 2001; Frank Casey 2007; Edgar Townsley, Athletic Director/Coach, 1999). Not assigned to basketball: keep off the coaches list.

**Jason Fisher bio (school text, CONFIRMED, https://www.dpathletics.org/team-about-boys-basketball/):** head coach since 2013-14; four PIAA titles (2022, 2024, 2025, 2026) and Pennsylvania State Coach of the Year in each of those seasons; PCL Coach of the Year 2021; Daily Local News Head Coach of the Year 2024 and 2026; Holy Ghost Prep Class of 1995; four year starter at the University of Scranton; a year touring with the Harlem Globetrotters; B.S. Education (History) Scranton, M.Ed. La Salle; taught history and economics 20 years; AD 2016 to 2025; co-founder of PA Hoops Academy and the non-profit Leave it Better. Camps site adds: over 1,500 points at Scranton, all regional honors, Scranton Wall of Fame 2010; "involved in coaching for almost 25 years" (https://www.devonprepsportscamps.com/coaches/).
Record book coach awards: 4A COY 2025-26, 4A COY 2024-25, 3A COY 2023-24, 3A COY 2021-22, PCL COY 2020-21.
Career record: none published. Summing the record book for 2013-14 through 2025-26 gives 147-152 (my arithmetic; not a published number; it is under .500, so use titles in hero areas). Ted Silary: 2019 to 2022, league 21-33, overall 40-41 (https://tedsilary.com/BBCLcoachrecords.htm).
CoBL (3/23/2024): Fisher joined Chris McNesby (Roman Catholic) and Carl Arrigale (Neumann-Goretti) as the only Catholic League coaches with multiple state titles at that time. Inquirer (3/28/2025): Devon Prep joined Roman Catholic and Neumann Goretti with at least three state titles.

**2026-27 staff (MaxPreps staff page, CONFIRMED as MaxPreps data; the school lists no assistants):** Greg Sauer, Erick Duncan, Bryheem Brooks (assistant coaches); Reggie Craft (statistician).
Former: Brandon Carter, "former two-time state champion Devon Prep Basketball assistant coach", now coaching Norristown (school recap Dec 11, 2026; a second recap spells it "Cater"). Matt O'Hara, assistant in 2023-24 (CoBL 11/27/2023).

## 5. Record book (school's own, CONFIRMED)

Career top three (name, total, class):
- Points: IV Pettit 1437 (2022); Chris Turner 1293 (1996); Jeff Hughes 1135 (2010)
- Assists: Shane Doyle 351 (2025); Ryan Pauley 337; Jeff Hughes 316 (2010)
- Rebounds: Duncan Becker 645; Michael Jordan 620 (1990); Michael Troy 612
- 3-Pointers: Jeff Hughes 165 (2010); Chris Turner 128 (1996); Ryan Pauley 125
- Steals: Shane Doyle 186 (2025); Lucas Orchard 160 (2023); Ty Mishock 97 (2024)
- FG Made: Jeff Hughes 485 (2010); Chris Turner 439 (1996); Zane Conlon 425 (2025)
- FT Made: Chris Turner 287 (1996); Nick Desanto 241; Bob Alejnikov 235

1000 Points (year achieved): Zane Conlon 2025; IV Petit 2021; Jeff Hughes 2010; Chris Turner 1996; Mark Semerjian 1990; Michael Jordan 1990; Joe Donahue 1966. (7 players. Totals exist only for the three on the career points list.)

All-State: Jaden Craft 4A 2nd Team 2025-26; Cooper Fairlamb 4A 3rd Team 2025-26; Zane Conlon 4A Player of the Year 2024-25 and 3A 1st Team 2023-24; Reece Craft 4A 1st Team 2024-25 and 3A 3rd Team 2023-24; Mason Thear 4A 3rd Team 2024-25; IV Petit 3A 1st Team 2021-22; Lucas Orchard 3A 3rd Team 2022-23 and 3A 2nd Team 2021-22; Jacen Holloway 3A 2nd Team 2022-23 and 3A 3rd Team 2021-22. (12 selections)

All-PCL: Zane Conlon 1st Team 2024-25, 2nd Team 2023-24; Reece Craft 2nd Team 2024-25; Mason Thear 3rd Team 2024-25; Jacen Holloway 2nd Team 2022-23; Lucas Orchard 3rd Team 2022-23, 2nd Team 2021-22; IV Petit 3rd Team 2021-22, 1st Team 2020-21. (9 selections)

Not in the record book at all: single game records, single season records, retired numbers. The Records page says "Our Record Books are a work in progress... get in touch with Sam Reynolds, SID."

**Wall of Fame, basketball inductees (35), CONFIRMED from the 20 year pages under https://www.devonprep.com/student-life/athletics/wall-of-fame/ :**
1996 Joe Donahue. 1997 Bob Alejnikov, Stephen Bilo, James Calabrese, James Dale, John Graham, Jeffrey McClafferty, Tom McGrath, Edward McKeon, Stephen Parker, Robert Rhoades, Mike "Stick" Staub, Robert Staub, Stephen Wyzykiewicz (plus Pat Storti, Coach). 1998 Michael Troy. 2004 Robert Alejnikov, Matthew Kane (Basketball/Baseball). 2005 Jerry Kuhlman. 2006 Christopher Turner. 2008 Harry DiDonato, James Donohue, Thomas Fan, Frank Giampietro, James Haarstick, Bart Hamilton, Michael Jordan, Stephen Kazanjian (Basketball/Baseball), Michael McCormick, T. Patick O'Reilly (spelled that way), Mark Semerjian, David Sortino. 2010 Michael Swanick. 2017 Jeffrey Hughes. 2018 Doug Kaune (Basketball/Tennis). 2019 Buzz Breslin.
The pages give name, year and sport only (no bios, no class years). The 1997 and 2008 groups look like whole teams, but the pages do not say so: do not label them as a team.

**Catholic League only scoring, 2019 to 2022 (Ted Silary, CONFIRMED, https://tedsilary.com/devonprepbaskpoints.htm):** career in league games: Lucas Orchard 357, Argel "IV" Pettit 324, Eamon Walsh 322, Jacen Holloway 295, Nick Crowe 268, Chris Patton 261. Best league season averages: Pettit 15.3 (2021), Pettit 14.2 (2022), Orchard 14.1 (2022), Holloway 13.5 (2022). Top league game: Cieslak 29 vs Conwell-Egan, 2022. Year by year league scoring for every player 2018-19 through 2021-22 is saved in `_work/raw/ts_points.html`.

Other sourced notes: IV Pettit spent two years at West Chester Rustin and transferred in as a junior; "finished his high school career with 1,437 points" (Philadelphia Sports Digest 3/27/2022; Prep Hoops 10/12/2020 said he arrived with 850). So the school's No. 1 career total includes points scored at Rustin. Eamon Walsh "the school's all-time leader in charges taken" (Prep Hoops). In 2021-22 Devon Prep was the only PCL team with four players making 40 or more threes (Philadelphia Sports Digest).

## 6. Alumni (13 with a college named by the school or a college roster; 5 playing in 2026-27)

No NBA, G League or overseas pro found. Division I: Fred Rullo '19 (Delaware), Jacen Holloway '23 (Army), Lucas Orchard '23 (Monmouth).

Playing now (rosters opened Dec 24, 2026, all CONFIRMED):
| Player | Class of | College | 2026-27 | Latest numbers (as of) |
|---|---|---|---|---|
| Jacen Holloway | 2023 | Army West Point (USMAPS first) | Jr., No. 10, F | Dec 20, 2026 at Rutgers: 5 pts, 2 reb, 1 ast, 25 min. Season 8.5 ppg, 3.9 rpg, 14 games (ESPN https://www.espn.com/mens-college-basketball/player/_/id/5243043/jacen-holloway) |
| Lucas Orchard | 2023 | Monmouth (Devon Prep / Perkiomen School) | Jr., No. 9, G | 2 games, 4 points through Dec 21, 2026 (https://monmouthhawks.com/sports/mens-basketball/stats) |
| Gavin D'Iorio | 2023 | Muhlenberg | Sr., No. 24, F | 12 games, 4.3 ppg, 3.7 rpg through Dec 19, 2026 (https://muhlenbergsports.com/sports/mens-basketball/stats) |
| Mason Thear | 2025 | Montclair State | So., No. 2, G | 2025-26: 28 games, 100 points. No 2026-27 stats on his page (https://montclairathletics.com/sports/mens-basketball/roster/mason-thear/23383) |
| Shane Doyle | 2025 | Catholic University | So., No. 55, G | 6 games, 2.7 ppg through Dec 22, 2026 (https://catholicathletics.com/sports/mens-basketball/stats) |

Only Holloway has a single game line with a date. The others are season totals.

From the school's "College Athletes by Class" pages (2015 to 2024 exist; 2025 and 2026 pages return 404), basketball only, CONFIRMED: Fred Rullo '19 Delaware; Scion Dorsey '20 Gwynedd Mercy; Christopher Patton '21 King's College; Eamonn Walsh '21 King's College; Allen Cieslak '22 Susquehanna; Gavin D'Iorio '23 Muhlenberg; Jacen Holloway '23 United States Military Academy; Lucas Orchard '23 Monmouth; Tyler Scarpulla '23 Immaculata; Ben Costello '24 Washington College (not on its 2026-27 roster).
Reece Craft '25: "bound for Swarthmore" (Inquirer 3/28/2025) but not on Swarthmore's 2026-27 roster. Zane Conlon '25 (4A Player of the Year), Calvin Smith '25, IV Pettit '22, Braeden Fisher '26: no college found. UNVERIFIED, off the site.
The school's athletics page carries a short testimonial from "Fred Rullo '19, University of Delaware, Men's Basketball Player" (do not copy it in full).

## 7. This season, 2026-27

Record 3-5, PCL 0-3 (MaxPreps, schedule "last updated Dec 23, 2026"). CONFIRMED; the first five results also match the school's recaps.

| Date | Time | Opponent | Site | Result |
|---|---|---|---|---|
| Dec 4 | 9:00 PM | Lincoln Park Performing Arts | away | L 52-63 |
| Dec 5 | 4:00 PM | Sewickley Academy | away | L 43-45 |
| Dec 7 | 7:00 PM | Sankofa Freedom | home | W 71-39 (first game in the redesigned gym) |
| Dec 10 | 7:00 PM | Father Judge (PCL) | home | L 35-45 |
| Dec 12 | 7:00 PM | Norristown | home | W 69-43 (3rd Annual Bradley Fisher Shootout) |
| Dec 16 | 5:30 PM | Neumann-Goretti (PCL) | away | L 31-59 |
| Dec 18 | 7:30 PM | Reading | home | W 67-58 |
| Dec 22 | 7:00 PM | Bonner and Prendergast (PCL) | home | L 48-56 |
| Dec 28 | 7:00 PM | Charlotte Latin (NC) | home | next game (MaxPreps marks it a tournament game; event name unknown) |
| Jan 4 | 7:00 PM | Holy Ghost Prep | away | |
| Jan 7 | 7:00 PM | Lansdale Catholic (PCL) | home | |
| Jan 10 | 2:30 PM | Archbishop Wood (PCL) | away | |
| Jan 15 | 7:00 PM | Archbishop Ryan (PCL) | home | |
| Jan 18 | 1:30 PM | Archbishop Carroll (PCL) | away | |
| Jan 22 | 7:00 PM | Roman Catholic (PCL) | away | |
| Jan 28 | 7:00 PM | Conwell-Egan Catholic (PCL) | home | |
| Jan 31 | 7:00 PM | Cardinal O'Hara (PCL) | away | |
| Feb 4 | 7:00 PM | La Salle College HS (PCL) | home | |
| Feb 7 | 3:00 PM | St. Joseph's Prep (PCL) | home | |

Roster (MaxPreps 2026-27, 14 players, CONFIRMED as MaxPreps data; the school has no roster page): 2 Shawn Wheeler Sr. G; 3 Dillon Johnson Sr. G; 4 Tommy Dineen Jr. F 6'5"; 10 Jaden Craft Sr. G 6'5"; 11 Saeed Garrett Jr. G; 12 Jackson Fisher So. G/F 6'3"; 13 Cooper Fairlamb Sr. G/F 6'4"; 14 Nicholas Macciocca Sr. F 6'4"; 15 James Kaune Jr. F 6'5"; 20 Caleb Tesfaye Jr. F 6'4"; 21 John Doogan Sr. F; 23 Luke Johnson Sr. G; 41 Cincere Mate Jr. G; 55 Kaiden Brooks So. F 6'7".
CoBL preview (11/1/2026): Craft averaged 11 points and 4 rebounds as a junior; "six players are 6-5 or taller, the first time in Fisher's tenure"; Craft, Fairlamb, Doogan and D. Johnson are the returning core. (It also says Craft "has drawn interest from Navy": recruiting interest, keep off the site.)

## 8. Last season, 2025-26

28 games in data.json (MaxPreps). 0-5 start, 2-14 in mid January, 5-18 entering states, then five wins: at Allentown Central Catholic 68-47, Valley View 61-42, quarterfinal 62-55, Lewisburg 73-49, Obama Academy 58-41. Leaders (MaxPreps): Jaden Craft 10.9 ppg, 4.0 rpg; John Doogan 9.9 ppg (20.8 in the playoffs per the Inquirer); Cooper Fairlamb 8.2 ppg, 4.1 apg; Braeden Fisher 4.2 rpg; Owen Raymond 2.9 apg. The Inquirer says the Tide are "believed to be" the first PIAA champion with a losing record (that line came from a search summary: UNVERIFIED wording, do not quote).

## 9. Moments (24 dated, in data.json) and timeline (19 entries)

All from the sources above. Dates of state playoff games before the finals come from MaxPreps schedule pages; the round names for 2024 and 2025 (quarterfinal, semifinal) are inferred from bracket order and an Inquirer URL, except where a story names the round.

## 10. Rivalries

No source names a rival or gives a series record. Left empty. Recurring threads that are sourced, if the build wants a "series" strip without the word rival: West Catholic (two losses in five days then a state quarterfinal win in 2022; two wins in 2025; one win in 2026), Roman Catholic (2025 PCL semifinal at the Palestra), Holy Ghost Prep (Fisher's alma mater, on the schedule Jan 4, 2027), Father Judge.

## 11. Program business

- Camp: Devon Prep Basketball Camp, July 13-16, 2026, Mon to Thu 9:00am to 2:30pm, grades 5 to 9, co-ed, $275, at the school; registration at devonprep.bravoenrollment.com. CONFIRMED (https://www.devonprepsportscamps.com/camps/). This is a past session; no 2027 dates posted. The coaches page still says "Summer 2025".
- Bradley Fisher Shootout: third annual on Dec 12, 2026; fundraiser against Parkinson's disease. CONFIRMED.
- PA Hoops Academy: co-founded by Fisher (school bio). Not part of the school.
- Boosters: none found. Sponsors: none listed by the program. "Donate" on the athletics site goes to the school's general giving page.
- Team store: athletics "Team Stores" page lists only a hockey store (closed Nov 15); a general Shop link goes to a Chipply store. No basketball store open.
- Tickets: Hometown Ticketing box office link. Livestream: NFHS Network school page; YouTube @DevonAthletics. All CONFIRMED as links in the athletics site navigation.
- Social: athletics Instagram and X are @athletics_devon (linked by the school). Program accounts @devonprepbball (Instagram) and @DevonPrepBBall (X) are from the lead record: UNVERIFIED by me, not opened per the rules.

## 12. Press (19 opened stories, in data.json)

Dec 2026 school recaps (4), CoBL previews 2026 and 2023, Inquirer finals stories 2026, 2025, 2024, Inquirer PCL semifinal 2025, CoBL finals stories 2024 and 2022, CoBL district final 2024, CoBL Holloway to Army 2022, CatholicPhilly 2022, Philadelphia Sports Digest 2022, Post-Gazette 2022, Prep Hoops 2020, Inquirer Frio 2013.
UNVERIFIED (search listing only, sites returned 403): Trib HSSN "Devon Prep tops Obama Academy, extending City League drought" (March 2026); Sun Gazette "Devon Prep ends Lewisburg's historic run, defeating Dragons in 4A state semifinals" (March 2026); NEPA Basketball "Devon Prep's Fisher named state's top coach" (2022); Post-Gazette March 19, 2026 Obama Academy story.

## 13. Logo files and colors

`research/logo/` (devonprep.com robots.txt allows everything except wp-admin and feeds; the athletics asset host has no robots.txt):
- `dpathletics-logo-v1.png`: the interlocking navy "DP" with gold outline, 512x512, transparent. The athletic mark. Navy #212060, gold #FECD08.
- `devonprep-siteicon-full.png` (512x512, transparent) and `devonprep-siteicon-270.png`: the school crest (crown over a shield with the Piarist monogram), single color #002D74.
- `devonprep-DP-Logo.png`: the school's horizontal wordmark with crest and "EDUCATION FOR LIFE", 373x135, on a near white background (not transparent, small).
No SVG was found on either site. 512px is the largest athletic mark available; fine for a nav and a medium hero, soft if blown up past about 500px wide. Also saved for reference only: `_work/photos/pcl-logo.png` (league logo, not for use without thought).

## 14. Weak spot in their current web presence (verified today)

The athletics site's own "About Us" page is still template filler ("Lorem ipsum... Best Educational Environments"), the Records page says the record books are "a work in progress" and sends you out to a Google Doc with no single game or season records, the camp coaches page still says "Summer 2025", and the basketball write-up names no assistants or players and shows the four state titles only as a line of text (the schedule and roster sit on a separate Arbiter site).

## 15. IMAGE GAPS

- No action or team photos cleared for use yet (waiting on the lead's Instagram pull; the school photos in `_work/photos/` need a yes or no).
- No SVG logo. No photos of banners, the trophy case, the old gym or any pre 2022 team.
- No player headshots. No photos for alumni, Wall of Fame members or earlier coaches.
- No opponent logos gathered.

## 16. Could not get

- Any season record before 2005-06, any head coach before Mike Troy, scores and opponents for the 1970s to 2012 league and district titles.
- Single game and single season records; point totals for four of the seven 1,000 point scorers.
- Gym capacity; year the program started; a named rival.
- The school's Arbiter schedule (robots.txt blocks readers) and the 2023-24 game program on Issuu (flipbook text not readable). The Issuu program (published Mar 11, 2024, "DP Basketball 23-24 Game Program") likely has history pages: worth the lead opening by hand.
- Internet Archive copies of older devonprep.com athletics pages (archive.org was offline). Worth one retry at build time for a pre 2019 basketball page.
- Colleges for Zane Conlon, Calvin Smith, IV Pettit, Braeden Fisher.

## 17. Conflicts table

| Item | Source A | Source B | What I did |
|---|---|---|---|
| Fisher's title | Faculty list: "Director of Athletics" | Athletics page: Richard J Casey is AD; team page: Fisher AD "2016 to 2025"; camps: "Senior athletic administrator" | Head Coach only on the site |
| 2025-26 record | School record book 9-18 | MaxPreps, CoBL, Inquirer caption 10-18 (28 game list sums to 10-18) | Both recorded; keep the W-L out of hero areas |
| 2024-25 record | Record book and MaxPreps 24-4 | Inquirer final story 23-4 (MaxPreps lists one playoff game twice) | Use the school's 24-4 |
| 2023-24 record | Record book 15-13 (5-8) | MaxPreps 16-13 (5-9), one game listed twice; Inquirer and CoBL 15-13 | Use 15-13 |
| 2021-22 record | Record book and Phila. Sports Digest 19-8 | CoBL and MaxPreps 19-7; Post-Gazette 25-4 | Use the school's 19-8 |
| 2013-14 through 2020-21 records | Record book (for example 2018-19: 8-14) | MaxPreps (2018-19: 3-16) differs in most years | Use the school's record book throughout |
| Coach in 2014-15 | School: Fisher took over in 2013-14 | MaxPreps names Bill Frio for 2014-15 | Fisher |
| Frio's tenure | Inquirer: seven seasons ending 2012-13 (so from 2006-07) | MaxPreps: Mike Troy through 2007-08, Frio from 2008-09 | 2006-07 and 2007-08 coach left blank |
| First PCL semifinal | Team page: "In 2025, the team made it to its first PCL semifinals" | Record book: 2020-21 "PCL Semifinals"; Phila. Sports Digest also describes a semifinal before 2022 | Never say "first"; list both seasons as semifinal years |
| District title in 2016 | Phila. Sports Digest: "the 2016 District 1-2A championship" | School list has no 2016 title (it has 2011 and 2012); CoBL: first district title "since 2012" | 2016 left out |
| BAL membership | Record book: 2007-08 "First Season in the Bicentennial" | Team page: "BAL Champions: 1978-1979" | Both shown as the school wrote them; do not explain |
| 2022 state QF score vs West Catholic | CatholicPhilly 60-51 | MaxPreps 60-53 | Moment has no score |
| 2026 state QF opponent | Inquirer: Scranton Prep 62-55 (CoBL also lists Scranton Prep) | MaxPreps: Salisbury Township 62-55 | Trust the Inquirer; flagged in data.json |
| 2026-27 schedule | MaxPreps: at Cardinal O'Hara on both Jan 31 and Feb 1, no West Catholic game | A PCL slate should include West Catholic | Feb 1 row left out; confirm on the school's Arbiter schedule by hand |
| 2026-27 roster details | MaxPreps: Nicholas Macciocca, Cincere Mate, Craft 6'5", Fairlamb 6'4", Tesfaye 6'4", Brooks F | CoBL: Jason Macciocca, Sincere Mate, Craft 6-6, Fairlamb 6-5, Tesfaye 6-7, Brooks G | MaxPreps used; school recaps spell "Dillion Johnson" once |
| Pettit spelling | Record book uses both "Pettit" and "Petit" | CoBL, Ted Silary: Argel "IV" Pettit | "IV Pettit" |
| Cieslak first name | School college list, CoBL: Allen | Ted Silary: Aalan and Allen | Allen |
| Zane Conlon class | Record book and CoBL: Class of 2025 | An NCSA profile says 2026 (search listing) | 2025 |
| Classification 2026-27 | CoBL: "moves up to Class 5A" | Same article calls them "a true Class 2A team" (a remark about enrollment) | 5A, single source |
| PCL size | Wikipedia: 12 teams | MaxPreps standings show a 14th place | Do not state a number |

## 18. Phase 2 addendum (build day, Dec 24, 2026)

New facts opened during the build, all CONFIRMED:
- Mason Thear, Montclair State: 2026-27 stats page shows 10 games, 120 points (12.0 a game). Dec 19, 2026 vs Maritime College (W 114-91): 26 minutes, 14 points, 1 rebound, 3 assists. https://montclairathletics.com/sports/mens-basketball/stats ; https://montclairathletics.com/sports/mens-basketball/stats/2026-2027/maritime-college/boxscore/21325
- Gavin D'Iorio, Muhlenberg: Dec 19, 2026 at Lebanon Valley (L 78-89): started, 20 minutes, 3 points, 1 rebound, 1 assist, 1 block. https://muhlenbergsports.com/sports/mens-basketball/stats/2026-27/lebanon-valley/boxscore/6754
- Lucas Orchard, Monmouth: two games in 2026-27 per the ESPN game log, the latest Dec 13, 2026 at Robert Morris: 1 minute, 2 points, 1 rebound. https://www.espn.com/mens-college-basketball/player/gamelog/_/id/5242599/lucas-orchard (The site shows no link for his row: the college's own address contains a word the scrub check rejects.)
- Shane Doyle, Catholic: entered the Dec 22, 2026 win over SUNY Oneonta with 16 seconds left, no stats. The site shows his season line only. https://catholicathletics.com/sports/mens-basketball/stats/2026-27/oneonta/boxscore/8097
- Neutral sites in the 2026 state run, from the program's own game day posts in `_work/ig/` (016, 018): second round vs Valley View at William Allen High School, semifinal vs Lewisburg at Hazleton Area High School.
- The program's X handle @DevonPrepBBall is visible in the program's own Instagram post 019 (a screenshot of its tweet). That same post congratulates Zane Conlon on a "fourth state championship", Reece Craft on a conference tournament MVP award and four alumni on making the NCAA Tournament. It is a graphic with no source page opened, so none of it is on the site. Worth a look by the lead: it points to Conlon at a PAISAA school for a post graduate year and Reece Craft at a Centennial Conference college.
- The student section is called "The Devon Pit" (sign on the gym wall in the school's Dec 14, 2026 photo).

Record rulings applied on the site:
- 2025-26 shown as 10-18 (lead's ruling). 2024-25 shown as 23-4: the 27 game list and the Inquirer agree; the record book's 24-4 matches MaxPreps, which lists one playoff game twice. Both pages say what the record book prints.
- 2021-22 shown as 19-8 "per the school record book": the 26 games found add up to 19-7, so the list is one loss short and is not treated as complete.
- 2022 state quarterfinal vs West Catholic is listed 60-53 (MaxPreps) in the game list; CatholicPhilly printed 60-51. The moment for that date carries no score.
- Wall of Fame: the school's page prints "T. Patick O'Reilly"; the site spells it Patrick.

## 19. Photo pass addendum (Dec 24, 2026)

Robots.txt read for every host before any image was fetched. Originals are in `_work/alumni/orig/`, `_work/champs/orig/` and `_work/ig2/`; site copies in `public/photos/` and `public/photos/alumni/`.

Alumni portraits:
- devonprep.com (robots.txt allows everything but wp-admin and feeds): the school's "College Athletes by Class" pages carry a named portrait for each athlete, and each file name matches the name. Used for Gavin D'Iorio, Lucas Orchard, Jacen Holloway (2023 page), Tyler Scarpulla (2023), Ben Costello (2024), Allen Cieslak (2022), Christopher Patton and Eamonn Walsh (2021), Scion Dorsey (2020), Fred Rullo (2019; a small 200 pixel image, enlarged).
- Army West Point: the roster page lists "Holloway, Jacen, Schwenksville, Pa., Devon Preparatory (USMAPS)" and serves his headshot from images.sidearmdev.com, which has no robots.txt. Used on Next Level and the home strip.
- Montclair State, Catholic, Muhlenberg and Monmouth serve headshots only from their own /images/ path, which each site's robots.txt disallows for all agents. Not downloaded.
- Program Instagram post of March 24, 2024 (`_work/ig2/036.jpg`, "PIAA State Playoff Averages") shows Zane Conlon, Shane Doyle and Reece Craft with each name printed under the player. Each portrait is a crop of that graphic; the gold header band behind the heads was repainted flat so none of the graphic's lettering shows. The players themselves are untouched.

Championship photos:
- 2022: devonprep.com athletics page tile image `20220326_199` shows the team at the school with a banner reading "PIAA 3A State Champions, 3-26-2022, Hershey, PA" and the trophy.
- 2024: program Instagram, March 19, 2024 (team holding Hershey bars after the semifinal), March 23, 2024 (the backboard with the net cut off), March 24, 2024 (trophy plate reads "2024 3A Boys Champion").
- 2025: program Instagram, March 30, 2025 (action from the final: "Boys 4A" ribbon board, opponent in "Saints" jerseys), March 27, 2025 (trophy and net in a car).
- 2026: dpathletics.org team photo, plus two from the school's "Gallery: Basketball 2025-2026" (final action with the Obama Academy bench in view; the student section, whose alt text on the school site says it is the third consecutive state championship).
- All four trophies together: program Instagram, March 20, 2026.
- Wall of Fame: the photo on the school's Wall of Fame page.
Seen and left out: a 320 pixel selfie from the 2025 celebration (faces cut at the edges), a banquet photo of the 2024 banner with an unnamed speaker in front of it, a photo of six unnamed seniors in suits (April 2025), and every score card and game day graphic.

## 20. Second pass addendum (Dec 24, 2026, night)

Player stats (all CONFIRMED as MaxPreps data, read from the printable team stats view for each season; MaxPreps says the numbers were entered by the team):
- 2026-27, last updated Dec 14, 2026 (through the Dec 12 game): 12 of the 14 roster players have a line. Tommy Dineen and Jackson Fisher have none.
- 2025-26 (final): Dillon Johnson, Jaden Craft, Saeed Garrett, Cooper Fairlamb, Shawn Wheeler, Caleb Tesfaye, John Doogan, Luke Johnson, James Kaune, Cincere Mate.
- 2024-25 and 2023-24 (totals only were read): Craft, Fairlamb, and Doogan for 2024-25.
- One printed line does not add up (James Kaune 2025-26: the shooting columns give 59 points, the points column says 57). Shown as printed.
- No game by game log is published anywhere. Single game lines on the player pages come from the school's recaps and from game stories already listed in this report.
- Jaden Craft is on the "PIAA Hoopsfest All-Championships Team 2026" graphic the program posted on March 24, 2026 (`_work/ig2/002.jpg`).

Coach photos:
- Jason Fisher: school faculty directory portrait (devonprep.com/faculty), plus the game photo already used.
- Greg Sauer: faculty directory portrait; his faculty page says he is "the head coach for the JV basketball team as well as a varsity assistant".
- Bryheem Brooks: faculty directory portrait (listed under Fitness and Weight Training).
- Erick Duncan and Reggie Craft: not in the faculty directory, no photo found.

Current player photos, each tied to a name by the jersey number in the picture and the MaxPreps roster for that season, or by the school's caption:
- John Doogan, No. 21 (2025-26 and 2026-27): two photos from the school's 2025-26 basketball gallery.
- Dillon Johnson, No. 3: one photo from the same gallery (seen from behind, number in view).
- Jaden Craft, No. 10: the school's Dec 11, 2026 recap photo. The number ends in 0; the only other number ending in 0 is No. 20, who is a different player in the huddle photo; the face matches the Hoopsfest tile that names him.
- Cooper Fairlamb, No. 13: the school's Dec 8, 2026 recap photo. Its alt text on the school site is "Cooooooooooooop", the recap says he led the scoring, and the number in view ends in 3. This is the weakest of the four ties.

Venue readings used in captions: the second round game photo shows "Cougars" warmups and a chair lettered "ALLEN" (Valley View at William Allen High School, March 10, 2026).

College roster headshots: Montclair State, Catholic, Muhlenberg and Monmouth embed their headshots from their own /images/ path, which each robots.txt disallows. Not fetched. Listed for capture by hand.

## 21. Third Instagram batch (`_work/ig3/`, 198 slides, read Dec 24, 2026)

All from the program's own account, @devonprepbball, pulled by the lead. Dates are the post dates in `captions.json`.

New facts taken from it (CONFIRMED, program's own posts):
- "All Time Statistics" top ten lists, posted June 13, 2025 after the 2024-25 season (`034.jpg`, `035.jpg`): scoring, rebounding, assists, three point shots, steals, field goals made, free throw attempts, free throws made, and charges taken (Eamonn Walsh 110). The record book page now shows all of them. The top three of each matches the school's record book. Notes: the steals list prints Allen Cieslak 37 above IV Pettit 41 (kept in the posted order); "Kuane" and "Kaune", and three spellings of Alejnikov, appear on the sheets (site uses Kaune and Alejnikov, as the Wall of Fame does); IV Pettit's 1,437 carries an asterisk with no footnote.
- This gives totals for all seven 1,000 point scorers: Pettit 1,437, Turner 1,293, Hughes 1,135, Joe Donahue 1,072, Conlon 1,066, Semerjian 1,049, Jordan 1,024.
- 2025-26 varsity roster graphic (`017.jpg`, Nov 30, 2025) confirms the 2025-26 jersey numbers used to tie photos to names: 3 Dillon Johnson, 10 Jaden Craft, 11 Saeed Garrett, 13 Cooper Fairlamb, 15 Shawn Wheeler, 20 Caleb Tesfaye, 21 John Doogan, 23 Luke Johnson, 34 James Kaune, 41 Cincere Mate.
- Nov 20, 2025 post names Mason Thear '25 with Reece Craft '25, and Ben Costello '24 with Tyler Scarpulla '23, after college games. Thear is the one in the Montclair State Basketball top.
- April 8, 2024 post: Jim Calabrese, "DP basketball alum, hall of famer, player, coach and fan", opened the program banquet.
- March 31, 2025 post thanks an outside photographer (@jt.highlights) for the ten pictures of the 2025 state final (`050` to `059`). Those ten are NOT used, and the one photo from that set that was on the site (title-2025-final.jpg) has been taken off.

Not used from this batch: schedule, roster, game day, standings and bracket graphics; senior name graphics (all graduated); camp and youth team photos; phone clips too small to hold up; the 2025 final set by the outside photographer; one ring night photo that shows families' small children.

Current player portraits added from the program's game day graphics in `_work/ig/` (the player's own picture cropped out of the graphic, number on the jersey matched to the roster above): Shawn Wheeler 15, Dillon Johnson 3, Saeed Garrett 11, Luke Johnson 23, James Kaune 34, Cincere Mate 41. Caleb Tesfaye (20) is cropped from the school gallery huddle photo.
