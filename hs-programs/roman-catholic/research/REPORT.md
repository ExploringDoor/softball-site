# Roman Catholic High School boys basketball (Cahillites): Phase 1 research

Researched Dec 24, 2026. Status marks: CONFIRMED = seen on a page I opened; ARCHIVE = Internet Archive copy (none needed here); UNVERIFIED = search snippet only, kept out of data.json.
Structured copy of everything below: `research/data.json` (built by `_work/build_data.py`). Raw page copies: `_work/raw/`.

## 0. Read first: sensitive items and decisions for the lead

1. **The school's own title list has an error.** The basketball page lists 34 Catholic League titles and includes **1995** but not **2019**. Roman LOST the 1995 final (Archbishop Carroll 72, Roman 65) and WON the 2019 final (Roman 64, La Salle 50, Feb 25, 2019). Three opened sources agree on 2019: Ted Silary's champions list, Catholic Philly (Mar 1, 2019, "32 league titles") and the Inquirer (Mar 1, 2019). The count of 34 is right; one year is wrong. data.json uses the corrected 34 years and flags 2019. Decide whether the site shows the corrected list (my recommendation) and whether the owner mentions it to the coach.
2. **This season's record is uncertain.** MaxPreps shows 5-5 (3-1 league) on Dec 24, 2026 but lists the same 48-38 win over Cardinal O'Hara twice (Dec 14 and Dec 16). The program Instagram captions in `_work/ig/captions.json` show one O'Hara post (at Holy Family University). The true record is probably 4-5 (2-1). Do not print a 2026-27 record until checked.
3. **No usable 2026-27 roster exists online.** MaxPreps' 2026-27 roster page is last year's roster unchanged (it still lists Sammy Jackson, RJ Smith and Bryce Presley, who graduated). The only 2026-27 names come from one City of Basketball Love game story. Roster page should be an honest empty state ("Roster posts here") or the lead gets it from Instagram.
4. **Deceased alumni on the school's NBA list:** Eddie Griffin (d. 2007), Rasual Butler (d. 2018), Lari Ketner (d. 2014), Bob Schafer (d. 2005). History may name them; no memorials, no featured photos. Zane Major (1974 final hero) died Jan 2019.
5. **Under a cloud, keep to plain history only:**
   - 1983-84: Silary's standings say "Roman under suspension"; league games did not count and the team was not in the playoffs. Reason not found. Season row is kept with no record and a short note; suggest leaving the note off the site.
   - 2006 league final (loss to Neumann-Goretti, 44-41): crowd trouble after the game, six arrests, league sanctions (Silary). Do not feature.
   - Eddie Griffin finished his senior year (2000) by correspondence after a fight with a teammate (Wikipedia). Do not mention.
   - Speedy Morris "was fired by Roman in July 1981" appears in a search snippet of a Silary page (UNVERIFIED). The site should just give his years (1968 to 1981).
   - Brad Wanamaker: Wikipedia states a 2024 medical diagnosis. Private health matter; keep off the site.
   - 2013: the school's then athletic director (not a basketball coach, started July 2013) was placed on leave during a police investigation (Inquirer, Nov 25, 2013). Not a basketball matter; nothing to show. Current AD is Brian Haas.
6. **Site naming rule collision.** Two schools that the sample site rules forbid naming were Roman's opponents in PIAA games in 2012, 2014, 2019 (two games), 2022 (semifinal), 2023 (second round) and 2025 (first round). Those games are left out of every postseason line in data.json. The college team nickname of one alumnus's school is also a forbidden word, so data.json says "VCU" only. The builder must keep it that way.
7. **Coach contact.** The school page shows a personal Gmail as link text with the school alias behind it. Neither goes on the site; contact route is the sample form.
8. **robots.txt notes.** cityofbasketballlove.com disallows AI crawlers by name; I opened four of its articles by hand for facts and link headlines only. tedsilary.com has no robots file. romancatholichs.com (Squarespace) allows content pages. MaxPreps blocks curl; its pages were read through WebFetch.
9. **Photos already on the school's own basketball page** (saved in `_work/school-img/`): a timeout huddle and a layup against La Salle (both look like 2025-26, photographer unknown, show graduated players), and `gym2.jpg` from the campus page: the empty 1890 gym with the purple banners and pointed arch windows, nobody in the frame. The gym photo is the safest hero image. 44 Instagram photos from the lead are in `_work/ig/`; not reviewed in this phase.

## 1. Identity

