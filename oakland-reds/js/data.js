/* Oakland Reds Baseball Club sample site: content.
   REAL = taken from the club's own public pages on oaklandreds.com and its 2026-2027 tryout form, Dec 23, 2026.
   SAMPLE = made up to show a feature, and marked Sample on the page.
   Rosters and the alumni list live in raw.js (generated straight from the club's pages). */
window.REDS = {
  club: {
    name: 'Oakland Reds Baseball Club',
    short: 'Oakland Reds',
    addr1: '24152 Haggerty Road', addr2: 'Farmington Hills, MI 48335',
    phone: '734-788-2782',
    email: 'oaklandredsbball@gmail.com',
    realSite: 'https://www.oaklandreds.com',
    /* REAL: Organization page */
    mission: 'The Oakland Reds Baseball Program was founded to develop young athletes who will excel in High School, College and Professional Baseball while also requiring discipline, knowledge and respect of themselves, their teammates and coaches, and the Game. We administer this through Top Level Player Development programs executed by our talented staff and host of consultants and volunteers. Competition is a cornerstone in our program and we demand the attitude and effort to do so on a daily basis. Teaching life lessons and skills through baseball to help them mature on and off the field.',
    nextLevelLine: 'It\'s our goal to keep the dream alive in all that represent the Red and Black uniform.'
  },

  /* REAL: Organization page */
  staff: [
    { name: 'Mitchel Sykes', role: 'President and Director of Baseball Operations', email: 'msykes@oaklandredsbaseball.com', photo: 'sykes' },
    { name: 'Nick Marcon', role: 'Player Development Coordinator' },
    { name: 'Debbie Hild', role: 'Administrative Support, High School Division' }
  ],

  /* REAL: Coaches page ("Meet The Coaches"). Photos are paired by the club's own file names or the name printed in the picture. */
  coaches: [
    { id: 'sykes', name: 'Mitchel Sykes', role: 'President and Director of the Oakland Reds Baseball Club', photo: 'sykes', skills: [],
      facts: ['11 years coaching experience', 'Club President for 7 years', 'Detroit Catholic Central, 2013', 'Madonna University, 2017', 'Oakland Reds baseball coach for 11 years', 'Detroit Catholic Central varsity pitching coach for 4 years'] },
    { id: 'trayner', name: 'Leo Trayner', role: 'Pitching, Hitting, Certified Pedorthist', photo: 'trayner', skills: ['Pitching', 'Hitting'],
      facts: ['15 years in coaching: travel baseball and high school football', 'Attended Northwestern University', 'U.S. Navy veteran', 'Certified Pedorthist with an orthotic background', 'Pitching: teaches the National Pitching Association science based methodology designed by Tom House', 'Hitting: a science based program that evaluates mechanics, mental approach, functional strength and bat velocity'] },
    { id: 'cipriano', name: 'Marcus Cipriano', role: 'Hitting, Infield and Outfield Training', skills: ['Hitting', 'Infield', 'Outfield'],
      facts: ['5 years coaching experience', 'Graduated from and played at Detroit Catholic Central High School, twice selected to the All Catholic League team', 'Played 2 seasons at Schoolcraft College, then transferred to Madonna University for his last 2 years of eligibility'] },
    { id: 'jacquez', name: 'Tylar Jacquez', role: 'Outfield and Hitting', photo: 'jacquez', skills: ['Outfield', 'Hitting'],
      facts: ['8 years coaching experience', 'Played high school baseball at Piedra Vista High School (Farmington, New Mexico)', 'State champions in 2012 and runners up in 2013', 'Played at Aurora University from 2013 to 2017', 'Also coaches the Livonia Franklin Patriots varsity team'] },
    { id: 'parker', name: 'Steve Parker', role: 'Fielding and Hitting', photo: 'parker', skills: ['Infield', 'Outfield', 'Hitting'],
      facts: ['6 years coaching experience', 'Starter at Owens CC and Madonna University', 'Played for the nationally ranked Lenoir Oilers in the CVCL, earned MVP honors and played on the CVCL all star team'],
      quote: 'Baseball has given me many opportunities and I look to pass that on to the next generation of players.' },
    { id: 'coggins', name: 'Pat Coggins', role: 'Hitting Instructor', photo: 'coggins', skills: ['Hitting'],
      facts: ['4 years coaching experience', 'Playing baseball for 16 years', 'Stevenson High School, class of 2021', '2 college scholarships, to Concordia and Grace Christian University'] },
    { id: 'piechota', name: 'Evan Piechota', role: 'Coach and Pitching Instructor', skills: ['Pitching'],
      facts: ['5 years coaching experience', 'Pittsburgh Pirates MiLB, 2016 to 2019', 'USPBL Utica Unicorns, 2016', 'Madonna University, 2011 to 2016'] },
    { id: 'polidori', name: 'Dom Polidori', role: 'Head Coach', photo: 'polidori', skills: [],
      facts: ['Went to Plymouth High School', 'Played at Siena Heights University', 'Head coach for the Reds at the 13U and 14U level', 'Spent a season as Salem High School\'s freshman assistant coach'] },
    { id: 'hild', name: 'Jake Hild', role: 'Catching Coach', skills: ['Catching'],
      facts: ['3 years coaching experience', 'Played catcher for the Reds for 10 years', 'Played Division III baseball at Defiance College'] }
  ],

  /* REAL: Training Facility page */
  plans: [
    { id: 'm3', name: '3 Month', price: 165, per: '$55 a month', months: 3 },
    { id: 'm6', name: '6 Month', price: 300, per: '$50 a month', months: 6 },
    { id: 'm12', name: '12 Month', price: 540, per: '$45 a month', months: 12 }
  ],
  facilityRules: [
    'Membership packages last 3, 6 or 12 months. You choose.',
    'You get an app with a digital key to get in and use the hitting bays, pitching bays and weight training.',
    'Open to members 7 days a week, 24 hours a day.',
    'You can walk in anytime, but it is best to schedule a session. Members who book have priority over walk ins.',
    'Certain times are blocked off for Oakland Reds team training. Those sessions get first priority.',
    'You can book 1 session at a time. Once it has passed, you can book your next one. This keeps time slots open for everyone.'
  ],
  facilityPhotos: [['cage-wide', 1600, 991, 'Indoor turf and cages at the Oakland Reds training facility'], ['turf-hitting', 1512, 1269, 'Players hitting on the indoor turf'], ['cage-bp', 1280, 960, 'Batting practice in the cages'], ['net-drill', 1280, 960, 'Fielding drill behind the net'], ['mound', 1280, 960, 'Pitcher on the indoor mound'], ['medball', 960, 1280, 'Player training with a medicine ball']],

  /* REAL: Lessons page. $35 per half hour for Reds members and family members. */
  lessonRate: 35,
  lessonSkills: ['Hitting', 'Pitching', 'Catching', 'Infield', 'Outfield'],
  lessonNote: 'This is a great time to take advantage of our indoor facility and knowledgeable training staff with one on one private lessons. At only $35.00 per half hour session for Reds members and family members, this is a great opportunity to identify your strengths and overcome your weaknesses as you prepare for the upcoming season.',
  lessonNote2: 'As a Dad, I fully understand the commitment of time and finances you make for your boys to achieve success in the greatest game on earth. Our staff is proficient in training every facet of the game: pitching, catching, infield, outfield, and of course hitting.',

  /* REAL: the club's "2026 - 2027 Oakland Reds Try Out Form" and home page. These dates have passed. */
  tryouts: {
    status: 'We are currently full for all ages for the 2026 Summer Tournament Season. We are looking to take on full teams for next year (2027) at all ages and are hosting open tryouts for all ages 8U to 18U. Come out and showcase your skills!',
    note: 'Players only need to attend 1 tryout date. All ages and all players report at the same time.',
    dates: [
      { d: '2026-06-24', t: '7:00 PM', kind: 'Outdoor', where: 'dcc' },
      { d: '2026-06-30', t: '6:30 PM', kind: 'Indoor', where: 'home' },
      { d: '2026-07-13', t: '6:00 PM', kind: 'Outdoor', where: 'dcc' },
      { d: '2026-07-20', t: '6:00 PM', kind: 'Outdoor', where: 'dcc' },
      { d: '2026-07-28', t: '6:00 PM', kind: 'Outdoor', where: 'dcc' },
      { d: '2026-07-29', t: '6:00 PM', kind: 'Outdoor', where: 'dcc' },
      { d: '2026-08-04', t: '6:00 PM', kind: 'Outdoor', where: 'dcc' },
      { d: '2026-08-05', t: '6:00 PM', kind: 'Outdoor', where: 'dcc' }
    ],
    places: {
      home: ['Oakland Reds Indoor Training Facility', '24152 Haggerty Rd, Farmington Hills, MI'],
      dcc: ['Detroit Catholic Central', '27225 Wixom Rd, Novi, MI 48374']
    }
  },

  /* REAL: sponsors and partners shown on the club's home page */
  sponsors: [
    { name: 'Michigan Clear Water', logo: 'michigan-clear-water', w: 330, h: 225 },
    { name: 'Clean Fuego', logo: 'clean-fuego', w: 803, h: 217, dark: true },
    { name: 'Xfinity' },
    { name: 'Henry Ford GoHealth Urgent Care' }
  ],

  /* REAL photos from the club's own site gallery. [file, width, height, alt] */
  gallery: [
    ['trophy-team', 1280, 986, 'Oakland Reds team with medals and a tournament trophy'],
    ['rings-team', 1600, 1200, 'Oakland Reds team showing championship rings'],
    ['young-reds', 1280, 929, 'Young Reds team in black jerseys'],
    ['rings-hands', 1600, 1200, 'Players hold their championship rings around the plaque'],
    ['reds-champs', 1280, 1197, 'Reds players in red jerseys with a trophy'],
    ['little-reds', 645, 480, 'Youngest Reds posing on the grass'],
    ['winter-group', 1200, 1600, 'Players at an indoor winter session'],
    ['huddle', 1147, 806, 'Coach and players in a huddle on the infield'],
    ['team-talk', 960, 1280, 'Coach talks to the team before a game'],
    ['coaches-medal', 1200, 1600, 'Two coaches congratulate a young player'],
    ['kids-turf', 960, 1280, 'Young players gather on the indoor turf'],
    ['turf-run', 1200, 1600, 'Players run on the indoor field'],
    ['cage-wide', 1600, 991, 'The Oakland Reds indoor training facility'],
    ['turf-hitting', 1512, 1269, 'Hitting on the indoor turf'],
    ['cage-bp', 1280, 960, 'Batting practice in the cages'],
    ['mound', 1280, 960, 'Pitcher on the indoor mound'],
    ['net-drill', 1280, 960, 'Fielding drill behind the net'],
    ['medball', 960, 1280, 'Medicine ball work at the facility'],
    ['classroom', 1600, 1200, 'Reds players in a classroom session'],
    ['gear-day', 1280, 960, 'Team bags and gear laid out for pickup'],
    ['signing', 591, 327, 'A college signing day handshake'],
    ['hs-trio', 645, 484, 'Three players after a high school game'],
    ['banner', 1600, 844, 'Oakland Reds Baseball Club banner inside the facility']
  ],

  /* SAMPLE: the club does not post a schedule or results. Everything in here is made up and marked Sample on the page. */
  sampleSchedule: [
    { d: '2027-01-11', title: 'Winter team training starts', where: 'Oakland Reds Indoor Training Facility', who: 'All teams' },
    { d: '2027-03-06', title: 'Uniform and gear pickup', where: 'Oakland Reds Indoor Training Facility', who: 'All teams' },
    { d: '2027-04-24', title: 'Sample opening weekend tournament', where: 'Field to be posted', who: '9U to 14U' },
    { d: '2027-05-22', title: 'Sample Memorial Day tournament', where: 'Field to be posted', who: '8U to 14U' },
    { d: '2027-06-12', title: 'Sample high school showcase weekend', where: 'Field to be posted', who: '15U to 18U' },
    { d: '2027-07-10', title: 'Sample state tournament', where: 'Field to be posted', who: 'All teams' }
  ],
  sampleResults: [
    { team: '14U', opp: 'Sample Opponent A', us: 7, them: 3 },
    { team: '12U', opp: 'Sample Opponent B', us: 4, them: 5 },
    { team: '17U', opp: 'Sample Opponent C', us: 9, them: 1 }
  ],

  /* SAMPLE: one made up player to show what a recruiting page can hold */
  samplePlayer: {
    name: 'Sample Player', team: '17U', grad: 2028, pos: 'SS / RHP', bt: 'R / R', ht: '6\'0"', wt: '175',
    measurables: [['60 yard', '6.9'], ['Exit velocity', '92 mph'], ['Infield velocity', '84 mph'], ['Fastball', '85 mph']],
    academics: [['GPA', '3.7'], ['Intended major', 'Business']],
    about: 'A made up player, here only to show what a Reds recruiting page looks like when the club fills it in.'
  }
};
