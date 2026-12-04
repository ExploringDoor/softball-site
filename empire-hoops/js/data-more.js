/* Empire Basketball sample, round 2: everything below comes from the club's own Instagram posts
   (@empireyouthathletics, 467 posts read 12/1/2026) and its Facebook page. "p" = the post number
   in that pull, which is also the photo file name in img/ig/. */
(function (E) {
  /* ---------- championships, as the club posted them ---------- */
  function T(date, p, event, teams, girls) { return teams.map(function (t) { return { date: date, p: p, event: event, team: t, girls: !!girls }; }); }
  E.titles = [].concat(
    T('2026-11-08', 9, 'Hoopdreams/Hoops101 Fall League', ['4th Grade Boyd']),
    T('2026-11-01', 15, 'Xceed Events Basketball Bash', ['16U Klein']),
    T('2026-10-11', 23, 'Xceed October Hoop Fest', ['5th Grade Serrano', '7th Grade Greene', '8th Grade Altenord']),
    T('2026-09-20', 31, 'Xceed Back to Ball Bash', ['16U Serrano']),
    T('2026-06-28', 46, 'Hoop Group Jersey Shore Showdown', ['7th Grade Rich']),
    T('2026-06-21', 49, 'Father\'s Day weekend tournaments', ['3rd Grade Anderson', '4th Grade Anderson', '5th Grade Pursoo', '6th Grade Greene', '6th Grade Rego Black', '6th Grade Rego Gold']),
    T('2026-06-15', 53, 'Premier 1 NY Grand Finale', ['Team Rego']),
    T('2026-06-07', 54, 'Premier Dan Trant Classic', ['6th Grade Greene', '9th Grade Serrano']),
    T('2026-05-03', 71, 'Spring Sizzle', ['3rd Grade Anderson', '5th Grade Pursoo', '8th Grade Tous', '9th Grade Arthur', '10th Grade Tous']),
    T('2026-04-19', 72, 'ZG Long Island Classic', ['10th Grade Tous']),
    T('2026-04-12', 75, 'ZG Chase for the Chain', ['9th Grade Serrano']),
    T('2025-11-09', 101, 'Fall season championships', ['6th Grade Tous/Lambert', '8th Grade Lambert']),
    T('2025-10-19', 106, 'The Battle at Basketball City NYC', ['4th Grade Serrano', '6th Grade Greene', '7th Grade Shy', '10th Grade Tous']),
    T('2025-10-15', 108, 'Fall season run', ['14U McCormmack'], 1),
    T('2025-09-28', 112, 'ZG Rumble for the Ring NY', ['7th Grade Shy']),
    T('2025-06-22', 123, 'End of spring, back to back titles', ['17U Smith', '7th Grade Tous']),
    T('2025-06-15', 125, 'Premier Father\'s Day Tribute', ['4th Grade Cavallaro', '5th Grade Greene', '6th Grade Wichard']),
    T('2025-06-15', 125, 'Zero Gravity NY Hoop Festival', ['3rd Grade Serrano', '7th Grade Tous', '7th Grade Lambert', '9th Grade Golaszewski', '17U Smith']),
    T('2025-06-01', 127, 'Premier Dan Trant Classic', ['2nd Grade Papantoniou', '4th Grade Pursoo', '5th Grade Greene', '9th Grade Golaszewski']),
    T('2025-05-04', 134, 'Premier Spring Standout', ['5th Grade Greene']),
    T('2025-04-20', 140, 'Lightning Easter Challenge', ['3rd Grade Serrano', '7th Grade Lambert', '8th Grade Serrano', '8th Grade Shy']),
    T('2025-04-06', 145, 'Premier Nothing but Net', ['14U Klein']),
    T('2024-11-10', 166, 'Hoopdreams/Hoops101 Fall League', ['4th Grade Pursoo']),
    T('2024-11-10', 166, 'ZG Fall Finale', ['5th Grade Lambert']),
    T('2024-10-27', 168, 'Lightning Fall Festival', ['7th Grade Lambert']),
    T('2024-10-21', 169, 'ZG Empire State Showdown', ['7th Grade Tous']),
    T('2024-09-29', 173, 'ZG Rumble for the Ring', ['3rd Grade Serrano', '4th Grade Cavallaro', '5th Grade Edmead', '6th Grade Shy', '14U Klein']),
    T('2024-09-29', 173, 'Hoop Group Fall NJ Jam Fest', ['15U Pursoo']),
    T('2024-08-18', 175, 'Summer season finale', ['3rd Grade Golaszewski']),
    T('2024-06-16', 188, 'Spring season championships', ['6th Grade Lambert', '8th Grade Tous']),
    T('2024-06-09', 190, 'Spring weekend championships', ['7th Grade Shy', '7th Grade Serrano', '8th Grade Golaszewski', '16U Rivers']),
    T('2024-05-19', 192, 'Premier Spring Standout', ['5th Grade Shy', '5th Grade Wichard', '13U Klein', '15U Grupski']),
    T('2024-05-19', 192, 'NJ Hoop Group Jr. Jam Fest', ['15U Rivers', '16U Haggerty']),
    T('2024-04-28', 198, 'ZG King and Queen of the Big Apple', ['5th Grade Shy']),
    T('2024-04-21', 200, 'Spring opening weekend', ['4th Grade Edmead', '4th Grade Lambert', '6th Grade Grupski', '6th Grade Lambert', '7th Grade Serrano', '8th Grade Golaszewski']),
    T('2024-04-07', 202, 'Nothing But Net Premier Shootout', ['4th Grade Edmead']),
    T('2024-03-03', 205, 'Hoopdreams/Hoops101 Winter League', ['5th Grade Shy']),
    T('2024-03-03', 206, 'Hoop Dreams Winter League', ['11U Aspuru/Mastrantonio'], 1),
    T('2024-03-02', 207, 'Hoopdreams/Hoops101 Winter League', ['8th Grade Haggerty']),
    T('2024-02-28', 208, 'Hoopdreams/Hoops101 Winter League (co-champs)', ['6th Grade teams']),
    T('2023-11-11', 219, 'Bball Shootout Fall Finale', ['7th Grade Klein']),
    T('2023-11-08', 220, 'SUSA JV Fall League', ['9th Grade Raiti'], 1),
    T('2023-11-05', 221, 'ZG Battle for the Belt', ['15U Rivers']),
    T('2023-11-04', 222, 'Bball Shootout Dream Big Classic', ['6th Grade Lambert']),
    T('2023-10-29', 223, 'ZG Halloween Hoop Fest', ['8th Grade Haggerty']),
    T('2023-10-22', 224, 'Hoop Group Shoreshots Showdown', ['8th Grade Pursoo']),
    T('2023-10-08', 228, 'ZG Gotham City', ['9th Grade Cavallaro']),
    T('2023-10-01', 229, 'ZG Rumble for the Ring', ['16U Haggerty']),
    T('2023-07-23', 236, 'Back to back summer titles', ['3rd Grade Wichard']),
    T('2023-07-22', 237, 'Bball Shootout Summer Slam', ['8th Grade Rivers']),
    T('2023-07-22', 238, 'Bball Shootout, back to back', ['4th Grade Shy']),
    T('2023-07-09', 241, 'Bball Shootout Summer Slam', ['3rd Grade Wichard', '4th Grade Shy']),
    T('2023-07-08', 242, 'Bball Shootout Summer Slam', ['7th Grade Pursoo']),
    T('2023-06-12', 246, 'Dan Trant Classic', ['8th Grade Cavallaro', '16U Cavallaro']),
    T('2023-06-12', 247, 'Dan Trant Classic', ['5th Grade Tous']),
    T('2023-06-04', 250, 'ZG Tristate Grand Finale', ['8th Grade Cavallaro']),
    T('2023-06-04', 251, 'Spring tournament, 4 and 0', ['4th Grade Thomas'], 1),
    T('2023-05-28', 253, 'Vertical Hoops Championship (CT)', ['8th Grade Raiti'], 1),
    T('2023-05-13', 256, 'Bball Shootout Mother\'s Day Challenge', ['15U Heenan']),
    T('2023-05-13', 257, 'Spring tournament', ['5th Grade Girls'], 1),
    T('2023-05-07', 261, 'Zero Gravity New York State Championship', ['8th Grade Rivers']),
    T('2023-04-30', 267, 'Premier 1 Showdown in the Big Apple', ['8th Grade Grupski']),
    T('2023-04-23', 269, 'ZG Rumble for the Ring', ['15U Haggerty']),
    T('2023-03-05', 275, 'Hoopdreams/Hoops101 Girls League', ['5th Grade Pursoo'], 1),
    T('2023-03-05', 275, 'Hoopdreams/Hoops101 League', ['5th Grade Lambert', '6th Grade Klein', '8th Grade Grupski']),
    T('2023-03-05', 275, 'Zero Gravity Winter League', ['8th Grade Cavallaro']),
    T('2022-11-13', 290, 'Fall championship, 4 and 0', ['3rd Grade Wichard']),
    T('2022-11-13', 291, 'Hoops101/HoopDreams League', ['8th Grade Rivers']),
    T('2022-11-06', 293, 'Premier November Knockout', ['6th Grade Klein']),
    T('2022-10-30', 295, 'ZG HoopFest', ['4th Grade Shy']),
    T('2022-10-30', 296, 'Third straight fall title', ['17U']),
    T('2022-10-09', 299, 'Hoop Group Fall Metro Showdown', ['17U Klein']),
    T('2022-10-09', 300, 'ZG Gotham City', ['5th Grade Jacobs/Waldron']),
    T('2022-10-09', 301, 'Hoop Group Metro Fall Jam Fest', ['15U Haggerty']),
    T('2022-10-02', 302, 'ZG Rumble for the Ring NY', ['5th Grade Becker']),
    T('2022-09-25', 303, 'ZG Opener', ['17U Klein']),
    T('2022-06-20', 315, 'Vertical Hoops Run to the Sun (Mohegan Sun)', ['15U Girls'], 1),
    T('2022-06-12', 320, 'FCP Hoops NJ Summer Tip Off', ['6th Grade Pursoo']),
    T('2022-05-22', 324, 'Premier 1 May Madness in the Big Apple', ['7th Grade Cavallaro']),
    T('2022-05-15', 326, 'Long Island spring tournament', ['6th Grade Pursoo']),
    T('2022-05-08', 327, 'ZG Think Pink', ['7th Grade Cavallaro'])
  );

  /* ---------- the next level ---------- */
  E.college = [
    { name: 'Malachi Moore', school: 'University of Rochester', yr: 2023, note: 'UAA Rookie of the Year. First boy in Copiague history to score 1,500 points. First Empire collegiate scholarship.', p: 264 },
    { name: 'Jayden Henriquez', school: 'Hofstra University', yr: null, note: 'Scored his first college points for Hofstra in February 2024.', p: 210 },
    { name: 'Mohammed Keita', school: 'Temple University', yr: null },
    { name: 'Diego Dersch', school: 'Johns Hopkins University', yr: 2027, note: 'Committed November 2026, from Chaminade.', commit: 1 },
    { name: 'Ivan Adames', school: 'St. Joseph\'s University (Long Island)', yr: 2027, note: 'Committed November 2026, from MacArthur.', commit: 1 },
    { name: 'Mark Reeves Jr.', school: 'Manhattanville University', yr: 2026, note: '1,000 career points. Top 10 scorer in Nassau County at 20.3 PPG.', p: 85 },
    { name: 'Amare Collins', school: 'SUNY Cobleskill', yr: 2026, p: 36 },
    { name: 'Daniel Stevens', school: 'SUNY Canton', yr: 2026, p: 36 },
    { name: 'Jack Loeffler', school: 'Sarah Lawrence College', yr: 2026, note: 'Newsday Top 25 Prep/Private. 4.0 GPA, shot over 40% from three.', p: 107 },
    { name: 'Justin Ortiz', school: 'Baruch College', yr: 2026, note: '1,000 career points, dropping 30 in three quarters to get there.', p: 94 },
    { name: 'Jack Lanyo', school: 'SUNY Maritime', yr: 2026, p: 107 },
    { name: 'Chris Williams', school: 'SUNY Fredonia', yr: 2025, note: '1,000 career points, 19 PPG as a senior, 4.0 GPA.', p: 152 },
    { name: 'Raymond Kinnard', school: 'University of Mount Saint Vincent', yr: 2025, note: 'Hoop Group Academic League, 3.7 GPA.' },
    { name: 'Ajanni Flemming', school: 'SUNY Brockport', yr: 2024, note: 'Led Brooklyn Eagle Academy to a 10 and 1 start as a senior.', p: 212 },
    { name: 'Ryan Hosein', school: 'Farmingdale State College', yr: 2024, note: 'Hit a game winner for Plainview JFK as a senior.', p: 204 },
    { name: 'Tyler Kuhn', school: 'Manhattanville University', yr: 2023, p: 277 },
    { name: 'Nick Ruisi', school: 'University of Scranton', yr: 2023, p: 279 },
    { name: 'Drew Feinstein', school: 'Lynn University', yr: 2023, note: 'All State guard.' },
    { name: 'Myles Cumberland', school: 'Adelphi University', yr: 2023 },
    { name: 'Derek Reed', school: 'SUNY Fredonia', yr: 2023, p: 254 },
    { name: 'Kazmin Johnson', school: 'SUNY Cortland', yr: 2023, p: 260 },
    { name: 'James Cavallaro', school: 'St. John Fisher', yr: 2022, note: 'With Empire since the beginning. All CHSAA.' },
    { name: 'Aaron Rodriguez', school: 'SUNY Canton', yr: null },
    { name: 'Austyn Wrynn', school: 'St. Joseph\'s University (Brooklyn)', yr: null },
    { name: 'Deshawn Wilson', school: 'Manhattanville University', yr: null },
    { name: 'Jackson Carey', school: 'Hobart College', yr: null },
    { name: 'Jaden Battle', school: 'Mercy University', yr: null },
    { name: 'Kuno Santos', school: 'LaGuardia College', yr: null },
    { name: 'Stevie Williams', school: 'SUNY Fredonia', yr: null }
  ];
  E.thousand = [
    { name: 'Malachi Moore', when: 'January 2023', what: '1,500 points, the first boy in Copiague history to get there' },
    { name: 'Chris Williams', when: 'February 2025', what: '1,000 points' },
    { name: 'Justin Ortiz', when: 'December 2025', what: '1,000 points, 30 in three quarters on the night' },
    { name: 'Mark Reeves Jr.', when: 'February 2026', what: '1,000 points, 20.3 PPG' }
  ];

  /* ---------- class of 2027, exactly as the club posted them for college coaches ---------- */
  E.prospects = [
    { name: 'Ryan Reid', school: 'Holy Trinity HS', posted: 'January 2026', line: '17 PPG, 5 APG, 4 RPG, 3 SPG with Holy Trinity off to a 14 and 1 start. Scored 22 in a 78 to 49 win over Deer Park at the NSCHSAA Tipoff Showcase.' },
    { name: 'Manny Ayeye', school: 'Holy Trinity HS', posted: 'January 2026', line: '6\'4" wing with a 6\'11" wingspan. 17 PPG, 7 RPG, 2 SPG, 2 BPG. Played up on 17U last year. 3.7 GPA.' },
    { name: 'Raj Singh', school: 'Portledge School', posted: 'January 2026', line: '13 PPG, 7 RPG, 4 APG, 4.0 GPA. "High character young man that all high academics should be on."' },
    { name: 'Myles Reid', school: 'NCHSAA', posted: 'March 2026', line: 'NCHSAA Defensive Player of the Year.', p: 83 },
    { name: 'Nick Lang', school: '', posted: 'June 2026', line: 'Breakout spring and summer. Offer from Queens College.', p: 47 },
    { name: 'Ivan Adames', school: 'MacArthur HS', posted: 'February 2026', line: '15 PPG, 3 APG, 3 RPG, 3.8 GPA. Committed to St. Joseph\'s University (Long Island) in November 2026.', done: 1 }
  ];

  /* ---------- news, rewritten short from the club's posts ---------- */
  E.news = [
    { d: '2026-11-30', p: 3, k: 'partners', h: 'Hofstra W to close the Island Invitational', t: 'Empire families brought the energy to the final day of the Hofstra Island Invitational and went home with a Hofstra win.' },
    { d: '2026-11-21', p: 5, k: 'teams', h: '11U Sosa makes it three straight', t: 'A come from behind win keeps 11U Sosa rolling to start the Fall/Winter season.' },
    { d: '2026-11-20', p: 7, k: 'partners', h: 'Empire is title sponsor of the Hofstra Island Invitational', t: 'Six college games on Long Island, November 27 to 29. Empire athletes got pregame handshakes, postgame talks with coaches and players, halftime games on the court, their own clinic, and tickets all weekend.' },
    { d: '2026-11-08', p: 9, k: 'wins', h: '4th Grade Boyd wins the Hoopdreams/Hoops101 Fall League', t: 'Congrats to Coach Boyd and his squad, well deserved.' },
    { d: '2026-11-06', p: null, k: 'media', h: 'Raiti, Klein and Pursoo on Knickerbocker Banter', t: 'The three co-founders sat down for the podcast\'s first ever in person episode: culture, sacrifice, and how to respond to adversity.' },
    { d: '2026-11-01', p: 15, k: 'wins', h: '16U Klein takes the Xceed Basketball Bash', t: 'Ready to be impact players for their varsity teams this season.' },
    { d: '2026-10-21', p: 2, k: 'college', h: '19 Empire players in college basketball this season', t: 'From Temple to Rochester to Manhattanville. "2027 class, you\'re up next."' },
    { d: '2026-10-11', p: 23, k: 'wins', h: 'Three titles at the Xceed October Hoop Fest', t: '5th Serrano, 7th Greene and 8th Altenord all win, and all three keep their fall hot streak going.' },
    { d: '2026-10-02', p: 26, k: 'camps', h: 'Columbus Day Boot Camp', t: 'One day, two sessions: 2nd to 4th grade 10 AM to 12 PM, 5th to 8th grade 12 to 2 PM. Skills, drills, conditioning and live play.' },
    { d: '2026-09-20', p: 31, k: 'wins', h: '16U Serrano dominates the Xceed Back to Ball Bash', t: 'An early statement weekend at the first fall tournament of the season.' },
    { d: '2026-08-12', p: 36, k: 'college', h: 'Class of 2026 heads to college', t: 'Amare Collins (SUNY Cobleskill), Daniel Stevens (SUNY Canton), Jack Loeffler (Sarah Lawrence), Justin Ortiz (Baruch) and Mark Reeves Jr. (Manhattanville).' },
    { d: '2026-05-19', p: 64, k: 'camps', h: 'Empire Summer Camp at Portledge', t: 'Four days of training, competition, film study and mindset work, August 10 to 13, 9 AM to 1 PM, co-ed grades 2 to 8. Every athlete gets a reversible. Capped at 60 athletes.' },
    { d: '2026-05-08', p: 70, k: 'foundation', h: '4th Annual Shoot-a-Thon', t: 'Families shot for something bigger and honored Coach Brandon Wilson. Thanks to DJUSA, Shrimpys Burrito Bar and Eblens.' },
    { d: '2026-04-03', p: 78, k: 'partners', h: 'Empire players join a Jordan Brand focus group', t: 'Boys from the 3rd to 8th grade teams went into NYC with the Haddad Brand to share what the next generation wants from its gear.' },
    { d: '2026-03-30', p: 79, k: 'foundation', h: 'A donation from Texas', t: 'Ariana Pursoo, on the University of Texas tennis team, was named a Hook \'Em Community Hero and chose the Empire Athletics Foundation as her charity.' },
    { d: '2026-03-27', p: 81, k: 'girls', h: 'Girls teams join Prep Girls Hoops events', t: 'Several Empire girls teams are playing Prep Girls Hoops events this spring.' },
    { d: '2026-03-09', p: 82, k: 'partners', h: 'Empire joins the Hoop Group Showcase League', t: 'It\'s that time. Let\'s lock in.' },
    { d: '2026-02-12', p: 85, k: 'college', h: 'Mark Reeves Jr. passes 1,000 career points', t: 'A top 10 scorer in Nassau County at 20.3 PPG, and with Empire since the start.' },
    { d: '2025-12-16', p: 98, k: 'college', h: 'Newsday Top 100', t: 'Empire student athletes named to the Top 100 players on Long Island, with Jack Loeffler on the Top 25 Prep/Private list.' },
    { d: '2025-12-01', p: 99, k: 'partners', h: 'BallerCam and BallerTV partnership', t: 'Games filmed and shared to help players study their game and get seen. Empire families get 15% off a BallerCam with code EMPIREVIP.' },
    { d: '2025-05-16', p: 130, k: 'staff', h: 'Coach Raiti honored again', t: 'Named to the 2025 "100 Most Impactful People in Women\'s College Basketball" for a third straight year, and to the "125 Most Influential Grassroots Directors in the East."' },
    { d: '2024-12-21', p: 163, k: 'partners', h: 'Halftime at St. John\'s', t: '3rd Grade Serrano played at halftime of the Johnnies\' home opener and met the players.' },
    { d: '2024-02-27', p: 209, k: 'college', h: 'Malachi Moore, UAA Rookie of the Year', t: 'After a great freshman year at Rochester in one of the toughest conferences in the country.' },
    { d: '2023-03-02', p: null, k: 'staff', h: 'Christina Raiti, Naismith National Coach of the Year', t: 'The youngest coach ever to win it.' }
  ];
  E.newsKinds = { wins: 'Titles', college: 'College', camps: 'Camps', partners: 'Partners', foundation: 'Foundation', girls: 'Girls', teams: 'Teams', staff: 'Staff', media: 'Media' };

  /* ---------- the year at Empire ---------- */
  E.events = [
    { name: 'Hofstra Island Invitational', start: '2026-11-27', end: '2026-11-29', where: 'Hofstra University', what: 'Empire is title sponsor. Six college games, a clinic for Empire athletes, tickets all weekend.' },
    { name: 'Veterans Day Boot Camp', start: '2026-11-11', where: 'Empire Gym', what: 'Conditioning, fun drills and live play.' },
    { name: 'Winter tryouts', start: '2026-11-08', where: 'Empire Gym', what: 'Boys 2nd to 8th grade. Fall roster players do not try out.' },
    { name: 'Columbus Day Boot Camp', start: '2026-10-12', where: 'Empire Gym', what: '2nd to 4th grade 10 AM to 12 PM, 5th to 8th grade 12 to 2 PM.' },
    { name: 'Boys Fall season begins', start: '2026-09-13', where: '', what: '' },
    { name: 'Little Dribblers Session 01', start: '2026-09-19', end: '2026-11-21', where: 'Empire Gym', what: 'K to 2nd grade, Saturdays 9 to 10 AM.' },
    { name: 'Little Dribblers Session 02', start: '2026-11-28', end: '2027-01-30', where: 'Empire Gym', what: 'K to 2nd grade, Saturdays 9 to 10 AM.' },
    { name: 'Little Dribblers Session 03', start: '2027-02-06', end: '2027-04-10', where: 'Empire Gym', what: 'K to 2nd grade, Saturdays 9 to 10 AM.' },
    { name: 'Little Dribblers Session 04', start: '2027-04-17', end: '2027-06-19', where: 'Empire Gym', what: 'K to 2nd grade, Saturdays 9 to 10 AM.' },
    { name: 'Empire Summer Camp', start: '2026-08-10', end: '2026-08-13', where: 'Portledge HS, Chen Center Gymnasium', what: 'Co-ed grades 2 to 8, 9 AM to 1 PM.' },
    { name: 'Summer tryouts', start: '2026-06-27', where: 'Empire Gym', what: 'New athletes only.' },
    { name: '4th Annual Shoot-a-Thon', start: '2026-05-02', where: 'Empire Gym', what: 'Free throws, prizes, raffles, DJ and food trucks for the Empire Athletics Foundation.' }
  ];
  E.tba = [
    { name: 'Spring 2027 tryouts', when: 'Usually announced in late January', what: 'Every athlete tries out for Spring, current and new. All must pre-register.' },
    { name: '5th Annual Shoot-a-Thon', when: 'Every spring since 2023', what: 'Held in late April or early May at Empire Gym.' },
    { name: 'Holiday boot camps', when: 'MLK Day, Presidents\' Day, Columbus Day, Veterans Day', what: 'Dates go up on Instagram a few weeks before.' },
    { name: 'Summer Camp 2027', when: 'August', what: '2026 ran four mornings at Portledge with 60 spots.' }
  ];

  /* ---------- camps and clinics ---------- */
  E.camps = [
    { name: 'Empire Summer Camp', fl: 64, ph: 305, past: 1, cost: '$595 (2026)', when: 'August 10 to 13, 2026, 9 AM to 1 PM', where: 'Portledge HS, Chen Center Gymnasium', who: 'Co-ed, grades 2 to 8', items: ['High level training and competition', 'Film study and mindset development', 'Every athlete gets a reversible jersey', 'Limited to 60 athletes'] },
    { name: 'Holiday Boot Camps', fl: 26, ph: 232, pos: '50% 0%', cost: '$85 (Columbus Day 2026)', when: 'Columbus Day, Veterans Day, MLK Day, Presidents\' Day', where: 'Empire Gym', who: 'Grades 2 to 8, split by age', items: ['Skills, drills, conditioning and live play', 'Columbus Day 2026: 2nd to 4th grade 10 AM to 12 PM, 5th to 8th grade 12 to 2 PM', 'Run with Coach Tykei Greene'] },
    { name: 'The Art of Finishing', fl: 103, site: 'greene', past: 1, when: 'Veterans Day 2025', where: 'Empire Gym', who: '5th to 8th grade', items: ['Taught by Coach Tykei Greene, former pro and Kansas State and Stony Brook alum', 'When to attack, how to attack, how to avoid the shot blocker'] },
    { name: 'Empire Boot Camp (2 days)', ph: 187, past: 1, when: 'July 2025, before the live period', where: 'Empire Gym', who: 'High school travel players', items: ['Talk from Coach Steve Raisfeld of Farmingdale State', 'Strength and conditioning, goal setting', 'Mental health check ins with Coach Kat', 'Defense with Coach Tous, film with Coach JR'] },
    { name: 'EYA Night School', fl: 243, site: 'guard', past: 1, when: 'Summer, July and August', where: 'Empire Gym', who: '3rd grade to high school', items: ['Shooters and Wing Academy', 'Two Way Academy, offense and defense', 'Grind Sessions for 3rd to 7th grade', 'Point Guard Academy for 8th grade to high school', 'Max 30 athletes per session'] },
    { name: 'D-League', ph: 33, past: 1, when: '10 weeks in the spring', where: 'Empire Gym', who: 'Boys and girls, 2nd to 4th grade', items: ['Skills training plus live games', 'Fundamentals in a fun, competitive setting'] }
  ];

  /* ---------- history ---------- */
  E.history = [
    { y: '2018', h: 'Three coaches start Empire', t: 'Christina Raiti, Derek Klein and Leon Pursoo co-found Empire Youth Athletics.' },
    { y: 'Jan 2019', h: 'First skills clinics', t: 'Saturday clinics at LuHi. More than 20 athletes come to the first one of 2019.' },
    { y: 'Jul 2019', h: 'Travel basketball begins', t: 'Empire announces a travel program for boys and girls in grades 3 to 9, starting that fall.' },
    { y: 'Sep 2019', h: 'Seven teams on the road', t: 'Seven Empire teams play the Zero Gravity Fall Opener in Ardsley. That October, the 6th and 8th grade teams play at Nassau Coliseum.' },
    { y: 'Jun 2020', h: 'The Foundation', t: 'The Empire Athletics Foundation is introduced, and Empire runs free workouts on Twitch.' },
    { y: 'Sep 2020', h: 'The Arena', t: 'News 12 Long Island covers Empire\'s outdoor court, which also hosts a 50+ team 3 on 3 tournament.' },
    { y: 'Dec 2020', h: 'Little Dribblers', t: 'The first Little Dribblers clinic for the youngest players.' },
    { y: '2021', h: 'In-House League', t: 'More than 110 athletes play a 9 week spring league.' },
    { y: 'Jan 2022', h: 'Coach Brandon Wilson', t: 'Empire loses Coach Wilson, head coach of the boys 17U team. His memory drives the Shoot-a-Thon and a scholarship in his name.' },
    { y: 'Mar 2023', h: 'Naismith Coach of the Year', t: 'Christina Raiti becomes the youngest coach ever named National Girls High School Coach of the Year.' },
    { y: 'Apr 2023', h: 'First Shoot-a-Thon', t: 'Empire families raise more than $80,000.' },
    { y: '2024', h: 'Fees down, first scholarship', t: 'Fundraising lets Empire cut seasonal player fees by 10% and award its first collegiate scholarship, to Malachi Moore.' },
    { y: 'Feb 2025', h: 'Hoop Group Academic League', t: 'Empire joins the HGAL: academics, teamwork, competing the right way.' },
    { y: 'Jul 2025', h: 'Seven to college', t: 'Seven Empire student athletes head to college basketball. The first two day Empire Boot Camp runs before the live period.' },
    { y: '2026', h: 'Bigger stage', t: 'Hoop Group Showcase League, Prep Girls Hoops, the first Empire Summer Camp, and title sponsor of the Hofstra Island Invitational.' }
  ];
  E.media = [
    { who: 'Knickerbocker Banter podcast', when: 'November 2026', what: 'First in person episode, with Raiti, Klein and Pursoo.' },
    { who: 'Knickerbocker Banter podcast', when: 'May 2024', what: 'Episode with Derek Klein.' },
    { who: 'Hoop Group', when: 'August 2025', what: 'Feature on Derek Klein and Empire in the Hoop Group Academic League.' },
    { who: 'GameUp NYC', when: '2024 and 2025', what: 'Features on Klein\'s team first approach and the six pillars.' },
    { who: 'News 12 Long Island', when: 'September 2020', what: 'Story on Empire Youth Athletics and The Arena.' }
  ];

  /* ---------- partners and where teams play ---------- */
  E.partners = [
    { name: 'Hofstra Men\'s Basketball', what: 'Empire was title sponsor of the 2026 Hofstra Island Invitational.' },
    { name: 'Hoop Group', what: 'Academic League (HGAL) since 2025, Showcase League from summer 2026, NXT Gen Circuit, Jam Fests.' },
    { name: 'BallerCam and BallerTV', what: 'Game film partner since winter 2025. Code EMPIREVIP takes 15% off a BallerCam.' },
    { name: 'Prep Girls Hoops', what: 'Girls teams in its events from spring 2026.' },
    { name: 'BSN Sideline', what: 'The Empire team store.' },
    { name: 'Prolific Sports', what: 'Pro media day experience, a Shoot-a-Thon prize.' }
  ];
  E.circuits = ['Zero Gravity', 'Premier 1', 'Hoop Group', 'Xceed Events', 'Hoopdreams/Hoops101', 'Bball Shootout', 'Lightning', 'Vertical Hoops', 'SUSA', 'MADE Hoops', 'Basketball City NYC'];

  /* ---------- foundation ---------- */
  E.foundation = {
    raised1: 80000,
    prizes: [['$8,000+ raised by a team', 'Custom team sneakers'], ['$6,000+ raised by a team', 'Empire hoodies or crewnecks'], ['Top fundraising team overall', 'Pro media day experience by Prolific Sports'], ['Top individual fundraiser', 'A free full year of Empire AAU basketball'], ['Top team in each age group', 'Team pizza party']],
    sponsors26: ['DJUSA', 'Shrimpys Burrito Bar', 'Eblens']
  };

  /* ---------- team coaches named in the club's posts (teams are named for their head coach) ---------- */
  E.teamCoaches = ['Altenord', 'Anderson', 'Arthur', 'Aspuru', 'Becker', 'Boyd', 'Cavallaro', 'Edmead', 'Golaszewski', 'Greene', 'Grupski', 'Haggerty', 'Heenan', 'Klein', 'Lambert', 'Mastrantonio', 'McCormmack', 'Papantoniou', 'Pursoo', 'Raiti', 'Rego', 'Rich', 'Rivers', 'Serrano', 'Shy', 'Smith', 'Sosa', 'Thomas', 'Tous', 'Wichard'];
  E.moreStaff = [
    { name: 'Coach JR', role: 'Film study' },
    { name: 'Coach TJ Hefele', role: 'Saturday skills clinics' },
    { name: 'Coach Noah Shy', role: 'Boys travel coach' },
    { name: 'Coach Rich', role: 'Boys travel coach' },
    { name: 'Coach Tous', role: 'Boys travel coach, defense' },
    { name: 'Coach Kat', role: 'Mental health check ins' }
  ];

  /* ---------- photo wall (club's own posts) ---------- */
  E.gallery = [161, 3, 8, 20, 32, 62, 83, 96, 108, 120, 124, 133, 136, 137, 162, 171, 177, 179, 182, 185, 193, 199, 201, 212, 213, 217, 232, 248, 255, 259, 263, 53, 57, 71, 106, 125, 173, 190, 225];
})(window.EYA);