| Fact | Value | Status | Source |
|---|---|---|---|
| Name | Roman Catholic High School (seal: "The Roman Catholic High School of Philadelphia") | CONFIRMED | https://www.romancatholichs.com/student-life/athletics/basketball |
| Mascot | Cahillites (founder Thomas E. Cahill) | CONFIRMED | https://en.wikipedia.org/wiki/Roman_Catholic_High_School ; school history page |
| Colors | Purple and Gold. Sampled from the seal: #482366 and #FDBC3F | CONFIRMED | research/logo/colors.json |
| Founded | 1890, dedicated Sept 6, 1890, Broad and Vine | CONFIRMED | https://www.romancatholichs.com/about/history-mission |
| Address | 301 N. Broad St., Philadelphia, PA 19107 | CONFIRMED | school page footer |
| League | Philadelphia Catholic League, charter member 1920 | CONFIRMED | http://www.tedsilary.com/BBCLstandings1920-1963.htm |
| State | PIAA, District 12, Class 6A (4A before 2017) | CONFIRMED | Silary state files; MaxPreps "PA Division AAAAAA" |
| Gym | Roman Catholic Gym, third floor of the 1890 building, "built before the invention of basketball", "109 athletic championships, including 65 in basketball". Capacity not published. | CONFIRMED | https://www.romancatholichs.com/admissions/our-campus |
| Second home floor | Holy Family University, 9801 Frankford Ave. (varsity and JV games). The Feb 13, 2026 league quarterfinal was played there. | CONFIRMED | https://www.romancatholichs.com/student-life/athletics ; CBS Philadelphia Feb 13, 2026 |
| Program start | First recorded game 1899, an 18-8 loss to the Rex Athletic Association | CONFIRMED | school history page |
| Levels | Varsity, JV, freshman | CONFIRMED | school basketball page |
| AD | Brian Haas (school prints his email and extension; not for the site) | CONFIRMED | school athletics page |

Signature motifs seen in the school's own photos: pointed arch gym windows trimmed in purple; purple banners with gold lettering, one line per title; purple and gold checkerboard side panel on the white uniform; interlocking RC monogram; ROMAN arched wordmark.

## 2. The school page lists, mirrored exactly (CONFIRMED, https://www.romancatholichs.com/student-life/athletics/basketball)

- CIL champions (8): 1904, 1905, 1906, 1907, 1910, 1914, 1915, 1916
- City champions (2): 1922, 1974
- NCIT champions (6): 1975, 1976, 1990, 1993, 1995, 2007
- PCL champions (34 listed): 1922, 1924, 1925, 1926, 1927, 1928, 1930, 1933, 1934, 1943, 1969, 1973, 1974, 1978, 1979, 1980, 1982, 1986, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1999, 2000, 2007, 2015, 2016, 2018, 2023, 2024 (see item 0.1: 1995 should be 2019)
- PIAA District 12 champions (10): 2009, 2013, 2014, 2015, 2016, 2017, 2019, 2022, 2023, 2024
- PIAA state champions (4): 2015, 2016, 2018, 2022
- NBA players (14): Jalen Duren, Lamar Stevens, Seth Lundy, Brad Wanamaker, Tony Carr, Maalik Wayns, Rasual Butler, Eddie Griffin, Lari Ketner, Marc Jackson, Dallas Comegys, Mike Bantom, Bob Schafer, Brooks Ricca
- Retired numbers (2): Mike Bantom '69 No. 52; Chuck Storm '63 No. 25
- 1,000 point scorers (24): Reggie Jackson '78 1,861; Lonnie McFarlan '80 1,842; Charron Fisher '04 1,804; Eddie Griffin '00 1,656; Bernard Jones '91 1,663; Donnie Carr '96 1,470; Shep Garner '14 1,437; Lynn Greer III '20 1,392; Rakeem Brookins '10 1,382; Glenn Welton '81 1,323; Brad Wanamaker '07 1,306; Shareef Jackson '25 1,301; Tamal Forchion '01 1,283; Alan Watkins '89 1,247; Rasual Butler '98 1,237; Xzayvier Brown '23 1,226; Marvin Harrison '91 1,166; Maalik Wayns '09 1,151; Seth Lundy '19 1,150; Jim "Chico" Singleton '73 1,127; Rashaan London '14 1,103; Tony Carr '16 1,065; Hakim Hart '19 1,035; Sammy Jackson '26 "surpassed 1,000"
- Coach line on the page: Brad Wanamaker '07

## 3. Every season (108 rows in data.json, 1919-20 through 2026-27)

