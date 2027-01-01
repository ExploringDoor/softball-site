# St. John Vianney High School girls basketball: Phase 1 research report

Researched Dec. 25, 2026. Slug `st-john-vianney`. Saint John Vianney High School, Holmdel, New Jersey. Lady Lancers. Head coach Dawn Karpell. Checked and corrected by a second researcher the same day; see section 19, Second look. Structured copy: `research/data.json`. **data.json and photos.json are now the masters.** `_work/build_data.py` and `_work/build_photos.py` hold the first pass and would undo the corrections, so a line was added at the top of each that stops them. `_work/build_report.py` is current and rebuilds this report from the two files. Pictures: `research/photos.json`.

Status key: **CONFIRMED** = seen on a page opened for this job. **ARCHIVE** = seen on an Internet Archive copy, the date is the first eight digits in the address. **UNVERIFIED** = search snippet only, in this report but not in data.json.

**How pages were read.** Plain requests and WebFetch, about one a second per host. MaxPreps through WebFetch only. The school banners, roster graphic and photo library are pictures, so they were read by eye in the browser pane; the banner names and totals were enlarged and read a second time. NJSIAA history files are PDFs. No picture, logo or web page was saved to the project. The WebFetch tool itself kept two NJSIAA PDFs and the browser pane kept its own screenshots in the session's tool folder; they can be deleted.

**Second look, what was kept by mistake.** Early in the check several raw web pages were written to the session's scratch folder, outside the project, before the no saving rule was applied properly. They were deleted and pages were read in memory after that. Text notes of the archived stories and the NJ Record Book pages were kept in the scratch folder while working and deleted at the end. The gym brochure was read by eye in the browser pane, which kept its own screenshots in the session's tool folder. WebFetch again kept its own copy of one NJSIAA PDF there. No picture was saved to the project.

**One robots mistake, reported.** On lancerspoint.sjvhs.com (the student newspaper) three search requests went out in the same command as the robots check. Its robots file disallows addresses with a question mark. Those results were thrown away and the stories were found again through allowed category pages, about 6.5 seconds apart.

**Not used.** The five off limits hosts, Instagram, Facebook and X were not opened. These refused and were dropped: app.com, jerseysportszone.com, centraljersey.com live pages (archive only), ccsubluedevils.com, athletics.cmu.edu.

**Refused during the second look, and dropped.** shoresportsinsider.com answered one address with a bot check, so its live site was not used after that (its stories read before that stand; the two schedule rows that cited that address now cite the NJ Record Book and MaxPreps). Also newspapers.com, arbiterlive.com, swishappeal.com, mtpl.org, shoresportsnetwork.com live pages, monmouthcommunity.com, larochesports.com, and one picture on the Wilmington University site.

---

## 1. Read first: sensitive items and decisions for the lead

1. **Audrey Gomez, class of 1991, the career scoring leader, was killed.** She was shot in California in August 2001, at 28. CONFIRMED: https://www.espn.com/ncw/news/2001/0828/1245224.html , and an archived local story of Jan. 16, 2002 describes the tribute night SJV held for her. She was inducted into the **NJSIAA Hall of Fame on March 29, 2026**, after her death: https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf . The first pass missed both. The site must say nothing about the death. Show her only as the record holder and Hall of Famer, and ask the coach before giving her a feature, a tribute or a photo.
2. **Sister Bernadette Larson, the gym's namesake.** The campaign brochure writes about her partly in the past tense. Whether she is living could not be confirmed. Write about her neutrally and ask the school.
3. **Late assistant coach. UNVERIFIED, keep off the site.** A search snippet for a Trenton Monitor story of March 9, 2022 ("Girls BB team ties tribute to former SJV coach with breast cancer fundraiser") says assistant coach Frank Mohler, 12 seasons with Karpell, had stepped away for health reasons and has died. The page returns 404 and has no archive copy. Ask the coach whether and how she wants him remembered. Say nothing until then.
4. **No arrest, lawsuit, firing, forfeit or eligibility case was found** for the program or anyone in it.
5. **Title totals must be settled with the coach before anything is printed big.** Four official looking sources give three different state totals: 18 (NJSIAA year by year), 17 (program flyer, Nov. 2026), 20 (school banner). The banner counts 2020 and 2021, when no state final was played. The second look found the reason for part of it: 17 of the 18 are in Non-Public A and one, 1995, is in Non-Public B, so a Non-Public A count gives 17. The old gym wall also carries big banners reading State Champions 2020 and State Champions 2021. data.json uses the NJSIAA year list: 18 state, 21 South, 8 Tournament of Champions, and 17 Shore titles.
6. **The Throne is not a school title.** SJV won this national tournament on March 21, 2026. Under New Jersey rules it was entered as a club event and coached by Sarah Karpell, and it does not count in the 26-4 record. It is kept as its own level, `national-event`. Say it the way it happened.
7. **Family ties stay off the site.** Two of the coach's daughters played for her, and one is now on her staff. They appear in data.json only as a player, an alum and an assistant. The relation is not stated there. Coach's call.
8. **Injuries** are mentioned in several college bios. None are in data.json.
9. **A second official school athletics site exists: https://www.sjvhsathletics.com/.** It covers every sport. It is not a girls basketball site, so it does not block the build. See section 14 for what is weak about it.
10. **Transfers.** Shore Sports Insider says Ellie Majewski came from Union Catholic, where she averaged 16.5 points. No eligibility question was found. Leave the move itself off the site and let the coach decide whether to show the average. Daniella Matus played in 2023-24 and then left; she moved schools and is not listed as an alum.
11. **Coach confirmed for 2026-27.** The school's roster graphic posted Dec. 21, 2026 reads "Dawn Karpell - Head Coach": https://www.sjvhsathletics.com/winter-team-rosters/ . The coaches directory agrees.
12. **Few photos the school owns.** The second look found the championship wall and the gym brochure, but there are still only a handful of girls basketball pictures on the school's own sites. The build will lean on a real team photo, two action photos, one coach graphic, the new gym and alumni headshots. The coach needs to send more.

---

## 2. Identity

| Fact | Value | Status | Source |
|---|---|---|---|
| School | Saint John Vianney High School. Jerseys read ST. JOHN VIANNEY. Short form SJV | CONFIRMED | https://www.sjvhs.com/ ; roster graphic |
| Mascot | Lancers. The girls program calls itself the Lady Lancers | CONFIRMED | roster graphic and Nov. 2026 flyer |
| Address | 540-A Line Road, Holmdel, NJ 07733 | CONFIRMED | https://www.sjvhs.com/ |
| Opened | 1969 | CONFIRMED | https://en.wikipedia.org/wiki/St._John_Vianney_High_School_(New_Jersey) |
| League | Shore Conference, Class A North in 2025-26 and 2026-27; Class A Coastal in 2024-25; Class A Central before that | CONFIRMED | https://shoresportsinsider.com/shore-conference-girls-basketball-2026-27-division-standings/ ; MaxPreps |
| State group | NJSIAA Non-Public A, South | CONFIRMED | NJSIAA history file |
| Principal / president / AD | Margaret Kane / Steven DiMezza / Brian Chapman | CONFIRMED | https://www.sjvhs.com/ ; https://www.sjvhsathletics.com/ |
| Gym | Main gym rebuilt over the summer. Opened Sept. 24, 2026. White floor, new center logo, video scoreboard, black and grey bleachers. The old floor dated from 1969 | CONFIRMED | https://lancerspoint.sjvhs.com/showcase/2026/10/14/saint-john-vianneys-new-gym/, https://www.sjvhsathletics.com/saint-john-vianney-athletic-turf-field/saw_1883-rev/, https://www.flipsnack.com/AEA8BD88B7A/sister-bernadette-larson-msc-center-for-athletics-activities-cfbj4wln30, https://www.sjvhs.com/vianneyvision |
| Gym name | Sr. Bernadette Larson, M.S.C. Center for Athletics & Activities. This is the name on the wall sign inside the new gym and in the campaign brochure. One athletics page and the clinic flyer write Athletics & Events | CONFIRMED | https://www.sjvhsathletics.com/saint-john-vianney-athletic-turf-field/saw_1883-rev/ ; https://www.sjvhs.com/vianneyvision |
| Namesake | Sister Bernadette Larson, at the school since before it opened in 1969: dean of students, bookkeeper, guidance counselor. The school calls her the Mother of the Lancers and keeps her corner seat at home basketball games. | CONFIRMED | https://www.flipsnack.com/AEA8BD88B7A/sister-bernadette-larson-msc-center-for-athletics-activities-cfbj4wln30 |
| Gym capacity | Not found |  |  |
| Colors | Gold, black and white. Gold #E8A83A measured on the school banner graphic. Site CSS uses #F2C413 (athletics site) and #FBBE2A (school site) | CONFIRMED | https://www.sjvhsathletics.com/1969-2026/ ; both home pages |
| Social handles | @sjvladylancers on Instagram, @SJVLadyLancers on X. Not opened | from the lead sheet |  |

**Logos**

| Logo | Address | Format and size | Use |
|---|---|---|---|
| SJV athletics mark: black V with a gold outline and ST. JOHN VIANNEY on a gold bar | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/908/2026/05/varsity_logo_16_3.png | PNG 1080x1080 | Best file on the web. All-sports mark |
| Lady Lancers Basketball mark: gold V with Lady Lancers in white script and BASKETBALL below | no file of its own |   | The program's own mark. Seen only inside the roster graphic and the clinic flyer, never as its own file. Ask the coach for it |
| School wordmark: Saint John Vianney High School | https://static.wixstatic.com/media/7477d5_8916397b379248b4bad86e5ee00444f6~mv2.png | PNG 1563x1563 | School crest and name, not basketball |
| School logo on Wikipedia | https://upload.wikimedia.org/wikipedia/en/0/06/SJV_High_School_Holmdel_NJ.png | PNG 1200x884 | Fair use only on Wikipedia, not a free picture. Do not use |

No SVG was found. The basketball mark (gold V, Lady Lancers script) is what the site should carry. Ask for the file.

---

## 3. Season by season

40 seasons listed, 1982-83 to 2026-27. 26 have a win and loss record, from 1999-00 on, with 2001-02 and 2005-06 missing. Before 1999-00 only finishes and titles are published in places that could be opened. All 16 seasons from 2010-11 to 2025-26 were checked game by game against the NJ Record Book: every one of those records adds up, 395-67 in all, and every game is in data.json under seasonLogs.

| Season | W-L | League | Coach | Finish | Notes | Status |
|---|---|---|---|---|---|---|
| 1982-83 |  |  |  | Shore Conference division champions | Renee Kurowski finished with 1,703 career points, the first 1,000 point scorer on the school banner. | CONFIRMED |
| 1988-89 |  |  |  | Shore Conference division champions; lost the Shore Conference Tournament final 49-79 to Neptune | First of 14 straight Shore Conference Tournament finals, 1989 to 2002. | CONFIRMED + ARCHIVE |
| 1989-90 |  |  | Bill Bulman | Non-Public A state champions; South Non-Public A champions; Shore Conference Tournament champions, 59-48 over Toms River East; Tournament of Champions finalist | First state title and first Shore title. Beat Sparta 53-41 in the Tournament of Champions semifinals, then lost the final 47-70 to Kennedy of Paterson. | CONFIRMED + ARCHIVE |
| 1990-91 |  |  | Bill Bulman | TOURNAMENT OF CHAMPIONS winners, 61-35 over Ridgewood; Non-Public A state champions; South champions; Shore Conference Tournament champions, 58-47 over Keyport | Ranked No. 1 in New Jersey. Beat St. Peter's 67-46 in the Tournament of Champions semifinals. Audrey Gomez finished with 2,234 points, still the school record. | CONFIRMED + ARCHIVE |
| 1991-92 |  |  |  | Non-Public A state champions; South champions; Shore Conference Tournament champions, 54-50 over St. Rose; Tournament of Champions semifinalist | Lost the Tournament of Champions semifinal 48-50 in overtime to Egg Harbor Township. | CONFIRMED + ARCHIVE |
| 1992-93 |  |  |  | TOURNAMENT OF CHAMPIONS winners, 57-43 over West Side; Non-Public A state champions; South champions; Shore Conference Tournament finalist | Ranked No. 1 in New Jersey. Beat Linden 70-63 in the semifinals. Lost the Shore final 57-67 to St. Rose. | CONFIRMED + ARCHIVE |
| 1993-94 |  |  |  | Non-Public A state champions; South champions; Shore Conference Tournament champions, 86-46 over Red Bank; Tournament of Champions semifinalist | Lost the Tournament of Champions semifinal 55-74 to Mount St. Dominic. | CONFIRMED + ARCHIVE |
| 1994-95 |  |  | Nick Russo | TOURNAMENT OF CHAMPIONS winners, 68-36 over West Milford; Non-Public B state champions; South champions; Shore Conference Tournament champions, 61-55 over Red Bank Catholic | Ranked No. 1 in New Jersey. Sixth straight state title, which the NJSIAA lists as the most in a row by any girls program. Beat Notre Dame 64-63 in the semifinals. Senior guard Dawn Werner, now head coach Dawn Karpell, finished with 1,142 points. | CONFIRMED + ARCHIVE |
| 1995-96 |  |  | Nick Russo | Shore Conference Tournament champions, 53-47 over Red Bank Catholic; division champions |  | CONFIRMED + ARCHIVE |
| 1996-97 |  |  | Nick Russo | TOURNAMENT OF CHAMPIONS winners, 53-47 over Piscataway; Non-Public A state champions; South champions; Shore Conference Tournament champions, 59-45 over Red Bank Catholic | Ranked No. 1 in New Jersey. Beat Red Bank Catholic again, 55-44, in the Tournament of Champions semifinals. | CONFIRMED + ARCHIVE |
| 1997-98 |  |  | Nick Russo | Non-Public A state champions; South champions; Shore Conference Tournament champions, 45-34 over Red Bank; Tournament of Champions semifinalist | Lost the Tournament of Champions semifinal 55-67 in overtime to West Morris Mendham. | CONFIRMED + ARCHIVE |
| 1998-99 |  |  | Brad Hagensen | TOURNAMENT OF CHAMPIONS winners, 62-53 over West Morris Mendham; Non-Public A state champions; South champions; Shore Conference Tournament champions, 56-52 over Red Bank Catholic | Ranked No. 1 in New Jersey. Avenged the 1998 loss to Mendham. Sixth straight Shore title and ninth in ten years. | CONFIRMED + ARCHIVE |
| 1999-00 | 19-7 (disputed) |  | Brad Hagensen | Division champions; Shore Conference Tournament finalist | Lost the Shore final 56-62 to Red Bank Catholic. A December 2000 story and a Jan. 10, 2001 story both print 19-7. A Jan. 3, 2001 story prints 18-7. | CONFIRMED + ARCHIVE |
| 2000-01 | 21-6 |  | Nick Russo | Shore Conference Tournament finalist; Non-Public A quarterfinalist | Lost the Shore final 39-44 to Red Bank Catholic, the 13th straight year in the final. Nick Russo's first season back. Second at the KSA holiday tournament in Orlando. Notre Dame ended the state run. | CONFIRMED + ARCHIVE |
| 2001-02 |  |  | Nick Russo | Shore Conference Tournament champions, 39-36 over Marlboro; division champions; South Non-Public A finalist | Cheri Wittlieb scored 18 in the Shore final, with two free throws 25 seconds from the end. SJV was 22-3 that night. Lost the South final 39-42 to Red Bank Catholic after beating them twice. Full record not found. | CONFIRMED + ARCHIVE |
| 2002-03 | 21-6 |  | Bob Ward | Non-Public A state champions, 54-46 over Immaculata; South champions, 47-32 over Red Bank Catholic; division champions; Tournament of Champions semifinalist | Bob Ward's first season. Red Bank Catholic was unbeaten at 25-0 before the South final. Shantel Brown scored 21 in the state final in Elizabeth. Beat Butler, then lost 48-64 to Shabazz in the Tournament of Champions. | CONFIRMED + ARCHIVE |
| 2003-04 | 21-5 |  | Bob Ward | Shore Conference Tournament champions, 56-47 over Toms River North; division champions; South Non-Public A finalist | Alisa Apo had 20 and Shantel Brown 18 in the Shore final. Beat Camden Catholic 55-53 in the South semifinals, then lost the final 35-44 to Red Bank Catholic. | CONFIRMED + ARCHIVE |
| 2004-05 | 24-6 |  | Bob Ward | Non-Public A state champions, 57-37 over Roselle Catholic; South champions, 51-39 over Red Bank Catholic; Shore Conference Tournament champions, 47-30 over Monmouth Regional; Tournament of Champions finalist | Beat Essex Vo-Tech Bloomfield 72-59 and Absegami 61-51 in the Tournament of Champions, then lost the final 45-64 to Woodrow Wilson. Absegami was the No. 1 seed. Shantel Brown scored 22 in the state final and was its most valuable player. | CONFIRMED + ARCHIVE |
| 2005-06 |  |  |  | Missed the state and Shore tournaments | A story from the next winter says the team did not play in either tournament. No record or coach was found. | ARCHIVE |
| 2006-07 | 20-6 (disputed) | 10-2 | Dawn Karpell | Division champions (school banner); Shore Conference Tournament semifinalist; South Non-Public A semifinalist | Karpell's first season back at her old school, after four years at Holmdel. Two stories of the time print 20-6 and 10-2; MaxPreps prints 19-6 and 9-2. Alisa Apo won the Kerwin Award as the best player in the Shore. Lost to Red Bank Catholic in the Shore semifinals and 58-70 to Camden Catholic in the state tournament. | CONFIRMED + ARCHIVE |
| 2007-08 | 26-5 | 11-2 | Dawn Karpell | Non-Public A state champions, 59-57 over previously unbeaten Morris Catholic; South champions, 61-47 over Red Bank Catholic; Tournament of Champions semifinalist | Missy Repoli tied the state final with a three in the last half minute and Katelyn Linney hit two free throws with under three seconds left. Upset Trenton Catholic 68-52 in the Tournament of Champions before losing 35-75 to Shabazz. | CONFIRMED + ARCHIVE |
| 2008-09 | 31-2 | 14-0 | Dawn Karpell | TOURNAMENT OF CHAMPIONS winners, 56-44 over Colts Neck; Non-Public A state champions, 77-46 over Immaculate Heart; South champions; Shore Conference Tournament finalist | Ranked No. 1 in New Jersey, No. 17 in the country on MaxPreps. Lost the Shore final 54-56 to Neptune. The 31 wins tied the school record at the time. MaxPreps prints 31-3; the stories of the final print 31-2, and the 113-15 four-year mark of the class of 2011 only adds up with 31-2. | CONFIRMED + ARCHIVE |
| 2009-10 | 28-4 | 14-0 | Dawn Karpell | Non-Public A state champions, 53-39 over Immaculate Heart; South champions; Tournament of Champions finalist | Beat New Providence 55-33 and Shabazz 37-22 in the Tournament of Champions, then lost the final 48-67 to Neptune. Led the state final 21-0 after a quarter. Katie O'Reilly scored 19 in it. | CONFIRMED + ARCHIVE |
| 2010-11 | 28-4 | 13-1 | Dawn Karpell | Non-Public A state champions, 80-45 over DePaul Catholic; South champions; Shore Conference Tournament finalist; Tournament of Champions semifinalist | Fourth straight state title. Lost to Neptune in the Shore final (48-57) and the Tournament of Champions semifinals (51-63, 2 OT). | CONFIRMED + ARCHIVE |
| 2011-12 | 22-8 | 12-0 | Dawn Karpell | Division champions; South Non-Public A finalist | Beat Red Bank Catholic 43-42 in the state tournament before a 33-34 loss to St. Rose in the South final. | CONFIRMED |
| 2012-13 | 18-11 | 10-4 | Dawn Karpell | Shore Conference Tournament semifinalist; South Non-Public A semifinalist, 56-58 to Red Bank Catholic | Won a triple overtime game against Ossining (NY) 106-100 on Jan. 27, 2013, with 37 points from Lyndsay Rowe. The NJ Record Book game list gives 18-11. MaxPreps prints 18-12 because it lists the Christ the King loss twice. | CONFIRMED |
| 2013-14 | 24-5 | 14-0 | Dawn Karpell | South Non-Public A champions, 58-47 over Gloucester Catholic; state finalist; division champions | Lost the Non-Public A state final 43-45 to Immaculate Heart. All five losses were by three points or fewer. | CONFIRMED |
| 2014-15 | 26-4 | 11-1 | Dawn Karpell | Non-Public A state champions, 50-46 over Immaculate Heart; South champions, 53-25 over Gloucester Catholic; Tournament of Champions semifinalist | Beat New Providence 63-39, then lost 43-47 to St. Rose in the Tournament of Champions semifinals. No seniors in the rotation. | CONFIRMED |
| 2015-16 | 31-1 | 12-0 | Dawn Karpell | TOURNAMENT OF CHAMPIONS winners, 65-58 in double overtime over Manasquan; Non-Public A state champions, 72-31 over Immaculate Heart; South champions; Shore Conference Tournament champions, 59-48 over Manasquan | No. 1 in New Jersey wire to wire and No. 10 in the country on MaxPreps. The only loss was 64-67 in triple overtime to Villa Maria (PA). | CONFIRMED + ARCHIVE |
| 2016-17 | 23-5 | 12-0 | Dawn Karpell | Division champions; Shore Conference Tournament finalist | Lost the Shore final to St. Rose and the South Non-Public A semifinal 39-47 to Red Bank Catholic. | CONFIRMED + ARCHIVE |
| 2017-18 | 25-3 | 12-0 | Dawn Karpell | Division champions; Shore Conference Tournament finalist | Brelynn Bellamy's three at the buzzer beat St. Rose 39-37 in the Shore semifinals. Lost the final 52-70 to Manasquan. No. 2 in New Jersey on MaxPreps. | CONFIRMED + ARCHIVE |
| 2018-19 | 23-4 | 14-0 | Dawn Karpell | Division champions; Shore Conference Tournament finalist; lost the South Non-Public A final 54-61 to St. Rose | Fourth straight Shore final. Lost it 42-58 to Manchester. | CONFIRMED |
| 2019-20 | 28-1 | 13-0 | Dawn Karpell | South Non-Public A champions, 67-54 over St. Rose; Shore Conference Tournament champions, 57-50 over Manchester; division champions | No. 1 in New Jersey with no seniors on the roster. The state final against Immaculate Heart was never played: the season was stopped in March 2020. The only loss was to Long Island Lutheran. | CONFIRMED |
| 2020-21 | 14-0 | 6-0 | Dawn Karpell | Division champions; no state tournament was held | Perfect 14-0 shortened season, No. 1 in New Jersey and No. 8 in the country on MaxPreps. Karpell was named Shore Coach of the Year. | CONFIRMED + ARCHIVE |
| 2021-22 | 32-1 | 9-0 | Dawn Karpell | TOURNAMENT OF CHAMPIONS winners, 72-52 over Rutgers Prep, in the last one ever played; Non-Public A state champions, 74-36 over Immaculate Heart; South champions, 69-50 over Paul VI; Shore Conference Tournament champions, 62-46 over Manasquan | No New Jersey team came within 16 points. No. 4 in the country on MaxPreps. The only loss was to Sidwell Friends of Washington, DC. Karpell called it the most dominant team in school history. | CONFIRMED |
| 2022-23 | 31-1 | 6-0 | Dawn Karpell | South Non-Public A champions, 63-61 over Paul VI; state finalist; Shore Conference Tournament champions, 58-52 over Red Bank Catholic | Beat Long Island Lutheran, the top ranked team in the country, 59-48. A 38 game winning streak ended in the state final, 55-65 to Immaculate Heart. The seniors went 105-3 in four years. MaxPreps prints 32-1 because it lists one game twice. | CONFIRMED |
| 2023-24 | 22-8 | 5-0 | Dawn Karpell | Shore Conference Tournament champions, 33-27 over Manasquan; division champions; South Non-Public A semifinalist | The 17th Shore title, in the lowest scoring final since the tournament began in 1972. The full game list has 30 games: 22 wins and 8 losses. | CONFIRMED |
| 2024-25 | 22-7 | 7-2 | Dawn Karpell | Shore Conference Tournament semifinalist; South Non-Public A semifinalist (52-56 in overtime at Paul VI) | Brought back its top four scorers for the next season. MaxPreps shows 15-7 because it is missing games. | CONFIRMED |
| 2025-26 | 26-4 | 9-1 | Dawn Karpell | Class A North co-champions; Shore Conference Tournament finalist; South Non-Public A finalist; champions of The Throne national tournament in March | No. 2 in New Jersey and No. 17 in the country on MaxPreps. Three losses to Red Bank Catholic and one to Ontario Christian, ranked No. 1 in the country. Three seniors passed 1,000 points. In March the team won The Throne, a national tournament whose games do not count in the record, and finished No. 10 in the country in the final Sports Illustrated rankings. | CONFIRMED |
| 2026-27 | 4-1 | 0-0 | Dawn Karpell |  | In progress, through Dec. 22, 2026. Third place in the Joe Smith Division of the Nike Tournament of Champions. | CONFIRMED |

