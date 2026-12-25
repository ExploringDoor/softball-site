/* Batters Box Baseball sample. Every block notes the page it was read from on Dec 24, 2026. */
window.B = {
  name: 'Batters Box Baseball',
  email: 'info@boxbaseball.org',                   // boxbaseball.org/teams-and-coaches/ and /membership/, and the club's Oct 29, 2026 Facebook post
  addr: ['456 Keough Road', 'Collierville, TN 38017'], // boxbaseball.org footer
  map: 'https://www.google.com/maps/search/?api=1&query=456+Keough+Road+Collierville+TN+38017',
  fb: 'https://www.facebook.com/battersboxbaseball',
  ig: 'https://www.instagram.com/battersbox',

  /* boxbaseball.org/teams-and-coaches/ : "2025-2026 TEAMS AND Coaches" */
  teams: [
    { s: '7u', age: 7, n: '7U', lvl: '', c: 'Daniel Crawley' },
    { s: '8u', age: 8, n: '8U', lvl: '', c: 'Robert Morris' },
    { s: '9u-white', age: 9, n: 'White', lvl: '', c: 'Robert Morgan' },
    { s: '9u-black', age: 9, n: 'Black', lvl: '', c: 'Cody Kennedy' },
    { s: '10u-white', age: 10, n: 'White', lvl: '', c: 'Robby Graham' },
    { s: '10u-red', age: 10, n: 'Red', lvl: '', c: 'Jason Young' },
    { s: '10u-black', age: 10, n: 'Black', lvl: '', c: 'Anthony Albonetti' },
    { s: '11u-white', age: 11, n: 'White', lvl: 'AA', c: 'Johnathan Millikin' },
    { s: '11u-red', age: 11, n: 'Red', lvl: 'AA/AAA', c: 'Ridge Riley and Drew Wyrick' },
    { s: '11u-black', age: 11, n: 'Black', lvl: 'AAA/Major', c: 'Wyn Diggs' },
    { s: '12u-gray', age: 12, n: 'Gray', lvl: 'AA', c: 'Derek Altenburg' },
    { s: '12u-white', age: 12, n: 'White', lvl: 'AA', c: 'Chad Gilbert' },
    { s: '12u-red', age: 12, n: 'Red', lvl: 'AA/AAA', c: 'Jeff Baumtrog' },
    { s: '13u-gray', age: 13, n: 'Gray', lvl: 'AA', c: 'Hank Weaver' },
    { s: '13u-white', age: 13, n: 'White', lvl: 'AA', c: 'Christopher Watts' },
    { s: '13u-red', age: 13, n: 'Red', lvl: 'AAA', c: 'Kizer Clemmer' },
    { s: '13u-black', age: 13, n: 'Black', lvl: 'AAA', c: 'Casey Nerren' },
    { s: '14u-prime', age: 14, n: 'Prime', lvl: 'AA', c: 'Jon Moss' },
    { s: '14u-select', age: 14, n: 'Select', lvl: 'AAA', c: 'Jeff Goodwin' }
  ],

  /* boxbaseball.org/youth-teams/ : "2026-2027 TRYOUT DATES/TIMES" (June and July 2026) */
  mainTryouts: [
    [7, 'Saturday, June 27', '12:00 PM'], [8, 'Saturday, June 27', '2:30 PM'], [9, 'Saturday, June 27', '5:00 PM'],
    [10, 'Wednesday, July 8', '5:30 PM'], [11, 'Saturday, June 27', '9:30 AM'], [12, 'Friday, July 10', '5:30 PM'],
    [13, 'Thursday, July 9', '5:30 PM'], [14, 'Tuesday, July 7', '5:30 PM']
  ],

  /* Roster and numbers: tournaments.prepbaseballreport.com, Batters Box Scout team page (2026 season, coach Cory Sumner).
     Bats/throws, positions and best marks: each player's public Prep Baseball profile, where the travel team is a Batters Box team.
     Preston Sumner and Garrett Stephens (2027): Prep Baseball profiles, travel team "Batters Box Scout" / "Batters Box Scout Team". */
  players: [
    { s: 'preston-sumner', n: 'Preston Sumner', y: 2027, p: ['SS', '2B'], b: 'L', t: 'R',
      m: [['Exit velocity', '104.8 mph', 'May 26, 2026'], ['Average exit velocity', '96.7 mph', 'Feb 8, 2026'], ['Bat speed', '78.8 mph', 'May 26, 2026'], ['Hard hit rate', '80%', 'Jul 21, 2026'], ['Infield velocity', '89 mph', 'Feb 8, 2026'], ['60 yard dash', '7.08 sec', 'May 26, 2026']] },
    { s: 'garrett-stephens', n: 'Garrett Stephens', y: 2027, p: ['OF', '2B'], b: 'L', t: 'R', com: 'Mississippi Christian',
      m: [['Exit velocity', '102.8 mph', 'May 26, 2026'], ['Average exit velocity', '90.9 mph', 'Jul 21, 2026'], ['Longest ball', '379 ft', 'May 26, 2026'], ['60 yard dash', '6.62 sec', 'May 26, 2026'], ['Outfield velocity', '88 mph', 'May 26, 2026']] },
    { s: 'gavin-jourdan', n: 'Gavin Jourdan', no: 0, y: 2028, p: ['LHP', 'OF'], b: 'L', t: 'L',
      m: [['Fastball, top', '78 mph', 'Jun 18, 2026'], ['Fastball, range', '76 to 78 mph', 'Jun 18, 2026'], ['Curveball', '67 to 71 mph', 'Jun 18, 2026'], ['Exit velocity', '85.7 mph', 'Sep 7, 2025'], ['60 yard dash', '7.24 sec', 'Sep 7, 2025'], ['Outfield velocity', '72 mph', 'Sep 7, 2025']] },
    { s: 'jayden-taitano', n: 'Jayden Taitano', no: 7, y: 2028, p: ['SS', 'RHP'], b: 'R', t: 'R', m: [] },
    { s: 'brady-sumner', n: 'Brady Sumner', no: 5, y: 2029, p: ['3B', 'C'], b: 'R', t: 'R',
      m: [['Exit velocity', '104 mph', 'Feb 7, 2026'], ['Average exit velocity', '100.1 mph', 'Feb 7, 2026'], ['Bat speed', '89.8 mph', 'Aug 1, 2026'], ['Longest ball', '386 ft', 'May 26, 2026'], ['60 yard dash', '7.23 sec', 'May 26, 2026'], ['Infield velocity', '88 mph', 'Feb 7, 2026'], ['Fastball, top', '87 mph', 'Jun 18, 2026']] },
    { s: 'chase-chaney', n: 'Chase Chaney', no: 24, y: 2029, p: ['C', 'RHP'], b: 'R', t: 'R',
      m: [['Exit velocity', '84.9 mph', 'Sep 7, 2025'], ['Longest ball', '291 ft', 'Sep 7, 2025'], ['60 yard dash', '7.20 sec', 'Sep 7, 2025'], ['Pop time', '2.35 sec', 'Sep 7, 2025'], ['Fastball, top', '79 mph', 'Jul 3, 2025']] },
    { s: 'tyson-crawford', n: 'Tyson Crawford', no: 29, y: 2029, p: ['RHP', 'OF'], b: 'R', t: 'R',
      m: [['Fastball, top', '79 mph', 'Jun 18, 2026'], ['Fastball, range', '75 to 79 mph', 'Jun 18, 2026'], ['Changeup', '73 to 74 mph', 'Sep 7, 2025'], ['Slider', '66 to 69 mph', 'Jun 18, 2026'], ['Exit velocity', '83.1 mph', 'Sep 7, 2025'], ['60 yard dash', '7.94 sec', 'Sep 7, 2025']] },
    { s: 'ryker-dyer', n: 'Ryker Dyer', no: 51, y: 2029, p: ['OF', 'LHP'], b: 'L', t: 'L',
      m: [['Exit velocity', '82.6 mph', 'Sep 7, 2025'], ['Longest ball', '304 ft', 'Sep 7, 2025'], ['Outfield velocity', '76 mph', 'Jun 16, 2026'], ['60 yard dash', '7.24 sec', 'Mar 16, 2025'], ['30 yard dash', '4.00 sec', 'Jun 16, 2026']] },
    { s: 'stephen-leschak', n: 'Stephen Leschak', no: 15, y: 2029, p: ['RHP', 'SS'], b: 'R', t: 'R',
      m: [['Fastball, top', '80 mph', 'Jun 18, 2026'], ['Fastball, range', '78 to 80 mph', 'Jun 18, 2026'], ['Curveball', '73 to 76 mph', 'Jun 18, 2026'], ['Changeup', '66 to 69 mph', 'Jun 18, 2026'], ['Exit velocity', '88 mph', 'Sep 7, 2025'], ['60 yard dash', '7.71 sec', 'Sep 7, 2025']] },
    { s: 'william-long', n: 'William Long', no: 9, y: 2029, p: ['LHP', 'OF'], b: 'L', t: 'L',
      m: [['Fastball, top', '73 mph', 'Sep 7, 2025'], ['Fastball, range', '69 to 72 mph', 'Sep 7, 2025'], ['Changeup', '68 to 69 mph', 'Sep 7, 2025'], ['Slider', '64.3 to 65.1 mph', 'Sep 7, 2025'], ['Exit velocity', '85 mph', 'Sep 7, 2025'], ['Longest ball', '307 ft', 'Sep 7, 2025'], ['60 yard dash', '7.70 sec', 'Sep 7, 2025']] },
    { s: 'owen-lyles', n: 'Owen Lyles', no: 6, y: 2029, p: ['C', 'OF'], b: 'R', t: 'R',
      m: [['Fastball, top', '74 mph', 'Jun 18, 2026'], ['Fastball, range', '70 to 74 mph', 'Jul 3, 2025'], ['Curveball', '64 to 68 mph', 'Jul 3, 2025']] },
    { s: 'cameron-macdougall', n: 'Cameron MacDougall', no: 7, y: 2029, p: ['SS', 'RHP'], b: 'R', t: 'R',
      m: [['Exit velocity', '99.6 mph', 'May 26, 2026'], ['Average exit velocity', '91.9 mph', 'Feb 7, 2026'], ['Bat speed', '87.3 mph', 'Aug 1, 2026'], ['Longest ball', '366 ft', 'Aug 1, 2026'], ['60 yard dash', '7.04 sec', 'May 26, 2026'], ['Infield velocity', '85 mph', 'May 26, 2026'], ['Fastball, top', '84 mph', 'Feb 7, 2026']] },
    { s: 'luke-saltsman', n: 'Luke Saltsman', no: 21, y: 2029, p: ['1B', '3B'], b: 'R', t: 'R',
      m: [['Exit velocity', '95.9 mph', 'Nov 1, 2026'], ['Average exit velocity', '88.2 mph', 'Nov 1, 2026'], ['Longest ball', '362 ft', 'Nov 1, 2026'], ['Bat speed', '61.4 mph', 'Nov 1, 2026'], ['60 yard dash', '7.60 sec', 'Nov 1, 2026'], ['Infield velocity', '74 mph', 'Nov 1, 2026']] }
  ],

  /* Colleges in plain text on: prepbaseballreport.com "PBR Scout Day: Batters Box" roster (Sep 24, 2023), read Dec 24, 2026; Coker College has been Coker University since: coker.edu. */
  commits: [
    { n: 'Garrett Stephens', y: 2027, p: 'OF', c: 'Mississippi Christian', w: 'Box Scout', s: 'garrett-stephens' },
    { n: 'Brady Crenshaw', y: 2027, p: 'LHP', c: 'Coker University', w: '16U Scout, 2025' },
    { n: 'Jaden Clifton', y: 2027, p: '3B', c: 'Northeast Mississippi CC', w: '16U Elite, 2025' },
    { n: 'Christian Forrest', y: 2025, p: '2B', c: 'Arkansas State Mid-South', w: '17U Scout, 2024' },
    { n: 'Bechel Wilder', y: 2025, p: '1B', c: 'Mississippi Delta CC', w: '17U Scout, 2024' }
  ],
  /* boxbaseball.org/lessons/ : "2027 LESSON RATES/PACKAGES" (cash or check) and "Box Instructors".
     Days: battersboxbaseball.as.me calendar descriptions. */
  rates: { 30: { 1: 55, 5: 265, 10: 520 }, 45: { 1: 80, 5: 385, 10: 760 }, 60: { 1: 100, 5: 475, 10: 935 } },
  coaches: [
    { s: 'cory', n: 'Cory Sumner', r: 'Owner and Teams Director', k: ['Hitting'], d: 'Monday to Friday, very limited', img: 'cory-sumner', pos: '50% 24%',
      b: 'Co-founder of the Box. Four year Division I starter at Samford University. Over 20 years of working with hitters.' },
    { s: 'brandon', n: 'Brandon Patton', r: 'Director of Operations', k: ['Hitting', 'Pitching', 'Defense'], d: 'Monday to Friday',
      b: 'Former college player and high school head coach. The person to see about a 7U to 14U roster spot.' },
    { s: 'dave', n: 'Dave Locke', r: 'Pitching Director since 2009', k: ['Pitching', 'Throwing'], d: 'Tuesday, Wednesday, Thursday', img: 'dave-locke', pos: '50% 20%',
      b: 'Former college player and long-time high school pitching coach who has worked with hundreds of college and professional pitchers.' },
    { s: 'lee', n: 'Lee Parks', r: 'Instructor', k: ['Catching', 'Hitting', 'Pitching', 'Defense'], d: 'Monday, Thursday, Friday, Sunday', img: 'lee-parks', pos: '50% 20%',
      b: 'Former college player and head coach. Catching lessons are with Lee.' },
    { s: 'nate', n: 'Nate Sumner', r: 'Instructor and showcase coach', k: ['Hitting', 'Defense', 'Throwing'], d: 'By appointment',
      b: 'Former college player who now coaches Box showcase teams.' },
    { s: 'ridge', n: 'Ridge Riley', r: 'Instructor and 11U Red coach', k: ['Hitting', 'Defense', 'Throwing'], d: 'By appointment',
      b: 'Played for the Box, took lessons at the Box, played college baseball, and came back to coach.' }
  ],

  /* Camp flyer on boxbaseball.org, April 2026 */
  camps: [
    { id: 'c1', n: 'Session 1', d: 'June 1 to 3', k: 'All skills' },
    { id: 'c2', n: 'Session 2', d: 'June 8 to 10', k: 'All skills' },
    { id: 'c3', n: 'Session 3', d: 'June 22 to 24', k: 'All skills and tryout prep' }
  ],

  /* Club Facebook page posts, dated; boxbaseball.org for the rest */
  news: [
    { d: 'November 2026', t: '2027 lesson prices are posted', x: 'A 30 minute lesson is $55, 45 minutes is $80 and an hour is $100. Five and ten packs bring the price of each lesson down.', h: 'lessons.html', a: 'Price a lesson' },
    { d: 'October 29, 2026', t: 'A few spots left, 8U to 14U', x: 'A few roster spots are open across our 8U to 14U teams for the 2027 spring and summer season. Write to us for a private or small group tryout.', h: 'tryouts.html', a: 'Set up a workout', img: 'rings-oct-2026', alt: 'A Box youth team in cream jerseys showing championship rings', pos: '50% 40%' },
    { d: 'September 28, 2026', t: '16U Scout wins the Mid-South Fall Open', x: 'The 16U Scout team went 4-0 and won the Prep Baseball Mid-South Fall Open at USA Stadium in Millington, Tennessee.', h: 'scout.html', a: 'See the Scout team', img: 'scout-fall-open-2026', alt: 'The 16U Scout team holding a Champions banner at USA Stadium', pos: '50% 40%' },
    { d: 'September 21, 2026', t: 'Rings at the Perfect Game Fall Nationals', x: 'A Box youth team won the Perfect Game Fall Nationals and came home with the trophy, the banner and rings.', h: 'results.html', a: 'All the banners', img: 'fall-nationals-2026', alt: 'A young Box team with coaches, trophy and a Perfect Game Fall Nationals Champions banner', pos: '50% 30%' },
    { d: 'September 5, 2026', t: '15U Scout finishes No. 87 in the country', x: 'Perfect Game ranked the 15U Scout team, the 2029 class, 87th in the nation and 20th in the Southeast at the end of the summer.', h: 'players.html', a: 'Meet the players' },
    { d: 'June 23, 2025', t: '16U Scout takes second, playing up at 18U', x: 'The 16U Scout team went 5-1 against 18U teams at the 2D Sports University of Memphis and Arkansas State Show.', h: 'showcase.html', a: 'Showcase teams', img: 'huddle-2025', alt: 'The 2025 16U Scout team kneeling in a huddle on the field at Ole Miss', pos: '50% 42%' }
  ],

  /* tournaments.prepbaseballreport.com, Batters Box Scout team page, wins listed there for fall 2025 */
  games: [
    { e: 'Mid-South Fall Open, 15U', d: 'September 27, 2025', r: '4-0', g: [['East Coast Sox Select 15U', '16-0'], ['Baseball Portal TRW 29\'s', '11-3'], ['Arkansas Natives 15u', '8-0'], ['Baseball Portal TRW 29\'s', '7-3']] },
    { e: 'Mid-South Fall Championship, 16U', d: 'September 13, 2025', r: '3-1', g: [['EBC 15u-Grey', '7-0'], ['EBC 15u-White', '4-0'], ['Beast Scout 15u', '9-4']] }
  ],

  /* Titles: read off the banners in the club's own photos, or the club's own post */
  titles: [
    { y: 2026, t: 'Prep Baseball Mid-South Fall Open', w: '16U Scout, 4-0, September 2026', img: 'scout-fall-open-2026', alt: '16U Scout team with the Champions banner, USA Stadium', ar: '1326/812' },
    { y: 2026, t: 'Perfect Game Fall Nationals', w: 'September 2026', img: 'fall-nationals-2026', alt: 'Box team with the Perfect Game Fall Nationals banner and trophy', ar: '1192/892' },
    { y: 2024, t: 'PG Mid-South Fall Frenzy', w: 'October 2024', img: 'fall-frenzy-2024', alt: 'Box team in red with the PG Mid-South Fall Frenzy Champions banner', ar: '1/1' },
    { y: 2022, t: 'Snowden Grove Battle Royale', w: '14U Elite, 2022', img: 'battle-royale-2022', alt: '14U Elite team under the lights with the 2022 Snowden Grove Battle Royale Champions banner', ar: '1381/982' }
  ],

  photos: [
    ['huddle-2025', '16U Scout at Ole Miss, 2025'], ['boxboys-2026', 'Box showcase team, June 2026'], ['hitter-photo-2026', 'In the box at the University of Memphis, June 2026'],
    ['pitcher-2026', 'On the mound, June 2026'], ['scout-fall-open-2026', '16U Scout, Mid-South Fall Open champions, September 2026'], ['fall-nationals-2026', 'Perfect Game Fall Nationals champions, September 2026'],
    ['rings-oct-2026', 'Rings, October 2026'], ['rings-night-2026', 'More rings, fall 2026'], ['cages-turf', 'The turf room'], ['cages-center', 'The hitting cages'],
    ['camp-2024', 'Summer camp in the turf room, 2024'], ['field-day', 'Dr. Tim Sumner Field'],
    ['field-game-night', 'Night game behind the building'], ['fall-frenzy-2024', 'PG Mid-South Fall Frenzy champions, 2024'], ['battle-royale-2022', '14U Elite, Snowden Grove Battle Royale champions, 2022'],
    ['west-palm-2022', 'West Palm Beach, July 2022'], ['elite-2021', '13U Elite, September 2021'], ['wilson-premier-2019', 'Showcase team, 2019'], ['summer-2019', 'On the mound, summer 2019'], ['hoover-met', 'Hoover Met Stadium, Alabama']
  ]
};
/* image sizes */
window.B.dim = {"battle-royale-2022":[1381,982],"boxboys-2026":[1192,502],"cages-center":[1300,975],"cages-turf":[1300,975],"camp-2024":[1300,975],"cory-sumner":[900,1254],"dave-locke":[500,499],"elite-2021":[1024,792],"fall-frenzy-2024":[1000,1000],"fall-nationals-2026":[1192,892],"field-day":[1200,900],"field-game-night":[1500,1125],"hitter-photo-2026":[1192,834],"hitter-shadow":[545,246],"hitter":[760,1370],"hoover-met":[1500,664],"huddle-2025":[1197,1200],"lee-parks":[324,398],"logo-arch":[1100,311],"logo-bb":[300,438],"logo-box":[420,410],"pitcher-2026":[1192,774],"pitcher-shadow":[945,291],"pitcher":[525,901],"rings-night-2026":[1200,819],"rings-oct-2026":[1200,1171],"scout-fall-open-2026":[1326,812],"sponsors":[1220,131],"summer-2019":[1100,917],"turf":[320,320],"west-palm-2022":[1300,1014],"wilson-premier-2019":[1100,895]};