Where each run came from:
- **League record, 102 of the 103 seasons from 1920 to 2022** (1984 excluded as above): Silary standings, http://www.tedsilary.com/BBCLstandings1920-1963.htm and http://www.tedsilary.com/BBCLstandings1964-.htm. CONFIRMED. The season totals add to 921-448, which matches the Roman total printed on http://www.tedsilary.com/BBCLcoachrecords.htm.
- **Overall record, 1986 to 2022** (37 seasons): http://www.tedsilary.com/BBCLoverallfinishes.htm. CONFIRMED. Plus overall records for earlier title teams from http://www.tedsilary.com/BBCLwinners.htm: 1969 26-4, 1973 24-6, 1974 31-3, 1978 32-4, 1979 31-5, 1980 31-3, 1982 18-10.
- **Playoff results every year 1920 to 2022** (131 Roman playoff games, 96-35): http://www.tedsilary.com/BBCLplayoffscores.htm. Finals recaps: http://www.tedsilary.com/BBCLtitlegames.htm. City title games: http://www.tedsilary.com/BBcitytitlescores.htm and http://www.tedsilary.com/BBCitytitlegames.htm. PIAA games 2009 to 2022: http://www.tedsilary.com/BBCLstatescores.htm and http://www.tedsilary.com/BBCLstateplayoffrecaps.htm. CONFIRMED.
- **2022-23 to 2026-27:** MaxPreps season pages (https://www.maxpreps.com/pa/philadelphia/roman-catholic-cahillite/basketball/22-23/schedule/ and the 23-24, 24-25, 25-26, 26-27 pages), cross checked with Inquirer and Catholic Philly game stories. CONFIRMED except as noted in the conflicts table.
- Overall records before 1986 for non title years: NOT FOUND (61 seasons have a league record only). Coach totals fill part of the gap: Colman 1953-58 42-79, McMenamin 1959-64 54-68, Walsh 1965-67 21-39, Morris 1968-81 347-82, Brodzinski 1982-86 115-33.

Recent seasons:
| Season | Overall | League | Coach | Postseason |
|---|---|---|---|---|
| 2021-22 | 24-4 | 12-1 | Chris McNesby | League semifinal; District 12 champion; PIAA 6A champion (Archbishop Wood 77-65, Mar 26, 2022) |
| 2022-23 | 27-4 | 11-2 | Chris McNesby | League champion (Neumann-Goretti 57-52 OT, Feb 27, 2023); District 12 champion (Central 67-40); PIAA 6A runner-up (Reading 63-56 OT, Mar 25, 2023) |
| 2023-24 | disputed, 3 losses | 11-2 | Chris McNesby | League champion (Archbishop Ryan 46-45 OT, Feb 26, 2024); District 12 champion (Lincoln 63-29); PIAA 6A quarterfinal (Parkland 57-50, Mar 16, 2024) |
| 2024-25 | 25-6 | 11-2 | Chris McNesby | League runner-up (Father Judge 41-34, Feb 23, 2025); PIAA 6A runner-up (Father Judge 71-60, Mar 29, 2025) |
| 2025-26 | 16-8 | 10-3 | Brad Wanamaker | League quarterfinal (Father Judge 54-45, Feb 13, 2026, at Holy Family) |
| 2026-27 | in progress | | Brad Wanamaker | |

## 4. Championships (64 title entries in data.json)

- **Catholic League: 34.** Corrected years: 1922, 1924, 1925, 1926, 1927, 1928, 1930, 1933, 1934, 1943, 1969, 1973, 1974, 1978, 1979, 1980, 1982, 1986, 1989, 1990, 1991, 1992, 1993, 1994, 1996, 1999, 2000, 2007, 2015, 2016, 2018, 2019, 2023, 2024. Coach and league record for each, overall record from 1969 on, final score, opponent and site for every year a title game was played (26 of 34; the eight 1920s and 1930s titles other than 1925 were decided on regular season record). Source: Silary winners and title game files for 1922 to 2019 (CONFIRMED); 2023 Inquirer Feb 27, 2023 (CONFIRMED); 2024 Inquirer Feb 27, 2024 and The Black Cager Feb 27, 2024 "34th" (CONFIRMED).
- Titles by coach: Markward 9, Olivar 1, Morris 6, Brodzinski 2, Seddon 10, McNesby 4, Griffin 2.
- **PIAA state: 4.** 2015 AAAA (Martin Luther King 62-45, Mar 21, 2015, 29-2); 2016 AAAA (Allderdice 73-62, Mar 19, 2016, 27-4); 2018 6A (Lincoln 92-80, Mar 28, 2018, 24-6); 2022 6A (Archbishop Wood 77-65, Mar 26, 2022, 24-4). All at Giant Center, Hershey. Each run was 5-0. CONFIRMED (Silary state files; Inquirer stories dated Mar 21, 2015, Mar 20, 2016, Mar 28, 2018, Mar 26, 2022). Rotations for all four title teams are in http://www.tedsilary.com/BBCLstatetitlerotations.htm.
- **District 12: 10.** 2009 Southern 60-48; 2013 King 69-53; 2014 King 58-55; 2015 King 58-57; 2016 King 64-53; 2017 Lincoln 68-59; 2019 Boys' Latin 94-72; 2022 Lincoln 78-47 (Silary, CONFIRMED); 2023 Central 67-40; 2024 Lincoln 63-29 (MaxPreps scores plus the school's list, CONFIRMED). Lost the District 12 final in 2018 and 2020.
- **City: 2.** 1974 West Philadelphia 38-35 at the Palestra (Silary, CONFIRMED). 1922: school list only, no details found.
- **CIL (8) and NCIT (6):** school list only. The gym banner in the school's own photo shows 1904 to 1916 basketball titles marked CIL. What "NCIT" stands for is not stated anywhere I opened; Wikipedia's Marc Jackson page says the 1993 team won the Alhambra Catholic Invitational Tournament, which may be the same event. Show these with the school's own wording.
- Runner-up finishes (not for hero use): league finals lost 1975, 1987, 1995, 2001, 2006, 2009, 2014, 2020, 2021, 2025; state finals lost 2023, 2025.

