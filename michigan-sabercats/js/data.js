/* Michigan Sabercats: every fact on the site lives here. Read Dec 25, 2026.
   S1  https://www.michigansabercats.com/ (home, tryouts, events, collegecommitments, 2026-27-teams)
   S2  https://www.facebook.com/michigansabercats (club page: posts and flyers)
   S3  https://nextlevelplayers.net/ (training facility)
   S4  GameChanger public team page the club links to (Michigan Sabercats Kelly 10U, summer 2024)
   S5  svsucardinals.com and mucrusaders.com softball rosters */
window.DB = {
  club: { name: 'Michigan Sabercats', town: 'Muskegon, Michigan', phone: '(231) 578-8493', tel: '+12315788493', email: 'misabercats@gmail.com', fb: 'https://www.facebook.com/michigansabercats' }, // S1, S2
  mission: 'Our mission is to give our players the opportunity to fully develop their softball skills in a positive environment. We share a passion to play softball throughout the year and our organization encourages our teams to enter tournaments that challenge our players to play at or above their abilities so that they are challenged and strive to improve to the next level.', // S1 home page
  tryouts: { week: 'the week of August 2, 2027', ages: ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '16U', '18U', '23U'] }, // S1 tryouts page

  // teams on the club's Aug 27, 2026 flyer (S2). Coach details from club posts (S2).
  teams: [
    { id: 'nyenhuis', age: '18U', name: 'Nyenhuis', with: 'Hall', kit: 'white', face: 'nyenhuis', page: 1, coach: 'Coaches Nyenhuis and Hall', faceName: 'Coach Nyenhuis', line: 'Won three tournaments in a row in June and July 2026.' },
    { id: 'jacobs', age: '18U', name: 'Jacobs', kit: 'stripe', face: 'jacobs', page: 1, coach: 'Cody Jacobs', line: 'Four players from this team are headed to college softball.' },
    { id: 'morrissey', age: '18U', name: 'Morrissey', kit: 'blue', face: 'morrissey', page: 1, coach: 'Coach Morrissey', line: 'Two players committed for the class of 2027.' },
    { id: 'pastor', age: '16U', name: 'Pastor', kit: 'black', face: 'pastor', page: 1, coach: 'Red (Gary) Pastor', line: 'Went 5-0 at the Scenic City Showcase in November 2026.' },
    { id: 'morgan16', age: '16U', name: 'Morgan', kit: 'white', coach: 'Nick Morgan', staff: 'Kyle Finkbeiner, assistant coach' },
    { id: 'foster14', age: '14U', name: 'Foster', kit: 'blue', coach: 'Coach Foster' },
    { id: 'kolk', age: '14U', name: 'Kolk', kit: 'stripe', coach: 'Coach Kolk', line: 'Played at Muskegon Community College and Ferris State.' },
    { id: 'kelly', age: '13U', name: 'Kelly', kit: 'white', face: 'kelly', page: 1, coach: 'Coach Kelly', line: 'Won the 2025 Pumpkin Smash as a 12U team.' },
    { id: 'kevwitch', age: '13U', name: 'Kevwitch', kit: 'black', coach: 'Josh Kevwitch', line: 'More than 20 years of coaching.' },
    { id: 'geers', age: '12U', name: 'Geers', with: 'Wright', kit: 'blue', face: 'geers', coach: 'Coaches Geers and Wright', faceName: 'Coach Geers' },
    { id: 'grossenbacher', age: '12U', name: 'Grossenbacher', kit: 'white', coach: 'Matt Grossenbacher' },
    { id: 'lusk', age: '11U', name: 'Lusk', kit: 'stripe', face: 'lusk', coach: 'Coach Lusk' },
    { id: 'stephenson', age: '11U', name: 'Stephenson', kit: 'blue', face: 'stephenson', coach: 'Coach Stephenson' },
    { id: 'foster10', age: '10U', name: 'Foster', kit: 'white', coach: 'Jeremie Foster', line: 'His sixth year with the club.' },
    { id: 'greene', age: '9U', name: 'Greene', with: 'Johnston', kit: 'black', face: 'johnston', faceName: 'Ron Johnston', coach: 'Kendall Greene', staff: 'Ron Johnston, assistant coach' },
    { id: 'snyder', age: '8U', name: 'Snyder', with: 'Morgan', kit: 'blue', coach: 'Coaches Snyder and Morgan' }
  ],

  // S1 college commitments page, S2 posts. SVSU roster and Madonna bio checked on S5.
  commits: [
    { id: 'kalli-tawney', first: 'Kalli', last: 'Tawney', year: '2027', to: 'Muskegon Community College', team: '18U Jacobs', t: 'jacobs', pic: 1, w: 384, h: 438, k: 'kr' },
    { id: 'kya-tawney', first: 'Kya', last: 'Tawney', year: '2027', to: 'Muskegon Community College', team: '18U Jacobs', t: 'jacobs', pic: 1, w: 259, h: 452, k: 'kb' },
    { id: 'makenzie-jacobs', first: 'MaKenzie', last: 'Jacobs', year: '2027', to: 'Muskegon Community College', team: '18U Jacobs', t: 'jacobs', pic: 1, w: 459, h: 520, k: 'kr' },
    { id: 'hannah-hoevenaar', first: 'Hannah', last: 'Hoevenaar', year: '2027', to: 'Grace Christian University', team: '18U Jacobs', t: 'jacobs', pic: 1, w: 483, h: 624, k: 'kr' },
    { id: 'brooklyn-fischer', first: 'Brooklyn', last: 'Fischer', year: '2027', to: 'Saginaw Valley State University', team: 'Coach Morrissey\'s team', t: 'morrissey', k: 'ks' },
    { id: 'sophia-vankempen', first: 'Sophia', last: 'VanKempen', year: '2027', to: 'Hope College', team: 'Coach Morrissey\'s team', t: 'morrissey', k: 'kp' },
    { id: 'lorelei-chciuk', first: 'Lorelei', last: 'Chciuk', year: '2026', to: 'Saginaw Valley State University', team: '18U Nyenhuis', t: 'nyenhuis', k: 'kb', more: 'A freshman pitcher for the Cardinals, number 8.' },
    { id: 'dakota-dodak', first: 'Dakota', last: 'Dodak', year: '2026', to: 'Alma College', team: '18U Nyenhuis', t: 'nyenhuis', k: 'kr' }
  ],
  alumni: [
    { id: 'elizabeth-savacool', first: 'Elizabeth', last: 'Savacool', to: 'Madonna University', team: 'Sabercats from 9U to 23U, Coach Pastor', t: 'pastor', k: 'kr', photo: 'savacool', w: 900, h: 1143, alt: 'Elizabeth Savacool, on the right in number 22, holds a 2026 NAIA national champion plaque with a Madonna teammate', more: 'Won the 2026 NAIA national championship with Madonna, the first in the program\'s history. She is on the right, number 22.' },
    { id: 'halle-mockridge', first: 'Halle', last: 'Mockridge', to: 'Northern Michigan University', team: 'Coach Pastor\'s team', t: 'pastor', k: 'kb', photo: 'mockridge', w: 702, h: 891, alt: 'Halle Mockridge pitching for the Sabercats', more: 'Plays club softball at Northern Michigan University. National Club Softball Association Division II player of the week, April 2026.' }
  ],

  // S2 captions. Months only, because the exact days are the dates of the posts.
  wins: [
    { d: 'November 7 and 8, 2026', team: '16U Pastor', t: 'pastor', what: 'Scenic City Showcase', where: 'Ringgold, Georgia', res: '5-0', img: 'scenic-2026', w: 1266, h: 530, txt: 'Five games, five wins, the last one on a walk off.' },
    { d: 'July 2026', team: '18U Nyenhuis', t: 'nyenhuis', what: 'Michigan Blue Chip Summer Slam', res: 'Champions', img: 'rings-2026', w: 1600, h: 1100, txt: 'The third tournament win in a row, and the one with rings.' },
    { d: 'June 2026', team: '18U Nyenhuis', t: 'nyenhuis', what: 'Firestix Showcase', res: 'Champions', img: 'firestix-2026', w: 1102, h: 803, txt: 'Two in a row.' },
    { d: 'June 2026', team: '18U Nyenhuis', t: 'nyenhuis', what: 'Michigan Generals Ultimate Fastpitch Showcase', res: 'Champions, 9-0', img: 'generals-2026', w: 1326, h: 625, txt: 'Nine games, nine wins, and the start of the run.' },
    { d: 'September 2025', team: '12U Kelly', t: 'kelly', what: '7th Annual Pumpkin Smash', where: 'Muskegon', res: 'Champions', img: 'pumpkin-2025', w: 1228, h: 841, txt: 'Won the club\'s own tournament and took home the Michigan shaped trophy.' },
    { d: 'July 2025', team: '18U Willea', what: 'Sunset Showdown', where: 'Boyne City and Charlevoix', res: 'Champions', img: 'sunset-2025', w: 1500, h: 1054, txt: 'High school division champions, with the lake behind them.' },
    { d: 'July 2025', team: '14U Pastor, 16U Geoghan and 18U Jozsa', what: 'Michigan College Exposure Tournament', res: 'Three golds', img: 'exposure-2025', w: 1240, h: 839, txt: 'Three Sabercats teams won gold on the same weekend.' }
  ],

  photos: [
    ['rings-2026', 1600, 1100, '18U Nyenhuis, Michigan Blue Chip Summer Slam champions, July 2026'],
    ['morrissey-16u', 1400, 957, 'Coach Morrissey\'s 16U team, 2025-26'],
    ['mockridge', 702, 891, 'Halle Mockridge in the circle for the Sabercats'],
    ['sunset-2025', 1500, 1054, '18U Willea, Sunset Showdown champions, July 2025'],
    ['johnston-9u', 1300, 983, 'Coach Johnston\'s 9U team, 2025-26'],
    ['firestix-2026', 1102, 803, '18U Nyenhuis, Firestix Showcase champions, June 2026'],
    ['geoghan-16u', 1500, 767, 'Coach Geoghan\'s 16U team'],
    ['jozsa-18u', 1200, 1030, 'Coach Jozsa\'s 18U team'],
    ['pumpkin-2025', 1228, 841, '12U Kelly, 2025 Pumpkin Smash champions'],
    ['willea-17u', 1300, 887, 'Coach Willea\'s 17U team'],
    ['generals-2026', 1326, 625, '18U Nyenhuis, Michigan Generals showcase champions, June 2026'],
    ['aebig-12u', 1200, 860, 'Coach Aebig\'s 12U team, 2025-26'],
    ['scenic-2026', 1266, 530, '16U Pastor at the Scenic City Showcase in Georgia, November 2026'],
    ['exposure-2025', 1240, 839, 'Michigan College Exposure Tournament champions, July 2025'],
    ['bluechip-2025', 1044, 781, '18U Willea, runner up of 32 teams, Blue Chip Summer Slam, July 2025']
  ],

  // S1 events page flyer, S2
  smash: { n: '8th', dates: 'September 26 and 27, 2026', ages: '9U, 10U, 11U, 12U and 13U', format: 'Four game guarantee. Pool play seeds you into a single elimination bracket.', fee: '$600',
    fields: [['Ross Park', '82 Randall Rd, North Muskegon'], ['Fruitport varsity field', '357 N. 6th Ave, Fruitport'], ['Beach Field', '2741 Heights Ravenna Rd, Muskegon']] },

  news: [
    { d: 'December 10, 2026', h: 'Three from 18U Jacobs pick Muskegon Community College', p: 'Kalli Tawney, MaKenzie Jacobs and Kya Tawney are all headed to Muskegon Community College, announced within two days. All three graduate in 2027.', a: ['commits.html', 'See every commit'], tri: ['kalli-tawney', 'makenzie-jacobs', 'kya-tawney'] },
    { d: 'November 8, 2026', h: '16U Pastor goes 5-0 in Georgia', p: 'The team won all five games at the Scenic City Showcase in Ringgold, Georgia, the last one on a walk off.', a: ['team-pastor.html', '16U Pastor'], img: ['scenic-2026', 1266, 530] },
    { d: 'November 2, 2026', h: 'Hannah Hoevenaar commits to Grace Christian University', p: 'The 18U Jacobs senior will play college softball at Grace Christian.', a: ['team-jacobs.html', '18U Jacobs'] },
    { d: 'September 26, 2026', h: 'The 8th Annual Pumpkin Smash', p: 'The club\'s own fall tournament, 9U to 13U, on three sites around Muskegon.', a: ['pumpkin-smash.html', 'About the Pumpkin Smash'] },
    { d: 'August 12, 2026', h: 'No tryouts until the week of August 2, 2027', p: 'The Sabercats agreed with 15 or more area organizations to hold tryouts for the fall 2027 season later in the summer. Days, times and the location come out on the season flyer.', a: ['tryouts.html', 'Tryouts'] },
    { d: 'July 29, 2026', h: 'A record turnout', p: 'The 2026 tryouts drew the most athletes the club has ever had.', a: ['teams.html', 'This year\'s teams'] },
    { d: 'July 12, 2026', h: 'Rings for 18U Nyenhuis', p: 'The team won the Michigan Blue Chip Summer Slam, its third tournament win in a row.', a: ['wins.html', 'All the wins'], img: ['rings-2026', 1600, 1100] },
    { d: 'April 30, 2026', h: 'Halle Mockridge named Division II player of the week', p: 'The former Sabercat plays club softball at Northern Michigan University. The award comes from the National Club Softball Association.', a: ['commits.html#alumni', 'Sabercats in college'] }
  ],

  // S3
  nlp: { name: 'Next Level Players', addr: '4979 E. Apple Ave, Muskegon, MI 49442', phone: '(616) 820-6023', tel: '+16168206023', url: 'https://www.nextlevelplayers.net/' }
};