/* Teams the club posted about in 2026 (teams carry their head coach's name). p = a photo from that team's own post. */
window.EYA.teams = [
  { name: '4th Grade Boyd', season: 'Fall 2026', coach: 'Boyd', g: 'boys', p: 9, line: 'Hoopdreams/Hoops101 Fall League champions.' },
  { name: '5th Grade Serrano', season: 'Fall 2026', coach: 'Serrano', g: 'boys', p: 106, line: 'Won the Xceed October Hoop Fest.' },
  { name: '7th Grade Greene', season: 'Fall 2026', coach: 'Greene', g: 'boys', p: 134, line: 'Won the Xceed October Hoop Fest.' },
  { name: '8th Grade Altenord', season: 'Fall 2026', coach: 'Altenord', g: 'boys', p: 23, line: 'Won the Xceed October Hoop Fest and plays the Hoop Group NXT Gen Circuit.' },
  { name: '11U Sosa', season: 'Fall 2026', coach: 'Sosa', g: '', p: 5, line: 'Three straight wins to open the Fall/Winter season, the last one from behind.' },
  { name: '16U Klein', season: 'Fall 2026', coach: 'Klein', g: 'boys', p: 15, line: 'Xceed Basketball Bash champions.' },
  { name: '16U Serrano', season: 'Fall 2026', coach: 'Serrano', g: 'boys', p: 31, line: 'Won the Xceed Back to Ball Bash at their first fall tournament.' },
  { name: '3rd Grade Anderson', season: 'Spring 2026', coach: 'Anderson', g: 'boys', p: 71, line: 'Spring Sizzle champions, then another title Father\'s Day weekend.' },
  { name: '4th Grade Anderson', season: 'Spring 2026', coach: 'Anderson', g: 'boys', p: 49, line: 'Father\'s Day weekend champions.' },
  { name: '5th Grade Pursoo', season: 'Spring 2026', coach: 'Pursoo', g: 'boys', p: 127, line: 'Spring Sizzle and Father\'s Day weekend champions.' },
  { name: '6th Grade Greene', season: 'Spring 2026', coach: 'Greene', g: 'boys', p: 54, line: 'Won the Premier Dan Trant Classic.' },
  { name: '6th Grade Rego Black', season: 'Spring 2026', coach: 'Rego', g: 'boys', p: 53, line: 'Father\'s Day weekend champions.' },
  { name: '6th Grade Rego Gold', season: 'Spring 2026', coach: 'Rego', g: 'boys', p: 201, line: 'Father\'s Day weekend champions.' },
  { name: '7th Grade Rich', season: 'Spring 2026', coach: 'Rich', g: 'boys', p: 46, line: 'Capped the spring with the Hoop Group Jersey Shore Showdown title.' },
  { name: '8th Grade Tous', season: 'Spring 2026', coach: 'Tous', g: 'boys', p: 86, line: 'Spring Sizzle champions.' },
  { name: '9th Grade Arthur', season: 'Spring 2026', coach: 'Arthur', g: 'boys', p: 217, line: 'Spring Sizzle champions.' },
  { name: '9th Grade Serrano', season: 'Spring 2026', coach: 'Serrano', g: 'boys', p: 75, line: 'ZG Chase for the Chain and Premier Dan Trant Classic champions.' },
  { name: '10th Grade Tous', season: 'Spring 2026', coach: 'Tous', g: 'boys', p: 72, line: 'ZG Long Island Classic and Spring Sizzle champions.' },
  { name: '15U HGAL', season: 'Spring 2026', coach: '', g: 'boys', p: 57, line: 'Hoop Group Academic League. Dominated the weekend in May.' },
  { name: '17U HGAL', season: 'Spring 2026', coach: '', g: 'boys', p: null, line: 'Hoop Group Academic League, on the live period circuit.' },
  { name: '17U Rivers', season: 'Spring 2026', coach: 'Rivers', g: 'boys', p: 62, line: 'Played the Pitt Jam Fest and the spring live period.' }
];