## 5. Coaches (16 men since 1920; the school counts Wanamaker as the 17th head coach)

Source for all rows through 2022: http://www.tedsilary.com/BBCLcoachrecords.htm (CONFIRMED).

| Coach | Seasons | League | Overall | Titles |
|---|---|---|---|---|
| Billy Markward | 1901 to 1941 (league play 1920-41) | 145-93 | n/a | 9 league |
| Johnny Caspar | 1942 | 5-11 | | |
| Jordan Olivar | 1943 | 9-7 | | 1 league |
| Rev. John Senglar | 1944 | 9-7 | | |
| Charley McGlone | 1945-46 | 21-9 | | |
| Francis "Cookie" McCusker | 1947 | 6-8 | | |
| Bob Walters | 1948-52 | 19-51 | | |
| Walt Colman | 1953-58 | 25-58 | 42-79 | |
| Fran McMenamin | 1959-64 | 36-51 | 54-68 | |
| Anthony "Bud" Walsh | 1965-67 | 11-31 | 21-39 | |
| Bill "Speedy" Morris '60 | 1968-81 | 171-39 | 347-82 | 6 league, 1 city |
| Barry Brodzinski | 1982-86 | 46-10 | 115-33 | 2 league |
| Dennis Seddon | 1987-2008 | 263-45 | 516-128 | 10 league |
| Chris McNesby '95 | 2009-16 and 2022-25 | 136-22 | 270-73 | 4 league, 3 state |
| Matt Griffin | 2017-21 | 53-11 | 96-29 | 2 league, 1 state |
| Brad Wanamaker '07 | 2026 to now | 10-3 | 16-8 (through 2025-26) | |

