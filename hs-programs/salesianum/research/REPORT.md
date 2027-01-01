# Salesianum School boys basketball: Phase 1 research report

Researched December 25, 2026. Slug `salesianum`. Structured copy: `research/data.json` (rebuild with `python3 _work/second_look.py`; the first pass script `_work/b/build_data.py` would undo the corrections). Pictures: `research/photos.json`. Text notes are in `_work/`; no image, logo, PDF or web page was saved.

Status key: **CONFIRMED** = read on a page opened today. **ARCHIVE** = read on an Internet Archive copy. **UNVERIFIED** = seen only in a search result; it stays in this report and out of data.json. Salesianum's score is first everywhere.

**Checked and extended by a second researcher the same day. Section 20, "Second look", lists every change; sections 1 to 19 have been updated to match.**

## 1. Read first: sensitive items and decisions for the lead

1. **Two Oblate priests share the name James O'Neill. Do not mix them up, and do not print the full name.** The basketball coach of 1943 to 1948 is "Buzzy" O'Neill, a Delaware Sports Hall of Fame member who also ran the football team from 1945 (ARCHIVE: https://web.archive.org/web/20240719145436id_/https://desports.org/rev-james-oneill/ ). A different man, Rev. James W. O'Neill, was ordained in 1967, was principal of Salesianum from 1977 to 1986, was removed from ministry, and was the subject of an abuse suit that settled in 2008 (CONFIRMED: https://www.bishop-accountability.org/religious_orders/osfs-oblates-of-st-francis-de-sales-0920/ and https://www.bishop-accountability.org/news2008/05_06/2008_05_16_Miller_DioceseSettles.htm ). The coach was already on the bench 24 years before the other man was ordained. data.json prints `Rev. "Buzzy" O'Neill`. A search result gives the coach as Rev. James V. O'Neill, 1914 to 2001 (UNVERIFIED). Safest choice: leave his name out of anything but the coach table.
2. **The first director's surname has the same problem.** Fr. Francis Mahoney led the 1912-13 team (school page). A different priest, Fr. George A. Mahoney, superior and principal from 1931 to 1937, is on the same accused list. Always print "Fr. Francis Mahoney".
3. **The order and the school settled abuse suits in 2011** (39 or 40 suits, $24.8 million; UNVERIFIED, NCR headline and search text). The basketball coaches who were priests are not on the accused list; Birkenheuer, Ashenbrenner, Kenney and Beretta were checked by name. Keep the site on basketball and off the order's history.
4. **Whistleblower suit settled April 2026.** A former art teacher sued the school and then principal Fr. Christian Beretta in 2024 over child safety training; the school denied liability and settled (CONFIRMED: https://www.bishop-accountability.org/2026/04/salesianum-school-settles-whistleblower-lawsuit-from-former-teacher/ ). No athletics staff named. Beretta left as principal in summer 2026 and once assisted the basketball team. Do not feature him.
5. **February 8, 2024 postgame incident at St. Mark's.** After a 56-43 win there was trouble in the handshake line. DIAA suspended both head coaches one game and assistants and players on both sides; Salesianum added a second game for Taylor Trevisan (CONFIRMED: https://thedialog.org/local-sports/salesianum-school-saint-marks-high-school-ready-to-move-on-following-basketball-postgame-incident-coach-suspensions/ ). Leave it off the site. The game score is in the file because it is a real result.
6. **SL24 Memorial Classic.** The event honors Sean Locke, a St. Mark's graduate who died by suicide in 2018 (CONFIRMED: https://thedialog.org/featured/family-friends-want-sean-lockes-life-challenges-to-serve-as-help-to-others/ and https://thedialog.org/local-sports/sl24-memorial-classic-returns-to-chase-fieldhouse-to-raise-awareness-of-mental-illness-photo-gallery/ ). Name the event as a game site only, or leave it out.
7. **Gene Delle Donne '05.** 1,000-point scorer, now head football coach and the contact for the school's basketball camps. DIAA suspended him for one football game in August 2026 over podcast remarks about transfers (CONFIRMED: https://www.si.com/high-school/delaware/top-delaware-high-school-football-coach-receives-suspension-for-podcast-comments-01kzyygcqdhr ). Fine as a scorer; do not feature him.
8. **Donte DiVincenzo tore his Achilles in the 2026 playoffs** (CONFIRMED: https://en.wikipedia.org/wiki/Donte_DiVincenzo ). An NBA.com story of November 25, 2026 has him still with Minnesota and cleared for full team practice. No 2026-27 game was found. Print career numbers, not a current stat line, and recheck him before launch.
9. **Tariq Ingraham** left after 2016-17 for another school. Keep any mention to his one debut line.
10. **People who have died:** Fr. Robert Ashenbrenner, longtime AD (January 2024), William McGowan '71, Vinnie Scott, Rex Gardecki. Birkenheuer is honored by the gym name. Living status was not checked for Hagan, Brady, Rossi, LaPenta, Gallagher, Sysko or Kelleher. State facts only, no memorial treatment. Second look: Lou Bender is said to have died in September 2016 (UNVERIFIED, search text only).
11. **Class years: settled.** The school's own 2026-27 varsity page prints a graduating year for all 19 players, and data.json uses those. MaxPreps is one year behind; do not copy its class column.
12. **The official athletics site bars automated reading.** salliessports.com and salesianum.myschoolapp.com disallow all robots, so they were not opened. A person should look at both before a pitch: they may hold a schedule, roster or record list that this report calls missing.
13. **School pictures sit on a host that bars robots** (bbk12e1-cdn.myschoolcdn.com). They are listed with `robots: blocked`. Do not pull them; ask the school.
14. **No arrest, charge, forfeit or lawsuit tied to a basketball coach was found** in one targeted search and the pages read.
15. **Charles Noonan '34, one claim in dispute.** The school's 2004 Hall of Fame page calls him the only Sals player to lead the Catholic League in scoring. tedsilary.com lists Matt Guokas of Roman Catholic as the 1934 leader. The claim is not in data.json.
16. **Latrell Wright's college comes from a relative's college bio.** Print the college, not the family link.

No blocker to building was found. The head coach is confirmed for 2026-27.

## 2. Identity

| Fact | Value | Status | Source |
|---|---|---|---|
| School | Salesianum School, 1801 N. Broom Street, Wilmington, DE 19802, 302-654-2495 | CONFIRMED | https://www.salesianum.org/about/history |
| Type | Independent Catholic, all boys, Oblates of St. Francis de Sales; 924 students | CONFIRMED | https://www.salesianum.org/about/history ; https://en.wikipedia.org/wiki/Salesianum_School |
| Founded | 1903 as The French School, 12 students; at 8th and West until 1957 | CONFIRMED | https://www.salesianum.org/about/history |
| Team name | Sals, also Sallies. No figure or animal mascot found | CONFIRMED | https://en.wikipedia.org/wiki/Salesianum_School ; https://salesianum.org/list-detail?pk=219526 |
| Colors | Gold and white | CONFIRMED | https://en.wikipedia.org/wiki/Salesianum_School ; https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1954/Page_1.html |
| Gym | Father John Birkenheuer, OSFS, Gymnasium. The floor replaced in 2000 had been in use since 1957; renovated over two summers, finished September 2000, just under $1 million. Capacity not found | CONFIRMED name, ARCHIVE history | https://www.salesianum.org/event-detail?pk=35179215 ; https://web.archive.org/web/20020312175255id_/http://www.salesianum.org/alumni/gymnasium.htm ; https://web.archive.org/web/20010522033217id_/http://www.salesianum.org/alumni/gymfloor.htm |
| Houses | Two of the eight school houses are Birkenheuer (the coach) and Quintus (the five students of 1950). House colors come from a 2014 page | CONFIRMED | https://www.salesianum.org/student-life/house-program |
| Conference | Catholic Conference; DIAA Division I in basketball from 2027-28 | CONFIRMED | https://thedialog.org/local-sports/realignment-of-scholastic-athletics-will-change-landscape-for-catholic-high-school-teams-in-diocese-of-wilmington/ |
| First season | 1912-13, junior class, Fr. Francis Mahoney | CONFIRMED | https://salesianum.org/list-detail?pk=219526 |
| Old league | Philadelphia Catholic League, 1921-22 to 1944-45, 130-156 over 24 seasons (our sum) | CONFIRMED | https://tedsilary.com/BBCLstandings1920-1963.htm |
| Athletic director | Katie Godfrey, since 2021, first woman in the job | CONFIRMED | https://thedialog.org/local-sports/katie-godfrey-will-become-salesianum-schools-first-female-athletic-director/ |
| Principal | Kevin Burke, since July 2026 | CONFIRMED | https://thedialog.org/education-and-careers/kevin-burke-salesianum-school-principal-starting-in-july-no-stranger-to-private-catholic-schools-comes-from-holy-ghost-prep-in-pa/ |

### Colors and logos

The school and its yearbooks name the colors gold and white. No published hex value for the gold was found: the site's style sheet sits on hosts whose robots rules bar it. The navy #00275D is an exact pixel sample from the logo file on the school store. Sample the gold from the school crest file once the lead has decided on logo use. No separate basketball mark was found on any page; every file below is a school mark or the crest.

| What | Size | Address |
|---|---|---|
| School logo on the school store, navy #00275D on transparent | 1000x700 PNG | https://salesianumstore.com/cdn/shop/t/2/assets/logo.png |
| Salesianum School logo, color (file name New_4C) | unknown | https://bbk12e1-cdn.myschoolcdn.com/ftpimages/794/logo/Salesianum_logo_New_4C.png |
| Salesianum crest, white | unknown | https://bbk12e1-cdn.myschoolcdn.com/ftpimages/794/logo/SalesianumCrestWhite.png |
| School name and crest, horizontal, white | unknown | https://bbk12e1-cdn.myschoolcdn.com/ftpimages/794/logo/SalesianumSchoolLogoHorizontalWhite.png |
| Site icon | 152x152 PNG | https://bbk12e1-cdn.myschoolcdn.com/794/site/1846/homescreen/152x152.png |

## 3. Head coach

**Taylor Trevisan '09**, ninth season. CONFIRMED for 2026-27: the school's own 2026-27 varsity basketball page lists "Head Coach: Taylor Trevisan", read December 25, 2026: https://www.salesianum.org/team-detail?Team=306202 . Also a photo caption dated December 2, 2026: https://thedialog.org/local-sports/salesianum-school-ushers-in-shot-clock-era-with-basketball-win-over-germantown-academy-photo-gallery/

Salesianum class of 2009 and a senior on the 2008-09 team that went 14-9. Walked on at Saint Joseph's and later earned a scholarship there, then played his graduate season at Chestnut Hill College in 2013-14: 27 starts, 14.5 points and 6.3 rebounds a game, team MVP and league player of the month for December 2013. Joined the Chestnut Hill staff the next year. Head coach at Salesianum since 2018-19, with a state title in 2023 and three straight state finals from 2022 to 2024.

Record: 110-73 through December 20, 2026 (our sum of season records). He sat out two February 2024 games, which are counted in the season record. MaxPreps names no head coach on its front page and still lists others elsewhere; ignore it.

Staff: Preston Dogan, Assistant coach (as of 2026-27 season page); Brendan Haley '82, Assistant coach (2022 and 2023 seasons) (as of March 2023); Dan Stroud, Assistant coach (2023 title team) (as of March 12, 2023); Katherine (Katie) Godfrey, Athletic director (as of December 2025).

## 4. Seasons

94 seasons listed from 1912-13 to 2026-27. 34 have an overall record and 57 have an overall or league record. The rest are listed because the coach, or in one case a game, is documented. No row exists for 1913-14 to 1918-19, 1920-21, 1967-68 to 1973-74 or 1975-76 to 1981-82: neither record nor coach could be tied to a year.

| Season | Overall | League | Coach | Finish | Notes |
|---|---|---|---|---|---|
| 1912-13 |  |  | Fr. Francis Mahoney |  | The first season, played by the junior class. Record not found. |
| 1919-20 |  |  |  |  | Record and coach not found. Stan Rzcyek scored 40 points in a game against Dover on February 9, 1920. |
| 1921-22 |  | 3-5 | Art Malloy |  |  |
| 1922-23 |  | 9-1 | Art Malloy | Tied for first; lost the championship game to St. Joseph's Prep 22-21 | Lex Gillespie 15 points in the title game. Claimed as an unofficial state title by the school. |
| 1923-24 |  | 5-5 | Art Malloy |  |  |
| 1924-25 |  | 7-3 | Buck Magill |  |  |
| 1925-26 |  | 6-6 | Buck Magill |  |  |
| 1926-27 |  | 9-3 | Buck Magill |  | Second in the league. Claimed as an unofficial state title by the school. |
| 1927-28 |  | 10-4 | Johnny Oakes |  | Tied for second |
| 1928-29 |  | 2-2 | Johnny Oakes |  | Two league games with Roman Catholic were canceled |
| 1929-30 |  | 5-3 | Johnny Oakes |  | Second |
| 1930-31 |  | 2-6 | Johnny Oakes |  |  |
| 1931-32 |  | 0-8 | Johnny Oakes |  |  |
| 1932-33 |  | 2-6 | Buck Magill |  |  |
| 1933-34 |  | 4-4 | Francis "Mike" McCall |  | Third |
| 1934-35 | 21-3 | 9-3 | Franny Walsh |  | Second. Overall 21-3 per the Delaware Sports Museum and Hall of Fame |
| 1935-36 |  | 8-6 | John "Jocko" Collins |  | Fourth |
| 1936-37 |  | 13-1 | John "Jocko" Collins | Tied for first; lost a best of three title series to La Salle, 2 games to 1 | Won the opener 25-23 at Salesianum; lost 19-18, then 29-25 at the Palestra before 6,000 |
| 1937-38 |  | 6-10 | Ott Smith |  |  |
| 1938-39 |  | 9-7 | Ott Smith |  | League played in halves: 5-3 and 4-4 |
| 1939-40 |  | 7-9 | Ott Smith |  |  |
| 1940-41 |  | 3-11 | Ott Smith |  |  |
| 1941-42 |  | 6-10 | Ott Smith |  |  |
| 1942-43 |  | 2-14 | Ott Smith |  |  |
| 1943-44 |  | 3-13 | Rev. "Buzzy" O'Neill |  |  |
| 1944-45 |  | 0-16 | Rev. "Buzzy" O'Neill |  | Last season in the Catholic League |
| 1945-46 |  |  | Rev. "Buzzy" O'Neill |  | Record not found. O'Neill coached basketball for five seasons. |
| 1946-47 |  |  | Rev. "Buzzy" O'Neill |  | The yearbook write-up covers the first nine games (8-1 by the scores listed); final record not found. Wins include 58-57 over St. Agnes and 26-24 over Dover. |
| 1947-48 |  |  | Rev. "Buzzy" O'Neill |  | Final record not found; the yearbook covers six games. Spike Bader scored 21 in a 46-43 win at Claymont over Archmere. |
| 1948-49 |  |  | Rev. John Birkenheuer |  | 8-3 when the yearbook went to press; final record not found. First season of the Birkenheuer era. |
| 1949-50 | 18-4 |  | Rev. John Birkenheuer | City champions | Captain Walt Sosnowski. |
| 1950-51 | 18-7 |  | Rev. John Birkenheuer | City champions for the second straight year; Big Five champions | Captain Jim Quinn; center Pete Kelleher All-State. The scan reads '18A7'. |
| 1951-52 |  |  | Rev. John Birkenheuer |  | Record not found |
| 1952-53 |  |  | Rev. John Birkenheuer |  | Record not found |
| 1953-54 | 16-3 |  | Rev. John Birkenheuer | City and county champions | Co-captains Bernie Schneider and Don Hutton; both All-State with Burt Sheing. Birkenheuer named Delaware high school coach of the year. |
| 1954-55 |  |  | Rev. John Birkenheuer |  | Record not found |
| 1955-56 |  |  | Rev. John Birkenheuer | Unofficial state champions (claimed by the school) | Record not found |
| 1956-57 |  |  | Rev. John Birkenheuer |  | Record not found. His last season: 133-41 over nine years. |
| 1957-58 | 20-5 |  | Jim Hagan | Mythical city champions, beating every city team | Captain Tommy Hall, first team All-State. Ted Kempski at point guard. |
| 1958-59 |  |  | Jim Hagan |  | Record not found |
| 1959-60 | 21-2 |  | Jim Hagan |  | Dave Sysko '60 first team All-State. |
| 1960-61 |  |  | Jim Hagan |  | Record not found. Coach by inference: Hagan coached seven years from 1957-58. |
| 1961-62 |  |  | Jim Hagan |  | Record not found. Coach by inference: Hagan coached seven years from 1957-58. |
| 1962-63 |  |  | Jim Hagan |  | Record not found. Coach by inference: Hagan coached seven years from 1957-58. |
| 1963-64 |  |  | Jim Hagan |  | Record not found. Coach by inference: Hagan coached seven years from 1957-58. |
| 1964-65 |  |  | Vinnie Scott |  | Record not found. Scott was head coach from 1964 to 1967. |
| 1965-66 |  |  | Vinnie Scott |  | Record not found. Scott was head coach from 1964 to 1967. |
| 1966-67 |  |  | Vinnie Scott |  | Record not found. Scott was head coach from 1964 to 1967. |
| 1974-75 |  |  | Frank Brady | State runner-up; lost 83-48 to Cape Henlopen | First state final in school history. A group nobody expected to get that far, in the memory of player Mike LaPenta. Record not found. |
| 1982-83 (disputed) | 21-3 |  | Angelo Rossi | State runner-up; lost 48-42 to Wilmington | 21-3 record comes from a 2012 column that dates this team 1981-82; the DIAA list and LaPenta both date the Wilmington final 1983. |
| 1983-84 |  |  | Mike LaPenta |  | Record not found. Coach by inference: LaPenta coached five seasons before Gallagher took over in 1988. |
| 1984-85 |  |  | Mike LaPenta |  | Record not found. Coach by inference: LaPenta coached five seasons before Gallagher took over in 1988. |
| 1985-86 |  |  | Mike LaPenta |  | Record not found. Coach by inference: LaPenta coached five seasons before Gallagher took over in 1988. |
| 1986-87 |  |  | Mike LaPenta |  | Record not found. Coach by inference: LaPenta coached five seasons before Gallagher took over in 1988. |
| 1987-88 |  |  | Mike LaPenta |  | Record not found. Coach by inference: LaPenta coached five seasons before Gallagher took over in 1988. |
| 1988-89 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1989-90 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1990-91 |  |  | Mike Gallagher | State runner-up; lost 71-57 to Sanford | Record not found |
| 1991-92 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1992-93 |  |  | Mike Gallagher | State runner-up; lost 79-69 to Glasgow | Record not found. Brandon Baffone's basket won the semifinal, the first high school game played at the Bob Carpenter Center. |
| 1993-94 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1994-95 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1995-96 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1996-97 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1997-98 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1998-99 |  |  | Mike Gallagher |  | Record not found. Gallagher was 305-209 through 2010-11. |
| 1999-00 | 2-19 |  | Mike Gallagher |  | Seven of the 19 losses were by four points or fewer. |
| 2000-01 | 13-11 |  | Mike Gallagher | Lost to St. Elizabeth 48-47 in the first round of the state tournament | First season in the renovated gym. The January 23 win over Archmere was the program's 1,150th, by the school's count. |
| 2001-02 | 19-7 |  | Mike Gallagher | State semifinalist: beat Lake Forest 69-56 and Sussex Tech 50-43, lost to Sanford 61-50 | No. 5 seed |
| 2002-03 | 14-9 |  | Mike Gallagher | State tournament: beat Caravel 64-59, lost to top seed Sussex Tech 47-37 | No. 8 seed |
| 2003-04 | 21-4 |  | Mike Gallagher | State runner-up: beat Sanford 44-42 and St. Mark's 22-21 on the way, lost the final to Middletown 59-54 | Started 6-0 and 18-2. Gene Delle Donne was a junior on this team and its leading scorer and rebounder. |
| 2004-05 |  |  | Mike Gallagher |  | 10-4 on February 1, 2005, the last update found. Final record not found. |
| 2005-06 | 15-9 | 2-3 | Mike Gallagher | State tournament: beat Newark 54-48 and Sussex Central 56-45, lost to Tatnall 72-42 |  |
| 2006-07 | 11-10 | 3-1 | Mike Gallagher | State tournament: beat St. Mark's 47-40, lost to Hodgson 68-48 | Mike Phillips led the first round win over St. Mark's. Other seniors: Jamie Igo, Miles Dryden, Jack Murphy, Mike Volk and Ryan Aitken. |
| 2007-08 | 10-13 | 2-3 | Mike Gallagher | Lost to Dover 41-37 in the state tournament |  |
| 2008-09 | 14-9 | 4-1 | Mike Gallagher | Lost to Cape Henlopen 57-49 in the state tournament | Taylor Trevisan, the current head coach, was a senior on this team. |
| 2009-10 | 9-13 | 3-2 | Mike Gallagher | Lost to St. Mark's 41-39 in the state tournament |  |
| 2010-11 | 9-12 | 3-3 | Mike Gallagher | Lost to A.I. duPont 54-49 in the state tournament |  |
| 2011-12 (disputed) | 15-8 | 4-1 | Mike Gallagher | State tournament: beat Campus Community 70-53, lost to Newark 52-48 | No. 14 seed. The 100th season of Salesianum basketball and Gallagher's last. Frank McCusker and Dylan Miller first team All-Catholic. Fran Dunphy spoke at the centennial dinner on January 9, 2012. MaxPreps shows 15-8; the state bracket has the Sals 13-7 going in, which makes 14-8. |
| 2012-13 | 19-4 | 4-1 | Brendan Haley | State semifinalist: beat Cape Henlopen 64-49 and Newark 51-43, lost to Sanford 60-40 | Haley's first season. No. 4 seed, 17-3 going into the tournament. |
| 2013-14 | 22-2 | 4-0 | Brendan Haley | State champions: beat St. Georges 50-45 | First state title in school history. Unbeaten against Delaware teams. Brian O'Neill state player of the year. No. 1 seed. |
| 2014-15 | 14-10 | 3-1 | Brendan Haley | State champions: beat Polytech 52-45 | No. 6 seed after a 10-10 regular season. Donte DiVincenzo state player of the year. |
| 2015-16 | 13-9 | 2-2 | Brendan Haley | Beat Red Lion 71-40, lost to Delcastle 62-52 in the state tournament | No. 10 seed |
| 2016-17 | 15-6 | 3-1 | Brendan Haley | Lost to Caravel 60-53 in the state tournament |  |
| 2017-18 | 14-7 | 4-1 | Brendan Haley | Beat Dover 34-30, lost to Sanford 42-36 in the state tournament | No. 2 seed. MaxPreps shows 15-7 because it lists the tournament win over Dover twice; The Dialog had the Sals 14-6 before the Sanford game. Won at St. Mark's 57-54 in five overtimes. |
| 2018-19 | 12-10 | 3-2 | Taylor Trevisan | State quarterfinalist: beat Sussex Tech 76-47, lost to Sanford 59-40 | Trevisan's first season. No. 8 seed. |
| 2019-20 | 13-9 | 5-0 | Taylor Trevisan | State quarterfinalist: beat Middletown 66-39, lost to Dover 60-50 | No. 6 seed. Unbeaten in the Catholic Conference. |
| 2020-21 | 12-4 |  | Taylor Trevisan | State semifinalist: beat Indian River 70-29, Dickinson 71-39 and Tatnall 61-47, lost to Smyrna 43-42 | No. 2 seed. The Dialog's final record; MaxPreps shows 10-4 with two games missing. |
| 2021-22 | 15-9 |  | Taylor Trevisan | State runner-up; lost 79-43 to Tower Hill | No. 1 seed. Justin Molen state and Gatorade player of the year. MaxPreps shows 14-9. |
| 2022-23 | 17-7 |  | Taylor Trevisan | State champions: beat William Penn 48-44 | No. 5 seed; won 12 of the last 13. MaxPreps shows 15-7 with two games missing. |
| 2023-24 | 15-9 |  | Taylor Trevisan | State runner-up; lost 56-53 to Dover | No. 4 seed; third straight state final. |
| 2024-25 | 9-13 |  | Taylor Trevisan | State quarterfinalist: beat St. Mark's 63-48, lost to Dover 55-41 | No. 8 seed. MaxPreps shows 11-14 because three games are entered twice. |
| 2025-26 | 13-10 |  | Taylor Trevisan | State quarterfinalist: beat Woodbridge 63-52 and Seaford 53-37, lost to William Penn 59-49 | No. 11 seed. MaxPreps shows 13-12 because it counts two preseason games. |
| 2026-27 | 4-2 | 0-0 | Taylor Trevisan | In progress | Through December 20, 2026 |

Sources are on every row in data.json: tedsilary.com for 1921 to 1945, school yearbooks on e-yearbook.com for 1946 to 1958, archived school result pages for 1999-00 to 2004-05, archived state brackets for 2012 to 2021, Delaware Sports Hall of Fame bios, the DIAA champions list, MaxPreps season pages for 2005-06 on, and The Dialog.

## 5. Championships

| Year | Level | Title | Detail | Source |
|---|---|---|---|---|
| 1923 | state (unofficial) | Unofficial Delaware champions | Claimed by the school. The same team tied for first in the Philadelphia Catholic League at 9-1 and lost the title game to St. Joseph's Prep 22-21. | https://salesianum.org/list-detail?pk=219526, https://tedsilary.com/BBCLtitlegames.htm |
| 1927 | state (unofficial) | Unofficial Delaware champions | Claimed by the school. 9-3 in the Philadelphia Catholic League. | https://salesianum.org/list-detail?pk=219526, https://tedsilary.com/BBCLstandings1920-1963.htm |
| 1950 | city | Wilmington city champions | 18-4, captain Walt Sosnowski. | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1950/Page_1.html, https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1951/Page_1.html |
| 1951 | city | Wilmington city champions | Second straight. Captain Jim Quinn, center Pete Kelleher All-State. | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1951/Page_1.html |
| 1954 | city and county | City and county champions | 16-3, with three All-State players: Bernie Schneider, Don Hutton and Burt Sheing. | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1954/Page_1.html |
| 1956 | state (unofficial) | Unofficial Delaware champions | Claimed by the school. | https://salesianum.org/list-detail?pk=219526, https://web.archive.org/web/20240719150622id_/https://desports.org/rev-john-birkenheuer/ |
| 1958 | city | Mythical city champions | 20-5, beat every city team. Captain Tommy Hall first team All-State. | http://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1958/Page_66.html |
| 2014 | state | DIAA state champions | Beat St. Georges 50-45 on March 8, 2014 at the Bob Carpenter Center. Finished 22-2. First official state title in basketball and the school's 140th in all sports. | https://web.archive.org/web/20250830141339id_/https://education.delaware.gov/diaa/wp-content/uploads/sites/2/2025/06/PastChampions-Basketball-Boys.pdf, https://thedialogarchive.org/featured/divincenzos-big-fourth-quarter-leads-sals-to-first-state-basketball-crown/ |
| 2015 | state | DIAA state champions | Beat Polytech 52-45 on March 14, 2015. Donte DiVincenzo had 23 points and 13 rebounds. | https://web.archive.org/web/20250830141339id_/https://education.delaware.gov/diaa/wp-content/uploads/sites/2/2025/06/PastChampions-Basketball-Boys.pdf, https://thedialogarchive.org/youth/sals-complete-basketball-playoff-run-with-improbable-state-title/ |
| 2023 | state | DIAA state champions | Beat William Penn 48-44 on March 11, 2023 at a sold-out Bob Carpenter Center. No. 5 seed. Isaiah Hynson had 20 points. | https://web.archive.org/web/20250830141339id_/https://education.delaware.gov/diaa/wp-content/uploads/sites/2/2025/06/PastChampions-Basketball-Boys.pdf, https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/ |

### Every DIAA state final (10; 3 won)

| Year | Opponent | Score | Result |
|---|---|---|---|
| 1975 | Cape Henlopen | 48-83 | L |
| 1983 | Wilmington | 42-48 | L |
| 1991 | Sanford | 57-71 | L |
| 1993 | Glasgow | 69-79 | L |
| 2004 | Middletown | 54-59 | L |
| 2014 | St. Georges | 50-45 | W |
| 2015 | Polytech | 52-45 | W |
| 2022 | Tower Hill | 43-79 | L |
| 2023 | William Penn | 48-44 | W |
| 2024 | Dover | 53-56 | L |

Source (ARCHIVE, copy of August 30, 2025): https://web.archive.org/web/20250830141339id_/https://education.delaware.gov/diaa/wp-content/uploads/sites/2/2025/06/PastChampions-Basketball-Boys.pdf

### Philadelphia Catholic League title games

| Year | Opponent | Score | Result | Detail |
|---|---|---|---|---|
| 1923 | St. Joseph's Prep | 21-22 | L | Auditorium Hall, Wilmington. Lex Gillespie 15, Jimmy Kerrigan 4, Joe Lovell 2. |
| 1937 | La Salle | 25-23 | W | Game 1 of 3, at Salesianum. Jimmy Duncan 10, including a disputed basket at the end. |
| 1937 | La Salle | 18-19 | L | Game 2 |
| 1937 | La Salle | 25-29 | L | Game 3, at the Palestra before 6,000. Jimmy Duncan 8, Earl Cook 8, Rex Gardecki 7. |

Source: https://tedsilary.com/BBCLtitlegames.htm

## 6. Coaches

| Coach | From | To | Overall | League | Notes | Source |
|---|---|---|---|---|---|---|
| Fr. Francis Mahoney, OSFS | 1912-13 | not found |  |  | Directed the first Salesianum team, made up of the junior class. End date not found. | https://salesianum.org/list-detail?pk=219526 |
| Art Malloy | 1921-22 | 1923-24 |  | 17-11 | Reached the 1923 league title game. | https://tedsilary.com/BBCLcoachrecords.htm |
| Buck Magill | 1924-25 and 1932-33 | 1926-27 and 1932-33 |  | 24-18 |  | https://tedsilary.com/BBCLcoachrecords.htm |
| Johnny Oakes | 1927-28 | 1931-32 |  | 19-23 |  | https://tedsilary.com/BBCLcoachrecords.htm |
| Francis "Mike" McCall '24 | 1933-34 | 1933-34 |  | 4-4 | Delaware Sports Hall of Fame 2002. Salesianum Alumni Hall of Fame 2016. | https://tedsilary.com/BBCLcoachrecords.htm, https://web.archive.org/web/20240621052337id_/https://desports.org/francis-j-mike-mccall/, https://www.salesianum.org/list-detail?pk=219602 |
| Franny Walsh '28 | 1934-35 | 1934-35 | 21-3 | 9-3 | First team All-Catholic as a player in 1928. Delaware Sports Hall of Fame 1991. | https://tedsilary.com/BBCLcoachrecords.htm, https://web.archive.org/web/20240420072002id_/https://desports.org/franny-walsh/ |
| John "Jocko" Collins | 1935-36 | 1936-37 |  | 21-7 | Took the 1937 team to the league final at the Palestra. | https://tedsilary.com/BBCLcoachrecords.htm, https://tedsilary.com/BBCLtitlegames.htm |
| Ott Smith | 1937-38 | 1942-43 |  | 33-61 |  | https://tedsilary.com/BBCLcoachrecords.htm |
| Rev. "Buzzy" O'Neill | 1943-44 | 1947-48 |  | 3-29 | Five years as basketball coach. League record covers 1944 and 1945 only. Delaware Sports Hall of Fame 1982. | https://tedsilary.com/BBCLcoachrecords.htm, https://web.archive.org/web/20240719145436id_/https://desports.org/rev-james-oneill/ |
| Rev. John L. Birkenheuer, OSFS | 1948-49 | 1956-57 | 133-41 |  | Nine years without a losing season. Delaware coach of the year in 1954. The gym carries his name. Delaware Sports Hall of Fame 1988, Salesianum Alumni Hall of Fame 2014. | https://web.archive.org/web/20240719150622id_/https://desports.org/rev-john-birkenheuer/, https://www.salesianum.org/list-detail?pk=219602 |
| Jim Hagan '46 | 1957-58 | 1963-64 | 118-26 |  | 118-26 in seven years. End year follows from the start year. Delaware Sports Hall of Fame 1987, Salesianum Alumni Hall of Fame 2022. | https://web.archive.org/web/20240719150326id_/https://desports.org/jim-hagan/, http://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1958/Page_66.html, https://www.salesianum.org/list-detail?pk=219602 |
| Vinnie Scott | 1964-65 | 1966-67 |  |  | Head coach from 1964 to 1967. Delaware Sports Hall of Fame 2007. | https://www.capegazette.com/article/vinnie-scott-delaware-sports-legend/143392 |
| Lou Bender | not found | not found |  |  | Three years as head coach, after Vinnie Scott and before Frank Brady. Exact years not found. Delaware Sports Museum and Hall of Fame member, 509-211 over his whole career, most of it at Delcastle. Coached Mike Gallagher and Angelo Rossi. | https://web.archive.org/web/20240413062445id_/https://desports.org/lou-bender/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Frank Brady | not found | not found |  |  | Led the 1975 team to the school's first state final. Years not found. | https://web.archive.org/web/20240413062445id_/https://desports.org/lou-bender/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Angelo Rossi '68 | not found | 1982-83 |  |  | Took the 1983 team to the state final. Start year not found. | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/, https://web.archive.org/web/20240413062445id_/https://desports.org/lou-bender/, https://web.archive.org/web/20250830141339id_/https://education.delaware.gov/diaa/wp-content/uploads/sites/2/2025/06/PastChampions-Basketball-Boys.pdf |
| Mike LaPenta | 1983-84 | 1987-88 |  |  | Five seasons. Played on the 1975 finalist and was an assistant for the 1983 finalist. Years follow from Gallagher's 1988 start. | https://thedialogarchive.org/youth/oneill-former-sals-reflect-on-basketball-championship/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Mike Gallagher '69 | 1988-89 | 2011-12 | 305-209 through 2010-11 |  | 24 seasons, 20 state tournaments through 2011, three state finals. The published 305-209 covers his first 23 seasons; his last, 2011-12, is 15-8 on MaxPreps and 14-8 by the state bracket. Salesianum Alumni Hall of Fame 2014. | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/, https://thedialogarchive.org/featured/dialog-web-exclusive-sals-b-ball-coach-steps-down-vice-principal-stays/, https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/11-12/schedule/, https://www.salesianum.org/list-detail?pk=219602 |
| Brendan Haley '82 | 2012-13 | 2017-18 | 97-38 |  | State champions in 2014 and 2015, his second and third seasons. | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/12-13/schedule/, https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/schedule/, https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/14-15/schedule/, https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/15-16/schedule/, https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/16-17/schedule/, https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/17-18/schedule/, https://thedialogarchive.org/youth/oneill-former-sals-reflect-on-basketball-championship/, https://thedialog.org/featured/salesianum-defense-keys-team-win-over-dover-trip-to-the-bob/ |
| Taylor Trevisan '09 | 2018-19 | present | 110-73 |  | State champions in 2023, state finalists in 2022 and 2024. 106-71 through 2025-26 plus 4-2 so far this season. Our sum of the season records in this file, through December 20, 2026. | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/, https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/, https://thedialog.org/local-sports/salesianum-school-ushers-in-shot-clock-era-with-basketball-win-over-germantown-academy-photo-gallery/ |

Gap: 1967-68 to about 1982. Lou Bender, Frank Brady and Angelo Rossi fall in it. Bender followed Scott, so 1967-68 to 1969-70 is likely for his three years, but no page prints them. UNVERIFIED, 1981 Morning News search text: Rossi 7-13 in 1979-80, 16-5 in 1980-81 and state coach of the year. Wayne Allen also coached at the school in the late 1960s; one search result ties him to football.

## 7. Record book

The program publishes no record book. These are the best marks found in the sources named, not certified school records.

### Career

| Mark | Who | Value | Source |
|---|---|---|---|
| Career points, school leader | Dan Stroud | 1,363 | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Career points, second | Mike Thomas '74 | 1,362 | https://thedialogarchive.org/our-diocese/archmeres-filliben-salesianums-thomas-to-be-inducted-into-basketball-hall/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Career points, third by the totals found | Donte DiVincenzo '15 | 1,335 | https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ |
| Coaching wins, most found | Mike Gallagher '69 | 305-209 through 2010-11, his first 23 of 24 seasons | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Coaching win percentage, five or more seasons, best found | Jim Hagan '46 | 118-26 (.819) | https://web.archive.org/web/20240719150326id_/https://desports.org/jim-hagan/ |

### Season

| Mark | Who | Value | Source |
|---|---|---|---|
| Points, 2013-14 | Donte DiVincenzo | 379 (15.8 a game) | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/stats/ |
| Points, 2013-14 | Brian O'Neill | 335 (14.6 a game) | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/stats/ |
| Rebounds, 2013-14 | Brian O'Neill | 185 (8.0 a game) | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/stats/ |
| Assists, 2013-14 | Donte DiVincenzo | 70 | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/stats/ |
| Blocks, 2013-14 | Donte DiVincenzo | 43 | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/stats/ |
| Points a game, 2014-15 | Donte DiVincenzo | 22.9, with 9.0 rebounds and 4.0 assists | https://villanova.com/sports/mens-basketball/roster/donte-divincenzo/396 |
| Points, 2012-13 | Donte DiVincenzo | 328 (14.9 a game) | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/12-13/stats/ |
| Points a game, 2021-22 | Justin Molen | 14.9, with 7.5 rebounds and 2.1 assists | https://www.salesianum.org/news-detail?pk=1354769 |
| Points, 2025-26 | Latrell Wright | 236 | https://thedialog.org/local-sports/two-boys-players-from-catholic-high-schools-in-diocese-of-wilmington-named-to-all-state-teams/ |
| Points in 16 league games, 1942-43 | Jerry Bowlus | 189 (11.8 a game) | https://tedsilary.com/BBCLcoachAllCath20.htm |
| Team wins | 2013-14 team | 22 (22-2) | https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/13-14/schedule/ |

### Game and team

| Mark | Who | Value | Source |
|---|---|---|---|
| Points | Stan Rzcyek | 40 vs. Dover, February 9, 1920 | https://web.archive.org/web/20080704172330id_/http://www.salesianum.org/current-students/athletics/winter/basketball.asp, https://web.archive.org/web/20151207215712id_/http://www.salesianum.org/athletics/winter-sports/basketball/ |
| Points | Brian O'Neill | 32 vs. St. Elizabeth, January 30, 2014 | https://thedialogarchive.org/youth/oneill-hahn-earn-basketball-player-of-the-year-honors/ |
| Points | Donte DiVincenzo | 30 vs. Mount Pleasant, state semifinal, March 12, 2015 | https://thedialogarchive.org/youth/divincenzo-scores-30-to-help-send-salesianum-back-to-boys-hoops-final/ |
| Points | Brian O'Neill | 30 vs. Middletown, state tournament, February 28, 2014 | https://thedialogarchive.org/youth/sals-hold-off-pesky-middletown-66-55-to-advance-to-quarterfinals/ |
| Points | Donte DiVincenzo | 28 vs. St. Vincent-St. Mary (OH), December 28, 2014 | https://thedialogarchive.org/youth/ohio-powerhouse-too-much-for-salesianum-at-slam-dunk/ |
| Points | Justin Molen | 28 vs. William Penn, January 22, 2022 | https://thedialog.org/local-sports/justin-molen-scores-28-as-salesianum-nets-mild-hoops-upset-over-william-penn-photo-gallery/ |
| Points | Justin Molen | 27 vs. Delaware Military, February 2022 | https://thedialog.org/local-sports/salesianum-basketball-wins-going-away-against-delaware-military-photo-gallery/ |
| Points | Donte DiVincenzo | 27 vs. Constitution (PA), January 20, 2014 | https://thedialogarchive.org/youth/17145/ |
| Points | Rasheen Caulk | 25 vs. Bullis (MD), December 2019 | https://thedialog.org/local-sports/rodney-rice-leads-fourth-quarter-comeback-as-bullis-school-pushes-past-salesianum/ |
| Points | Ethan Hinds | 24 vs. Tatnall, state quarterfinal, March 9, 2021 | https://thedialog.org/local-sports/ethan-hinds-scores-24-to-lead-salesianum-past-tatnall-into-diaa-basketball-semifinal-round/ |
| Points | Kareem Thomas | 24 vs. St. Elizabeth, state semifinal, March 7, 2024 | https://thedialog.org/local-sports/salesianum-school-earns-bid-to-third-straight-diaa-boys-basketball-championship-game-photo-gallery/ |
| Points, freshman debut | Tariq Ingraham | 21 with 17 rebounds, December 4, 2015 | https://thedialogarchive.org/youth/sals-hope-new-basketball-faces-point-team-in-a-familiar-direction/ |
| Points in a quarter | Paul Brown | 16 in the first quarter vs. Concord, February 21, 2017 | https://thedialogarchive.org/featured/sals-repel-raiders-furious-comeback-wrap-up-regular-season-at-15-5/ |
| Rebounds | Brian O'Neill | 18 vs. Sanford, January 28, 2014 | https://thedialogarchive.org/youth/oneill-boosts-salesianum-to-hoops-win-over-top-ranked-sanford/ |
| Three-pointers | Brett O'Hara | 7 (21 points) vs. St. Elizabeth, February 2022 | https://thedialog.org/local-sports/salesianum-dials-in-makes-15-three-pointers-in-victory-over-st-elizabeth-photo-gallery/ |
| Three-pointers, team | Salesianum | 15 vs. St. Elizabeth, February 2022 | https://thedialog.org/local-sports/salesianum-dials-in-makes-15-three-pointers-in-victory-over-st-elizabeth-photo-gallery/ |
| Points and rebounds in a state final | Donte DiVincenzo | 23 and 13 vs. Polytech, March 14, 2015 | https://thedialogarchive.org/youth/sals-complete-basketball-playoff-run-with-improbable-state-title/ |
| Home winning streak, team | Salesianum | 29 games, February 2012 to January 23, 2015 | https://thedialogarchive.org/uncategorized/salesianum-wins-29th-straight-at-home-defeats-st-marks-36-27/ |
| Longest game | Salesianum | Five overtimes, 57-54 at St. Mark's, February 9, 2018 | https://thedialog.org/featured/jack-browns-three-lifts-salesianum-in-five-ot-marathon-at-st-marks/ |

**Program wins.** The school marked the January 23, 2001 win over Archmere as No. 1,150 (ARCHIVE: https://web.archive.org/web/20030225134325id_/http://www.salesianum.org/alumni/winter2000.htm ). See signature idea 6.

### 1,000-point scorers

| Player | Class or year | Points | Note | Source |
|---|---|---|---|---|
| Dan Stroud |  | 1363 | School scoring leader | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/, https://thedialogarchive.org/youth/divincenzo-scores-1000th-career-point-as-sals-ease-past-tatnall-64-37/ |
| Mike Thomas | 1974 | 1362 |  | https://thedialogarchive.org/our-diocese/archmeres-filliben-salesianums-thomas-to-be-inducted-into-basketball-hall/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Donte DiVincenzo | 2015 | 1335 | Reached 1,000 on January 13, 2015 against Tatnall, the sixth Salesianum player to do it | https://thedialogarchive.org/youth/divincenzo-scores-1000th-career-point-as-sals-ease-past-tatnall-64-37/, https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ |
| Gene Delle Donne | 2005 |  | Total not found | https://thedialogarchive.org/youth/divincenzo-scores-1000th-career-point-as-sals-ease-past-tatnall-64-37/ |
| Latrell Wright | 2026 |  | Reached 1,000 on January 31, 2026 against Sanford. The total includes two years at Conrad. | https://thedialog.org/local-sports/four-basketball-players-from-catholic-high-schools-in-diocese-of-wilmington-get-that-1000-point-feeling/ |

The Dialog counted six Salesianum players with 1,000 points when DiVincenzo got there in January 2015. Two of the six could not be named from an opened source. UNVERIFIED: Bruce Kelleher '57 is one of them, called the third Delaware player over 1,000 and the state's best player in 1956 and 1957 (Philadelphia Tribune search text; the page answered 429).

### Honors (82 rows)

| Award | Name | Year | Detail | Source |
|---|---|---|---|---|
| Retired number | Donte DiVincenzo (No. 5) | 2022 | Retired April 27, 2022, the first in school history | https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ |
| Retired number | The Quintus Five (No. 5, all sports) | 2026 | Retired from 2026-27 for the five students who integrated the school on November 14, 1950 | https://thedialog.org/featured/salesianum-school-celebrates-75th-anniversary-of-its-desegregation-with-last-surviving-pioneer/ |
| State player of the year | Brian O'Neill | 2014 |  | https://thedialogarchive.org/youth/oneill-hahn-earn-basketball-player-of-the-year-honors/ |
| State player of the year | Donte DiVincenzo | 2015 |  | https://thedialogarchive.org/youth/hahn-divincenzo-earn-player-of-the-year-honors-lead-all-state-hoops-teams/ |
| State player of the year | Justin Molen | 2022 |  | https://thedialog.org/local-sports/salesianum-senior-justin-molen-is-boys-basketball-player-of-year-leads-all-state-selections/ |
| Gatorade Delaware player of the year | Justin Molen | 2022 | Second Salesianum basketball player to win it | https://www.salesianum.org/news-detail?pk=1354769 |
| Player of the decade, 2010s | Donte DiVincenzo | 2020 | Delaware coaches and writers panel | https://thedialog.org/local-sports/donte-divincenzo-adrianna-hahn-named-delawares-best-high-school-basketball-players-for-the-2010s/ |
| All-decade second team, 2010s | Brian O'Neill | 2020 | Also all-defensive | https://thedialog.org/local-sports/donte-divincenzo-adrianna-hahn-named-delawares-best-high-school-basketball-players-for-the-2010s/ |
| Team of the decade, 2010s | 2013-14 Salesianum | 2020 |  | https://thedialog.org/local-sports/donte-divincenzo-adrianna-hahn-named-delawares-best-high-school-basketball-players-for-the-2010s/ |
| State tournament most outstanding player | Donte DiVincenzo | 2015 | 28 points a game over four games | https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ |
| State coach of the year | Rev. John Birkenheuer | 1954 |  | https://web.archive.org/web/20240719150622id_/https://desports.org/rev-john-birkenheuer/ |
| All-Catholic first team (Philadelphia Catholic League) | Lex Gillespie | 1923 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Jimmy Kerrigan | 1924 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Chisel Carey | 1925 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Bill Hallahan | 1926 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Tom Connell | 1927 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Fran Walsh | 1928 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Earl Leahy | 1929 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Joe O'Neill | 1929 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Earl Leahy | 1930 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Paul Horney | 1930 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | John Noonan | 1934 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Hilton Burns | 1935 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Rex Gardecki | 1936 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Rex Gardecki | 1937 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Jim Duncan | 1937 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Bill Wisniewski | 1940 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic first team (Philadelphia Catholic League) | Jerry Bowlus | 1943 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic second team (Philadelphia Catholic League) | Jack Welsh | 1941 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-Catholic second team (Philadelphia Catholic League) | Stan Krzysiak | 1944 |  | https://tedsilary.com/BBCLcoachAllCath20.htm |
| All-State | Pete Kelleher | 1951 |  | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1951/Page_1.html |
| All-State | Bernie Schneider | 1954 |  | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1954/Page_1.html |
| All-State | Don Hutton | 1954 |  | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1954/Page_1.html |
| All-State | Burt Sheing | 1954 |  | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1954/Page_1.html |
| All-State first team | Tommy Hall | 1958 |  | http://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1958/Page_66.html |
| All-State first team | Dave Sysko | 1960 |  | https://web.archive.org/web/2025id_/https://desports.org/dave-sysko/ |
| All-State second team | Donte DiVincenzo | 2013 |  | https://thedialogarchive.org/youth/hahn-divincenzo-earn-player-of-the-year-honors-lead-all-state-hoops-teams/ |
| All-State first team | Donte DiVincenzo | 2014 |  | https://thedialogarchive.org/youth/oneill-hahn-earn-basketball-player-of-the-year-honors/ |
| All-State first team | Brian O'Neill | 2014 |  | https://thedialogarchive.org/youth/oneill-hahn-earn-basketball-player-of-the-year-honors/ |
| All-State first team | Donte DiVincenzo | 2015 |  | https://thedialogarchive.org/youth/hahn-divincenzo-earn-player-of-the-year-honors-lead-all-state-hoops-teams/ |
| All-State honorable mention | Shane Clark | 2015 |  | https://thedialogarchive.org/youth/hahn-divincenzo-earn-player-of-the-year-honors-lead-all-state-hoops-teams/ |
| All-State honorable mention | Mike Kempski | 2017 |  | https://thedialogarchive.org/featured/lewis-is-girls-player-of-the-year-as-all-state-basketball-teams-named/ |
| All-State honorable mention | Paul Brown | 2018 |  | https://thedialog.org/youth/several-catholic-school-players-among-boys-all-state-selections/ |
| All-State honorable mention | Jack Brown | 2018 |  | https://thedialog.org/youth/several-catholic-school-players-among-boys-all-state-selections/ |
| All-State third team | Darnell Vaughan | 2019 |  | https://thedialog.org/local-sports/money-vaughan-lead-catholic-school-selections-on-boys-all-state-basketball/ |
| All-State honorable mention | Jack Brown | 2019 |  | https://thedialog.org/local-sports/money-vaughan-lead-catholic-school-selections-on-boys-all-state-basketball/ |
| All-State honorable mention | Rasheen Caulk | 2020 |  | https://thedialog.org/local-sports/st-elizabeth-high-school-senior-nasir-brown-leads-catholic-selections-on-boys-all-state-basketball/ |
| All-State first team | Rasheen Caulk | 2021 |  | https://thedialog.org/local-sports/naia-pulliam-rasheen-caulk-lead-catholic-school-all-state-basketball-honorees-photo-gallery/ |
| All-State third team | Ethan Hinds | 2021 |  | https://thedialog.org/local-sports/naia-pulliam-rasheen-caulk-lead-catholic-school-all-state-basketball-honorees-photo-gallery/ |
| All-State honorable mention | Justin Molen | 2021 |  | https://thedialog.org/local-sports/naia-pulliam-rasheen-caulk-lead-catholic-school-all-state-basketball-honorees-photo-gallery/ |
| All-State first team | Justin Molen | 2022 |  | https://thedialog.org/local-sports/salesianum-senior-justin-molen-is-boys-basketball-player-of-year-leads-all-state-selections/ |
| All-State second team | Isaiah Hynson | 2022 |  | https://thedialog.org/local-sports/salesianum-senior-justin-molen-is-boys-basketball-player-of-year-leads-all-state-selections/ |
| All-State second team | Isaiah Hynson | 2023 |  | https://thedialog.org/local-sports/salesianum-junior-isaiah-hynson-adds-second-team-all-state-to-basketball-accolades/ |
| All-State honorable mention | Justin Hinds | 2023 |  | https://thedialog.org/local-sports/salesianum-junior-isaiah-hynson-adds-second-team-all-state-to-basketball-accolades/ |
| All-State honorable mention | Kareem Thomas | 2023 |  | https://thedialog.org/local-sports/salesianum-junior-isaiah-hynson-adds-second-team-all-state-to-basketball-accolades/ |
| All-State first team | Kareem Thomas | 2024 |  | https://thedialog.org/local-sports/aiden-tobiason-of-st-elizabeth-high-school-named-boys-basketball-player-of-the-year-headlines-all-state-teams/ |
| All-State second team | Justin Hinds | 2024 |  | https://thedialog.org/local-sports/aiden-tobiason-of-st-elizabeth-high-school-named-boys-basketball-player-of-the-year-headlines-all-state-teams/ |
| All-State second team | Isaiah Hynson | 2024 |  | https://thedialog.org/local-sports/aiden-tobiason-of-st-elizabeth-high-school-named-boys-basketball-player-of-the-year-headlines-all-state-teams/ |
| All-State second team | R.J. Johnson | 2025 |  | https://thedialog.org/local-sports/st-elizabeth-high-school-senior-kenny-hunter-jr-leads-catholic-school-all-state-boys-basketball-selections-photo-gallery/ |
| All-State honorable mention | Latrell Wright | 2025 |  | https://thedialog.org/local-sports/st-elizabeth-high-school-senior-kenny-hunter-jr-leads-catholic-school-all-state-boys-basketball-selections-photo-gallery/ |
| All-State second team | Latrell Wright | 2026 |  | https://thedialog.org/local-sports/two-boys-players-from-catholic-high-schools-in-diocese-of-wilmington-named-to-all-state-teams/ |
| All-State, two times (years not given) | Mike Thomas | 1974 |  | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| All-Catholic first team (Delaware) | Frank McCusker | 2012 |  | https://thedialogarchive.org/youth/boys-all-catholic-basketball-teams-named/ |
| All-Catholic first team (Delaware) | Dylan Miller | 2012 |  | https://thedialogarchive.org/youth/boys-all-catholic-basketball-teams-named/ |
| All-Catholic second team (Delaware) | Chris Augustonywicz | 2012 |  | https://thedialogarchive.org/youth/boys-all-catholic-basketball-teams-named/ |
| All-Catholic second team (Delaware) | Nick Perugino | 2012 |  | https://thedialogarchive.org/youth/boys-all-catholic-basketball-teams-named/ |
| All-Catholic second team (Delaware) | Jeray Willis | 2012 |  | https://thedialogarchive.org/youth/boys-all-catholic-basketball-teams-named/ |
| All-Catholic first team (Delaware) | Paul Brown | 2018 |  | https://thedialog.org/youth/boys-all-catholic-basketball-teams-announced/ |
| All-Catholic first team (Delaware) | Jack Brown | 2018 |  | https://thedialog.org/youth/boys-all-catholic-basketball-teams-announced/ |
| All-Catholic second team (Delaware) | Darnell Vaughan | 2018 |  | https://thedialog.org/youth/boys-all-catholic-basketball-teams-announced/ |
| All-Catholic second team (Delaware) | Mike Wallace | 2018 |  | https://thedialog.org/youth/boys-all-catholic-basketball-teams-announced/ |
| Salesianum Alumni Hall of Fame | Mike McCall | 2016 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Tommy Hall | 2010 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Mike Gallagher | 2014 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Rev. John Birkenheuer | 2014 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Rex Gardecki | 2022 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Jim Hagan | 2022 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Bruce Kelleher | 2022 |  | https://www.salesianum.org/list-detail?pk=219602 |
| Salesianum Alumni Hall of Fame | Dave Sysko | 2024 |  | https://www.salesianum.org/list-detail?pk=219602 |
| All-State (basketball, year not given) | Gene Delle Donne |  | Also all-conference | https://goblueraiders.com/sports/football/roster/gene-delle-donne/3571 |
| Salesianum Alumni Hall of Fame | Charles Noonan | 2004 | Class of 1934 | https://web.archive.org/web/20040911062015id_/http://www.salesianum.org/alumni/Hall2004.htm |
| Salesianum Alumni Hall of Fame | James P. McFadden | 2006 | Class of 1946, for service | https://web.archive.org/web/20140927102552id_/http://salesianum.org/alumni/hall-of-fame/ |

## 8. Alumni

| Name | Class | Level | College | Pro teams | Now playing | Notes | Source |
|---|---|---|---|---|---|---|---|
| Donte DiVincenzo | 2015 | NBA | Villanova | Milwaukee Bucks, Sacramento Kings, Golden State Warriors, New York Knicks, Minnesota Timberwolves | yes | Two NCAA titles at Villanova (2016, 2018), 31 points and Most Outstanding Player in the 2018 title game. No. 17 pick in the 2018 draft. NBA champion with Milwaukee in 2021. 2025-26: 82 games, 12.2 points, 4.1 rebounds, 3.8 assists. Career through 2025-26: 498 games, 5,469 points, 761 threes. Set the Knicks season record with 283 threes. No 2026-27 stats were posted when checked. | https://www.basketball-reference.com/players/d/divindo01.html, https://en.wikipedia.org/wiki/Donte_DiVincenzo, https://villanova.com/sports/mens-basketball/roster/donte-divincenzo/396 |
| Rex Gardecki | 1938 | Pro (1940s) | Pennsylvania Military College | Dayton Acme Aviators |  | High school All-American and two-time first team All-Catholic. Runner-up at the 1945 World Professional Basketball Tournament. Delaware Basketball Hall of Fame class of 2024. | https://www.witn22.org/2025/02/05/delaware-basketball-hall-of-fame-2024-inductees/, https://web.archive.org/web/20250214104734id_/https://townsquaredelaware.com/salesianum-school-hall-of-fame-inductees/, https://tedsilary.com/BBCLcoachAllCath20.htm |
| Fran Walsh | 1928 | Pro (Eastern League, 1929) | La Salle; Alabama | Wilmington (Eastern League) |  | First team All-Catholic in 1928. Later went 21-3 as Salesianum coach in 1934-35. Delaware Sports Hall of Fame 1991. | https://web.archive.org/web/20240420072002id_/https://desports.org/franny-walsh/, https://tedsilary.com/BBCLcoachAllCath20.htm |
| Kareem Thomas | 2024 | D1 | Seton Hall (2026-27); Dartmouth before |  | yes | Guard, 6-5, No. 2. 13 games, 3.1 points a game through December 23, 2026. 10 points and 6 rebounds against UNC Greensboro on December 15. Transferred from Dartmouth. | https://shupirates.com/sports/mens-basketball/roster/kareem-thomas/8011, https://www.espn.com/mens-college-basketball/player/_/id/5241721/kareem-thomas |
| Justin Hinds | 2024 | D1 | Air Force |  | yes | Guard, 6-5, No. 15. 13 games, 3.7 points and 2.5 rebounds a game through December 21, 2026. 8 points and 6 rebounds against Navy on December 6. | https://goairforcefalcons.com/sports/mens-basketball/roster/justin-hinds/27551, https://www.espn.com/mens-college-basketball/player/_/id/5313897/justin-hinds |
| Brandon Baffone Jr. | 2023 | D1 | Delaware |  | yes | Guard, 6-1, No. 4. Son of Brandon Baffone '93, whose basket won the 1993 state semifinal. On the 2023 state championship team. 3 games this season through December 5, 2026. | https://bluehens.com/sports/mens-basketball/roster/brandon-baffone/30939, https://www.espn.com/mens-college-basketball/player/_/id/5181545/brandon-baffone, https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/ |
| Justin Molen | 2022 | D3 | WPI |  | yes | Forward, 6-7, No. 0. 8 games, 11.8 points, 7.4 rebounds and 4.4 assists a game in 2026-27, with 14 rebounds at Lasell on December 16. NEWMAC player of the year in 2025-26 at 14.8 points and 7.0 rebounds a game. D3hoops.com preseason third team All-American and Academic All-American, third team, both in 2026. State and Gatorade player of the year in 2022. | https://athletics.wpi.edu/sports/mens-basketball/roster/justin-molen/12096, https://athletics.wpi.edu/sports/mens-basketball/stats/2026-27, https://www.salesianum.org/news-detail?pk=1354769, https://athletics.wpi.edu/news/2026/10/28/mens-basketballs-molen-earns-d3hoops-com-preseason-third-team-all-america-honors.aspx, https://athletics.wpi.edu/news/2026/4/14/mens-basketball-mens-basketballs-molen-tabbed-csc-academic-all-america-third-team-selection.aspx |
| Mark Brown | 2026 | D3 | Gettysburg |  | yes | Forward, 6-8, No. 25. 8 games, 2.1 points a game. | https://gettysburgsports.com/sports/mens-basketball/roster, https://gettysburgsports.com/sports/mens-basketball/stats/2026-27 |
| Kevin Coleman Jr. | 2026 | D3 | Montclair State |  | yes | Guard, 6-2, No. 12. 3 games, 2.0 points a game. | https://montclairathletics.com/sports/mens-basketball/roster, https://montclairathletics.com/sports/mens-basketball/stats/2026-27 |
| Dominic Downs | 2026 | D3 | McDaniel |  | yes | Guard and forward, 6-4, No. 20. 8 games, 2 starts, 3.9 points a game. | https://mcdanielathletics.com/sports/mens-basketball/roster, https://mcdanielathletics.com/sports/mens-basketball/stats/2026-27 |
| Latrell Wright | 2026 | JUCO | Harcum |  | yes | Guard. Second team All-State in 2026 and a 1,000-point scorer. No stat line could be read; the college site and the box score sites refuse readers. | https://byucougars.com/sports/mens-basketball/roster/player/robert-wright-iii, https://thedialog.org/local-sports/two-boys-players-from-catholic-high-schools-in-diocese-of-wilmington-named-to-all-state-teams/ |
| Mike Thomas | 1974 | D1 | Saint Joseph's |  |  | Forward, 6-6. 99 games and 1,029 points from 1974 to 1978. Two-time All-State, 1,362 points at Salesianum. Saint Joseph's Basketball Hall of Fame; inducted in the Delaware Basketball Hall of Fame class announced in January 2015. | https://www.sports-reference.com/cbb/players/mike-thomas-5.html, https://thedialogarchive.org/our-diocese/archmeres-filliben-salesianums-thomas-to-be-inducted-into-basketball-hall/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Charles Noonan | 1934 | D1 (1930s) | Villanova |  |  | First team All-Catholic in 1934, listed there as John Noonan. Started for Villanova as a sophomore. Landed at Omaha Beach on D-Day and received the Bronze Star. Salesianum Alumni Hall of Fame 2004. | https://web.archive.org/web/20040911062015id_/http://www.salesianum.org/alumni/Hall2004.htm, https://tedsilary.com/BBCLcoachAllCath20.htm |
| Dave Sysko | 1960 | D1 | Delaware |  |  | 1,269 points and 630 rebounds for the Blue Hens. Scored 45 against Lafayette and averaged 23.9 in 1963-64. Honorable mention All-American. Attended camp with the Baltimore Bullets in 1967. | https://web.archive.org/web/2025id_/https://desports.org/dave-sysko/ |
| Bruce Kelleher | 1957 | D1 | Maryland |  |  | Guard, 6-2. 68 games and 854 points for the Terrapins from 1959-60 to 1961-62 (12.6 a game). Salesianum Alumni Hall of Fame 2022. | https://www.sports-reference.com/cbb/players/bruce-kelleher-1.html, https://www.salesianum.org/list-detail?pk=219602 |
| Tracy Peal |  | D1 | Penn State; Delaware |  |  | Guard, 6-4. 94 college games and 504 points, 1979-80 to 1983-84. Named among the program's greats at its centennial. | https://bluehens.com/sports/mens-basketball/roster/tracy-peal/10324, https://www.sports-reference.com/cbb/players/tracy-peal-1.html, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| Taylor Trevisan | 2009 | D1 / D2 | Saint Joseph's; Chestnut Hill |  |  | Now the Salesianum head coach. 14.5 points and 6.3 rebounds a game at Chestnut Hill in 2013-14. | https://griffinathletics.com/sports/mens-basketball/roster/taylor-trevisan/1515, https://sjuhawks.com/news/2013/1/22/208721432.aspx |
| Ethan Hinds | 2021 | D3 | Catholic University |  |  | Guard, 6-3. Played four seasons, 2021-22 to 2024-25. As a senior: 27 games, 3.2 points and 2.3 rebounds, with 8 points and 6 rebounds in a Sweet 16 win over Roanoke. Third team All-State at Salesianum in 2021. | https://catholicathletics.com/sports/mens-basketball/roster/ethan-hinds/8876, https://thedialog.org/local-sports/naia-pulliam-rasheen-caulk-lead-catholic-school-all-state-basketball-honorees-photo-gallery/ |
| Dan Stroud |  | D3 | Gwynedd Mercy |  |  | Salesianum's all-time scoring leader (1,363). Played for Gwynedd Mercy from 2000 to 2003 and later coached on the 2023 state championship staff. | https://gwyneddathletics.com/sports/mens-basketball/roster/dan-stroud/652, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/, https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/ |
| Lou DiMascio |  | Coach |  |  |  | Two-sport star at Salesianum who coached Ursuline to two state titles. Delaware Basketball Hall of Fame class of 2024. | https://www.witn22.org/2025/02/05/delaware-basketball-hall-of-fame-2024-inductees/ |
| Brian O'Neill | 2014 | NFL (football) | Pittsburgh (football) | Minnesota Vikings | yes | 2014 state player of the year in basketball. Two-time Pro Bowl right tackle and Delaware athlete of the year for 2024. | https://thedialogarchive.org/youth/oneill-hahn-earn-basketball-player-of-the-year-honors/, https://thedialog.org/our-diocese/salesianum-school-graduate-brian-oneill-named-delaware-sportswriters-and-broadcasters-association-athlete-of-the-year-for-2024/ |
| Tommy Hall | 1958 | NFL (football) | Minnesota (football) | Detroit Lions, Minnesota Vikings, New Orleans Saints |  | First team All-State in basketball and captain of the 1958 city champions. | https://web.archive.org/web/2025id_/https://desports.org/tom-hall/, http://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1958/Page_66.html |
| Kevin Reilly | 1969 | NFL (football) | Villanova (football) | Philadelphia Eagles, New England Patriots |  | Co-captain of the Salesianum basketball team. Emcee of the program's 2012 centennial dinner. | https://web.archive.org/web/20240413052945id_/https://desports.org/kevin-reilly/, https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |

Not carried in data.json: Brett O'Hara '22 (Case Western commitment, not on its 2026-27 roster), Nick Haggerty '25 (played for Immaculata in 2025-26, not on its 2026-27 roster; the school also prints Haggarty), R.J. Johnson '25 (signed to play football at Rutgers). No college was found for Isaiah Hynson '24. UNVERIFIED: Latrell Wright's Harcum games (8 points, 7 assists and 4 steals on November 7; 9 assists on November 15), search text only. Tracy Peal's class year was not found.

## 9. This season

**4-2** through December 20, 2026; No. 1 in the MaxPreps Delaware computer ranking, updated December 24, 2026. Next: December 30, 1:30 PM vs. La Salle College HS, home. Four duplicate or impossible MaxPreps listings were removed after reading the opponents' pages; the rest that clash say confirm. Get the school's own schedule before printing dates.

| Date | Time | Opponent | Site | Result | Note |
|---|---|---|---|---|---|
| 2026-12-01 | 7:30 PM | Germantown Academy (PA) | home | W 76-65 | First Salesianum game with a shot clock |
| 2026-12-09 | 6:00 PM | Tatnall | away | W 55-51 | Overtime. Down 13 after one quarter |
| 2026-12-11 | 7:30 PM | St. Elizabeth | home | W 88-45 | MaxPreps lists 88-46 |
| 2026-12-18 | 3:00 PM | Episcopal (VA) | neutral | L 56-72 |  |
| 2026-12-19 | 11:00 AM | Potomac School (VA) | neutral | L 66-80 |  |
| 2026-12-20 | 10:00 AM | Benedictine (VA) | neutral | W 61-56 |  |
| 2026-12-30 | 1:30 PM | La Salle College HS (PA) | home |  | Matches the opponent's MaxPreps page |
| 2027-01-08 | 7:30 PM | Caravel | away |  | Confirm. Both teams' MaxPreps pages list January 8 at 7:30 PM and January 9 at 2:00 PM; league |
| 2027-01-10 | 12:00 PM | Woodbury (NJ) | away |  | MaxPreps shows it as away; may be a showcase |
| 2027-01-12 | 7:30 PM | Middletown | home |  | Matches the opponent's MaxPreps page |
| 2027-01-17 | 1:00 PM | John Carroll (MD) | away |  | Confirm. Same day as the Phelps game, and John Carroll lists another opponent at this time |
| 2027-01-17 | 5:30 PM | Phelps (PA) | away |  | Confirm. Also listed at 1:00 PM |
| 2027-01-21 | 4:45 PM | Howard | away |  | Matches the opponent's MaxPreps page |
| 2027-01-23 | 11:30 AM | Grayson (GA) |  |  | Site not known; both schools list it as a road or neutral game. Probably an event |
| 2027-01-29 | 7:30 PM | William Penn | home |  | Confirm. MaxPreps also lists February 19, the same time as the St. Mark's game |
| 2027-02-06 | 5:30 PM | Sanford | neutral, Bob Carpenter Center, Newark, DE |  | The MaxPreps page also carries a January 30 listing; the event moved to February 5 and 6, 2027 |
| 2027-02-10 | 6:00 PM | Odessa | away |  | MaxPreps also carries a February 24 listing with no time |
| 2027-02-12 | 7:30 PM | Conrad | home |  |  |
| 2027-02-19 | 7:30 PM | St. Mark's | home |  | Confirm. MaxPreps also lists February 5 at 7:15 PM, but St. Mark's plays Newark Charter that night at the SL24 event; league |
| 2027-02-23 | 7:00 PM | Wilmington Friends | away |  |  |

### Roster

All 19 names and class years come from the school's own 2026-27 varsity page, read December 25, 2026. Numbers, positions and heights come from MaxPreps, which has only nine of the 19 and lists class years one year behind. Ask the school for the other ten numbers. Page: https://www.salesianum.org/team-detail?Team=306202

| No. | Name | Class | Graduates | Pos | Ht | Note |
|---|---|---|---|---|---|---|
| 2 | Braelin Sosa | So. | 2029 | PG, SG | 6-1 |  |
| 3 | Benji Thomas | Jr. | 2028 | PG |  | Benjamin on the school roster |
| 4 | Connor Meko | Sr. | 2027 | SG | 6-4 |  |
| 14 | Zayden Cammile Murray | Sr. | 2027 | SF |  | The Dialog also prints Cammille |
| 15 | Brady Esser | Jr. | 2028 | PG |  |  |
| 20 | Dane Johnson | Jr. | 2028 | SF |  |  |
| 23 | Zion Rothwell | So. | 2029 | SF | 6-5 |  |
| 24 | Jacob Merced | Sr. | 2027 | PF |  |  |
| 25 | Kai Abplanalp | Jr. | 2028 | SF | 6-5 |  |
|  | Iyon Barber | So. | 2029 |  |  | Number, position and height not listed |
|  | Nolan Degnan | So. | 2029 |  |  | Number, position and height not listed |
|  | Brady Denhof | Fr. | 2030 |  |  | Number, position and height not listed |
|  | Adam Dodia | Sr. | 2027 |  |  | Number, position and height not listed |
|  | Kaleo Enos | So. | 2029 |  |  | Number, position and height not listed |
|  | Patrick Flanagan | Jr. | 2028 |  |  | Number, position and height not listed |
|  | Omari Hurtt-Odom | Jr. | 2028 |  |  | Number, position and height not listed |
|  | Michael Lyons | So. | 2029 |  |  | Number, position and height not listed |
|  | Bowe Reilly | Jr. | 2028 |  |  | Number, position and height not listed |
|  | Travis Treacy | Sr. | 2027 |  |  | Number, position and height not listed |

### Player statistics

All nine MaxPreps player pages and the SI Scorebook team page were opened on December 25, 2026. None had statistics for any player in any season. The point totals here come from The Dialog's game stories: three of this season's six games were covered. No published point totals were found for Connor Meko, Brady Esser, Dane Johnson or Jacob Merced.

| Player | Season | Game | Result | Points |
|---|---|---|---|---|
| Braelin Sosa | 2026-27 | 2026-12-01 Germantown Academy (PA) | W 76-65 | 18 |
| Braelin Sosa | 2026-27 | 2026-12-11 St. Elizabeth | W 88-45 | 14 |
| Benji Thomas | 2026-27 | 2026-12-01 Germantown Academy (PA) | W 76-65 | 13 |
| Benji Thomas | 2026-27 | 2026-12-09 Tatnall | W 55-51 OT | 16 |
| Kai Abplanalp | 2026-27 | 2026-12-01 Germantown Academy (PA) | W 76-65 | 10 |
| Kai Abplanalp | 2026-27 | 2026-12-09 Tatnall | W 55-51 OT | 11 |
| Zion Rothwell | 2026-27 | 2026-12-11 St. Elizabeth | W 88-45 | 16 |
| Zayden Cammile Murray | 2026-27 | 2026-12-11 St. Elizabeth | W 88-45 | 11 |
| Braelin Sosa | 2025-26 | 2025-12-11 Wilmington Friends | W 76-38 | 12 |
| Braelin Sosa | 2025-26 | 2026-02-06 St. Mark's | W 65-59 | 11 |
| Zion Rothwell | 2025-26 | 2025-12-29 Potomac School (VA) | W 60-55 | 6 |

### Last season, 2025-26: 13-10

| Date | Opponent | Site | Result | Event |
|---|---|---|---|---|
| 2025-12-03 | Tatnall |  | L 56-58 |  |
| 2025-12-05 | Unionville (PA) | away | W 57-36 |  |
| 2025-12-11 | Wilmington Friends |  | W 76-38 | Silent Night |
| 2025-12-13 | Riverdale Baptist (MD) |  | L 69-93 |  |
| 2025-12-19 | La Salle College HS | neutral | L 52-55 | At the Palestra |
| 2025-12-20 | Penn Charter |  | W 67-63 |  |
| 2025-12-23 | William Penn | neutral | L 48-49 | At Xfinity Mobile Arena |
| 2025-12-27 | Camden | away | W 58-46 |  |
| 2025-12-29 | Potomac School (VA) | neutral | W 60-55 | Governors Challenge |
| 2025-12-30 | Varina (VA) | neutral | L 70-75 | Governors Challenge, 2OT |
| 2026-01-06 | Malvern Prep | away | L 55-71 |  |
| 2026-01-09 | Caravel |  | W 80-71 |  |
| 2026-01-11 | Bonner-Prendergast |  | L 66-80 |  |
| 2026-01-13 | Middletown | away | W 61-46 |  |
| 2026-01-16 | Odessa |  | W 61-36 |  |
| 2026-01-23 | Howard |  | L 69-77 | OT |
| 2026-01-31 | Sanford | neutral | W 72-46 | SL24 Classic, Chase Fieldhouse |
| 2026-02-06 | St. Mark's | away | W 65-59 |  |
| 2026-02-08 | St. Elizabeth | away | W 58-54 |  |
| 2026-02-13 | Conrad | away | L 61-64 |  |
| 2026-02-25 | Woodbridge |  | W 63-52 | State tournament |
| 2026-03-05 | Seaford | away | W 53-37 | State tournament |
| 2026-03-07 | William Penn | away | L 49-59 | State quarterfinal |

Game lists for 1999-00 to 2002-03 (complete), 2003-04 (23 of 25), 2004-05 (through February 1), 2013-14, 2014-15, 2022-23 (22 of 24), 2023-24 and 2024-25 are in data.json. So are the school's rosters for 2021-22 to 2025-26 (names and graduating years) and MaxPreps rosters for the 2014 and 2015 title teams.

## 10. Moments (33)

| Date | Title | What happened | Source |
|---|---|---|---|
| 1920-02-09 | Forty against Dover | Stan Rzcyek scores 40 points in a single game. The school still called it the most by one Salesianum player 95 years later. | https://web.archive.org/web/20080704172330id_/http://www.salesianum.org/current-students/athletics/winter/basketball.asp, https://web.archive.org/web/20151207215712id_/http://www.salesianum.org/athletics/winter-sports/basketball/ |
| 1923 | One point short | A 9-1 season ends in a 22-21 loss to St. Joseph's Prep in the Catholic League title game at Auditorium Hall in Wilmington. Lex Gillespie scores 15. | https://tedsilary.com/BBCLtitlegames.htm |
| 1937 | The first final at the Palestra | Game 3 of the Catholic League championship against La Salle draws 6,000 to the Palestra. La Salle wins 29-25. The school calls it the first recorded Catholic League final played there. | https://tedsilary.com/BBCLtitlegames.htm, https://thedialog.org/featured/salesianum-school-basketball-makes-memories-at-philadelphia-arenas-photo-gallery/ |
| 1950-11-14 | The Quintus Five | Five students make Salesianum the first Delaware school to integrate by choice. The school retired No. 5 in every sport in their honor starting in 2026-27. | https://thedialog.org/featured/salesianum-school-celebrates-75th-anniversary-of-its-desegregation-with-last-surviving-pioneer/, https://www.salesianum.org/about/history |
| 1954 | Three All-Staters in one lineup | Bernie Schneider, Don Hutton and Burt Sheing all make All-State as the Sals go 16-3 and win the city and county titles. | https://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1954/Page_1.html |
| 1958 | Beat everybody in the city | The first team at 18th and Broom goes 20-5 and is named mythical city champion. Captain Tommy Hall later plays eight years in the NFL. | http://www.e-yearbook.com/yearbooks/Salesianum_School_Salesian_Yearbook/1958/Page_66.html, https://web.archive.org/web/2025id_/https://desports.org/tom-hall/ |
| 1960 | 21-2 | Dave Sysko leads Jim Hagan's team to a 21-2 season and makes first team All-State. | https://web.archive.org/web/2025id_/https://desports.org/dave-sysko/ |
| 1975 | First trip to the state final | An underdog group with future coach Mike LaPenta reaches the DIAA championship game and loses to unbeaten Cape Henlopen. | https://baytobaynews.com/stories/from-the-sports-editor-75-vikings-were-best-all-time,21343, https://web.archive.org/web/20250830141339id_/https://education.delaware.gov/diaa/wp-content/uploads/sites/2/2025/06/PastChampions-Basketball-Boys.pdf, https://thedialogarchive.org/youth/oneill-former-sals-reflect-on-basketball-championship/ |
| 1993 | Baffone's basket at the Bob | Brandon Baffone hits the winner in the first high school game played at the Bob Carpenter Center and sends the Sals to the state final. | https://thedialogarchive.org/featured/dialog-web-exclusive-sals-b-ball-coach-steps-down-vice-principal-stays/, https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/ |
| 2001-01-23 | Win No. 1,150 | A 68-39 home win over Archmere is the 1,150th in program history, by the school's own count. | https://web.archive.org/web/20030225134325id_/http://www.salesianum.org/alumni/winter2000.htm |
| 2004-03-08 | 22-21 | The Sals beat St. Mark's by a point in the state tournament, the lowest winning score in this file, on their way to the final. | https://web.archive.org/web/20040815025731id_/http://www.salesianum.org/alumni/Basketball%20sked.htm |
| 2012-01-09 | One hundred seasons | The program marks its centennial with a dinner in Birkenheuer Gymnasium. Temple coach Fran Dunphy is the speaker and Mike Gallagher, in his last season, is honored. | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |
| 2014-01-28 | Down goes No. 1 | Brian O'Neill pulls down 18 rebounds in a 62-49 win over top-ranked Sanford. | https://thedialogarchive.org/youth/oneill-boosts-salesianum-to-hoops-win-over-top-ranked-sanford/ |
| 2014-03-08 | Champions at last | Donte DiVincenzo has 18 points and 11 rebounds, 10 of the points in the fourth quarter, and the Sals beat St. Georges 50-45 for the first official state title in basketball. | https://thedialogarchive.org/featured/divincenzos-big-fourth-quarter-leads-sals-to-first-state-basketball-crown/ |
| 2015-01-13 | DiVincenzo reaches 1,000 | A 25-point night against Tatnall makes him the sixth Salesianum player with 1,000 points. Two of the first five, Dan Stroud and Gene Delle Donne, meet him on the floor. | https://thedialogarchive.org/youth/divincenzo-scores-1000th-career-point-as-sals-ease-past-tatnall-64-37/ |
| 2015-01-23 | 29 straight at home | A 36-27 win over St. Mark's extends a home streak that began in February 2012. | https://thedialogarchive.org/uncategorized/salesianum-wins-29th-straight-at-home-defeats-st-marks-36-27/ |
| 2015-03-14 | Back to back from the No. 6 seed | After a 10-10 regular season the Sals win four tournament games and beat Polytech 52-45. DiVincenzo finishes with 23 points and 13 rebounds. | https://thedialogarchive.org/youth/sals-complete-basketball-playoff-run-with-improbable-state-title/ |
| 2015-12-18 | Freshmen make the noise | Freshmen score 41 points in a sold-out 63-51 Silent Night win over Malvern Prep. | https://thedialogarchive.org/youth/on-salesianums-silent-night-freshman-make-noise-in-win-over-malvern/ |
| 2017-02-21 | 16 in a quarter | Paul Brown scores 16 points in the first quarter of a 62-51 win over Concord. | https://thedialogarchive.org/featured/sals-repel-raiders-furious-comeback-wrap-up-regular-season-at-15-5/ |
| 2018-02-09 | Five overtimes | Jack Brown's three wins it 57-54 at St. Mark's in the fifth overtime. | https://thedialog.org/featured/jack-browns-three-lifts-salesianum-in-five-ot-marathon-at-st-marks/ |
| 2021-02-23 | Sanford, finally | A 38-35 win is the first over Sanford since 2014. | https://thedialog.org/local-sports/salesianum-defense-rebounding-key-win-vs-sanford-first-over-warriors-since-2014/ |
| 2022-02-15 | Fifteen threes | The Sals make 15 three-pointers against St. Elizabeth. Brett O'Hara makes seven of them. | https://thedialog.org/local-sports/salesianum-dials-in-makes-15-three-pointers-in-victory-over-st-elizabeth-photo-gallery/ |
| 2022-03-05 | Molen from the wing | Justin Molen's three with 42 seconds left in overtime pushes the top seed past Dover 55-51 in the state quarterfinals. | https://thedialog.org/local-sports/salesianum-needs-overtime-but-advances-to-diaa-basketball-boys-semifinal-photo-gallery/ |
| 2022-04-27 | No. 5 goes up | DiVincenzo comes home and has his number retired, the first in school history. | https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ |
| 2023-03-09 | Hynson with 4.2 seconds left | Isaiah Hynson's floater beats top seed Middletown 51-49 in the state semifinal. | https://thedialog.org/local-sports/salesianum-wins-on-isaiah-hynson-bucket-advances-to-diaa-boys-basketball-final-photo-gallery/ |
| 2023-03-11 | Third state title | The No. 5 seed beats William Penn 48-44 in front of a sold-out Bob Carpenter Center. The title completes the first sweep of Delaware's boys winter state championships by one school. | https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/, https://www.salesianum.org/news-detail?pk=1427857 |
| 2024-03-09 | Three finals in a row | The Sals reach a third straight championship game and lose to Dover 56-53. | https://thedialog.org/local-sports/dover-high-school-upends-salesianum-school-for-first-diaa-boys-basketball-championship-photo-gallery/ |
| 2025-01-24 | Wright beats Middletown late | Latrell Wright's late basket gives the Sals a 69-68 win. | https://thedialog.org/local-sports/salesianum-school-basketball-stuns-middletown-high-school-on-late-latrell-wright-bucket-video-and-photo-gallery/ |
| 2025-12-19 | Back to the Palestra | The Sals and La Salle College High School meet again at the Palestra, 88 years after the 1937 final. La Salle wins 55-52. | https://thedialog.org/featured/salesianum-school-basketball-makes-memories-at-philadelphia-arenas-photo-gallery/ |
| 2026-01-31 | Wright joins the club | Latrell Wright scores his 1,000th career point in a 72-46 win over Sanford at Chase Fieldhouse. | https://thedialog.org/local-sports/four-basketball-players-from-catholic-high-schools-in-diocese-of-wilmington-get-that-1000-point-feeling/ |
| 2026-12-01 | The shot clock arrives | Salesianum plays Delaware's new 35-second clock for the first time and beats Germantown Academy 76-65. | https://thedialog.org/local-sports/salesianum-school-ushers-in-shot-clock-era-with-basketball-win-over-germantown-academy-photo-gallery/ |
| 2026-12-09 | Down 13, win in overtime | The Sals trail Tatnall 23-10 after a quarter and win 55-51 in overtime in front of an overflow crowd. | https://thedialog.org/local-sports/salesianum-school-completes-comeback-takes-basketball-showdown-with-tatnall-school-in-overtime-photo-gallery/ |
| 2026-12-11 | Silent Night, 88-45 | Twelve of 13 players score in the annual game where the students stay silent until the seventh point. | https://thedialog.org/local-sports/salesianum-school-offense-unstoppable-in-basketball-victory-over-st-elizabeth-high-school-photo-gallery/ |

## 11. Rivalries

| Opponent | Record in the games listed | Games listed | Label |
|---|---|---|---|
| St. Mark's | 33-6 in the games listed, 2006 to 2026 | 39 | Catholic Conference rival; The Dialog calls the meetings a holy war |
| St. Elizabeth | 25-16 in the games listed, 2005-06 to December 2026 | 41 | Wilmington Catholic neighbor |
| Sanford | 8-18 since 2005-06 on the MaxPreps all-time page | 8 selected | Private school power. The first pass printed 6-2 from selected wins; that is not the series |

These are counts of the games found since 2005-06, not all-time series records. Say so if printed. From the archived school pages, December 1999 to February 2005: St. Mark's 4-8, St. Elizabeth 8-4, Sanford 2-6 (listed game by game under `earlierGames`). Other MaxPreps all-time marks since 2005-06: Archmere 19-2, Howard 13-9, Sussex Tech 12-4, William Penn 10-12, Tatnall 10-5, Smyrna 10-6, Caravel 8-5, Dover 3-8, Malvern Prep 5-8, La Salle 1-2 ( https://www.maxpreps.com/de/wilmington/salesianum-sallies/basketball/schedule/all-time ).

## 12. Program business

- **Camps:** From the school's summer programs page, read December 25, 2026. The page does not print a year; the dates fit summer 2026 (Monday June 8, 2026), so they are most likely last summer's. Ask for the 2027 dates. Registration runs through the link on that page.

| Camp | Dates | Grades | Time | Price |
|---|---|---|---|---|
| Basketball Camp (coed) | June 8-11 | Grades 3-8 | 9 AM-3 PM | $300 |
| Biddy Basketball Camp (coed) | June 29-July 2 | Grades K-3 | 9 AM-12 PM | $200 |
| Elite Basketball Camp | June 29-July 2 | Grades 6-9 | 1-4 PM | $200 |
| Girls Basketball Camp: Skills and Drills | July 6-9 | Grades 4-8 | 9 AM-3 PM | $300 |
| Boys Basketball Camp | July 13-16 | Grades 4-6 | 9 AM-3 PM | $300 |
| Biddy Basketball Camp (coed) | August 3-6 | Grades K-2 | 9 AM-12 PM | $200 |
| Basketball Academy (boys) | August 10-13 | Grades 6-9 | 9 AM-12 PM | $225 |

Source: https://www.salesianum.org/summer-programs

- **Silent Night:** Annual home game before Christmas. Students dress up and stay silent until the Sals score their seventh point. Last held: December 11, 2026 vs. St. Elizabeth, 88-45. https://thedialog.org/local-sports/salesianum-school-offense-unstoppable-in-basketball-victory-over-st-elizabeth-high-school-photo-gallery/, https://thedialog.org/local-sports/salesianum-school-rolls-to-silent-night-basketball-win-over-wilmington-friends-school-photo-gallery/, https://www.salesianum.org/event-detail?pk=35179215
- **Salesianum Invitational Showcase:** Youth event begun in 1972 as the Grammar School Invitational Tournament and renamed in 2011 for William J. McGowan '71, longtime freshman basketball coach. Eight games of Delaware CYM and Pennsylvania CYO teams. Last held: December 6, 2025. https://www.salesianum.org/news-detail?pk=1601690
- **SL24 Memorial Classic:** Annual games for a mental health foundation, at Chase Fieldhouse through January 2026. Moves to the Bob Carpenter Center in Newark for three years from February 5 and 6, 2027. See the sensitive list before writing about it. Last held: January 31, 2026 vs. Sanford, 72-46. Next: February 6, 2027, 5:30 PM vs. Sanford. https://sports.yahoo.com/articles/sl24-basketball-classic-moving-bob-172150646.html
- **Boosters and sponsors:** No basketball booster club was found on any page opened. No basketball sponsors were found on any page opened.
- **Store:** Salesianum School Store, https://salesianumstore.com/
- **Tickets:** The school's Fan Zone page links a Salesianum School Box Office that sells basketball tickets online (HomeTown Ticketing, which refused a reader). State tournament tickets are on GoFan. https://www.salesianum.org/take-hold/involvement-and-activities/fan-zone , https://gofan.co/app/school/DIAA
- **Livestream:** WSAL, the student broadcast, on the school's YouTube channel https://www.youtube.com/channel/UCZmc7wDMh4D00-8V3GkaEMQ (linked from the Fan Zone page). NFHS Network also lists the school: https://www.nfhsnetwork.com/schools/salesianum-school-wilmington-de/basketball
- **Social:** Instagram @salesianumhoops, X @SalesianumHoops, from the lead record, not opened.

## 13. Press (27, headlines and links only)

| Date | Outlet | Headline | Link |
|---|---|---|---|
| 2026-12-12 | The Dialog | Salesianum School offense unstoppable in basketball victory over St. Elizabeth High School: Photo gallery | https://thedialog.org/local-sports/salesianum-school-offense-unstoppable-in-basketball-victory-over-st-elizabeth-high-school-photo-gallery/ |
| 2026-12-10 | The Dialog | Salesianum School completes comeback, takes basketball showdown with Tatnall School in overtime: Photo gallery | https://thedialog.org/local-sports/salesianum-school-completes-comeback-takes-basketball-showdown-with-tatnall-school-in-overtime-photo-gallery/ |
| 2026-12-02 | The Dialog | Salesianum School ushers in shot clock era with basketball win over Germantown Academy: Photo gallery | https://thedialog.org/local-sports/salesianum-school-ushers-in-shot-clock-era-with-basketball-win-over-germantown-academy-photo-gallery/ |
| 2026-11-12 | Delaware News Journal, on Yahoo Sports | SL24 Basketball Classic moving to Bob Carpenter Center in 2027 | https://sports.yahoo.com/articles/sl24-basketball-classic-moving-bob-172150646.html |
| 2026-10-28 | WPI Athletics | Men's Basketball's Molen Earns D3hoops.com Preseason Third Team All-America Honors | https://athletics.wpi.edu/news/2026/10/28/mens-basketballs-molen-earns-d3hoops-com-preseason-third-team-all-america-honors.aspx |
| 2026-03-20 | The Dialog | Two boys players from Catholic high schools in Diocese of Wilmington named to all-state teams | https://thedialog.org/local-sports/two-boys-players-from-catholic-high-schools-in-diocese-of-wilmington-named-to-all-state-teams/ |
| 2026-02-12 | The Dialog | Four basketball players from Catholic high schools in Diocese of Wilmington get that 1,000-point feeling | https://thedialog.org/local-sports/four-basketball-players-from-catholic-high-schools-in-diocese-of-wilmington-get-that-1000-point-feeling/ |
| 2025-12-24 | The Dialog | Salesianum School basketball makes memories at Philadelphia arenas: Photo gallery | https://thedialog.org/featured/salesianum-school-basketball-makes-memories-at-philadelphia-arenas-photo-gallery/ |
| 2025-11-21 | The Dialog | Salesianum School celebrates 75th anniversary of its desegregation with last surviving pioneer | https://thedialog.org/featured/salesianum-school-celebrates-75th-anniversary-of-its-desegregation-with-last-surviving-pioneer/ |
| 2025-02-20 | The Dialog | Salesianum School graduate Brian O'Neill named Delaware Sportswriters and Broadcasters Association athlete of the year for 2024 | https://thedialog.org/our-diocese/salesianum-school-graduate-brian-oneill-named-delaware-sportswriters-and-broadcasters-association-athlete-of-the-year-for-2024/ |
| 2025-01-25 | The Dialog | Salesianum School basketball stuns Middletown High School on late Latrell Wright bucket: Video and photo gallery | https://thedialog.org/local-sports/salesianum-school-basketball-stuns-middletown-high-school-on-late-latrell-wright-bucket-video-and-photo-gallery/ |
| 2024-03-08 | The Dialog | Salesianum School earns bid to third straight DIAA boys basketball championship game: Photo gallery | https://thedialog.org/local-sports/salesianum-school-earns-bid-to-third-straight-diaa-boys-basketball-championship-game-photo-gallery/ |
| 2023-05-08 | The Salesianum Review | Champions at Last | https://salsreview.com/2899/uncategorized/champions-at-last/ |
| 2023-03-12 | The Dialog | Salesianum defeats William Penn, captures school's third DIAA boys basketball championship: Photo gallery | https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/ |
| 2023-03-10 | The Dialog | Salesianum wins on Isaiah Hynson bucket, advances to DIAA boys basketball final: Photo gallery | https://thedialog.org/local-sports/salesianum-wins-on-isaiah-hynson-bucket-advances-to-diaa-boys-basketball-final-photo-gallery/ |
| 2022-04-28 | The Dialog | NBA's Donte DiVincenzo of the Sacramento Kings addresses Salesianum School senior athletes, has his No. 5 retired | https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ |
| 2022-03-18 | The Dialog | Salesianum senior Justin Molen is boys basketball player of year, leads all-state selections | https://thedialog.org/local-sports/salesianum-senior-justin-molen-is-boys-basketball-player-of-year-leads-all-state-selections/ |
| 2022-03-06 | The Dialog | Salesianum needs overtime, but advances to DIAA basketball boys semifinal: Photo gallery | https://thedialog.org/local-sports/salesianum-needs-overtime-but-advances-to-diaa-basketball-boys-semifinal-photo-gallery/ |
| 2021-02-24 | The Dialog | Salesianum defense, rebounding key win vs. Sanford, first over Warriors since 2014 | https://thedialog.org/local-sports/salesianum-defense-rebounding-key-win-vs-sanford-first-over-warriors-since-2014/ |
| 2020-02-14 | The Dialog | Donte DiVincenzo, Adrianna Hahn named Delaware's best high school basketball players for the 2010s | https://thedialog.org/local-sports/donte-divincenzo-adrianna-hahn-named-delawares-best-high-school-basketball-players-for-the-2010s/ |
| 2018-02-10 | The Dialog | Jack Brown's three lifts Salesianum in five-OT marathon at St. Mark's | https://thedialog.org/featured/jack-browns-three-lifts-salesianum-in-five-ot-marathon-at-st-marks/ |
| 2015-03-15 | The Dialog | Sals complete basketball playoff run with improbable state title | https://thedialogarchive.org/youth/sals-complete-basketball-playoff-run-with-improbable-state-title/ |
| 2015-01-23 | The Dialog | Archmere's Filliben, Salesianum's Thomas to be inducted into basketball hall | https://thedialogarchive.org/our-diocese/archmeres-filliben-salesianums-thomas-to-be-inducted-into-basketball-hall/ |
| 2014-03-21 | The Dialog | O'Neill, former Sals reflect on basketball championship | https://thedialogarchive.org/youth/oneill-former-sals-reflect-on-basketball-championship/ |
| 2014-03-09 | The Dialog | DiVincenzo's big fourth quarter leads Sals to first state basketball crown | https://thedialogarchive.org/featured/divincenzos-big-fourth-quarter-leads-sals-to-first-state-basketball-crown/ |
| 2012-03-14 | The Dialog | Dialog web exclusive: Sals' b-ball coach steps down, vice-principal stays | https://thedialogarchive.org/featured/dialog-web-exclusive-sals-b-ball-coach-steps-down-vice-principal-stays/ |
| 2012-01-16 | Jack Ireland blog | Sals celebrate 100 years of basketball | https://jackirelandblog.wordpress.com/2012/01/16/sals-celebrate-100-years-of-basketball/ |

## 14. Pictures

109 listed: alumni 35, gym 25, action 12, coach 11, player 9, history 8, logo 5, title 3, team 1. Robots: ok 42, blocked 67.

**Usable without asking anyone:** the 19 Wikimedia Commons files, with author and license recorded.

**Reachable, but ask first:** the school store logo (a trademark), 16 college pictures, and six school pictures from the school's archived pages. Best of those: the school's own picture of the 2014 state champions (1440x758, no photographer named), two of the renovated gym (1152x864), a very large Silent Night 2013 game picture (5184x2616) and a March 2015 game banner (1500x400). The last two name Bud Keegan as photographer inside the file, so they need his permission.

**Still missing:** any usable picture of a current player or the current team, and a 2023 title picture. The school has them on an image host that bars robots. No picture was looked at in either pass; subjects come from file names, dates and the pages around them. The Dialog's galleries are off limits as newspaper work.

## 15. Conflicts between sources

| Item | One source | The other | What data.json uses |
|---|---|---|---|
| 1983 finalist's season | 2012 column: 1981-82 | DIAA list and Mike LaPenta: 1983 | 1982-83, 21-3, `disputed: true` |
| Gallagher in the semifinals | 2012 column: once, plus three finals | The Dialog: three finals and two other semifinals | Three finals only |
| All-time scoring | 2012 column: Stroud 1,363, Thomas 1,362 | The Dialog 2015: Thomas second, leader not named | Both agree; Stroud first |
| 2015 final | MaxPreps 52-46 | DIAA and The Dialog 52-45 | 52-45 |
| 2017-18 record | MaxPreps 15-7 with one tournament win listed twice | The Dialog 14-6 before the last game, a loss | 14-7 |
| 2020-21 record | MaxPreps 10-4 | The Dialog 12-4 | 12-4 |
| 2021-22 record | MaxPreps 14-9 | The Dialog 15-9 | 15-9 |
| 2022-23 record | MaxPreps 15-7, two games missing | The Dialog 17-7 | 17-7 |
| 2024-25 record | MaxPreps 11-14, three games entered twice | Our count 9-13 | 9-13 |
| 2025-26 record | MaxPreps 13-12 with two preseason games | Our count 13-10 | 13-10 |
| 2011-12 record | MaxPreps 15-8 | State bracket 13-7 going in, then 1-1: 14-8 | 15-8, `disputed: true` |
| Gallagher's career record | 2012 column 305-209 through 2010-11 | Archived 2008 school page 284-167 | 305-209 with its end date; no total for all 24 seasons |
| 1934 Catholic League scoring leader | School Hall of Fame page: Charles Noonan | tedsilary.com: Matt Guokas of Roman Catholic | Left out |
| Class years | MaxPreps | School's 2026-27 page, one year ahead | School |
| Sanford game, 2027 | MaxPreps January 30 and February 6 | Event story: February 5 and 6 at the Bob Carpenter Center | February 6 |
| 1950-51 record | Yearbook scan reads "18A7" | | 18-7, noted |
| St. Mark's, Feb. 6, 2026 | MaxPreps 64-59 | The Dialog 65-59 | 65-59 |
| St. Elizabeth, Dec. 11, 2026 | MaxPreps 88-46 | The Dialog 88-45 | 88-45 |
| Mount Pleasant, Feb. 6, 2014 | Headline 56-43 | MaxPreps 56-42 | 56-42 |
| Dover, March 5, 2022 | MaxPreps 57-51 | The Dialog 55-51 in overtime | 55-51 |
| Howard semifinal, 2022 | 58-50 | 57-51 | Left out |
| Tower Hill, Feb. 2022 | Headline 56-48 | Story text 54-46 | Left out |
| Middletown, March 2020 | 65-39 in one place | State bracket and The Dialog 66-39 | 66-39 |
| Braelin Sosa's class | MaxPreps freshman | The school and The Dialog: sophomore | Sophomore |
| Kareem Thomas at Dartmouth, 2025-26 | ESPN 15.9 a game | 17.6 seen elsewhere | Left out |
| Catholic League years | 2012 column: 1920-21 to 1944-45 | tedsilary.com: first Salesianum record 1921-22 | 1921-22 |
| 1937 player | "Garnecki" in a box score | "Gardecki" everywhere else | Gardecki |
| Coach's name | "O'Neil" on tedsilary.com | "O'Neill" in his Hall of Fame bio | O'Neill |
| First DIAA champion | The Dialog 1969 | DIAA list starts in 1967 | Not used |
| School titles, all sports | One school page "over 195" | Athletics page "over 200" | Not used |
| Stem and Peal, early greats | 2012 column spells "Sisko", "Tootsie" and others loosely | Hall of Fame bios | Hall of Fame spelling |

## 16. What I could not get

- Overall records for 60 of the 94 listed seasons, including the finalists of 1975, 1991 and 1993, and anything for 1913-14 to 1918-19, 1920-21, 1967-68 to 1973-74 and 1975-76 to 1981-82 that can be tied to a year.
- The final 2004-05 record (10-4 on February 1) and the 2004 semifinal score.
- Which years Lou Bender, Frank Brady and Angelo Rossi coached.
- Details of the 1956 unofficial title.
- A full 1,000-point list: two of the first six names and two totals are missing.
- Any statistics for current players beyond The Dialog's game stories; numbers, positions and heights for ten of the 19 players.
- The school's own schedule, to settle Caravel, Phelps, John Carroll, Grayson, St. Mark's and William Penn.
- Gym capacity; a gold hex value; a basketball mark.
- Boosters, sponsors, 2027 camp dates.

## 17. How pages were read, and refusals

- The Dialog (thedialog.org, thedialogarchive.org), tedsilary.com, salesianum.org, Wikimedia Commons, college athletics sites and the Jack Ireland blog were read as plain public pages with an unaltered client name. MaxPreps, SI, ESPN, e-yearbook.com, Wikipedia and Basketball Reference were read with WebFetch.
- Stopped after a refusal or bot check: desports.org and townsquaredelaware.com (Internet Archive copies used; their robots files allow it), education.delaware.gov (Internet Archive copy), basketball.realgm.com, wildcats.athletics.wilmu.edu, law.justia.com, phillytrib.com, wdel.com (429). delawarelive.com returned empty pages.
- Not opened because robots rules bar it: salliessports.com, salesianum.myschoolapp.com, usatodayhss.com, newspapers.com, and the school image host.
- Two slips to disclose. salsreview.com bars addresses with a question mark; one such address was requested alongside the robots check, and only plain article pages after that. findagrave.com bars Claude-User; one page was requested before its robots file was read, it answered 403, and nothing from it is used as confirmed.
- Second look, refused: harcum.edu (402), ccbccatonsvillecardinals.com, athletics.ecc.edu, njcaastats.prestosports.com, events.hometownticketing.com, issuu.com and chroniclingamerica.loc.gov (403), loc.gov newspaper search (503 and 520 on every try), oblates.squarespace.com (bars all). Each was left alone after that.
- Second look, to disclose: the SL24 venue story is a Delaware News Journal story read on Yahoo Sports, whose robots file bars ClaudeBot but not Claude-User; delawareonline.com itself was not opened. One NBA.com story was read before its robots file was checked; that file answers 403, so the story is cited in item 8 only and nothing from it is in data.json.
- Off limits outlets named in the job were not opened. Nobody was contacted and nothing was submitted.

## 18. Their current web presence: the weak spot (checked December 25, 2026)

The school's basketball page ( https://salesianum.org/list-detail?pk=219526 ) is one short paragraph and a staff listing. It has no schedule, no results, no records and no news, and it stops at the 2023 title. A separate team page has a bare list of 19 names with graduating years, no numbers or positions, and a schedule and win column that are empty six games into the season. Twenty years ago the school site printed every score; those pages survive only in the Internet Archive. A program with ten state finals, an NBA champion and eight players on college teams has no home of its own on the open web. Caveat: salliessports.com was not opened (see item 12).

## 19. Signature ideas

1. **Seven points of silence.** At one home game before Christmas each year the students dress up and make no sound until the seventh point, then the gym erupts. Build a page that stays dark and quiet until the visitor has counted the Sals to seven, then breaks into gold. Sources: https://thedialog.org/local-sports/salesianum-school-offense-unstoppable-in-basketball-victory-over-st-elizabeth-high-school-photo-gallery/ ; https://thedialog.org/local-sports/salesianum-school-rolls-to-silent-night-basketball-win-over-wilmington-friends-school-photo-gallery/ ; https://thedialogarchive.org/youth/on-salesianums-silent-night-freshman-make-noise-in-win-over-malvern/
2. **1937, back to the Palestra in 2025.** The three-game final with La Salle ended before 6,000 at the Palestra, and the two schools met there again 88 years later. A two-panel page: 25-29 on one side, 52-55 on the other. Commons has a public domain 1927 Palestra picture. Sources: https://tedsilary.com/BBCLtitlegames.htm ; https://thedialog.org/featured/salesianum-school-basketball-makes-memories-at-philadelphia-arenas-photo-gallery/
3. **Number 5.** Retired for DiVincenzo in 2022, then in every sport from 2026-27 for the five students who integrated the school in 1950. One number, two stories, told with equal weight. Sources: https://thedialog.org/featured/nbas-donte-divincenzo-addresses-salesianum-school-senior-athletes-has-his-no-5-retired/ ; https://thedialog.org/featured/salesianum-school-celebrates-75th-anniversary-of-its-desegregation-with-last-surviving-pioneer/
4. **Baffone and Baffone at the Bob.** Brandon Baffone's basket won the first high school game ever played at the Bob Carpenter Center in 1993. His son was on the team that won the state title in the same building in 2023 and now plays there for Delaware. Sources: https://thedialogarchive.org/featured/dialog-web-exclusive-sals-b-ball-coach-steps-down-vice-principal-stays/ ; https://thedialog.org/featured/salesianum-defeats-william-penn-captures-schools-third-diaa-boys-basketball-championship-photo-gallery/ ; https://bluehens.com/sports/mens-basketball/roster/brandon-baffone/30939
5. **The 251-67 years.** Fr. Birkenheuer went 133-41 in nine seasons and Jim Hagan 118-26 in the next seven. The home gym still carries the priest's name. A sixteen-season banner wall with those two names. Sources: https://web.archive.org/web/20240719150622id_/https://desports.org/rev-john-birkenheuer/ ; https://web.archive.org/web/20240719150326id_/https://desports.org/jim-hagan/
6. **The road to 1,500.** The school counted win No. 1,150 on January 23, 2001. Adding the wins found since gives at least 1,507 through December 20, 2026, so No. 1,500 has very likely passed with nobody noticing. This is our sum, not a published total: the end of 2004-05 is missing and 2011-12 may be one lower than listed. Offer to settle the count with the school, then build a win counter that ticks up after each game. Source: https://web.archive.org/web/20030225134325id_/http://www.salesianum.org/alumni/winter2000.htm
7. **Forty in 1920.** Stan Rzcyek's 40 against Dover on February 9, 1920 still stood as the school's one-game high on its 2015 page. A single line of type at the top of the record page. Source: https://web.archive.org/web/20151207215712id_/http://www.salesianum.org/athletics/winter-sports/basketball/

## 20. Second look

Done December 25, 2026 by a second researcher, starting from the first pass and rechecking it against the sources.

### What held up

- **Head coach.** Taylor Trevisan, now confirmed by the school's own 2026-27 team page.
- **Championships.** Three state titles (2014, 2015, 2023), seven lost finals and the three unofficial titles all match their sources.
- **This season.** All six results, 4-2, 402 points for and 370 against. The point totals from The Dialog match its stories.
- **Season records from 2005-06 on**, against MaxPreps and the stories named in the notes, except the two below.
- **Pictures.** All 95 first pass files are named on the pages listed. All 19 Commons files that were opened match on author, license and size, and none is up for deletion.
- **College players.** All eight in college this season were found on their teams' 2026-27 pages or, for Latrell Wright, in an opened college bio.

### Corrected

1. **Roster.** Nine players became 19, from the school's team page, with class years for all of them. MaxPreps is a year behind.
2. **Schedule.** Sanford is February 6 at the Bob Carpenter Center, not January 30 away. Removed the February 5 St. Mark's, February 19 William Penn and February 24 Odessa listings. 20 games remain.
3. **Sanford series.** The file said 6-2, from selected wins. The series is 8-18 since 2005-06. This one would have embarrassed us.
4. **2017-18 record.** 14-7, not 15-7. MaxPreps lists one tournament win twice, and The Dialog had the team 14-6 before its last game.
5. **2011-12 record.** Marked disputed: 15-8 on MaxPreps, 14-8 by the state bracket.
6. **Mike Gallagher's record.** 320-217 was our own sum and rested on that disputed season. The file now carries the published 305-209 with its end date.
7. **Brendan Haley's record.** 97-38, following the 2017-18 fix.
8. **2020 tournament score.** Middletown 66-39, now in the file.
9. **SL24 site, tickets and livestream.** All three were out of date or incomplete.
10. **Nine college pictures** marked unknown now point to the address the college page itself loads, with sizes.

### Added

- **Four seasons with every score**, 1999-00 (2-19), 2000-01 (13-11), 2001-02 (19-7, state semifinal) and 2002-03 (14-9), from the school's own archived pages, plus most of 2003-04 and the first 14 games of 2004-05. Seasons with an overall record went from 30 to 34, out of 94 listed; 57 have an overall or league record.
- **State tournament seeds** for 2012 to 2016 and 2018 to 2021, and the full title paths for 2014 and 2015, from archived state brackets.
- **Lou Bender** as head coach for three years, missed by the first pass.
- **Two marks:** 40 points by Stan Rzcyek in 1920, and win No. 1,150 in 2001.
- **Gym history:** floor from 1957, renovation finished in September 2000.
- **Alumni:** Latrell Wright, Ethan Hinds and Charles Noonan; Justin Molen's All-America and conference player of the year honors.
- **Rosters** for the last five seasons and the three title teams.
- **Earlier results** against St. Mark's, St. Elizabeth and Sanford, 1999 to 2005.
- **Moments** now 33, **press** 27, **honors** 82, **pictures** 109, of which 42 can be reached under robots rules (19 before). The new ones include the school's own 2014 champions picture and two of the renovated gym.

### Still missing

- Records for most seasons from 1945-46 to 1998-99, including the 1975, 1991 and 1993 finalists, and most of 1912 to 1921. The likely source is Wilmington newspapers of those years: the Library of Congress was down or refusing all day, and newspapers.com bars readers. A school yearbook run or the athletic office would fill most of it.
- Coaches for 1967-68 to 1981-82, year by year.
- Pictures of the current team and the 2023 champions. One request to the school would settle this.
- Season statistics for current players. None are published on any page that could be opened.
- The school's own schedule and the other ten jersey numbers.

### Not checked against a second source

The Woodbury, Conrad and Wilmington Friends dates; the MaxPreps rosters for 2013-14 and 2014-15; positions and heights. The 1999 to 2005 results rest on the school's pages alone, except the 2003-04 record.

## 21. Builder refresh, January 1, 2027

Done by the site builder before the schedule was written. Every change from sections 1 to 20 is listed here. data.json was left as it is: the site's data files are built from it by `_work/build/build1.py` and `build2.py`, which carry these changes.

### This season, read again on January 1, 2027

| Item | December 25 | January 1 | Status | Source |
|---|---|---|---|---|
| Record | 4-2 | **4-4** | CONFIRMED | The Dialog, December 31, 2026: "Salesianum (4-4)". https://thedialog.org/local-sports/salesianum-school-basketball-falls-to-la-salle-college-high-school-pa-photo-gallery/ |
| December 30, La Salle College HS, home | not played | **L 54-84** | CONFIRMED | The Dialog (same story); MaxPreps, both teams' schedule pages |
| December 28, Central Dauphin (PA), Pete and Jameer Nelson Classic, Widener University, 6:15 PM | not in the file | **Played and lost. Score not printed on the site** | Game and loss CONFIRMED, score UNVERIFIED | The Dialog's weekly schedule of December 28 lists the game with the Sals at 4-2 ( https://thedialog.org/local-sports/basketball-with-a-touch-of-wrestling-marks-holiday-break-for-catholic-high-schools-in-diocese-of-wilmington/ ); its December 31 story has them 4-4 after the La Salle loss. Neither school's MaxPreps page nor the SI page lists the game (MaxPreps still shows 4-3). Search text only: 74-53 per City of Basketball Love (off limits, not opened), 73-52 per Hudl (page could not be read). The site shows "Lost" without a score |
| Next game | December 30 | **January 9, 2:00 PM, Caravel, Daskalakis Athletic Center, Drexel University** | CONFIRMED | The Dialog, December 31. This settles the Caravel row: the January 8 listing is dropped |
| January 17 | John Carroll 1:00 and Phelps 5:30, both "confirm" | **Phelps (PA), time open** | CONFIRMED on two pages | Phelps's own MaxPreps page lists Salesianum on January 17 at 1:00 and at 5:30. John Carroll is dropped (its page has another opponent). Shown as "Time TBA" |
| January 29, William Penn | "confirm" | kept | not settled | William Penn's MaxPreps page lists January 29 and February 19 at Salesianum. February 19 is the St. Mark's date, so January 29 stands |
| Sanford, February 6 | event named | **The event name is left off the site** (sensitive item 6). The place, Bob Carpenter Center, stays | | |
| MaxPreps No. 1 ranking (December 24) | in the file | **Not used**: two losses since, not read again | | |
| Head coach record | 110-73 through December 20 | **110-75 through December 30, 2026** (106-71 through 2025-26 plus 4-4). The site adds each final by itself | computed | our sum of season records |
| Player points | three games | La Salle game added: Benji Thomas 14, Braelin Sosa 9, Kai Abplanalp 7, Bowe Reilly 7 | CONFIRMED | The Dialog, December 31 |
| Donte DiVincenzo | no 2026-27 game found | **Returned December 25, 2026: 13 points, 3 assists against Oklahoma City**, still with Minnesota | CONFIRMED, one source | https://en.wikipedia.org/wiki/Donte_DiVincenzo , read January 1, 2027. The injury itself is not mentioned on the site |
| Other alumni lines | read December 25 | left as they are, each with its date | | |

No milestone count was in reach, so nothing on the site counts toward a number. The coach's next round number is 150.

### Corrections found while building

1. **2014 state semifinal.** The title path in data.json has Concord 59-40. The state bracket and MaxPreps both have 59-43 (the 40 in the bracket is Concord's quarterfinal score). The site uses 59-43.
2. **1982-83.** The disputed 21-3 is not shown as a record. The row says "Record not found" and the note carries the 2012 column's figure.
3. **Mike Gallagher.** His row shows 305-209 with "record through 2010-11" in the years column, so it cannot be read as his 24 season total.
4. **1,000 point club.** Five players are named. The page says the club is larger (six by January 2015 per The Dialog, plus Latrell Wright) and that the other names would come from the school. The number 5 is labelled "Members named in the sources".
5. **Camps.** Shown as the school's own summer 2026 sessions, dated 2026, with a line that 2027 is not posted.
6. **Social accounts.** The Instagram and X handles come from the lead record and were never opened, so they are not linked. The Follow page links the WSAL YouTube channel, NFHS Network, the Fan Zone ticket page and the school store, all opened in the research.
7. **Gene Delle Donne.** Listed in the 1,000 point club only (sensitive item 7). His undated All-State pick is not on the Honors page.
8. **Press.** The SL24 venue story is left out (sensitive item 6). The December 31 La Salle story is added: 27 links.

### Pictures

- Saved with `tools/photos.py` (log in `research/photos-saved.json`): the school store logo, the school's 2014 state champions picture and two gym pictures (archived school pages), eight Chestnut Hill College pictures of Taylor Trevisan as a player plus a crop of one for his portrait, college pictures of Kareem Thomas, Justin Hinds, Brandon Baffone Jr. (three), Ethan Hinds and WPI's Justin Molen graphic, and the Wikimedia Commons files listed in the site's credits.
- Wikimedia Commons: the tool was answered "asked too often" for every full size file from about 2 PM on January 1 (five tries over half an hour). The same files were then saved through the same tool at Wikimedia's own standard thumbnail sizes (1280, 960 and 500 pixels wide), which it serves without that limit. Nothing was fetched any other way.
- Refused by robots rules, left alone: the Ethan Hinds headshot on catholicathletics.com and the Dominic Downs headshot on mcdanielathletics.com (both found on January 1). Gwynedd Mercy has no picture of Dan Stroud and Delaware none of Tracy Peal.
- Left out on purpose: the two Bud Keegan pictures (photographer's name inside the file), the two White House pictures (public domain on Commons, but the files carry a no reuse notice), the Commons picture of a display inside the Palestra, the Villanova parade picture (DiVincenzo cannot be picked out).
- The logo file is one color, navy #00275D on clear. The site uses the S cut from that file in the top bar and footer, a white copy of the same S on the navy grounds, and the whole mark (S over SALESIANUM) in the first screen. Nothing was redrawn.
- Gold: no published value. #D4AF37 follows the hue of the gold paint in the school's own gym pictures (about 46 degrees), brightened, since those 2000 pictures are dim. The school should confirm it.

## 22. Reviewer check, January 1, 2027

Second reader of the built site. Sources opened the same day. data.json was left as it is.

### Settled

| Item | Result | Source |
|---|---|---|
| Donte DiVincenzo, December 25, 2026 | **CONFIRMED on two more pages.** 13 points in 24 minutes in a 114-107 loss to Oklahoma City (AP game story). Box score: 23:42, 13 points, 3 assists, 0 rebounds, 1 steal, 4 threes. The site line "13 points, 3 assists against Oklahoma City, Dec 25" stands. His name on the Next Level page now opens Basketball Reference, not Wikipedia | https://www.foxsports.com/articles/nba/thunder-beat-timberwolves-114107-behind-hotshooting-backcourt-mates-gilgeousalexander-and-mccain ; https://fantasydata.com/nba/boxscore/23892-oklahoma-city-thunder-vs-minnesota-timberwolves-dec-25-2026 |
| December 28, Central Dauphin (PA) | **Score still not found.** The Dialog's December 28 schedule lists the game with the Sals at 4-2 and its December 31 story has them 4-4, so the loss stands. The Dialog's La Salle story does not mention the game. Central Dauphin's SI team page does not list Salesianum. Two searches found no score. The site keeps "Lost" with the note that the score was not posted, and points a game (65.1) is worked out from the seven games with a score | https://thedialog.org/local-sports/basketball-with-a-touch-of-wrestling-marks-holiday-break-for-catholic-high-schools-in-diocese-of-wilmington/ ; https://www.si.com/high-school/stats/pennsylvania/basketball/teams/192713-central-dauphin-rams/games |
| This season, read again | December 1 (76-65, Sosa 18, Thomas 13 with four threes, Abplanalp 10), December 9 (55-51 in overtime, down 13 after a quarter, Thomas 16, Abplanalp 11), December 11 (88-45, Rothwell 16, Sosa 14, Murray 11, points from 12 of the 13 who played) and December 30 (54-84, Thomas 14, Sosa 9, Abplanalp 7, Reilly 7, record 4-4, next game January 9 at 2 PM at Drexel) all match The Dialog's stories | the four Dialog game stories in section 13 |
| Shot clock | The Dialog: teams may use the 35 second clock this season before it becomes mandatory. The news post said Delaware "added" it. Reworded | https://thedialog.org/local-sports/salesianum-school-ushers-in-shot-clock-era-with-basketball-win-over-germantown-academy-photo-gallery/ |

### Totals that no source prints: taken off the site

1. **Taylor Trevisan 110-75** (our sum of season records). Off the coach page, the home page, the coaching page and the history page, with the "road to 150" bar. His eight finished seasons and this one are listed one by one.
2. **Brendan Haley 97-38** (our sum of six MaxPreps seasons). Off the coach lists and the history text.
3. **Birkenheuer and Hagan "251-67 together"** (our sum of two published records). Off the history text. 133-41 and 118-26 stay, each from its own source.
4. **473-261 "record in known seasons"** and the decade records on the Every Season page (32 of 93 finished seasons). Off. The page now counts seasons listed, final records found, winning seasons and 20 win seasons among them.
5. **40-29 "postseason record"**, 3-9 "in finals" and the per season playoff records (the list has known gaps). Off. The page counts games, postseasons, state finals and state championships.

Still our own count and still on the site, labelled: St. Mark's 33-6 and St. Elizabeth 25-16 on the Head to Head page are counted from the games listed there since 2005-06 (section 11). The page says so under the table. The other series records are MaxPreps' all time page.

### Other changes

- The sentence that named Brandon Baffone Jr. as the son of the 1993 player is off the history page (no family links for players).
- Coach pictures: all are from his 2013-14 season at Chestnut Hill and every caption says so. His page keeps three and the portrait. Three files no page uses were deleted (trevisan-chc-3, 4 and 7; chc-3 and chc-6 were the same frame).
- Gold: #D4AF37 stays for fields and rules (hue 45 to 48 degrees in the school's own gym and 2014 pictures). The darker gold used for type on the cream ground (#765B05) read as olive brown next to the navy, so big type there is navy and rules and bars are the field gold. Text on the gold field measures 5.2 to 7.5 to 1.