/* Official college roster headshots and roster lines (found 12/1/2026 on each school's athletics site). */
(function (E) {
  var R = {
    'Jayden Henriquez': ['jayden-henriquez', 'G', '6-0', 'So.', 'Hofstra Athletics, 2024-25 roster'],
    'Mark Reeves Jr.': ['mark-reeves-jr', 'G', '6-4', 'Fr.', 'Manhattanville Athletics'],
    'Amare Collins': ['amare-collins', '', '5-10', 'Fr.', 'SUNY Cobleskill Athletics'],
    'Chris Williams': ['chris-williams', 'G', '5-11', 'So.', 'Fredonia Athletics'],
    'Raymond Kinnard': ['raymond-kinnard', 'G', '5-11', 'Fr.', 'Mount Saint Vincent Athletics'],
    'Ajanni Flemming': ['ajanni-flemming', 'G', '6-2', 'So.', 'Brockport Athletics'],
    'Tyler Kuhn': ['tyler-kuhn', 'G', '6-0', 'Sr.', 'Manhattanville Athletics'],
    'Nick Ruisi': ['nick-ruisi', 'F', '6-6', 'Sr.', 'Scranton Athletics'],
    'Drew Feinstein': ['drew-feinstein', 'G', '6-4', 'Jr.', 'Lynn Athletics'],
    'Myles Cumberland': ['myles-cumberland', 'G', '5-10', 'Sr.', 'Adelphi Athletics'],
    'Derek Reed': ['derek-reed', 'G', '6-1', '', 'Farmingdale State Athletics'],
    'Aaron Rodriguez': ['aaron-rodriguez', 'G', '5-11', 'Sr.', 'SUNY Canton Athletics'],
    'Austyn Wrynn': ['austyn-wrynn', 'F', '6-5', 'Jr.', 'St. Joseph\'s Brooklyn Athletics'],
    'Deshawn Wilson': ['deshawn-wilson', 'F', '6-4', 'Fr.', 'Manhattanville Athletics'],
    'Jackson Carey': ['jackson-carey', 'G', '6-2', 'So.', 'Hobart Athletics'],
    'Jaden Battle': ['jaden-battle', 'G', '6-1', 'Jr.', 'Mercy Athletics'],
    'Stevie Williams': ['stevie-williams', 'G', '6-0', 'So.', 'Fredonia Athletics']
  };
  E.college.forEach(function (c) {
    var r = R[c.name]; if (r) { c.ph = r[0]; c.pos = r[1]; c.ht = r[2]; c.cy = r[3]; c.credit = r[4]; c.p = null; }
    if (c.name === 'Malachi Moore') { c.pos = 'G'; c.ht = '6-4'; c.cy = 'Sr.'; }
    if (c.name === 'Derek Reed') { c.school = 'Farmingdale State College'; c.note = 'Started at SUNY Fredonia, then moved to Farmingdale State.'; }
    if (c.name === 'Jack Loeffler') c.p = null;
    if (c.name === 'Justin Ortiz') c.p = 94;
  });
})(window.EYA);