**Sources by run**

- 1982-83 to 2023-24 (21 seasons): https://www.sjvhsathletics.com/1969-2026/
- 1988-89 to 2017-18 (21 seasons): https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/
- 1989-90 to 2022-23 (21 seasons): https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf
- 1989-90 to 2021-22 (18 seasons): https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf
- 1989-90, 1990-91: https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf
- 1994-95, 1995-96, 1996-97, 1997-98, 1998-99, 1999-00: https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/
- 1999-00, 2000-01: https://web.archive.org/web/20240710025405/https://archive.centraljersey.com/2000/12/13/russos-return-provides-spark-for-lady-lancers-coach-looks-to-bring-glory-days-back-to/
- 1999-00: https://web.archive.org/web/20240710122554/https://archive.centraljersey.com/2001/01/10/areas-top-teams-set-for-friday-night-showdown-rbc-st-john-vianney-to-battle-for-top-spot-in-shore-conference/
- 1999-00, 2000-01: https://web.archive.org/web/20240709171256/https://archive.centraljersey.com/2001/01/03/vianney-girls-take-second-at-ksa-holiday-tourney-second-half-rally-falls-short-in-final/
- 2000-01: https://web.archive.org/web/20240709192127/https://archive.centraljersey.com/2001/12/06/lancers-look-for-return-to-their-championship-form-3/
- 2001-02: https://web.archive.org/web/20240710141243/https://archive.centraljersey.com/2002/02/27/round-two-goes-to-sjv-as-lancers-claim-sct-title-3/
- 2001-02: https://web.archive.org/web/20240710032819/https://archive.centraljersey.com/2002/03/14/rbc-girls-overachieve-and-defend-their-sectional-title/
- 2002-03: https://web.archive.org/web/20240710180827/https://archive.centraljersey.com/2003/12/24/as-usual-lancers-look-strong/
- 2002-03: https://web.archive.org/web/20240710090415/https://archive.centraljersey.com/2003/03/13/lancers-enjoy-reversal-of-fortunes-against-rbc/
- 2002-03: https://web.archive.org/web/20240710141241/https://archive.centraljersey.com/2003/03/19/lady-lancers-prove-to-be-champions-once-again-3/
- 2002-03: https://web.archive.org/web/20240710141352/https://archive.centraljersey.com/2003/03/26/lady-lancers-postseason-run-comes-to-an-end-6/
- 2003-04: https://web.archive.org/web/20240710090931/https://archive.centraljersey.com/2004/03/11/st-john-vianney-girls-drop-their-rematch-with-red-bank-catholic/
- 2003-04: https://web.archive.org/web/20240710141552/https://archive.centraljersey.com/2004/03/03/lady-lancers-focused-on-their-state-title-run-2/
- 2003-04: https://web.archive.org/web/20240710141710/https://archive.centraljersey.com/2004/03/10/vianney-girls-get-their-rematch-with-caseys-3/
- 2004-05: https://en.wikipedia.org/wiki/St._John_Vianney_High_School_(New_Jersey)
- 2004-05: https://web.archive.org/web/20240710184854/https://archive.centraljersey.com/2005/03/29/woodrow-wilson-spoils-sjvs-bid-for-sixth-toc-5/
- 2004-05: https://web.archive.org/web/20240710184653/https://archive.centraljersey.com/2005/03/15/title-count-rises-for-lady-lancers-and-colts/
- 2004-05: https://web.archive.org/web/20240710184930/https://archive.centraljersey.com/2005/03/22/sjv-proves-the-best-offense-is-dominant-defense-3/
- 2005-06, 2006-07: https://web.archive.org/web/20240710180901/https://archive.centraljersey.com/2006/12/20/karpell-hopes-to-bring-glory-back-to-sjv-2/
- 2006-07: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/06-07/schedule/
- 2006-07: https://web.archive.org/web/20240710071916/https://archive.centraljersey.com/2007/03/07/sjvs-apo-wins-kerwin-award-as-shores-top-basketball-player-2/
- 2006-07: https://web.archive.org/web/20240709234212/https://archive.centraljersey.com/2008/01/02/sjv-girls-off-to-rough-start/
- 2007-08: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/07-08/schedule/
- 2007-08: https://web.archive.org/web/2020/https://archive.centraljersey.com/?p=275675
- 2007-08: https://web.archive.org/web/20240710184824/https://archive.centraljersey.com/2008/03/12/vianney-girls-basketball-qualifies-for-toc/
- 2008-09: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/08-09/schedule/
- 2008-09: https://web.archive.org/web/20240710142042/https://archive.centraljersey.com/2009/03/26/lancers-back-atop-new-jersey-hoops/
- 2008-09: https://pennathletics.com/sports/womens-basketball/roster/jackie-kates/8861
- 2008-09: https://lehighsports.com/sports/womens-basketball/roster/katie-o-reilly/9934
- 2009-10: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/09-10/schedule/
- 2009-10: https://web.archive.org/web/20240710085601/https://archive.centraljersey.com/2010/03/17/lancers-win-state-title-toc-next-for-sjv-girls/
- 2009-10: https://web.archive.org/web/20240710085938/https://archive.centraljersey.com/2010/03/31/neptune-d-thwarts-sjv-in-state-title-game/
- 2010-11: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/10-11/schedule/
- 2010-11: https://njrecordbook.com/girls-basketball/2010-2011/st-john-vianney/
- 2011-12: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/11-12/schedule/
- 2011-12: https://njrecordbook.com/girls-basketball/2011-2012/st-john-vianney/
- 2012-13: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/12-13/schedule/
- 2012-13: https://wagnerathletics.com/sports/womens-basketball/roster/lyndsay--rowe/6481
- 2012-13: https://njrecordbook.com/girls-basketball/2012-2013/st-john-vianney/
- 2013-14: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/13-14/schedule/
- 2013-14: https://njrecordbook.com/girls-basketball/2013-2014/st-john-vianney/
- 2014-15: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/14-15/schedule/
- 2014-15: https://njrecordbook.com/girls-basketball/2014-2015/st-john-vianney/
- 2015-16: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/15-16/schedule/
- 2015-16: https://njrecordbook.com/girls-basketball/2015-2016/st-john-vianney/
- 2016-17: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/16-17/schedule/
- 2016-17: https://njrecordbook.com/girls-basketball/2016-2017/st-john-vianney/
- 2017-18: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/17-18/schedule/
- 2017-18: https://njrecordbook.com/girls-basketball/2017-2018/st-john-vianney/
- 2018-19: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/18-19/schedule/
- 2018-19: https://njrecordbook.com/girls-basketball/2018-2019/st-john-vianney/
- 2019-20: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/19-20/schedule/
- 2019-20: https://patch.com/new-jersey/holmdel-hazlet/fourth-times-charm-sjv-wins-fist-sct-title-2016
- 2019-20: https://njrecordbook.com/girls-basketball/2019-2020/st-john-vianney/
- 2020-21: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/20-21/schedule/
- 2020-21: https://web.archive.org/web/20210318184219/https://shoresportsnetwork.com/girls-basketball-2021-all-shore-teams/
- 2020-21: https://njrecordbook.com/girls-basketball/2020-2021/st-john-vianney/
- 2021-22: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/21-22/schedule/
- 2021-22: https://943thepoint.com/girls-basketball-the-best-ever-st-john-vianney-completes-historically-dominant-season-with-tournament-of-champions-crown/
- 2021-22: https://njrecordbook.com/girls-basketball/2021-2022/st-john-vianney/
- 2022-23: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/22-23/schedule/
- 2022-23: https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/
- 2022-23: https://njrecordbook.com/girls-basketball/2022-2023/st-john-vianney/
- 2023-24: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/23-24/schedule/
- 2023-24: https://trentonmonitor.com/2024/02/23/sct-finals-produce-first-title-for-st-rose-boys-while-st-john-vianney-girls-win-17th-crown/
- 2023-24: https://njrecordbook.com/girls-basketball/2023-2024/st-john-vianney/
- 2024-25: https://shoresportsinsider.com/ssi-girls-basketball-final-rypt-top-10/
- 2024-25: https://shoresportsinsider.com/shore-sports-insider-girls-basketball-2025-26-preseason-top-10/
- 2024-25: https://njrecordbook.com/girls-basketball/2024-2025/st-john-vianney/
- 2025-26: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/25-26/schedule/
- 2025-26: https://shoresportsinsider.com/shore-sports-insider-girls-basketball-2025-26-final-top-10/
- 2025-26: https://shoresportsinsider.com/2025-2026-shore-conference-girls-basketball-standings/
- 2025-26: https://www.si.com/high-school/girls-basketball/final-2025-26-top-25-girls-high-school-basketball-national-rankings-01knfrbg7wc9
- 2025-26: https://njrecordbook.com/girls-basketball/2025-2026/st-john-vianney/
- 2026-27: https://shoresportsinsider.com/shore-conference-girls-basketball-2026-27-division-standings/

---

## 4. Championships

| Level | Count | Years | Source |
|---|---|---|---|
| Tournament of Champions (all of New Jersey) | 8 | 1991, 1993, 1995, 1997, 1999, 2009, 2016, 2022 | https://web.archive.org/web/20240710142042/https://archive.centraljersey.com/2009/03/26/lancers-back-atop-new-jersey-hoops/ ; https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/ ; https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf ; https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf |
| NJSIAA Non-Public state (17 in Non-Public A, and 1995 in Non-Public B) | 18 | 1990, 1991, 1992, 1993, 1994, 1995, 1997, 1998, 1999, 2003, 2005, 2008, 2009, 2010, 2011, 2015, 2016, 2022 | https://web.archive.org/web/20240710141241/https://archive.centraljersey.com/2003/03/19/lady-lancers-prove-to-be-champions-once-again-3/ ; https://web.archive.org/web/20240710184653/https://archive.centraljersey.com/2005/03/15/title-count-rises-for-lady-lancers-and-colts/ ; https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/ ; https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf |
| NJSIAA South Non-Public (20 in A, and 1995 in B) | 21 | 1990, 1991, 1992, 1993, 1994, 1995, 1997, 1998, 1999, 2003, 2005, 2008, 2009, 2010, 2011, 2014, 2015, 2016, 2020, 2022, 2023 | https://web.archive.org/web/20240710090415/https://archive.centraljersey.com/2003/03/13/lancers-enjoy-reversal-of-fortunes-against-rbc/ ; https://web.archive.org/web/20240710141241/https://archive.centraljersey.com/2003/03/19/lady-lancers-prove-to-be-champions-once-again-3/ ; https://web.archive.org/web/20240710184653/https://archive.centraljersey.com/2005/03/15/title-count-rises-for-lady-lancers-and-colts/ ; https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/ |
| Shore Conference Tournament | 17 | 1990, 1991, 1992, 1994, 1995, 1996, 1997, 1998, 1999, 2002, 2004, 2005, 2016, 2020, 2022, 2023, 2024 | https://1057thehawk.com/girls-basketball-even-in-sloppy-game-st-john-vianney-dominates-advances-to-toc-final/ ; https://patch.com/new-jersey/holmdel-hazlet/fourth-times-charm-sjv-wins-fist-sct-title-2016 ; https://shoresportsinsider.com/?p=37193 ; https://trentonmonitor.com/2024/02/23/sct-finals-produce-first-title-for-st-rose-boys-while-st-john-vianney-girls-win-17th-crown/ |
| Shore Conference division | 35 | 1983, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2002, 2003, 2004, 2005, 2007, 2008, 2009, 2010, 2011, 2012, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2026 | https://web.archive.org/web/20240710090931/https://archive.centraljersey.com/2004/03/11/st-john-vianney-girls-drop-their-rematch-with-red-bank-catholic/ ; https://web.archive.org/web/20240710141241/https://archive.centraljersey.com/2003/03/19/lady-lancers-prove-to-be-champions-once-again-3/ ; https://web.archive.org/web/20240710141243/https://archive.centraljersey.com/2002/02/27/round-two-goes-to-sjv-as-lancers-claim-sct-title-3/ ; https://web.archive.org/web/20240710184653/https://archive.centraljersey.com/2005/03/15/title-count-rises-for-lady-lancers-and-colts/ |
| The Throne, national event (not a school title) | 1 | 2026 | https://hoopsreview.net/articles/thethrone2026 ; https://www.si.com/high-school/girls-basketball/top-25-girls-high-school-basketball-national-rankings-march-23-2026-01kmbzc6fqt8 |

**Ranked No. 1 in New Jersey**, 11 years on the banner: 1991, 1993, 1995, 1997, 1999, 2009, 2016, 2020, 2021, 2022, 2023. Source: https://www.sjvhsathletics.com/1969-2026/

**What each source prints**

| Source | State | South | TOC | Shore | Division |
|---|---|---|---|---|---|
| counted here | 18 | 21 | 8 | 17 | 35 |
| program flyer, Nov. 2026 | 17 | 20 | 8 | 18 |  |
| school banner | 20 | 21 | 8 | 18 | 35 |
| NJSIAA year by year list | 18 | 21 | 8 |  |  |
| NJSIAA Hall of Fame recap, March 2026 | 17 |  |  |  |  |

NJSIAA lists SJV first in all of New Jersey girls basketball for Tournament of Champions titles, 8 to 6 for Shabazz. The tournament ran from 1989 to 2022, so that record is permanent. SJV won the last one.

**Finals with scores**

| Year | Title | Detail | Coach |
|---|---|---|---|
| 1991 | Tournament of Champions | St. John Vianney 61, Ridgewood 35 | Bill Bulman |
| 1993 | Tournament of Champions | St. John Vianney 57, West Side 43 |  |
| 1995 | Tournament of Champions | St. John Vianney 68, West Milford 36 | Nick Russo |
| 1997 | Tournament of Champions | St. John Vianney 53, Piscataway 47 | Nick Russo |
| 1999 | Tournament of Champions | St. John Vianney 62, West Morris Mendham 53 | Brad Hagensen |
| 2009 | Tournament of Champions | St. John Vianney 56, Colts Neck 44, Izod Center, East Rutherford | Dawn Karpell |
| 2016 | Tournament of Champions | St. John Vianney 65, Manasquan 58 (2 OT), Sun National Bank Center, Trenton | Dawn Karpell |
| 2022 | Tournament of Champions | St. John Vianney 72, Rutgers Prep 52, Jersey Mike's Arena, Piscataway. The last Tournament of Champions ever played | Dawn Karpell |
| 1990 | NJSIAA Non-Public state | Beat Holy Angels | Bill Bulman |
| 1991 | NJSIAA Non-Public state | Beat Immaculata | Bill Bulman |
| 1992 | NJSIAA Non-Public state | Beat Queen of Peace |  |
| 1993 | NJSIAA Non-Public state | Beat Paramus Catholic |  |
| 1994 | NJSIAA Non-Public state | Beat Immaculata |  |
| 1995 | NJSIAA Non-Public state | Beat Mount St. Dominic | Nick Russo |
| 1997 | NJSIAA Non-Public state | Beat Paramus Catholic | Nick Russo |
| 1998 | NJSIAA Non-Public state | Beat Pope John XXIII | Nick Russo |
| 1999 | NJSIAA Non-Public state | Beat Immaculate Heart | Brad Hagensen |
| 2003 | NJSIAA Non-Public state | Beat Immaculata, 54-46 | Bob Ward |
| 2005 | NJSIAA Non-Public state | Beat Roselle Catholic, 57-37 | Bob Ward |
| 2008 | NJSIAA Non-Public state | Beat Morris Catholic, 59-57 | Dawn Karpell |
| 2009 | NJSIAA Non-Public state | Beat Immaculate Heart, 77-46 | Dawn Karpell |
| 2010 | NJSIAA Non-Public state | Beat Immaculate Heart, 53-39 | Dawn Karpell |
| 2011 | NJSIAA Non-Public state | Beat DePaul Catholic, 80-45 | Dawn Karpell |
| 2015 | NJSIAA Non-Public state | Beat Immaculate Heart, 50-46 | Dawn Karpell |
| 2016 | NJSIAA Non-Public state | Beat Immaculate Heart, 72-31 | Dawn Karpell |
| 2022 | NJSIAA Non-Public state | Beat Immaculate Heart, 74-36 | Dawn Karpell |
| 1990 | Shore Conference Tournament | 59-48 over Toms River East | Bill Bulman |
| 1991 | Shore Conference Tournament | 58-47 over Keyport | Bill Bulman |
| 1992 | Shore Conference Tournament | 54-50 over St. Rose |  |
| 1994 | Shore Conference Tournament | 86-46 over Red Bank |  |
| 1995 | Shore Conference Tournament | 61-55 over Red Bank Catholic | Nick Russo |
| 1996 | Shore Conference Tournament | 53-47 over Red Bank Catholic | Nick Russo |
| 1997 | Shore Conference Tournament | 59-45 over Red Bank Catholic | Nick Russo |
| 1998 | Shore Conference Tournament | 45-34 over Red Bank | Nick Russo |
| 1999 | Shore Conference Tournament | 56-52 over Red Bank Catholic | Brad Hagensen |
| 2002 | Shore Conference Tournament | 39-36 over Marlboro | Nick Russo |
| 2004 | Shore Conference Tournament | 56-47 over Toms River North | Bob Ward |
| 2005 | Shore Conference Tournament | 47-30 over Monmouth Regional | Bob Ward |
| 2016 | Shore Conference Tournament | 59-48 over Manasquan | Dawn Karpell |
| 2020 | Shore Conference Tournament | 57-50 over Manchester | Dawn Karpell |
| 2022 | Shore Conference Tournament | 62-46 over Manasquan | Dawn Karpell |
| 2023 | Shore Conference Tournament | 58-52 over Red Bank Catholic | Dawn Karpell |
| 2024 | Shore Conference Tournament | 33-27 over Manasquan | Dawn Karpell |

