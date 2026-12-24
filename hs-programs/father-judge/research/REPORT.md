# Father Judge High School boys basketball: Phase 1 research report

Researched Dec. 24, 2026. Slug `father-judge`. Structured copy of everything below: `research/data.json` (rebuild with `python3 -I _work/tools/build_data.py`). Raw page copies are in `_work/pages/`.

Status key: **CONFIRMED** = seen on a page opened today. **ARCHIVE** = seen on an Internet Archive copy (date given). **UNVERIFIED** = search snippet only, stays off the site.

How pages were read: tedsilary.com, fatherjudge.com, fatherjudgeathletics.com, friendsoffatherjudge.com, cityofbasketballlove.com, inquirer.com, catholicphilly.com, Wikipedia, SI (Scorebook Live), ESPN and college roster pages were fetched directly and read as text. MaxPreps refuses direct fetches (403), so its schedule and roster pages were read through the WebFetch tool; treat MaxPreps scores as CONFIRMED but second hand, and see the conflicts table. Northeast Times refuses all automated readers, so its stories are ARCHIVE.

---

## 1. Sensitive items and decisions for the lead (read first)

1. **Bill Fox has died.** William D. Fox Jr., head coach for 29 seasons, died July 18, 2021 of ALS at age 70. The gym and the booster club carry his name, so he has to appear, but only as factual history: no memorial page, no featured photo. Source: https://northeasttimes.com/2021/07/19/remembering-bill-fox-legendary-father-judge-basketball-coach (ARCHIVE, 2026-01-19 copy); Inquirer Feb. 27, 2026 (CONFIRMED).
2. **Sean Tait's exit was a dismissal, not a scandal.** In April 2021 he "was told he will not be returning for a 13th campaign"; the school said it was going in a different direction. No misconduct is reported anywhere. Keep him in the coaches table with his record and honors, nothing more. Source: https://northeasttimes.com/2021/04/20/tait-proud-of-judges-accomplishments-during-coaching-tenure/ (ARCHIVE, 2026-04-19 copy).
3. **George Sutor (class of 1961, ABA) died in 2011.** Name him factually in alumni and records, no photo feature. Source: https://en.wikipedia.org/wiki/George_Sutor (CONFIRMED).
4. **Bill Koch's health.** The Inquirer feature on the longtime assistant is mostly about his cancer recovery. Keep that off the site; use only "assistant since 1979, coached JV 30 seasons, 606 wins, class of 1967".
5. **No arrest, lawsuit, forfeit or investigation tied to the program was found** (searched coach names and the school with those terms).
6. **The 2024-25 record is disputed (24-7 or 23-8).** This is the state championship season, so it matters. I left `w` and `l` empty for that season in data.json. See conflicts.
7. **2026-27 jersey numbers are not safe.** The only numbers are on a stale MaxPreps roster. See conflicts.
8. **A real team photo exists on the school's own site.** fatherjudgeathletics.com has a 196 photo gallery, "2026 Basketball", uploaded Dec. 15, 2026, including a full 2026-27 team photo in the gym (saved one copy: `_work/img/gallery/F4O5147-1536.jpg`). No watermark and no photographer credit. Lead decides whether school gallery photos are allowed alongside the Instagram pull.
9. **Contact details.** The school prints a program mailbox beside the coach's name; per the rules the site uses the sample contact form and prints no email or phone.
10. **Do not pull the school's general "notable alumni" list from Wikipedia.** It is not basketball and includes a person under indictment.
11. **Banned name inside real results.** Father Judge beat Spring-Ford in the PIAA tournament in both title runs (March 12, 2025, 55-41, and March 7, 2026, 61-45). SITE-RULES bars that school's name anywhere in a sample site. The name is in data.json (seasons, lastSeason, championshipSeason2024_25) because it is the true result; at build time either drop the opponent name from those two rows ("PIAA second round, W 55-41") or the lead rules otherwise. Search data.json for "Spring-Ford" (four result rows plus the flag in _meta).

---

## 2. Identity

| Fact | Value | Status | Source |
|---|---|---|---|
| School name | Father Judge High School | CONFIRMED | https://www.fatherjudge.com/ |
| Short forms the school and press use | Father Judge, Judge, FJ; jerseys read JUDGE | CONFIRMED | school team photo (athletics site gallery), Inquirer |
| Mascot | Crusaders | CONFIRMED | https://en.wikipedia.org/wiki/Father_Judge_High_School ; school history page |
| Address | 3301 Solly Avenue, Philadelphia, PA 19136 | CONFIRMED | https://www.fatherjudge.com/ |
| Opened | Sept. 13, 1954, with 1,015 freshmen and sophomores | CONFIRMED | https://www.fatherjudge.com/apps/pages/index.jsp?uREC_ID=743871&type=d&pREC_ID=1154150 |
| Colors as named | Blue and red, chosen October 1954 (blue for the Marian year, red for the brotherhood with North Catholic). The Inquirer calls them Columbia blue and Sheridan red | CONFIRMED | school history page; https://www.inquirer.com/high-school-sports/father-judge-roman-catholic-boys-basketball-state-final-20250330.html |
| Run by | Oblates of St. Francis de Sales; all boys | CONFIRMED | Wikipedia; school history |
| League | Philadelphia Catholic League (member since the 1955-56 season) | CONFIRMED | https://tedsilary.com/BBCLstandings1920-1963.htm |
| State association and class | PIAA District 12, Class 6A | CONFIRMED | Inquirer state final story |
| Gym | Bill Fox Jr. Gymnasium ("Fox Gym"). Tile floor replaced with wood October 1968; named for Fox Feb. 17, 2006; new bleachers and lighting June 2011 | CONFIRMED | https://www.fatherjudge.com/apps/pages/index.jsp?uREC_ID=745024&type=d&pREC_ID=1155095 ; school history |
| Gym capacity | Not found | n/a | |
| First basketball season | 1955-56 (1-12 in the league under Buddy Donnelly) | CONFIRMED | https://tedsilary.com/BBCLstandings1920-1963.htm ; https://tedsilary.com/judgebaskpoints.htm |
| Motto | Live today well | CONFIRMED | Wikipedia; school history |
| Banner detail | A Columbia blue banner in the gym with 1998 in Sheridan red under Catholic League championships | CONFIRMED | Inquirer state final story |

### Logo files and colors (in `research/logo/`)

| File | What | Came from |
|---|---|---|
| `fj-crusader-helmet-1000.png` | Crusader helmet athletics logo, 1000x1000, transparent (best one) | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/2170/2026/09/134398.png, the image on fatherjudgeathletics.com |
| `fj-crusader-helmet-800.png` | Same logo, 800x800, transparent | fatherjudge.com home page (alt text "FJ Crusaders") |
| `fj-school-seal-header-395x145.png`, `fj-school-seal-180.png` | School seal (shield, cross, V+J) | fatherjudge.com header and touch icon |
| `bill-fox-jr-6th-man-club-logo-550.jpg` | 6th Man Club logo (JPG, white background) | fatherjudgeathletics.com |

robots.txt: fatherjudge.com allows everything except /apps/email (crawl delay 5, respected). The two image hosts and fatherjudgeathletics.com serve no robots.txt. No SVG was found.

Colors sampled from the helmet logo (exact fills): **Columbia blue #7DA2D6**, **red #D2202E**, white #FFFFFF. School seal: royal blue #5161AC, light blue #79BDE9, red #ED174F.

Motif ideas that are real: the knight helmet with plume and cross; the shield seal; JUDGE arched across a Columbia blue jersey with red trim; "Solly Avenue" and the hashtag the school uses, #SummerOnSolly; "Palestra bound" (players' phrase, Inquirer Feb. 23, 2025).

---

