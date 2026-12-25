// Tri Valley Tigers sample site. Every block names the page it was read from on Dec 24, 2026.
window.TV = {
  // https://www.trivalleybaseball.com (home page, contact block) and the club's 2027 spring form
  club: {
    name: 'Tri Valley Tigers', town: 'Pleasanton, California',
    phone: '925-979-8769', tel: '+19259798769', email: 'tvbanorcal@gmail.com',
    ryan: 'Ryan.TVBANorcal@gmail.com', // printed on the club's December tryout flyer
    fb: 'https://www.facebook.com/trivalleytigersbaseball', ig: 'https://www.instagram.com/trivalleytigers/',
    yt: 'https://youtube.com/@trivalleytigers3314', shop: 'https://www.bonfire.com/store/tri-valley-tigers/'
  },

  // Age guide. Sources: 2027 spring interest form (docs.google.com, linked from the home page),
  // December tryout flyer (home page), /copy-of-tigers-schedule for practices per week, /tryouts-tigers-academy (Lower Division, 9U to 14U),
  // /copy-of-tryouts-tigers-developmental (Upper Division, headed 2027 summer / fall season).
  hills: {
    lower: { key: 'lower', name: '9U to 12U', div: 'Lower Division', lead: 'Matt Fuson, founder and Lower Division Coordinator' },
    mid: { key: 'mid', name: '13U and 14U', div: 'Lower Division', lead: 'Ask Ryan Fischer about tryouts' },
    upper: { key: 'upper', name: '15U to 18U', div: 'TV National, the Upper Division', lead: 'Ryan Fischer, Upper Division Coordinator' }
  },
  ages: {
    9: { hill: 'lower', open: 'Registration is open', head: '9U registration is open', season: 'Spring 2027', practice: 'Spring teams practice twice a week', games: 'Tournaments and Mission League', now: 'The interest form is open to 9U players.' },
    10: { hill: 'lower', open: 'The spring list is open', head: '10U plays spring ball', season: 'Late February to the end of May 2027', practice: 'Twice a week', games: 'Tournaments and Mission League', now: 'Tryout day was November 21. The spring interest form is still open.' },
    11: { hill: 'lower', open: 'The spring list is open', head: '11U plays spring ball', season: 'Late February to the end of May 2027', practice: 'Twice a week', games: 'Tournaments and Mission League', now: 'Tryout day was November 21. The spring interest form is still open.' },
    12: { hill: 'lower', open: 'Six spots are open', head: '12U goes to Cooperstown', season: 'Spring, then Cooperstown June 5 to 11, 2027', practice: 'Twice a week, and every 12U player pitches', games: 'Tournaments and Mission League', now: 'Six roster spots are open, with a private workout for new players.' },
    13: { hill: 'mid', open: 'Ask about late openings', head: '13U plays spring ball', season: 'Spring 2027', practice: 'Twice a week', games: 'Tournaments', now: 'Tryout day was December 12. Ask about late openings.' },
    14: { hill: 'mid', open: 'Ask about late openings', head: '14U adds the weight room', season: 'Spring 2027', practice: 'Three times a week', games: 'Tournaments', now: 'Tryout day was December 12. Winter strength runs four days a week.' },
    15: { hill: 'upper', head: '15U plays summer and fall', season: 'Summer and fall 2027, after the high school season', practice: 'Three times a week', games: 'Showcase tournaments', now: 'Recruiting support starts here. Tryout day was December 13.' },
    16: { hill: 'upper', head: '16U plays summer and fall', season: 'Summer and fall 2027, after the high school season', practice: 'Three times a week', games: 'Showcase tournaments', now: 'Tryout day was December 13. Ask about late openings.' },
    17: { hill: 'upper', head: '17U plays summer and fall', season: 'Summer and fall 2027, after the high school season', practice: 'Three times a week', games: 'Showcase tournaments', now: 'Tryout day was December 13. Ask about late openings.' },
    18: { hill: 'upper', head: '18U plays summer and fall', season: 'Summer and fall 2027, after the high school season', practice: 'Three times a week', games: 'Showcase tournaments', now: 'Tryout day was December 13. Ask about late openings.' }
  },

  // The three valleys of the Tri Valley. High schools: only schools listed for two or more
  // current TV Tigers on the club's public Five Tool rosters. No school is tied to a player anywhere on this site.
  valleys: [
    { key: 'v1', name: 'San Ramon Valley', towns: 'San Ramon and Danville', schools: ['California High', 'San Ramon Valley High'], here: 'Players come over from San Ramon, Danville and Alamo.' },
    { key: 'v2', name: 'Amador Valley', towns: 'Pleasanton and Dublin', schools: ['Dublin High', 'Foothill High', 'Amador Valley High'], here: 'Home base is Pleasanton. December tryouts were at Brave Christian High School in Dublin.' },
    { key: 'v3', name: 'Livermore Valley', towns: 'Livermore', schools: ['Granada High', 'Livermore High'], here: 'Indoor training is at D-BAT Livermore.' }
  ],

  // New for 2027, 13U to 18U. Source: club Facebook posts, November 2026, and the December tryout flyer.
  groups: [
    { name: 'Forge', text: 'Where the most teaching happens.' },
    { name: 'Vanguard', text: 'Where instruction becomes application.' },
    { name: 'Apex', text: 'The toughest challenge we offer.' }
  ],

  // Rosters: public Five Tool team pages for the club (fivetool.org/teams/...). Columns: number, name, class, primary, bats/throws, secondary.
  // Class of 2031 and players with no class listed are shown as first name and last initial.
  teams: [
    { slug: '18u', name: '18U', full: 'TV Tigers 18U', staff: [['Arley Hill', 'Head coach']], src: 'https://fivetool.org/teams/99146f6c-aa40-4181-8c9a-fd634dcc9c81',
      lead: 'Won the 17U/18U bracket, Bay Area Show, September 2026',
      note: 'Won the 17U/18U bracket at the Five Tool Bay Area Show on September 27, 2026.',
      roster: [['', 'Noah Mena', 2027, 'RHP', 'R/R', 'RF'], ['1', 'Marcelo Ramirez', 2028, 'RHP', 'R/R', 'OF'], ['3', "Ryan D'Amore", 2027, 'C', 'R/R', ''], ['4', 'Kevin Cardinalli', 2029, 'SS', 'R/R', '2B'], ['5', 'Ethan Hallett', 2027, 'LHP', 'R/L', 'OF'], ['8', 'Noah Jemo', 2027, 'CF', 'R/R', '2B'], ['11', 'Kole Grimes', 2027, 'RHP', 'L/R', '1B'], ['12', 'Aiden Dias', 2030, '1B', 'R/R', ''], ['14', 'Jay Murai', 2029, '', '', ''], ['20', 'Zack Delfino', 2027, '3B', 'R/R', 'SS'], ['22', 'Layken Wright', 2030, 'OF', 'R/R', 'RHP'], ['23', 'Johnson Lee', 2027, '', '', ''], ['26', 'Lucas Yang', 2030, 'SS', 'R/R', '2B'], ['27', 'JJ Adame', 2029, '3B', 'R/R', 'RHP'], ['28', 'Caleb Ingram', 2030, '', '', ''], ['31', 'Parker Stimmel', 2027, 'CF', 'R/R', 'RF'], ['33', 'Noah Wallkvist', 2027, '3B', 'R/R', '2B'], ['34', 'Matt Mendoza', 2030, 'CF', 'R/R', 'UTL'], ['36', 'Dan A.', 0, '', '', ''], ['37', 'Ryan Mello', 2027, '2B', 'R/R', '3B'], ['40', 'Owen Soh-Tse', 2027, 'RHP', 'R/R', 'SS'], ['44', 'Cason Hill', 2027, 'RHP', 'R/R', ''], ['44', 'Dallas Voyce', 2027, 'C', 'R/R', 'UTL'], ['50', 'Wyatt Molitor', 2028, 'C', 'R/R', 'LF'], ['52', "John O'Keefe", 2030, 'C', 'R/R', ''], ['55', 'Jack Pedersen', 2028, '2B', 'R/R', '3B']] },
    { slug: '17u', name: '17U', full: 'TV Tigers 17U', staff: [], src: 'https://fivetool.org/teams/9f119cfb-0ec7-4aa0-8df6-64138f3edc10',
      lead: 'Played the West World Series last summer', note: 'Mostly class of 2029. Played five Five Tool events in summer 2026 as our 16U team, ending with the West World Series in Orange County.',
      // events.fivetool.org/team/details/2026-summer/47128456-0142-477e-abcc-3bcfb584593a (TV Tigers 16u, same roster)
      wins: [['CBC Hawks 16U', 9, 0, 'Bay Area Bash'], ['Burlingame Yard Goats', 7, 2, 'Bay Area Bash'], ['Pilipinas Select NorCal 16U', 13, 8, 'Bay Area Classic'], ['California Bulldogs 16U', 7, 0, 'Bay Area Classic'], ['Pilipinas Select NorCal 16U', 9, 4, 'Summer Finale'], ['Playa Vista Orioles National', 12, 7, 'West World Series']],
      roster: [['4', 'Kevin Cardinalli', 2029, 'SS', 'R/R', '2B'], ['6', 'Miles Orman', 2029, 'OF', 'R/R', ''], ['7', 'Hank Perlin', 2029, 'SS', 'R/R', 'RHP'], ['8', 'Elliot Granados', 2029, 'C', 'L/R', 'CF'], ['10', 'Cade Gallardo', 2029, '2B', 'R/R', 'SS'], ['12', 'Ayush Mukherjee', 2028, 'OF', 'L/L', 'LHP'], ['12', 'Connor Fedun', 2029, 'OF', 'L/R', 'OF'], ['12', 'Arya Daver', 2029, '1B', 'R/R', 'RHP'], ['17', 'Nick Daza', 2029, 'C', 'R/R', '3B'], ['19', 'Will Kucek', 2029, 'OF', 'L/R', 'MIF'], ['24', 'Miguel M.', 0, 'RHP', 'R/R', '2B'], ['27', 'JJ Adame', 2029, '3B', 'R/R', 'RHP'], ['29', 'Isaac Espinosa', 2029, 'LF', 'R/R', ''], ['35', 'William Backers', 2029, '3B', 'R/R', '1B'], ['38', 'Darshan Surapaneni', 2029, '', '', '']] },
    { slug: '16u-orange', name: '16U Orange', full: 'TV Tigers 16U Orange', staff: [['Dave Catano', 'Head coach']], src: 'https://fivetool.org/teams/20508fb9-0181-4831-a44f-3d8ec94027ce',
      lead: 'Mostly freshmen and sophomores', note: 'Mostly freshmen and sophomores. Plays in the 15U/16U division.',
      roster: [['1', 'JD Catano', 2030, 'SS', 'R/R', 'RHP'], ['3', 'Lukas Carder', 2030, 'LHP', 'L/R', 'SS'], ['3', 'James H.', 2031, 'CF', 'R/R', ''], ['7', 'Landon Freeman', 2030, '1B', 'R/R', '3B'], ['8', 'SJ Barrett', 2030, '1B', 'R/R', ''], ['8', 'Dean Thompson', 2030, 'OF', 'R/R', 'RHP'], ['10', 'Cody Winslow', 2030, '1B', 'L/L', 'OF'], ['10', 'Cade Gallardo', 2029, '2B', 'R/R', 'SS'], ['11', 'Jase Lund', 2030, '2B', 'R/R', 'RHP'], ['11', 'Gavin Mayer', 2029, '2B', 'R/R', 'RHP'], ['13', 'Cash Hobbs', 2030, '3B', 'L/R', ''], ['14', 'Christiano R.', 2031, 'UTL', 'R/R', 'RHP'], ['15', 'Dresden Gerber', 2030, 'UTL', 'R/R', ''], ['21', 'Andrew Thosen', 2030, 'RHP', 'L/R', 'OF'], ['34', 'Joel Brown', 2029, '', '', ''], ['55', 'Julian Douma', 2030, 'C', 'R/R', 'RF']] },
    { slug: '15u-black', name: '15U Black', full: 'TV Tigers 15U Black', staff: [], src: 'https://fivetool.org/teams/3aa7c4b3-01f5-41f4-972f-adb8a16bc1f0',
      lead: '18-8-1 at Five Tool events', rec: '18-8-1', recNote: 'seven Five Tool events, September 2025 to July 2026',
      note: 'Won the 14U bracket at the Five Tool Fall Championships in September 2025, when this group played as TV Tigers 30. Went 3-1 at the West World Series in summer 2026.',
      roster: [['2', 'Nick E.', 0, '', '', ''], ['12', 'Cole K.', 0, '', '', ''], ['12', 'Aiden Dias', 2030, '1B', 'R/R', ''], ['16', 'Colton Pacillas', 2029, 'C', 'R/R', ''], ['16', 'Landon Leeds', 2030, 'CF', 'R/R', 'RHP'], ['22', 'Layken Wright', 2030, 'OF', 'R/R', 'RHP'], ['25', 'Jackson Sorkin', 2030, '1B', 'L/R', '3B'], ['26', 'Lucas Yang', 2030, 'SS', 'R/R', '2B'], ['27', 'Gavin Mayer', 2029, '2B', 'R/R', 'RHP'], ['28', 'Caleb Ingram', 2030, '', '', ''], ['31', 'Hunter Scott', 2029, 'C', 'R/R', 'UTL'], ['34', 'Matt Mendoza', 2030, 'CF', 'R/R', 'UTL'], ['42', 'Joel Francis', 2030, 'LHP', 'R/L', '1B'], ['52', "John O'Keefe", 2030, 'C', 'R/R', ''], ['55', 'Julian Douma', 2030, 'C', 'R/R', 'RF']] },
    { slug: '15u', name: '15U', full: 'TV Tigers 15U', staff: [], src: 'https://fivetool.org/teams/b86da927-560d-4a64-b0d3-92c020dab5a6',
      lead: 'Mostly class of 2030', note: 'Mostly class of 2030, in their first year of high school.',
      roster: [['0', 'Liam Boyer', 2030, 'CF', 'R/R', 'LF'], ['1', 'JD Catano', 2030, 'SS', 'R/R', 'RHP'], ['2', 'Dean Thompson', 2030, 'OF', 'R/R', 'RHP'], ['5', 'Bryce Bowman', 2030, 'C', 'R/R', 'RF'], ['5', 'Alex Marchand', 2029, 'OF', 'R/R', 'RHP'], ['7', 'Landon Freeman', 2030, '1B', 'R/R', '3B'], ['8', 'SJ Barrett', 2030, '1B', 'R/R', ''], ['10', 'Cody Winslow', 2030, '1B', 'L/L', 'OF'], ['12', 'Chase B.', 2031, 'SS', 'R/R', 'C'], ['13', 'Cash Hobbs', 2030, '3B', 'L/R', ''], ['18', 'Lukas Carder', 2030, 'LHP', 'L/R', 'SS'], ['21', 'Andrew Thosen', 2030, 'RHP', 'L/R', 'OF'], ['21', 'Merlin N.', 2031, 'RF', 'R/R', 'RHP'], ['23', 'Cristiano R.', 0, '', '', ''], ['27', 'Hunter P.', 0, '', '', ''], ['31', 'James H.', 2031, 'CF', 'R/R', ''], ['42', 'Joel Francis', 2030, 'LHP', 'R/L', '1B'], ['51', 'Jase Lund', 2030, '2B', 'R/R', 'RHP'], ['55', 'Julian Douma', 2030, 'C', 'R/R', 'RF']] }
  ],

  // Graduated classes: Five Tool pages for Tri Valley Tigers 2025, Tri Valley Tigers 2026 and TV Tigers 26. No college is listed there, so none is shown.
  grads: {
    2026: [['Matt Carano', 'C'], ['Brendan Weiss', 'RHP'], ['Chris Basurto', 'RHP'], ['Erik Schock', 'RHP'], ['Kolby Breining', 'CF'], ['Jenson Zile', 'RHP'], ['Preston Chatterjee', 'RF'], ['Anton Martin', '1B'], ['Jesse Peterson', 'CF'], ['Christian Morales', 'RHP'], ['Kaeden Pahuyo', 'RHP'], ['Tyler Stevens', 'UTL'], ['Tommy Casserly', '']],
    2025: [['Matthew Di Piazza', 'RHP'], ['Jackson Hoban', 'C'], ['Grayden Wright', '2B'], ['Jacob Witherby', 'LHP']]
  },
  gradNotes: { 2026: 'Coached by Ryan Fischer and Warren Voyce.', 2025: 'Went 4-1 at the West World Series in 2024.' },

  // Results: events.fivetool.org team and event schedule pages (each address ends in /schedule/all). Wins only, the page says so.
  // where: the fields that team played on, not the general location of the event. The 14U group of fall 2025 is the 15U Black group now.
  results: [
    { t: '18u', title: 'Bay Area Show', team: '18U', date: 'September 26 and 27, 2026', where: 'Chabot College', rec: '4-0', won: 'Won the 17U/18U bracket', games: [['Hype Baseball 17U/18U', 4, 1], ['All In Upperclass Select', 8, 1], ['Living Legends 18U', 7, 5], ['Beach Club Baseball 18U', 9, 1, 'Final']] },
    { t: '15u-black', title: 'Fall Championships', team: '14U', date: 'September 27 and 28, 2025', where: 'Mills HS and Aragon HS', rec: '4-0', won: 'Won the 14U bracket', games: [['All In Baseball Wild', 6, 0], ['Clutch Baseball', 8, 0], ['West Coast Elite 14U', 2, 0], ['Clutch Baseball', 9, 2, 'Final']] },
    { t: '15u-black', title: 'West World Series', team: '15U Black', date: 'Starting July 29, 2026', where: 'Orange County', rec: '3-1', games: [['California Coastals', 9, 5], ['GBG Tri-Valley 2029', 3, 2], ['Gameday Angels 2029', 14, 6]] },
    { t: '18u', title: 'Bay Area Bash', team: '18U', date: 'June 2026', where: 'Mills HS, Sacred Heart Prep and Dougherty Valley HS', rec: '3-1', games: [['East Bay Bandits', 13, 6], ['California Bulldogs 2026', 21, 0], ['California Warriors 17U', 2, 1]] },
    { t: '15u-black', title: 'Bay Area Bash', team: '15U Black', date: 'June 2026', where: 'Aragon HS, Brave Christian and James Logan HS', rec: '3-1', games: [['All In 2029 Atlas', 13, 2], ['Peloteros 2030', 9, 2], ['Alpha Force 2029', 10, 6]] },
    { t: '15u-black', title: 'Fall Finale', team: '14U', date: 'November 1 and 2, 2025', where: 'Brave Christian and Aragon HS', rec: '3-0', games: [['West Coast Elite 14U', 5, 3], ['Athlete 911 Hustle 14U', 13, 0], ['West Coast Elite 14U', 6, 2]] },
    { title: 'West World Series', team: 'Class of 2025', date: 'July 31 to August 4, 2024', where: 'Orange County', rec: '4-1', games: [['Rawlings Tigers Orange County 17U', 10, 0], ['Samurai Baseball', 5, 2], ['Max Reps', 8, 0], ['Eagles', 3, 2]] }
  ],
  // Season dates: 2027 spring form and December flyer. Last summer: Five Tool event list for the 15U Black and 18U teams.
  calendar: [
    ['Late February 2027', 'Spring season starts', '10U to 12U'],
    ['May 31, 2027', 'Spring season ends', '10U to 12U'],
    ['June 5 to 11, 2027', 'Cooperstown', '12U'],
    ['Summer and fall 2027', 'Upper Division season, after high school ball', '15U to 18U']
  ],
  lastSummer: [['June 18', 'Bay Area Showdown', 'around the Bay Area'], ['June 25', 'Bay Area Bash', 'around the Bay Area'], ['July 16', 'Bay Area Classic', 'around the Bay Area'], ['July 23', 'Summer Finale', 'Stockton'], ['July 29', 'West World Series', 'Orange County']],

  // https://www.trivalleybaseball.com/meet-the-team-1 (each photo shares a section with that one coach) and the home page
  coaches: [
    { name: 'Matt Fuson', role: 'Founder, Lower Division Coordinator', img: 'matt-fuson', pos: '50% 0', bio: ['Matt started the Tigers in August 2018. He played Division I baseball at the University of the Pacific and has coached for more than 13 years, from 8U to 21U.', 'He runs the Lower Division, and the phone number on this site is his.'] },
    { name: 'Ryan Fischer', role: 'Upper Division Coordinator', img: 'ryan-fischer', pos: '50% 0', bio: ['Ryan grew up in Lodi and played beside Matt at Lodi High, where he earned letters in baseball and basketball. He became the number one starter at Pacific and was drafted by the Boston Red Sox.', 'He is a well known pitching instructor in California, and he coordinates the Upper Division, 15U through 18U.'] },
    { name: 'Warren Voyce', role: 'Coach and instructor', img: 'warren-voyce', pos: '50% 0', bio: ['Warren is the head athletic trainer at Foothill College by day. In the evening he leads our middle school and sophomore teams, and he looks after how players build strength, move well and stay healthy.'] },
    { name: 'Arley Hill', role: 'Coach and instructor', img: 'arley-hill', pos: '50% 0', bio: ['Arley has more than 15 years of high level coaching behind him. He has led our 8th grade team in spring and the freshmen in summer and fall, and he is listed as head coach of the 18U team.'] },
    { name: 'Jack Snook', role: 'Coach', bio: ["Jack pitched four seasons in the rotation at Saint Mary's College in Moraga. He trained with Matt for years before high school and college, then came back to coach in the Lower Division."] }
  ],

  // https://www.trivalleybaseball.com/book-online
  lessons: { focus: ['Pitching', 'Catching', 'Defense', 'Hitting'], price: { 30: { 1: 50, 4: 190, 8: 360 }, 60: { 1: 90, 4: 340, 8: 650 } } },

  // /tv-national and the December flyer
  tests: [['60 yard time', 'Speed'], ['Exit velo', 'Hitters'], ['Throwing velo', 'Arm strength'], ['Pop time', 'Catchers'], ['Pitching velo', 'Pitchers']],

  photos: [
    ['valley-sunset', 1600, 1200, 'Under the lights in the valley'],
    ['thumbs-up', 694, 550, 'High school Tigers in the TV shirts, fall 2024'],
    ['five-tool-2024', 659, 740, 'Five Tool Baseball Champions, 2024'],
    ['cooperstown', 1500, 1126, '12U Black and Orange in Cooperstown'],
    ['valley-line', 694, 600, 'The Valley jerseys'],
    ['omaha', 1290, 856, '14U with their coaches on the Omaha trip'],
    ['valley-bleachers', 667, 732, 'Tigers in the stands'],
    ['valley-black', 1192, 747, 'Valley jerseys at home plate, with three of the coaches'],
    ['practice-turf', 1400, 1050, 'Warmups on the turf'],
    ['mound-visit', 1065, 1300, 'Talking it over in the bullpen'],
    ['winter-group', 1400, 1112, 'Winter strength and conditioning'],
    ['handshakes', 1290, 835, 'Handshakes on the way in'],
    ['winter-briefing', 1400, 1050, 'Winter training starts with a plan'],
    ['olive-helmets', 1299, 476, 'The olive alternates'],
    ['winter-press', 900, 1200, 'Dumbbell work, winter program'],
    ['early-tigers', 1500, 1007, 'Orange and black, two squads and their coaches'],
    ['winter-lane', 1124, 1300, 'Lining up for movement work']
  ],

  // News: each item is a fact from the club's own pages or its Five Tool results
  news: [
    { id: 'cooperstown', date: 'December 2026', title: 'Six spots left for 12U and Cooperstown', body: ['The 12U team plays the spring season and then goes to Cooperstown, June 5 to 11, 2027. Six roster spots are open.', 'Every 12U player commits to both the spring season and the trip, and every 12U player pitches. New players get a private workout with the staff.'], img: 'cooperstown', link: ['tryouts.html?age=12#list', 'Get on the 12U list'] },
    { id: 'tryouts', date: 'December 13, 2026', title: 'December tryouts are done', body: ['13U and 14U players tried out on December 12 and 15U to 18U on December 13, at Brave Christian High School in Dublin. Testing came first, then a live game.', 'Missed it? Openings can come up during the year, and the staff may contact players from the list.'], img: 'olive-helmets', link: ['tryouts.html#list', 'Join the list'] },
    { id: 'groups', date: 'November 2026', title: 'Forge, Vanguard and Apex', body: ['From 2027, teams from 13U to 18U sit in three groups. Forge is where the most teaching happens. Vanguard is where instruction becomes application. Apex is the toughest challenge.', 'Players are tested six times a year and families see the results.'], img: 'practice-turf', link: ['teams.html#groups', 'How the groups work'] },
    { id: 'show', date: 'September 27, 2026', title: '18U goes 4-0 at the Bay Area Show', body: ['The 18U team beat Beach Club Baseball 9-1 in the last game of the 17U/18U bracket at Chabot College. The Tigers gave up eight runs all weekend.'], link: ['schedule.html', 'See the scores'] },
    { id: 'wws', date: 'Summer 2026', title: '15U Black wins three in Orange County', body: ['The 15U Black team went 3-1 at the Five Tool West World Series, with wins over California Coastals, GBG Tri-Valley 2029 and Gameday Angels 2029.'], link: ['team.html?t=15u-black', 'Meet 15U Black'] }
  ]
};
