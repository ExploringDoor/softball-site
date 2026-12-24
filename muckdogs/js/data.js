/* Muckdogs Baseball Club sample site: content.
   REAL = taken from the club's own public pages on muckdogsbaseballclub.com (home, our mission, coaching staff, team pages,
   tournament pages, facility, academy, practice, alumni, college commitments, Bret's Blog, Winter Skills flyer), read Dec 24, 2026.
   SAMPLE = made up to show a feature, and marked Sample on the page.
   Rosters, alumni and signing classes are in data-gen.js. */
window.MD = {
  club: {
    name: 'Muckdogs Baseball Club',
    short: 'Muckdogs',
    place: 'Sparks, Nevada',
    region: 'Northern Nevada',
    since: 2003,
    phone: '(775) 843-5172', phoneWho: 'Bret Pagni',
    phone2: '(775) 745-6508', phone2Who: 'Ken Camel',
    office: '(775) 856-2434',
    email: 'bretpagni@gmail.com',
    email2: 'ken.camel@att.net',
    facebook: 'https://www.facebook.com/muckdogsbaseball',
    twitter: 'https://twitter.com/bretmuckdogs',
    realSite: 'https://www.muckdogsbaseballclub.com/',
    academy: { name: "Bret's Baseball and Softball Academy", addr: '539 Vista Blvd., Sparks, NV 89434', map: 'https://www.google.com/maps/search/?api=1&query=539+Vista+Blvd+Sparks+NV+89434' },
    park: { name: 'Golden Eagle Regional Park', addr: '6400 Vista Blvd., Sparks, NV 89436', map: 'https://www.google.com/maps/search/?api=1&query=Golden+Eagle+Regional+Park+Sparks+NV' },
    mission: 'A place where young men grow as athletes, as students and as people. Baseball is the tool. The goal is a player who is ready for high school, for college and for life after the game.',
    goals: ['Be good students and good citizens first', 'Get every player ready for the next level of baseball', 'Have as much fun as possible while competing at a very high level']
  },

  /* REAL: numbers the club states on its home and mission pages */
  numbers: [
    ['340+', 'players placed in college baseball since 2003'],
    ['73', 'reached NCAA Division One'],
    ['60', 'reached NCAA Division Two'],
    ['15', 'drafted by MLB organizations'],
    ['3', 'made it to the major leagues']
  ],

  /* REAL: titles and top finishes named on the club's pages */
  titles: [
    { year: 2010, what: 'Joe DiMaggio World Series champions', note: 'The 19U went undefeated at the World Series. Tyler Osborne was named Most Valuable Pitcher and Chris Stocker Most Valuable Player. Managed by Ken Camel with Bret Pagni and Matt Rutledge.' },
    { year: 2014, what: 'All World Sports World Series champions', note: 'The 19U won it at Golden Eagle and finished the summer 47-16-1.' },
    { year: 2017, what: '53 wins, 4 losses', note: 'The best summer record in the 19U team\'s history.' },
    { year: 2006, what: 'Third place, Winter Nationals', note: 'The 14U under Ken Camel in Surprise, Arizona.' }
  ],

  /* REAL: the club's pro list (home page "Muckdogs In The News" and the alumni page) */
  pros: [
    { name: 'Carson McCusker', line: 'Minnesota Twins', note: 'Called up to the big leagues in 2025. Folsom Lake College and Oklahoma State. Drafted by Milwaukee in 2017.', mlb: true, photo: 'alumni/carson-mccusker' },
    { name: 'Raymond Kerr', line: 'San Diego Padres', note: 'Major league debut in 2022. Hug High, Mendocino College and Lassen College. Signed with Seattle in 2017.', mlb: true, photo: 'alumni/raymond-kerr' },
    { name: 'Cody Anderson', line: 'Cleveland Indians', note: 'Major league debut in June 2015. Feather River College. 14th round, 2011.', mlb: true },
    { name: 'Skylar Hales', line: 'Texas Rangers', note: '4th round. Reno High and Santa Clara University.', photo: 'alumni/skylar-hales' },
    { name: 'Nico Wagner', line: 'Atlanta Braves', note: '16th round, 2025. South Tahoe High, University of Nevada and West Valley College.', photo: 'alumni/nico-wagner' },
    { name: 'Jadon Bercovich', line: 'Tampa Bay Rays', note: 'Signed in 2024. Damonte Ranch High and San Diego State.' },
    { name: 'Jace Avina', line: 'Milwaukee Brewers', note: '14th round, 2021. Spanish Springs High.' },
    { name: 'Ryan Anderson', line: 'New York Yankees', note: '12th round, 2019. Spanish Springs High and University of Nevada.', photo: 'alumni/ryan-anderson' },
    { name: 'Shane Kelso', line: 'Los Angeles Angels', note: '24th round, 2019. Feather River College and Oklahoma Baptist.', photo: 'alumni/shane-kelso' },
    { name: 'Spencer Jones', line: 'Tampa Bay Rays', note: '10th round, 2016. Reed High, Mendocino College and University of Washington.', photo: 'alumni/spencer-jones' },
    { name: 'Christian Stolo', line: 'Los Angeles Dodgers', note: 'Signed in 2016. McQueen High, Western Nevada College and University of Nevada.' },
    { name: 'Adam Whitt', line: 'Houston Astros', note: '16th round, 2015. Carson High and University of Nevada.' },
    { name: 'Daniel Perry', line: 'Toronto Blue Jays', note: '13th round, 2015. Later played at Lassen College and University of Nevada.' },
    { name: 'Conor Harber', line: 'Milwaukee Brewers', note: '16th round, 2015. Western Nevada College and University of Oregon.', photo: 'alumni/conor-harber' },
    { name: 'Devonte German', line: 'Houston Astros', note: '11th round, 2013.' },
    { name: 'Alex Vetter', line: 'Arizona Diamondbacks', note: '32nd round, 2011. Feather River College and University of South Florida.' },
    { name: 'Rodney Scurry', line: 'Colorado Rockies', note: '31st round, 2009. Sierra College and University of Nevada.' },
    { name: 'T.J. Rogers', line: 'Oakland Ballers', note: 'Pioneer League, 2026. Reed High, Austin Peay and University of San Francisco.', photo: 'alumni/t-j-rogers' }
  ],

  /* REAL: teams exactly as the club's menu lists them (thirteen). Coaches, practice times and schedules from each team page. */
  teams: [
    { id: '19u', name: '19U Summer Team', tag: 'Summer', group: 'College and high school', coaches: [['Ken Camel', 'Manager'], ['Jake Guzy', 'Assistant Coach']],
      about: 'The flagship. 2027 is the twenty third summer of the 19U, made up mostly of 2027 high school graduates and college freshmen. A 35 game summer at Golden Eagle Regional Park, five tournaments, and college coaches and pro scouts in the seats.',
      history: [[2006, '27-25'], [2007, '40-14'], [2008, '52-15'], [2009, '52-16-2'], [2010, '48-16'], [2011, '43-23'], [2012, '49-20-1'], [2013, '43-13'], [2014, '47-16-1'], [2015, '36-13-5'], [2016, '38-17-1'], [2017, '53-4'], [2018, '41-8'], [2019, '47-9'], [2021, '36-7'], [2022, '33-7-4'], [2023, '25-15'], [2024, '25-13-3'], [2025, '29-17'], [2026, '27-6']],
      sched: 'summer', rosterNote: '2026 summer roster, as posted by the club', opp: 'EJ\'s Sports Warriors, Lohse Baseball Academy and Samurais Baseball are on the regular season schedule.' },
    { id: '18u-red', name: '18U Red', tag: 'Fall / Winter', group: 'High school', coaches: [['Cade Monardo', 'Head Coach'], ['Jose Acosta', 'Assistant Coach']],
      practice: [['Wednesdays', '7:00 to 9:00 PM', 'Academy'], ['Sundays', '6:00 to 8:00 PM', 'Golden Eagle Field 6', 'August through mid November'], ['Sundays', '1:00 to 3:00 PM', 'Academy', 'Mid November through January']],
      sched: 'fw18', rosterNote: '2026-27 roster' },
    { id: '18u-black', name: '18U Black', tag: 'Fall / Winter', group: 'High school', coaches: [['Andrew Stinson', 'Head Coach'], ['Spencer Pryor', 'Assistant Coach']],
      practice: [['Tuesdays', '7:00 to 9:00 PM', 'Academy'], ['Sundays', '4:00 to 6:00 PM', 'Golden Eagle Field 6', 'August through mid November'], ['Sundays', '3:00 to 5:00 PM', 'Academy', 'Mid November through January']],
      sched: 'fw18', rosterNote: '2026-27 roster' },
    { id: '17u', name: '17U Summer Team', tag: 'Summer', group: 'High school', coaches: [['Cade Monardo', 'Manager'], ['Anthony Esparza', 'Assistant Coach']],
      about: 'A 35 game summer from mid May to late July with wood bats, built from the top 2028 and 2029 grads. The 17U is the step into the 19U: same coaching, same tournaments, and the start of being seen by college coaches.',
      history: [[2013, '26-24-1'], [2014, '28-23-1'], [2015, '42-19-2'], [2016, '42-13-2'], [2017, '35-20'], [2018, '40-15'], [2019, '39-14'], [2021, '43-11'], [2022, '39-11-1'], [2023, '37-13'], [2024, '24-16-1'], [2025, '39-10'], [2026, '17-16-1']],
      sched: 'summer', rosterNote: '2026 summer roster, as posted by the club', opp: 'EJ\'s Sports Warriors, Lohse Baseball Academy and Samurais Baseball are on the schedule.' },
    { id: '16u', name: '16U Summer Team', tag: 'Summer', group: 'High school', coaches: [['Benny Peck', 'Head Coach'], ['Anthony Messenger', 'Assistant Coach']],
      about: 'A 35 game, wood bat summer for the top 2029 grads, all of it at home at Golden Eagle Regional Park. Five tournaments and the first real look from college coaches.',
      history: [[2019, '29-15-1'], [2021, '26-26'], [2022, '27-16'], [2023, '29-15'], [2024, '24-18'], [2025, '32-9'], [2026, '31-4-3']],
      sched: 'summer', rosterNote: '2026 summer roster, as posted by the club', opp: 'EJ\'s Sports Prospects and Old Skool Baseball are on the schedule.' },
    { id: '16u-red', name: '16U Red', tag: 'Fall / Winter', group: 'High school', coaches: [['Benny Peck', 'Head Coach'], ['Luke Stuber', 'Assistant Coach']],
      practice: [['Thursdays', '7:00 to 9:00 PM', 'Academy'], ['Sundays', '6:00 to 8:00 PM', 'Golden Eagle Field 5', 'August through mid November'], ['Sundays', '6:00 to 8:00 PM', 'Academy', 'Mid November through January']],
      sched: 'fw16', rosterNote: '2026-27 roster' },
    { id: '16u-black', name: '16U Black', tag: 'Fall / Winter', group: 'High school', coaches: [['Caleb Sumsion', 'Head Coach'], ['Jeff Cromer', 'Assistant Coach']],
      practice: [['Mondays', '7:00 to 9:00 PM', 'Academy'], ['Sundays', '4:00 to 6:00 PM', 'Golden Eagle Field 5', 'August through mid November'], ['Sundays', '4:00 to 6:00 PM', 'Academy', 'Mid November through January']],
      sched: 'fw16', rosterNote: '2026-27 roster' },
    { id: '14u', name: '14U', tag: 'Year round', group: 'Youth', coaches: [['Logan Martin', 'Head Coach'], ['Chris Rosa', 'Assistant Coach']],
      practice: [['Thursdays', '5:00 to 7:00 PM', 'Academy'], ['Sundays', '2:00 to 4:00 PM', 'Golden Eagle Field 6', 'August through mid November'], ['Sundays', '2:00 to 4:00 PM', 'Academy', 'Mid November through mid March'], ['Sundays', '5:00 to 7:00 PM', 'Golden Eagle Field 6', 'Mid March through July']],
      sched: 'y14', rosterNote: '2026-27 roster' },
    { id: '13u', name: '13U', tag: 'Year round', group: 'Youth', coaches: [['Aiden Vestbie', 'Head Coach'], ['Brenden Coffindaffer', 'Assistant Coach']],
      practice: [['Tuesdays', '5:00 to 7:00 PM', 'Academy'], ['Sundays', '2:00 to 4:00 PM', 'Golden Eagle Field 5', 'August through mid November'], ['Saturdays', '12:00 to 2:00 PM', 'Academy', 'Mid November through mid March'], ['Sundays', '5:00 to 7:00 PM', 'Golden Eagle Field 5', 'Mid March through July']],
      sched: 'y', rosterNote: '2026-27 roster' },
    { id: '12u', name: '12U', tag: 'Year round', group: 'Youth', coaches: [['Anthony Messenger', 'Head Coach'], ['Anthony Esparza', 'Assistant Coach']],
      practice: [['Mondays', '6:00 to 8:00 PM', 'Academy'], ['Sundays', '12:00 to 2:00 PM', 'Golden Eagle Field 4', 'August through mid November'], ['Saturdays', '11:00 AM to 1:00 PM', 'Academy', 'Mid November through mid March'], ['Sundays', '1:00 to 3:00 PM', 'Golden Eagle Field 4', 'Mid March through July']],
      sched: 'y21', rosterNote: '2026-27 roster' },
    { id: '11u', name: '11U', tag: 'Year round', group: 'Youth', coaches: [['Anthony Calton', 'Head Coach'], ['Raistlin Salla', 'Assistant Coach']],
      practice: [['Tuesdays', '6:00 to 8:00 PM', 'Academy'], ['Sundays', '2:00 to 4:00 PM', 'Golden Eagle Field 4', 'August through mid November'], ['Sundays', '5:00 to 7:00 PM', 'Academy', 'Mid November through mid March'], ['Sundays', '3:00 to 5:00 PM', 'Golden Eagle Field 4', 'Mid March through July']],
      sched: 'y', rosterNote: '2026-27 roster' },
    { id: '10u', name: '10U', tag: 'Year round', group: 'Youth', coaches: [['Tyler Ramelli', 'Head Coach'], ['Tyson Leone', 'Assistant Coach']],
      practice: [['Wednesdays', '5:00 to 7:00 PM', 'Academy'], ['Sundays', '2:00 to 4:00 PM', 'Golden Eagle Field 1', 'August through mid November'], ['Saturdays', '10:00 AM to 12:00 PM', 'Academy', 'Mid November through mid March'], ['Sundays', '3:00 to 5:00 PM', 'Golden Eagle Field 1', 'Mid March through July']],
      sched: 'y21', rosterNote: '2026-27 roster' },
    { id: '9u', name: '9U', tag: 'Year round', group: 'Youth', coaches: [['Bret Pagni', 'Head Coach'], ['Trevor Womack', 'Associate Head Coach'], ['Thomas Sertic', 'Assistant Coach']],
      practice: [['Mondays', '5:00 to 7:00 PM', 'Academy'], ['Sundays', '12:00 to 2:00 PM', 'Golden Eagle Field 1', 'August through mid November'], ['Saturdays', '9:00 to 11:00 AM', 'Academy', 'Mid November through mid March'], ['Sundays', '1:00 to 3:00 PM', 'Golden Eagle Field 1', 'Mid March through July']],
      sched: 'y', rosterNote: '2026-27 roster' }
  ],

  /* REAL: tournament schedules from each team's page. [start, end, event, place] */
  scheds: {
    summer: [['2027-06-17', '2027-06-20', 'Muckdogs Pre-4th of July Tournament', 'Golden Eagle Regional Park, Sparks', 'host'], ['2027-06-25', '2027-06-27', 'Casey Yocom Invitational', 'Golden Eagle Regional Park, Sparks', 'host'], ['2027-07-02', '2027-07-04', 'Northern Nevada Summer Series', 'Golden Eagle Regional Park, Sparks', 'host'], ['2027-07-09', '2027-07-11', 'Muckdogs Summer Invitational', 'Golden Eagle Regional Park, Sparks', 'host']],
    fw18: [['2026-09-05', '2026-09-07', 'NCS Labor Day Tournament', 'Golden Eagle Regional Park, Sparks'], ['2026-09-19', '2026-09-20', 'TPR Tournament', 'Ripon, California'], ['2026-10-10', '2026-10-11', 'TPR Tournament', 'Ripon, California'], ['2026-10-24', '2026-10-25', 'TPR Tournament', 'Ripon, California'], ['2026-11-21', '2026-11-22', 'NCS Winter World Series', 'Golden Eagle Regional Park, Sparks'], ['2026-12-05', '2026-12-06', 'TPR Tournament', 'Ripon, California'], ['2027-01-16', '2027-01-17', 'TPR Tournament', 'Ripon, California']],
    fw16: [['2026-09-05', '2026-09-07', 'NCS Labor Day Tournament', 'Golden Eagle Regional Park, Sparks'], ['2026-09-19', '2026-09-20', 'TPR Tournament', 'Ripon, California'], ['2026-10-10', '2026-10-11', 'TPR Tournament', 'Ripon, California'], ['2026-10-24', '2026-10-25', 'TPR Tournament', 'Ripon, California'], ['2026-11-14', '2026-11-15', 'NCS Winter World Series', 'Golden Eagle Regional Park, Sparks'], ['2026-12-05', '2026-12-06', 'TPR Tournament', 'Ripon, California'], ['2027-01-16', '2027-01-17', 'TPR Tournament', 'Ripon, California']],
    y: [['2026-09-05', '2026-09-07', 'NCS tournament', 'Golden Eagle Regional Park, Sparks'], ['2026-09-19', '2026-09-20', 'NCS tournament', 'Carson City'], ['2026-10-03', '2026-10-04', 'Nevada Fall Classic', 'Golden Eagle Regional Park, Sparks', 'host'], ['2026-10-17', '2026-10-18', 'NCS tournament', 'Reno'], ['2026-10-31', '2026-11-01', 'TPR tournament', 'Manteca, California'], ['2026-11-14', '2026-11-15', 'NCS tournament', 'Golden Eagle Regional Park, Sparks'], ['2026-12-05', '2026-12-06', 'TPR tournament', 'Manteca, California'], ['2027-01-23', '2027-01-24', 'TPR tournament', 'Manteca, California'], ['2027-02-13', '2027-02-15', 'NCS tournament', 'Golden Eagle Regional Park, Sparks'], ['2027-03-06', '2027-03-07', 'Spring Invitational', 'Golden Eagle Regional Park, Sparks', 'host'], ['2027-04-10', '2027-04-11', 'NCS tournament', 'Golden Eagle Regional Park, Sparks'], ['2027-04-24', '2027-04-25', 'NCS tournament', 'Golden Eagle Regional Park, Sparks'], ['2027-05-15', '2027-05-16', 'Spring Into Summer Bash', 'Golden Eagle Regional Park, Sparks', 'host'], ['2027-06-12', '2027-06-17', 'Baseball Nationals', 'Golden Eagle Regional Park, Sparks'], ['2027-07-15', '2027-07-18', 'NCS tournament', 'Sparks and Carson City'], ['2027-07-29', '2027-08-01', 'Youth World Series', 'Reno and Sparks']]
  },

  /* REAL: the seven tournaments the club hosts in 2027, from each tournament page */
  events: [
    { id: 'spring', name: 'Spring Invitational', start: '2027-03-06', end: '2027-03-07', ages: '9U to 14U', divs: ['9U', '10U', '11U', '12U', '13U', '14U'], fee: 720, games: 'Three game guarantee, can play up to five', bat: '', cohost: true, site: 'Golden Eagle Regional Park' },
    { id: 'bash', name: 'Spring Into Summer Bash', start: '2027-05-15', end: '2027-05-16', ages: '9U to 14U', divs: ['9U', '10U', '11U', '12U', '13U', '14U'], fee: 720, games: 'Three game guarantee, can play up to five', bat: '', cohost: true, site: 'Golden Eagle Regional Park' },
    { id: 'pre4th', name: 'Pre-4th of July Tournament', start: '2027-06-17', end: '2027-06-20', ages: '14U to 19U', divs: ['14U / 15U', '16U / 17U', '18U / 19U'], fee: 875, games: 'Five game guarantee, can play up to seven', bat: 'Wood bat', site: 'Golden Eagle Regional Park',
      field: [['18U / 19U', ['Central Oregon Generals', 'Muckdogs 19U', 'Reno Kings', 'San Francisco American Legion Post 456 Rams', 'West Sac Samurais Dirtbags']], ['16U / 17U', ['All Pro Gold', 'Athlete 911 Mashers 16U', 'BBT 16U', 'Best Speed Baseball Upper Class', 'Muckdogs 17U', 'Muckdogs 16U']], ['14U / 15U', ['All Pro Grey', 'Athlete 911 Bammers 2029', 'BBT 15U Burchit', 'Muckdogs 14U', 'Sandlot Crew']]] },
    { id: 'yocom', name: 'Casey Yocom Invitational', start: '2027-06-25', end: '2027-06-27', ages: '14U to 19U', divs: ['14U / 15U', '16U / 17U', '18U / 19U'], fee: 895, games: 'Five game guarantee, can play up to six', bat: 'Wood bat', site: 'Golden Eagle Regional Park, the sole host site',
      field: [['18U / 19U', ['Bercovich Honors', 'Cal Rays', 'EJ\'s Sports Warriors', 'Muckdogs 19U', 'Reno Kings', 'Sacramento Yankees']], ['16U / 17U', ['Athlete 911 16U', 'CBA/SSC National 2027', 'CBA Stockton White', 'Diablo Valley Oaks', 'EJ\'s Sports Warriors', 'Fallon Hornets', 'Humboldt Eagles', 'Muckdogs 17U', 'Muckdogs 16U', 'Reno Kings', 'Spring Creek Snowcocks', 'Susanville Renegades', 'Stars Baseball']], ['14U / 15U', ['Athlete 911 15U', 'CBA/SSC National 2029', 'Diablo Valley Oaks', 'EJ\'s Sports Titans', 'Fallon Hornets', 'Hype Baseball 14U', 'Muckdogs 14U', 'Napa Valley Baseball Club', 'Reno Kings', 'Stars Baseball Green', 'Stars Baseball White', 'Zoots Baseball']]] },
    { id: 'nnss', name: 'Northern Nevada Summer Series', start: '2027-07-02', end: '2027-07-04', ages: '14U to 19U', divs: ['14U / 15U', '16U / 17U', '18U / 19U'], fee: 725, games: 'Four game guarantee, can play up to five', bat: 'Wood bat', site: 'Golden Eagle Regional Park, the sole host site',
      field: [['18U / 19U', ['Muckdogs 19U', 'Oaks Baseball Club', 'Reno Mustangs']], ['16U / 17U', ['CBA Stockton 2028', 'Damonte Ranch Stampede', 'Fairfield TC', 'Fallon Hornets', 'Muckdogs 17U', 'Muckdogs 16U', 'NorCal Evo', 'Samurais Baseball']], ['14U / 15U', ['Burlingame Yard Goats', 'CBA Stockton 2029', 'Fallon Hornets', 'Muckdogs 14U']]] },
    { id: 'summer', name: 'Muckdogs Summer Invitational', start: '2027-07-09', end: '2027-07-11', ages: '14U to 19U', divs: ['14U / 15U', '16U / 17U', '18U / 19U'], fee: 725, games: 'Four game guarantee, can play up to five', bat: 'Wood bat', site: 'Golden Eagle Regional Park and Damonte Ranch High School' },
    { id: 'fall', name: 'Nevada Fall Classic', start: '2027-10-02', end: '2027-10-03', ages: '9U to 14U', divs: ['9U', '10U', '11U', '12U', '13U', '14U'], fee: 750, games: 'Three game guarantee, can play up to five', bat: '', cohost: true, site: 'Golden Eagle Regional Park', cap: 'Maximum of 45 teams. First to pay are in.' }
  ],
  eventPerks: ['No gate fee for spectators, any day, any site', 'No 8 AM games. First pitch is never before 9', 'Most games finish early in the day so teams get their evenings', 'Out of area teams that pay first can drive up the day of and get a midday start'],

  /* REAL: tryout notes from the club's home page */
  tryouts: [
    { id: '9u', name: '9U', season: '2027 Spring / Summer', who: 'League age 9 (born on or after May 1, 2017) and league age 8 (born on or after May 1, 2018).', note: 'No travel ball experience needed. Athletic, smart, coachable kids who love the game have a good chance. The 9U staff has coached together for four years.' },
    { id: '13u', name: '13U', season: '2027 Spring / Summer', who: 'League age 13 as of August 2026 (born on or after May 1, 2013). High school classes of 2031 and 2032.', note: 'A blend of individual development and competitive team play.' },
    { id: '14u', name: '14U', season: '2027 Spring / Summer', who: 'League age 14 as of August 2026 (born on or after May 1, 2012). High school classes of 2030 and 2031.', note: 'A blend of individual development and competitive team play.' },
    { id: 'fw', name: '16U and 18U Fall / Winter', season: '2026 Fall / Winter', who: 'League age 15 to 18 as of August 2026. High school classes of 2027, 2028, 2029 and 2030.', note: 'Quality coaching, structure, and a track record of moving players on to the next level.' },
    { id: 'st', name: '16U, 17U and 19U Summer', season: '2027 Summer', who: 'League age 15 to 19. High school classes of 2026 through 2030.', note: 'An all local schedule of 35 games or more with small rosters. Quality game reps and high level coaching without leaving town all summer.' }
  ],

  /* REAL: coaching staff. Facts condensed from each coach's bio on the club's Coaching Staff page. Photos are the club's own, paired by the page. */
  staff: [
    { name: 'Bret Pagni', role: 'General Manager and Owner, 9U Head Coach', spec: '', lead: true, bio: 'Played at McQueen High and Reno High, then Yuba College, where he was Second Team All Bay Valley Conference, and on a Division One scholarship at Centenary College in Louisiana. Signed with the Chicago Cubs organization in 1998. Started the Muckdogs in 2003 with Ken Camel. Assistant on the 19U summer team for sixteen years and head coach of the 17U from 2021 through 2023. More than 300 of the players he has coached went on to college baseball, three of them to the major leagues. Also President of Nevada Lightning Fastpitch.' },
    { name: 'Ken Camel', role: 'Assistant General Manager, 19U Summer Manager, College Recruiting Coordinator', spec: 'Private baseball instructor', lead: true, bio: 'Played at Central Arizona College and at Upper Iowa University under Rick Heller, reaching the NCAA Division Three World Series. Coached high school ball in Minnesota and Iowa before moving to Reno in 2003. The first 14U head coach in club history, he took the 14U to third place at the 2006 Winter Nationals and managed the 19U to the 2010 Joe DiMaggio World Series title. At the facility most every day, working with players and talking with college coaches.' },
    { name: 'Cade Monardo', role: '18U Red Head Coach, 17U Summer Manager', spec: 'Pitchers and hitters', bio: 'Churchill County High and Wooster High. A Muckdog from 13 through 16, then Feather River College. Six years coaching with the Reno Mustangs before joining the staff in the summer of 2024.' },
    { name: 'Jose Acosta', role: '18U Red Assistant Coach', spec: 'Catchers and hitters', bio: 'Played at Carson High under Ron McNutt and wrestled at Sierra College. An engineer by trade. Founded the Diablos Baseball Club and Synergy Baseball in Dayton and coached at Dayton High.' },
    { name: 'Andrew Stinson', role: '18U Black Head Coach', spec: 'Hitters and position players', bio: 'Galena High. Joined the Muckdogs at 15U and played through his senior year, then went straight into coaching in the organization.' },
    { name: 'Spencer Pryor', role: '18U Black Assistant Coach', spec: 'Catchers and outfielders', bio: 'Four years at Fernley High. Played two fall and winter seasons and two summers as a Muckdog, mostly behind the plate.' },
    { name: 'Aiden Vestbie', role: '13U Head Coach, 18U Black Assistant Coach', spec: 'Pitchers', bio: 'McQueen High. A Muckdog from 9U through 17U, then a starting pitcher at Embry-Riddle. Head JV coach at Damonte Ranch High in the spring of 2026.' },
    { name: 'Benny Peck', role: '16U Red Head Coach, 16U Summer Head Coach', spec: 'Hitters and position players', bio: 'Four seasons at Reed High. A Muckdog from 9U through 15U, then Folsom Lake College. Coaching in the organization since the fall of 2022.' },
    { name: 'Luke Stuber', role: '16U Red Assistant Coach', spec: 'Pitchers', bio: 'Spanish Springs High and the 2021 Muckdogs 19U. Diablo Valley College, Butte College, then three years on scholarship at Northern State University.' },
    { name: 'Caleb Sumsion', role: '16U Black Head Coach', spec: 'Infielders and hitters', bio: 'Dayton High middle infielder. A Muckdog from 15U through 18U, then Yuba College and Lakeland University.' },
    { name: 'Jeff Cromer', role: '16U Black Assistant Coach', spec: 'Infielders and hitters', bio: 'Newark Memorial High and Ohlone College. President of Sparks Centennial Little League and coach of its all star team the last two seasons.' },
    { name: 'Logan Martin', role: '14U Head Coach', spec: '', bio: 'Spanish Springs High and the Muckdogs 18U spring team. Pitched at Mendocino College. On the staff since the summer of 2023, three years as 10U head coach.' },
    { name: 'Chris Rosa', role: '14U Assistant Coach', spec: '', bio: 'Center fielder and leadoff hitter at Damonte Ranch High. A Muckdog from age eight to sixteen. Finance degree from the University of Nevada.' },
    { name: 'Brenden Coffindaffer', role: '13U Assistant Coach', spec: 'Catchers and hitters', bio: 'Reed High. A Muckdog from 11U through his freshman year of college. Mendocino College, Upper Iowa University and Evangel University.' },
    { name: 'Anthony Messenger', role: '12U Head Coach, 16U Summer Assistant', spec: 'Infielders and hitters', bio: 'Four years at Reed High, then college ball at Walter State. Started coaching while still in college. On the staff since the fall of 2023.' },
    { name: 'Anthony Esparza', role: '12U Assistant Coach, 17U Summer Assistant', spec: 'Outfielders and hitters', bio: 'From San Ramon, California. Baseball and football at California High, then a catcher and pitcher at Butte College and Diablo Valley College. Has coached every age from 9 to 18.' },
    { name: 'Anthony Calton', role: '11U Head Coach', spec: 'Outfielders and hitters', bio: 'A Muckdog since he was nine. First Team All State outfielder at McQueen High. All American as a freshman at Mendocino College, where he set the school record with thirteen triples, then Upper Iowa University.' },
    { name: 'Raistlin Salla', role: '11U Assistant Coach', spec: 'Infielders, pitchers and hitters', bio: 'Reed High. Caught, pitched and played infield and outfield. A Muckdog from age eight all the way through the 19U.' },
    { name: 'Tyler Ramelli', role: '10U Head Coach', spec: 'Pitchers', bio: 'Four years at Reed High and two summers on the Muckdogs 19U. Threw 60 innings in his season at Clark College.' },
    { name: 'Tyson Leone', role: '10U Assistant Coach', spec: 'Hitters and infielders', bio: 'Reed High, all league as a senior, then a season at Lassen College.' },
    { name: 'Trevor Womack', role: '9U Associate Head Coach', spec: 'Catchers and hitters', bio: 'Reno High. Two time all conference at Treasure Valley Community College and again at Midland Lutheran. With the Muckdogs since 2013, ten years of it as 18U head coach.' },
    { name: 'Thomas Sertic', role: '9U Assistant Coach', spec: 'Pitchers', bio: 'All State at Reed High. Mendocino College, then all conference at Northern State University. A Muckdog from age twelve through the 19U. Law degree from UNLV.' },
    { name: 'Jake Guzy', role: '19U Summer Assistant Coach', spec: '', nophoto: true, bio: 'A former Muckdog out of Douglas High, now playing college baseball at Embry-Riddle.' },
    { name: 'Ron Sparks', role: 'Private Baseball Instructor', spec: 'Academy staff', bio: 'One of the four private instructors working out of the academy.' },
    { name: 'Mike Jenkins', role: 'Winter Skills Instructor', spec: 'Academy staff', bio: 'Redondo High and L.A. Harbor College. Leads the Winter Skills Baseball Program with Cade Monardo and Aiden Vestbie.' }
  ],

  /* REAL: facility facts from the club's Indoor Facility and Practice pages */
  facility: {
    facts: [['8,700', 'square feet indoors'], ['6', 'batting cages'], ['2', 'pitching mounds'], ['60 x 60', 'foot infield area'], ['30', 'foot ceilings']],
    points: ['Field turf throughout and LED lighting', 'An enclosed bullpen area', 'Ceilings high enough to take fly balls as well as ground balls', 'Three offices for parent meetings and a waiting area for parents', 'Members can use the facility outside of team practice. It is part of the monthly membership'],
    rent: [['Cage rental', '$30', 'per hour'], ['Indoor team practice', '$140', 'two hours: one on the infield, one in two cages']]
  },

  /* REAL offerings and prices: Winter Skills flyer, Indoor Facility page, recruiting pages. Dates and prices as posted. */
  training: [
    { id: 'winter', name: 'Winter Skills Baseball Program', price: 140, unit: 'per athlete', qty: true, when: 'Mon Dec 28, Tue Dec 29 and Wed Dec 30, 2026, 9:00 AM to 1:00 PM', who: 'Ages 5 to 14, grouped by age and ability', note: 'Thirty athletes per session. $130 if you registered by December 14, $140 after.' },
    { id: 'cage', name: 'Batting cage rental', price: 30, unit: 'per hour', qty: true, when: 'Open to the public, by the hour', who: 'Any age', note: 'Six cages at the academy.' },
    { id: 'team', name: 'Indoor team practice', price: 140, unit: 'two hours', qty: true, when: 'An hour on the infield and an hour in two cages', who: 'Any team', note: 'Open to outside teams.' },
    { id: 'video', name: 'College recruiting video', price: 75, unit: 'per video', when: 'Shot and edited by Ken Camel', who: 'High school players', note: 'Includes the shoot, the edit and the upload.' },
    { id: 'rec1', name: 'College recruiting service, one year', price: 575, unit: 'senior year', when: 'August before senior year through the following July', who: 'Rising seniors', note: 'Run by Ken Camel on the Sports Recruits platform.', group: 'rec' },
    { id: 'rec2', name: 'College recruiting service, two years', price: 1000, unit: 'junior and senior year', when: 'August before junior year through July of senior year', who: 'Rising juniors', note: 'Run by Ken Camel on the Sports Recruits platform.', group: 'rec' }
  ],
  recruiting: ['Two sit down meetings a year at the facility for player and parents, in August and February', 'A fresh evaluation every four months of the level the player projects at: D1, D2, D3, NAIA or junior college', 'A Sports Recruits profile with unlimited video uploads, overseen by Ken', 'Advice and email guidance through the whole process', 'A monthly note to families on how college recruiting is changing'],
  lessonCoaches: ['Ken Camel', 'Cade Monardo', 'Ron Sparks', 'Anthony Calton'],

  /* REAL: Bret's Blog. Titles and dates are the club's. Each summary is a short rewrite of the post. */
  news: [
    { date: '2026-12-04', title: 'A productive fall, and a winter to get better', text: 'The older players are getting ready for their high school seasons and the younger teams are building toward a full spring and summer tournament schedule.' },
    { date: '2026-05-09', title: 'Summer teams start next weekend', text: 'A solid spring for the 9U through 14U teams. The summer teams open up next, and the club stays in town all summer while good teams travel in to play.' },
    { date: '2026-02-06', title: 'Getting Ready For An Exciting Spring', text: 'An all local tournament schedule for the 9U through 14U teams, coming off a good showing in Manteca at the end of January.' },
    { date: '2025-10-31', title: "It's Been a Good Fall, More Work To Be Done This Winter", text: 'Perfect Game ran four 16U to 18U tournaments in Northern Nevada this fall, which brought well run events for the older players close to home.' },
    { date: '2025-07-03', title: 'Heading Into The New Fall Season With Momentum', text: 'A busy, successful summer without leaving the city, and a deal with Perfect Game to run five fall tournaments in Northern Nevada.' },
    { date: '2025-04-16', title: 'Continuing To Build During The Spring', text: 'Quality local tournaments for the 9U through 14U teams, summer rosters coming together, and the hosted summer tournaments filling up.' },
    { date: '2024-12-17', title: 'Solid Finish To 2024 Year', text: 'More local tournaments than ever for players and families, and a coaching staff that kept developing players in practice and in games.' },
    { date: '2023-08-02', title: 'Excited To Kick Off New Season', text: 'A summer of local, quality reps. The club helped place twenty two players in college.' }
  ],
  /* REAL: outside coverage the club links from its home page */
  press: [
    ['Carson McCusker called up to the big league club by the Minnesota Twins', '2025', 'https://www.si.com/mlb/twins/minnesota-twins-news/mccrusher-time-carson-mccusker-set-join-twins-buxton-hits-7-day-il'],
    ['Nico Wagner selected in the 16th round by the Atlanta Braves', '2025', 'https://bravestoday.substack.com/p/breaking-down-every-braves-draft-pick-2025'],
    ['Jadon Bercovich signs with the Tampa Bay Rays', '2024', 'https://nevadasportsnet.com/newsletter-daily/damonte-ranch-alumni-jadon-bercovich-signs-deal-with-mlbs-tampa-bay-rays'],
    ['Raymond Kerr makes his major league debut with the San Diego Padres', '2022', 'https://nevadasportsnet.com/news/reporters/ray-kerrs-improbable-journey-from-hug-high-finally-reaches-the-big-leagues'],
    ['Jace Avina selected in the 14th round by the Milwaukee Brewers', '2021', 'https://www.rgj.com/story/sports/2021/07/13/major-league-baseball-draft-spanish-springs-jace-avina-wolf-packs-owen-sharts-selected/7934347002/'],
    ['Shane Kelso selected in the 24th round by the Los Angeles Angels', '2019', 'https://obubison.com/news/2019/6/5/baseball-kelso-selected-by-angels-in-mlb-draft.aspx'],
    ['Ryan Anderson drafted in the 12th round', '2019', 'https://www.ktvn.com/story/40600268/anderson-mclaughlin-selected-on-third-day-of-2019-mlb-draft']
  ],
  quote: { text: 'you have a first class program with good coaches, committed parents', who: 'Rich Taylor, Morgan Hill Assault 11U, after a championship game in Sparks' },
  partners: ['Under Armour', 'Marucci', 'Oakley', 'Wilson', 'Axe Bat'],

  /* Captions for the team photo archive (file titles on the club's site). Photos without a caption show the year only. */
  yearCaps: { 42: '15U', 52: '10U, fall', 56: '14U, fall', 59: '17U, fall and winter', 47: '18U spring team', 73: '19U summer team', 72: '17U summer team', 71: '15U summer team', 65: '16U', 87: '9U, fall', 100: '18U spring team' },

  /* SAMPLE: the one made up player, to show what a full recruiting page can hold */
  samplePlayer: { name: 'Sample Player', num: '00', grad: 2028, bt: 'R/R', pos: 'SS, RHP', school: 'Sample High School', team: '18U Red', ht: '6\'0"',
    measurables: ['60 yard', 'Exit velocity', 'Fastball', 'Pop time'], about: 'This page is made up. It shows what a Muckdogs recruiting page can hold once a family fills it in: video, measurables, a summer schedule and a note from the coach.' }
};