**Shore finals lost**

| Year | Result |
|---|---|
| 1989 | Neptune 79, St. John Vianney 49 |
| 1993 | St. Rose 67, St. John Vianney 57 |
| 2000 | Red Bank Catholic 62, St. John Vianney 56 |
| 2001 | Red Bank Catholic 44, St. John Vianney 39 |
| 2009 | Neptune 56, St. John Vianney 54 |
| 2011 | Neptune 57, St. John Vianney 48 |
| 2017 | St. Rose 56, St. John Vianney 31 |
| 2018 | Manasquan 70, St. John Vianney 52 |
| 2019 | Manchester 58, St. John Vianney 42 |
| 2026 | Red Bank Catholic 53, St. John Vianney 49 |

Source: https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/, https://shoresportsinsider.com/back-to-back-rbc-defeats-sjv-to-win-second-straight-sct-championship/

**Every Tournament of Champions game found** (35 games, 25-10)

| Year | Round | Result | Opponent |
|---|---|---|---|
| 1990 | Semifinal | W 53-41 | Sparta |
| 1990 | Final | L 47-70 | Kennedy (Paterson) |
| 1991 | Semifinal | W 67-46 | St. Peter's |
| 1991 | Final | W 61-35 | Ridgewood |
| 1992 | Semifinal | L 48-50 (OT) | Egg Harbor Township |
| 1993 | Semifinal | W 70-63 | Linden |
| 1993 | Final | W 57-43 | West Side |
| 1994 | Semifinal | L 55-74 | Mount St. Dominic |
| 1995 | Semifinal | W 64-63 | Notre Dame |
| 1995 | Final | W 68-36 | West Milford |
| 1997 | Semifinal | W 55-44 | Red Bank Catholic |
| 1997 | Final | W 53-47 | Piscataway |
| 1998 | Semifinal | L 55-67 (OT) | West Morris Mendham |
| 1999 | Semifinal | W 73-47 | Ewing |
| 1999 | Final | W 62-53 | West Morris Mendham |
| 2003 | Quarterfinal | W | Butler |
| 2003 | Semifinal | L 48-64 | Shabazz |
| 2005 | Quarterfinal | W 72-59 | Essex Vo-Tech Bloomfield |
| 2005 | Semifinal | W 61-51 | Absegami |
| 2005 | Final | L 45-64 | Woodrow Wilson |
| 2008 | Quarterfinal | W 68-52 | Trenton Catholic |
| 2008 | Semifinal | L 35-75 | Shabazz |
| 2009 | Semifinal | W 72-52 | Paterson Catholic |
| 2009 | Final | W 56-44 | Colts Neck |
| 2010 | Quarterfinal | W 55-33 | New Providence |
| 2010 | Semifinal | W 37-22 | Shabazz |
| 2010 | Final | L 48-67 | Neptune |
| 2011 | Quarterfinal | W 77-32 | New Providence |
| 2011 | Semifinal | L 51-63 (2 OT) | Neptune |
| 2015 | Quarterfinal | W 63-39 | New Providence |
| 2015 | Semifinal | L 43-47 | St. Rose |
| 2016 | Semifinal | W 57-36 | Lenape |
| 2016 | Final | W 65-58 (2 OT) | Manasquan |
| 2022 | Semifinal | W 75-54 | Sparta |
| 2022 | Final | W 72-52 | Rutgers Prep |

Source: https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf

---

## 5. Coaches

| Coach | Years | Record | Notes | Source |
|---|---|---|---|---|
| Bill Bulman | 1989-90 and 1990-91 confirmed, more not published | not published | Head coach for the first two state titles, 1990 and 1991, and the 1991 Tournament of Champions. The NJSIAA names him as Audrey Gomez's coach. Later an assistant to Nick Russo. His first and last seasons are not on an opened page. | https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf, https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/, https://uclabruins.com/news/2013/04/17/player-bio-erica-gomez-ucla-official-athletic-site |
| Nick Russo | by 1994-95 to 1997-98 | not published | Won the Tournament of Champions in 1995 and 1997. Dawn Karpell's coach. In the school's Athletic Hall of Fame as girls basketball coach. Later coached Colts Neck and sat with Karpell on the bench of the 2025 McDonald's All American Game. A 2000 story gives him ten seasons and nine state titles, which does not fit with the NJSIAA naming Bill Bulman as coach in 1990 and 1991, so his first season is left open. | https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/, https://web.archive.org/web/20240710025405/https://archive.centraljersey.com/2000/12/13/russos-return-provides-spark-for-lady-lancers-coach-looks-to-bring-glory-days-back-to/, https://www.sjvhs.com/hall-of-fame-hall-of-honor, https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/ |
| Brad Hagensen | 1998-99 to 1999-00 | not published | Won the Tournament of Champions in his first season, 1999. Left for an assistant job at Pace University and came back in 2000-01 as an assistant to Russo. | https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/ |
| Nick Russo | 2000-01 to 2001-02 | not published | Second stint. 21-6 in 2000-01 and the 2002 Shore title. | https://web.archive.org/web/20240714213110/https://archive.centraljersey.com/2000/10/11/sport-shorts-2578/, https://web.archive.org/web/20240710025405/https://archive.centraljersey.com/2000/12/13/russos-return-provides-spark-for-lady-lancers-coach-looks-to-bring-glory-days-back-to/, https://web.archive.org/web/20240710141243/https://archive.centraljersey.com/2002/02/27/round-two-goes-to-sjv-as-lancers-claim-sct-title-3/ |
| Bob Ward | 2002-03 to 2004-05 | 66-17 | State titles in 2003 and 2005, Shore titles in 2004 and 2005. 66-17 in three seasons, added up from the season records of 21-6, 21-5 and 24-6. Whether he also coached 2005-06 is not on an opened page. | https://web.archive.org/web/20240710180827/https://archive.centraljersey.com/2003/12/24/as-usual-lancers-look-strong/, https://web.archive.org/web/20240710090931/https://archive.centraljersey.com/2004/03/11/st-john-vianney-girls-drop-their-rematch-with-red-bank-catholic/, https://web.archive.org/web/20240710184854/https://archive.centraljersey.com/2005/03/29/woodrow-wilson-spoils-sjvs-bid-for-sixth-toc-5/ |
| Dawn Karpell | 2006-07 to now | 366-61 through March 2021 | SJV class of 1995 (Dawn Werner). Came from Holmdel High School, where she coached four seasons. 366-61 at SJV through March 2021 (Shore Sports Network). 542 career wins, all schools, as of Jan. 31, 2025 (Trenton Monitor). At SJV: 7 state titles, 3 Tournament of Champions titles, 5 Shore Conference Tournament titles, 10 South titles | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/, https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/, https://web.archive.org/web/20210318184219/https://shoresportsnetwork.com/girls-basketball-2021-all-shore-teams/, https://web.archive.org/web/20240710180901/https://archive.centraljersey.com/2006/12/20/karpell-hopes-to-bring-glory-back-to-sjv-2/ |

**Dawn Karpell**

Dawn Karpell played here as Dawn Werner. She won the Tournament of Champions in 1993 and 1995, won three Shore titles, scored 1,142 points and is in the school's Athletic Hall of Fame. She was a senior captain and team MVP at Sacred Heart University, coached one season at Keansburg and four at Holmdel, and came home for the 2006-07 season. She teaches seventh grade U.S. history in Holmdel.

| When | What | Source |
|---|---|---|
| 1993 and 1995 | Won the Tournament of Champions as a player | https://lancerspoint.sjvhs.com/sports-2/sports/2016/02/22/a-coachs-tale/ |
| 1995 | Finished with 1,142 career points as Dawn Werner | https://www.sjvhsathletics.com/1969-2026/ |
| 2006-07 | Came back to St. John Vianney as head coach | https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/06-07/schedule/, https://lancerspoint.sjvhs.com/sports-2/sports/2016/02/22/a-coachs-tale/ |
| 2009, 2016, 2022 | Won the Tournament of Champions as a coach | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf |
| March 2021 | Shore Sports Network Coach of the Year after a 14-0 season; 366-61 at SJV at that point | https://web.archive.org/web/20210318184219/https://shoresportsnetwork.com/girls-basketball-2021-all-shore-teams/ |
| Feb. 12, 2023 | 500th career win, against Holmdel in the Shore Conference Tournament | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/ |
| April 1, 2025 | Head coach of the East in the McDonald's All American Game at Barclays Center | https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/ |
| January 2025 | Listed with 542 career wins and as a past runner-up for Naismith national coach of the year | https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/ |

**Worked out here, not published. Ask, do not print.** Her 500th win at SJV has either just happened or happened in March, and nobody has written about it. The published 366 wins through March 2021 plus 133 since makes 499 at the end of last season, so the Dec. 13, 2026 opener would be number 500. If her first season was 20-6, as two stories of the time print, and not 19-6, the 500th was the March 5, 2026 win over Paul VI. Her last published career total is 542 (Jan. 31, 2025); six wins later that season, 26 last season and four this season would make 578.

**Still open.** Who coached in the 1980s, in 1991-92, 1992-93, 1993-94 and 2005-06. A Dec. 13, 2000 story says Nick Russo had ten seasons and nine state titles, which does not fit with the NJSIAA naming Bill Bulman as Audrey Gomez's coach in 1990 and 1991. UNVERIFIED search snippets: one credits Bulman with the 1991 and 1993 Tournament of Champions titles, one says Russo coached five seasons before he left. If both are right, Russo's first season was 1993-94. Ask the coach: she played for him.

**2026-27 staff** (school roster graphic)

| Name | Role | Note |
|---|---|---|
| Zoe Pero | Assistant coach | SJV 2016, a senior on the 31-1 Tournament of Champions team; played at Saint Peter's |
| Missy Repoli | Assistant coach | SJV 2011, 1,480 career points; played on the 2009 Tournament of Champions team |
| Sarah Karpell | Assistant coach | SJV 2019; coached the team that won The Throne in March 2026 |
| Kham Spence | Assistant coach | Listed as Kamiah Spence on Shore Sports Insider |
| Ava Appolonia | Student manager |  |

---

## 6. Record book

The school publishes one record list, the 1,000 point banner. Everything else here is a mark somebody published, not an official record. The NJ Record Book (njrecordbook.com) starts with 2010-11, so its marks are the best since then and no more.