- Markward's 1901 start: Inquirer, Aug 14, 2025 (CONFIRMED). McNesby totals: Sports Illustrated High School, June 5, 2025 (CONFIRMED). He stepped down in June 2025 to take a larger role at his financial firm (Catholic Philly, June 26, 2025, CONFIRMED).
- Seddon: 22 seasons, .801, six straight titles 1989-94 (78-6 in league play), 20 straight playoff wins 1989-95 (http://www.tedsilary.com/BBCoachMostWins.htm; Inquirer Mar 1, 2019). CONFIRMED.
- Morris: later La Salle University men's coach 1986-2001 and St. Joseph's Prep; 1,000th win Jan 12, 2018 (https://en.wikipedia.org/wiki/Speedy_Morris). CONFIRMED.

**Head coach 2026-27: Brad Wanamaker '07.** Confirmed by a 2026 source: City of Basketball Love, Dec 8, 2026 ("his second-ever team as Roman Catholic's head coach") and CBS Philadelphia, Feb 13, 2026. Bio facts (all CONFIRMED): named 17th head coach, introduced Aug 14, 2025 in the Roman Gym; 1,306 points at Roman; 17 points, 6 rebounds, 7 assists, 4 steals in the 2007 final, team 28-3 (school press release, https://www.romancatholichs.com/press-releases/brad-wanamaker-introduction); Daily News Player of the Year 2007, 1,090 points at Pittsburgh, AP honorable mention All-American 2011, Brose Bamberg titles and MVP awards, All-EuroLeague Second Team 2017, NBA debut Oct 16, 2018, five NBA teams (https://en.wikipedia.org/wiki/Brad_Wanamaker); JV head coach and varsity assistant in 2024-25 (CBS, Feb 13, 2026); four NBA seasons averaging 5.5 points (Catholic Philly, Aug 1, 2025). His son Brad Wanamaker III is on the team.

Assistants: the school lists none. MaxPreps' staff page shows Bill Goebig and Mike Davis as assistant coaches (CONFIRMED on MaxPreps only; may be stale). Mike Wild '00 was an assistant in 2019 (Inquirer); current status unknown.

## 6. Record book

- 1,000 point club: 24, from the school page (section 2). Silary adds Mark Stevenson, 1,292 at Roman (http://www.tedsilary.com/romanbaskpoints.htm), who is not on the school list.
- Career Catholic League scoring, top 15 (regular season, playoffs in brackets): Charron Fisher 862 (923), Bernard Jones 836 (971), Reggie Jackson 818 (913), Lonnie McFarlan 767 (931), Lynn Greer III 758 (902), Eddie Griffin 751 (871), Donnie Carr 728 (860), Shep Garner 716 (808), Rakeem Brookins 710 (803), Jim "Chico" Singleton 669 (732), Rasual Butler 665 (734), Alan Watkins 647 (773), Mark Stevenson 608 (620), Rashann London 608 (697), Tamal Forchion 588 (698). CONFIRMED, http://www.tedsilary.com/romanbaskpoints.htm
- Top 15 league season averages, led by Donnie Carr 27.1 (1996), Rasual Butler 26.7 (1998), Eddie Griffin 26.1 (2000). Same source.
- Single game: school record 45, Lonnie McFarlan vs Bishop Kenrick, 1980 (http://www.tedsilary.com/bbskulrecs.htm). League games: 41 by Reggie Jackson (1978), Glenn Welton (1981), Eddie Griffin (1999); 39 by Kyle Locke in the 1992 final, a league playoff record. 20 league performances of 34 or more are listed.
- All-Catholic (coaches' teams, 1941-2022): 89 first team, 64 second team, 26 third team selections, each with league games, points and average. http://www.tedsilary.com/BBCLcoachAllCathbyschool.htm
- Markward Award: 21 Catholic League winners from Roman, the most of any school (Chuck Storm 1963 through Daniel Skillings 2022), and 13 overall city winners. http://www.tedsilary.com/BBCLmarkward.htm and http://www.tedsilary.com/BBmarkwardoverall.htm
- First team All-City: 25 players, 31 selections, 1973 to 2022. http://www.tedsilary.com/BBAll-Citybyskul.htm
- McDonald's All-Americans: Eddie Griffin (2000, also Parade national player of the year) and Maalik Wayns (2009). Wikipedia pages; Silary recap for Wayns. CONFIRMED.
- Team records: 44 straight league wins (1989-91), six straight titles, 20 straight playoff wins, 18-4 in Palestra finals through 2016, playoff record 96-35, PIAA record 28-8 (2009-22), city title games 9-7.
- Not found: rebounds, assists or any non scoring records; school hall of fame list (the athletics page only has a nomination form).

## 7. Alumni

- NBA, per the school: 14 names (section 2). Draft and team details for 12 of them from Wikipedia (CONFIRMED). Notes: Tony Carr is a 2018 draft pick who has played in the G League and overseas (Wikipedia; Catholic Philly June 2025 says he is "still trying to reach the NBA"). Brooks Ricca: no details opened. Silary's NBA file adds Matt Guokas Sr. (Roman 1934, 1946-47 Warriors), who is not on the school list: kept out of the site.
- Currently active pros per Wikipedia: Jalen Duren (Detroit Pistons, All-Star in 2025-26; played 2018-19 and 2019-20 at Roman before transferring), Lamar Stevens (Partizan), Seth Lundy (Texas Legends), Tony Carr (Grand Rapids Gold).
- **In college now, 2026-27, with last game line (ESPN game logs opened Dec 24, 2026, CONFIRMED):**
  - Xzayvier Brown '23, Oklahoma, senior: Dec 22, 2026 at SMU, 16 points, 4 rebounds (15.2 ppg)
  - Shareef Jackson '25, Lafayette, sophomore: Dec 21, 2026 at Richmond, 24 points on 12-14 shooting, 5 assists (13.3 ppg)
  - Sammy Jackson '26, VCU, freshman: Dec 22, 2026 vs Morgan State, 5 points in 15 minutes (2.7 ppg)
  - RJ Smith '26, La Salle, freshman: Dec 22, 2026 at BYU, 6 minutes, 0 points (4.9 ppg)
  - Bryce Presley '26, Rider, freshman: Nov 30, 2026 at UConn, 2 minutes (0.4 ppg)
  - Sebastian Edwards '25, Shippensburg (CoBL, Nov 2025; current status not checked)
- Other Division I names confirmed in passing: Shep Garner and Nazeer Bostick (Penn State), Marvin Harrison (1,166 points at Roman, then Syracuse football and the NFL).
- Gaps: no full list of Division I alumni by year; colleges for most 1970s to 2000s stars not opened (Silary's All-City file has a college column that could be mined in Phase 2 if wanted).

## 8. This season and last

**2026-27 schedule** (MaxPreps, opened Dec 24, 2026; CONFIRMED on MaxPreps, see conflicts): Nov 14 at George School W 75-45; Dec 5 Our Lady of Mount Carmel (MD) L 43-60; Dec 6 Bullis (MD) L 63-76; Dec 8 at Conwell-Egan W 64-56 (league); Dec 11 at Coatesville L 48-58; Dec 14 and Dec 16 Cardinal O'Hara W 48-38 (listed twice); Dec 19 at Pope John Paul II W 67-52; Dec 21 at La Salle L 59-78 (league); Dec 23 at Camden L 59-72. Upcoming: Dec 27 Cristo Rey 2:00; Jan 8 at Father Judge 7:00; Jan 13 Bonner-Prendergast 7:00; Jan 15 at Holy Ghost Prep 7:00; Jan 22 Devon Prep 7:00; Jan 29 at Archbishop Ryan 7:00; Feb 1 at Archbishop Carroll 6:00; Feb 5 at Archbishop Wood 7:00. Only 9 of 13 league opponents are posted. MaxPreps state rank 101 (do not show).

**2026-27 roster:** see item 0.3. Names in the Dec 8, 2026 CoBL story: Tre Scipio (senior, 21 points), Aiden Dominick, Izaiah Rawlings, Brad Wanamaker III, Chris Cook, "King", Shane Jackson and Sabir Lynn (both out that night).

**2025-26:** 16-8, all 24 games with scores in data.json (MaxPreps). 14 man roster with numbers, classes and positions (MaxPreps), heights for five from CoBL's Nov 13, 2025 preview. Five senior starters: RJ Smith, Semaj Robinson, Sammy Jackson, Bryce Presley, Al-Jalil Bey-Moore. No stat leaders published.

## 9. Moments

19 fully dated moments (for "on this date") and 21 year only timeline entries are in data.json, each with its source. Dated ones: Sept 6, 1890; Feb 23, 2015; Mar 21, 2015; Feb 22, 2016; Mar 19, 2016; Feb 26, 2018; Mar 28, 2018; Oct 16, 2018; Feb 25, 2019; Mar 26, 2022; Feb 27, 2023; Mar 2, 2023; Mar 21, 2023; Feb 26, 2024; Feb 29, 2024; Mar 22, 2025; June 22, 2025; Aug 14, 2025; Dec 8, 2026. Exact dates for finals before 2015 were not found (Silary gives the year and site only).

## 10. Rivalries

- Neumann-Goretti: 10 league finals since 2000, split 5-5 (W 2000, 2007, 2015, 2016, 2023; L 2001, 2006, 2009, 2014, 2020). Playoff series 1920-2022, counting the school's earlier names: 13-14.
- Father Judge: playoff series 5-2 through 2022; Judge has won the last five meetings including the 2025 league and state finals.
- La Salle 9-1 and St. Joseph's Prep 10-3 in league playoff games through 2022.
All computed from http://www.tedsilary.com/BBCLplayoffscores.htm plus MaxPreps for 2023 on.

## 11. Program business

- Camps and clinics: none posted. Boosters: none specific to basketball; the Alumni Association of Roman Catholic High School and the Cahill Club (1897) are school wide. Sponsors: none listed. Tickets: nothing posted.
- Store: school store link in the site header (https://the-forum-store.square.site/); no basketball items confirmed.
- Livestream: "Roman Catholic LIVE" hub (https://www.romancatholichs.com/live) carries assemblies; no basketball listed.
- Schedule button on the school page goes to https://arbiterlive.com/School/Calendar/19596 (loads by script; nothing readable).
- Social: Instagram @romanbball (linked from the school page, not fetched); X @RomanBasketball (lead file only).
- Sports Hall of Fame: nomination form exists on the athletics page; no member list online.

## 12. Press (20 items in data.json, headlines and links only)

All 20 were opened. Newest first: CoBL Dec 8, 2026; CBS Philadelphia Feb 13, 2026; CoBL Nov 13, 2025; CBS Aug 15, 2025; Inquirer Aug 14, 2025; Catholic Philly Aug 1, 2025; school press release 2025; Catholic Philly June 26, 2025; Inquirer June 22, 2025; SI June 5, 2025; Inquirer and The Black Cager Feb 27, 2024; Inquirer Feb 27, 2023; Inquirer Mar 26, 2022; Inquirer and Catholic Philly Mar 1, 2019; Inquirer Mar 28, 2018; Catholic Philly Feb 27, 2018; Inquirer Mar 20, 2016; Inquirer Mar 21, 2015.

## 13. Logo and images

- `research/logo/rchs-seal-650x655.png`: the school seal, transparent PNG, 650 by 655, the only logo file the school site serves (images.squarespace-cdn.com has no robots file). Colors in `research/logo/colors.json`.
- IMAGE GAPS: no athletic mark file (RC monogram, ROMAN wordmark); no team photo; no coach portrait; no historical photos; no banner close up. The gym photo is the only clean school image with nobody in it.

## 14. Conflicts table

| Item | Source A | Source B | What data.json does |
|---|---|---|---|
| League title years | School page: includes 1995, omits 2019 | Silary, Catholic Philly and Inquirer: 1995 lost to Carroll 72-65; 2019 won 64-50 over La Salle | Uses the corrected 34 years, flags 2019 |
| "PCL and District 12 champions in 2022 and 2023" | School athletics page | Basketball page and all game records: league titles were 2023 and 2024; 2022 was District 12 and state | Ignores the athletics page line |
| Basketball championships | Campus page: 65 | Basketball page lists add to 64 (8+2+6+34+10+4) | Shows neither total; counts by type only |
| Bernard Jones career points | School: 1,663 | Silary: 1,633 | School figure with a note |
| Mark Stevenson 1,000 points | Not on school list | Silary: 1,292 at Roman | Left off the club, noted |
| Rashaan London spelling | School: Rashaan | Silary: Rashann | School spelling in the club |
| NBA players | School: 14 incl. Tony Carr, excl. Matt Guokas Sr. | Wikipedia: Carr has no NBA regular season games; Silary lists Guokas as Roman '34 | School list shown as the school's; Guokas flagged, off site |
| Number of head coaches | School: Wanamaker is the 17th | Silary: 15 different men 1920-2025 (McNesby twice, 16 tenures) | Uses the school's "17th" only in his bio |
| 1943 coach's name | Silary champions list: Jordan Olivar | Silary coach list: Jordan Oliver | Olivar |
| McNesby first stint record | Silary coach file: 168-56 | Silary year by year: adds to 168-55 | 168-56; career 270-73 from SI |
| 2022-23 state final score | MaxPreps: 62-56 | Catholic Philly and search results: 63-56 | 63-56 |
| 2023-24 record | MaxPreps: 25-3 with two blank results | A preview said 26-2 before the last game (so 26-3); another report said 27-3 (both UNVERIFIED snippets); McNesby's 270 wins fit 26-3 | Wins left blank, flagged disputed |
| 2026-27 record | MaxPreps: 5-5, 3-1 | Same O'Hara win entered twice; Instagram shows one O'Hara game | Record left blank, flagged |
| 2026-27 roster | MaxPreps 2026-27 page: last year's 14 names | CoBL Dec 8, 2026: seniors graduated, different names | Roster marked not site ready |
| Player name spellings | MaxPreps: Tre'on Scipio, Shayne Jackson, Sabir Lyn, Christian Cook | CoBL: Tre Scipio, Shane or Shayne Jackson, Sabir Lynn, Chris Cook | Both recorded |
| Colors | Sampled from seal: #482366, #FDBC3F | Wikipedia: #501d4f, #eda018 | Seal values |

## 15. What I could not get

Overall records for 61 pre 1986 seasons; exact dates of finals before 2015; a 2026-27 roster with numbers; full 2026-27 league schedule and home venues; current assistants from the school; gym capacity; rebounds and assists records; a full Division I alumni list; what CIL and NCIT stand for; the reason for the 1983-84 suspension; any camp, ticket, sponsor or booster information (none is published).

## 16. One sentence for the owner's text (verified today)

Roman's only basketball web page is a single plain text block on the school site, with no roster, results or staff, and its own list of 34 league titles leaves out the 2019 championship.

## 17. Phase 2 notes (build, Dec 24, 2026)

- Lead rulings applied: corrected 34 league years; this season counted as distinct games (one Cardinal O'Hara game, Dec 16); seven confirmed roster names with no numbers; the two PIAA opponents named plainly in results only; no assistants listed; deceased alumni in the NBA list only; the 1983-84 note and the 2006 crowd trouble are not on the site.
- New source used in the build: the team's own game day posts in `_work/ig/` (looked at 003, 004, 006). They give Holy Family University as the site of the O'Hara home game, the Alan Horwitz Sixth Man Center for the Coatesville game (MaxPreps shows it as a road game) and Our Lady of Good Counsel HS for the Mount Carmel game (1:45 PM on the post, 7:00 PM on MaxPreps, so no tip time is shown for that result).
- Instagram photos: 44 looked at on the contact sheets. 40 are graphics or flyers, one is a graduation photo, one shows three adults who could not be identified. Used: 000 (Christmas Eve practice in the 1890 gym, Dec 24, 2026) and 041 (team dinner, May 2025). From the school website: the empty gym, the timeout huddle and the layup photo.
- Numbers worked out for the site, each labelled with how it was counted: Catholic League regular season record 964-457 (1920 through 2025-26, 1983-84 not counted); league playoff record 104-37; league title games 26-10; finals at the Palestra 22-6; PIAA 38-11; District 12 finals 10-2; head to head playoff records for 17 opponents.
- 2023-24 is shown as 25-3 "per the MaxPreps game list", which is what the 28 listed games add up to.
- Site data is generated by `_work/gen_core.py` and `_work/gen_site_data.py` from this folder's data.json and the saved source pages.

## 18. Photo pass (Dec 24, 2026)

- Alumni portraits on the site: nine from Wikimedia Commons (Jalen Duren, Lamar Stevens, Seth Lundy, Brad Wanamaker, Tony Carr, Maalik Wayns, Marc Jackson, Mike Bantom, Marvin Harrison; author, license and file page for each are in `src/data/photos.js` under photoCredits and in `_work/commons/kept.json`) and two official college roster headshots (Sammy Jackson, VCU; Xzayvier Brown, Oklahoma), both served by images.sidearmdev.com, which has no robots file.
- Not downloaded: the La Salle, Rider and Lafayette headshots sit under /images/ on each college's own host, and each of those robots files disallows /images/ for every reader.
- No Commons photo found for Eddie Griffin, Lari Ketner, Dallas Comegys, Bob Schafer, Brooks Ricca, Speedy Morris or the other all time greats. A public domain photo of Rasual Butler exists but is too small for a clean portrait and was left out.
- Two more alumni confirmed on official college rosters as Roman Catholic graduates and added to Next Level: Anthony Finkley (La Salle, senior, https://goexplorers.com/sports/mens-basketball/roster) and Khalil Farmer (Rider, senior, https://gobroncs.com/sports/mens-basketball/roster), with latest game lines from ESPN.
- Championship photos: only the banners qualify (a close crop of the first banner and the full gym from the school's photo, and the 2026-27 team under the newest banners from the team's Instagram). The second Instagram batch (`_work/ig2/`, 42 posts) holds one real title celebration photo, the 2024 league final at the Palestra, but it is a named photographer's post, so it was not used; the rest are graphics. One clean team photo from that batch (the 2024-25 team with alumni in the gym, March 2025) was added to Photos.

## 19. Second pass (Dec 24, 2026, night)

- Player pages: all seven named 2026-27 players have a page at /player/<slug>, linked from every roster row. Real stats: five players have their points from the one published box score (City of Basketball Love, Dec. 8, 2026, at Conwell-Egan). MaxPreps shows "Player Stats Not Entered" for both 2026-27 and 2025-26. Two players (Shayne Jackson, Sabir Lynn) have no published number. Every page also carries one labelled sample panel that uses the made up player from the stats demo.
- Record: the Nov. 14 date at George School is now a scrimmage. The MaxPreps recap of the Dec. 16 win over Cardinal O'Hara (opened) gives the record after that game as 2-3, which only works with that date left out. The site now shows 3-5 overall, 2-1 in the league.
- Coach photo: Brad Wanamaker's Wikimedia Commons photo (Sakhalinio, CC BY-SA 4.0, a 2017 game photo) is on the coach page, the staff page and a new home page block. No assistant is named by a 2026 source other than the MaxPreps staff page (Bill Goebig, Mike Davis), which sits beside a roster that is a year out of date, so none is listed.
- Commons second pass with a descriptive User-Agent and waits: every lookup completed. Nothing exists for Eddie Griffin, Lari Ketner, Dallas Comegys, Bob Schafer, Brooks Ricca, Speedy Morris, Dennis Seddon, Chris McNesby, Billy Markward, Lynn Greer III, Dan Skillings, Donnie Carr, Justice Williams or the current college players. New: Hakim Hart (All-Pro Reels, CC BY-SA 2.0). Rasual Butler's second file shows him from behind, so he still has no portrait.
- The "Built by a coach who uses it" block is on the stats page, in the owner's words. It is the only place those names appear apart from true opponents in real results.
- `_work/ig3/` had not arrived when this pass ended, so the per title galleries are still to do.

## 20. Third Instagram batch (Dec 24, 2026, late)

- `_work/ig3/` holds 83 slides. 15 are on the site; the rest are graphics, screenshots, college media, another account's video stills (jdfilms), a credited photographer's freshman game set, or photos with a cut head.
- Title photos, each proven by what is in the frame: 2024 league final (scoreboard 46-45, league plaque; marked RC and Mond, the team's own media), 2024 District 12 (plaque reads Boys Basketball 6A Champions 2024), 2018 league final (league plaque, the 51-49 night; and the full Palestra against Bonner-Prendergast). The two 2018 pictures were reposted by the team in January 2022 with no credit; who took them is not known.
- Title season photos: the 2022-23 champions in Washington in December 2022 (two team photos, two game photos), their June 2023 graduation, and the 2021-22 state champions at the Art Museum steps in October 2021.
- People: Khalil Farmer '22 media day portrait (named in the post), Shareef Jackson's signing day (Nov. 14, 2024), Shep Garner '14 at his Roman Sports Hall of Fame induction (Apr. 12, 2025; now the one entry in the hall list), Speedy Morris (from the team's Dec. 31, 2020 post).
- No current player can be matched to a photo: the only current season pictures are the two Christmas Eve practice shots, in practice jerseys, with no published roster to match numbers against.