/* Instagram post for each news item (club's own posts). */
window.EYA.igPost = {"2": "https://www.instagram.com/p/DewwAVqve8P/", "3": "https://www.instagram.com/p/DgYXOE2iah7/", "5": "https://www.instagram.com/p/DgBklBfhI4_/", "7": "https://www.instagram.com/p/Df-JiG5p-3c/", "9": "https://www.instagram.com/p/DfgD6cZpyer/", "15": "https://www.instagram.com/p/DfN0BC0JtXz/", "23": "https://www.instagram.com/p/DeX8elSiVbB/", "26": "https://www.instagram.com/p/DeAB8dVJoP-/", "31": "https://www.instagram.com/p/DdhvIj5J5r3/", "36": "https://www.instagram.com/p/Db9U6B3pF6Q/", "64": "https://www.instagram.com/p/DYiBzHFPKEl/", "70": "https://www.instagram.com/reel/DYFTv3Xv8S-/", "78": "https://www.instagram.com/reel/DWrdsyYCWTj/", "79": "https://www.instagram.com/p/DWh1TdwCdIB/", "81": "https://www.instagram.com/p/DWYrhFrj8l5/", "82": "https://www.instagram.com/p/DVrtlfRiY7V/", "85": "https://www.instagram.com/p/DUqPaJBjcVy/", "98": "https://www.instagram.com/p/DSVlKQRiQfs/", "99": "https://www.instagram.com/p/DRu7qN1iUM3/", "130": "https://www.instagram.com/p/DJuMiOWNZ9O/", "163": "https://www.instagram.com/p/DD2jNKXy8Mb/", "209": "https://www.instagram.com/p/C329P_duX9w/"};
