/* Sioux City Futures sample site: all hand-written content lives here.
   REAL   = taken from the club's own public pages (siouxcityfutures.com) or from public USSSA pages, read December 23, 2026.
   SAMPLE = made up to show a feature, and marked Sample on the page. */
window.SCF = {
  club: {
    name: 'Sioux City Futures',
    short: 'Futures',
    tagline: 'We are the future.',
    phone: '712-899-7333', phoneWho: 'Robin Chute',
    email: 'siouxcityfutures@outlook.com',
    realSite: 'https://www.siouxcityfutures.com/',
    facebook: 'https://www.facebook.com/siouxcityfutures',
    instagram: 'https://www.instagram.com/siouxcityfutures/',
    x: 'https://x.com/FuturesSC',
    tryoutForm: 'https://form.jotform.com/261756060882159',
    mailAddr: '108 S 4th St, Moville, IA 51039',
    /* REAL: About Us page */
    mission: 'The Sioux City Futures program is an organization designed to provide dedicated young players in the Siouxland area an opportunity to play competitive softball and baseball. It is the goal of the program to produce not only quality athletes but also good citizens by instilling the principles of sportsmanship, teamwork, honesty, work ethic and respect for authority.',
    story: [
      'The Sioux City Futures started as a single team in 2012, founded by Robin Chute, to provide his sons with the opportunity to play baseball with other kids who shared their passion for the game. In 2013 the team expanded into a program when Chute came up with the idea to collaborate with other teams and share resources.',
      'Since then, the program has grown to include over 20 teams and has represented more than 35 different communities. The teams within the program support and assist each other both on and off the field.',
      'Everyone involved in the program, including coaches, parents and siblings, dedicates a significant amount of time and effort for the benefit of the kids. Baseball has always been a passion in Chute\'s life, and being able to give back to the community through the Futures program, not only in baseball but also in softball, is extremely rewarding for him.'
    ]
  },

  /* REAL: the four contacts printed at the bottom of every page of the club's site */
  contacts: [
    { area: 'Youth baseball', name: 'Robin Chute', phone: '712-899-7333' },
    { area: 'High school baseball', name: 'Carter Bleil', phone: '712-870-8484' },
    { area: 'Softball', name: 'Martez Van Buren', phone: '972-365-9155' },
    { area: 'Siouxperior leagues', name: 'Mark Martindale', phone: '712-202-3878' }
  ],

  /* REAL: numbers the club states on its About Us and Legion pages */
  facts: [
    { n: '2012', l: 'Founded by Robin Chute as a single team' },
    { n: '20+', l: 'Teams in the program today' },
    { n: '35+', l: 'Siouxland communities represented' },
    { n: '2', l: 'Iowa state titles: 2017 USSSA Majors, 2022 Legion' }
  ],

  /* REAL: former Futures players the club names on its own pages, with the colleges the club lists for them.
     Photos are the club's own staff photos of the same person (img/alumni). The club does not post a commit list or grad classes. */
  alumni: [
    { id: 'carter-bleil', name: 'Carter Bleil', college: 'Kirkwood CC and Marshalltown CC', note: '2017 USSSA Majors and 2022 Legion state champion with the Futures. Now on the University of Iowa baseball staff.', staff: 'carter' },
    { id: 'kaleb-bleil', name: 'Kaleb Bleil', college: 'Morningside University', note: 'Played on two state champion Futures teams. Now coaches Futures high school teams.', staff: 'kaleb' }
  ],

  /* REAL: titles and finishes named on the club's own pages */
  honors: [
    { year: '2025', title: 'Pipestone Tournament champions', who: 'SC Futures Amateur Team', src: 'Amateur Team page' },
    { year: '2023', title: 'Iowa American Legion state runner up', who: 'Moville Post 303 Futures', src: 'Legion page' },
    { year: '2022', title: 'Iowa American Legion state champions', who: 'Moville Post 303 Futures, then the regional in Rapid City, SD', src: 'Legion page' },
    { year: '2021', title: 'Iowa American Legion state tournament, first season', who: 'Moville Post 303 Futures', src: 'Legion page' },
    { year: '2017', title: 'Iowa USSSA Majors state champions', who: 'Sioux City Futures, coached by Robin Chute', src: 'About Us page' }
  ],

  /* Teams.
     Youth teams are REAL: the seven teams the club has registered with USSSA for the 2027 season so far (manager of record: Robin Chute).
     High school, Legion and amateur teams are REAL: from the club's High School Baseball, Legion and Amateur Team pages.
     Photos come from the club's own pages; the site does not say which team is in which photo, so each is captioned as a club photo. */
  teams: [
    { id: '11u-dyslin', name: '11U Futures (Dyslin)', age: '11U', coach: 'Dyslin', group: 'Youth', usssa: '3356754', photo: '86f77aa' },
    { id: '12u-posey', name: '12U Futures (Posey)', age: '12U', coach: 'Posey', group: 'Youth', usssa: '3399694', photo: '2e84053' },
    { id: '12u-worrell', name: '12U Futures (Worrell)', age: '12U', coach: 'Worrell', group: 'Youth', usssa: '3402981', photo: '4c66b29' },
    { id: '13u-gilbert', name: '13U Futures (Gilbert)', age: '13U', coach: 'Gilbert', group: 'Youth', usssa: '3383159', photo: 'e4e3503' },
    { id: '13u-ritz', name: '13U Futures (Ritz)', age: '13U', coach: 'Ritz', group: 'Youth', usssa: '3377983', photo: 'e2c17b5' },
    { id: '14u-hobson', name: '14U Futures (Hobson)', age: '14U', coach: 'Hobson', group: 'Youth', usssa: '3400020', photo: '475b9a2' },
    { id: '15u-ritz', name: '15U Futures (Ritz)', age: '15U', coach: 'Ritz', group: 'Youth', usssa: '3400154', photo: '43a20ea' },
    { id: '14u-showcase', name: '14U Showcase', age: '14U', group: 'High School Showcase', photo: 'aa68d24',
      facts: [['Players', '12'], ['Tournaments', '4'], ['Price per player', '$550'], ['Where', 'Des Moines, Sioux City, Sioux Falls'], ['Coaches', 'To be announced']] },
    { id: '16u-chute', name: '16U Showcase (Chute)', age: '16U', coach: 'Robin Chute', group: 'High School Showcase', photo: '35e319c', roster: '16u', gfx: 'roster-16u-chute', season: 'Fall 2026' },
    { id: '18u-hanson', name: '18U Showcase (Hanson)', age: '18U', coach: '18U staff: Sam Hanson, Carter Bleil, Kaleb Bleil, Miles Risley', group: 'High School Showcase', photo: '2dd4958', roster: '18h', gfx: 'roster-18u-hanson' },
    { id: '18u-bleil', name: '18U Showcase (Bleil)', age: '18U', coach: '18U staff: Carter Bleil, Kaleb Bleil, Sam Hanson, Miles Risley', group: 'High School Showcase', photo: '1361a4c', roster: '18b', gfx: 'roster-18u-bleil' },
    { id: 'legion', name: 'Moville Post 303 Futures', age: 'Legion', coach: 'Robin Chute', group: 'American Legion', photo: 'c795ab8', roster: 'lg', gfx: 'roster-legion', season: '2026',
      about: 'Moville Post 303 Legion Futures started in 2021 and made the state tournament in its first year. The only loss was to the state champion Dubuque County team that reached the semifinals of the national tournament. In 2022, the second year, the team won the Iowa state tournament and played in the American Legion regional in Rapid City, SD. In 2023 it finished second to a Cedar Rapids Prairie team that went on to the national tournament. Home is Moville, with the Wink-Sparks American Legion Post 303 as sponsor. Tryouts and recruiting are done in the fall and early winter.' },
    { id: 'amateur', name: 'SC Futures Amateur Team', age: 'College', group: 'Amateur', photo: 'ad54d8b',
      about: 'The Sioux City Futures amateur team is made up of current and former college baseball players in the Siouxland area. They play in the Sioux Empire league against teams from Sioux Falls, Brookings and Brandon. Games are normally played on Sundays and a few weekdays. Many former youth Futures players play on this team.' }
  ],

  /* REAL: the club's Softball page lists these teams. This sample covers the baseball side. */
  softball: ['18U Futures (VanBuren)', '18U Futures (Conlon)', '18U Futures (Alter)', '16U Futures (VanBuren)', '12U Futures (Hansen)', '12U Futures (Felts)', '10U Futures (Alter)', '10U Futures (Pyle)', '9U Futures (Bratvold)'],

  /* REAL: the club's own roster graphics (High School Baseball and Legion pages). Name and high school exactly as the club shows them.
     The club does not publish numbers, positions or grad years, so none are shown. */
  rosters: {
    '16u': [['Ryan Dreckman', 'MMCRU'], ['Charlie Pippett', 'MMCRU'], ['Bronx Siebersma', 'MVAOCOU'], ['Easton Chute', 'Woodbury Central'], ['Ben Vermilyea', 'Lawton-Bronson'], ['Turner Merchant', 'Lawton-Bronson'], ['Jaxson Ross', 'Sheldon'], ['Brock Bisenius', 'Ridge View'], ['Pryce Ashcinger', 'Ridge View'], ['Landon Ritz', 'Le Mars'], ['Dominic Dubois', 'SBL'], ['Hunter Wendel', 'Akron'], ['Gus Lapke', 'Logan-Magnolia'], ['Wyatt Ludvigson', 'Cherokee'], ['Jayze Bunkers', 'Remsen St. Mary\'s'], ['Ben Coyle', 'Sioux City West']],
    '18h': [['Cael Roth', 'East Sac'], ['Lincoln Smit', 'Sioux Center'], ['Brayden Miller', 'MMCRU'], ['Bryce Anderson', 'Dakota Valley'], ['Jacob Long-Rud', 'Dakota Valley'], ['Jack Seglem', 'Kingsley-Pierson'], ['Wyatt Klaschen', 'Kingsley-Pierson'], ['Kyler Tendal', 'SBL'], ['Ty Schuttpelz', 'Remsen St. Mary\'s'], ['Tyten Waldschmitt', 'Remsen St. Mary\'s'], ['Reece Stockton', 'South Sioux City'], ['Paxton Jager', 'MOC-FV']],
    '18b': [['Dawson Spies', 'Hinton'], ['Dalten Klein', 'Remsen St. Mary\'s'], ['Carter Hayes', 'Sergeant Bluff-Luton'], ['Braydyn Huffman', 'Sergeant Bluff-Luton'], ['Collin Frazee', 'Sioux City West'], ['Aiden Myrtue', 'Ridge View'], ['Ryan Barry', 'Ridge View'], ['Cade Schmidt', 'MVAOCOU'], ['Colin Smeltzer', 'MVAOCOU'], ['Max Weerheim', 'Sioux City North'], ['Vaughn Hoffman', 'Dakota Valley'], ['Gabe Nicks', 'Harris-Lake Park']],
    'lg': [['Brandon Dreckman', 'MMCRU'], ['Parker Glassmaker', 'MMCRU'], ['Ryan Dreckman', 'MMCRU'], ['Blake Myrtue', 'Ridge View'], ['Aiden Myrtue', 'Ridge View'], ['Crew Christiansen', 'SBL'], ['Carter Hayes', 'SBL'], ['Nathan Gaswint', 'Bishop Heelan'], ['Andrew Nelson', 'Sioux Central'], ['Dawson Spies', 'Hinton'], ['Gabe Nicks', 'Harris-Lake Park'], ['Dalten Klein', 'Remsen St. Mary\'s'], ['Collin Frazee', 'Sioux City West'], ['Max Weerheim', 'Sioux City North'], ['Ryan Boone', 'MOC-FV'], ['Andrew Greenfield', 'Newell-Fonda'], ['Ben Vermilyea', 'Lawton-Bronson'], ['Easton Chute', 'Woodbury Central']]
  },

  /* SAMPLE: one made-up player to show what a full recruiting page looks like. Every value is invented. */
  samplePlayer: {
    name: 'Sample Player', num: '12', grad: 2028, pos: 'SS / RHP', team: '16U Showcase', bats: 'R', throws: 'R', ht: '6\'0"', wt: 170, school: 'Sample High School', gpa: '3.8',
    meas: [['60 yard', '6.9'], ['Exit velo', '91'], ['Infield velo', '84'], ['Fastball', '85'], ['Pop time', 'n/a']],
    stat: { head: ['Season', 'G', 'AVG', 'OBP', 'H', '2B', 'HR', 'RBI', 'SB'], rows: [['Fall 2026', '14', '.357', '.451', '15', '4', '1', '11', '6'], ['Summer 2026', '31', '.331', '.418', '34', '8', '2', '22', '13']] },
    pitch: { head: ['Season', 'IP', 'ERA', 'K', 'BB', 'WHIP'], rows: [['Fall 2026', '12.1', '2.27', '17', '5', '1.05'], ['Summer 2026', '28.0', '2.75', '33', '11', '1.14']] },
    about: 'Three year varsity starter. Leads off or hits second and plays up the middle. Looking for a program where he can study engineering and compete for innings on the mound.'
  },

  /* REAL: Baseball Tryouts page, "2027 Baseball Tryouts". The page gives the age groups and says dates will be posted on Facebook. */
  tryoutAges: [
    ['8U', '5/1/2018 to 4/30/2019'], ['9U', '5/1/2017 to 4/30/2018'], ['10U', '5/1/2016 to 4/30/2017'], ['11U', '5/1/2015 to 4/30/2016'],
    ['12U', '5/1/2014 to 4/30/2015'], ['13U', '5/1/2013 to 4/30/2014'], ['14U', '5/1/2012 to 4/30/2013']
  ],
  /* REAL: fields on the club's own player registration form */
  regFields: ['Player full name', 'Birthday', 'Graduation year', 'Futures team (coach) selected to', 'School district', 'Hometown', 'Parent name, email and phone', 'Second parent (optional)', 'Parental waiver and code of conduct'],

  /* REAL: Trainers pages and each trainer's bio page */
  staff: [
    { id: 'robin', name: 'Robin Chute', role: 'Founder, President and CEO. Youth Baseball Director', spec: 'Hitting and fielding', phone: '712-899-7333', pos: '50% 20%',
      points: ['Played at Kirkwood CC, the University of South Dakota and Briar Cliff University', 'Played professionally for the Sioux City Explorers', 'Coached for Briar Cliff University and Woodbury Central High School'],
      bio: 'Three-time All-State selection at South Tama High School. In college he earned three All-Conference selections, was named team MVP twice and still holds the Briar Cliff record for most hits in a season. He played for the Sioux City Explorers, spent 15 seasons with the Vermillion Red Sox and still plays for the Garretson Blue Jays. His 2017 Futures team won the Iowa USSSA Majors state championship, and he guided Moville Post 303 Futures to the 2022 Iowa Legion state title in the team\'s second year.' },
    { id: 'carter', name: 'Carter Bleil', role: 'High School Baseball Director. Social Media Director', spec: 'Hitting and fielding', phone: '712-870-8484', pos: '50% 18%',
      points: ['Played at Kirkwood CC and Marshalltown CC', 'Coaches the Futures high school baseball teams', 'Three years of personal high school and youth training'],
      bio: 'Carter played three years of college baseball and was named Fall MVP in his second year at Kirkwood. A five year varsity starter at Woodbury Central High School, he was All-State twice, All-District five times and All-Conference five times. He was part of the 2022 Futures Legion state champion team and the 2017 Futures USSSA Majors state champion team. Carter is on the University of Iowa baseball staff, working with the video, technology and tracking equipment.' },
    { id: 'kaleb', name: 'Kaleb Bleil', role: 'Baseball Trainer. High school coach', spec: 'Hitting and fielding', phone: '712-870-8560', pos: '50% 20%',
      points: ['Played at Morningside University', 'Played on two state champion Futures teams', 'Coaches Futures high school baseball teams'], bio: '' },
    { id: 'matt', name: 'Matt Passarelle', role: 'Baseball Trainer', spec: 'Hitting and catching', phone: '732-403-6421', pos: '50% 15%',
      points: ['Played at Iona College', 'Played professionally in the Frontier League', 'Coached for the Explorers and the Chicago Dogs'],
      bio: 'Field manager of the Chicago Dogs beginning in 2025. Hitting coach for the Sioux City Explorers from 2015 to 2019, a stretch that brought back to back Central Division championships in 2015 and 2016, a South Division championship in 2019 and a 75-25 record in 2015. He helped the Milwaukee Milkmen to a championship in 2020 and the Kane County Cougars to the 2024 Wolff Cup.' },
    { id: 'bobby', name: 'Bobby Post', role: 'Baseball Trainer', spec: 'Pitching', phone: '712-212-5987', pos: '50% 20%',
      points: ['Played at Cerritos JC and the University of Nevada', 'Played professionally for the Explorers and the Canaries', '17 years coaching for the Sioux City Explorers'],
      bio: 'A native of Victorville, California, Post went 18-5 at Nevada and pitched five professional seasons in the Northern League, going 35-19 between Sioux Falls and Sioux City. He is fifth all time in innings pitched for the Explorers, and his 22 starts in 1998 still rank first in franchise history. He is entering his 17th season on the Explorers coaching staff.' },
  ],
  /* REAL: named on the club's site without a baseball photo */
  moreStaff: [
    { name: 'Martez Van Buren', role: 'Softball Director', phone: '972-365-9155' },
    { name: 'Mark Martindale', role: 'Siouxperior Leagues', phone: '712-202-3878' },
    { name: 'Kylee Lukes', role: 'Softball Trainer. Played at Briar Cliff University, coached at Dakota Valley High School' },
    { name: 'Ella Fitzpatrick', role: 'Softball Trainer. 2022 MRAC Player of the Year', phone: '402-973-2818' }
  ],

  /* REAL: Swing Lab page, Book Online page and Plans and Pricing page */
  lab: {
    name: 'The Swing Lab',
    about: 'The Swing Lab Batting Cages opened in August 2024 for the teams and players in the Futures program. The cages are used primarily for our teams and for professional baseball and softball lessons. We have 3 turfed cages, batting machines and portable mounds for players to maximize their training.',
    addr: 'South Sioux City, NE',
    addrA: '428 E 9th St, South Sioux City, NE', addrB: '440 E Street, South Sioux City, NE',
    cages: [{ id: 'c1', name: 'Cage 1' }, { id: 'c2', name: 'Cage 2' }, { id: 'c3', name: 'Cage 3' }],
    rate: 30, pack: { n: 10, price: 300, note: 'Valid for 12 months, good in any of the three cages' },
    team: 'Futures teams book cage time as part of their season. Trainers who partner with the club use the cages at a reduced price for Futures families.',
    /* SAMPLE: the club posts its cage calendar as an embedded widget, so these open times are placeholders */
    slots: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']
  },
  /* REAL: 2026 Rapsodo Hitting Leagues page and Winter Hitting Leagues page */
  leagues: [
    { name: 'Winter Developmental Hitting League, 2026 to 2027', text: 'New format. No seven inning games, no three up and three down. A 4 week league built on player development, with a different hitting focus and competition every week. Two sessions: December and January, then February and March. Baseball and softball.' },
    { name: 'Rapsodo Hitting Leagues', text: 'Teams of 4. A fast paced 4 week league that uses Rapsodo technology to read where the ball is hit and whether it is an out or a hit. Youth baseball, youth softball, high school baseball, high school softball and adult slow pitch divisions.' }
  ],

  /* TOURNAMENTS
     REAL: dates, fees, divisions and entry counts are from each event's public USSSA page, read December 23, 2026.
     Robin Chute is the USSSA director of record on every one. */
  venue: { name: 'Seaboard Triumph Foods Expo Center', addr: '550 Expo Center Dr, Sioux City, IA 51101' },
  events: [
    { id: 'fin-13aa', usssa: '420978', art: 'ev-futureisnow', name: 'The Future Is Now, Indoor 1 Day', sub: '11U AA and 13U Open, 3 game guarantee', a: '2027-03-21', b: '2027-03-21', kind: 'One day event', indoor: true,
      divs: [['11U AA', 788, 4, 0, 'Pool to split single'], ['13U Open', 788, 6, 2, 'Pool to split single']] },
    { id: 'fin-13', usssa: '420983', art: 'ev-futureisnow', name: 'The Future Is Now, Indoor 1 Day', sub: '13U AA, 3 game guarantee', a: '2027-03-27', b: '2027-03-27', kind: 'One day event', indoor: true,
      divs: [['13U AA', 788, 6, 3, 'Round robin']] },
    { id: 'tomorrow', usssa: '420986', art: 'ev-tomorrow', name: 'Tomorrow\'s Future, Indoor', sub: '11U and 12U, 3 game guarantee', a: '2027-04-02', b: '2027-04-04', kind: 'State qualifier', indoor: true,
      divs: [['11U Open', 945, 4, 4, 'Pool to single elimination'], ['12U AA', 788, 8, 3, '3 game guarantee'], ['12U Open', 788, 8, 2, '3 game guarantee']] },
    { id: 'watf', usssa: '423858', art: 'ev-wearethefuture', name: 'We Are The Futures', sub: '8U through 14U, 4 game guarantee', a: '2027-06-05', b: '2027-06-06', kind: 'State qualifier', indoor: false,
      divs: [['8U Open', 525, 8, 0], ['9U AA', 525, 8, 1], ['9U Open', 525, 8, 0], ['10U AA', 525, 8, 0], ['10U Open', 525, 8, 0], ['11U AA', 525, 8, 0], ['11U Open', 525, 8, 1], ['12U AA', 525, 8, 1], ['12U Open', 525, 8, 0], ['13U AA', 525, 8, 2], ['13U Open', 525, 8, 0], ['14U Open', 525, 8, 0]] }
  ],
  /* REAL: last season's Futures-run baseball events on USSSA. [name, dates, divisions, entries, fee] */
  pastEvents: [
    ['The Future Is Now, Indoor 14U', 'March 15, 2026', '14U Open', '4 of 4, sold out', '$788'],
    ['The Future Is Now, Indoor 10U', 'March 20 to 21, 2026', '10U AAA', '4 of 4, sold out', '$961'],
    ['The Future Is Now, Indoor 13U Wood Bat', 'March 21 to 22, 2026', '13U AA and 13U Open', '12 of 12, sold out', '$961'],
    ['Tomorrow\'s Future, Indoor 11U', 'March 27 to 28, 2026', '11U AAA', '4 of 4, sold out', '$961'],
    ['Tomorrow\'s Future, Indoor 12U Wood Bat', 'March 28 to 29, 2026', '12U AA and 12U Open', '10 of 10, sold out', '$961'],
    ['We Are The Futures', 'June 6 to 8, 2025', '10U AAA through 13U Open', '30 teams', '$473'],
    ['Lewis and Clark Fall Xpedition, 14U', 'August 30, 2025', '14U Open, at Lewis and Clark Park', '4 of 4, sold out', '$473'],
    ['M\'side Mayhem, 12U, all turf', 'May 4 to 5, 2024', '12U AA', '4 teams', '$630'],
    ['Battle @ The Cliff, 13U', 'May 12, 2024', '13U AA', '4 of 4, sold out', '$552']
  ],
  /* REAL: Slow Pitch Tournament Series page, 2026/2027 dates */
  slowpitch: [
    { name: 'Frosty Balls', art: 'ev-frosty', a: '2026-12-12', b: '2026-12-12', divs: ['Upper, 4 teams', 'Lower, 6 teams', 'Coed, 6 teams'] },
    { name: 'Snowball Fight', art: 'ev-snowball', a: '2027-01-15', b: '2027-01-16', divs: ['Lower, 6 teams (Friday)', 'Rec, 4 teams', 'Women\'s, 4 teams', 'Coed, 8 teams'] },
    { name: 'Winter Showdown', art: 'ev-showdown', a: '2027-02-05', b: '2027-02-06', divs: ['Rec, 6 teams (Friday)', 'Upper, 4 teams', 'Lower, 4 teams', 'Coed, 8 teams'] },
    { name: 'Sioux Series', art: 'ev-siouxseries', a: '2027-03-12', b: '2027-03-13', divs: ['Coed, 6 teams (Friday)', 'Upper, 4 teams', 'Women\'s, 4 teams', 'Lower, 8 teams'] }
  ],
  seriesAbout: 'The Sioux City Futures host a Scheels tournament series: seven weekends of indoor tournaments in winter and spring for youth baseball, youth softball and adult slow pitch softball, plus four weekends of outdoor tournaments. Indoor events are played at the Seaboard Triumph Foods Expo Center in Sioux City. Outdoor events are hosted with Morningside, Briar Cliff, the Sioux City Explorers, South Sioux City Little League and Westside Little League.',
  slowAbout: 'The Futures slow pitch series began in February 2021 as the first sporting event ever held at the Expo Center. A second tournament was added in 2022, a third in 2024 and a fourth in 2025.',
  /* REAL: FAQ from the club's indoor tournament pages, lightly trimmed */
  faq: [
    ['What kind of footwear can I wear?', 'Molded cleats, tennis shoes or turf shoes. No metal cleats. We recommend turf shoes or tennis shoes first. Molded cleats are allowed, but more people slip in them.'],
    ['Can I bring my own food or drinks?', 'No. The Expo Center sells food and drinks.'],
    ['Can I bring my pet?', 'Only a registered service animal.'],
    ['Where is seating?', 'Seating for fans is upstairs. Only coaches and players are allowed downstairs before, during and after games. There is some seating upstairs, but we recommend bringing a chair just in case. A small area next to the dugouts is set aside for GameChanger and video parents.'],
    ['Is there an elevator?', 'Yes, but it is very slow and does break down at times.'],
    ['Where can players warm up?', 'Stretch in the hallway or the open area outside the field. Before the game there is time to play catch and take a few ground balls. At least 5 hitting nets are on site. Pitchers and relief pitchers warm up behind the center field fence.'],
    ['Where can coaches sit?', 'Dugouts run along the nets next to each other. Coaches cannot be in the on deck area. If you are not on the field you need to be in or behind the dugout.']
  ],

  /* REAL: Siouxperior league pages */
  siouxperior: {
    about: 'The Siouxperior high school fall and spring baseball leagues were started by Mark Martindale and Robin Chute of the Sioux City Futures to give Siouxland players reps, development and good competition, with schedules made early.',
    points: ['Pitch limits to protect arms', 'Junior Division (grades 8 to 10) and Senior Division (grades 8 to 12)', 'Multiple locations in the Siouxland area', 'Sign up as an individual, a half team (5 to 6 players) or a full team (9 or more)', 'Regular season, then a tournament for each level over the last two weeks'],
    fees: [['Full team, fall league', '$1,400'], ['Half team, fall league', '$700'], ['Jerseys, full team', '$70'], ['Jerseys, half team', '$35']],
    champs: '2025 fall champions: Iowa All Stars (Senior Division) and Sioux City East (Junior Division).'
  },

  /* REAL: Sponsors page, 2026/2027 Futures sponsors (names as shown by text or logo) */
  sponsors: {
    title: 'Scheels',
    named: [['Home Run sponsors', ['3X Trucking LLC', 'Hemer Plumbing, Heating and Electric']], ['Triple sponsors', ['Piping Resources', 'Mel\'s Pawn Shop', 'Emily Brewer at Cardinal City Realty']]],
    logos: ['Summit Dental Health', 'Ritz Chiropractic', 'Sunesta of Siouxland and Dakotas', 'Riverside Technologies, Inc.', 'Mobren', 'Marriott South Sioux City Riverfront', 'Gutter Helmet of Siouxland and Dakotas', 'Mortenson Family Dental', 'Building Crafts, Inc.', 'Gracon', 'Klass Law Firm', 'K&B Transportation', 'Sooland Bobcat', 'Nor-Am Cold Storage', 'Andersen', 'Schweitzberger Trucking', 'Cherokee Monument Company', 'Central Bank', 'Ho-Chunk, Inc.', 'Kvidera Mechanical Contractor', 'Hewitt Trucking', 'Darling Ingredients', 'Woodhouse', 'Wall of Fame', 'Good Boy Baseball']
  },

  /* REAL: every item is on the club's site, its Facebook page or USSSA today. Dates are the dates the club gives. */
  news: [
    { tag: 'Tournaments', title: 'Registration is open for the 2027 Scheels baseball series', text: 'Four Futures tournaments are on the USSSA calendar: The Future Is Now on March 21 and March 27, Tomorrow\'s Future on April 2 to 4 and We Are The Futures on June 5 to 6. The 11U Open division of Tomorrow\'s Future is already sold out.', link: ['tournaments.html', 'Dates, fees and team entry'] },
    { tag: 'Swing Lab', title: 'The Winter Hitting League has a new format', text: 'No more seven inning games. The redesigned 4 week league is built on player development, with a different hitting focus and competition each week. More development, less wasted time.', link: ['swinglab.html#leagues', 'Hitting leagues'] },
    { tag: 'High school', title: '16U Showcase roster announced for fall 2026', text: 'Sixteen players from thirteen Siouxland high schools make up the 16U team coached by Robin Chute.', link: ['team.html?t=16u-chute', 'See the roster'] },
    { tag: 'Slow pitch', title: 'Three indoor slow pitch weekends left this winter', text: 'Snowball Fight on January 15 to 16, Winter Showdown on February 5 to 6 and Sioux Series on March 12 to 13, all at the Expo Center.', link: ['tournaments.html#slowpitch', 'Slow pitch series'] },
    { tag: 'Gear', title: 'New apparel store with Berserk Athletics', text: 'The club has partnered with Berserk Athletics to open a store with apparel it has not offered Futures families before.', link: ['contact.html', 'Ask about team gear'] },
    { tag: 'Fundraisers', title: 'Jolly Time popcorn and Country Meats orders', text: 'Both fundraisers closed on December 3. Profit from every box a player sells goes straight to that player\'s fees. Orders are picked up at the Swing Lab.', link: ['register.html', 'How fees work'] },
    { tag: 'Thank you', title: 'Thank you, Nor-Am Cold Storage and Mobren Transport', text: 'Two of the sponsors whose support helps the program keep growing and gives more Siouxland kids a place to play.', link: ['about.html#sponsors', 'All sponsors'] }
  ]
};
