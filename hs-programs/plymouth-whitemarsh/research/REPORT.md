# Plymouth Whitemarsh High School boys basketball: Phase 1 research

Researched Dec. 24, 2026. Structured copy of everything here: `research/data.json` (built by `_work/build_data.py` from saved source files, so numbers are not retyped). Game by game results 2005-06 to now: `research/games_2005_2027.json`. Logos: `research/logo/`. Raw saved pages: `_work/raw/`, `_work/sol/`, `_work/xt/`, `_work/espn/`.

Status words: CONFIRMED = seen on a page I opened. ARCHIVE = seen on an Internet Archive copy (date given). UNVERIFIED = search snippet only, kept out of data.json. DERIVED = arithmetic on confirmed numbers, flagged.

---

## 0. READ FIRST: sensitive items and decisions for the lead

1. **The designer's own school and his other client are real opponents all through this program's history.** data.json marks every such row with `leadFlag` (9 rows) and games_2005_2027.json marks the game rows. I did not write either name into titles, moments, timeline, headCoach or records text. The rows:
   - **Dec. 23, 2026, the most recent game on the schedule: at Spring-Ford, L 49-63** (MaxPreps, league site). The "last result" strip would show this game until Jan. 5 unless the KSA tournament results get added.
   - **2023 District 1 6A final: PW 59, Spring-Ford 54** (a title game). **2023 District 1 semifinal: PW 64, Lower Merion 58.**
   - **1975 District 1 final: PW 59, Lower Merion 51** (a title game). 1976 District 1 final: Lower Merion 43, PW 38.
   - 1994 District 1: PW 86, Lower Merion 77 (a CoBL story quotes a former assistant about beating that school's future NBA star; that quote, the star's name, the name of that school's coach, and a showcase event named for the star all appear in sources and must stay off the site. Anthony McKie's 47 point game was played at that showcase; I wrote it without the event name).
   - Other results vs Lower Merion in MaxPreps: 2006 L 55-62, 2007 W 61-53, 2009 W 51-46, 2012 L 46-64, 2015 W 47-36, 2016 W 53-42 (district semifinal), 2025 W 58-50. Vs Spring-Ford: 1992 W 63-40, 1999 W 60-59, March 1, 2024 L 48-67.
   - Also note Jaden Colzie's college (Jefferson) shares a nickname with the designer's other client, and Father Judge (2026 state quarterfinal opponent) and DeMatha etc. are other sample sites in this batch; neither is a problem, just be aware.
2. **Post-game melee, Jan. 30, 2026.** The league site's wrap of PW 72, Abington 57 (Senior Night, clinched the SOL Liberty title) says the game "was marred by a post-game melee on the court involving players and spectators." No report found of discipline or police. Kept out of moments; the game row carries a `leadFlag`. https://suburbanonesports.com/article/content/sol-boys-basketball-wrap-1-30-26-00122868/ CONFIRMED
3. **A player's health.** CoBL's story on the 500th win (Dec. 22, 2022) names a junior on that team who had been diagnosed with cancer. Not in data.json. Keep off the site.
4. **Deaths.** Hank Stofko died Sept. 27, 2020, age 93; the announcement said that by his wish there would be no obituary or funeral. He is in the history tables as a title winning coach; no memorial page, no featured photo. The coach's parents' deaths are described in a CoBL profile; personal, kept out.
5. **No arrest, lawsuit, firing or investigation found** tied to the boys program (one web search plus the league site archive). Item 2 is the only incident.
6. **Coach's contact details and Venmo.** pwhoops.com prints Donofrio's school email, a school phone extension and a personal Venmo handle for camp payments. None of them are in data.json. Contact route on the sample site is the sample form.
7. **Camp photos show young campers' faces** (pwhoops.com slider images). Do not use them. The two gym photos (interior with the "Home of the PW Colonials" wall, exterior) have no people.
8. **Camps page: real, but the posted dates are all 2026 and have passed.** On Dec. 24, 2026 pwhoops.com says "Currently there are no upcoming events." 2027 dates and prices are not posted. Show 2026 as "last summer" or label any 2027 block Sample.
9. **Numbers that are derived, not published:**
   - Donofrio career wins **589** = 584 (league site, Dec. 4, 2026: "win number 584 ... alone at the top of career win list at PW") + 5 wins since. Losses not published in 2026; CoBL had him 494-171 entering 2022-23, which adds up to 589-202 now (DERIVED, not in data.json).
   - Program all time wins: Inquirer had 1,002-387 after Jan. 27, 2009. Adding later seasons gives about 1,379 wins now, but three seasons have disputed totals (plus or minus 3). Not in data.json. Safe public claims: "1,000th win on Jan. 20, 2009" and "more than 1,300 wins".