## 3. Seasons (71 on record: 1955-56 through 2025-26)

Where each run came from:

| Seasons | League record | Overall record | Postseason | Source |
|---|---|---|---|---|
| 1955-56 to 1962-63 | yes (8) | no | league playoff scores | https://tedsilary.com/BBCLstandings1920-1963.htm ; https://tedsilary.com/BBCLplayoffscores.htm (CONFIRMED) |
| 1963-64 to 1984-85 | yes (22) | only 1974-75 (20-10) and 1976-77 (18-16) | league playoff scores, city title games | https://tedsilary.com/BBCLstandings1964-.htm ; https://tedsilary.com/BBCLwinners.htm ; https://tedsilary.com/BBcitytitlescores.htm (CONFIRMED) |
| 1985-86 to 2021-22 | yes (37) | yes (37) | league playoff scores | https://tedsilary.com/BBCLoverallfinishes.htm plus the above (CONFIRMED) |
| 2022-23 to 2025-26 | yes (4) | 3 of 4 (2024-25 disputed) | game by game | MaxPreps season schedules; Inquirer; City of Basketball Love; Northeast Times |

Totals: 71 seasons with a league record, 42 with an overall record. Every season also has its leading league scorer for 1955-56 to 2021-22 (https://tedsilary.com/judgebaskpoints.htm).

All 71 rows are in `data.json > seasons`. The recent ones:

| Season | Overall | League | Coach | Postseason | Status |
|---|---|---|---|---|---|
| 2021-22 | 9-11 | 4-9 | Roantree (first year) | none listed | CONFIRMED (Ted Silary) |
| 2022-23 | 11-12 | 6-7 | Roantree | Season ended Feb. 15 at Archbishop Carroll, 61-66 | CONFIRMED (MaxPreps) |
| 2023-24 | 16-8 | 9-4 | Roantree | PCL quarterfinal W 78-71 Wood; semifinal L 57-65 Roman. No state tournament | CONFIRMED (MaxPreps; Inquirer confirms the semifinal loss to Roman) |
| 2024-25 | 24-7 or 23-8 | 10-3 | Roantree | PCL champions; District 12 final L 54-58 Imhotep; PIAA 6A champions | CONFIRMED, record in conflict |
| 2025-26 | 18-12 | 9-4 | Roantree | PCL champions as the 6 seed; District 12 final L 59-61 Imhotep; PIAA 6A semifinal L 48-51 Imhotep | CONFIRMED (CoBL Oct. 14, 2026 gives 18-12 and 9-4; MaxPreps game list matches) |

Program totals through 2021-22 per Ted Silary: 1,046-628 overall, 618-359 in the league, 37-51 in Catholic League playoff games (https://tedsilary.com/BBCLcoachrecords.htm, https://tedsilary.com/BBCLplayoffscores.htm). CONFIRMED.

Strong years for tickers: 14-1 league (1961), 15-1 (1968), 16-0 (1978), 15-1 (1979 and 1983), 24-5 overall (1994), 22-8 and champions (1998), 21-5 and 13-1 (2001), 2025 and 2026.

Final rankings: MaxPreps computer rank No. 1 in Pennsylvania and No. 80 nationally for 2024-25; No. 6 in Pennsylvania for 2025-26 (CONFIRMED via MaxPreps pages). No poll rankings older than that were found.

---

## 4. Championships

| Year | Title | Final | Coach | Status | Source |
|---|---|---|---|---|---|
| 1975 | Catholic League | Judge 48, Roman Catholic 46, the Palestra. Mo Connolly 16, Al Clancy 12. First title in school history | Bill Fox | CONFIRMED | https://tedsilary.com/BBCLtitlegames.htm ; https://tedsilary.com/BBCLtitlepoints.htm |
| 1977 | Catholic League | Judge 56, Archbishop Carroll 53, the Palestra. Frank Ciurlino 24 | Bill Fox | CONFIRMED | same |
| 1998 | Catholic League | Judge 62, Cardinal O'Hara 48, the Palestra. Jim Reeves 21 points, 10 rebounds | Bill Fox | CONFIRMED | same; school history ("March 1998") |
| 2025 | Catholic League | Judge 41, Roman Catholic 34, the Palestra, Feb. 23, 2025. Down 10-0 early. Kennedy 10; Barnes six blocks | Chris Roantree | CONFIRMED | https://www.inquirer.com/high-school-sports/father-judge-boys-basketball-palestra-roman-catholic-20250223.html ; Northeast Times (ARCHIVE 2026-04-12) |
| 2025 | PIAA Class 6A state | Judge 71, Roman Catholic 60, Giant Center, Hershey, March 29, 2025. Kennedy 29 (15 of 17 FT), Morton-Rivera 19; team 30 of 33 FT. First state title, first state tournament | Chris Roantree | CONFIRMED | Inquirer state story; https://catholicphilly.com/2025/04/news/sports/driven-by-their-engine-father-judge-caps-storybook-season-with-state-title ; school history page ("March 2025") |
| 2026 | Catholic League | Judge 55, Neumann-Goretti 52, the Palestra, Feb. 22, 2026. Morton-Rivera 14. Won as the 6 seed | Chris Roantree | CONFIRMED | https://www.inquirer.com/high-school-sports/father-judge-wins-catholic-league-title-beats-neumann-goretti-20260222.html ; Northeast Times (ARCHIVE 2026-03-13) |

Count: **5 Catholic League titles (1975, 1977, 1998, 2025, 2026) and 1 state title (2025)**. The count matches the school history page, Ted Silary's champions list (three through 2022), the Inquirer and Northeast Times.

Not titles, but real and usable:
- **Best record in the Catholic League Northern Division, 17 times**: 1958, 1959, 1960, 1961, 1966, 1967, 1968, 1971, 1973, 1978, 1979, 1981 (tied), 1983, 1985 (tied), 1994, 1995 (tied), 2001. Counted from the standings pages (Judge listed first). Call these "Northern Division best record", not "division titles", unless the lead is happy with that wording; Northeast Times does say the 2000-01 team "won the Catholic League Northern Division". CONFIRMED.
- **League final appearances, 13**: lost 1958, 1959, 1966, 1968 (OT), 1973, 1978, 1982 (OT), 1983; won 1975, 1977, 1998, 2025, 2026. CONFIRMED.
- **City Title games** (Catholic champion vs Public champion): lost to West Philadelphia 67-45 in 1975 and 72-52 in 1977. https://tedsilary.com/BBcitytitlescores.htm CONFIRMED.
- **District 12 Class 6A finals**: lost to Imhotep Charter in 2025 (54-58) and 2026 (59-61). No District 12 title. CONFIRMED (MaxPreps; Northeast Times).
- No national or regular season tournament titles were found.

---

## 5. Coaches

| Coach | Seasons (ending year) | Overall | League | Notes | Status |
|---|---|---|---|---|---|
| Charles "Buddy" Donnelly | 1956 to 1962 | 99-54 | 62-39 | First coach. School Hall of Fame 2008 | CONFIRMED |
| Ed Scullin | 1963 | 6-15 | 4-11 | Came from North Catholic | CONFIRMED |
| Charley Greenberg | 1964 to 1974 | 165-70 | 111-37 | La Salle star, English teacher. Resigned eight games into 1973-74. School Hall of Fame 1998 | CONFIRMED |
| Bob Degnan | 1974 (finished the season) | 9-6 | 9-5 | | CONFIRMED |
| Bill Fox | 1975 to 1985, 1987 to 1999, 2001 to 2005 | 545-269 | 321-121 | Three league titles. 26 playoff trips in 29 seasons. School Hall of Fame 2007 | CONFIRMED |
| Ron Zawacki | 1986 | 14-12 | 10-6 | Judge graduate | CONFIRMED |
| Rich Miller | 2000 | 15-10 | 7-7 | Judge graduate | CONFIRMED |
| Frank Cahill | 2006 to 2009 | 52-48 | 29-27 | | CONFIRMED |
| Sean Tait | 2010 to 2021 | 132-133 | 61-97 | Judge '95, first team All-Catholic. Co-Coach of the Year and 100th win in 2017 | CONFIRMED |
| Chris Roantree | 2022 to now | see below | | Judge '99 | CONFIRMED |

Source for the table: https://tedsilary.com/BBCLcoachrecords.htm ; alma maters https://tedsilary.com/BBCLcoachalum.htm ; Hall of Fame https://www.friendsoffatherjudge.com/uploads/8/1/3/9/81398228/updated_hof.pdf ; Tait honors from the school history page.

**Bill Fox detail** (Northeast Times, ARCHIVE): played at La Salle High School and La Salle College under Paul Westhead, graduated 1973; one year as an assistant at American under Jim Lynam; got the Judge job at 25; taught at Judge (accounting, per a second Northeast Times story); assistants over the years included Bill Koch, Rich Miller, Charles Liddell and Ron Zawacki. He stood seventh on the list of winningest coaches in Philadelphia high school history through 2021-22 (https://tedsilary.com/BBCoachMostWins.htm, CONFIRMED: 545-269, .670, 29 years).

**Head coach, 2026-27: Chris Roantree '99.** Confirmed by two 2026 sources: City of Basketball Love, Oct. 14, 2026 ("entering his sixth year as head coach of Father Judge") https://www.cityofbasketballlove.com/news_article/show/1368466 and the school's Athletic Teams page, opened today https://www.fatherjudge.com/apps/pages/index.jsp?uREC_ID=745024&type=d&pREC_ID=1155090 . Both CONFIRMED.

Bio facts (all CONFIRMED unless marked):
- Reserve junior forward on the 1998 Catholic League champions (five league games, 14 points that season). https://www.cityofbasketballlove.com/news_article/show/1167518 ; https://tedsilary.com/judgebaskpoints.htm
- Third team All-Catholic as a senior, 1999. https://www.cityofbasketballlove.com/news_article/show/782493 ; https://tedsilary.com/BBCLcoachAllCathbyschool.htm
- Played football at Lycoming (14 sacks in his last three seasons, defensive line); accounting degree; worked at Ernst & Young, later director of finance at KicksUSA (2017). CoBL 2017 and 2021.
- Started coaching in a Rhawnhurst rec league in 2007; ran the Northeast Sting AAU program; coached with Team Final.
- Eight seasons as John Mosco's top assistant at Archbishop Wood (2013-14 to 2020-21): Catholic League titles 2017 and 2021, PIAA 5A title 2017.
- Named Judge head coach June 3, 2021 (CoBL story dated that day; school history page gives the same date).
- Record by season: 9-11, 11-12, 16-8, 24-7 or 23-8, 18-12. **Career 78-50 or 77-51 through 2025-26; hold the career number until the 2024-25 record is settled.**
- 2025: first Catholic League title since 1998 and first state title. 2026: second straight league title.

**Staff (as of Feb. 27, 2026; no 2026-27 staff list is published anywhere):** assistants Bill Koch '67 (on staff since 1979; 30 seasons and 606 wins as JV coach), Jim Reeves (1998 star), Brian Bond (1998 team). Source: https://www.inquirer.com/high-school-sports/father-judge-coach-bill-koch-catholic-league-championship-20260227.html CONFIRMED. Marc Rodriguez '17 on the staff: UNVERIFIED (search snippet).

---

## 6. Record book

All from Ted Silary's Father Judge scoring page (https://tedsilary.com/judgebaskpoints.htm) and his league files unless noted. CONFIRMED. Note these count **Catholic League games**, which is how the city has always kept them; label them that way.

**Career points, all games**
- Derrick Morton-Rivera '26: 1,261 at the moment he broke the record on Jan. 30, 2026 (final total not found). https://catholicphilly.com/2026/02/news/sports/seniors-resilience-pays-off-as-father-judges-all-time-scoring-leader CONFIRMED
- Marc Rodriguez '17: 1,260 (first to 1,000, on Jan. 3, 2017)
- Nahseer Johnson '21: 1,001 (second to 1,000, April 2021)
- Two more with 1,000 across more than one school: Jim Reeves '98, 1,205 (La Salle and Judge); Steven Griffin, 1,030 (North Catholic, Judge, Philadelphia Electrical). https://tedsilary.com/BB1000PtScorers.htm
- Kevair Kennedy's career total: not found.

**Top 15 career league scorers, top 15 league season averages, 18 league games of 30 or more**: in `data.json > records` (careerLeaguePoints, seasonLeagueAverages, gameLeagueHighs). Highlights: Rodriguez 731 league points; George Sutor 20.3 a game in 1961 (school best); Tom Quarry 39 vs Conwell-Egan on Feb. 4, 2018 (school single game record, confirmed by the school history page too); Laquan Byrd 37 vs O'Hara in 2022.

**Every scorer, every season**: 812 player seasons, 1955-56 to 2021-22, in `data.json > leagueScoringBySeason` (name, games, points, average). Good raw material for a searchable all time list.

**Honors**
- Markward Award (league player of the year, and the overall city winner): George Sutor, 1961. https://tedsilary.com/BBCLmarkward.htm
- First team All-City: Jim "Mo" Connolly 1976, Jim Reeves 1998. https://tedsilary.com/BBAll-Citybyskul.htm
- Coaches' All-Catholic leading vote getter (often called MVP): John Andreoli 1959 (shared), George Sutor 1961, Al Clancy 1975, Mo Connolly 1976, Sean Tait 1995, J.J. Franklin 2006. https://tedsilary.com/BBCLcoachAllLgMVP.htm
- Coaches' All-Catholic through 2022: 43 first team, 46 second team, 40 third team selections, all listed with stats in data.json. https://tedsilary.com/BBCLcoachAllCathbyschool.htm
- Daily News All-Catholic 1956 to 2019: 76 selections, listed in data.json. https://tedsilary.com/BBCLDNewsAllCath.htm
- 2025: Kevair Kennedy, MaxPreps Pennsylvania Player of the Year (https://en.wikipedia.org/wiki/Kevair_Kennedy, CONFIRMED on Wikipedia, which cites The Mack Report). Derrick Morton-Rivera, first team all-state and first team All-Catholic (CatholicPhilly, CONFIRMED). Kennedy as PIAA 6A Player of the Year: UNVERIFIED.
- All-Catholic teams for 2023 to 2026: not found.
- McDonald's All Americans: none found. Retired numbers: none found.
- 6th Man Club Basketball Hall of Honor, 2022 class: Frank Ciurlino '77, Al Clancy '75, Francis Gavaghan '78, Charlie Liddell '72, Michael Pidhirsky '99, and the 2000-01 team. Seventh ceremony, first since 2015; earlier classes not found. Northeast Times (ARCHIVE 2026-03-16).
- School Hall of Fame members with a confirmed basketball link: William D. Fox Jr. (2007), Charles "Buddy" Donnelly (2008), Charles Greenberg (1998), John W. Andreoli Jr. '59 (2006), William G. Koch '67 (2015). The PDF gives no categories, so other name matches were left out.

**Team marks**: 16-0 league regular season, 1977-78. 20 rebounds by Dan McKendry in the 1958 league final still shares the title game record (https://tedsilary.com/BBCLtopstatstitlegames.htm).

---

## 7. Alumni

**Playing in college right now (2026-27), six Division I players.** Stat lines from ESPN game logs pulled Dec. 24, 2026 (`_work/espn/`); five most recent games for each are in data.json.

| Player | Judge class | College | Class | Season so far | Most recent game |
|---|---|---|---|---|---|
| Kevair Kennedy | 2025 | Wake Forest (Merrimack 2025-26) | So. | 14 games, 18.5 ppg, 4.8 rpg, 4.9 apg | Dec. 22 vs Presbyterian, W 94-76: 24 pts, 6 reb, 3 ast, 18 of 19 FT |
| Ernest Shelton | 2023 (inferred, see note) | Boston College (Merrimack before) | Sr. | 14 games, 7.1 ppg | Dec. 23 vs Stonehill, W 57-55: 0 pts in 14 min |
| Everett Barnes | 2025 | Loyola Maryland | So. | 13 games, 3.2 ppg, 4.5 rpg | Dec. 22 at High Point, L 66-88: 5 pts, 7 reb, 2 blk |
| Derrick Morton-Rivera | 2026 | Temple | Fr. | 4 games, 3.2 ppg | Dec. 16 vs Dartmouth, W 81-66: 0 pts in 3 min (11 pts vs Cheyney on Dec. 9) |
| Max Moshinski | 2026 | Iona | Fr. | 2 games | Nov. 8 at St. John's: 2 min, no stats |
| Rocco Westfield | 2026 | Merrimack | Fr. | 9 games, 0.9 ppg | Dec. 21 at Maine, W 72-56: 1 min |

Sources, all CONFIRMED: Wake Forest release https://godeacs.com/news/2026/6/28/mens-basketball-wake-forest-announces-addition-of-reigning-maac-player-rookie-of-the-year-kevair-kennedy (2026 MAAC Player of the Year and Rookie of the Year, first to win both in one season; 18.4 ppg in 34 games at Merrimack); Boston College roster https://bceagles.com/sports/mens-basketball/roster (last school Father Judge, previous school Merrimack); Loyola roster https://loyolagreyhounds.com/sports/mens-basketball/roster (Father Judge listed); Temple signing release https://owlsports.com/news/2025/11/12/mens-basketball-announces-signing-of-derrick-morton-rivera ; Inquirer Feb. 22, 2026 (Moshinski "has committed to Iona"); ESPN player pages for team and class (ids 5314298, 5314297, 5314515, 5327882, 5455013, 5455038).

Notes: Shelton's graduation year is not printed anywhere I opened, so it is null in data.json. For the freshmen with very few minutes, the build should show the season line or best game, not a row of zeros.

**Current seniors with college commitments named in text by City of Basketball Love (Oct. 14, 2026):** Jeremiah Adedeji (Saint Joseph's), Nazir Tyler (Holy Cross), Jamal Hamidu (Lafayette). CONFIRMED.

**Pros:** George Sutor '61: La Salle, then three ABA seasons (Kentucky Colonels 1967-68, Minnesota Pipers 1968-69, Carolina Cougars and Miami Floridians 1969-70) and six seasons in the Eastern league. He is the only Judge player on Ted Silary's list of city players in the NBA or ABA (https://tedsilary.com/BBCityNBAguys.htm). No NBA player, no G League or overseas pro was found.

**Other college players confirmed:** Marc Rodriguez '17 (East Stroudsburg), Mike Power '17 (Holy Family), both from CoBL 2017. Tait "sent 22 players to play in college" (Northeast Times, ARCHIVE) but they are not named. Nahseer Johnson and Justin Blythe '21 went Division III (CoBL 2021, schools not named).

Alumni count in data.json: 10 entries (6 current D1, 1 pro, 2 other college, plus Fox's La Salle line for the coaches page).

---

## 8. This season and last season

**2026-27 schedule** (20 games found; `data.json > schedule2026_27`). Record 4-4, 1-0 in the league through Dec. 22. Sources: MaxPreps schedule page (read Dec. 24) and SI/Scorebook Live https://www.si.com/high-school/stats/pennsylvania/basketball/teams/145916-father-judge-crusaders/games . CONFIRMED, with the conflicts noted below.

| Date | Opponent | Site | Result |
|---|---|---|---|
| Nov. 28 | Academy of the New Church | home | W 92-70 (SI only) |
| Dec. 5 | Gonzaga (DC) | away | L 56-60 |
| Dec. 6 | Sidwell Friends (DC) | away | L 50-64 |
| Dec. 10 | Devon Prep (league) | away | W 45-35 |
| Dec. 18 | Seabury Hall (HI) | Hawaii | W 86-36 |
| Dec. 19 | Whitney Young (IL) | Hawaii | W 73-64 |
| Dec. 21 | Wasatch Academy (UT) | Hawaii | L 38-47 |
| Dec. 22 | CIA Bella Vista (AZ) | Hawaii | L 63-72 |
| Dec. 27, 6:15 | St. Francis Prep (NY) | New York | next game |
| Dec. 29, 7:15 | Long Island Lutheran (NY) | New York | |
| Jan. 4, 6:00 | Archbishop Carroll (league) | away | |
| Jan. 8, 7:00 | Roman Catholic (league) | home | |
| Jan. 13, 7:00 | Conwell-Egan (league) | home | |
| Jan. 15, 7:00 | Cardinal O'Hara (league) | away | |
| Jan. 22, 7:00 | St. Joseph's Prep (league) | away | |
| Jan. 25, 7:00 | Archbishop Wood (league) | home | |
| Feb. 1, 7:00 | Bonner-Prendergast (league) | away | |
| Feb. 2, 7:00 | Archbishop Ryan (league) | away | |
| Feb. 5, 7:00 | Holy Ghost Prep | home | |
| Feb. 7, 3:15 | Lansdale Catholic (league) | away | |

Gaps: league dates against West Catholic, Neumann-Goretti and La Salle are not on MaxPreps; the New York event name and venue were not found. The Hawaii event name ('Iolani Classic) was confirmed later from the program's own graphics, see section 17. The school's official schedule sits in ArbiterLive (https://arbiterlive.com/School/Calendar/7419), which only renders in a browser: worth one look with the in-app browser before the build.

**2026-27 roster** (11 players; `data.json > roster2026_27`). Names, classes, positions and heights are from the CoBL preview (CONFIRMED): Jeremiah Adedeji, Sr., F, 6-9; Jamal Hamidu, Sr., C, 7-1; Nazir Tyler, Sr., G, 6-3; Rezon Harris Jr., Jr., W, 6-8; Khory Copeland, So., G, 6-2; Rahkiy Mason, Sr., G, 5-11; Tyce Harbin, Fr., G, 6-3; Uri Stanley, So., W, 6-5; Evan Pacetti, So., G, 6-4; Dylan Meade, Fr., G, 6-3; Brian Koski, Sr., G, 6-3. Returning starters: Adedeji and Tyler. Jersey numbers (2 Adedeji, 10 Hamidu, 3 Tyler, 5 Harris, 0 Copeland, 11 Mason, 13 Stanley, 1 Pacetti) come from the stale MaxPreps roster and need checking.

**2025-26, game by game** (30 games, 18-12): `data.json > lastSeason`. December tournament was the Beach Ball Classic in Myrtle Beach (the event's site has a Father Judge team page: https://www.beachballclassic.com/team/father-judge-pa/). Season leaders were not published.

**2024-25, game by game** (31 games): `data.json > championshipSeason2024_25`.

---

## 9. Moments and timeline

19 exact dated moments for "on this date" (`data.json > moments`) and 23 timeline entries (`data.json > timeline`). The dated ones:

1954-09-13 school opens · 2006-02-17 gym named for Fox · 2017-01-03 Rodriguez 1,000th point · 2018-02-04 Quarry 39 · 2021-06-03 Roantree hired · 2022-12-17 Kennedy buzzer beater vs Central York, 60-59 · 2024-01-22 Judge 76, Roman 62 · 2024-12-14 Judge 53, Imhotep 51 · 2025-01-23 Judge 55, Roman 51 · 2025-02-19 PCL semifinal, 89-61 over St. Joseph's Prep · 2025-02-23 PCL title · 2025-03-22 PIAA semifinal, 69-58 over Imhotep · 2025-03-29 state title · 2026-01-16 Westfield buzzer beater vs Roman, 69-68 · 2026-01-30 Morton-Rivera scoring record · 2026-02-13 PCL quarterfinal at Roman · 2026-02-18 PCL semifinal over top seed Wood · 2026-02-22 PCL title · 2026-03-11 double overtime PIAA win at Central York.

Each has its source in data.json. The 1958 to 1998 title games have no day of the month in any source I opened (the school history gives "March 1958", "March 1959", "March 1998"), so they are in the timeline, not the dated feed. Newspaper archives would give the exact dates.

---

## 10. Rivalries

- **Archbishop Ryan** (the Northeast rival; Wikipedia names Ryan as the contemporary rival and North Catholic as the traditional one). No source gives a series record. Catholic League playoff meetings: 1978 W 44-42, 1979 L 51-57, 1980 W 57-54, 1993 W 53-39, 2002 L 61-71 (OT), 2003 L 50-61, 2006 L 26-39, 2017 L 58-68. Recent: 2023 L 80-85, 2024 L 58-69, 2025 W 79-59, 2026 W 74-64. Next: Feb. 2, 2027 at Ryan. CONFIRMED (Ted Silary; MaxPreps).
- **Roman Catholic**: five league finals (1973 L, 1975 W, 1978 L, 1982 L in OT, 2025 W), the 2025 state final, the 2024 semifinal loss and the 2026 quarterfinal win. Judge beat Roman three times in 2024-25, which CatholicPhilly says is believed to be a first for any team. Next: Jan. 8, 2027 at home. CONFIRMED.
- **North Catholic** (closed 2010): 11 playoff meetings in data.json. About 150 North students enrolled at Judge after the closing (school history). CONFIRMED.
- **Imhotep Charter**: four postseason meetings in two years (1-3). CONFIRMED (MaxPreps).

---

## 11. Program business

| Item | What is real | Status | Source |
|---|---|---|---|
| Booster club | Bill Fox, Jr. 6th Man Club, part of Friends of Father Judge. $125 a year: entry to all home games plus a t-shirt. Eight person board: Brian Fox '99 (President), Brendan Fox '97, Jim Brennan '74, Mark Beaver '74, Matt Costello '01, Chris Klos '97, Jim Ricci '77, Fran Walker '80 | CONFIRMED | https://www.friendsoffatherjudge.com/bill-fox-jr-6th-man-club-basketball.html |
| Hall of Honor | Run by the 6th Man Club; seventh ceremony in 2022 | ARCHIVE | Northeast Times |
| Camps | Athletics site still says "Register for 2025 Summer Athletic Camps" (fjsummercamps.leagueapps.com). No basketball dates, ages or prices posted, so any camp block on the site is Sample | CONFIRMED | https://www.fatherjudgeathletics.com/category/camps-and-clinics/ |
| Sponsors | The program lists none | CONFIRMED (absence) | athletics site, booster page |
| Store | School wide spirit store at fatherjudgeshop.itemorder.com; nothing basketball specific | CONFIRMED | https://www.fatherjudgeathletics.com/ |
| Tickets | A Tickets link on the athletics site (/ticketing/); booster members get in to home games | CONFIRMED | same |
| Livestream | NFHS Network school page | CONFIRMED | https://www.fatherjudgeathletics.com/watch-live/ |
| Social | Program: @fjhoops on Instagram and X (from the lead record; CoBL embeds a post tagging @fjhoops). Athletics: @fjathletics, @FJAthletics | pages not opened | lead record; athletics site footer |
| Nike | "Nike Elite HS" in the bio is from the lead's search listing | UNVERIFIED | |

---

## 12. Press (19 items in `data.json > press`, headlines and links only)

Inquirer: state title (Mar. 30, 2025), PCL title 2025 (Feb. 23, 2025), PCL title 2026 (Feb. 22, 2026), Bill Koch feature (Feb. 27, 2026), Morton-Rivera feature (Feb. 21, 2026). City of Basketball Love: 2026-27 preview (Oct. 14, 2026), Westfield buzzer beater (Jan. 17, 2026), Morton-Rivera (Jan. 19, 2026), Roman win (Jan. 22, 2024), Kennedy buzzer beater (Dec. 18, 2022), Roantree hire (June 3, 2021). CatholicPhilly: state title (April 2025), scoring record (Feb. 2026). Northeast Times: back to back titles (Feb. 22, 2026), semifinal (Feb. 18, 2026), PCL title (Mar. 17, 2025), Hall of Honor (Nov. 6, 2022). College releases: Wake Forest (June 28, 2026), Temple (Nov. 12, 2025).

Two Inquirer headlines were not captured cleanly (Koch feature, 2026 final); data.json says so. Open the links to copy the exact headline before using them.

---

## 13. IMAGE GAPS

- No action or celebration photos gathered yet (waiting on the lead's Instagram pull). The one usable photo in hand is the school's own 2026-27 team photo.
- The banner on the athletics site (`_work/img/FJ_Basketball.png`: scoreboard 41-34, team with the PCL plaque, net cutting) is a three panel graphic; per the rules do not crop it into a card.
- No photo of the gym interior, the banners, or the trophies.
- No coach headshot from the school (CoBL and Inquirer photos are press photos: not usable).
- No historic team photos (1975, 1977, 1998). Design those banner and title pages to stand without photos.
- Logo is PNG only, no SVG. 1000 px is enough for a big hero mark.
- 6th Man Club logo is a JPG on white: needs a light panel or should sit in a white roundel.

## 14. What I could not get

- Overall records for 1955-56 to 1984-85 other than the two title seasons (coach totals cover them in aggregate).
- Gym capacity. Year the Crusaders name was adopted (the paper was called The Crusader in October 1954).
- Exact dates of the 1958 to 1998 finals. Attendance figures.
- A published 2026-27 roster with numbers, a 2026-27 staff list, and the three missing league dates.
- 2023 to 2026 All-Catholic teams, season stat leaders for any Roantree season, Kennedy's career points, Morton-Rivera's final total.
- Earlier Hall of Honor classes (six ceremonies before 2022).
- Rebounds, assists and other non scoring records: nobody publishes them.
- A series record for any rivalry.
- A full list of Division I alumni before 2023.

---

## 15. Conflicts between sources

| # | Item | Source A | Source B | What data.json does |
|---|---|---|---|---|
| 1 | 2024-25 overall record | 24-7: Inquirer, Mar. 30, 2025 (printed in the state final story) | 23-8: MaxPreps schedule page (31 games listed; includes a 44-69 loss to Woodmere Academy on Dec. 8, 2024 and 64-69 loss to Devon Prep). SI/Scorebook Live is incomplete for that season | `w` and `l` left null; both numbers in notes. Keep the record off the site or ask the coach. Wins by round are safe |
| 2 | Kennedy's points in the 2025 state final | 29: Inquirer and CatholicPhilly | 27: Wikipedia | Uses 29 |
| 3 | Bill Fox career wins | 545-269: Ted Silary, CoBL, Northeast Times (Mar. 2022) | 541: Northeast Times (July 2021) | Uses 545 |
| 4 | Fox season totals vs year by year | Coach table: 233-117 for 1987 to 1999 | Year by year table sums to 234-115 | Shows the coach table totals; season rows as printed |
| 5 | Tait overall record | 132-133: coach table, Northeast Times | Year by year sums to 131-133 | Uses 132-133 |
| 6 | When Fox retired | Ted Silary: last season 2004-05; Cahill coaches from 2005-06 | School history: "announced his retirement as Coach in September of 2006"; Northeast Times: "1975 to 2006" | Coach table ends Fox at 2004-05; no retirement date printed |
| 7 | First 1,000 point scorers | School history: Rodriguez first (2017), Johnson second (2021) | Ted Silary also credits Reeves (1,205) and Griffin (1,030) with career totals that include other schools | Lists Rodriguez, Johnson and Morton-Rivera as the Judge club; the other two in a separate multi school list |
| 8 | League record the year before Roantree | 2-10: Ted Silary, CoBL | 2-12: Inquirer (Feb. 23, 2025) | Uses 2-10 |
| 9 | 2025-26 league record and finish | 9-4, sixth seed: CoBL, CatholicPhilly, Inquirer | MaxPreps prints "11-4, 4th" (it counts playoff games) | Uses 9-4 and sixth seed |
| 10 | 2026 final: Nazir Tyler's points | 12: Inquirer | 10: Northeast Times | Detail text names both |
| 11 | 2026-27 opener | SI lists Nov. 28 vs Academy of the New Church, W 92-70 | Not on MaxPreps (which shows 3-4) | Game included with a note; record shown as 4-4 with the note |
| 12 | Dec. 2026 New York trip | MaxPreps: Dec. 27 and Dec. 29 | Lead's note from the school calendar: Dec. 27 and 28 in Brooklyn | MaxPreps dates, flagged |
| 13 | 2026-27 roster classes and heights | CoBL preview (Oct. 2026): Pacetti So. 6-4, Stanley So. 6-5, Mason Sr., Harris 6-8, Adedeji 6-9, Hamidu 7-1 | MaxPreps roster: Pacetti Fr., Stanley Fr. 6-3, Mason Jr., Harris 6-7, Adedeji 6-8, Hamidu 7-0; still lists 2026 graduates and a duplicate Harris | Uses CoBL; MaxPreps only for numbers, flagged |
| 14 | Dec. 14, 2024 score vs Imhotep | 53-51: MaxPreps | 53-31: SI | Uses 53-51 |
| 15 | Spellings | Ted Silary's pages spell some names two ways: Penny/Penney, Cancelliere/Cancellieri, Halloran/Holloran, Heinrich/Henrich | | Kept as each page prints them; pick one per player at build time (the scoring page spellings are the fuller record) |
| 16 | Kyle Jones 2021-22 league line | 12 games, 175 points, 14.6: Judge scoring page | 11 games, 174 points, 15.9: All-Catholic page | Each list keeps its own figure |
| 17 | Program handle | @fjhoops (lead record) | a second X account, @JudgeBball, also exists (lead record) | Uses @fjhoops |

---

## 16. Their current web presence: the weak spot (verified today, Dec. 24, 2026)

The basketball page on the school's athletics site (https://www.fatherjudgeathletics.com/father-judge-basketball/) is a headline with nothing under it. On the same site the camps page still says "Register for 2025 Summer Athletic Camps", the boosters page reads "No Booster Officers and Members Posted Yet", and its 6th Man Club link (friendsoffatherjudge.com/bfj-6mc.html) lands on a password wall. The school site lists the coach's name in a table and nothing else.

One sentence for a text: "Two straight Catholic League titles and a state championship, and the basketball page on the school's athletics site is still a headline with nothing under it."

---

## 17. Phase 2 addendum (build day, Dec. 24, 2026)

New facts confirmed while building, all from the program's own Instagram pictures in `_work/ig/` (looked at one by one):

| Fact | Status | Source |
|---|---|---|
| The December 2026 Hawaii event is the 'Iolani Classic in Honolulu. The program's graphics give the Wasatch Academy game as 1:00 AM Eastern on Dec. 21 and the CIA Bella Vista game as 10:00 PM Eastern on Dec. 22 | CONFIRMED | `_work/ig/028.jpg`, `_work/ig/029.jpg` (@fjhoops posts of Dec. 21 and 22, 2026) |
| 2026 postseason sites: District 12 final at Archbishop Ryan (Feb. 28); PIAA first round at Judge (March 7), second round at Reading High (March 11), quarterfinal at Cardinal O'Hara (March 14), semifinal at Bensalem (March 17) | CONFIRMED | `_work/ig/019.jpg` to `023.jpg` (@fjhoops game day posts) |
| Derrick Morton-Rivera was the Northeast Times Male Athlete of the Year at the 40th Northeast Sports Awards | CONFIRMED | plaque in `_work/ig/014.jpg` (@fjhoops, May 27, 2026). The year line on the plaque is not legible; the site files it under 2025-26 |
| The gym hangs PCL championship banners, plus City, District XII and PIAA banners; the PIAA banner lists 2009 soccer, 2023 baseball, 2025 basketball | CONFIRMED | `_work/ig/009.jpg`, `_work/ig/011.jpg` |

One more conflict: MaxPreps prints 7:00 PM on Dec. 22 and 8:00 PM on Dec. 21 for the last two Hawaii games; the site uses the program's own times.

How the rulings were applied on the site:
- 2024-25 shows 23-8 (the full game list total) on the season table and its own page, with "the Inquirer printed 24-7" beside it. It is not in the hero, the ticker, the count up numbers or the chase bars.
- Roantree's career record (77-51 through 2025-26, counted) appears on the coach page and in the head coach table only, with the counted note.
- The all time record on the History and Every Season pages is Ted Silary's 1,046-628 through 2021-22 plus the seasons since, with that note. It is not on the home page.
- No jersey numbers. The roster has names, classes, positions and heights.
- Spring-Ford appears as a plain opponent in the 2025 and 2026 PIAA rows and one deep run line. Those are the only scrub hits.
- One misprint in the source was corrected in the Every Scorer table: Ted Silary's page prints Justin Blythe's 2018-19 average as 57 (52 points in 9 games); the site shows 5.8.

Photos used (all looked at): 14 from the school athletics site's 2026 Basketball gallery (media day portraits, the team photo, the group under the scoreboard) and 7 from @fjhoops (trophy table, graduation rings, signing day, senior banners, two camp photos, the Honolulu team photo). Skipped: every graphic and flyer, and the posts by other accounts (PCLSN, ELITE HS Scouting, GG's, Bob Long Sports, Philly Sports Digest, a film account, a player's own account).

---

## 18. Photo pass: alumni and championships (Dec. 24, 2026)

Second Instagram batch (`_work/ig2/`, 43 files) was looked at on contact sheets and at full size where it mattered. It is almost all graphics (game day flyers, final score cards) and pictures by other accounts (PCLSN, Anthony Sorgi, a film account). None of it is a clean team photo from the program itself, so nothing from ig2 is on the site as a picture. It did confirm facts (all from @fjhoops game day posts):

| Fact | Source |
|---|---|
| 2025 postseason sites: PCL quarterfinal Feb. 13 at Judge; PCL semifinal Feb. 19 and final Feb. 23 at the Palestra; District 12 final Feb. 28 at La Salle University; PIAA first round March 8 at Judge, second round March 12 at Norristown, quarterfinal March 15 at Easton, semifinal March 22 at Norristown, final March 29 at the Giant Center | `_work/ig2/104.jpg`, `106` to `110`, `114`, `116`, `118` |
| 2026: PCL quarterfinal vs Roman Catholic on Feb. 13 was played at Holy Family (CatholicPhilly had said Judge "will visit" Roman); semifinal Feb. 18 and final Feb. 22 at the Palestra | `_work/ig2/013.jpg`, `019.jpg`, `021.jpg`, `014.jpg` |
| Kevair Kennedy was first team All-Catholic ("1st Team PCL") in 2025 | `_work/ig2/119.jpg` (@fjhoops, Feb. 10, 2025) |

### Source table

| Person or title | Photo used | Source | If no, why |
|---|---|---|---|
| Kevair Kennedy (Wake Forest) | yes | Official 2026-27 roster headshot, godeacs.com roster page (lists Philadelphia, Pa., last school Father Judge). Image served by images.sidearmdev.com | |
| Ernest Shelton (Boston College) | yes | Official 2026-27 roster headshot, bceagles.com roster page (lists Philadelphia, Pa., last school Father Judge). Image served by images.sidearmdev.com | |
| Derrick Morton-Rivera (Temple) | yes | Official 2026-27 roster headshot, owlsports.com roster page (lists Philadelphia, Pa., last school Father Judge). Image served by images.sidearmdev.com | |
| Everett Barnes (Loyola Maryland) | no | | The headshot sits on loyolagreyhounds.com under /images/, which that site's robots.txt disallows. Initials tile shown |
| Max Moshinski (Iona) | no | | Same: ionagaels.com/images/ is disallowed by robots.txt. Initials tile shown |
| Rocco Westfield (Merrimack) | no | | Same: merrimackathletics.com/images/ is disallowed by robots.txt. Initials tile shown |
| George Sutor (ABA) | no | | His Wikipedia article carries no photo and the Commons search API was rate limited at build time. Initials tile shown |
| All other greats (Penny, Andreoli, Clancy, Reeves, Rodriguez and the rest) | no | | No photo found on the program's Instagram batches, the school sites or Commons. Rows are text only |
| 2025 PIAA state title | yes, 2 | Program Instagram (@fjhoops): the PIAA banner in the gym reading "2025 Basketball" (crop of the June 2026 camp photo), and the seniors with rings and state gold medals at graduation (June 3, 2026) | No team with trophy photo from Hershey was found that is the program's own and unmarked |
| 2025 Catholic League title | yes, 1 | School athletics site: the Palestra scoreboard panel of its basketball banner (34 to 41 at 0.0) | The same banner has a team with the plaque panel and a net cutting panel. Not used: the school's crop cuts two faces at the edge of the team panel, and nothing in the net panel proves the year |
| 2026 Catholic League title | yes, 1 | Program Instagram (@fjhoops, May 27, 2026): the plaque reading 2025-26, the game ball in its net, the scoring record ball | The celebration photos in ig2 are PCLSN's (watermarked) |
| 1975, 1977, 1998 Catholic League titles | no | | No photograph found in any allowed source. Banner tiles stand in |
| Banners in the gym | yes | Program Instagram (@fjhoops, June 2026 camp photos): the PCL banners over the floor | |

Note for the lead on the three headshots that are used: all six colleges run the same roster platform and every one of their robots.txt files disallows `/images/` on the college's own host. Wake Forest, Boston College and Temple serve the roster headshots from a separate image host (images.sidearmdev.com), which has no robots.txt, so those three were allowed by the rule as written. If you would rather treat the colleges' own `/images/` rule as covering them too, delete the three files in `public/photos/alumni/` and the `photo:` fields in `src/data/alumni.js`; the initials tiles take over.

Where the pictures are on the site: headshots on Next Level, All Time Greats (Kennedy, Morton-Rivera) and the home alumni strip; championship pictures on the Championships page beside each title, one on the home banner block, and in Photos. Photo credits are on the Photos page and at the foot of All Time Greats.

---

## 19. Second pass: player pages, more pictures, the builder note (Dec. 24, 2026, night)

**Player stats, what is really published.** MaxPreps shows "Player Stats Not Entered" for 2026-27 and 2025-26. The league site (aopathletics.org) keeps its stat sheets under /documents/, which its robots.txt disallows. So the only real numbers are box scores printed in game stories:

| Game | Lines for current players | Source |
|---|---|---|
| Jan. 22, 2024, W 76-62 Roman Catholic | Tyler 16 | City of Basketball Love box score |
| Jan. 9, 2026, L 63-64 Bonner-Prendergast | Adedeji 22 (game high) | City of Basketball Love, Jan. 19, 2026 |
| Jan. 16, 2026, W 69-68 Roman Catholic | Adedeji 16, Tyler 2, Copeland 2 | City of Basketball Love box score |
| Jan. 19, 2026, W 71-36 Cardinal O'Hara | Tyler 16, Adedeji 6, Copeland 4, Mason 4, Harris 2 | City of Basketball Love box score |
| Feb. 18, 2026, W 52-46 Archbishop Wood | Adedeji 7 pts 7 reb 3 blk; Tyler 3 pts 2 reb 2 blk; Copeland 5 pts 2 stl 1 reb | CatholicPhilly.com |
| Feb. 22, 2026, W 55-52 Neumann-Goretti | Tyler 10 | League site and Northeast Times (settles conflict 10: the Inquirer's 12 is the outlier) |

Five of the eleven players have at least one printed line; six have none. Nothing is published for 2026-27 yet. No averages or totals are shown because none exist.

**Player photo proof.**

| Player | Photo | Proof |
|---|---|---|
| Nazir Tyler | yes | The program's own graphic (@fjhoops, May 15, 2026) names him in the No. 3 uniform; No. 3 in the school's 2026-27 media day gallery |
| Jamal Hamidu | yes | His commitment graphic names him and shows his face; same player is No. 10 in the gallery; No. 10 on the MaxPreps roster |
| Jeremiah Adedeji | yes | A commitment graphic names him and shows his face; same player is No. 2 in the gallery; No. 2 on the MaxPreps roster |
| Khory Copeland, Evan Pacetti, Rahkiy Mason, Uri Stanley | yes | Jersey number on the published MaxPreps roster (0, 1, 11, 13) matching the gallery. This is number only. Three other numbers on the same roster checked out against named pictures, but the lead may want to confirm these four |
| Brian Koski, Rezon Harris Jr., Tyce Harbin, Dylan Meade | no | No published number or named picture. The gallery's unassigned numbers are 4, 12, 14, 15, 20, 22, 24 |

**Alumni.** Max Moshinski and Rocco Westfield now use crops from the program's own signing day post (April 23, 2026): the Iona and Merrimack shirts at the table, and Moshinski's face matches his named senior banner. Everett Barnes and George Sutor still have none. Commons was searched again with a descriptive client name: "Sutor Kentucky Colonels basketball" returned 0 files; the exact phrase searches kept answering busy or 429.

**Staff.** Marc Rodriguez '17 is the strength and conditioning coach (Northeast Times, Feb. 18, 2026, Internet Archive copy of 2026-04-14). No allowed page shows any coach with his name, so the head coach and all four staff rows show initials.

**One thing the lead should know about a source.** cityofbasketballlove.com's robots.txt allows general readers but names AI agents as disallowed. I read that file only during this pass; its pages had already been fetched in phase 1 with a browser user agent. I have not fetched that site since. The site shows only facts, headlines and links from it, no text or photos.

**New conflict.** The league site gives Father Judge's record as 14-10 after the 2026 semifinal and 15-10 after the final; the MaxPreps game list has 15-11 at that point (final 18-12, which City of Basketball Love also prints). Site keeps 18-12.

## 20. Third Instagram batch: more pictures (Dec. 24, 2026, late)

Source: `_work/ig3/`, 197 slides the lead pulled from Instagram, with `captions.json`. Captions in that file are cut off at about 250 characters, so anything named later in a caption was not readable. Every slide was looked at on the contact sheets and every kept picture again at full size.

**Left out, and why.**

| Slides | Post | Why |
|---|---|---|
| 011 to 022 | @zuc.arw, Dec. 15, 2026 | A photographer's own account; every frame carries his mark |
| 029 to 032 | @nolanfilmzz, Nov. 12, 2026 | A photographer's own account |
| 108 | @phillysportsdigest, Feb. 22, 2026 | A news outlet's post, photographer credited |
| 132 to 143 | @phillyhoopgroup, June 22, 2025 | Another account |
| 107 | @fjhoops, Mar. 19, 2026 (the team at the Palestra for the anthem) | The caption is cut off, so it cannot be seen whether a photographer is credited, and the game is not named. LEAD: worth a look at the full caption |
| 043 to 078, 144 to 179 | Summer camp, 2025 and 2026 | Young campers, not the high school team |
| 079, 080, 096 to 101, 121 to 131, 195, 196 | Schedule, roster and award graphics | Graphics, not photographs (080 and 096 to 101 were used as proof of names and numbers) |
| 024 to 026, 103 to 106, 092, 192, 181, 194 | Signing day and banquet family pictures, dinners | Parents, brothers, sisters and a baby are in them |
| 082, 083 | Graduation, June 2026 | Cigars in hand |
| 094 | Derrick Morton-Rivera with his award poster | The top of his head is cut off by the frame |
| 119, 120 | Hall of Honor day, Nov. 2, 2025 | Nobody in the pictures is named in the readable caption |
| 000, 001, 008 to 010 | Hawaii | Only 480 pixels wide |

**Kept (30 new files).** Site copies are in `public/photos/more/`, `public/photos/alumni/` and `public/photos/players/`; the script is `_work/tools/ig3_photos.py`.

| Picture | Slide and post | Proof of what it is |
|---|---|---|
| 2025 titles: trophy table, jacket front and back, team at the banquet, six seniors with framed jerseys | 182, 184, 187, 188, 189; @fjhoops, May 29, 2025, https://www.instagram.com/fjhoops/p/DKPiz3GNrTR/ | Caption: the 2024-25 banquet. The PIAA trophy and the league plaque are on the table; the jacket is stitched "2025 PCL & State Champions" |
| Seven seniors graduate | 180; June 5, 2025, https://www.instagram.com/fjhoops/p/DKf-JIPp921/ | Caption: "our 7 seniors who graduated today" |
| 2026 title: plaque table, banquet room, team and coaches, team, eight seniors with framed jerseys | 084 to 088; May 27, 2026, https://www.instagram.com/fjhoops/p/DY2BzYBlX1o/ | Caption: the 2025-26 banquet "last night" (so May 26). The plaque reads Philadelphia Catholic League Championship, Boys Basketball 2025-26 |
| 2025-26 team photos (blue and charcoal), six seniors, a group of four and a group of three | 110 to 113, 115; Nov. 27, 2025, https://www.instagram.com/fjhoops/p/DRkvzXDlcoV/ | The program's own media day post; it credits @jaydoefilms, and the site repeats that credit |
| Max Moshinski and Rocco Westfield with their award posters | 093, 095 (same banquet post) | Each poster has his name printed on it |
| Pearl Harbor, the staff under the tournament banner, two all tournament plaques | 002 to 004; Dec. 23, 2026, https://www.instagram.com/fjhoops/p/DhTrlA4lXXM/ | Caption: the Hawaii trip. The plaques read 'Iolani Classic All-Tournament Team. Neither player is named, so the site does not name them |
| Signing day: three seniors, with the coaches, with the team | 023, 027, 028; Nov. 14, 2026, https://www.instagram.com/fjhoops/p/DfudVJCFYGn/ | Caption: three seniors signed Division I letters |
| Everett Barnes, Anthony Lilly, Kevin Beck, Dylan Handley, Nick Lilly (college roster photos) | 035 to 038, 042; Nov. 2, 2026, https://www.instagram.com/fjhoops/p/DfQCmfAndl-/ | The caption names Kennedy, Shelton, Barnes, Anthony Lilly, Beck and Handley in slide order, and each jersey shows the college. Elizabethtown's 2026-27 roster (https://etownbluejays.com/sports/mens-basketball/roster) lists No. 21 Anthony Lilly, Jr., F; No. 10 Dylan Handley, So., G; No. 15 Nicholas Lilly, Fr., G, all from Father Judge, and the numbers match the pictures. Montclair State's (https://montclairathletics.com/sports/mens-basketball/roster) lists No. 35 Kevin Beck, So., F, Father Judge |

The Barnes picture is Loyola's own roster headshot. Loyola's site forbids robots from its image folder, so I never downloaded it from there; this copy is the one the program posted and the lead pulled.

**Alumni added.** Anthony Lilly, Dylan Handley, Nick Lilly (class of 2026, from the April 2026 signing post) and Kevin Beck are now on the Next Level page with their roster photos. Level is left blank because neither roster page states the division. No game lines were looked up for them.

**Coaches.** No readable caption names a coach beside a face, so the head coach and the four staff rows still show initials. The Coaching Staff page now has two group pictures (the staff under the 'Iolani Classic banner; team and coaches at the 2026 banquet) with a line saying the posts do not say who is who.

**Players: one correction and two new portraits. LEAD: please confirm.**

Slide 080 is the program's own roster graphic for the Philly Live event, posted June 11, 2026 (https://www.instagram.com/fjhoops/p/DZdiot6lc0v/). It reads: 0 Khory Copeland, 1 Rezon Harris, 2 Jeremiah Adedeji, 3 Nazir Tyler, 4 Deuce Meade, 10 Jamal Hamidu, 11 Rahkiy Mason, 13 Uri Stanley, 15 Logan Corkery, 21 Brian Koski, 23 Tyce Harbin, 35 Evan Pacetti.

- It agrees with MaxPreps on Copeland (0), Mason (11) and Stanley (13), so those three pairings now rest on the program's own roster as well.
- It disagrees with MaxPreps on No. 1. MaxPreps has Pacetti at 1 and Harris at 5; the program has Harris at 1 and Pacetti at 35. The program's own roster is the better source (MaxPreps still lists graduates), and nobody wears 5 in the 2026-27 media day gallery. So the No. 1 pictures moved from Evan Pacetti to Rezon Harris Jr., and Pacetti is back on initials. This overrides the lead's ruling that the MaxPreps pairings were fine, for this one player only, because the new source contradicts it.
- No. 4 in the gallery is now paired with Dylan Meade. The roster graphic calls him Deuce Meade (class of 2030, guard, 6-3); the season preview calls him Dylan Meade (freshman, guard, 6-3). I have taken those as one player.
- Caution on both: this is a summer roster. Nos. 21, 23 and 35 are not in the fall media day gallery at all, so at least three players changed numbers after June. If Harris or Meade also changed, these two pairings are wrong. A game program or one look from the coach settles it.
- Brian Koski, Tyce Harbin and Evan Pacetti have no picture: nothing published ties a 2026-27 number or a caption to them. The gallery numbers with no name are 12, 14, 15, 20, 22 and 24.
- Logan Corkery (No. 15, class of 2027, guard, 6-0) is on the June roster but not in the season preview, so he is not on the site's roster. LEAD: check.

**Conflict added.** No. 1 in 2026-27: Rezon Harris (program roster graphic, June 2026) against Evan Pacetti (MaxPreps). Site follows the program.

**Photo counts, before and after this batch.**

| | Before | After |
|---|---|---|
| Championship pictures on the Championships page | 6 | 18 |
| Current players with a named portrait | 7 of 11 | 8 of 11 |
| Alumni in college with a photo | 5 of 6 | 10 of 10 |
| Coach and staff pictures | 0 | 2 group pictures, nobody named |
| Photo files on the site (not counting the booster club logo) | 101 | 131 |
| Entries on the Photos page | 87 | 111 |
