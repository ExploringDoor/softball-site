/* Motor City Hit Dogs sample site: all content lives here.
   REAL = taken from motorcityhitdogs.com, hitdogscamps.leagueapps.com or the club's public Facebook page (Dec 23, 2026).
   Anything marked sample:true is made up to show a feature and is labelled "Sample" on the page. */
window.HD = {
  club: {
    name: 'Motor City Hit Dogs',
    short: 'Hit Dogs',
    place: 'Rochester Hills, Michigan',
    addr1: '2703 Product Drive', addr2: 'Rochester Hills, MI 48309',
    est: 2003,
    scott: { name: 'Scott Leonard', phone: '(313) 334-8306', email: 'scottleonard70@gmail.com' },
    tony: { name: 'Tony Leonard', phone: '(586) 864-2406', email: 'tleonard25@yahoo.com' },
    campsEmail: 'hitdogsbaseball23@yahoo.com',
    facebook: 'https://www.facebook.com/MCHitDogs/',
    x: 'https://twitter.com/MCHitDogs',
    store: 'https://tcateamstore.chipply.com/MCHitDogs/store.aspx?action=viewall'
  },

  /* 2026 Teams & Coaching Staff table on motorcityhitdogs.com/teams, in the club's order. [age, head coach as listed] */
  teams: [
    ['7U', 'T Leonard #1'], ['7U', 'T Leonard #2'], ['8U', 'Coach Moore'], ['8U', 'T Leonard'], ['9U', 'Dave Gaber'], ['9U', 'Meier'],
    ['10U', 'Geldof'], ['10U', 'Lara'], ['10U', 'Mike Toribio'], ['10U', 'Pat Hachinski'], ['11U', 'Hall'], ['11U', 'Hock'],
    ['12U', 'Bowden'], ['12U', 'Kirschbaum'], ['12U', 'Kolodziejski'], ['12U', 'MacDonald'], ['12U', 'S. Leonard'], ['12U', 'T. Leonard/Kerner'], ['12U', 'Toribio'],
    ['13U', 'Wrobel'], ['14U', 'Hall'], ['14U', 'Lara'], ['14U', 'Matuszak'], ['14U', 'Tessmer'],
    ['15U', 'Moran'], ['15U', 'Procissi'], ['15U', 'Wingate'], ['15U', 'Wrobel'],
    ['16U', 'Hammond'], ['16U', 'Kunes'], ['16U', 'Mahaffy'], ['16U', 'Matos'], ['16U/17U', 'Bentley'], ['17U', 'S Leonard'], ['17U', 'T. Leonard'], ['18U', 'Meier']
  ],
  /* Things the club itself posted about a named team. key = age|coach */
  teamNotes: {
    '12U|Toribio': { gfx: 'toribio-12u', w: 1289, h: 1315, lines: ['Patriot Classic champions at Grand Park, Indiana', 'Won the final 5 to 0 over GRB Rays'], src: 'Club Facebook post' },
    '12U|Bowden': { gfx: 'bowden-12u', w: 720, h: 960, lines: ['Saginaw Sugar Beets Tournament champions'], src: 'Club Facebook post' },
    '12U|Kolodziejski': { gfx: 'tbr-kolo', w: 960, h: 960, lines: ['2026 TBR National Champions (posted by the club as "12U Motor City Hit Dogs Kolo")'], src: 'Club Facebook post' },
    '8U|T Leonard': { gfx: 'leonard-8u', w: 731, h: 960, lines: ['Perfect Game Michigan State Championship, 8U', 'Two championships in two weeks'], src: 'Club Facebook post' }
  },

  /* Real numbers, each with where the club says it */
  proof: [
    ['36', 'teams listed for 2026', '7U through 18U, on the club Teams page'],
    ['16', 'MLB draft picks and signees', 'named on the club MLB Draftees page'],
    ['24,000', 'square foot indoor facility', 'Rochester Hills, with 4 outdoor fields'],
    ['2003', 'the year it started', 'on the club summer schedule graphic']
  ],

  news: [
    { id: 'santa-slam', tag: 'Champions', when: 'December 2026', title: 'Hitdogs Meier win the Santa Slam', photo: ['photos/dome', 1600, 900], full: 'gfx/santa-slam',
      body: ['Hitdogs Meier brought home the Santa Slam Championship at Oakland Yard.', 'They outscored opponents 28 to 12 over 4 games and collected 25 hits. It was the team\'s second straight tournament championship.'], src: 'Club Facebook post' },
    { id: 'holiday-camp', tag: 'Camps', when: 'December 28 and 29, 2026', title: 'Free Holiday Camp at the Eastside facility', photo: ['gfx/xmas-camp', 874, 960], flyer: true,
      body: ['Two free days at 2703 Product Drive. Lil Dogs ages 4 to 7 go 9:00 to 11:00 AM, youth hitting for 8U to 13U runs 11:00 AM to 12:30 PM, and youth fielding for 8U to 13U runs 12:30 to 2:00 PM. December 29 follows the same format.', 'Lead instructors are Scott Leonard, Ian Yetsko and Tony Leonard. Registration closed December 15.'], src: 'Club Facebook flyer and hitdogscamps.leagueapps.com', link: ['camps.html', 'See all camps'] },
    { id: 'cooperstown', tag: 'Champions', when: '2026', title: 'Cooperstown Dreams Park champions, 10 and 0', photo: ['photos/cooperstown-field', 1150, 827], full: 'gfx/cooperstown-champs',
      body: ['Motor City Hit Dogs National won Week 10 at Cooperstown Dreams Park, finishing 10 and 0.', 'The boys hit 75 home runs, scored 195 runs and gave up 25 in 10 games. The final was 17 to 5.'], src: 'Club Facebook post' },
    { id: 'tbr', tag: 'Champions', when: '2026', title: '12U Hit Dogs Kolo are TBR National Champions', photo: ['gfx/tbr-kolo', 960, 960], flyer: true,
      body: ['The 12U Motor City Hit Dogs Kolo team won the 2026 TBR National Championship.'], src: 'Club Facebook post' },
    { id: 'remes', tag: 'Staff', when: 'December 2026', title: 'Former Detroit Tiger Tim Remes joins as catching and hitting coach', photo: ['gfx/tim-remes', 642, 960], flyer: true,
      body: ['Tim Remes has joined Motor City Hit Dogs Rochester (Eastside) as catching and hitting coach.', 'Tim has a 14 year background with MLB baseball. He played professionally from 2012 to 2018 and was the bullpen catcher for the Tigers from 2018 to 2026. He played at Santa Fe College.'], src: 'Club Facebook post' },
    { id: 'summer-2027', tag: 'High school', when: 'Summer 2027', title: '2026/2027 summer schedule released', photo: ['gfx/summer-schedule', 804, 960], flyer: true,
      body: ['Four events for the uncommitted high school group: Exposure at The Grands (June 11 to 14), College Prep Classic Legacy (June 18 to 21), Michigan Summer Championship PBR (July 9 to 12) and Mid-Michigan Summer Championship PBR (July 16 to 19).', 'College coaches in attendance and PBR scout coverage.'], src: 'Club Facebook graphic', link: ['schedule.html', 'Full schedule'] },
    { id: 'leonard-8u', tag: 'Champions', when: '2026', title: '8U Hit Dogs Leonard win the Perfect Game state title', photo: ['gfx/leonard-8u', 731, 960], flyer: true,
      body: ['The 8U Motor City Hit Dogs Leonard team won the Perfect Game Michigan State Championship, their second championship in two weeks.'], src: 'Club Facebook post' },
    { id: 'toribio', tag: 'Champions', when: '2026', title: '12U Toribio take the Patriot Classic at Grand Park', photo: ['gfx/toribio-12u', 1289, 1315], flyer: true,
      body: ['Motor City Hit Dogs 12U Toribio won the Patriot Classic at Grand Park, Indiana, beating GRB Rays 5 to 0 in the final.'], src: 'Club Facebook post' },
    { id: 'bowden', tag: 'Champions', when: '2026', title: '12U Bowden win the Saginaw Sugar Beets Tournament', photo: ['gfx/bowden-12u', 720, 960], flyer: true,
      body: ['Hit Dogs 12U Bowden are champions of the Saginaw Sugar Beets Tournament.'], src: 'Club Facebook post' },
  ],

  /* Real results the club has posted. No dates invented. */
  results: [
    ['Santa Slam, Oakland Yard', 'Hitdogs Meier', 'Champions', '28 to 12 over 4 games'],
    ['Cooperstown Dreams Park, Week 10', 'Hit Dogs National', 'Champions', '10 and 0, final 17 to 5'],
    ['TBR National Championship 2026', '12U Kolo', 'Champions', ''],
    ['Perfect Game Michigan State Championship', '8U Leonard', 'Champions', ''],
    ['Patriot Classic, Grand Park, Indiana', '12U Toribio', 'Champions', 'Final 5 to 0 over GRB Rays'],
    ['Saginaw Sugar Beets Tournament', '12U Bowden', 'Champions', '']
  ],
  summer: [
    ['2027-06-11', 'June 11 to 14', 'Exposure at The Grands'],
    ['2027-06-18', 'June 18 to 21', 'College Prep Classic Legacy'],
    ['2027-07-09', 'July 9 to 12', 'Michigan Summer Championship (PBR)'],
    ['2027-07-16', 'July 16 to 19', 'Mid-Michigan Summer Championship (PBR)']
  ],
  dates: [
    ['2026-12-28', 'Dec 28 and 29', 'Free Holiday Camp', 'Ages 4 to 13. Registration closed Dec 15.', 'camps.html'],
    ['2027-01-08', 'Jan 8 to Mar 14', 'Little Dogs Academy, winter session', 'Ages 5 to 8', 'camps.html'],
    ['2027-03-10', 'Through Mar 10', 'High School and Youth Camps', 'Started Nov 4, 16.5 weeks', 'camps.html']
  ],
  sampleWeekend: [
    ['Sat 8:00 AM', 'Pool game 1', 'Field 3'], ['Sat 11:30 AM', 'Pool game 2', 'Field 1'], ['Sun 9:00 AM', 'Bracket play', 'Field TBD']
  ],

  /* Camps: real programs, dates and prices from motorcityhitdogs.com/camps and hitdogscamps.leagueapps.com */
  camps: [
    { id: 'hs', group: 'High school', name: 'High School Camp', dates: 'November 4 to March 10', price: 1850, deposit: 400, note: '16.5 weeks, two 2 hour practices a week' },
    { id: 'youth', group: 'Youth', name: 'Youth Camp', dates: 'November 4 to March 10', price: 1850, deposit: 400, note: '16.5 weeks, two 2 hour practices a week' },
    { id: 'ld1', group: 'Little Dogs (5 to 8)', name: 'Little Dogs Academy, fall session', dates: 'October 9 to December 20', price: 925, deposit: 325, note: 'Two days a week, 15 spots', closed: 'Session finished' },
    { id: 'ld2', group: 'Little Dogs (5 to 8)', name: 'Little Dogs Academy, winter session', dates: 'January 8 to March 14', price: 925, deposit: 325, note: 'Two days a week, 15 spots' },
    { id: 'xmas1', group: 'Little Dogs (5 to 8)', name: 'Free Holiday Camp: Lil Dogs', dates: 'December 28 and 29, 9:00 to 11:00 AM', price: 0, deposit: 0, note: 'Ages 4 to 7', closed: 'Registration closed Dec 15' },
    { id: 'xmas2', group: 'Youth', name: 'Free Holiday Camp: youth hitting', dates: 'December 28 and 29, 11:00 AM to 12:30 PM', price: 0, deposit: 0, note: '8U to 13U', closed: 'Registration closed Dec 15' },
    { id: 'xmas3', group: 'Youth', name: 'Free Holiday Camp: youth fielding', dates: 'December 28 and 29, 12:30 to 2:00 PM', price: 0, deposit: 0, note: '8U to 13U', closed: 'Registration closed Dec 15' }
  ],
  campGroups: ['Little Dogs (5 to 8)', 'Youth', 'High school'],
  campPoints: ['Hitting, fielding and strength training. This is not a pitching camp.', 'Two practices a week, 2 hours each, for 16.5 weeks', 'Professional and former college athletes do the training', 'Every camper, Hit Dog or not, can use the facility 24/7 for the length of the camp', 'It starts with a full assessment, then a plan built for each player'],
  campTrainers: [['Ian Yetsko', 'Hitting and fielding. Professional trainer, former collegiate player at Oakland University, current minor leaguer.'], ['Jim Geldhof', 'Hitting coach. Central Michigan University.'], ['Jim Harsen', 'Strength training coach. Degree in physical therapy.'], ['Tony and Scott Leonard', 'Run the defense training. 22 years coaching the club\'s national teams.']],
  tech: [['Blast Motion', 'A sensor on the bat handle. Real time feedback on attack angle, bat speed, launch angle and exit velo.'], ['Rapsodo', 'Computer vision and radar for batted ball numbers, so progress is tracked over time.'], ['HitTrax', 'Two HitTrax units in the building for game like at bats indoors.'], ['12 pitching machines', 'Inside and outside fastballs, curveballs from both sides, over velocity and exact locations.']],
  littleDogs: ['For 5 to 8 year olds. Proper hitting mechanics, fielding mechanics, base running and pitching.', 'Two days a week through the end of the session.', 'The indoor infield means scrimmages all winter.', 'Select players are invited to the 8U team for the following season.', 'Only 15 spots per session, and they go quick every year.'],

  facility: {
    points: [['24,000 sq ft', 'Indoor training facility in Rochester Hills'], ['4', 'Dedicated outdoor fields'], ['24/7', 'Access for coaches and players'], ['12', 'Pitching machines'], ['2 + 2', 'HitTrax and Rapsodo units'], ['3x', 'Each team trains three times a week']],
    text: ['Coaches and players have 24/7 access to the private facility, so teams can get in for extra reps at any time.', 'It includes a fully stocked weight room, an indoor infield, multiple pitching and hitting machines, and a professional trainer provided in your practice.']
  },

  /* Staff. Bios from motorcityhitdogs.com/staff, shortened. img only where the club's own graphic names the person. */
  directors: [
    { name: 'Scott Leonard', role: 'Co-owner. Director of Player Development. College Placement Coordinator.', phone: '(313) 334-8306', bio: 'Scott has guided over 128 players to the college level. His teams consistently rank in the top 10 nationally, and his record includes 31 USSSA Super NIT Championships, 12 State Titles and multiple top three finishes at the USSSA Wilson DeMarini World Series.' },
    { name: 'Tony Leonard', role: 'Co-owner. Director of Player Development. College Placement Coordinator. Associate Scout, Detroit Tigers.', phone: '(586) 864-2406', bio: 'Tony has helped dozens of players commit to NCAA programs and regularly leads teams ranked in the national top 20. In 2020 his 2023 team won the organization\'s third Perfect Game National Championship. He founded the Little Dogs program.' }
  ],
  board: [{ name: 'Dan Palomba', role: 'Board Member' }, { name: 'Mike Procissi', role: 'Board Member. Head Coach.', bio: 'Mike has coached travel baseball for seven years, ran a small travel program and coached at the showcase level. Sportsmanship, energy and effort are what he teaches.' }],
  instructors: [
    { name: 'Tim Remes', img: 'tim-remes', role: 'Catching and hitting coach', bio: 'Former Detroit Tiger. Played professionally 2012 to 2018, Tigers bullpen catcher 2018 to 2026. Santa Fe College.' },
    { name: 'Harrison Wenson', img: 'harrison-wenson', role: 'Catching instructor', bio: 'Started three years at the University of Michigan before the Los Angeles Angels drafted him.' },
    { name: 'Joe Emanuele', img: 'joe-emanuele', role: 'Throwing program', bio: 'Varsity head coach at Stevenson High School. Michigan High School Baseball Hall of Fame. Driveline certified.' },
    { name: 'Eddie Lara', img: 'eddie-lara', role: 'Hitting and defense', bio: 'Signed in 1995 with the Oakland A\'s. Macomb Community College baseball instructor. Coaching more than 15 years.' },
    { name: 'Devan Ahart', img: 'devan-ahart', role: 'Instructor', bio: 'Wayne State University assistant coach, 2023 GLIAC Tournament champions. 2014 MLB Draft, Los Angeles Dodgers.' },
    { name: 'Tyler Palm', img: 'tyler-palm', role: 'Pitching coach', bio: 'Four years at Oakland University, then the Minnesota Twins organization (2018 to 2023).' },
    { name: 'Ian Yetsko', role: 'Hitting and fielding', bio: 'Professional trainer. Former collegiate player at Oakland University, current minor leaguer.' },
    { name: 'Jim Geldhof', role: 'Hitting coach', bio: 'D1 All-American third baseman at Central Michigan. Two time First Team All-MAC, two time team captain, MAC champion.' },
    { name: 'Jim Harsen', role: 'Strength training coach', bio: 'Degree in physical therapy.' },
    { name: 'Chris Yates', role: 'Hitting and pitching instructor', bio: 'Former professional pitcher. Brings energy to every practice.' },
    { name: 'Nick Plummer', img: 'nick-plummer', role: 'Instructor', bio: '2015 first round pick of the St. Louis Cardinals out of high school. Michigan Mr. Baseball, Under Armour and Perfect Game All-American.' },
    { name: 'Logan Wood', role: 'Instructor', bio: 'Won a state championship at St. Mary\'s High School, then attended the University of Michigan.' },
    { name: 'Jake Rogers', role: 'Instructor', bio: 'Former collegiate player. Assistant and pitching coach at Stevenson High School.' },
    { name: 'Matt Paddock', role: 'Instructor', bio: 'Former collegiate player and high school coach for 22 years.' },
    { name: 'Brett Borrucci', role: 'Instructor', bio: 'High school head coach and former collegiate player.' }
  ],

  /* MLB Draftees page, as the club lists them. [slug, name, line, hasPhoto] */
  pros: [
    ['dante-nori', 'Dante Nori', '2024 MLB Draft, 1st round, pick 27', 0],
    ['joey-broughton', 'Joey Broughton', 'Milwaukee Brewers, 13th round', 1],
    ['spencer-schwellenbach', 'Spencer Schwellenbach', 'Atlanta Braves', 1],
    ['alex-mooney', 'Alex Mooney', 'Cleveland Guardians, 2023 pick 218 (Duke)', 0],
    ['cam-tullar', 'Cam Tullar', 'Los Angeles Angels', 1],
    ['logan-evans', 'Logan Evans', 'Seattle Mariners', 1],
    ['devan-ahart', 'Devan Ahart', 'Los Angeles Dodgers, 2014, 16th round', 1],
    ['jase-bowen', 'Jase Bowen', 'Pittsburgh Pirates, 2019, 11th round', 0],
    ['bryce-bush', 'Bryce Bush', 'Chicago White Sox, 2018, 33rd round', 1],
    ['taylor-grzelakowski', 'Taylor Grzelakowski', 'Minnesota Twins, 2018', 1],
    ['karl-kaufman', 'Karl Kaufman', 'Colorado Rockies, 2019, 2nd round', 0],
    ['nick-plummer', 'Nick Plummer', 'St. Louis Cardinals, 2015, 1st round', 1],
    ['matt-ruppenthal', 'Matt Ruppenthal', 'Houston Astros, 17th round', 0],
    ['blaise-salter', 'Blaise Salter', 'Detroit Tigers, 31st round', 0],
    ['harrison-wenson', 'Harrison Wenson', 'Los Angeles Angels, 2016, 22nd round', 1],
    ['sterling-sharp', 'Sterling Sharp', 'Washington Nationals, 22nd round', 0]
  ],
  /* College Commitments page: only the graphics where name and school read clearly. [slug, name, college, pos, hasPhoto] */
  commits: [
    ['bryson-casto', 'Bryson Casto', 'West Virginia University', '', 1],
    ['ryder-concannon', 'Ryder Concannon', 'West Virginia University', '', 1],
    ['ryan-trout', 'Ryan Trout', 'University of Central Florida', '', 1],
    ['cooper-kruk', 'Cooper Kruk', 'University of Arizona', 'Catcher', 1],
    ['jack-gladd-konopka', 'Jack Gladd-Konopka', 'Buena Vista University', 'LHP', 1],
    ['dallas-terski', 'Dallas Terski', 'Western Michigan University', '', 0],
    ['wyatt-gale', 'Wyatt Gale', 'Army West Point', '', 0]
  ],
  colleges: [
    ['SEC', 'Alabama, Auburn, Vanderbilt, Tennessee, LSU, Ole Miss'], ['ACC', 'Duke, Pitt, Wake Forest, Stanford'], ['Big Ten', 'Michigan, MSU, Nebraska, Indiana, Penn State, Ohio State, Purdue'],
    ['Big 12', 'West Virginia, Arizona, Oklahoma State'], ['Independent', 'Notre Dame'], ['Mid-American', 'Western Michigan, Eastern Michigan, Toledo, Bowling Green, Miami, CMU, Ball State, Ohio, Akron'],
    ['Division II', 'GVSU, WSU, Hillsdale, Davenport, Northwood'], ['Division III', 'Alma, Calvin, Kalamazoo, Adrian, Olivet'], ['NAIA', 'Cleary, Cornerstone, Madonna, Spring Arbor, Siena Heights'], ['NJCAA', 'Mott, LCC, MCC, Henry Ford, Glen Oaks']
  ],

  /* Program Accomplishments on the About page, word for word in substance */
  history: [
    ['2023', ['72 tournament wins', 'PG National Championship, WWBA Hoover, Alabama (14U)', '41 college commitments for the year', '8U, 9U, 10U, 11U, two 13U teams, 14U and 16U all ranked by Perfect Game', '14U Tony Leonard National Team ranked 4th in the nation by Perfect Game']],
    ['2022', ['79 championships and 32 runner up finishes', 'Multiple PG championships', '46 players committed to college']],
    ['2021', ['59 tournament wins', '11 players committed to college', '9U, 11U, 12U, 13U and 14U all ranked top 20 by Perfect Game']],
    ['2020', ['41 tournament wins and 1 national championship', '10U, 11U, 12U and 14U ranked in the top 20 in the nation', 'Third Perfect Game National Championship, July 2020 in Sanford, Florida', '92 USSSA State Titles and over 120 USSSA Super NIT Championships to date']],
    ['2019', ['Six teams ranked in the top 10 nationally', '13U PG World Series runner up', 'Two players selected in the MLB Draft', 'Six State Championships and 10 Super NIT Championships']],
    ['2018', ['Cooperstown Championship']],
    ['2017', ['12U Cooperstown champions', '10U and 11U Super Select champions', '11U USSSA Super NIT champions', '8U, 10U and 12U USSSA State champions', 'Over 30 top quality tournaments won as a program']],
    ['2016', ['16 first place finishes', '4 teams ranked nationally (9U, 10U, 11U, 13U)', '4 teams qualified for the Elite 32', '3rd place at the US Club Nationals', '9U USSSA State champions']],
    ['2015', ['24 first place tournament finishes', '5 teams qualified for the ESPN Elite World Series', '3 USSSA State champions', '8U USA World Series champions', '10U CABA National champions']],
    ['2014', ['31 USSSA tournament first place finishes', '5 USSSA State Championships', '12U Cooperstown champions', '13U TBS National champions, named the TBS number 1 team in the nation', 'All 6 teams qualified for the ESPN Elite World Series at Disney']],
    ['2013', ['38 USSSA tournament first place finishes', '3 State Championships (10U, 12U, 14U)', '14U USSSA AA World Series champions', '25 total wins in the Elite 32 World Series at Disney']],
    ['2012', ['11U ranked number 1 in the nation by USSSA Power Rating', '4 teams ranked number 1 in Michigan', '3 State Championships (9U, 10U, 11U)', '23 first place tournament finishes, 7 of them Super NITs']]
  ],

  gallery: [
    ['toledo', 1600, 1067, 'Champions at The Challenge, Toledo'], ['pg-champs', 1600, 1200, 'Perfect Game tournament champions'], ['orange', 1600, 1200, 'Great Lakes invitational champions'],
    ['dome', 1600, 900, 'Santa Slam champions, Oakland Yard'], ['pink', 1600, 1067, 'Super NIT champions at Grand Park'], ['crowns', 1600, 1473, 'Tournament champions'],
    ['pg-stadium', 1200, 1600, 'Perfect Game tournament champions'], ['legacy-9u', 900, 1600, '9U champions, Legacy Hometown Showdown 2026'], ['trophy-little', 1179, 920, 'Trophy day'],
    ['trophy-mvp', 799, 612, 'Champions and an MVP'], ['cooperstown-field', 1150, 827, 'Cooperstown Dreams Park champions, 2026'], ['cooperstown-board', 1150, 573, 'Cooperstown final: 17 to 5'],
    ['cooperstown', 589, 431, 'At Cooperstown'], ['ncs', 1047, 658, 'NCS champions'], ['shrine14', 668, 703, '14U Shrine Bash champions'], ['trophies', 468, 348, 'Hardware']
  ],
  flyers: [['camp-flyer', 1148, 1370, 'High School and Youth Camps'], ['xmas-camp', 874, 960, 'Free Holiday Camp'], ['summer-schedule', 804, 960, 'Summer 2027 schedule'], ['open-states-11u', 1080, 1350, '11U USSSA Open States champions'], ['pg-14u-2023', 640, 538, '2023 PG 14U National Elite champions'], ['cooperstown-champs', 1079, 1400, 'Cooperstown champions 2026']],

  sponsors: ["Carter's Plumbing, Heating and Cooling", "Dave's Hot Chicken", 'RH House', "AC's Electrical", 'Albrecht Sand and Gravel Co.', 'Northwestern Mutual, Gary Messing', 'Pella', 'Rocco and Tony Auto Sales'],

  /* SAMPLE: one made up player to show what a recruiting page looks like */
  samplePlayer: { name: 'Sample Player', num: 12, year: 2028, pos: 'SS / RHP', bt: 'R/R', team: '16U', meas: [['60 yard', '6.9'], ['Exit velo', '91'], ['Infield velo', '84'], ['Fastball', '85']], sched: [['June 11 to 14', 'Exposure at The Grands'], ['June 18 to 21', 'College Prep Classic Legacy'], ['July 9 to 12', 'Michigan Summer Championship (PBR)'], ['July 16 to 19', 'Mid-Michigan Summer Championship (PBR)']] },
  sampleTryouts: [['7U to 10U', 'Monday, 5:30 to 7:15 PM'], ['11U to 13U', 'Tuesday, 5:30 to 7:15 PM'], ['14U', 'Tuesday, 7:15 to 9:00 PM'], ['15U to 18U', 'Private workouts by appointment']],
  faq: [
    ['Where do teams train?', 'At the club\'s indoor facility at 2703 Product Drive in Rochester Hills, and on its 4 dedicated outdoor fields. Each team trains three times a week.'],
    ['Can my son use the building outside practice?', 'Yes. Coaches and players have 24/7 access to the facility.'],
    ['Do you take whole teams?', 'Yes. The club says it is accepting teams that want to join the organization in Rochester Hills, and it is looking for coaches at all age groups.'],
    ['How do camps get paid?', 'The club takes camp deposits by Venmo and registers campers through LeagueApps. On this sample nothing is charged or sent.']
  ]
};