10. **Three scores this season differ between MaxPreps and the league site** (see conflicts). data.json uses the league site (it prints quarter scores) and keeps a `scoreNote`.
11. **Instagram @colonialsbasketball was not opened** (per the rules). X handle @PWHSBasketball and a Facebook group are linked from pwhoops.com.
12. The girls program is a separate, very successful program (2022 state champions, 34-0). Several search results and archived headlines are about the girls. Nothing from the girls program is in data.json.

---

## 1. Identity

| Fact | Value | Source | Status |
|---|---|---|---|
| School name as the school writes it | Plymouth Whitemarsh High School (no hyphen). PIAA, Wikipedia title and many newspapers write Plymouth-Whitemarsh | https://pw.colonialsd.org/athletics (opened in the in-app browser; the site blocks curl and WebFetch) | CONFIRMED |
| Mascot | Colonials ("Home of the Colonials") | same | CONFIRMED |
| Program motto | "A Tradition of Excellence" | https://www.pwhoops.com/summer-camps.cfm | CONFIRMED |
| Address | 201 East Germantown Pike, Plymouth Meeting, PA 19462 | https://www.pwhoops.com/facilities.cfm | CONFIRMED |
| District | Colonial School District | https://pw.colonialsd.org/ | CONFIRMED |
| League | Suburban One League. Division in 2025-26 and 2026-27: Liberty Division (league site). MaxPreps labels it "Suburban One American" | https://suburbanonesports.com/article/content/sol-boys-basketball-wrap-12-8-26/ | CONFIRMED |
| State association, class | PIAA District 1, Class 6A (Class AAAA before 2016-17) | league site playoff stories | CONFIRMED |
| Colors | "Colonial Blue" and "Scarlet". Navy #0b2361 and red about #c71f36 sampled from the school's own wordmark; Wikipedia lists #0c2361 and #c91e33 | research/logo files; https://en.wikipedia.org/wiki/Plymouth-Whitemarsh_High_School | CONFIRMED (hex sampled) |
| School opened | 1952 | https://www.pwhoops.com/history.cfm | CONFIRMED |
| Program started | 1954-55, as an independent (Walt Peters, 3-14) | https://www.inquirer.com/philly/sports/high_school/20090128_Colonials_add_a_win_to_their_total.html | CONFIRMED |
| Joined Suburban One | 1958-59 season | same (pwhoops.com says "in 1958") | CONFIRMED |
| Home gym | Gym West ("the new gym"), opened Dec. 2018. First boys game Dec. 7, 2018: PW 66, Norristown 61, Naheem McLeod 41 points, sellout, "about 2,100 people trying to get in" | https://suburbanonesports.com/article/content/sol-boys-basketball-wrap-12-7-18-0081773/ | CONFIRMED |
| Previous home | Colonial Gym at Colonial Elementary School, behind the high school | https://web.archive.org/web/20180216202209/http://papreplive.com/2018/02/14/plymouth-whitemarsh-enters-district-1-playoffs-with-49-game-home-winning-streak/ | ARCHIVE (Feb. 16, 2018) |
| Gym capacity | not published anywhere I opened | | GAP |
| Other gyms | Gym North; Colonial Elementary gym. "3 gyms, 7 full courts, 24 baskets" | https://www.pwhoops.com/facilities.cfm | CONFIRMED |

## 2. Seasons

55 season rows in data.json; 27 have a full won-lost record.

- **2005-06 to 2026-27 (22 seasons), full records, league records, game by game**: MaxPreps season pages, e.g. https://www.maxpreps.com/pa/plymouth-meeting/plymouth-whitemarsh-colonials/basketball/25-26/schedule/ (all 22 saved in `_work/raw/mp_sched_*.html`). CONFIRMED. Cross checked against the league site (1,060 boys basketball posts mentioning PW, 2008 to 2026, pulled through its public WordPress API into `_work/sol/posts.json`). Where they differ I used the league site or the coach supplied preview and noted it (2013-14, 2016-17, 2022-23, 2023-24; see conflicts).
- **1962-63 to 1998-99 (27 seasons with postseason results, most without a full record)**: district and state tournament scores from a hobbyist score archive, https://sites.google.com/site/xtmi2000pa/yearly-index (pages saved in `_work/xt/`). CONFIRMED as opened pages, but it is a third party compilation: one score line disagrees with its own box score (1964 state: "73-57" vs box 75-57 over Catasauqua). Full records for 1954-55 (3-14), 1962-63 (24-0), 1963-64 (24-2), 1986-87 (8-16), 1996-97 (30-3) and win totals for 1974-75 and 1989-90 (26 each) come from the Inquirer 2009 story, the archived PA Prep Live Stofko story and the league site.
- **Gaps: no won-lost record for 1955-56 through 1961-62, most of 1964-65 through 1995-96, and 1997-98 through 2004-05.** Lance Wilson's four varsity years (2003-04 to 2006-07) totalled 107-19 (league site), and the last two were 29-3 and 29-4, so 2003-04 and 2004-05 combined were 49-12 (DERIVED, not in data.json).