**1,000 point scorers: 22** (source https://www.sjvhsathletics.com/1969-2026/)

| Points | Name | Class |
|---|---|---|
| 2,234 | Audrey Gomez | 1991 |
| 1,913 | Zoe Brooks | 2023 |
| 1,747 | Madison St. Rose | 2022 |
| 1,703 | Renee Kurowski | 1983 |
| 1,548 | Erica Gomez | 1995 |
| 1,480 | Missy Repoli | 2011 |
| 1,464 | Kelly Campbell | 2016 |
| 1,450 | Alisa Apo | 2007 |
| 1,355 | Shantel Brown | 2005 |
| 1,355 | Katelyn Linney | 2009 |
| 1,293 | Madison Kocis | 2026 |
| 1,276 | Amanda Rosato | 1997 |
| 1,275 | Colleen Demarest | 1992 |
| 1,194 | Kim Evans | 2017 |
| 1,147 | Christa Ciriani | 1990 |
| 1,142 | Dawn Werner | 1995 |
| 1,133 | Regan Apo | 1999 |
| 1,108 | Sarah Coleman | 1991 |
| 1,099 | Cheri Wittlieb | 2002 |
| 1,064 | Stella Lockhart | 2026 |
| 1,046 | Taylor Sofilkanich | 2026 |
| 1,015 | Katie O'Reilly | 2011 |

**Career marks**

| Mark | Who | Value | Year | Note | Source |
|---|---|---|---|---|---|
| Career points | Audrey Gomez | 2234 | 1991 | School record, on the banner. The NJSIAA prints 2,231 | https://www.sjvhsathletics.com/1969-2026/, https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf |
| Career assists | Erica Gomez | 510 | 1995 | As UCLA listed it. Not called a school record | https://uclabruins.com/news/2013/04/17/player-bio-erica-gomez-ucla-official-athletic-site |
| Career steals | Erica Gomez | 390 | 1995 | As UCLA listed it. Not called a school record | https://uclabruins.com/news/2013/04/17/player-bio-erica-gomez-ucla-official-athletic-site |
| Career rebounds | Taylor Sofilkanich | 665 | 2026 | Duke and the NJ Record Book both list 665. The most since 2010-11. Not called a school record | https://goduke.com/sports/womens-basketball/roster/taylor-sofilkanich/24648, https://njrecordbook.com/girls-basketball/career-records/?school=St.+John+Vianney&stat=total_reb |
| Team record in Erica Gomez's four years | 1991-92 to 1994-95 | 105-15 | 1995 |  | https://uclabruins.com/news/2013/04/17/player-bio-erica-gomez-ucla-official-athletic-site |
| Class record | Class of 2023 | 105-3 | 2023 | Four years | https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/ |
| Class wins | Class of 2026 | 101 | 2026 | Four years | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ |
| Career assists since 2010-11 | Madison St. Rose | 246 | 2022 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/career-records/?school=St.+John+Vianney&stat=total_ast |
| Career steals since 2010-11 | Madison St. Rose | 321 | 2022 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/career-records/?school=St.+John+Vianney&stat=total_stl |
| Career blocks since 2010-11 | Taylor Sofilkanich | 181 | 2026 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/career-records/?school=St.+John+Vianney&stat=total_blk |
| Career threes since 2010-11 | Madison Kocis | 172 | 2026 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/career-records/?school=St.+John+Vianney&stat=total_3pt |
| Class record | Class of 2011 | 113-15 | 2011 | Four years, 2007-08 to 2010-11 | https://pennathletics.com/sports/womens-basketball/roster/jackie-kates/8861, https://lehighsports.com/sports/womens-basketball/roster/katie-o-reilly/9934 |

**Season marks**

| Mark | Who | Value | Year | Note | Source |
|---|---|---|---|---|---|
| Most wins in a season | 2021-22 team | 32-1 | 2022 | A March 2009 story gave 31 as the school record, so 32 passed it | https://943thepoint.com/girls-basketball-the-best-ever-st-john-vianney-completes-historically-dominant-season-with-tournament-of-champions-crown/, https://web.archive.org/web/20240710142042/https://archive.centraljersey.com/2009/03/26/lancers-back-atop-new-jersey-hoops/ |
| Unbeaten season | 2020-21 team | 14-0 | 2021 | Shortened season, no state tournament | https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/20-21/schedule/ |
| Winning streak, 2022 to 2023 | 2021-22 and 2022-23 teams | 38 | 2023 | As published. It ended in the 2023 state final. The full game list counts 39 | https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/, https://njrecordbook.com/girls-basketball/2022-2023/st-john-vianney/ |
| Winning streak, New Jersey teams | 2020 to 2022 teams | 64 | 2022 | Games in a row at the end of the 2022 season | https://943thepoint.com/girls-basketball-the-best-ever-st-john-vianney-completes-historically-dominant-season-with-tournament-of-champions-crown/ |
| Winning streak, Shore teams | 2019 to 2024 teams | 63 | 2024 | Ended Jan. 11, 2024 at Manasquan | https://web.archive.org/web/20240226003641/https://shoresportsnetwork.com/girls-basketball-shore-shakeup-no-3-manasquan-shocks-no-1-st-john-vianney/ |
| State titles in a row | 1990 to 1995 teams | 6 | 1995 | Most by any New Jersey girls program, per the NJSIAA | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf |
| Shore titles in a row | 1994 to 1999 teams | 6 | 1999 |  | https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/ |
| Shore finals in a row | 1989 to 2002 teams | 14 | 2002 |  | https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/ |
| Scoring average | Madison St. Rose | 22.0 points | 2022 | Through 26 games, with 4.7 rebounds and 3.5 steals | https://playeroftheyear.gatorade.com/winner/madison-st.%20rose/38972 |
| Season line | Zoe Brooks | 22.5 points, 6.6 rebounds, 5.5 steals, 4.1 assists | 2023 | Senior year | https://gopack.com/sports/womens-basketball/roster/zoe-brooks/16627 |
| Longest winning streak since 2010-11 | 2019-20, 2020-21 and 2021-22 teams | 51 | 2022 | Every game from Feb. 4, 2020 to Feb. 19, 2022. Counted here from the full game lists, not published anywhere. Sidwell Friends ended it | https://njrecordbook.com/girls-basketball/2019-2020/st-john-vianney/, https://njrecordbook.com/girls-basketball/2020-2021/st-john-vianney/, https://njrecordbook.com/girls-basketball/2021-2022/st-john-vianney/ |
| Record since 2010-11 | 16 full seasons | 395-67 | 2026 | Added up from the full game lists, 2010-11 to 2025-26 | https://njrecordbook.com/girls-basketball/2026-2027/st-john-vianney/ |
| Points in a season since 2010-11 | Madison St. Rose | 693 | 2022 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/season-records/?school=St.+John+Vianney&stat=total_points |
| Rebounds in a season since 2010-11 | Taylor Sofilkanich | 232 | 2024 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/season-records/?school=St.+John+Vianney&stat=total_reb |
| Assists in a season since 2010-11 | Zoe Brooks | 119 | 2023 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/season-records/?school=St.+John+Vianney&stat=total_ast |
| Steals in a season since 2010-11 | Zoe Brooks | 158 | 2023 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/season-records/?school=St.+John+Vianney&stat=total_stl |
| Blocks in a season since 2010-11 | Taylor Sofilkanich | 59 | 2024 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/season-records/?school=St.+John+Vianney&stat=total_blk |
| Threes in a season since 2010-11 | Tina Lebron | 58 | 2016 | NJ Record Book, seasons since 2010-11. Not called a school record | https://njrecordbook.com/girls-basketball/season-records/?school=St.+John+Vianney&stat=total_3pt |

**Game marks**

| Mark | Who | Value | Year | Note | Source |
|---|---|---|---|---|---|
| Points, highest single game found | Alisa Apo | 39 | 2007 | Shore Conference Tournament quarterfinal, 74-69 over Freehold Borough. Older games are not covered, so do not call it a school record | https://web.archive.org/web/20240710184943/https://archive.centraljersey.com/2007/02/21/loss-could-serve-as-a-wake-up-call-for-lancers-2/ |
| Points in a game since 2010-11 | Lyndsay Rowe | 37 | 2013 | Jan. 27, 2013, 106-100 in triple overtime over Ossining (NY) | https://njrecordbook.com/girls-basketball/game-records/?school=St.+John+Vianney&stat=points, https://wagnerathletics.com/sports/womens-basketball/roster/lyndsay--rowe/6481 |
| Rebounds in a game since 2010-11 | Zoe Brooks and Gabrielle Caponegro | 19 | 2023 | Brooks against Long Branch, Jan. 20, 2023; Caponegro against Villa Maria (PA), Dec. 30, 2015 | https://njrecordbook.com/girls-basketball/game-records/?school=St.+John+Vianney&stat=rebounds |
| Assists in a game since 2010-11 | Jackie Kates | 13 | 2011 | Feb. 1, 2011 against Rumson-Fair Haven | https://njrecordbook.com/girls-basketball/game-records/?school=St.+John+Vianney&stat=assists |
| Steals in a game since 2010-11 | Zoe Brooks (twice), Madison St. Rose and Kelly Campbell | 11 | 2023 | Brooks on Dec. 29, 2022 and Jan. 10, 2023, St. Rose on Feb. 20, 2020, Campbell on Feb. 19, 2015 | https://njrecordbook.com/girls-basketball/game-records/?school=St.+John+Vianney&stat=steals |
| Blocks in a game since 2010-11 | Kim Evans | 7 | 2014 | March 15, 2014, the state final against Immaculate Heart | https://njrecordbook.com/girls-basketball/game-records/?school=St.+John+Vianney&stat=blocks |
| Career high | Madison St. Rose | 36 | 2020 | Shore Conference Tournament semifinal, 70-63 over St. Rose | https://web.archive.org/web/20200329032246/https://shoresportsnetwork.com/girls-basketball-2020-all-shore-teams/ |
| Points in a South final | Zoe Brooks | 33 | 2023 | 63-61 over Paul VI, with the winning basket at the buzzer | https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/ |
| Career high | Sajada Bonner | 31 | 2018 | Jan. 16, 2018 against Rumson-Fair Haven | https://web.archive.org/web/20191017054816/https://shoresportsnetwork.com/girls-basketball-17-18-all-shore-teams/ |
| Career high | Taylor Sofilkanich | 28 | 2025 | Dec. 30, 2025 against Prosser (WA) | https://shoresportsinsider.com/elite-shore-conference-girls-basketball-scoreboard-tuesday-dec-30/ |
| Career high | Madison Kocis | 27 | 2026 | Jan. 22, 2026 against Red Bank Catholic | https://shoresportsinsider.com/elite-shore-conference-girls-basketball-scoreboard-thursday-jan-22/ |
| Tournament of Champions final | Kelly Campbell | 23 points, 11 rebounds, 6 assists | 2016 | 65-58 in double overtime over Manasquan, 14 of 18 at the line | https://patch.com/new-jersey/holmdel-hazlet/saint-john-vianney-beats-manasquan-2-ots-tournament-champions-crown-0 |

**Top scorers by season** (NJ Record Book; where games are well under the team total, box scores are missing)

| Season | Team games | First | Second | Third |
|---|---|---|---|---|
| 2010-11 | 32 | Missy Repoli 394 (12.7 in 31) | Katie O'Reilly 338 (11.3 in 30) | Jackie Kates 286 (9.2 in 31) |
| 2011-12 | 30 | Kathleen Egan 251 (10.9 in 23) | Lyndsay Rowe 219 (10.0 in 22) | Katie Beriont 140 (6.1 in 23) |
| 2012-13 | 29 | Lyndsay Rowe 275 (13.8 in 20) | Kelly Campbell 250 (12.5 in 20) | Katie Beriont 201 (10.6 in 19) |
| 2013-14 | 29 | Kelly Campbell 269 (13.4 in 20) | Katie Beriont 188 (10.4 in 18) | Jackie Gallagher 181 (9.1 in 20) |
| 2014-15 | 30 | Kelly Campbell 401 (14.9 in 27) | Kim Evans 327 (11.3 in 29) | Kellie Crouch 190 (6.6 in 29) |
| 2015-16 | 32 | Kim Evans 387 (13.8 in 28) | Kelly Campbell 311 (14.8 in 21) | Tina Lebron 226 (8.4 in 27) |
| 2016-17 | 28 | Kim Evans 382 (14.1 in 27) | Sajada Bonner 240 (8.9 in 27) | Sarah Karpell 203 (7.5 in 27) |
| 2017-18 | 28 | Sajada Bonner 308 (12.8 in 24) | Madison Doring 240 (10.0 in 24) | Brelynn Bellamy 238 (9.9 in 24) |
| 2018-19 | 27 | Sajada Bonner 362 (13.4 in 27) | Madison St. Rose 250 (9.6 in 26) | Brelynn Bellamy 235 (9.0 in 26) |
| 2019-20 | 29 | Madison St. Rose 535 (18.4 in 29) | Katie Hill 327 (11.3 in 29) | Megan Cahalan 189 (6.5 in 29) |
| 2020-21 | 14 | Madison St. Rose 272 (19.4 in 14) | Katie Hill 173 (12.4 in 14) | Megan Cahalan 105 (7.5 in 14) |
| 2021-22 | 33 | Madison St. Rose 693 (21.7 in 32) | Zoe Brooks 579 (18.1 in 32) | Megan Cahalan 233 (7.3 in 32) |
| 2022-23 | 32 | Zoe Brooks 653 (22.5 in 29) | Ashley Sofilkanich 359 (11.2 in 32) | Madison Kocis 254 (7.9 in 32) |
| 2023-24 | 30 | Stella Lockhart 301 (10.4 in 29) | Taylor Sofilkanich 297 (9.9 in 30) | Madison Kocis 280 (9.3 in 30) |
| 2024-25 | 29 | Madison Kocis 364 (12.6 in 29) | Stella Lockhart 357 (12.3 in 29) | Taylor Sofilkanich 271 (11.3 in 24) |
| 2025-26 | 30 | Taylor Sofilkanich 398 (13.3 in 30) | Madison Kocis 395 (13.2 in 30) | Stella Lockhart 300 (11.1 in 27) |

**Honors: 73**

| Year | Name | Honor | Status |
|---|---|---|---|
| 2026 | Madison Kocis | Shore Sports Insider All-Shore | CONFIRMED |
| 2026 | Stella Lockhart | Shore Sports Insider All-Shore | CONFIRMED |
| 2026 | Taylor Sofilkanich | Shore Sports Insider All-Shore | CONFIRMED |
| 2026 | Madison Kocis | All-Shore first team (coaches) | CONFIRMED |
| 2026 | Taylor Sofilkanich | All-Shore first team (coaches) | CONFIRMED |
| 2026 | Stella Lockhart | All-Shore second team (coaches) | CONFIRMED |
| 2026 | Madison Kocis | All-Class A North first team | CONFIRMED |
| 2026 | Stella Lockhart | All-Class A North first team | CONFIRMED |
| 2026 | Taylor Sofilkanich | All-Class A North first team | CONFIRMED |
| 2026 | Gianna Sano | All-Class A North third team | CONFIRMED |
| 2026 | Tatum Sharpe | All-Class A North third team | CONFIRMED |
| 2026 | Stella Lockhart | Most valuable player of The Throne | CONFIRMED |
| 2026 | Audrey Gomez | NJSIAA Hall of Fame, class of 2026 | CONFIRMED |
| 2025 | Madison Kocis | All-Shore first team (coaches) | CONFIRMED |
| 2025 | Stella Lockhart | All-Shore second team (coaches) | CONFIRMED |
| 2025 | Taylor Sofilkanich | All-Shore second team (coaches) | CONFIRMED |
| 2025 | Madison Kocis | Shore Sports Insider All-Shore | CONFIRMED |
| 2025 | Stella Lockhart | Shore Sports Insider All-Shore | CONFIRMED |
| 2025 | Taylor Sofilkanich | Shore Sports Insider All-Shore | CONFIRMED |
| 2025 | Madison Kocis | All-Class A Coastal first team | CONFIRMED |
| 2025 | Stella Lockhart | All-Class A Coastal first team | CONFIRMED |
| 2025 | Taylor Sofilkanich | All-Class A Coastal first team | CONFIRMED |
| 2024 | Stella Lockhart | Division Player of the Year; All-Shore second team (coaches) | ARCHIVE |
| 2024 | Taylor Sofilkanich | All-Shore second team (coaches) | ARCHIVE |
| 2024 | Julia Karpell | All-Shore third team (coaches) | ARCHIVE |
| 2024 | Daniella Matus | All-division second team | ARCHIVE |
| 2023 | Zoe Brooks | McDonald's All American | CONFIRMED |
| 2022 | Madison St. Rose | Gatorade New Jersey Player of the Year | CONFIRMED |
| 2022 | Madison St. Rose | Class B North Player of the Year | ARCHIVE |
| 2022 | Dawn Karpell | Class B North Coach of the Year | ARCHIVE |
| 2022 | Zoe Brooks | All-Shore first team (coaches) | ARCHIVE |
| 2022 | Megan Cahalan | All-Shore first team (coaches) | ARCHIVE |
| 2022 | Ashley O'Connor | All-Shore second team (coaches) | ARCHIVE |
| 2022 | Janie Bachmann | All-Class B North second team | ARCHIVE |
| 2021 | Madison St. Rose | Shore Sports Network co-Player of the Year | ARCHIVE |
| 2021 | Dawn Karpell | Shore Sports Network Coach of the Year | ARCHIVE |
| 2021 | Katie Hill | All-Shore first team | ARCHIVE |
| 2021 | Megan Cahalan | All-Shore second team | ARCHIVE |
| 2021 | Emma Bruen | All-Shore third team | ARCHIVE |
| 2021 | Ashley O'Connor | All-Shore third team | ARCHIVE |
| 2020 | Madison St. Rose | All-Shore first team; division Player of the Year (coaches) | CONFIRMED + ARCHIVE |
| 2020 | Katie Hill | All-Shore first team | CONFIRMED + ARCHIVE |
| 2020 | Megan Cahalan | All-Shore honorable mention (coaches) | ARCHIVE |
| 2020 | Madison St. Rose | Shore Conference Tournament most valuable player | CONFIRMED |
| 2019 | Sajada Bonner | All-Shore first team; division Player of the Year (coaches) | CONFIRMED + ARCHIVE |
| 2019 | Brelynn Bellamy | All-Shore second team | CONFIRMED + ARCHIVE |
| 2019 | Sarah Karpell | All-Shore third team | CONFIRMED + ARCHIVE |
| 2018 | Madison Doring | All-Shore second team | ARCHIVE |
| 2018 | Sajada Bonner | All-Shore second team | ARCHIVE |
| 2018 | Brelynn Bellamy | All-Shore third team | ARCHIVE |
| 2018 | Rahmena Henderson | All-Shore honors | ARCHIVE |
| 2018 | Sarah Furch | SJV Female Athlete of the Year | CONFIRMED |
| 2017 | Kim Evans | All-Shore first team (coaches) | ARCHIVE |
| 2017 | Dawn Karpell | Division Coach of the Year | ARCHIVE |
| 2016 | Kelly Campbell | All-Shore first team; division Player of the Year (coaches) | ARCHIVE |
| 2016 | Kim Evans | All-Shore first team (coaches) | ARCHIVE |
| 2016 | Tina Lebron | All-division second team | ARCHIVE |
| 2016 | Zoe Pero | All-division second team | ARCHIVE |
| 2015 | Kelly Campbell | All-Shore first team | CONFIRMED + ARCHIVE |
| 2015 | Kim Evans | All-Shore second team | ARCHIVE |
| 2014 | Katie Beriont | All-Shore first team; Class A Central Player of the Year (coaches) | ARCHIVE |
| 2014 | Kelly Campbell | All-Shore second team (coaches) | ARCHIVE |
| 2014 | Jackie Gallagher | All-Class A Central first team | ARCHIVE |
| 2014 | Emily Uribe | All-Class A Central second team | ARCHIVE |
| 2013 | Lyndsay Rowe | All-Shore second team | CONFIRMED |
| 2011 | Jackie Kates | Hoop Group co-Player of the Year; first team All-Shore and All-State | CONFIRMED |
| 2011 | Arron Zimmerman | All-Shore second team | CONFIRMED |
| 2010 | Katie O'Reilly | SJV's most valuable player of the state final | ARCHIVE |
| 2009 | Katelyn Linney | SJV's most valuable player of the Tournament of Champions final | ARCHIVE |
| 2007 | Alisa Apo | Kerwin Award, best player in the Shore Conference | ARCHIVE |
| 2005 | Shantel Brown | State final most valuable player | ARCHIVE |
| 1995 | Erica Gomez | Tournament of Champions most valuable player | CONFIRMED |
| 1994 | Erica Gomez | Parade All-American third team, as a junior | CONFIRMED |

**School Athletic Hall of Fame, girls basketball entries**

| Name | Detail |
|---|---|
| Nick Russo | Girls basketball coach |
| 1991 team | Tournament of Champions winners |
| 1993 team | Tournament of Champions winners |
| Audrey Gomez | Class of 1991 |
| Sarah Coleman | Class of 1991 |
| Dawn Werner Karpell | Class of 1995 |
| Erica Gomez | Class of 1995 |
| Amanda Rosato | Class of 1997 |
| Regan Apo | Class of 1999 |
| Renee Kurowski | Class of 1983 |
| Shantel Brown | Class of 2005 |
| Colleen Demarest Figueroa | Class of 1992, 1,275 points |
| Tami Coyle | Class of 2001. Played soccer and basketball |
| Bill Bulman | Listed there as softball coach. Also coached the 1990 and 1991 girls basketball champions |

Source: https://www.sjvhs.com/hall-of-fame-hall-of-honor

---

## 7. Players who went on

62 listed, 12 of them on a college roster or team this season. No WNBA player was found. **One professional: Kelly Campbell**, who signed with Nordlingen in Germany's first division in July 2020 after DePaul.

**In college now**

| Name | SJV class | College | Level | Years | Notes | Source |
|---|---|---|---|---|---|---|
| Zoe Brooks | 2023 | NC State | D1 | Senior | Guard, No. 35. Two-time first team All-ACC. 1,321 points before this season, with a high of 37 at Virginia on Jan. 24, 2026. McDonald's All American at SJV, 1,913 points. | https://gopack.com/sports/womens-basketball/roster/zoe-brooks/16627, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/5174356 |
| Madison St. Rose | 2022 | Notre Dame | D1 | Graduate student | Guard, No. 23. Played at Princeton first: Ivy League Rookie of the Year in 2023, first team All-Ivy, 15.8 points a game in 2025-26. Finished at Princeton with 1,215 points. Gatorade New Jersey Player of the Year at SJV, 1,747 points. | https://goprincetontigers.com/sports/womens-basketball/roster/madison-st-rose/24736, https://fightingirish.com/sports/wbball/roster/player/madison-st-rose, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/4610162 |
| Ashley Sofilkanich | 2023 | Michigan | D1 | Senior | Forward, No. 15. Patriot League Player of the Year at Bucknell in 2025 with 19.7 points and 8.4 rebounds a game, and 44 points against Colgate on Jan. 22, 2025. Started 35 games for Michigan in 2025-26. | https://bucknellbison.com/sports/womens-basketball/roster/ashley-sofilkanich/10076, https://mgoblue.com/sports/womens-basketball/roster/ashley-sofilkanich/28500, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/5176903 |
| Janie Bachmann | 2023 | Holy Cross | D1 | Senior | Guard, No. 21. Has started every game this season. Scored 9 in the 2022 Tournament of Champions final. | https://goholycross.com/sports/womens-basketball/roster/janie-bachmann/17521, https://goholycross.com/sports/womens-basketball/stats/2026-27, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/5178585/janie-bachmann |
| Breana Delaney | 2023 | Stonehill | D1 | Senior | Guard, No. 12, team captain. Averaged 6.9 points in 2025-26 with a high of 17 against Mercyhurst. | https://stonehillskyhawks.com/sports/womens-basketball/roster/breana-delaney/10486, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/5178265/breana-delaney |
| Julia Karpell | 2024 | Rider | D1 | Junior | Guard/forward, No. 31. Transferred from Fairfield, where she was on two MAAC championship teams. | https://gobroncs.com/sports/womens-basketball/roster/julia-karpell/8953, https://gobroncs.com/sports/womens-basketball/stats/2026-27 |
| Taylor Sofilkanich | 2026 | Duke | D1 | Freshman | Forward, No. 33. 1,046 points and 665 rebounds at SJV. | https://goduke.com/sports/womens-basketball/roster/taylor-sofilkanich/24648, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/5455229 |
| Stella Lockhart | 2026 | Georgetown | D1 | Freshman | Forward, No. 5. 1,064 points at SJV and most valuable player of The Throne. | https://guhoyas.com/sports/womens-basketball/roster/stella-lockhart/18613, https://www.espn.com/womens-college-basketball/player/gamelog/_/id/5457719 |
| Madison Kocis | 2026 | Penn | D1 | Freshman | Guard, No. 3. 1,293 points at SJV and most valuable player of the 2026 NJBCA Senior All-Star Game. | https://pennathletics.com/sports/womens-basketball/roster/madison-kocis/25728 |
| Brooklyn Taylor | 2025 | Saint Michael's | D2 | Sophomore | Guard, No. 21. NE10 Academic Honor Roll in both semesters of her first year. | https://smcathletics.com/sports/womens-basketball/roster/brooklyn-taylor/11725 |
| Carolyn Lundy | 2024 | Wilkes | D3 | Junior | Guard. Has started all nine games this season. | https://gowilkesu.com/sports/womens-basketball/roster/carolyn-lundy/12317, https://gowilkesu.com/sports/womens-basketball/stats/2026-27 |
| Aleena Dinker | 2025 | Carnegie Mellon | D3 | Sophomore | Guard. In her second season at Carnegie Mellon. | https://www.espn.com/womens-college-basketball/player/_/id/5318258, https://cctigers.com/sports/womens-basketball/stats/2026-2027/carnegie-mellon/boxscore/10892 |

**Before them**

| Name | SJV class | College | Level | Years | Notes | Source |
|---|---|---|---|---|---|---|
| Mikaela Hubbard | 2023 | Emory | D3 | 2023-24 |  | https://emoryathletics.com/sports/womens-basketball/roster/2023-24, https://emoryathletics.com/sports/womens-basketball/roster/mikaela-hubbard/8992 |
| Megan Cahalan | 2022 | Holy Cross | D1 | 2022-23 to 2025-26 | Team captain and first team All-Patriot League in 2025-26 with 15.1 points a game. Scored 16 in the 2026 Patriot League championship game. | https://goholycross.com/sports/womens-basketball/roster/meg-cahalan/16207 |
| Ashley O'Connor | 2022 | Bucknell | D1 |  | Guard. | https://bucknellbison.com/sports/womens-basketball/roster/ashley-oconnor/9334 |
| Katie Hill | 2021 | Richmond | D1 | 2021-22 to 2024-25 | Started all 34 games she played in 2024-25 and all 35 in 2023-24, when Richmond won the Atlantic 10 regular season and tournament. | https://richmondspiders.com/sports/womens-basketball/roster/katie-hill/6625 |
| Emma Bruen | 2021 | Central Connecticut | D1 |  | On the 2023-24 roster. | https://sports.yahoo.com/list-shore-conference-basketball-alums-124950121.html |
| Sajada Bonner | 2019 | Quinnipiac, Sacred Heart | D1 | Graduate student, 2023-24 | Scored her 1,000th college point in 2023-24. All-NEC second team, then third team, at Sacred Heart after 83 games at Quinnipiac. | https://sacredheartpioneers.com/sports/womens-basketball/roster/sajada-bonner/13135, https://sacredheartpioneers.com/sports/womens-basketball/roster/2023-24, https://sports.yahoo.com/list-shore-conference-basketball-alums-124950121.html |
| Sarah Karpell | 2019 | Fordham, Albany | D1 | Graduate student, 2023-24 | Averaged 6.8 points with 96 assists at Albany in 2023-24. Now an SJV assistant coach. | https://ualbanysports.com/sports/womens-basketball/roster/sarah-karpell/9689, https://ualbanysports.com/sports/womens-basketball/roster/2023-24, https://www.sjvhsathletics.com/winter-team-rosters/ |
| Brelynn Bellamy | 2019 | William & Mary, UMass | D1 | 2019-20 to 2023-24 | CAA All-Rookie Team. Played 100 games at William & Mary before a last season at UMass. | https://umassathletics.com/sports/womens-basketball/roster/bre-bellamy/14558, https://tribeathletics.com/sports/womens-basketball/roster/bre-bellamy/15260 |
| Rahmena Henderson | 2019 | Sam Houston State, Southeast Missouri, IUP | D1 | 2019-20 to 2023-24 | Guard. | https://semoredhawks.com/sports/womens-basketball/roster/rahmena-henderson/10397, https://iupathletics.com/sports/womens-basketball/roster/rahmena-henderson/9237 |
| Erica Blackburn | 2019 | FDU-Florham | D3 | 2022-23 |  | https://fdudevils.com/sports/womens-basketball/roster/erica-blackburn/8293 |
| Madison Doring | 2018 | American | D1 | 2018-19 to 2021-22 | Started 18 games for the 2021-22 Patriot League champions. | https://aueagles.com/sports/womens-basketball/roster/maddie-doring/5515 |
| Sarah Furch | 2018 | Army | D1 | 2018-19 | SJV Female Athlete of the Year in 2018. | https://goarmywestpoint.com/sports/womens-basketball/roster/sarah-furch/13700 |
| Kim Evans | 2017 | Seton Hall, NJIT | D1 |  | Averaged 4.3 points and led Seton Hall with 28 blocks as a freshman in 2017-18. 1,194 points at SJV. | https://shupirates.com/sports/womens-basketball/roster/kimi-evans/2485, https://lancerspoint.sjvhs.com/sports-2/sports/2016/12/05/is-there-still-unfinished-business/, https://www.sjvhsathletics.com/1969-2026/ |
| Abby Anderko | 2017 | Catholic University | D3 | 2017-18 |  | https://lancerspoint.sjvhs.com/sports-2/sports/2016/12/05/is-there-still-unfinished-business/ |
| Courtney Dobrzynski | 2017 | Hartford | D1 | 2017-18 on |  | https://lancerspoint.sjvhs.com/sports-2/sports/2016/12/05/is-there-still-unfinished-business/, https://hartfordhawks.com/news/2017/8/11/womens-basketball-wbb-feature-friday-getting-to-know-courtney-dobrzynski.aspx |
| Riley Kehoe | 2017 | Dominican (NY) | D2 | 2017-18 |  | https://lancerspoint.sjvhs.com/sports-2/sports/2016/12/05/is-there-still-unfinished-business/, https://www.chargerathletics.com/sports/wbkb/2017-18/bios/kehoe_riley_h0e9 |
| Julia Ramos | 2017 | Drew | D3 | 2017-18 to 2020-21 |  | https://lancerspoint.sjvhs.com/sports-2/sports/2016/12/05/is-there-still-unfinished-business/, https://drewrangers.com/sports/womens-basketball/roster/julia-ramos/4898 |
| Dionne Griffith | 2017 | Stevenson | D3 | 2017-18 |  | https://gomustangsports.com/sports/womens-basketball/roster/dionne-griffith/7717 |
| Danielle Griffith | 2017 | Stevenson | D3 | 2017-18 |  | https://gomustangsports.com/sports/womens-basketball/roster/danielle-griffith/7716 |
| Kelly Campbell | 2016 | DePaul | Pro | 2016-17 to 2019-20 | 1,144 points, 978 rebounds and 672 assists at DePaul. All-Big East second team in 2020, when she led the country in assist to turnover ratio. Signed with a German first division club in July 2020. | https://depaulbluedemons.com/sports/womens-basketball/roster/kelly-campbell/1896, https://depauliaonline.com/49548/sports/womens/basketball-womens/kelly-campbell-signs-with-the-xcyde-angels/, https://lancerspoint.sjvhs.com/sports-2/sports/2015/12/10/sjv-lady-lancers-basketball-preview-2015-2016-season/ |
| Zoe Pero | 2016 | Saint Peter's | D1 | 2016-17 to 2019-20 | Two-time MAAC All-Rookie pick with 119 career blocks. Averaged 12.6 points and 6.4 rebounds in her best season. Now an SJV assistant coach. | https://saintpeterspeacocks.com/sports/womens-basketball/roster/zoe-pero/1731, https://lancerspoint.sjvhs.com/sports-2/sports/2015/12/10/sjv-lady-lancers-basketball-preview-2015-2016-season/, https://www.sjvhsathletics.com/winter-team-rosters/, https://saintpeterspeacocks.com/sports/womens-basketball/roster/zoe-pero/1336 |
| Gabrielle Caponegro | 2016 | LIU Brooklyn, Gardner-Webb | D1 | 2016-17 to 2020-21 |  | https://lancerspoint.sjvhs.com/sports-2/sports/2015/12/10/sjv-lady-lancers-basketball-preview-2015-2016-season/, https://gwusports.com/sports/womens-basketball/roster/gabrielle-caponegro/7423 |
| Kellie Crouch | 2016 | Wagner | D1 | 2016-17 |  | https://lancerspoint.sjvhs.com/sports-2/sports/2015/12/10/sjv-lady-lancers-basketball-preview-2015-2016-season/, https://wagnerathletics.com/sports/womens-basketball/roster/kellie-crouch/8508 |
| Tina Lebron | 2016 | Caldwell | D2 | 2016-17 to 2019-20 |  | https://lancerspoint.sjvhs.com/sports-2/sports/2015/12/10/sjv-lady-lancers-basketball-preview-2015-2016-season/, https://caldwellathletics.com/sports/womens-basketball/roster/2019-20 |
| Megan Furch | 2016 | Haverford | D3 | 2016-17 to 2019-20 |  | https://haverfordathletics.com/sports/womens-basketball/roster/megan-furch/5342 |
| Haley Scheuer | 2014 | Drew | D3 | 2014-15 to 2017-18 |  | https://drewrangers.com/sports/womens-basketball/roster/haley-scheuer/3662 |
| Kathleen Egan | 2013 | Seton Hall | D1 | 2013-14 to 2015-16 |  | https://shupirates.com/sports/womens-basketball/roster/kathleen-egan/950 |
| Lyndsay Rowe | 2013 | Wagner | D1 | 2013-14 to 2015-16 | Scored 37 for SJV in the 106-100 triple overtime win over Ossining in 2013. | https://wagnerathletics.com/sports/womens-basketball/roster/lyndsay--rowe/6481 |
| Zoe Otterman | 2012 | Saint Francis (PA) | D1 | 2014-15 |  | https://sfuathletics.com/sports/womens-basketball/roster/zoe-otterman/4367 |
| Angelica Esposito | 2012 | TCNJ | D3 | 2012-13 to 2015-16 | All-NJAC second team in 2014-15. | https://tcnjathletics.com/sports/womens-basketball/roster/angelica-esposito/7632 |
| Paxton Reddington | 2012 | Brookdale, Mercy | D2 | Mercy, 2015-16 |  | https://mercyathletics.com/sports/womens-basketball/roster/paxton-reddington/1796 |
| Katie O'Reilly | 2011 | Lehigh | D1 | 2011-12 to 2014-15 | Passed 1,000 points in college and made the All-Patriot League second team as a senior. 1,015 points at SJV. | https://lehighsports.com/sports/womens-basketball/roster/katie-o-reilly/9934 |
| Arron Zimmerman | 2011 | American | D1 | 2011-12 to 2014-15 | All-Patriot League third team in 2013-14. | https://aueagles.com/sports/womens-basketball/roster/arron-zimmerman/1948 |
| Jackie Kates | 2011 | Penn | D1 | 2011-12 | Thirteen assists in one game for SJV in 2011, the most since then. | https://pennathletics.com/sports/womens-basketball/roster/jackie-kates/8861 |
| Missy Repoli | 2011 | Colgate | D1 | 2011-12 to 2014-15 | Captain. Left with 168 threes, second in Colgate history. 1,480 points at SJV. Now an SJV assistant coach. | https://colgateathletics.com/sports/womens-basketball/roster/missy-repoli/6413 |
| Teresa Manigrasso | 2010 | Saint Peter's, Saint Leo | D1 | 2010-11 to 2013-14 |  | https://saintpeterspeacocks.com/sports/womens-basketball/roster/teresa-manigrasso/1267, https://saintleolions.com/sports/womens-basketball/roster/teresa-manigrasso/2503 |
| Katelyn Linney | 2009 | Fairfield | D1 | 2009-10 to 2012-13 | MAAC All-Rookie Team. 1,355 points at SJV and 23 in the 2009 Tournament of Champions final. | https://fairfieldstags.com/sports/womens-basketball/roster/katelyn-linney/1361 |
| Kate Wilverding | 2009 | SUNY Oneonta | D3 | 2009-10 to 2011-12 |  | https://oneontaathletics.com/sports/womens-basketball/roster/kate-wilverding/1153 |
| Kristyn Tempora | 2008 | Vassar | D3 | 2008-09 to 2011-12 |  | https://www.vassarathletics.com/sports/womens-basketball/roster/kristyn-tempora/3101 |
| Kayla Killian | 2007 | Fairleigh Dickinson | D1 | 2007-08 to 2010-11 |  | https://fduknights.com/sports/womens-basketball/roster/kayla-killian/444 |
| Alisa Apo | 2007 | Sacred Heart | D1 |  | 1,450 points at SJV and the 2007 Kerwin Award. | https://www.espn.com/womens-college-basketball/player/_/id/8041 |
| Shantel Brown | 2005 | Wilmington (DE) | D2 | Senior, 2009-10 | 1,355 points at SJV. Most valuable player of the 2005 state final. | https://wildcats.athletics.wilmu.edu/sports/wbkb/2009-10/bios/brown_shantel_m3xg |
| Christine Repoli | 2003 | Holy Cross | D1 |  |  | https://web.archive.org/web/2020/https://archive.centraljersey.com/?p=275675 |
| Cheri Wittlieb | 2002 | Canisius | D1 | 2002-03 to 2005-06 | MAAC All-Rookie Team in 2003. 1,099 points at SJV. | https://gogriffs.com/sports/womens-basketball/roster/cheri-wittlieb/1938 |
| Nina Vecchio | 2000 | Marist | D1 | 2000-01 to 2003-04 | Came back as an assistant on Karpell's first SJV staff. | https://goredfoxes.com/sports/womens-basketball/roster/nina-vecchio/1381, https://web.archive.org/web/20240710180901/https://archive.centraljersey.com/2006/12/20/karpell-hopes-to-bring-glory-back-to-sjv-2/ |
| Amanda Rosato | 1997 | Monmouth | D1 | 1997-98 to 2000-01 | 1,889 points at Monmouth. Named to the league's Honor Roll in 2017. 1,276 points at SJV. | https://themetro.org/hof.aspx?hof=141, https://monmouthhawks.com/sports/womens-basketball/roster/amanda-rosato/19549 |
| Erica Gomez | 1995 | UCLA | D1 | 1995-96 to 1998-99 | Pac-10 Freshman of the Year in 1996 and twice first team All-Pac-10. Left with the UCLA assist record, 573 at the time of the bio. Won gold with the 1998 U.S. Jones Cup team. | https://uclabruins.com/news/2013/04/17/player-bio-erica-gomez-ucla-official-athletic-site |
| Dawn Werner Karpell | 1995 | Sacred Heart | D1 |  | Senior captain and team MVP. SJV head coach since 2006-07. | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/, https://patch.com/new-jersey/holmdel-hazlet/lakewoods-randy-holmes-and-saint-john-vianneys-dawn-karpell-are-born-leaders_f8c190a6 |
| Audrey Gomez | 1991 | Notre Dame, USC | D1 | 1991-92 to 1994-95 | SJV's career scoring leader with 2,234 points on the school banner. Guard. In the NJSIAA Hall of Fame, class of 2026, and the school Hall of Fame. | https://uclabruins.com/news/2013/04/17/player-bio-erica-gomez-ucla-official-athletic-site, https://www.sjvhsathletics.com/1969-2026/, https://web.archive.org/web/20240710190920/https://archive.centraljersey.com/2002/01/16/lancers-hold-off-caseys-after-honoring-fallen-hero-4/, https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf |
| Sarah Coleman | 1991 | Boston University | D1 | 1991-92 to 1994-95 | 1,108 points at SJV. | https://goterriers.com/sports/womens-basketball/roster/sarah-coleman/8500 |

Settled in the second look: Aleena Dinker is playing for Carnegie Mellon this season; the Colorado College box score of Nov. 14, 2026 has her with 8 assists. The NJ Record Book counts 52 SJV players on college rosters since 2010, at 48 colleges. Not found on an opened page: a college page for Renee Kurowski, Christa Ciriani, Regan Apo, Jackie Gallagher, Emily Uribe, Christina Whitehead, Charlotte Bradley or Ciera Cevallos. Katie Beriont went to Notre Dame for softball. UNVERIFIED: a Katelyn Linney was co coach of the year at Ranney in 2022; it may be the 2009 alum.

---

## 8. This season

**4-1 through Dec. 22, 2026.** No. 1 in the Shore Conference in the Shore Sports Insider Week 1 top 10, Dec. 24, 2026. MaxPreps shows 3-1 because it is missing the Dec. 18 win over Evergreen (WA). MaxPreps also lists Dec. 8 at Colts Neck and Dec. 10 against Rutgers Prep with no result; Shore Sports Insider has no such games.

**Roster, 13 players** (school graphic, Dec. 21, 2026; heights from Shore Sports Insider)

| No. | Name | Class | Pos. | Height |
|---|---|---|---|---|
| 1 | Avery Barth | Senior | G | 5-6 |
| 2 | Cecilia Valente | Freshman | PG | 5-6 |
| 3 | Tatum Sharpe | Senior | G/F | 5-11 |
| 4 | Jett Pratcher | Freshman | G | 5-9 |
| 5 | Gianna Sano | Junior | PG | 5-8 |
| 11 | Addison Bogan | Senior | G | 5-7 |
| 12 | Gabriella Castellanos | Junior | PG | 5-7 |
| 14 | Antonia Jackson | Junior | G | 5-9 |
| 15 | Brynn Utter | Senior | G | 5-7 |
| 21 | Brooke Sofilkanich | Sophomore | G/F | 6-0 |
| 22 | Ellie Majewski | Sophomore | G | 6-0 |
| 23 | Paris Ifill | Freshman | G/F | 5-11 |
| 25 | Lissy Lyons | Senior | G | 5-10 |

**Player statistics.** Totals come from the NJ Record Book, which lists every one of the 13 players this season. It matched all 19 point totals that Shore Sports Insider printed for the first five games, and the players' points add up to the team score every night. MaxPreps publishes no player statistics for St. John Vianney. 13 of the 13 have a line. The rebound, assist, steal and block averages are left blank for 2026-27 because three of the five games carry points and threes only.

| Player | Season | Published averages | Games with a printed line | Source |
|---|---|---|---|---|
| Avery Barth | 2026-27 | 4 games, 8 points; 2.0 ppg | 2026-12-13 Immaculate Heart: 1 pts, 2 reb, 0 ast, 0 stl, 0 blk, 0 threes; 2026-12-18 Evergreen (WA): 1 pts, 1 reb, 0 ast, 2 stl, 0 blk, 0 threes; 2026-12-19 Bolingbrook (IL): 0 pts, 0 threes; 2026-12-22 JSerra (CA): 6 pts, 1 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/avery-barth/ |
| Avery Barth | 2025-26 | 22 games, 62 points; 2.8 ppg, 1.8 rpg, 0.4 apg, 0.8 spg, 0.0 bpg |  | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ |
| Avery Barth | 2024-25 | 14 games, 21 points; 1.5 ppg, 0.9 rpg, 0.4 apg, 0.4 spg, 0.0 bpg |  | https://njrecordbook.com/girls-basketball/2024-2025/st-john-vianney/ |
| Cecilia Valente | 2026-27 | 5 games, 13 points; 2.6 ppg | 2026-12-13 Immaculate Heart: 3 pts, 3 reb, 1 ast, 1 stl, 0 blk, 0 threes; 2026-12-18 Evergreen (WA): 0 pts, 0 reb, 1 ast, 0 stl, 0 blk, 0 threes; 2026-12-19 Bolingbrook (IL): 0 pts, 0 threes; 2026-12-21 Sage Hill (CA): 3 pts, 1 threes; 2026-12-22 JSerra (CA): 7 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/cecilia-valente/ |
| Tatum Sharpe | 2026-27 | 5 games, 49 points; 9.8 ppg | 2026-12-13 Immaculate Heart: 14 pts, 7 reb, 0 ast, 4 stl, 4 blk, 1 threes; 2026-12-18 Evergreen (WA): 9 pts, 5 reb, 1 ast, 0 stl, 0 blk, 0 threes; 2026-12-19 Bolingbrook (IL): 6 pts, 0 threes; 2026-12-21 Sage Hill (CA): 8 pts, 0 threes; 2026-12-22 JSerra (CA): 12 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/tatum-sharpe/ |
| Tatum Sharpe | 2025-26 | 30 games, 141 points; 4.7 ppg, 2.7 rpg, 1.7 apg, 1.3 spg, 0.4 bpg | 2025-12-20 Arts: 8 pts, 3 stl; 2025-12-21 Potomac (VA): 11 pts, 4 stl; 2026-01-24 Bishop Eustace: 7 pts; 2026-01-30 Manasquan: 12 pts; 2026-02-14 Trinity Hall: 9 pts | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ game stories linked in the log |
| Tatum Sharpe | 2024-25 | 28 games, 104 points; 3.7 ppg, 1.9 rpg, 0.8 apg, 0.8 spg, 0.3 bpg | 2025-01-23 Rumson-Fair Haven: 11 pts | game stories linked in the log |
| Tatum Sharpe | 2023-24 | 16 games, 34 points; 2.1 ppg, 1.5 rpg, 0.6 apg, 0.4 spg, 0.2 bpg |  | https://njrecordbook.com/girls-basketball/2023-2024/st-john-vianney/ |
| Jett Pratcher | 2026-27 | 2 games, 2 points; 1.0 ppg | 2026-12-19 Bolingbrook (IL): 0 pts, 0 threes; 2026-12-22 JSerra (CA): 2 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/jett-pratcher/ |
| Gianna Sano | 2026-27 | 5 games, 50 points; 10.0 ppg | 2026-12-13 Immaculate Heart: 8 pts, 2 reb, 7 ast, 3 stl, 0 blk, 0 threes; 2026-12-18 Evergreen (WA): 11 pts, 2 reb, 1 ast, 1 stl, 0 blk, 1 threes; 2026-12-19 Bolingbrook (IL): 12 pts, 2 threes; 2026-12-21 Sage Hill (CA): 11 pts, 1 threes; 2026-12-22 JSerra (CA): 8 pts, 2 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/gianna-sano/ |
| Gianna Sano | 2025-26 | 30 games, 166 points; 5.5 ppg, 2.0 rpg, 2.6 apg, 1.3 spg, 0.1 bpg | 2025-12-21 Potomac (VA): 9 pts, 7 ast; 2026-01-10 Xaverian (NY): 8 pts; 2026-01-13 Manasquan: 12 pts; 2026-01-20 Red Bank: 12 pts; 2026-01-22 Red Bank Catholic: 10 pts; 2026-01-24 Bishop Eustace: 14 pts; 2026-02-06 Red Bank: 7 pts, 3 ast; 2026-02-14 Trinity Hall: 7 pts; 2026-02-17 Manasquan: 7 pts; 2026-03-09 Red Bank Catholic: 6 pts | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ game stories linked in the log |
| Gianna Sano | 2024-25 | 12 games, 25 points; 2.1 ppg, 0.7 rpg, 0.8 apg, 0.8 spg, 0.0 bpg |  | https://njrecordbook.com/girls-basketball/2024-2025/st-john-vianney/ |
| Addison Bogan | 2026-27 | 2 games, 2 points; 1.0 ppg | 2026-12-19 Bolingbrook (IL): 2 pts, 0 threes; 2026-12-22 JSerra (CA): 0 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/addison-bogan/ |
| Addison Bogan | 2025-26 | 21 games, 7 points; 0.3 ppg, 0.3 rpg, 0.5 apg, 0.0 spg, 0.0 bpg |  | https://njrecordbook.com/girls-basketball/2025-2026/st-john-vianney/ |
| Addison Bogan | 2024-25 | 12 games, 2 points; 0.2 ppg, 0.2 rpg, 0.0 apg, 0.1 spg, 0.0 bpg |  | https://njrecordbook.com/girls-basketball/2024-2025/st-john-vianney/ |
| Gabriella Castellanos | 2026-27 | 4 games, 2 points; 0.5 ppg | 2026-12-13 Immaculate Heart: 0 pts, 0 reb, 0 ast, 0 stl, 0 blk, 0 threes; 2026-12-18 Evergreen (WA): 0 pts, 0 reb, 0 ast, 0 stl, 0 blk, 0 threes; 2026-12-19 Bolingbrook (IL): 0 pts, 0 threes; 2026-12-22 JSerra (CA): 2 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/gabriella-castellanos/ |
| Gabriella Castellanos | 2025-26 | 22 games, 15 points; 0.7 ppg, 0.7 rpg, 0.3 apg, 0.2 spg, 0.0 bpg |  | https://njrecordbook.com/girls-basketball/2025-2026/st-john-vianney/ |
| Antonia Jackson | 2026-27 | 5 games, 38 points; 7.6 ppg | 2026-12-13 Immaculate Heart: 11 pts, 2 reb, 0 ast, 3 stl, 0 blk, 1 threes; 2026-12-18 Evergreen (WA): 10 pts, 5 reb, 2 ast, 2 stl, 0 blk, 1 threes; 2026-12-19 Bolingbrook (IL): 4 pts, 0 threes; 2026-12-21 Sage Hill (CA): 5 pts, 1 threes; 2026-12-22 JSerra (CA): 8 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/antonia-jackson/ |
| Antonia Jackson | 2025-26 | 29 games, 135 points; 4.7 ppg, 1.4 rpg, 0.8 apg, 0.7 spg, 0.0 bpg | 2025-12-30 Prosser (WA): 10 pts, 4 reb; 2026-01-10 Xaverian (NY): 8 pts; 2026-01-12 Trinity Hall: 8 pts; 2026-01-13 Manasquan: 11 pts, 3 threes; 2026-01-20 Red Bank: 7 pts; 2026-02-14 Trinity Hall: 8 pts; 2026-03-09 Red Bank Catholic: 6 pts | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ game stories linked in the log |
| Antonia Jackson | 2024-25 | 26 games, 94 points; 3.6 ppg, 1.7 rpg, 0.8 apg, 0.8 spg, 0.0 bpg | 2025-01-14 Holmdel: 17 pts, 3 threes; 2025-01-30 Holmdel: 9 pts | game stories linked in the log |
| Brynn Utter | 2026-27 | 2 games, 1 points; 0.5 ppg | 2026-12-19 Bolingbrook (IL): 1 pts, 0 threes; 2026-12-22 JSerra (CA): 0 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/brynn-utter/ |
| Brynn Utter | 2025-26 | 24 games, 65 points; 2.7 ppg, 0.8 rpg, 0.4 apg, 0.5 spg, 0.1 bpg | 2026-01-10 Xaverian (NY): 10 pts, 3 stl; 2026-01-12 Trinity Hall: 8 pts; 2026-01-20 Red Bank: 7 pts | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ game stories linked in the log |
| Brynn Utter | 2024-25 | 20 games, 33 points; 1.6 ppg, 1.1 rpg, 0.5 apg, 0.6 spg, 0.2 bpg |  | https://njrecordbook.com/girls-basketball/2024-2025/st-john-vianney/ |
| Brynn Utter | 2023-24 | 14 games, 16 points; 1.1 ppg, 0.8 rpg, 0.5 apg, 0.2 spg, 0.1 bpg |  | https://njrecordbook.com/girls-basketball/2023-2024/st-john-vianney/ |
| Brooke Sofilkanich | 2026-27 | 5 games, 30 points; 6.0 ppg | 2026-12-13 Immaculate Heart: 9 pts, 9 reb, 0 ast, 1 stl, 4 blk, 1 threes; 2026-12-18 Evergreen (WA): 13 pts, 4 reb, 1 ast, 2 stl, 1 blk, 2 threes; 2026-12-19 Bolingbrook (IL): 4 pts, 0 threes; 2026-12-21 Sage Hill (CA): 0 pts, 0 threes; 2026-12-22 JSerra (CA): 4 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/brooke-sofilkanich/ |
| Brooke Sofilkanich | 2025-26 | 24 games, 40 points; 1.7 ppg, 1.8 rpg, 0.3 apg, 0.2 spg, 0.4 bpg | 2026-01-15 St. Rose: 6 pts | game stories linked in the log |
| Ellie Majewski | 2026-27 | 5 games, 48 points; 9.6 ppg | 2026-12-13 Immaculate Heart: 7 pts, 7 reb, 2 ast, 3 stl, 1 blk, 1 threes; 2026-12-18 Evergreen (WA): 11 pts, 2 reb, 0 ast, 0 stl, 0 blk, 1 threes; 2026-12-19 Bolingbrook (IL): 10 pts, 0 threes; 2026-12-21 Sage Hill (CA): 14 pts, 0 threes; 2026-12-22 JSerra (CA): 6 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/ellie-majewski/ |
| Paris Ifill | 2026-27 | 4 games, 4 points; 1.0 ppg | 2026-12-18 Evergreen (WA): 0 pts, 0 reb, 0 ast, 0 stl, 0 blk, 0 threes; 2026-12-19 Bolingbrook (IL): 0 pts, 0 threes; 2026-12-21 Sage Hill (CA): 0 pts, 0 threes; 2026-12-22 JSerra (CA): 4 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/paris-ifill/ |
| Lissy Lyons | 2026-27 | 5 games, 26 points; 5.2 ppg | 2026-12-13 Immaculate Heart: 2 pts, 0 reb, 2 ast, 4 stl, 1 blk, 0 threes; 2026-12-18 Evergreen (WA): 5 pts, 1 reb, 0 ast, 2 stl, 0 blk, 0 threes; 2026-12-19 Bolingbrook (IL): 13 pts, 0 threes; 2026-12-21 Sage Hill (CA): 4 pts, 0 threes; 2026-12-22 JSerra (CA): 2 pts, 0 threes | https://njrecordbook.com/girls-basketball/st-john-vianney/elisabeth-lyons/ |
| Lissy Lyons | 2025-26 | 30 games, 117 points; 3.9 ppg, 2.0 rpg, 0.9 apg, 0.9 spg, 0.1 bpg | 2025-12-28 Bayside (FL): 9 pts, 3 threes; 2026-01-13 Manasquan: 8 pts; 2026-01-27 Rumson-Fair Haven: 7 pts; 2026-01-30 Manasquan: 6 pts; 2026-02-17 Manasquan: 6 pts | https://shoresportsinsider.com/njsiaa-south-jersey-non-public-a-championship-preview-1-vs-2/ game stories linked in the log |
| Lissy Lyons | 2024-25 | 28 games, 91 points; 3.3 ppg, 1.8 rpg, 0.6 apg, 0.9 spg, 0.3 bpg | 2025-01-07 Rumson-Fair Haven: 10 pts; 2025-01-14 Holmdel: 14 pts; 2025-01-23 Rumson-Fair Haven: 12 pts | game stories linked in the log |
| Lissy Lyons | 2023-24 | 16 games, 39 points; 2.4 ppg, 0.9 rpg, 0.2 apg, 0.4 spg, 0.1 bpg |  | https://njrecordbook.com/girls-basketball/2023-2024/st-john-vianney/ |
| Ellie Majewski | 2025-26 (varsity (Union Catholic)) | 16.5 ppg |  | https://shoresportsinsider.com/shore-sports-insider-2026-27-girls-basketball-preseason-top-10/ |

**Varsity totals at SJV through Dec. 22, 2026**, added up from the season lines

| Player | Games | Points |
|---|---|---|
| Tatum Sharpe | 79 | 328 |
| Lissy Lyons | 79 | 273 |
| Antonia Jackson | 60 | 267 |
| Gianna Sano | 47 | 241 |
| Brynn Utter | 60 | 115 |
| Avery Barth | 40 | 91 |
| Brooke Sofilkanich | 29 | 70 |
| Ellie Majewski | 5 | 48 |
| Gabriella Castellanos | 26 | 17 |
| Cecilia Valente | 5 | 13 |
| Addison Bogan | 35 | 11 |
| Paris Ifill | 4 | 4 |
| Jett Pratcher | 2 | 2 |

**Schedule**

| Date | Time | Opponent | Site | Venue | Result | Event | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-13 | 17:30 | Immaculate Heart | neutral | Rutgers Prep, Somerset | W 55-47 | NJBCA Tip-Off Classic |  |
| 2026-12-18 | 19:00 | Evergreen (WA) | neutral | Arizona Athletic Grounds | W 60-46 | Nike Tournament of Champions, Joe Smith Division (Arizona) | Eastern time |
| 2026-12-19 | 17:00 | Bolingbrook (IL) | neutral | Arizona Athletic Grounds | W 52-23 | Nike Tournament of Champions, Joe Smith Division (Arizona), quarterfinal | Eastern time |
| 2026-12-21 | 14:00 | Sage Hill (CA) | neutral | Arizona Athletic Grounds | L 45-51 | Nike Tournament of Champions, Joe Smith Division (Arizona), semifinal | Eastern time |
| 2026-12-22 | 10:30 | JSerra (CA) | neutral | Arizona Athletic Grounds | W 61-36 | Nike Tournament of Champions, Joe Smith Division (Arizona), third place game | Eastern time |
| 2026-12-26 | 13:00 | Franklin | neutral | Kennedy High School, Paterson |  | Holiday Hoopfest |  |
| 2026-12-28 | 18:00 | DePaul Catholic | neutral | Kennedy High School, Paterson |  | Holiday Hoopfest |  |
| 2026-12-31 | 11:00 | Northern Valley at Demarest | away |  |  |  |  |
| 2027-01-04 | 18:45 | Howell | home |  |  |  |  |
| 2027-01-07 | 17:30 | Rumson-Fair Haven | home |  |  |  |  |
| 2027-01-09 | 14:30 | Hudson Catholic | neutral | Weequahic High School |  | Garden State New Year's Ball | The NJ Record Book and MaxPreps list Saturday, Jan. 9. Shore Sports Insider lists Friday, Jan. 8. Confirm |
| 2027-01-10 | 14:00 | Morris Catholic | away |  |  |  |  |
| 2027-01-12 | 17:15 | Trinity Hall | away |  |  |  | MaxPreps lists this one at home; two other schedules say away |
| 2027-01-15 | 18:30 | Manasquan | away |  |  |  |  |
| 2027-01-19 | 17:30 | Red Bank Catholic | away |  |  |  |  |
| 2027-01-21 | 16:00 | Howell | away |  |  |  | MaxPreps lists 3:45 |
| 2027-01-22 | 18:00 | Rutgers Prep | away |  |  | More Than a Highlight Showcase |  |
| 2027-01-24 | 15:00 | Bishop Eustace | neutral | Gauchos Gym, Bronx, NY |  | The Mecca Showcase |  |
| 2027-01-25 | 17:30 | Rumson-Fair Haven | away |  |  |  | One game, two dates in print: the NJ Record Book and MaxPreps list both Jan. 25 at 5:30 and Jan. 26 with no time; Shore Sports Insider lists Jan. 26. Confirm |
| 2027-01-29 | 17:30 | Trinity Hall | home |  |  |  | MaxPreps lists this one away; two other schedules say home |
| 2027-02-01 | 18:45 | Manasquan | home |  |  |  |  |
| 2027-02-04 | 17:30 | Red Bank Catholic | home |  |  |  |  |

**Division standings, overall records**

| Team | Record |
|---|---|
| St. John Vianney | 4-1 |
| Howell | 2-1 |
| Manasquan | 4-2 |
| Red Bank Catholic | 3-3 |
| Trinity Hall | 1-2 |
| Rumson-Fair Haven | 0-3 |

Source: https://shoresportsinsider.com/shore-conference-girls-basketball-2026-27-division-standings/

---

## 9. Last season and the title seasons

**2025-26: 26-4, 9-1 in the league.** Class A North co-champions, Shore Conference Tournament finalist, South Non-Public A finalist, The Throne champions. No. 2 in the final Shore Sports Insider top 10, No. 10 in the country in the final Sports Illustrated rankings. Points 1921 to 1188. The scores below add up to the record.

| Date | Opponent | Result | Event |
|---|---|---|---|
| 2025-12-20 | Arts | W 76-45 |  |
| 2025-12-21 | Potomac (VA) | W 81-51 |  |
| 2025-12-28 | Bayside (FL) | W 65-23 |  |
| 2025-12-30 | Prosser (WA) | W 77-55 |  |
| 2025-12-31 | Cherokee (GA) | W 55-47 |  |
| 2026-01-04 | St. John's (DC) | W 53-51 |  |
| 2026-01-06 | Red Bank Catholic | L 51-62 | Class A North |
| 2026-01-08 | Rumson-Fair Haven | W 65-17 | Class A North |
| 2026-01-10 | Xaverian (NY) | W 79-39 |  |
| 2026-01-12 | Trinity Hall | W 56-30 |  |
| 2026-01-13 | Manasquan | W 71-45 | Class A North |
| 2026-01-15 | St. Rose | W 59-22 | Class A North |
| 2026-01-17 | Ontario Christian (CA) | L 70-78 |  |
| 2026-01-20 | Red Bank | W 72-31 | Class A North |
| 2026-01-22 | Red Bank Catholic | W 61-52 | Class A North |
| 2026-01-24 | Bishop Eustace | W 68-36 |  |
| 2026-01-27 | Rumson-Fair Haven | W 67-34 | Class A North |
| 2026-01-30 | Manasquan | W 54-28 | Class A North |
| 2026-01-31 | Morris Catholic | W 53-40 |  |
| 2026-02-03 | St. Rose | W 58-26 | Class A North |
| 2026-02-06 | Red Bank | W 79-42 | Class A North |
| 2026-02-07 | Thrive Charter | W 71-26 |  |
| 2026-02-12 | Shore Regional | W 79-33 | Shore Conference Tournament |
| 2026-02-14 | Trinity Hall | W 64-35 | Shore Conference Tournament quarterfinal |
| 2026-02-17 | Manasquan | W 46-41 | Shore Conference Tournament semifinal |
| 2026-02-20 | Red Bank Catholic | L 49-53 | Shore Conference Tournament final |
| 2026-02-26 | Donovan Catholic | W 67-16 | South Non-Public A |
| 2026-03-02 | Bishop Eustace | W 73-22 | South Non-Public A quarterfinal |
| 2026-03-05 | Paul VI | W 63-54 | South Non-Public A semifinal |
| 2026-03-09 | Red Bank Catholic | L 39-54 | South Non-Public A final |

**The Throne, March 19 to 21, 2026, American Dream, East Rutherford**

| Round | Result |
|---|---|
| 2026-03-19 | W 63-53 Tualatin (OR) Sports Illustrated calls this team Rose City |
| 2026-03-20 | W 60-58 Etiwanda (CA) Taylor Sofilkanich won it on a layup from Stella Lockhart |
| 2026-03-21 | W 71-68 (2 OT) Long Island Lutheran (NY) Lockhart 18 points, 13 rebounds, 6 assists; Kocis 18 points; Sofilkanich 15 points, 11 rebounds, 9 blocks |

Sources: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/25-26/schedule/, https://shoresportsinsider.com/2025-26-shore-sports-insider-girls-basketball-all-shore-teams/, https://hoopsreview.net/articles/thethrone2026, https://www.si.com/high-school/girls-basketball/final-2025-26-top-25-girls-high-school-basketball-national-rankings-01knfrbg7wc9

**2024-25**: 22-7. 29 games in data.json.  Source: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/24-25/schedule/, https://shoresportsinsider.com/ scoreboards

**2021-22, last Tournament of Champions title**: 32-1. 33 games in data.json. All 33 games. The win over Blair on Jan. 30, 2022 was missing from MaxPreps. Source: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/21-22/schedule/, https://943thepoint.com/girls-basketball-the-best-ever-st-john-vianney-completes-historically-dominant-season-with-tournament-of-champions-crown/, https://web.archive.org/web/20220227205311/https://shoresportsnetwork.com/girls-basketball-st-john-vianney-captures-15th-shore-conference-tournament-title/, https://njrecordbook.com/girls-basketball/2021-2022/st-john-vianney/

**2015-16, Tournament of Champions title**: 31-1. 32 games in data.json. Three small differences in the NJ Record Book: Raritan 50-19 on Feb. 16, Red Bank Catholic 59-33 on March 7, and the Lenape game on March 18 instead of March 19. Source: https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/15-16/schedule/

---

## 10. Moments

| When | Moment | What happened | Source |
|---|---|---|---|
| 1990 | The first ones | A 59-48 win over Toms River East gave SJV its first Shore title, and the first of six straight state titles followed. | https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf |
| 1991 | Champions of everybody | SJV beat Ridgewood 61-35 for its first Tournament of Champions. Audrey Gomez left with 2,234 points, still the school record. | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://www.sjvhsathletics.com/1969-2026/ |
| 1993 | Second crown | A 57-43 win over West Side brought the Tournament of Champions back. Sophomore Dawn Werner was on the team. | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://lancerspoint.sjvhs.com/sports-2/sports/2016/02/22/a-coachs-tale/ |
| 1995 | Six in a row | SJV got past Notre Dame by a point, 64-63, then beat West Milford 68-36. It was the sixth straight state title, still the longest run by any girls program in New Jersey. | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf |
| 1997 | Same rival, two trophies | SJV beat Red Bank Catholic in the Shore final and again in the Tournament of Champions semifinals, then Piscataway 53-47 for the title. | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/ |
| 1999 | Mendham, one year later | West Morris Mendham had knocked SJV out in overtime in 1998. In 1999 SJV beat Mendham 62-53 in the final. | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf |
| 2002-02-22 | Marlboro, the second time | No. 1 Marlboro had won 45-43 three weeks earlier. In the Shore final at Brookdale, Cheri Wittlieb scored 18 and sealed it with two free throws 25 seconds from the end, 39-36. | https://web.archive.org/web/20240710141243/https://archive.centraljersey.com/2002/02/27/round-two-goes-to-sjv-as-lancers-claim-sct-title-3/, https://web.archive.org/web/20240709193204/https://archive.centraljersey.com/2002/02/06/marlboro-edges-sjv-in-no-1-vs-no-2-showdown-3/ |
| 2003-03 | Ending 25-0 | Red Bank Catholic was unbeaten. SJV won the South final 47-32, then took the state title 54-46 over Immaculata behind 21 from Shantel Brown. | https://web.archive.org/web/20240710090415/https://archive.centraljersey.com/2003/03/13/lancers-enjoy-reversal-of-fortunes-against-rbc/, https://web.archive.org/web/20240710141241/https://archive.centraljersey.com/2003/03/19/lady-lancers-prove-to-be-champions-once-again-3/ |
| 2005-03 | Knocking off the top seed | SJV beat top seeded Absegami 61-51 in the Tournament of Champions semifinals, a week after Shantel Brown scored 22 in the state final. | https://web.archive.org/web/20240710184854/https://archive.centraljersey.com/2005/03/29/woodrow-wilson-spoils-sjvs-bid-for-sixth-toc-5/, https://web.archive.org/web/20240710184930/https://archive.centraljersey.com/2005/03/22/sjv-proves-the-best-offense-is-dominant-defense-3/, https://web.archive.org/web/20240710184653/https://archive.centraljersey.com/2005/03/15/title-count-rises-for-lady-lancers-and-colts/ |
| 2008-03 | Three seconds left | Missy Repoli tied the state final with a three in the last half minute. Then Katelyn Linney hit two free throws with under three seconds to play. SJV 59, unbeaten Morris Catholic 57. | https://web.archive.org/web/2020/https://archive.centraljersey.com/?p=275675, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf, https://web.archive.org/web/20240710184824/https://archive.centraljersey.com/2008/03/12/vianney-girls-basketball-qualifies-for-toc/ |
| 2009-03-23 | Ten years later | SJV beat Colts Neck 56-44 in front of more than 6,000 people at the Izod Center for its sixth Tournament of Champions, its first under Karpell. Katelyn Linney scored 23. | https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://web.archive.org/web/20240710142042/https://archive.centraljersey.com/2009/03/26/lancers-back-atop-new-jersey-hoops/ |
| 2010-03 | Twenty-one to nothing | SJV led Immaculate Heart 21-0 after one quarter of the state final and won 53-39, the third state title in a row. | https://web.archive.org/web/20240710085601/https://archive.centraljersey.com/2010/03/17/lancers-win-state-title-toc-next-for-sjv-girls/ |
| 2013-01-27 | One hundred and six | Three overtimes, 106-100 over Ossining of New York. Lyndsay Rowe scored 37, the most by an SJV player in the years the NJ Record Book covers. | https://wagnerathletics.com/sports/womens-basketball/roster/lyndsay--rowe/6481, https://njrecordbook.com/girls-basketball/game-records/?school=St.+John+Vianney&stat=points |
| 2016-02-27 | The Shore drought ends | A 59-48 win over Manasquan was the first Shore title in 11 years. | https://web.archive.org/web/20160301001406/https://shoresportsnetwork.com/girls-basketball-dawn-karpell-adds-sct-championship-to-decade-of-exellence/ |
| 2016-03-21 | Double overtime in Trenton | Kelly Campbell had 23 points, 11 rebounds and 6 assists as SJV beat Manasquan for the fourth time that season, 65-58, to finish 31-1. | https://patch.com/new-jersey/holmdel-hazlet/saint-john-vianney-beats-manasquan-2-ots-tournament-champions-crown-0 |
| 2018-02-20 | Bellamy at the buzzer | Down 37-36 with under 10 seconds left, Rahmena Henderson found Brelynn Bellamy in the right corner for a three at the buzzer. SJV 39, St. Rose 37, in the Shore semifinals. | https://patch.com/new-jersey/holmdel-hazlet/brelynn-bellamys-buzzer-beating-three-pointer-stuns-st-rose, https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/17-18/schedule/ |
| 2020-02-29 | No seniors, no problem | With no seniors on the roster, SJV beat Manchester 57-50 for the Shore title. Sophomore Madison St. Rose had 23 points, 7 rebounds and 5 steals. | https://patch.com/new-jersey/holmdel-hazlet/fourth-times-charm-sjv-wins-fist-sct-title-2016 |
| 2021-03 | Perfect | The shortened 2020-21 season ended 14-0, No. 1 in New Jersey and No. 8 in the country on MaxPreps. | https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/20-21/schedule/, https://web.archive.org/web/20210318184219/https://shoresportsnetwork.com/girls-basketball-2021-all-shore-teams/ |
| 2022-02-20 | Fifty-one in a row | From Feb. 4, 2020 to Feb. 19, 2022 nobody beat SJV: 51 straight wins over parts of three seasons. Sidwell Friends of Washington, DC ended it. SJV then won its next eight for the last Tournament of Champions. | https://njrecordbook.com/girls-basketball/2019-2020/st-john-vianney/, https://njrecordbook.com/girls-basketball/2020-2021/st-john-vianney/, https://njrecordbook.com/girls-basketball/2021-2022/st-john-vianney/ |
| 2022-03-20 | The last champions | SJV beat Rutgers Prep 72-52 in the last Tournament of Champions ever played. No New Jersey team came within 16 points all year. | https://943thepoint.com/girls-basketball-the-best-ever-st-john-vianney-completes-historically-dominant-season-with-tournament-of-champions-crown/ |
| 2023-01-13 | Beating No. 1 | SJV beat Long Island Lutheran, the top ranked team in the country, 59-48. | https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/ |
| 2023-02-12 | Five hundred | A Shore Conference Tournament win over Holmdel was the 500th of Dawn Karpell's career. | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/ |
| 2023-03 | Brooks at the horn | Zoe Brooks scored 33 and hit the winner at the buzzer to beat Paul VI 63-61 for the South title. | https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf |
| 2024-01-11 | Sixty-three straight | Manasquan won 46-40, the first Shore Conference loss for SJV in 63 games and almost five years. | https://web.archive.org/web/20240226003641/https://shoresportsnetwork.com/girls-basketball-shore-shakeup-no-3-manasquan-shocks-no-1-st-john-vianney/ |
| 2024-02-18 | Thirty-three was enough | SJV beat Manasquan 33-27 in the lowest scoring Shore final since the tournament began in 1972. Julia Karpell had 14 points. It was the 17th Shore title. | https://trentonmonitor.com/2024/02/23/sct-finals-produce-first-title-for-st-rose-boys-while-st-john-vianney-girls-win-17th-crown/, https://sports.yahoo.com/expect-manasquan-st-john-vianney-101544234.html |
| 2025-04-01 | The East bench | Karpell coached the East in the McDonald's All American Game at Barclays Center. Her old coach, Nick Russo, and Zoe Pero sat beside her. | https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/ |
| 2026-01-22 | Answering back | Madison Kocis scored a career-high 27 as SJV beat No. 1 Red Bank Catholic 61-52. | https://shoresportsinsider.com/round-two-no-2-sjv-gets-measure-of-revenge-with-61-52-win-over-no-1-rbc/ |
| 2026-03-21 | The Throne | SJV beat Long Island Lutheran 71-68 in double overtime to win The Throne, a national tournament at American Dream. Stella Lockhart was the most valuable player. | https://www.si.com/high-school/girls-basketball/top-25-girls-high-school-basketball-national-rankings-march-23-2026-01kmbzc6fqt8, https://hoopsreview.net/articles/thethrone2026 |
| 2026-09-24 | A new floor | The rebuilt gym opened with a white floor, a new center court logo and a video scoreboard. The old floor dated to 1969. | https://lancerspoint.sjvhs.com/showcase/2026/10/14/saint-john-vianneys-new-gym/ |
| 2026-12-13 | A new group | With three 1,000 point scorers gone to college, SJV beat Immaculate Heart 55-47 in the opener. Tatum Sharpe had 14 and SJV won the fourth quarter 25-7. | https://shoresportsinsider.com/elite-sports-pt-shore-conference-girls-basketball-scoreboard-sunday-december-13/, https://shoresportsinsider.com/shore-sports-insider-2026-27-girls-basketball-week-1-top-10/ |

**Timeline**

| When | What |
|---|---|
| 1969 | St. John Vianney opens in Holmdel. |
| 1983 | Renee Kurowski finishes with 1,703 points. First division title on the banner. |
| 1989 | First Shore Conference Tournament final, the start of 14 in a row. |
| 1990 | First Shore title, first South title, first state title. |
| 1991 | First Tournament of Champions title. Audrey Gomez graduates with 2,234 points. |
| 1993 | Second Tournament of Champions title. |
| 1995 | Third Tournament of Champions title and sixth straight state title. Erica Gomez and Dawn Werner graduate. |
| 1997 | Fourth Tournament of Champions title. |
| 1999 | Fifth Tournament of Champions title and sixth straight Shore title, in Brad Hagensen's first season as head coach. |
| 2000 | Nick Russo comes back as head coach after two seasons away. |
| 2002 | Shore champions, 39-36 over Marlboro. Nick Russo's last season. Bob Ward takes over. |
| 2003 | State champions, 54-46 over Immaculata, after a South final win over unbeaten Red Bank Catholic. |
| 2004 | Shore champions. |
| 2005 | State and Shore champions; Tournament of Champions finalist. |
| 2005-06 | The one winter without a state or Shore tournament game. |
| 2006-07 | Dawn Karpell comes back as head coach. |
| 2008 to 2011 | Four straight state titles. |
| 2009 | Sixth Tournament of Champions title. |
| 2015 | State champions for the 16th time. |
| 2016 | 31-1. Shore, South, state and Tournament of Champions titles in one season. |
| 2020 | No. 1 in New Jersey at 28-1. The state final is never played. |
| 2021 | 14-0, and Karpell is Shore Coach of the Year. |
| 2022 | 32-1. The eighth and last Tournament of Champions title, the most by any girls program. |
| 2023 | South champions. The senior class finishes 105-3. |
| 2024 | The 17th Shore title, 33-27 over Manasquan. |
| 2026 | Three seniors pass 1,000 points. SJV wins The Throne. The new gym opens in September. |

---

## 11. Rivalries

No series record is published for any of these. Playoff meetings are the ones found, not a complete list. The since 2010-11 counts come from the full game lists.

**Red Bank Catholic** (The Monmouth County Catholic school rivalry). Since 2010-11: 18-11. Postseason meetings found: 18-9. 1995 Shore final W 61-55; 1996 Shore final W 53-47; 1997 Shore final W 59-45; 1997 Tournament of Champions semifinal W 55-44; 1999 Shore final W 56-52; 2000 Shore final L 56-62; 2001 Shore final L 39-44; 2002 South final L 39-42; 2003 South final W 47-32; 2004 South final L 35-44; 2005 South final W 51-39; 2008 South final W 61-47; 2011 South final W 48-35; 2012 State tournament W 43-42; 2013 State tournament L 56-58; 2014 South semifinal W 52-38; 2015 South semifinal W 61-36; 2016 South semifinal W 58-33; 2017 Shore semifinal W 54-48; 2017 South semifinal L 39-47; 2019 State tournament W 59-32; 2021 Shore postseason pod final W 61-34; 2023 Shore final W 58-52; 2023 South semifinal W 43-38; 2024 South semifinal L 51-59; 2026 Shore final L 49-53; 2026 South final L 39-54. Recent: Jan. 6, 2026 L 51-62; Jan. 22, 2026 W 61-52; Feb. 20, 2026 L 49-53; March 9, 2026 L 39-54. Next: Jan. 19, 2027 at Red Bank Catholic, 5:30 pm. Source: https://patch.com/new-jersey/holmdel-hazlet/saint-john-vianney-upends-red-bank-catholic-return-trip-shore-conference, https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/25-26/schedule/, https://web.archive.org/web/20240710032819/https://archive.centraljersey.com/2002/03/14/rbc-girls-overachieve-and-defend-their-sectional-title/, https://web.archive.org/web/20240710090415/https://archive.centraljersey.com/2003/03/13/lancers-enjoy-reversal-of-fortunes-against-rbc/, https://web.archive.org/web/20240710090931/https://archive.centraljersey.com/2004/03/11/st-john-vianney-girls-drop-their-rematch-with-red-bank-catholic/, https://njrecordbook.com/girls-basketball/2013-2014/st-john-vianney/, https://njrecordbook.com/girls-basketball/2014-2015/st-john-vianney/, https://njrecordbook.com/girls-basketball/2018-2019/st-john-vianney/, https://njrecordbook.com/girls-basketball/2020-2021/st-john-vianney/, https://njrecordbook.com/girls-basketball/2022-2023/st-john-vianney/, https://njrecordbook.com/girls-basketball/2023-2024/st-john-vianney/

**Manasquan** (Shore finals in 2016, 2018, 2022 and 2024). Since 2010-11: 17-5. Postseason meetings found: 8-3. 2011 Shore quarterfinal W 60-50; 2014 Shore semifinal L 61-63 (OT); 2015 Shore semifinal L 48-53; 2016 Shore final W 59-48; 2016 Tournament of Champions final W 65-58 (2 OT); 2018 Shore final L 52-70; 2019 Shore semifinal W 53-51; 2021 Postseason semifinal W 64-47; 2022 Shore final W 62-46; 2024 Shore final W 33-27; 2026 Shore semifinal W 46-41. Recent: Jan. 13, 2026 W 71-45; Jan. 30, 2026 W 54-28; Feb. 17, 2026 W 46-41. Next: Jan. 15, 2027 at Manasquan, 6:30 pm. Source: https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://web.archive.org/web/20240423090147/https://shoresportsnetwork.com/girls-basketball-shore-conference-tournament-final-preview-and-prediction/, https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/25-26/schedule/, https://njrecordbook.com/girls-basketball/2010-2011/st-john-vianney/, https://njrecordbook.com/girls-basketball/2014-2015/st-john-vianney/

**St. Rose** (The Belmar series). Since 2010-11: 10-10. Postseason meetings found: 7-8. 1992 Shore final W 54-50; 1993 Shore final L 57-67; 2011 Shore semifinal W 40-21; 2012 South final L 33-34; 2012 Shore semifinal L 27-30; 2015 Tournament of Champions semifinal L 43-47; 2016 Shore semifinal W 59-54; 2017 Shore final L 31-56; 2018 Shore semifinal W 39-37; 2018 South semifinal L 43-47; 2019 South final L 54-61; 2020 Shore semifinal W 70-63; 2020 South final W 67-54; 2023 Shore semifinal W 83-40; 2025 Shore semifinal L 46-51. Recent: Dec. 22, 2024 W 54-48; Feb. 18, 2025 L 46-51; Jan. 15, 2026 W 59-22; Feb. 3, 2026 W 58-26. Next: not on the published schedule. Source: https://web.archive.org/web/20190724024854/https://shoresportsnetwork.com/girls-basketball-breaking-down-the-sct-final-manchester-vs-sjv/, https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-tofc-history.pdf, https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/25-26/schedule/, https://njrecordbook.com/girls-basketball/2010-2011/st-john-vianney/, https://njrecordbook.com/girls-basketball/2011-2012/st-john-vianney/, https://njrecordbook.com/girls-basketball/2022-2023/st-john-vianney/

**Immaculate Heart** (The state final opponent). Since 2010-11: 4-2. Postseason meetings found: 6-2. 1999 State final W ; 2009 State final W 77-46; 2010 State final W 53-39; 2014 State final L 43-45; 2015 State final W 50-46; 2016 State final W 72-31; 2022 State final W 74-36; 2023 State final L 55-65. Recent: Dec. 13, 2026 W 55-47. Next: not on the published schedule. Source: https://www.njsiaa.org/sites/default/files/documents/2020-11/2020-girls-basketball-history.pdf, https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/, https://shoresportsinsider.com/elite-sports-pt-shore-conference-girls-basketball-scoreboard-sunday-december-13/

---

## 12. Traditions

| What | Detail | Source |
|---|---|---|
| The poem | Before games the team reads a poem written by an alum, about the small girls in the stands who will want the uniform one day. A Hail Mary goes with it, and the Lord's Prayer comes after the game. | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/ |
| Two rules | Karpell has two rules: read the poem, and love and support your teammate. | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/ |
| Center court | In 2016 the student paper wrote that the staff prayed at center court at the same time before each game. | https://lancerspoint.sjvhs.com/sports-2/sports/2016/02/22/a-coachs-tale/ |
| The corner seat | Sister Bernadette Larson was at SJV games for five decades, and the school keeps her corner seat at home basketball games. The rebuilt gym carries her name. | https://www.flipsnack.com/AEA8BD88B7A/sister-bernadette-larson-msc-center-for-athletics-activities-cfbj4wln30, https://www.sjvhs.com/vianneyvision |

---

## 13. The business side

| Item | Found | Source |
|---|---|---|
| Camp or clinic | Girls Basketball Middle School Open Workouts, Grades 6 to 8, Sunday, Nov. 8, 2026, 10:30 to 12:00 and Wednesday, Nov. 11, 2026, 7:30 to 9:00, $25 donation to the Larson Center for Athletics and Events. Open workouts and a school tour. This year's dates have passed. | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/908/2026/11/03091904/Girls-Basketball-Middle-School-Clinic.png |
| Boosters | None found for girls basketball | |
| Sponsors | None found | |
| Tickets | Sold online by the school. No price printed | https://www.sjvhsathletics.com/ticketing/ |
| Livestream | The Watch Live page was empty | https://www.sjvhsathletics.com/ |
| Store | School wide spirit store, nothing for girls basketball | https://www.sjvhs.com/spirit-store |

---

## 14. Press and current web presence

**Headlines** (42, links only)

| Date | Outlet | Headline | Link |
|---|---|---|---|
| 2026-12-25 | NJ Record Book | St. John Vianney Girls Basketball 2026-27 | https://njrecordbook.com/girls-basketball/2026-2027/st-john-vianney/ |
| 2026-12-24 | Shore Sports Insider | Shore Sports Insider 2026-27 Girls Basketball Week 1 Top 10 | https://shoresportsinsider.com/shore-sports-insider-2026-27-girls-basketball-week-1-top-10/ |
| 2026-12-12 | Shore Sports Insider | Shore Sports Insider 2026-27 Girls Basketball Preseason Top 10 | https://shoresportsinsider.com/shore-sports-insider-2026-27-girls-basketball-preseason-top-10/ |
| 2026-10-14 | Lancer's Point (student newspaper) | Saint John Vianney's New Gym | https://lancerspoint.sjvhs.com/showcase/2026/10/14/saint-john-vianneys-new-gym/ |
| 2026-03-31 | NJSIAA | Six special individuals are inducted into NJSIAA Hall of Fame | https://www.njsiaa.org/sites/default/files/documents/2026-03/njsiaa-hof-2026.pdf |
| 2026-03-25 | Hoops Review | Grading The Throne 2026: You Get a 'B'; Aim for an 'A' Next Year! | https://hoopsreview.net/articles/thethrone2026 |
| 2026-03-23 | Sports Illustrated | Top 25 Girls High School Basketball National Rankings, March 23, 2026 | https://www.si.com/high-school/girls-basketball/top-25-girls-high-school-basketball-national-rankings-march-23-2026-01kmbzc6fqt8 |
| 2026-03-23 | Shore Sports Insider | 2025-26 Shore Sports Insider Girls Basketball All-Shore Teams | https://shoresportsinsider.com/2025-26-shore-sports-insider-girls-basketball-all-shore-teams/ |
| 2026-03-10 | Shore Sports Insider | No-Doubt No. 1: Red Bank Catholic Overpowers SJV to Win Sectional Title | https://shoresportsinsider.com/no-doubt-no-1-red-bank-catholic-overpowers-sjv-to-win-sectional-title/ |
| 2026-02-20 | Shore Sports Insider | Back-to-Back: RBC defeats SJV to win second straight SCT Championship | https://shoresportsinsider.com/back-to-back-rbc-defeats-sjv-to-win-second-straight-sct-championship/ |
| 2026-02-18 | Shore Sports Insider | The Trilogy is Set: RBC and SJV advance to Shore Conference Tournament Final | https://shoresportsinsider.com/the-trilogy-is-set-rbc-and-sjv-advance-to-shore-conference-tournament-final/ |
| 2026-01-23 | Shore Sports Insider | Round Two: No. 2 SJV gets measure of revenge with 61-52 win over No. 1 RBC | https://shoresportsinsider.com/round-two-no-2-sjv-gets-measure-of-revenge-with-61-52-win-over-no-1-rbc/ |
| 2025-02-19 | Shore Sports Insider | End of an Era: St. Rose ends St. John Vianney's 5 Year Run in the SCT to advance into the Finals | https://shoresportsinsider.com/end-of-an-era-st-rose-ends-st-john-vianneys-5-year-run-in-the-sct-to-advance-into-the-finals/ |
| 2025-01-31 | Trenton Monitor | SJV's Karpell named East head coach for prestigious McDonald's All-American Game | https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/ |
| 2024-02-23 | Trenton Monitor | SCT finals produce first title for St. Rose boys while St. John Vianney girls win 17th crown | https://trentonmonitor.com/2024/02/23/sct-finals-produce-first-title-for-st-rose-boys-while-st-john-vianney-girls-win-17th-crown/ |
| 2024-02-18 | Asbury Park Press (on Yahoo Sports) | St. John Vianney takes girls basketball Shore title in lowest-scoring final in tourney history | https://sports.yahoo.com/expect-manasquan-st-john-vianney-101544234.html |
| 2023-03-07 | Trenton Monitor | Loss in state final can't diminish careers of SJV girls basketball seniors | https://trentonmonitor.com/2023/03/07/loss-in-state-final-cant-diminish-careers-of-sjv-g/ |
| 2023-02-21 | 94.3 The Point | Vianney Endures: Short-handed SJV Wins 4th Straight Shore Title | https://943thepoint.com/ixp/380/p/girls-basketball-shorthanded-st-john-vianney-tops-rbc-for-4th-straight-shore-conference-title/ |
| 2023-02-17 | Trenton Monitor | Karpell's contribution to SJV means more than just 500 wins | https://trentonmonitor.com/2023/02/17/karpells-contribution-to-sjv-means-more-than-just/ |
| 2022-03-20 | 94.3 The Point | The Best Ever: St. John Vianney Completes Dominant Season | https://943thepoint.com/girls-basketball-the-best-ever-st-john-vianney-completes-historically-dominant-season-with-tournament-of-champions-crown/ |
| 2022-03-19 | Asbury Park Press (on Yahoo Sports) | St. John Vianney girls basketball looks to cap off near-perfect season with TOC title | https://sports.yahoo.com/st-john-vianney-girls-basketball-010059863.html |
| 2020-03-02 | Patch | Fourth Times The Charm - SJV Wins First SCT Title Since 2016 | https://patch.com/new-jersey/holmdel-hazlet/fourth-times-charm-sjv-wins-fist-sct-title-2016 |
| 2018-02-21 | Patch | Brelynn Bellamy's Buzzer-Beating Three-Pointer Stuns St. Rose | https://patch.com/new-jersey/holmdel-hazlet/brelynn-bellamys-buzzer-beating-three-pointer-stuns-st-rose |
| 2017-02-21 | Patch | Saint John Vianney Upends Red Bank Catholic For Return Trip To Shore Conference Tournament Final | https://patch.com/new-jersey/holmdel-hazlet/saint-john-vianney-upends-red-bank-catholic-return-trip-shore-conference |
| 2016-03-23 | Patch | Saint John Vianney Beats Manasquan In 2 OT's For Tournament of Champions Crown | https://patch.com/new-jersey/holmdel-hazlet/saint-john-vianney-beats-manasquan-2-ots-tournament-champions-crown-0 |
| 2013-12-27 | Patch | Lakewood's Randy Holmes And Saint John Vianney's Dawn Karpell Are Born Leaders | https://patch.com/new-jersey/holmdel-hazlet/lakewoods-randy-holmes-and-saint-john-vianneys-dawn-karpell-are-born-leaders_f8c190a6 |
| 2010-06-16 | Central Jersey newspapers (archived copy) | Lancers' 'special season' brings state crown | https://web.archive.org/web/20240710072135/https://archive.centraljersey.com/2010/06/16/lancers-special-season-brings-state-crown/ |
| 2010-03-31 | Central Jersey newspapers (archived copy) | Neptune 'D' thwarts SJV in state title game | https://web.archive.org/web/20240710085938/https://archive.centraljersey.com/2010/03/31/neptune-d-thwarts-sjv-in-state-title-game/ |
| 2010-03-17 | Central Jersey newspapers (archived copy) | Lancers win state title; TOC next for SJV girls | https://web.archive.org/web/20240710085601/https://archive.centraljersey.com/2010/03/17/lancers-win-state-title-toc-next-for-sjv-girls/ |
| 2009-04-01 | Central Jersey newspapers (archived copy) | SJV defense corrals Cougars in state final | https://web.archive.org/web/20240710124839/https://archive.centraljersey.com/2009/04/01/sjv-defense-corrals-cougars-in-state-final/ |
| 2009-03-26 | Central Jersey newspapers (archived copy) | Lancers back atop New Jersey hoops | https://web.archive.org/web/20240710142042/https://archive.centraljersey.com/2009/03/26/lancers-back-atop-new-jersey-hoops/ |
| 2008-03-12 | Central Jersey newspapers (archived copy) | Vianney girls basketball qualifies for TOC | https://web.archive.org/web/20240710184824/https://archive.centraljersey.com/2008/03/12/vianney-girls-basketball-qualifies-for-toc/ |
| 2007-03-07 | Central Jersey newspapers (archived copy) | SJV's Apo wins Kerwin Award as Shore's top basketball player | https://web.archive.org/web/20240710071916/https://archive.centraljersey.com/2007/03/07/sjvs-apo-wins-kerwin-award-as-shores-top-basketball-player-2/ |
| 2006-12-20 | Central Jersey newspapers (archived copy) | Karpell hopes to bring glory back to SJV | https://web.archive.org/web/20240710180901/https://archive.centraljersey.com/2006/12/20/karpell-hopes-to-bring-glory-back-to-sjv-2/ |
| 2005-03-29 | Central Jersey newspapers (archived copy) | Woodrow Wilson spoils SJV's bid for sixth TOC | https://web.archive.org/web/20240710184854/https://archive.centraljersey.com/2005/03/29/woodrow-wilson-spoils-sjvs-bid-for-sixth-toc-5/ |
| 2005-03-22 | Central Jersey newspapers (archived copy) | SJV proves the best offense is dominant defense | https://web.archive.org/web/20240710184930/https://archive.centraljersey.com/2005/03/22/sjv-proves-the-best-offense-is-dominant-defense-3/ |
| 2005-03-15 | Central Jersey newspapers (archived copy) | Title count rises for Lady Lancers and Colts | https://web.archive.org/web/20240710184653/https://archive.centraljersey.com/2005/03/15/title-count-rises-for-lady-lancers-and-colts/ |
| 2004-03-11 | Central Jersey newspapers (archived copy) | St. John Vianney girls drop their rematch with Red Bank Catholic | https://web.archive.org/web/20240710090931/https://archive.centraljersey.com/2004/03/11/st-john-vianney-girls-drop-their-rematch-with-red-bank-catholic/ |
| 2003-03-19 | Central Jersey newspapers (archived copy) | Lady Lancers prove to be champions once again | https://web.archive.org/web/20240710141241/https://archive.centraljersey.com/2003/03/19/lady-lancers-prove-to-be-champions-once-again-3/ |
| 2003-03-13 | Central Jersey newspapers (archived copy) | Lancers enjoy reversal of fortunes against RBC | https://web.archive.org/web/20240710090415/https://archive.centraljersey.com/2003/03/13/lancers-enjoy-reversal-of-fortunes-against-rbc/ |
| 2002-02-27 | Central Jersey newspapers (archived copy) | Round Two goes to SJV as Lancers claim SCT title | https://web.archive.org/web/20240710141243/https://archive.centraljersey.com/2002/02/27/round-two-goes-to-sjv-as-lancers-claim-sct-title-3/ |
| 2000-12-13 | Central Jersey newspapers (archived copy) | Russo's return provides spark for Lady Lancers. Coach looks to bring glory days back to | https://web.archive.org/web/20240710025405/https://archive.centraljersey.com/2000/12/13/russos-return-provides-spark-for-lady-lancers-coach-looks-to-bring-glory-days-back-to/ |

**What is weak, checked today**

- https://www.sjvhs.com/athletics/girls-basketball is addressed as the girls basketball page but shows a general all sports page. On Dec. 25, 2026 the word basketball was on it once and the coach's name was not.
- On sjvhsathletics.com the two girls basketball game posts (Feb. 10, 2026) have no text, there is no story about the program, and Watch Live is empty.
- The title history and the 1,000 point list exist only as small pictures of banners mixed in with every other sport. A search engine cannot read them, and the years differ from the program's own flyer.
- The Throne title, the best win of 2026, was not found on either school site.

---

## 15. Conflicts

| Item | One source | Another | What data.json does |
|---|---|---|---|
| State titles | 18: NJSIAA year by year list | 17: NJSIAA all time table, Wikipedia, program flyer. 20: school banner, which adds 2020 and 2021 | 18 used, years listed |
| South titles | 21: NJSIAA, banner | 20: program flyer | 21 used |
| Shore titles | 17: Shore Sports Insider, Trenton Monitor | 18: banner and flyer, which add 2021 | 17 used |
| Tournament of Champions titles | 8: NJSIAA, banner, flyer | 7: Wikipedia and the lead sheet | 8 used |
| Years ranked No. 1 in New Jersey | 11: banner | 10: flyer | 11 listed, flagged |
| Shore titles in a row in 2024 | fifth straight: Trenton Monitor (counts 2021) | fourth straight: Yahoo (does not) | left out |
| 2026-27 record | 4-1: Shore Sports Insider | 3-1: MaxPreps, missing the Evergreen win | 4-1 used |
| JSerra, Dec. 22, 2026 | 61-36: Shore Sports Insider | 51-36: the team schedule page on the same site, likely a misprint | 61-36 used |
| Trinity Hall and Howell dates and times | Shore Sports Insider: Trinity Hall away Jan. 12 and home Jan. 29; Howell 4:00 on Jan. 21 | MaxPreps: Trinity Hall the other way round; Howell 3:45 | see notes in the schedule; confirm with the school |
| 2025-26 record | 26-4: MaxPreps and the game by game list | 29-4: Sports Illustrated, which counts The Throne | 26-4 used |
| The Throne, first opponent | Tualatin (OR): Hoops Review | Rose City (OR): Sports Illustrated | Tualatin used |
| 2024-25 record | 22-7: Shore Sports Insider and the game list | 15-7: MaxPreps, missing games | 22-7 used |
| 2023-24 record | 22-8: NJ Record Book, all 30 games | 21-7: MaxPreps, missing games. The first pass worked out 22-7 | 22-8 used |
| 2022-23 record | 31-1: Trenton Monitor | 32-1: MaxPreps, which lists one game twice | 31-1 used |
| 2021-22 record | 32-1: 94.3 The Point | 31-1: MaxPreps, missing the Jan. 30, 2022 win over Blair | 32-1 used |
| 2014-15 record | 26-4: MaxPreps and Shore Sports Network | 24-5: student paper | 26-4 used |
| 2012-13 record | 18-11: Patch, and the NJ Record Book game by game | 18-12: MaxPreps, which lists a game twice | 18-11 used |
| 2008-09 record | 31-2: two stories of March and April 2009; the 113-15 mark of the class of 2011 agrees | 31-3: MaxPreps, with a 25-33 loss to Howell that may be a scrimmage | 31-2 used |
| 2006-07 record | 20-6 and 10-2: Central Jersey stories of March 2007 and Jan. 2008 | 19-6 and 9-2: MaxPreps | 20-6, marked disputed |
| 1999-00 record | 19-7: stories of Dec. 2000 and Jan. 10, 2001 | 18-7: story of Jan. 3, 2001 | 19-7, marked disputed |
| Audrey Gomez career points | 2,234: school banner | 2,231: NJSIAA Hall of Fame | 2,234 used, noted |
| Nick Russo at SJV | ten seasons and nine state titles: Dec. 2000 story | Bill Bulman was coach in 1990 and 1991: NJSIAA | Bulman for 1990 and 1991; Russo from 1994-95; 1991-92 to 1993-94 left blank |
| Winning streak ended in the 2023 state final | 38: Trenton Monitor | 39: counted from the full game list | 38 as published, marked disputed |
| 2014-15 league record | 11-1: MaxPreps | 11-2: NJ Record Book | 11-1 used |
| 2015-16 details | Raritan 51-19, Red Bank Catholic 58-33, Lenape on March 19: MaxPreps | 50-19, 59-33, March 18: NJ Record Book | both kept in their own lists |
| Gym name | Center for Athletics & Activities: wall sign, brochure | Center for Athletics & Events: athletics page, clinic flyer | Activities used |
| Hudson Catholic date | Jan. 9, 2027: NJ Record Book, MaxPreps | Jan. 8: Shore Sports Insider | Jan. 9, marked disputed |
| Second Rumson-Fair Haven game | Jan. 25 at 5:30: NJ Record Book, MaxPreps, which also list Jan. 26 | Jan. 26: Shore Sports Insider | Jan. 25, marked disputed |
| Kelly Campbell career points | 1,464: banner | 1,231: NJ Record Book, which is missing games | 1,464 used |
| 2017 Shore final | 31-56: Shore Sports Network list | 31-54: MaxPreps | 31-56 used |
| Karpell at SJV through March 2021 | 366-61: Shore Sports Network | MaxPreps losses add to 65 | 366-61 quoted with its date |
| Erica Gomez career points | 1,548: banner | 1,550: UCLA bio | 1,548 used |
| Ashley Sofilkanich, first college | Bucknell: college roster | Stonehill: Trenton Monitor | Bucknell used |
| All sports title count on the school site | 422 | 456 on another school page | not used |
| Heights and classes | school roster graphic | Shore Sports Insider differs for some | school used for class and number |
| Gianna Sano, 2026-27 average | just under 10: Shore Sports Insider | 50 points in her five published games is exactly 10 | 10.0 used in playerStats; the NJ Record Book agrees |
| Taylor Sofilkanich national rank | No. 43 | No. 49 | left out |

---

## 16. Gaps

- Win and loss records for 1982-83 to 1998-99, 2001-02 and 2005-06. In 2001-02 SJV was 22-3 on Feb. 22 with the state tournament to play.
- No row at all for 1983-84 to 1987-88, or before 1982-83. Nothing was found for those winters.
- Coaches in the 1980s, 1991-92 to 1993-94, and 2005-06.
- Scores of the nine state finals and nine South finals of 1990 to 1999. The NJSIAA file names the opponent and not the score.
- The score of the 2003 Tournament of Champions win over Butler.
- An official record book beyond the 1,000 point list.
- Rebounds, assists, steals and blocks for three of the five games this season.
- The gym's capacity.
- Ticket prices, boosters, sponsors, livestream, a camp page.
- Team pictures of the champions. The only one is a selfie of the 2015-16 team; for the rest the school has banners online, not photos.
- The basketball logo as a file.

---

## 17. Photos

85 listed in photos.json: 56 alumni, 9 gym, 7 title, 4 history, 3 action, 3 logo, 2 team, 1 coach. Robots: 38 ok, 13 unknown (the Wix image host answers its robots file with a refusal), 34 blocked (do not fetch these, ask the coach or the player). The target of 60 is met only by counting college headshots; 56 of the rows are alumni, and 51 rows can be opened. Pictures of SJV girls basketball itself are still few. Every row of the first pass was checked again; three were removed.

**Best ones**

| Kind | What | Size | Robots | Address |
|---|---|---|---|---|
| team | St. John Vianney girls basketball: Twelve or so players in white St. John Vianney uniforms, arms crossed, smoke and light, in the old gym in front of the Tournament of Champions banner | 1500x1000 | ok | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/908/2026/05/GROUPS-131.png |
| action | Player No. 15 in black, not named: Reaching for a shot at the rim against the Huskies in the old gym, girls basketball title banners on the wall | 2000x1333 | ok | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/908/2026/05/SJVHS-483590-87780817.jpg |
| action | Players not named: Four SJV players in white laughing together after a game in Red Bank Catholic's gym, opponent in green behind them | 1179x1112 | ok | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/908/2026/05/IMG_1196.jpeg |
| coach | Dawn Karpell: School graphic: Congratulations Dawn Karpell, McDonald's All-American East Coach. Karpell holds a ball in team gear | 1266x1266 | unknown | https://static.wixstatic.com/media/7477d5_0ea920a03baa405c9025b562058a3629~mv2.jpg |
| gym | New SJV gym: Black wall pads with LANCERS in gold, new gym | 1536x1024 | ok | https://lancerspoint.sjvhs.com/wp-content/uploads/2026/10/lancersgym.png |
| logo | Saint John Vianney athletics: Black V with a gold outline and a gold ST. JOHN VIANNEY bar | 1080x1080 | ok | https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/908/2026/05/varsity_logo_16_3.png |
| alumni | Zoe Brooks: College roster headshot, NC State | 1599x2000 | ok | https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgopack.com%2Fimages%2F2026%2F9%2F21%2F35_Zoe_Brooks_20260918_MEDIADAY_Headshots-17_4deFC.png&width=1600&type=jpeg |
| alumni | Taylor Sofilkanich: College roster headshot, Duke | 1600x2000 | ok | https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2026%2F9%2F28%2FSolfinakich_Taylor.jpg&width=1600&type=jpeg |
| alumni | Madison St. Rose: College roster headshot, Notre Dame | 1231x1385 | ok | https://fightingirish.com/imgproxy/GMact3Od0dxgweoefbIG0PsMO1aJHe0GUlZahRzv-QY/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2ZpZ2h0aW5naXJpc2gtY29tLzIwMjYvMTAvMDgvb2VFWnFKbGZKUkFxemduZno0OE9HeWozazUyUnVSV0pDVEFNVzE2eS5qcGc.jpg |
| title | Championship wall in the old gym: The girls basketball banners: TOC Champions 2016, State Champions 2020 and State Champions 2021, each with the coaches and the players. A school Mass is in  | 2048x1365 | unknown | https://static.wixstatic.com/media/7477d5_a2f3c4cc228f40bba0d5f5f7c455d855~mv2.jpg |

**Ask the school for these first**

1. The picture of the team celebrating a win on the court, February 2016, in the student paper. It is the best celebration picture found and carries a student credit, Amanda Marzullo, so it is not in photos.json: https://lancerspoint.sjvhs.com/wp-content/uploads/2016/02/sjvgbb3.jpg
2. The old Lady Lancers pictures in the gym brochure: No. 42 on the cover, the game on page 2, No. 11 on page 8. Names, years and original files.
3. A straight picture of the championship wall with nobody in front of it, and a team picture for each of the eight Tournament of Champions winners.
4. The basketball logo as a file.

Left out because of a credit or because they are newspaper pictures: the student paper pictures credited to Dave Thorne and Amanda Marzullo, and one December 2015 press photo. The likely Dave Thorne picture of the 2016 team and the Wikipedia logo were in the first list and have been removed.

---

## 18. Signature ideas

1. **The poem.** Before every game the team reads a poem an alum wrote about the small girls in the stands who will one day want the uniform. Build the site around it: the current player in front, the little girl behind her. Ask the coach for permission to print a line.
2. **Last one standing.** New Jersey ended the Tournament of Champions in 2022. SJV won the last one and won the most of any girls program, eight. That record can never be broken. Eight gold plates in a row, the last one marked "the last ever".
3. **She is on the wall.** Dawn Werner, class of 1995, 1,142 points, is on the 1,000 point banner. She is now the head coach, and Missy Repoli, Zoe Pero and Sarah Karpell, all former players, sit on her bench. A coaches page that shows each one as a player first.
4. **The wall of 22.** The 1,000 point banner as real, searchable text: every name, year and total, from Renee Kurowski in 1983 to three seniors in one season in 2026, with where each one went to college.
5. **Four crowns, one team.** Shore, South, state, all of New Jersey. Six SJV teams won all four in one season: 1991, 1995, 1997, 1999, 2016 and 2022. A page that lets a visitor pick a year and see which of the four that team won.
6. **The new floor.** Opened Sept. 24, 2026, replacing the floor from 1969. The story was written by Tatum Sharpe, a senior and one of two returning starters. Open the site on that floor.
7. **Fifty-one in a row.** From Feb. 4, 2020 to Feb. 19, 2022 nobody beat SJV. The number was counted here from the full game lists and is printed nowhere. If the coach confirms it, a strip of 51 small squares, one per win, each opening its score, would be the first time anyone has shown it. All 462 games of the last 16 seasons are in data.json to build it from.
8. **The corner seat.** Sister Bernadette Larson was at the games for five decades, had her own corner seat at home, and the rebuilt gym has her name. A small, quiet piece on the gym page, once the school approves the wording.
9. **The Throne.** Double overtime, 71-68 over Long Island Lutheran, at American Dream. One page for one weekend, with the honest line that it was a national event outside the school season.

## 19. Second look

A second researcher went back over the first pass on Dec. 25, 2026, tried to break it, corrected data.json and photos.json in place and filled what could be filled.

**Held up**

- Head coach Dawn Karpell for 2026-27: read again on the school roster graphic uploaded Dec. 21, 2026.
- All 13 names, numbers and classes on the roster; the 4-1 start and all five scores; every remaining game on the schedule, with two dates now marked disputed because sources differ.
- Championship counts: 8 Tournament of Champions, 18 state, 21 South, 17 Shore, 35 division, counted again from the lists.
- Karpell's 542 wins as of Jan. 31, 2025; The Throne; the 1,000 point list; last season's 30 games.

**Corrected**

| What | Was | Now |
|---|---|---|
| 2023-24 record | 22-7, disputed | 22-8, all 30 games found |
| 2008-09 record | 31-3 | 31-2, and it tied the school record for wins at the time |
| 2006-07 record | 19-6 (9-2) | 20-6 (10-2), disputed |
| 2012-13 record | 18-11, disputed | 18-11, settled |
| State titles | all 18 labeled Non-Public A in this report | 17 in Non-Public A, 1995 in Non-Public B. Same for the 21 South titles |
| Gym name | open | Sr. Bernadette Larson, M.S.C. Center for Athletics & Activities, read off the wall sign |
| 2021-22 game list | 32 games | 33. The missing win was Blair, 75-58, on Jan. 30, 2022 |
| 38 game winning streak | shown as the longest | a 51 game streak came before it, Feb. 2020 to Feb. 2022, counted from the game lists |
| Aleena Dinker | not confirmed this season | playing for Carnegie Mellon |
| Audrey Gomez | USC | Notre Dame, then USC. Two serious facts were missed, see section 1 |
| Taylor Sofilkanich, 665 rebounds | Duke only | the NJ Record Book agrees |
| Two schedule rows | cited an address that now shows a bot check | cite the NJ Record Book and MaxPreps |
| Photos | seven rows pointed at the wrong page, two called the new gym a building sign | fixed. Three rows removed: the Wikipedia logo (fair use only), a likely Dave Thorne picture, a student crowd at an outdoor event |

**Added**

- Seasons: 26 of 40 now have a record, from 21 of 39. New: 1999-00, 2000-01, 2002-03, 2003-04, 2004-05, and a row for 2005-06.
- Coaches: 34 of 40 seasons have a coach, from 21 of 39, and 86 of 100 titles, from 44. Brad Hagensen (1998-99 and 1999-00) and Bob Ward (2002-03 to 2004-05) are new names. Bill Bulman and Nick Russo now have years.
- Every game of the 16 seasons from 2010-11 to 2025-26, 462 games, with the opponent, event and score.
- State and South final scores for 2003 and 2005; the 2003 Tournament of Champions semifinal, 48-64.
- A line for all 13 players this season, from 9, plus full season totals for the nine who played for SJV before.
- Career, season and game leaders since 2010-11, and top scorers for each of those 16 seasons.
- 28 more alumni, 62 in all, 12 of them playing now.
- 12 honors, 3 Hall of Fame entries, 6 moments, 18 press links, a new tradition, and the names on three wall banners.
- 38 photo rows. The best is the championship wall in the old gym with the 2016, 2020 and 2021 girls basketball banners, 2048 by 1365.

**Still missing**

See section 16. The three that matter most for the site: records before 1999-00, team pictures of the title teams, and the Lady Lancers Basketball logo as a file. All three need the coach or the school.

---

*Counts in this report are produced from data.json and photos.json, so they match the files.*

---

## 20. Build refresh, Jan. 1, 2027

The site was built on Jan. 1, 2027, a week after the research. What was read again that day and what changed. data.json was not edited: the changes are in `_work/convert.py` (REFRESH_RESULTS, NEW_GAMES, LINES) and in the files it writes to `src/data/`.

**How pages were read.** MaxPreps and ESPN through WebFetch, two Trenton Monitor stories and three college statistics pages through WebFetch. njrecordbook.com answered a plain request and a WebFetch with a bot check (403), so it was not used on Jan. 1: nothing from it could be read again. Shore Sports Insider was already dropped for the same reason. The one plain request to njrecordbook.com went out about one second after its robots file was read; that file asks for ten seconds between requests. No second request was made.

| What | Dec. 25 | Jan. 1, 2027 | Source |
|---|---|---|---|
| Record | 4-1 | 6-1, with one result not posted | MaxPreps schedule and team page (5-1 there, still missing the Dec. 18 win over Evergreen) |
| Dec. 26, Franklin, Holiday Hoopfest | to be played | W 76-43 | https://www.maxpreps.com/nj/holmdel/st-john-vianney-lancers/basketball/girls/schedule/ |
| Dec. 28, DePaul Catholic, Holiday Hoopfest | to be played | **No result found.** MaxPreps lists it with no score on both teams' pages, and its Dec. 31 recap counts three straight wins (JSerra, Franklin, Northern Valley at Demarest) with no game between. The site shows "Result not posted" and leaves it out of the record. Ask the coach whether it was played | same, and https://www.maxpreps.com/nj/wayne/depaul-catholic-spartans/basketball/girls/schedule/ |
| Dec. 31, at Northern Valley at Demarest | to be played | W 61-45 | MaxPreps schedule and recap |
| Jan. 3, at Friends' Central (PA), 3:55 pm | not on the list | added. MaxPreps only; it prints "@", so the site says "at". Site and event are not confirmed | MaxPreps schedule and team page |
| Feb. 6, at Long Island Lutheran (NY), 7:00 pm | not on the list | added. MaxPreps only | MaxPreps schedule |
| State rank | No. 2 on the NJ Record Book | MaxPreps prints NJ Rank 1 on Jan. 1. Not used on the site | MaxPreps team page |
| Player statistics | through Dec. 22 | unchanged: the only source with them could not be read. The site says "Through Dec. 22, 2026" | |
| Standings | overall records, Dec. 25 | could not be read again. The Standings page is switched off | |
| Karpell's win total | 542 as of Jan. 31, 2025 | unchanged, still the last printed total. Both Trenton Monitor stories were read again and agree with the report. No milestone bar is shown | https://trentonmonitor.com/2025/01/31/sjvs-karpell-named-east-head-coach-for-prestigious-mcdonalds-all-american-game/ |
| Zoe Brooks, latest game | Dec. 20, 31 points v Navy | Dec. 31, 29 points, 2 rebounds, 2 assists v Miami, W 69-68. Season 19.9, 3.2, 4.1 | ESPN game log |
| Madison St. Rose | Dec. 20, 6 points v South Carolina | Dec. 31, 16 points, 4 rebounds, 2 assists v California, W 83-75. Season 12.3, 3.3, 1.7 | ESPN game log |
| Ashley Sofilkanich | Dec. 21, 20 points v Detroit Mercy | Dec. 29, 13 points, 3 rebounds v Michigan State, W 89-78. Season 8.2, 4.1 | ESPN game log |
| Janie Bachmann | Dec. 21, 14 points v Washington State | Dec. 30, 23 points, 3 rebounds at Army, L 47-62. Season 15.6, 5.5, 1.6 | ESPN game log |
| Breana Delaney | Dec. 20, 7 points | Dec. 28, 3 points, 1 rebound at New Hampshire, L 56-58. Season 3.4, 1.6, 1.2 | ESPN game log |
| Stella Lockhart | Dec. 23, no points v Providence | Dec. 30, 10 points, 3 rebounds at Villanova, L 70-75. Season 5.1, 2.0 | ESPN game log |
| Taylor Sofilkanich | Dec. 16, 4 minutes v UCLA | Dec. 28, 3 minutes v Syracuse, W 74-55. Season 1.0 | ESPN game log |
| Julia Karpell | 8 games, 7.1 | 9 games, 69 points, 7.7 a game, 20 threes, through Dec. 29 | https://gobroncs.com/sports/womens-basketball/stats/2026-27 |
| Carolyn Lundy | 9 starts, 2.2 points, 18 assists | 10 starts, 2.0 points, 2.2 rebounds a game through Dec. 30. The page now shows 14 assists, which does not fit the 18 read on Dec. 25, so no assist number is on the site | https://gowilkesu.com/sports/womens-basketball/stats/2026-27 |
| Madison Kocis | 4 games, 3 points | Penn's page prints one line: 3 points, 4 rebounds in 6 minutes at Chapman, Nov. 27. That line is on the site with its date | https://pennathletics.com/sports/womens-basketball/roster/madison-kocis/25728 |

**A roster check that did not help.** The MaxPreps roster page on Jan. 1 still shows last season's grades and only nine players (Brooke Sofilkanich as No. 32, a freshman). The school's graphic of Dec. 21, 2026 stays the source.

**Left off the site on purpose** (decisions from section 1 and from the lead): the 51 game streak and the 395-67 total since 2010-11 (both added up during research and printed nowhere); Ellie Majewski's average at her earlier school; the corner seat; any line of the poem; the death of Audrey Gomez and the NJSIAA Hall of Fame entry that followed it (she appears with her points in the 1,000 point list, the record book and the greats list, and nowhere else); the assistant named in item 3 of section 1; every family tie.

**Totals that are not in big type.** State, South, Shore and division titles are listed year by year. Only the eight Tournament of Champions titles, which every source agrees on, are printed as a big number. The coach's record at St. John Vianney is shown as the printed 366-61 through March 2021: the season list on the site adds up to 367-63 for those years, which does not match, so no running total is shown.

**Colour.** The gold in the logo file itself is #EAA000. The site uses that, not the #E8A83A measured from a screenshot.
