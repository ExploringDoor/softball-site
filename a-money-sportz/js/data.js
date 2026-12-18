/* A-Money Sportz sample site. Every club fact lives in this file.
   Sources are listed in SOURCES.md. Read from amoneysportz.com on December 18, 2026. */
window.AMS = {
  club: {
    name: 'A-Money Sportz',
    teamName: 'A-Money All Starz',
    founder: 'Marc Adler',
    contact: 'Coach Marc',
    phone: '973-476-5210',
    email: 'amoney79@aol.com',
    address: '901 Route 10 East, Whippany, NJ 07981',
    facebook: 'https://www.facebook.com/AmoneySportz',
    founded: 2008,
    asOf: 'December 18, 2026'
  },

  /* Gyms named on the club's team pages. "practice: true" means teams train there. */
  gyms: {
    home: { name: 'A-Money Sportz', short: 'A-Money Sportz, Whippany', addr: '901 Route 10 East, Whippany, NJ 07981', note: 'Home gym, on Metro West Road. Shared building with SwimQuest.', practice: true },
    pal: { name: 'Parsippany PAL', short: 'Parsippany PAL', addr: '33 Baldwin Rd, Parsippany, NJ 07054', note: 'Practice gym and league game site.', practice: true },
    jcc: { name: 'JCC MetroWest', short: 'JCC MetroWest, West Orange', addr: '760 Northfield Ave, West Orange, NJ 07052', note: 'Practice gym for the West Orange teams.', practice: true },
    hh: { name: 'Hoop Heaven Whippany', short: 'Hoop Heaven, Whippany', addr: '125 Algonquin Pkwy, Whippany, NJ 07981', note: 'League game site.' },
    gsb: { name: "Gill St. Bernard's School", short: "Gill St. Bernard's, Gladstone", addr: 'Gladstone, NJ', note: 'Tournament game site.' },
    wayne: { name: 'Wayne PAL', short: 'Wayne PAL', addr: '1 Pal Dr, Wayne, NJ 07470', note: 'Tournament game site.' },
    oak: { name: 'Open Gyms', short: 'Open Gyms, Oakland', addr: '7 Fir Court, Oakland, NJ 07436', note: 'Tournament game site.' }
  },

  /* Coaches exactly as listed on the club's Coaches page. "teams" is worked out from the team list below. */
  coaches: [
    { id: 'marc-adler', name: 'Marc Adler', role: 'Founder', bio: [
      'Coach Marc founded A-Money Sportz. He was a four year varsity starter at Montville High School and led his AAU team to two straight AAU National appearances.',
      'He won gold at the 2001 Maccabi Games, played college basketball at SUNY Brockport, and made the SUNYAC All Academic Team as a freshman. He graduated summa cum laude.',
      'Since then he has recruited for semi pro teams and worked with the University of Rhode Island Division I women\'s program. He coaches AAU teams, runs the camps and clinics, and gives private lessons. He has taken an A-Money 8th grade team to AAU Nationals at Disney.'
    ] },
    { id: 'mike-lambusta', name: 'Mike Lambusta', role: 'Coach, year round', bio: [
      'Coach Mike started travel basketball in 5th grade and was a varsity starter at Morris Hills High School from his sophomore through senior years. He won the coach\'s award as most outstanding player and the Knights Pride award as a senior.',
      'He was MVP of the Morris Catholic basketball camp two years in a row. He coaches for A-Money all year: teams, clinics, camps and personal lessons.'
    ] },
    { id: 'kayden-thompson', name: 'Kayden Thompson', role: 'Coach', bio: [
      'Coach Kayden played basketball at Passaic County Tech and grew up in AAU and travel basketball. He also played football, baseball and volleyball.',
      'He has run camps, clinics and teams around New Jersey, and he loves working with players on their fundamentals.'
    ] },
    { id: 'mike-roberts', name: 'Mike Roberts', role: 'Coach', bio: [
      'Coach Mike was a four year varsity starter in high school, played at Delaware State University, then played professionally in Romania.',
      'He founded his own AAU organization in Essex County, and his teams have won back to back YMCA Northern New Jersey Division titles. He has coached and trained NBA players including Cole Anthony, Naz Reid and Sharife Cooper. He is also a head coach at a private New York high school, where his teams have won multiple A.C.I.S. championships.'
    ] },
    { id: 'derron-chaplin', name: 'Derron Chaplin', role: 'Coach', bio: [
      'Coach Derron is from Paterson and has been in basketball since he was 6. He played for the NJ Playaz as a youth and for Paterson Eastside and Paterson Kennedy, with three years of varsity.'
    ] },
    { id: 'ked-novembre', name: 'Ked Novembre', role: 'Coach', bio: [
      'Coach Ked is a Newark native and a New Jersey City University graduate with more than twenty years of coaching.',
      'He led youth and teen sports at the Montclair YMCA, where he founded the Montclair Panthers travel program and the Montclair Winners community program. His Panthers teams made 10 straight finals appearances in three divisions at once. His players have gone on to top New Jersey high school programs and to Division I and II colleges.'
    ] },
    { id: 'will-rosario', name: 'Will Rosario', role: 'Coach', bio: [
      'Coach Will is a Morristown High School graduate who started coaching at 18 at the Neighborhood House, Morristown\'s rec program.',
      'He coached travel basketball in Morristown and Rockaway, spent time with the NJ Panthers and New Jersey Royals, then started his own program, NJ Fly. He brings more than 18 years of coaching on the boys and girls side back to A-Money.'
    ] },
    { id: 'adam-ouidad', name: 'Adam Ouidad', role: 'Coach and shooting trainer', bio: [
      'Coach Adam is a trainer and shooting coach. He is a Ramapo High alumnus and a 2019/2020 state champion.',
      'His teams have reached championship games at Spooky Nook, Balling by the Beach, Elite32, Zero Gravity, Hoop Group and Vertical Hoops. He coaches boys and girls of all grades and also coaches Montville travel middle school teams.'
    ] },
    { id: 'justice-sims-mccray', name: 'Justice Sims-McCray', role: 'Coach', bio: [
      'Coach Justice is from Orange and is a graduate of Seton Hall Prep and North Carolina A&T State University. He played basketball and football and ran track in high school, and was a Division I athlete in track.',
      'His teams have won two championships. He uses basketball to teach skills that carry past the court.'
    ] },
    { id: 'marc-gold', name: 'Marc Gold', role: 'Coach', bio: [
      'Coach Gold played AAU with the New Jersey Wildcats, Morris County Bulls and New York City Gauchos. He was a three year varsity guard, a two year captain and an all conference pick.',
      'He teaches at Maplewood Middle School and has coached boys and girls teams from 3rd through 9th grade, including the All Starz 5th and 6th grade teams.'
    ] },
    { id: 'devere-hatchett', name: 'DeVere Hatchett', role: 'Coach', bio: [
      'Coach DeVere was born and raised in Newark and founded The Hoop Community. He has coached at the scholastic level for more than 15 years.',
      'He coached at Immaculate Conception High School in Montclair, Rafael Hernandez Elementary School and American History High School, and is now the coach at Barringer High School.'
    ] },
    { id: 'rachel-walker', name: 'Rachel Walker', role: 'Coach', bio: [
      'Coach Rachel is from Norwalk, Connecticut and started playing at age 5. She played league, AAU, travel and high school basketball, and threw discus, javelin and shot put.',
      'She holds a bachelor\'s degree from Eastern Connecticut State University and a master\'s degree from Rutgers University.'
    ] },
    { id: 'remy-rose', name: 'Remy Rose', role: 'Coach', bio: [
      'Coach Remy is from Bloomfield and grew up playing AAU basketball. He was known as a shooter.',
      'He coaches at Cedar Grove Memorial Middle School. His focus is player development, teamwork and discipline.'
    ] },
    { id: 'tessa-lozner', name: 'Tessa Lozner', role: 'Assistant, girls teams', bio: [
      'Coach Tessa was the point guard and captain at Gill St. Bernard\'s, led New Jersey in assists and earned all conference honors. She committed to play at Tufts University.',
      'She helps with girls team practices, games and lessons.'
    ] }
  ],

  /* Winter 2026/2027 teams, read from each team page on amoneysportz.com.
     practice = [day, start, end], all PM. games = [date, time (24h), gym key]. Only games on or after Dec 18, 2026 are kept.
     photo = number of the club gallery picture whose caption names this team.
     The club does not post a grade for any team, and no roster is public, so neither is here. */
  teams: [
    {"id":"splashz","src":174,"name":"Splashz","g":"B","coach":"ked-novembre","gym":"pal","practice":[["Monday","5:30","6:30"],["Thursday","5:30","6:30"]],"games":[["2026-12-20","09:00","pal"]]},
    {"id":"cobraz","src":175,"name":"Cobraz","g":"B","coach":"marc-adler","gym":"pal","practice":[["Monday","5:30","6:30"],["Thursday","5:30","6:30"]],"games":[["2026-12-20","08:50","home"]]},
    {"id":"thunder","src":176,"name":"Thunder","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Monday","6:30","7:30"],["Friday","4:30","5:30"]],"games":[["2026-12-20","08:10","pal"]]},
    {"id":"flash","src":177,"name":"Flash","g":"B","coach":"derron-chaplin","gym":"pal","practice":[["Monday","5:30","6:30"],["Friday","5:30","6:30"]],"games":[["2026-12-20","10:30","home"]],"photo":6},
    {"id":"dunkerz","src":178,"name":"Dunkerz","g":"B","coach":"mike-roberts","gym":"pal","practice":[["Thursday","5:30","6:30"],["Friday","5:40","6:40"]],"games":[["2026-12-19","13:50","home"]]},
    {"id":"sixerz","src":179,"name":"Sixerz","g":"B","coach":"ked-novembre","gym":"pal","practice":[["Monday","6:30","7:30"],["Thursday","6:30","7:30"]],"games":[["2026-12-19","13:50","home"]]},
    {"id":"tornadoez","src":180,"name":"Tornadoez","g":"B","coach":"adam-ouidad","gym":"pal","practice":[["Monday","7:30","8:30"],["Friday","6:30","7:30"]],"games":[["2026-12-19","11:50","home"]]},
    {"id":"boom","src":181,"name":"Boom","g":"B","coach":"mike-roberts","gym":"pal","practice":[["Thursday","6:30","7:30"],["Friday","5:40","6:40"]],"games":[["2026-12-19","11:50","home"]]},
    {"id":"hooperz","src":182,"name":"Hooperz","g":"B","coach":"derron-chaplin","gym":"pal","practice":[["Monday","5:30","6:30"],["Tuesday","5:00","6:00"]],"games":[["2026-12-20","11:20","home"]]},
    {"id":"jetz","src":183,"name":"Jetz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Monday","4:30","5:30"],["Friday","5:30","6:30"]],"games":[["2026-12-20","10:40","pal"]]},
    {"id":"titanz","src":184,"name":"Titanz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Monday","4:30","5:30"],["Friday","5:30","6:30"]],"games":[["2026-12-19","14:30","hh"]]},
    {"id":"all-starz","src":185,"name":"All Starz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Monday","5:30","6:30"],["Tuesday","6:00","7:00"]],"games":[["2026-12-20","15:40","pal"]],"photo":4},
    {"id":"rebelz","src":186,"name":"Rebelz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Wednesday","4:30","5:30"],["Thursday","4:30","5:30"]],"games":[["2026-12-20","09:50","pal"]]},
    {"id":"fly","src":187,"name":"Fly","g":"B","coach":"mike-lambusta","gym":"home","practice":[["Wednesday","5:30","6:30"],["Thursday","4:30","5:30"]],"games":[["2026-12-19","17:30","hh"]]},
    {"id":"hot-shotz","src":188,"name":"Hot Shotz","g":"B","coach":"ked-novembre","gym":"pal","practice":[["Monday","6:30","7:30"],["Thursday","7:30","8:30"]],"games":[["2026-12-20","15:40","pal"],["2026-12-20","16:30","pal"]],"photo":26},
    {"id":"nuggetz","src":189,"name":"Nuggetz","g":"B","coach":"derron-chaplin","gym":"pal","practice":[["Monday","4:30","5:30"],["Tuesday","6:00","7:00"]],"games":[["2026-12-19","08:30","hh"]]},
    {"id":"avengerz","src":190,"name":"Avengerz","g":"B","coach":"mike-lambusta","gym":"home","practice":[["Monday","7:30","8:30"],["Wednesday","6:30","7:30"]],"games":[["2026-12-19","14:40","home"]],"photo":18},
    {"id":"blazerz","src":191,"name":"Blazerz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Wednesday","5:30","6:30"],["Thursday","4:30","5:30"]],"games":[["2026-12-20","11:30","pal"]]},
    {"id":"ballerz","src":192,"name":"Ballerz","g":"B","coach":"will-rosario","gym":"pal","practice":[["Monday","7:30","8:30"],["Friday","6:30","7:30"]],"games":[["2026-12-19","15:30","home"]]},
    {"id":"monstarz","src":193,"name":"Monstarz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Wednesday","5:30","6:30"],["Thursday","6:30","7:30"]],"games":[["2026-12-20","13:10","pal"]],"photo":14},
    {"id":"shooterz","src":194,"name":"Shooterz","g":"B","coach":"mike-lambusta","gym":"home","practice":[["Monday","7:30","8:30"],["Wednesday","6:30","7:30"]],"games":[["2026-12-19","12:40","home"]]},
    {"id":"bucketz","src":195,"name":"Bucketz","g":"B","coach":"mike-roberts","gym":"pal","practice":[["Monday","7:30","8:30"],["Thursday","7:30","8:30"]],"games":[["2026-12-20","12:20","pal"]]},
    {"id":"magic","src":196,"name":"Magic","g":"B","coach":"mike-roberts","gym":"pal","practice":[["Monday","8:30","9:30"],["Thursday","7:30","8:30"]],"games":[["2026-12-20","14:15","hh"]]},
    {"id":"spurz","src":197,"name":"Spurz","g":"B","coach":"mike-roberts","gym":"pal","practice":[["Monday","8:30","9:30"],["Thursday","8:30","9:30"]],"games":[["2026-12-19","12:40","home"]]},
    {"id":"bullz","src":198,"name":"Bullz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Wednesday","6:30","7:30"],["Thursday","6:30","7:30"]],"games":[["2026-12-20","14:00","pal"]],"photo":38},
    {"id":"goatz","src":199,"name":"Goatz","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Wednesday","6:30","7:30"],["Thursday","6:30","7:30"]],"games":[["2026-12-18","20:00","hh"]]},
    {"id":"heat","src":200,"name":"Heat","g":"B","coach":"mike-lambusta","gym":"home","practice":[["Tuesday","7:00","8:00"],["Thursday","7:30","8:30"]],"games":[["2026-12-20","13:20","gsb"],["2026-12-20","14:10","gsb"]]},
    {"id":"pacerz","src":201,"name":"Pacerz","g":"B","coach":"mike-lambusta","gym":"home","practice":[["Tuesday","7:00","8:00"],["Thursday","7:30","8:30"]],"games":[["2026-12-20","11:40","gsb"],["2026-12-20","12:30","gsb"]]},
    {"id":"peach","src":202,"name":"Peach","g":"G","coach":"will-rosario","gym":"pal","practice":[["Monday","6:30","7:30"]],"games":[["2026-12-20","09:40","home"]]},
    {"id":"ruby","src":203,"name":"Ruby","g":"G","coach":"will-rosario","gym":"pal","practice":[["Monday","6:30","7:30"],["Friday","5:30","6:30"]],"games":[["2026-12-20","09:40","home"]]},
    {"id":"liberty","src":204,"name":"Liberty","g":"G","coach":"adam-ouidad","gym":"pal","practice":[["Monday","4:30","5:30"],["Friday","5:30","6:30"]],"games":[["2026-12-20","12:20","home"]],"photo":7},
    {"id":"mysticz","src":205,"name":"Mysticz","g":"G","coach":"mike-lambusta","gym":"home","practice":[["Monday","5:30","6:30"],["Wednesday","4:30","5:30"]],"games":[["2026-12-19","08:30","home"]]},
    {"id":"lynx","src":206,"name":"Lynx","g":"G","coach":"mike-lambusta","gym":"home","practice":[["Monday","4:30","5:30"],["Tuesday","6:00","7:00"]],"games":[["2026-12-19","09:20","home"]]},
    {"id":"diamondz","src":207,"name":"Diamondz","g":"G","coach":"mike-lambusta","gym":"home","practice":[["Monday","6:30","7:30"],["Thursday","6:30","7:30"]],"games":[["2026-12-20","17:30","pal"]],"photo":13},
    {"id":"fever","src":208,"name":"Fever","g":"G","coach":"mike-roberts","gym":"pal","practice":[["Thursday","4:30","5:30"],["Friday","6:40","7:40"]],"games":[["2026-12-19","11:00","home"]]},
    {"id":"storm","src":209,"name":"Storm","g":"G","coach":"mike-lambusta","gym":"home","practice":[["Tuesday","6:00","7:00"],["Thursday","5:30","6:30"]],"games":[["2026-12-19","10:10","home"]],"photo":9},
    {"id":"sparkz","src":210,"name":"Sparkz","g":"G","coach":"mike-lambusta","gym":"home","practice":[["Monday","6:30","7:30"],["Thursday","6:30","7:30"]],"games":[],"photo":17},
    {"id":"flames","src":211,"name":"Flames","g":"G","coach":"kayden-thompson","gym":"home","practice":[["Tuesday","5:00","6:00"],["Thursday","5:30","6:30"]],"games":[["2026-12-20","14:50","pal"]]},
    {"id":"pantherz","src":212,"name":"Pantherz","g":"B","coach":"marc-adler","gym":"pal","practice":[["Tuesday","5:00","6:00"],["Friday","7:30","8:30"]],"games":[["2026-12-20","11:20","home"]]},
    {"id":"lightning","src":213,"name":"Lightning","g":"B","coach":"mike-roberts","gym":"jcc","practice":[["Monday","4:30","5:30"]],"games":[["2026-12-20","10:30","home"]]},
    {"id":"cheetahz","src":214,"name":"Cheetahz","g":"B","coach":"derron-chaplin","gym":"jcc","practice":[["Thursday","4:30","5:30"]],"games":[["2026-12-19","10:30","hh"]]},
    {"id":"sharkz","src":215,"name":"Sharkz","g":"B","coach":"derron-chaplin","gym":"jcc","practice":[["Tuesday","7:30","8:30"],["Thursday","6:30","7:30"]],"games":[]},
    {"id":"coyotez","src":216,"name":"Coyotez","g":"B","coach":"kayden-thompson","gym":"home","practice":[["Monday","7:30","8:30"]],"games":[["2026-12-20","16:30","pal"]],"photo":37},
    {"id":"hazel","src":218,"name":"Hazel","g":"G","coach":"mike-roberts","gym":"jcc","practice":[["Friday","4:00","5:00"]],"games":[["2026-12-20","08:50","home"]]},
    {"id":"divas","src":219,"name":"Divas","g":"G","coach":"mike-roberts","gym":"jcc","practice":[["Tuesday","6:30","7:30"]],"games":[["2026-12-18","19:45","home"]]},
    {"id":"purple","src":220,"name":"Purple","g":"G","coach":"mike-roberts","gym":"jcc","practice":[["Wednesday","4:00","5:00"]],"games":[["2026-12-20","08:10","home"]]},
    {"id":"clover","src":221,"name":"Clover","g":"G","coach":"mike-roberts","gym":"jcc","practice":[["Tuesday","5:30","6:30"]],"games":[["2026-12-18","19:45","home"]]},
    {"id":"rose","src":222,"name":"Rose","g":"G","coach":"mike-lambusta","gym":"jcc","practice":[["Tuesday","4:00","5:00"]],"games":[["2026-12-20","08:10","home"]],"photo":40},
    {"id":"violet","src":223,"name":"Violet","g":"G","coach":"derron-chaplin","gym":"jcc","practice":[["Thursday","5:30","6:30"]],"games":[["2026-12-20","12:20","home"]]},
    {"id":"rocketz","src":227,"name":"Rocketz","g":"B","coach":"mike-lambusta","gym":"home","practice":[["Tuesday","7:00","8:00"],["Thursday","7:30","8:30"]],"games":[["2026-12-20","10:00","gsb"],["2026-12-20","10:50","gsb"]]}
  ],

  /* No roster is public on the club site or in any public event directory we could find. Nothing is invented. */
  players: [],

  reminders: [
    'Arrive 15 minutes before practice, stretched and ready to go.',
    'Arrive 30 minutes before a game.',
    'If your player will miss a practice or a game, email or call your coach so they know.'
  ],

  season: {
    name: 'Winter 2026/2027',
    breakNote: 'No practices or games from Wednesday, December 23 through Sunday, January 3 (winter break).',
    openNote: 'Missed tryouts and still want to play this winter? There are openings for boys and girls, K through 12. Call Coach Marc.'
  },

  /* From the club's Fall 2026 and Spring 2026 tryout flyers. */
  tryouts: {
    fee: '$30 tryout fee, cash or check (Fall 2026 flyer and the club registration form)',
    cost: '$795 per player, plus an $85 uniform fee for new players',
    includes: ['Tournament fees', 'League fees', 'Practices', 'Gym time', 'Referee fees', 'Insurance', 'Team jersey', 'Coaching'],
    bring: ['Your registration form', 'The tryout fee', 'A copy of the player\'s birth certificate'],
    facts: [
      ['Games', 'A mix of league, independent and tournament games.'],
      ['Practices', 'Two practices a week for every team. This can change once games begin.'],
      ['Where', 'A-Money Sportz in Whippany and the Parsippany PAL.'],
      ['Uniforms', 'New custom uniforms for all new players.'],
      ['Playing time', 'Not guaranteed. Coaches do their best to get everyone as much time as they feel is right.']
    ],
    past: [
      { season: 'Fall 2026', runs: 'September to November', main: 'Sunday, August 23', makeups: ['Thursday, August 20', 'Monday, August 24', 'Tuesday, August 25'],
        boys: [['K to 3rd', '4:00 to 5:00 PM'], ['4th and 5th', '4:00 to 5:00 PM'], ['6th to 8th', '5:00 to 6:00 PM'], ['9th and 10th', '6:00 to 7:00 PM'], ['11th and 12th', '6:00 to 7:00 PM']],
        girls: [['K to 3rd', '7:00 to 8:00 PM'], ['4th to 6th', '7:00 to 8:00 PM'], ['7th to 9th', '7:00 to 8:00 PM'], ['10th to 12th', '7:00 to 8:00 PM']] },
      { season: 'Spring 2026', runs: 'March to June', main: 'Sunday, February 15', makeups: ['Wednesday, February 11', 'Monday, February 16', 'Tuesday, February 17'],
        boys: [['1st to 3rd', '4:00 to 5:00 PM'], ['4th and 5th', '4:00 to 5:00 PM'], ['6th to 8th', '5:00 to 6:00 PM'], ['9th and 10th', '6:00 to 7:00 PM'], ['11th and 12th', '6:00 to 7:00 PM']],
        girls: [['1st to 3rd', '7:00 to 8:00 PM'], ['4th to 6th', '7:00 to 8:00 PM'], ['7th to 9th', '7:00 to 8:00 PM'], ['10th to 12th', '7:00 to 8:00 PM']] }
    ]
  },

  /* From the club's 2027 summer camp brochure and holiday camp flyer. */
  camps: {
    summer: {
      ages: 'Boys and girls, ages 5 to 16',
      hours: '9:00 AM to 3:00 PM',
      sessions: [
        ['I', 'June 14 to June 18'], ['II', 'June 21 to June 25'], ['III', 'June 28 to July 2'], ['IV', 'July 5 to July 9', 'Jr. NBA week'],
        ['V', 'July 12 to July 16'], ['VI', 'July 19 to July 23'], ['VII', 'July 26 to July 30', 'Jr. NBA week'], ['VIII', 'August 2 to August 6'],
        ['IX', 'August 9 to August 13', 'Jr. NBA week'], ['X', 'August 16 to August 20'], ['XI', 'August 23 to August 27']
      ],
      prices: [['1 week', '$425'], ['2 weeks', '$800'], ['3 weeks', '$1,150'], ['4 weeks', '$1,335'], ['5 weeks', '$1,575'], ['6 weeks', '$1,735'], ['7 weeks', '$1,935'], ['8 weeks', '$2,135'], ['9 weeks', '$2,335'], ['10 weeks', '$2,535'], ['All 11 weeks', '$2,655']],
      day: [
        ['9:00', 'Attendance, camp announcements, stretching'],
        ['9:15', 'Skills and drills'],
        ['10:30', 'Team practice and morning games'],
        ['12:00', 'Lunch in the air conditioned lunch rooms'],
        ['1:00', 'Fun activities: contests, dodge ball, soccer, kickball, volleyball'],
        ['1:45', 'Games and other activities'],
        ['2:20', 'Afternoon skill work and games'],
        ['3:00', 'Closing announcements and dismissal']
      ],
      extras: ['Early drop off, 8:00 to 9:00 AM: $20 a day', 'Late pick up, 3:00 to 5:00 PM: $40 a day', 'Pizza for sale at the camp store, or bring a bagged lunch', 'Arcade room', 'Fully air conditioned', 'No refunds. Camp credit only.']
    },
    holiday: {
      name: 'Holiday Break Skills Camp',
      dates: ['December 23', 'December 24', 'December 28', 'December 29', 'December 30', 'December 31'],
      hours: '9:00 AM to 1:00 PM',
      prices: [['1 day', '$90'], ['2 days', '$165'], ['3 days', '$220'], ['4 days', '$295'], ['5 days', '$350'], ['All 6 days', '$395']]
    }
  },

  /* From the club's Private Lessons page. */
  lessons: {
    skills: ['Dribbling, shooting and passing', 'Offensive moves to the basket', 'Defensive positioning and rebounding', 'Speed and agility'],
    prices: [['Private lesson', '$100 an hour'], ['Group lesson, 2 to 4 players', '$60 an hour']]
  },

  /* From the club's birthday party flyer. */
  parties: {
    sports: ['Basketball', 'Soccer', 'Dodgeball', 'Football', 'Wiffle ball', 'Relay races'],
    packages: [
      { name: 'A-Money Hot Shotz', price: '$600', items: ['Two A-Money coaches', '1 hour of gym time', '30 minutes in the party room', '3 pizza pies, 24 bottles of water, all paper goods and supplies', 'Up to 24 kids, $16 for each additional child'] },
      { name: 'A-Money MVP', price: '$850', items: ['Two A-Money coaches', '1 hour of gym time', '30 minutes in the party room', '6 pizza pies, 48 bottles of water, all paper goods and supplies', 'A basketball for the guests to sign', 'Up to 35 kids, $16 for each additional child'] }
    ]
  },

  /* Directions from the club's Directions page. */
  directions: [
    ['From Route 287', 'Take exit 39 for Route 10 East. Go through the first traffic light, North Jefferson Road, then turn right onto Metro West Road, the road just before Nikko\'s Japanese Restaurant.'],
    ['Route 10 East', 'Pass the entrance to Route 287. Go through the first traffic light, North Jefferson Road, then turn right onto Metro West Road.'],
    ['Route 10 West', 'Take the North Jefferson Road jughandle, just before the entrance to Route 287, and get on Route 10 East. Turn right onto Metro West Road.']
  ],
  arrive: 'Turn left after the security guard gate, drive around to the main parking lot, and come in through the front entrance of the building. For GPS, use Metro West Road, Whippany, NJ 07981.',

  /* Short lines from parent notes on the club's Testimonials page, names as the club shows them. */
  quotes: [
    { text: 'He has a natural way with kids.', who: 'Alan, Millburn' },
    { text: 'Any kid who gets the chance to play for you is very fortunate.', who: 'Bob' },
    { text: 'The Amoney program is like no other!', who: 'Albert' }
  ],

  /* Club gallery pictures (amoneysportz.com home page gallery). Number, caption shown on the picture. */
  gallery: [[4, 'All Starz'], [7, 'Liberty'], [14, 'Monstarz'], [13, 'Diamondz'], [18, 'Avengerz'], [9, 'Storm'], [26, 'Hot Shotz'], [17, 'Sparkz'], [6, 'Flash'], [38, 'Bulls'], [37, 'Coyotez'], [40, 'Rose, champions'],
    [3, 'Raptors'], [21, 'Girls team'], [24, 'Green'], [33, 'Orange'], [31, 'Knightz'], [20, 'Dream'], [16, 'Bronze'], [39, 'Clipperz'], [11, 'Wildcatz'], [15, 'Magenta'], [28, 'Dribblerz'], [10, 'Bearz'],
    [1, 'Tigers'], [2, 'Dragons'], [22, 'Sky'], [32, 'Summer group'], [5, 'Hot Shotz, champions'], [8, 'Avengerz, champions'], [12, 'Wizardz, champions'], [19, 'Green, champions'], [23, 'Mavz, champions'], [27, 'Bullz, champions'], [34, 'Gold, champions']]
};