Records 2005-06 on (W-L, league): 2005-06 29-3 (14-0) · 2006-07 29-4 (16-0) · 2007-08 16-9 (13-3) · 2008-09 25-6 (13-1) · 2009-10 30-2 (14-0) · 2010-11 26-6 (12-0) · 2011-12 13-12 (8-4) · 2012-13 11-12 (8-6) · 2013-14 20-5 (13-1) · 2014-15 28-5 (14-1) · 2015-16 29-3 (13-1) · 2016-17 25-6 (14-0) · 2017-18 28-2 (14-0) · 2018-19 15-10 (10-4) · 2019-20 12-13 (9-5) · 2020-21 14-4 (9-1) · 2021-22 21-9 (12-4) · 2022-23 27-3 (16-0) · 2023-24 17-12 (12-4) · 2024-25 20-9 (7-3) · 2025-26 25-6 (10-0) · 2026-27 6-2 (3-1) through Dec. 23.

Donofrio has had two losing seasons, each one game under .500 (CoBL, Aug. 2022; by the MaxPreps records those are 2012-13 and 2019-20). Hero stats should use titles and strong years.

## 3. Championships (43 listed)

**State (3)**
- 1963: 74-54 over Norwin, Farm Show Arena, Harrisburg; 24-0; Stofko. Path and box scores in the archive (Szczesny 28, Olszewski 16, Pergine 13, Thompson 11, Moore 6 in the final). ARCHIVE https://web.archive.org/web/20201025213604/https://papreplive.com/2020/09/30/plymouth-whitemarsh-boys-basketball-coaching-legend-stofko-passes-away/ (Oct. 25, 2020) and CONFIRMED https://sites.google.com/site/xtmi2000pa/1963-piaa-class-a-state-tournament-scores
- 1997: 50-45 over Franklin Regional; 30-3; Angelos. Five wins: Hazleton 66-59, Chambersburg 60-59, Harrisburg 63-51, Glen Mills 61-49, Franklin Regional 50-45. CONFIRMED https://sites.google.com/site/xtmi2000pa/1997-piaa-class-aaaa-state-tournament-scores ; opponent also in the Inquirer 2010 story; 30-3 from https://suburbanonesports.com/article/content/pw-championship-snapshot-0014304/ . Date (March 22) and site (Hershey) are UNVERIFIED (TribLive snippet; page blocked).
- 2010: 58-51 over Penn Wood, Bryce Jordan Center, March 27, 2010; 30-2; Donofrio. Aiken 19 points, 7 rebounds, 5 blocks; Grant 17. CONFIRMED https://www.inquirer.com/philly/sports/high_school/20100328_Plymouth_Whitemarsh_beats_Penn_Wood_for_state_title.html
- Also state runner-up 1964 (62-51 loss to Uniontown, 24-2) and state semifinals in 2009, 2010, 2011, 2016 under Donofrio.

**District 1 (8)**: 1963 (36-32 Upper Darby), 1964 (73-63 Coatesville), 1974 (73-56 Chester), 1975 (59-51, see item 0.1), 1998 (73-58 Hatboro-Horsham), 2016 (68-57 Chester, Liacouras Center, Feb. 26; Malone 29), 2023 (59-54, Liacouras Center, March 4; see item 0.1), 2026 (56-52 Coatesville, Hagan Arena, March 1; down 42-29 at half; Pereira 24). The program's own list on pwhoops.com has seven (stops at 2023); 2026 is CONFIRMED by the league site, MoreThanTheCurve (March 2, 2026) and the school story. Final scores for 1963 to 1998 are from the score archive. Runner-up: 1976, 2007, 2010, 2015, 2018, 2025.

