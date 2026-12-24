/* USSSA New York Pride sample site: all content lives here. */
window.PRIDE = {
  club: {
    name: 'USSSA New York Pride', phone: '716-864-8009', phone2: '716-316-5116', email: 'scott.zak@usssanewyorkpride.com',
    site: 'https://www.usssanewyorkpride.com', fb: 'https://www.facebook.com/usssanewyorkpride/', ig: 'https://www.instagram.com/usssanewyorkpride/',
    maps: 'https://www.google.com/maps/search/?api=1&query=4545+Transit+Rd+Williamsville+NY+14221'
  },
  teams: [
    { id: '18u-navy', age: '18U', name: 'Navy', coach: 'Nick Thomas', asst: 'Cory Colpetzer, Mike Almekinder', c: '#1b2d63', ink: '#ffffff', photo: 'thaw22', photoCap: 'Navy after winning the USSSA January Thaw at the Wyoming Valley Sports Dome, 2022. This photo is on the team\'s page today.' },
    { id: '18u-lemon', age: '18U', name: 'Lemon', coach: 'Coach O\'Neill', c: '#f7df3f', ink: '#16254e' },
    { id: '16u-lime', age: '16U', name: 'Lime', coach: 'Don Digiacomo', c: '#b9dc3a', ink: '#16254e', board: '16U Lime' },
    { id: '16u-diamond', age: '16U', name: 'Diamond', coach: 'Coach Genovese', c: '#d5e8f3', ink: '#16254e' },
    { id: '14u-pearl', age: '14U', name: 'Pearl', coach: 'Curt Oliver', c: '#f3eee2', ink: '#16254e' },
    { id: '14u-steel', age: '14U', name: 'Steel', coach: 'Coach Frederick', c: '#7f8f9b', ink: '#ffffff' },
    { id: '12u-blue', age: '12U', name: 'Blue', coach: 'Ed Clark', asst: 'Don Digiacomo, Vinnie Puccio, Lilly Bromstead', student: 'Raegan Russell', c: '#2459c4', ink: '#ffffff', games: 'Games are live streamed on GameChanger.',
      roster: [[1, 'Olivia T.', 2033], [2, 'Zoe H.', 2033], [3, 'Kendall B.', 2032], [8, 'Paisley J.', 2034], [11, 'Piper O.', 2033], [13, 'Avery W.', 2032], [15, 'Abigail F.', 2033], [17, 'Elliot M.', 2033], [21, 'Sophie D.', 2033], [33, 'Alexa Z.', 2033], [99, 'Lucy K.', 2033]] },
    { id: '10u-valkyrie', age: '10U', name: 'Valkyrie', coach: 'Jason Francobandiero', c: '#c8202f', ink: '#ffffff' },
    { id: '8u-onyx', age: '8U', name: 'Onyx', coach: 'Coach Oliverio', c: '#1b1c21', ink: '#ffffff' }
  ],
  /* 16U and older only, from the club's own 2025-26 rosters and profile pages */
  players: [
    { id: 'raegan-russell', n: 'Raegan Russell', num: 1, y: 2027, pos: 'OF', bt: 'Right / Right', hs: 'Saint Mary\'s High School', team: '16U Lime', note: 'Also a student coach with 12U Blue this season.' },
    { id: 'jessica-lindhurst', n: 'Jessica Lindhurst', num: 7, y: 2027, pos: 'P, OF', bt: 'Right / Right', ht: '5\'8"', hs: 'North Tonawanda High School', team: '18U Black', major: 'Nursing or Education', st: 'Uncommitted',
      bat: { yr: '2026', v: [['AVG', '.375'], ['OBP', '.483'], ['SLG', '.417'], ['Games', 13], ['Hits', 9], ['2B', 1], ['RBI', 4]] },
      pit: { yr: '2026', v: [['ERA', '1.299'], ['K', 44], ['IP', 32], ['Games', 8]], mph: [['Fastball', 58], ['Curve', 55], ['Screwball', 55], ['Change', 50]] },
      aw: ['Niagara Frontier League Pitcher of the Year, 2026', 'All WNY 1st Team, 2026', 'Niagara Frontier League 1st Team All-Star, 2026', 'Bee Group Pitcher of the Year, 2026', 'GNN All Area Team, 2026', 'North Tonawanda Varsity MVP, 2026', 'Section VI Class AA champion, 2026', 'Niagara Frontier League undefeated champion, 2026'], act: 'National Honor Society, High Honor Roll' },
    { id: 'jayde-leroy', n: 'Jayde Leroy', num: 15, y: 2027, pos: 'RHP, 3B', bt: 'Right / Right', hs: 'Saint Mary\'s High School', team: '16U Lime', act: 'Varsity volleyball' },
    { id: 'elaina-stappenbeck', n: 'Elaina Stappenbeck', num: 15, y: 2027, pos: 'P, 1B', bt: 'Right / Right', ht: '5\'7"', hs: 'Clarence High School', team: '18U Black', major: 'Accounting / Finance', st: 'Uncommitted',
      bat: { yr: '2025', v: [['AVG', '.339'], ['OBP', '.379'], ['SLG', '.387'], ['Games', 33], ['Hits', 21], ['2B', 3], ['RBI', 10], ['SB', 2]] },
      pit: { yr: '2025', v: [['ERA', '2.243'], ['K', 110], ['IP', '112.1'], ['Games', 19]], mph: [['Fastball', 60], ['Curve', 59], ['Drop', 58], ['Rise', 57], ['Change', '47 to 48']] },
      aw: ['Scholar Athlete, 2024 to 2026', 'ECIC Honorable Mention, 2025', 'Sportsmanship Award, 2025'], act: 'National Honor Society, High Honor Roll' },
    { id: 'tessa-oneil', n: 'Tessa O\'Neil', num: 77, y: 2027, pos: 'C, Utility', bt: 'Right / Right', hs: 'Frontier High School', team: '16U Lime' },
    { id: 'molly-earsing', n: 'Molly Earsing', num: 14, y: 2028, pos: '1B, LHP', bt: 'Left / Left', ht: '5\'5.5"', hs: 'Alden High School', team: '16U Lime',
      bat: { yr: '2024-25', v: [['AVG', '.636'], ['OBP', '.693'], ['SLG', '.848'], ['Games', 45], ['Hits', 71], ['2B', 10], ['3B', 4], ['HR', 2], ['RBI', 35], ['SB', 14]] }, run: [['Contact to 1st', '3.55'], ['Home to home', '13.17']] },
    { id: 'kendall-griffey', n: 'Kendall Griffey', num: 12, y: 2028, pos: 'RHP, SS, Utility', bt: 'Right / Right', ht: '5\'5"', hs: 'West Seneca West Senior High School', team: '16U Lime',
      bat: { yr: '2024-25', v: [['AVG', '.423'], ['OBP', '.519'], ['SLG', '.703'], ['Games', 47], ['Hits', 47], ['2B', 10], ['HR', 7], ['RBI', 43], ['SB', 8]] } },
    { id: 'samantha-waiss', n: 'Samantha Waiss', num: 7, y: 2028, pos: '2B, SS', bt: 'Right / Right', ht: '4\'11"', hs: 'Alden High School', team: '16U Lime', act: 'Soccer',
      bat: { yr: '2024-25', v: [['AVG', '.436'], ['OBP', '.509'], ['SLG', '.574'], ['Games', 38], ['Hits', 41], ['2B', 9], ['3B', 2], ['RBI', 33], ['SB', 7]] }, run: [['Contact to 1st', '3.36'], ['Home to home', '13.01']] },
    { id: 'jenna-fryberger', n: 'Jenna Fryberger', num: 33, y: 2028, pos: '3B, OF', bt: 'Right / Right', ht: '5\'6"', hs: 'Fredonia High School', team: '16U Lime', act: 'Varsity swimming',
      aw: ['3rd Team All NYS Class B, 2025', '1st Team All WNY Small Schools, 2025', '1st Team CCAA Div 1, 2025'] },
    { id: 'cayla-dycha', n: 'Cayla Dycha', num: 28, y: 2028, pos: 'RHP, OF, 1B', bt: 'Right / Right', ht: '5\'9"', hs: 'Frontier High School', team: '16U Lime', run: [['Contact to 1st', '3.36'], ['Home to home', '13.07']] },
    { id: 'juliana-conlon', n: 'Juliana Conlon', num: 2, y: 2028, pos: 'C, 2B, 3B', bt: 'Right / Right', hs: 'Lancaster High School', team: '16U Lime' },
    { id: 'calie-puccio', n: 'Calie Puccio', num: 4, y: 2028, pos: '2B, OF', bt: 'Right / Right', hs: 'Lancaster High School', team: '16U Lime' },
    { id: 'isabella-digiacomo', n: 'Isabella Digiacomo', num: 20, y: 2028, pos: '3B, OF, 1B', bt: 'Right / Right', hs: 'Lancaster High School', team: '16U Lime' },
    { id: 'allison-moberg', n: 'Allison Moberg', num: 24, y: 2028, pos: 'OF', bt: 'Right / Right', hs: 'Lancaster High School', team: '16U Lime' },
    { id: 'sample', sample: true, n: 'Sample Player', num: 10, y: 2028, pos: 'SS, 2B', bt: 'Left / Right', ht: '5\'6"', hs: 'Sample High School', team: '16U Sample', major: 'Biology', st: 'Uncommitted',
      bat: { yr: '2026', v: [['AVG', '.400'], ['OBP', '.470'], ['SLG', '.560'], ['Games', 40], ['Hits', 48], ['2B', 9], ['3B', 2], ['HR', 2], ['RBI', 30], ['SB', 15]] }, run: [['Contact to 1st', '2.95'], ['Home to home', '12.40']],
      aw: ['A line for each all-league, all-state or academic award'], act: 'Student council', note: 'A short note in the player\'s own words goes here: what she is working on, what she wants from a college program.' }
  ],
  /* [name, college, place, class, photo?, note] */
  alumni: [
    ['Emma Hurley', 'Niagara University', 'Lewiston, NY', 2026], ['Haley Hebeler', 'Hilbert College', 'Hamburg, NY', 2026], ['Ella Marshall', 'Mount St. Mary\'s University', '', 2026],
    ['Taylor Albert', 'SUNY Brockport', 'Brockport, NY', 2022], ['Tatiana Boyd', 'D\'Youville College', 'Buffalo, NY', 2022], ['Alexis Glemb', 'NCCC', 'Sanborn, NY', 2022], ['Lauren Travis', 'NCCC', 'Sanborn, NY', 2022], ['Jessica Eagan', 'NCCC', 'Sanborn, NY', 2022], ['Megan Galbraith', 'Buffalo State College', 'Buffalo, NY', 2022],
    ['Zoey Kota', 'St. Bonaventure University', 'St. Bonaventure, NY', 2021], ['Abbey Roeser', 'Canisius College', 'Buffalo, NY', 2021], ['Gabby Rodriguez', 'Niagara University', 'Lewiston, NY', 2021], ['Aubrie Swaenepoel', 'Fairmont State University', 'Fairmont, WV', 2021], ['Samantha Dzierba', 'Allegheny College', 'Meadville, PA', 2021], ['Sophia Graczyk', 'Buffalo State College', 'Buffalo, NY', 2021], ['Ella Susi', 'Buffalo State College', 'Buffalo, NY', 2021], ['Courtney Adamo', 'D\'Youville College', 'Buffalo, NY', 2021], ['Ally Beardi', 'D\'Youville College', 'Buffalo, NY', 2021], ['Alexis Alguire', 'Medaille College', 'Buffalo, NY', 2021], ['Rachel Scharf', 'Houghton College', 'Houghton, NY', 2021], ['Brionna Russell', 'Hilbert College', 'Hamburg, NY', 2021],
    ['Martha Balthasar', 'University at Buffalo', 'Buffalo, NY', 2020], ['Gabi Vasi', 'Gannon University', 'Erie, PA', 2020], ['Jordyn Smith', 'Medaille College', 'Buffalo, NY', 2020], ['Kaitlyn Alguire', 'D\'Youville College', 'Buffalo, NY', 2020], ['McKenna Smith', 'Hilbert College', 'Hamburg, NY', 2020],
    ['Avi Peterson', 'Niagara University', 'Lewiston, NY', 2019], ['Athena Zak', 'St. Thomas Aquinas College', 'Sparkill, NY', 2019], ['Jessi Clark', 'Mercyhurst University', 'Erie, PA', 2019], ['Elizabeth Eberhardt', 'SUNY Geneseo', 'Geneseo, NY', 2019], ['Ashlee Howell', 'SUNY Geneseo', 'Geneseo, NY', 2019],
    ['Chloe McQuestion', 'Mercyhurst University', 'Erie, PA', 2018], ['Sara Pasternack', 'Rochester Institute of Technology', 'Rochester, NY', 2018], ['Rachel Makowski', 'St. John Fisher', 'Rochester, NY', 2018], ['Miranda Fish', 'Castleton University', 'Castleton, VT', 2018], ['Alaina Wyckoff', 'Penn State Behrend', 'Erie, PA', 2018], ['Alexis Young', 'Medaille College', 'Buffalo, NY', 2018], ['Kendra Evans', 'Medaille College', 'Buffalo, NY', 2018], ['Asja Johnson', 'Mercyhurst North East', 'Erie, PA', 2018], ['Mia Trietley', 'ECC', 'Buffalo, NY', 2018],
    ['Carly Bogue', 'Buffalo State College', 'Buffalo, NY', 2017, 'none'],
    ['Alexia Rose', 'Medaille College', 'Buffalo, NY', 0], ['Emily Przybysz', 'D\'Youville College', 'Buffalo, NY', 0]
  ],
  back: [
    ['Lilly Bromstead', 'coaches/lilly-bromstead', '18U Blue, class of 2025', 'Assistant coach, 12U Blue, this season'],
    ['Mia Trietley', 'alumni/mia-trietley', 'Class of 2018, ECC', 'Head coach, 14U Royal Blue, 2025-26'],
    ['Abbey Roeser', 'alumni/abbey-roeser', 'Class of 2021, Canisius', 'Head coach, Cobalt, 10U in 2022-23 and 12U in 2023-24'],
    ['Jessi Clark', 'alumni/jessi-clark', 'Class of 2019, Mercyhurst', 'Coached with Blue, 2022 to 2024'],
    ['Taylor Albert', 'alumni/taylor-albert', 'Class of 2022, Brockport', 'Assistant coach, 7/8U Grey, 2022-23']
  ],
  hsHonors: [
    ['Miranda Fish', 'Williamsville North, 2018', ['Section 6 All-WNY First Team', 'All State Class AA 5th Team', 'All ECIC Div I and II First Team']],
    ['Avi Peterson', 'Niagara Falls, 2018 and 2019', ['All State Class AA Sixth Team, 2019', 'All Niagara Frontier League 1st Team, both years', 'Honorable Mention All WNY, both years']],
    ['Gianna Fazzolari', 'Sacred Heart, 2018', ['All-State Class A Sixth Team', 'WNY Athletics All WNY First Team', 'All-Catholic First Team']],
    ['Elizabeth Eberhardt', 'Hamburg, 2018 and 2019', ['ECIC Large School 1st Team, 2019', 'ECIC Div II 1st Team, 2019', 'Section 6 All-WNY Honorable Mention, 2019']],
    ['Sara Pasternack', 'Alden, 2018', ['All WNY Small Schools First Team', 'All ECIC Div III and IV First Team', 'All WNY Scholar Athlete']],
    ['Athena Zak', 'Sacred Heart, 2018 and 2019', ['All-Catholic First Team, both years']],
    ['Martha Balthasar', 'Sacred Heart, 2019', ['All-Catholic 1st Team']],
    ['Kristen Miloshevski', 'West Seneca West, 2018 and 2019', ['ECIC Div I First Team, both years']],
    ['Rachel Makowski', 'West Seneca West, 2018', ['ECIC Div I First Team']],
    ['Ashlee Howell', 'Medina, 2018 and 2019', ['All Niagara Orleans 1st Team, 2019']]
  ],
  nationals: [
    { yr: 2023, title: 'USSSA Great Lakes Nationals', where: 'Michigan', team: 'Pride Blue', rec: '8-1', img: 'gl23', extra: ['gl23-trophy', 'gl23-ring', 'gl23-hands'] },
    { yr: 2022, title: 'USSSA 18U Nationals', where: 'Ocean City, Maryland', team: '18U Teal', rec: 'Undefeated', img: 'oc22', extra: ['oc22-ball', 'oc22-plaque', 'oc22-rings'] },
    { yr: 2021, title: 'USSSA Great Lakes Nationals', where: '', team: 'Pride Teal', rec: '', img: 'gl21', extra: ['gl21-three', 'gl21-rings'] },
    { yr: 2020, title: 'USSSA Eastern Nationals', where: '', team: '18U Red', rec: '8-0', img: 'east20', extra: ['east20-rings', 'east20-plaque', 'east20-ring'], note: 'Avi Peterson was Offensive MVP, Taylor Albert was Defensive MVP and Madi Balk was Pitching MVP and tournament MVP.' }
  ],
  /* [year, finish, event, team, photo] */
  titles: [
    [2023, 'Champions', '18U Erie Sports Center Softball Winter Classic', 'Blue, playing up at 18U', 'erie23'],
    [2022, 'Champions', 'Lou Gehrig Summer Classic, 14U Gold', '14U Green', 'gehrig22'], [2022, 'Champions', 'Big Red Blast, Mentor, OH (6-0)', '14U Blue', 'bigred22'], [2022, 'Champions', 'Lancaster Coca Cola Classic, Gold', '14U Blue', 'lancaster22'], [2022, '2nd place', 'USSSA Western Pennsylvania Memorial Day NIT', '14U Green', ''],
    [2022, 'Champions', 'Cabin Fever III, Pennsylvania', '14U Blue', 'cabin22b'], [2022, 'Champions', 'Cabin Fever II, Wilkes-Barre, PA', '18U Teal, two titles in one weekend', 'cabin22'], [2022, 'Champions', 'Winter Thaw, Wilkes-Barre, PA', '12U Navy', 'thaw22'], [2022, 'Champions', 'New Years Bash, Wyoming Valley Sports Dome', 'Green', 'bash22'], [2022, 'Champions', 'New Years Blast, Thiel College', 'Blue, playing up at 16U', 'thiel22'],
    [2021, 'Champions', 'Monster Mash, Sandusky, OH', '14U Green', 'monster21'], [2021, 'Champions', 'Orchard Park tournament, Gold', '12U Maroon', 'op21'], [2021, 'Champions', 'USA Showcase, Lancaster, PA', '18U Teal', 'usa21'],
    [2019, 'Champions', 'Crown Trophy Fall Challenge NIT, Sterling, VA', '18U Red', 'sterling19'], [2019, '2nd place', 'USSSA Nationals, East Hartford, CT', '18U Red', 'ct19'], [2019, 'Champions', 'Evans tournament', '14U Red Stewart', ''],
    [2018, 'Champions', 'Memorial Day Super NIT, Sterling, VA', '16U Zak', 'sterling18'], [2018, 'Champions', '18U Summer Kickoff, Lockport', '16U Zak, playing up', ''], [2018, 'Champions', '14U Evans Tournament', '14U Stewart', 'evans18'],
    [2017, 'Champions', 'USSSA Breast Cancer Awareness NIT, Virginia', '16U Zak', ''], [2017, 'Champions', '16U Cayuga Fall Frenzy', '16U Zak', 'fall17'], [2017, 'Champions', '19U Dazzler', '16U Red', 'dazzler17'], [2017, 'Champions', '18U Clarence Tournament', '16U Zak, playing up', ''],
    [2016, 'Champions', 'Cayuga Fall Frenzy, 14U Gold', '14U Red Shanahan', 'fallfrenzy16']
  ],
  /* the club's own 2027 list on its tournament page: age -> teams registered on Dec 24, 2026. Limit is 12 per age. */
  events: [
    { id: 'fling', name: 'Spring Fling', from: '2027-05-14', to: '2027-05-16', gg: 4, cap: 12, reg: { '10U': 7, '12U': 5, '14U': 7 } },
    { id: 'smack', name: 'Summer Smackdown', from: '2027-06-11', to: '2027-06-13', gg: 4, cap: 12, reg: { '10U': 0, '12U': 1, '14U': 3, '16U': 4, '18U': 4 } },
    { id: 'mardi', name: 'Mardi Gras', from: '2027-07-16', to: '2027-07-18', gg: 4, cap: 12, reg: { '10U': 5, '12U': 2, '14U': 3, '16U': 4, '18U': 1 } }
  ],
  sampleFee: 695,
  pastEvents: [['Halloween Havoc', 'October 9 to 11, 2026', 45, '10U to 18U'], ['Summer Smackdown', 'June 12 to 14, 2026', 35, '10U to Open'], ['Spring Fling', 'May 15 to 17, 2026', 22, '10U to 14U'], ['Halloween Havoc', 'October 10 to 12, 2025', 53, '10U to 18U']],
  travel: [
    { team: '16U Lime', yr: 'Summer 2026', rows: [['May 29 to 31', 'Orchard Park Tournament', 'Orchard Park Little League'], ['June 5 to 7', '33rd Summer Classic', 'Lou Gehrig, East Amherst, NY'], ['June 12 to 14', 'Pride 8th Annual Summer Classic', 'Nike Base, Hamburg, NY'], ['June 19 to 21', 'Sheer Madness College Showcase', 'North Ridgeville, OH'], ['June 26 to 29', 'Battle of Lake Erie Showcase', 'Erie, PA'], ['July 10 to 12', 'Top 100 Nationals', 'Legends Field, Oswego, NY'], ['July 17 to 19', 'All Sanctioned World Series', 'Lou Berliner Sports Park, OH'], ['July 31 to August 2', 'End of Season College Showcase', 'Holding Point, Horseheads, NY']] },
    { team: '18U Black', yr: '2026', rows: [['January 24', 'Fire and Ice Tournament', 'Wyoming Valley Sports Dome'], ['May 23 to 24', 'Western PA Memorial Day College Showcase', 'Russellton, PA'], ['July 3 to 5', 'Aunt Rosie\'s 18U Tournament', 'Northtown Center'], ['July 17 to 19', 'D1 Great Lakes Championship', 'Victory Sports Park'], ['July 31 to August 2', 'Tournament of Champions', 'Legends Softball Fields']] }
  ],
  docs: [
    ['Softball_Recruiting_101.pdf', 'Softball Recruiting 101', 'A guide for the whole process'], ['letterwriting.pdf', 'Writing to college coaches', 'How to write that first letter'], ['MakingASkillsVideo.pdf', 'Making a skills video', 'What to film and how'], ['Quick_Reference_Sheet.pdf', 'NCAA Eligibility Center', 'Quick reference guide'], ['GPAConversion.pdf', 'GPA conversion chart', 'Per the College Board']
  ],
  news: [
    { d: 'Season 2026-27', t: 'Nine teams this season, 8U to 18U', p: 'Tryouts are complete and rosters post soon. A player at any age level can still ask Scott Zak for an individual tryout.', l: ['tryouts.html', 'Ask for a tryout'], img: 'huddle' },
    { d: 'Summer 2027', t: 'Three Pride tournaments are open for sign up', p: 'Spring Fling is May 14 to 16, Summer Smackdown is June 11 to 13 and Mardi Gras is July 16 to 18. Four game guarantee at all three.', l: ['tournaments.html', 'See divisions and sign up'], img: 'smack23' },
    { d: 'Class of 2026', t: 'Three college commitments from 18U Black', p: 'Emma Hurley chose Niagara University, Haley Hebeler chose Hilbert College and Ella Marshall chose Mount St. Mary\'s University.', l: ['commits.html', 'All Pride alumni'], img: 'studio' },
    { d: 'October 9 to 11, 2026', t: '45 teams registered for Halloween Havoc', p: 'Five age groups, 10U through 18U, in the second year of the Pride\'s October tournament.', l: ['tournaments.html', 'Next up: Spring Fling'], img: 'black-gold' },
    { d: 'July 9, 2023', t: 'We are national champions', p: 'Pride Blue won the USSSA Great Lakes Nationals in Michigan and finished the tournament 8-1.', l: ['champions.html', 'All four national titles'], img: 'gl23' },
    { d: 'Winter 2023', t: 'Blue wins the 18U Erie Winter Classic', p: 'Playing up at 18U, Pride Blue beat the Lady Lookouts and West Hills on the way to the championship.', l: ['champions.html', 'More titles'], img: 'erie23' },
    { d: 'Summer 2022', t: '18U Teal goes undefeated at Nationals', p: 'Pride Teal won the 18U Nationals in Ocean City, Maryland without a loss.', l: ['champions.html', 'More titles'], img: 'oc22' }
  ],
  spp: [['20,000+', 'square feet under one roof'], ['12', 'batting cages on turf'], ['6', 'pitching mounds, at 46, 54 and 60 feet'], ['100 x 100', 'foot full size turf field, plus a 60 x 60 foot field']],
  gallery: [["studio", 1600, 1330, "16U Black, 2024-25"], ["gl23", 1000, 667, "USSSA Great Lakes National champions, July 2023"], ["gl23-trophy", 853, 1280, "2023 USSSA National Championships trophy"], ["gl23-ring", 1000, 1333, "2023 championship ring"], ["gl23-hands", 1000, 1333, "Rings on, Great Lakes Nationals 2023"], ["oc22", 800, 479, "18U Teal, USSSA 18U National champions, Ocean City, MD, 2022"], ["oc22-ball", 664, 960, "18U Teal at USSSA East, 2022"], ["oc22-plaque", 883, 960, "2022 USSSA National Championships plaque"], ["oc22-rings", 697, 800, "18U Teal rings, 2022"], ["gl21", 960, 829, "Teal, USSSA Great Lakes National champions, 2021"], ["gl21-three", 720, 960, "Awards at Great Lakes Nationals, 2021"], ["gl21-rings", 720, 960, "Teal rings, 2021"], ["east20", 1008, 756, "18U Red, USSSA Eastern National champions, 8-0, 2020"], ["east20-rings", 1008, 756, "18U Red rings, 2020"], ["east20-plaque", 756, 1008, "2020 USSSA National Championships plaque"], ["east20-ring", 1008, 756, "2020 championship ring"], ["east20-mvps", 1003, 755, "Awards at Eastern Nationals, 2020"], ["erie23", 1536, 1056, "Blue wins the 18U Erie Winter Classic, playing up, 2023"], ["huddle", 733, 533, "Home run welcome, Pride Green, 2022-23"], ["hug", 1170, 785, "Pitcher and catcher, Pride Green, 2022-23"], ["green-medals", 1600, 1067, "Pride Green with medals, 2022-23"], ["green-wall", 1600, 1067, "Pride Green, 2022-23"], ["green-studio", 1600, 1067, "Pride Green indoors, 2022-23"], ["green-cold", 960, 706, "A cold weekend with Pride Green"], ["black-gold", 1600, 1261, "16U Black, 2023-24"], ["oneill-bench", 1280, 960, "On the bench, Pride Blue"], ["monster21", 526, 701, "14U Green, Monster Mash champions, Sandusky, OH, 2021"], ["hr-green", 1600, 1066, "Everybody out for a home run, New Years Blast 2022"], ["hr-tori", 1066, 720, "Home run at New Years Blast 2022"], ["ridge", 1024, 683, "At The Ridge, fall 2022"], ["ridge2", 1007, 671, "At The Ridge, fall 2022"], ["usa21", 720, 540, "18U Teal wins the USA Showcase, Lancaster, PA, 2021"], ["op21", 526, 701, "12U Maroon, Orchard Park Gold champions, 2021"], ["lancaster22", 720, 540, "14U Blue, Lancaster Coca Cola Classic Gold champions, 2022"], ["gehrig22", 720, 540, "14U Green, Lou Gehrig Summer Classic Gold champions, 2022"], ["bigred22", 1512, 1331, "14U Blue, 6-0 at the Big Red Blast, Mentor, OH, 2022"], ["cabin22", 600, 513, "18U Teal, Cabin Fever II champions, 2022"], ["cabin22b", 640, 508, "14U Blue, Cabin Fever III champions, 2022"], ["thaw22", 1170, 1121, "12U Navy wins the USSSA January Thaw, 2022"], ["thiel22", 1476, 1069, "Blue wins the New Years Blast at Thiel, playing up at 16U, 2022"], ["bash22", 713, 536, "Green wins the New Years Bash, Wyoming Valley, 2022"], ["smack23", 1600, 1200, "Pride Summer Smackdown, 2023"], ["sterling19", 1008, 756, "18U Red wins the Crown Trophy Fall Challenge NIT, Sterling, VA, 2019"], ["ct19", 960, 720, "18U Red, second at USSSA Nationals, East Hartford, CT, 2019"], ["freeze", 720, 540, "Indoors under the Pride banner"], ["sterling18", 960, 720, "16U Zak wins the Memorial Day Super NIT, Sterling, VA, 2018"], ["evans18", 960, 720, "14U Stewart wins the Evans Tournament, 2018"], ["blast16", 600, 524, "16U Blue wins the Indoor Blast, Wilkes-Barre, PA"], ["fall17", 1555, 1311, "16U Zak wins the Cayuga Fall Frenzy, 2017"], ["dazzler17", 960, 720, "16U Red wins the 19U Dazzler, 2017"], ["madness17", 1600, 1200, "16U Red wins March Madness 1, 2017"], ["blizzard17", 1101, 985, "16U Red wins the Blizzard Blast"], ["fallfrenzy16", 671, 959, "14U Red, Cayuga Fall Frenzy Gold champions, 2016"], ["jump", 600, 338, "Red, white and airborne"], ["va17", 960, 540, "Early Pride team, Virginia"], ["camp18", 960, 720, "Alex Powers camp at Sports Performance Park, November 2018"], ["camp18-cage", 720, 960, "In the cages with Alex Powers and Sierra Romero, 2018"], ["sahlens", 512, 640, "Cleats in, 12U Maroon, 2022"]]
};