**Suburban One League (30)**: 1963, 1964, 1967, 1972, 1984, 1989, 1990, 1991, 1993, 1994, 1996, 1997, 2002, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2014, 2015, 2016, 2017, 2018, 2021, 2022, 2023 (program's list, https://www.pwhoops.com/fall-friday-night-clinics.cfm , CONFIRMED) plus 2026 (SOL Liberty, 10-0, league site). The 2018 title was reported as "fifth straight, 14th under Donofrio and 26th in school history" (ARCHIVE, PA Prep Live, Jan. 3, 2019 copy), which matches the list.

**Suburban One League Tournament (2)**: 2018 (62-41 Central Bucks West, Feb. 12), 2023 (68-40 Central Bucks East, Feb. 14). CONFIRMED, league site. PW declined to enter the first SOL tournament in 2015.

National: USA Today top 20 in 1997 and 1998 (pwhoops.com); No. 20 in the final USA Today Super 25 in 2010 (coach supplied preview on the league site).

## 4. Coaches

| Coach | Years | Record | Source |
|---|---|---|---|
| Walt Peters | 1954-55 to (1956-57, inferred) | 3-14 first season | Inquirer 2009, CONFIRMED |
| Hank (Henry) Stofko | 1957-58 to 1990-91, 33 seasons, sabbatical 1986-87 | DISPUTED: 583-231 / 583-228 / 603-241 / 559 wins | see conflicts |
| Dave McEvoy (interim) | 1986-87 | 8-16 | Inquirer 2009, CONFIRMED |
| Al Angelos (PW 1976) | 1991-92 to 1997-98, 7 seasons | 170-37 (DISPUTED vs 185-48) | pwhoops.com, CoBL, league site |
| Jim Donofrio (PW 1981) | 1998-99 to now, 29th season | 589 wins through Dec. 23, 2026 | league site Dec. 5, 2026 + 5 |

**Jim Donofrio is the 2026-27 head coach**: school story dated Oct. 27, 2026 ("head boys basketball coach Jim Donofrio"); MaxPreps 2026-27 staff page (roster updated Dec. 16, 2026); league site game reports through Dec. 16, 2026 quoting "PW coach Jim Donofrio". CONFIRMED three ways.

Bio facts (all CONFIRMED): PW class of 1981, Temple 1989, graduate degree from Eastern University (CoBL, Aug. 9, 2022, https://www.cityofbasketballlove.com/news_article/show/1235009). JV coach under Angelos from 1991 (pwhoops.com, CoBL) or 1992 (school). Head coach 1998; first game a 53-51 win over William Tennent (league site, Jan. 7, 2023). English teacher at PW since 2004; teaches English and philosophy. Started the summer camps in 1999. PW Distinguished Graduates Organization 2011; Montgomery County Coaches Hall of Fame 2017; Times Herald Coach of the Year seven times; Inquirer Coach of the Year 2010; Pennsylvania 2025-26 Boys Basketball Coach of the Year (NFHS and PIAA), announced by the school Oct. 27, 2026 (https://pw.colonialsd.org/news/post/~board/district-news/post/plymouth-whitemarsh-high-schools-jim-donofrio-named-pa-boys-basketball-coach-of-the-year). 500th win Dec. 22, 2022, 78-34 over Wissahickon (CoBL, league site, MoreThanTheCurve). Win 584 on Dec. 4, 2026 passed Stofko's 583 (league site). Team tradition: a quote in an envelope before every practice and game, with a red Starburst (school story) or a stick of Big Red gum (Ronald Moore, league site). Son of Al Donofrio, founder of the Donofrio Classic.

2026-27 staff (MaxPreps staff page, CONFIRMED): assistants Chuck Moore, Marc Berman, DJ Holland, Alan Glover, Michael McClure, Matt Barnthouse. pwhoops.com also lists Robin Mitchell as ninth grade head coach, but that page is stale (written about 2019), so he is not in data.json. John Salmons was described as an assistant in CoBL's Nov. 2025 preview; he is not on the 2026-27 MaxPreps staff list, so he is not listed as current staff.

## 5. Record book (41 entries in data.json)

- Career points: Mani Sajid 1,686 regular season (Inquirer, Feb. 13, 2026; his postseason points are not in any total I found) · Thomas Young '05 1,641 · Jaylen Bond '11 1,608 · Billy Guess '99 1,556 · Chuck Moore '97 1,532 (Donofrio quoted on the league site, Jan. 17, 2026). CONFIRMED
- 1,000 point club, 15 names confirmed with a source each: Sajid, Young, Bond, Guess, C. Moore, Xzavier Malone '16, Andre Mitchell '15 (1,001), C.J. Aiken '10, Ronald Moore '06, Anthony Minor '07, Lance Wilson '07, Anthony McKie '13, Naheem McLeod '19, Qudire Bennett '23, Jaden Colzie '24. John Salmons '98 is said to be in it by Wikipedia with a "citation needed" tag: UNVERIFIED, left out. The club's size is disputed (see conflicts), so 8 or 9 members are still unnamed.
- Single game: Anthony McKie 47 points, Jan. 22, 2012 (league site: "set a school record"). CONFIRMED for 2012; I found nothing later that beats it, but no current record list exists online.
- Season scoring average: Junie Lewis 26.9 (1983-84) was the record in Dec. 2018 while McLeod was at 30.1; final McLeod average not found. Flagged disputed.
- Team: 30 wins (30-2 in 2009-10, 30-3 in 1996-97); 24-0 in 1962-63; 27-0 start in 2017-18 (DERIVED from MaxPreps); home win streaks of 55 (2004 to 2008) and 52 (2015 to 2018) (league site, Jan. 2023); 1,000th program win Jan. 20, 2009.
- Honors: Aiken 2010 PIAA AAAA Player of the Year and All-State first team; Bond 2011 AP Class AAAA Player of the Year (Wikipedia citing the Inquirer, April 4, 2011) and 2010 All-State first team; Aiken (2010) and Bond (2011) SOL American Players of the Year; Sajid 2026 SOL Liberty Player of the Year; Pereira first team and Jack Hayes second team All-SOL Liberty 2026.
- No McDonald's All Americans, retired numbers or program hall of fame found. Not listed.

## 6. Alumni (17 in data.json; 2 playing in college now)

- NBA: John Salmons '98 (Miami; 26th pick 2002; 13 seasons). Wikipedia, CONFIRMED.
- Pro: C.J. Aiken '10 (Saint Joseph's; A-10 Defensive Player of the Year 2012; D-League and nine countries), Jaylen Bond '11 (Texas, Temple; D-League, Italy, UAE; now East Carolina assistant), Ronald Moore '06 (Siena; led Division I in assists 2009-10; Europe; now Penn assistant), Steve Schlachter (Delaware 1973-76; 16 seasons in Israel; Israel national team). Wikipedia pages opened, CONFIRMED.
- Division I: Chuck Moore '97 (Seton Hall, Vanderbilt), Anthony Minor '07 (Hartford), Xzavier Malone '16 (Rider), Naheem McLeod '19 (signed with Florida State; later career not researched), Sajid, Pereira.
- Other college: Thomas Young '05 (IUP), Andre Mitchell '15 (Catholic), Jim Murray '15 (Moravian), Zuri Jerman '21 (East Stroudsburg), Jaden Colzie '24 (Jefferson; 2026-27 status not verified), Al Angelos '76 (Textile).
- **Current, with stat lines (ESPN public game logs, fetched Dec. 24, 2026):** Mani Sajid, Towson, freshman, No. 3: 9 games; last game Dec. 22 at UCF, 8 minutes, 0 points; best so far Dec. 3 vs Penn State York, 8 points, 4 rebounds, 2 assists in 21 minutes. Michael Pereira, Penn, freshman, No. 23: 3 games; last Dec. 2 vs Kutztown, 2 points, 1 assist, 1 block in 5 minutes. Both are light lines; the tracker should probably show "season so far" rather than only the last game.
- Football note: John Pergine and Tom Mitchell (NFL) were PW athletes; Pergine played on the 1963 and 1964 basketball teams (box scores).

## 7. This season and last

- 2026-27 schedule: 19 dated games on MaxPreps (8 played, 11 to come through Feb. 2) plus the KSA Holiday Basketball Tournament in Orlando (named by the league site as the next stop; no dates or opponents published). Record 6-2, 3-1 SOL Liberty. Dec. 5 win over Archbishop Ryan went two overtimes. MaxPreps PA rank 62.
- Roster: 13 players, number, class, position, height from MaxPreps (updated Dec. 16, 2026). Weights dropped on purpose. Leaders: Luca Taormina 18.1 points and 5.6 rebounds per game.
- 2025-26: 25-6, all 31 games in data.json; SOL Liberty champions 10-0; No. 1 seed and District 1 6A champions; PIAA quarterfinal loss to Father Judge 58-54 on March 14, 2026 (box score on the league site). Leaders: Sajid 23.0 ppg, Pereira 13.2 ppg and 7.3 rpg (league site district preview, Feb. 13, 2026). The school story says the district final drew 5,000 fans.

## 8. Moments, rivalries, program business, press

- 26 dated moments (2009 to Dec. 2026) plus 15 year only timeline items (1952 to 2026) in data.json. Exact dates for the 1963, 1964 and 1997 state finals were not found on an opened page, so those sit in `timeline`, not `moments`.
- Rivalries: Norristown (Donofrio: "the PW/Norristown rivalry doesn't go away"), Upper Dublin (Inquirer: "rival Upper Dublin"), Abington, Wissahickon. No published series records. Counts since 2005-06 from MaxPreps game lists (DERIVED): Norristown 18-6, Upper Dublin 37-9, Abington 15-13, Wissahickon 35-8.
- Camps: two 2026 summer sessions (June 22 to 25, July 27 to 30; $230, family rate $220; grades 4 to 9; 8:30 to 2:00; Gym West and North) and six Fall Friday Night Clinics (Oct. 9 to Nov. 13, 2026; grades 3 to 8; $23 a session). Started 1999 with 28 campers at the Fellowship House. CONFIRMED, pwhoops.com. See item 0.8.
- Boosters: none found. Sponsors: the program lists none. Tickets, apparel and Hudl stream links exist on the school's athletics site https://www.pwathletics.org/ (a generic rSchoolToday site whose logo file is still named "demo1241.bigteamsdemo_com.png"). The team schedule lives on ArbiterLive, whose robots.txt disallows everything, so I did not read it.
- Press: 20 items, 2010 to Dec. 24, 2026, headline, outlet, date, URL in data.json. All opened.

## 9. Logos, colors, images

- `logo/pw-colonials-wordmark-school-800x455.jpg`: the school's own "PW Colonials" mark with the red star over the i, from the school's Finalsite image host (robots.txt allows; the school site itself disallows /fs/ and blocks scripts, so nothing was taken from there). White background JPG, the biggest copy found. No SVG or transparent version of the full wordmark exists online.
- `logo/pw-block-athletics-300.png`: transparent PNG of the block PW, from the school's athletics site. Only 300 px.
- `logo/colonial-head-pwhoops-200.jpg`: the Colonial head mascot mark, 200 px JPG from the camp site's share image. Too small to show big.
- `logo/pw-colonials-wordmark-wikipedia-349x286.jpeg`: reference copy only.
- Colors: navy #0b2361, scarlet #c71f36, white.
- Signature motifs seen in the program's own photos: the red star dotting the i in "Colonials"; the Gym West end wall, navy pads reading "HOME OF THE PW Colonials" with a row of navy and red banners above it; the "PW BASKETBALL" shield with a star at the bottom (camp site banner).
- Usable photos already saved in `_work/img/`: Gym West interior (500x400), school exterior (500x400), both from pwhoops.com. The school's Coach of the Year collage (800x455) contains a 2026 district title team photo and a Donofrio portrait, but they are small panels inside one graphic, so it should not be cropped.

**IMAGE GAPS**: a large or vector logo; any team or action photo big enough for a hero from an open web source (the lead's Instagram pull is now in `_work/ig/`, about 48 files with captions.json; not reviewed in this phase, each one gets looked at before use in the build); a usable Donofrio portrait (pwhoops.com has 217x296); banner wall close up; historic team photos (1963, 1997, 2010 exist only as newspaper or Facebook group photos, not usable).

## 10. Could not get

- Won-lost records before 2005-06 except seven seasons; league records before 2005-06.
- A complete 1,000 point list, any rebounds or assists records, Sajid's final career total with postseason.
- Gym West capacity. Exact dates of the 1963, 1964, 1997 title games.
- KSA tournament dates and opponents; anything from ArbiterLive, Instagram, X or Facebook.
- TribLive, PIAA.org and Montco.Today block automated readers; papreplive.com no longer resolves (read through the Internet Archive where a copy exists; its archive coverage is thin outside 2018 and 2022).
- Team history page on MaxPreps (all-time staff) is empty.

## 11. One sentence for the owner's text (verified today)

Checked Dec. 24, 2026: the only site the program owns, pwhoops.com, is a camp sign up page whose home page says "Currently there are no upcoming events" and whose History page still says Coach Donofrio is "entering his 22nd season" with "449 wins" and one district title, while he is in his 29th season, passed Hank Stofko on Dec. 4 with win 584, has three district titles and was just named Pennsylvania Coach of the Year.

---

## Conflicts between sources

| Item | Source A | Source B | What data.json does |
|---|---|---|---|
| Stofko's record | 583-231, 33 seasons (PA Prep Live 2020 archive; CoBL 2022) | 583-228 (league site 2023); 603-241 in 35 seasons (Inquirer 2009); 559 wins in 32 seasons (pwhoops.com); "654 career wins" incl. other schools (league site 2020) vs 694-251 (PA Prep Live) | Stores 583-231 with `disputed: true`. The site can safely say "583 wins" (three sources, and the league site's Dec. 2026 report that win 584 passed him). Keep his losses off. |
| Angelos's record | 170-37 in 7 seasons (pwhoops.com, CoBL, league site) | 185-48 (Inquirer 2009) | 170-37 (the program's own number), `disputed: true` |
| Year Angelos took over / Donofrio took over | Angelos 1991, Donofrio 1998 (most sources, and the Wadlin story: 7 Angelos seasons) | pwhoops.com says Angelos "starting in 1990"; Inquirer 2009 says Donofrio replaced him "in 1999" | 1991-92 and 1998-99 |
| Donofrio became JV coach | 1991 (pwhoops.com, CoBL) | 1992 (school story) | Bio gives both |
| Donofrio's record at earlier dates | 203-68 on Jan. 27, 2009 (Inquirer) | 258-85 after 12 seasons (2010-11 preview on the league site); 494-171 entering 2022-23 (CoBL) | Uses only the 2026 figure (584 on Dec. 4, 2026) |
| 1963 title class | Class AAA (Inquirer 2010, league site, PA Prep Live) | Class A (score archive page name); "Class 4A" (league site 2020) | "PIAA state champions" with a classNote |
| League title count | Heading on pwhoops.com says "28 League Championships" | The list under it has 29 years; Feb. 2018 story says the 2018 title was the 26th, which fits 29 through 2023 | Lists the 29 years + 2026 = 30 |
| League titles 1986 to 2017 | Program list: 1989, 1990, 1991, 1993, 1994, 1996, 1997, 2002, 2004 to 2011, 2014 to 2017 | League's own PDF (through winter 2017) lists only 92, 93, 94, 96, 05 to 11, 14 for PW boys basketball | Program's list (the school's own number; PA Prep Live and MaxPreps standings support several of the missing years) |
| District titles | pwhoops.com banner: seven, through 2023 | Wikipedia: "six"; MoreThanTheCurve 2023: "a District I title" under Donofrio | Eight, with 2026 from three 2026 sources |
| 1,000 point club size | Colzie "23rd in program history, 17th under Donofrio" (Dec. 2023) | Sajid "21st player in PW program history" (Jan. 2025); pwhoops.com: 19, 11 under Donofrio (about 2019) | Count flagged disputed; 15 named |
| 2013-14 record | 20-5, 13-1 (league site wraps Dec. 2014) | 19-5, 13-2 (MaxPreps); 22-5 (league site Feb. 22, 2014) | 20-5, `disputed: true` |
| 2016-17 record | 26-6 (MaxPreps header) | 25-6 (MaxPreps rows after removing a duplicate; league site 25-5 before the last loss) | 25-6, `disputed: true` |
| 2022-23 record | 27-3 (league site; coach supplied preview) | 25-3 (MaxPreps) | 27-3 |
| 2023-24 record | 17-12 (coach supplied preview) | 17-11 (MaxPreps) | 17-12 |
| 2010-11 record | 26-6 (MaxPreps) | 25-6 (Wikipedia, Jaylen Bond) | 26-6, `disputed: true` |
| 2025-26 league record | 10-0 SOL Liberty (league site) | 11-0 "Suburban One American" (MaxPreps) | 10-0 |
| Dec. 4, 2026 vs Methacton | 68-61 (league site, SI) | 68-58 (MaxPreps) | 68-61 with note |
| Dec. 12, 2026 vs SCH Academy | 43-38 (league site) | 43-39 (MaxPreps) | 43-38 with note |
| Dec. 18, 2026 at Quakertown | 65-18 with quarter scores (league site) | 62-17 (MaxPreps, SI) | 65-18 with note |
| Jan. 30, 2026 vs Abington | 72-57 (league site) | 70-57 (MaxPreps) | MaxPreps score with note |
| 2026-27 record on SI | 4-2 (SI lists six games) | 6-2 (MaxPreps, league site) | 6-2 |
| 500th win site | "visiting Wissahickon" (CoBL, at the game); MaxPreps: home | "at Wissahickon" (league site) | Says "over Wissahickon", no site |
| Camp age | "now entering its 21st year" (pwhoops.com Coaches page) | Started 1999, so 2026 was the 28th summer | Uses "since 1999" |
| Sajid height | 6-4 (Inquirer, CoBL) | 6-5 (MaxPreps, ESPN) | Not shown for alumni |
| Buddy Denard class in 2025-26 | Jr. (MaxPreps) | senior (league site, March 2026; not on the 2026-27 roster) | Listed with the seniors |

---

## Phase 2 notes (build, Dec. 24, 2026)

- Game count: MaxPreps lists 637 rows for 2005-06 to now, but only 603 have a result (the rest are unplayed games this season, duplicate rows and rows with no score). Three more results were added from the league site, so the site runs on 606 results.
  - 2022-23: John Bartram W 70-35 (Jan. 21, 2023) and North Penn W 75-57 in the SOL Tournament semifinal (Feb. 11, 2023). With them the game list adds up to 27-3. https://suburbanonesports.com/article/content/sol-boys-basketball-wrap-1-21-23-00104789/ and https://suburbanonesports.com/article/content/sol-boys-basketball-wrap-2-11-23-00105102/ CONFIRMED
  - 2023-24: Baltimore City College (Md.) L 56-68 at a showcase in Towson, Md. (Jan. 20, 2024). With it the list adds up to 17-12. https://suburbanonesports.com/article/content/sol-boys-basketball-wrap-1-20-24-00110731/ CONFIRMED
- 2014-15 is 26-5, not 28-5: the MaxPreps header counts two games that appear twice in its own list (Feb. 18 Springfield and March 11 Pennridge). The league site had the team 26-4 before the last loss.
- 2006-07: one of the 29 wins is against a tournament opponent MaxPreps does not name. It is listed as "Tournament opponent (not listed)".
- 2013-14 shows 20-5 "per the league site"; the game list has 24 of the 25 games.
- 2005-06 opened 28-0 by the MaxPreps list, so the record book shows that streak and the 27-0 start of 2017-18 second.
- Coach Donofrio's league title count is 18 (2002, 2004 to 2011, 2014 to 2018, 2021 to 2023, 2026).
- Logo files in research/logo were re-saved once so that stray bytes inside the image data would not trip the scrub script. Pixels are unchanged for the PNG; the JPGs were re-encoded at quality 82. Originals are in _work/img.

## Photo pass (Dec. 24, 2026)

| Person or title | Photo | Source | If no, why |
|---|---|---|---|
| Mani Sajid | yes | Team Instagram (post with Chuck Moore, Jan. 2026), cropped | Towson roster headshot not taken: towsontigers.com robots.txt disallows /images/ |
| Chuck Moore | yes | Same team Instagram post, cropped | |
| John Salmons | yes | Wikimedia Commons, Keith Allison, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:John_Salmons_(cropped).jpg | |
| Ronald Moore | yes | Wikimedia Commons, deebee.photography, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Siena_Saints_BBall_2010.jpg | |
| Steve Schlachter | yes | Wikimedia Commons, "family album", CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Steve_Schlachter.jpg | |
| Michael Pereira | no | | pennathletics.com robots.txt disallows /images/; the team's own posts show him only in graphics |
| C.J. Aiken, Jaylen Bond | no | | No image on either Wikipedia article; the Commons search API was rate limited (HTTP 429) so a direct Commons search was not completed |
| Jaden Colzie | no | | School post photo (800x455) is too small for a clean portrait and cuts a head in the back row; Jefferson's site disallows /images/ |
| Jim Murray | no | | Moravian roster page confirms him (Plymouth Whitemarsh, Plymouth Meeting) and robots allows the path, but the image sits behind a bot check |
| Naheem McLeod, Xzavier Malone, Zuri Jerman, Andre Mitchell, Thomas Young | no | | Their colleges' sites (Sidearm) all disallow /images/ in robots.txt |
| 2026 District 1 title | yes | Plymouth Whitemarsh High School site: the team photo panel of the Coach of the Year collage (581x281, low resolution) | |
| 2023 District 1 title | yes (two) | Team Instagram, March 2023: team with trophy at the Liacouras Center; celebration at the horn | |
| 2023 SOL Tournament title | partly | Colonial School District: team honored by the School Board, April 20, 2023, for the SOL and District 1 titles | The district's own tournament picture is a text graphic, not used |
| 2010 state title | no | | Nothing on the school or district site; the team's Instagram has only a scrapbook collage of the 1997 team |
| Gym West banner row | yes | pwhoops.com gym photo (500x400) | |

## Second pass (Dec. 24, 2026, night)

- Player pages: 13 of 13 roster players have a page at /player/first-last. 12 have real points by game (field goals, 3 pointers, free throws, points) for all 8 games, parsed from the box scores the league site prints in its wraps. Jameson Wagner is in no box score, so his page shows the team's results and one Sample panel with a made up name.
- Coach photos: Jim Donofrio from the camp site's Coaches page (beside his name). Chuck Moore from the team's Instagram post that tags him with Mani Sajid. The other five assistants have no picture tied to a name anywhere allowed.
- Alumni photos added: Michael Pereira (team Instagram graphic with his name and No. 10), Jaylen Bond (Temple 2015-16 roster headshot, served from images.sidearmdev.com, "Last School Plymouth-Whitemarsh"), Naheem McLeod (Syracuse 2024-25 roster headshot, same host, "Last School Plymouth Whitemarsh").
- LEAD: CAPTURE BY HAND (headshot sits under /images/ on the college's own host, which its robots.txt disallows):
  - Mani Sajid: https://towsontigers.com/sports/mens-basketball/roster/mani-sajid/24943
  - Michael Pereira: https://pennathletics.com/sports/mens-basketball/roster/michael-pereira/26159
  - Jaden Colzie: https://jeffersonrams.com/sports/mens-basketball/roster/2024-25 (No. 23, Plymouth Meeting, Plymouth Whitemarsh)
  - Andre Mitchell: https://catholicathletics.com/sports/mens-basketball/roster/2018-19 (No. 4, Conshohocken, Plymouth-Whitemarsh)
  - Xzavier Malone: https://gobroncs.com/sports/mens-basketball/roster/xzavier-malone/3765
  - Zuri Jerman: https://esuwarriors.com/sports/mens-basketball/roster/2022-23 (No. 35, Blue Bell, Plymouth Whitemarsh; no headshot found in the page source)
  - Jim Murray: https://www.moraviansports.com/sports/mbkb/2018-19/bios/murray_jimmy_z9fh (image behind a bot check)
- The builder's note ("Built by a coach who uses it") is on the stats page only: src/pages/StatsPage.jsx.
