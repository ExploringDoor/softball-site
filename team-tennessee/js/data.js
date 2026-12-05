/* Team Tennessee Softball sample: club content.
   REAL = taken from teamtennesseesoftball.com and the club's public Facebook page on 2026-12-04.
   SAMPLE = made up to show a feature and marked sample:true (the 2027 event weekends only). */
window.TT = {
  club: {
    name: 'Team Tennessee Softball',
    short: 'Team Tennessee',
    motto: 'Faith. Family. Softball.',
    area: 'Powell and Knoxville, Tennessee',
    /* Facebook page intro, word for word. */
    intro: 'Team Tennessee is a fastpitch travel softball organization from and around the Knoxville, TN area.',
    address: '7625 Camden Rd, Powell, TN 37849',
    map: 'https://www.google.com/maps/search/?api=1&query=7625+Camden+Rd+Powell+TN+37849',
    phone: '865-389-2478',
    email: 'teamtennesseesoftball@gmail.com',
    contact: 'Brett Ellison',
    facebook: 'https://www.facebook.com/teamtennesseesoftball',
    site: 'https://www.teamtennesseesoftball.com/'
  },

  /* Facebook post of December 3, 2026 (flyer). Every line below is on the flyer. */
  tryout: {
    team: 'Ellison 29/30',
    date: '2026-12-12',
    day: 'Saturday, December 12, 2026',
    time: '1:00 PM',
    place: '1000 Francis Rd',
    city: 'Knoxville, TN',
    map: 'https://www.google.com/maps/search/?api=1&query=1000+Francis+Rd+Knoxville+TN',
    forming: 'Now forming for Spring / Summer 2027',
    call: 'Coach Ellison',
    phone: '865-389-2478',
    flyer: 'img/misc/tryout-flyer-dec12.webp'
  },

  /* "Mission and Purpose" page. */
  mission: {
    title: 'Creating a Championship Culture with Sustained Success',
    points: [
      'To create a culture that creates a passion for the game of softball. Have FUN!',
      'To develop, encourage and stress, in all players, the importance of Academics, Faith, Character and of course knowledge of the game of softball.',
      'Teach players to have a positive attitude towards self and others.',
      'Teach players to play aggressively without fear of failure.',
      'Teach players to respect the game, those involved with the game (players, umpires, coaches, opponents, etc.) and parents.',
      'Help players make their MS/HS teams and those that want to play college, help them through the recruiting process.'
    ]
  },
  /* Quote on the club's home page. */
  quote: { text: 'Great things are done by a series of small things brought together', by: 'Vincent van Gogh' },

  /* "Board Members" page. */
  board: [
    { id: 'brett', name: 'Brett Ellison', role: 'Founder and Coach', photo: 'img/staff/brett.webp' },
    { id: 'jason', name: 'Jason Burroughs', role: 'Board Member and Coach', photo: 'img/staff/jason.webp' },
    { id: 'shala', name: 'Shala Fairchild', role: 'Board Member, Coach and Website/Graphic/Media Coordinator', photo: 'img/staff/shala.webp' },
    { id: 'lucas', name: 'Lucas Perry', role: 'Board Member and Coach', photo: 'img/staff/lucas.webp' }
  ],

  /* "Lessons" page, word for word. */
  lessonsIntro: 'We have several instructors available for private lessons that work out of the Team Tennessee facility in Powell, TN. Instructors set their own policies and schedules, please contact them directly for availability.',
  instructors: [
    { id: 'brett-ellison', name: 'Brett Ellison', photo: 'img/staff/brett.webp', teaches: ['Hitting, Bunting and Slapping', 'Fielding Fundamentals'],
      line: 'Founder of Team Tennessee',
      resume: [['2017 to now', 'Head Coach TT 18u College Exposure'], ['2024 to now', 'Assistant Coach Roane State Community College'], ['2022 to 2024', 'First Baptist Academy Coach'], ['2010 to 2022', 'GCA HS SB Assistant Coach'], ['2009 to 2022', 'GCA MS SB Head Coach']],
      bio: ['Brett has coached travel ball at every level from 8u to 18u.', 'He has given lessons to many players that went on to play college softball.', 'He also has helped over 30 players reach their goal of playing college softball through his 18u College Exposure teams in his Team Tennessee Organization.'],
      email: 'teamtennesseesoftball@gmail.com' },
    { id: 'marty-mcdaniel', name: 'Marty McDaniel', photo: 'img/staff/marty.webp', teaches: ['Pitching Lessons', 'Hitting Lessons'],
      line: 'Head Coach, Roane State Community College',
      resume: [['2023 to now', 'Head Coach Roane State Community College'], ['2020 to 2023', 'Assistant Coach Georgia Tech'], ['2004 to 2020', 'Assistant Coach Univ. of Tennessee'], ['1998 to 2004', 'Head Coach Armstrong Atlantic'], ['1996 to 1998', 'Assistant Coach UT Chattanooga']],
      bio: ['Marty started the program at NCAA Division II program Armstrong Atlantic while serving as an assistant pitching coach for 19 years at both the University of Tennessee and Georgia Tech University.', 'In his time at Tennessee, he coached 34 NFCA All-Americans, 60 NFCA All-Region selections, and 70 All-SEC or all-freshman selections, including Monica Abbott and Ashley Rogers.'],
      phone: '865-556-0949' },
    { id: 'mike-scully', name: 'Mike Scully', photo: 'img/staff/mike.webp', teaches: ['Hitting Instructor'],
      line: 'Played two collegiate sports at UNLV and UCLA',
      resume: [],
      bio: ['Played two collegiate sports at The University of Nevada, Las Vegas (UNLV) and UCLA.', 'Driven by the science behind hitting, it has been my passion to teach how to dramatically increase power without sacrificing swing quality. I have spent the last several years cultivating my passionate curiosity to help young players to dramatically improve their performance through the science of human movement.'],
      phone: '865-286-8032', link: ['https://www.facebook.com/groups/1728274204172038/', 'Mike\'s hitting group on Facebook'] }
  ],

  /* "Team Access" booking page lists these seven spaces, 30 minutes each. */
  spaces: ['Turf A', 'Turf B', 'Cage 1', 'Cage 2', 'Cage 3', 'Cage 4', 'Tees'],
  /* "Services" page. */
  services: [
    { name: 'Glove repair', lines: ['We can relace your glove.', 'Complete relace is $40 plus cost of lace.', 'Partial relace is $20 plus cost of lace.'] },
    { name: 'Bat re-gripping', lines: ['$10 plus new grip.'] }
  ],
  /* "Team Store" page. */
  store: { text: 'If you wish to purchase something, stop by or contact Tennessee Sporting Goods. Phone orders are great, they\'ll just need the item number and sizing. They also have our artwork and can work with you to get it on anything you need.', shop: 'Tennessee Sporting Goods', phone: '865-688-5454', email: 'sports9648@aol.com', sheet: 'img/misc/team-store.webp' },

  /* The 15 teams in the club site's own Teams menu, in menu order.
     roster: the heading the club's page puts over its list. page: path on teamtennesseesoftball.com. */
  teams: [
    { id: 'ellison-2728', name: 'Ellison 27/28', big: '27/28', hs: 1, years: [2027, 2028], desc: '2027 and 2028 grads', roster: 'Roster', page: 'tt-18u-ellison',
      coaches: [{ name: 'Brett Ellison', phone: '865-389-2478', line: 'The University of Tennessee', photo: 'img/staff/brett.webp' }, { name: 'Kelly McDaniel', phone: '865-719-5913', line: 'Clemson University' }, { name: 'Ella Brooks', phone: '865-851-6572', line: 'Southeastern University', photo: 'img/staff/ella.webp' }],
      photo: { src: 'img/photos/owl-city.webp', w: 1440, h: 640, cap: 'Ellison 27/28 at Owl City, November 2026' } },
    { id: 'ellison-2829', name: 'Ellison 28/29', big: '28/29', hs: 1, years: [2028, 2029], desc: '2028 and 2029 grads', roster: 'Roster', page: 'tt-2007-elite', coaches: [] },
    { id: 'mitchell-2829', name: 'Mitchell 28/29', big: '28/29', hs: 1, years: [2028, 2029], desc: '2028 and 2029 grads', roster: '', page: 'tt-26-27-jacobs', coaches: [] },
    { id: 'harrelson-2830', name: 'Harrelson 28-30', big: '28-30', hs: 1, years: [2028, 2029, 2030], desc: '2028 to 2030 grads', roster: '', page: 'copy-of-tt-29-30-mitchell', coaches: [] },
    { id: 'smith-2930', name: 'Smith 29/30', big: '29/30', hs: 1, years: [2029, 2030], desc: '2029 and 2030 grads', roster: '2026 Fall Roster', page: 'tt-2012-mccall',
      coaches: [{ name: 'Eddie Smith', phone: '865-599-4413' }, { name: 'Lacey Dent' }] },
    { id: 'bucklen-3031', name: 'Bucklen 30/31', big: '30/31', hs: 1, years: [2030, 2031], desc: '2030 and 2031 grads', roster: '2025 Fall Roster', page: 'tt', coaches: [],
      photo: { src: 'img/photos/tt3031.webp', w: 1200, h: 900, cap: 'TT 30/31, November 2026' },
      note: 'Posted by the club as its 2025 fall roster. Four of these players also appear on the 2026 Smith 29/30 roster.' },
    { id: 'heiser-2013', name: 'Heiser 2013', big: '2013', years: [], desc: '2013 birth year', roster: '2025 Fall Roster', page: 'tt-2013-heiser', coaches: [] },
    { id: 'glenn-2014', name: 'Glenn 2014', big: '2014', years: [], desc: '2014 birth year', roster: '', page: 'copy-of-tt-mccown-16u-1', coaches: [],
      photo: { src: 'img/photos/glenn.webp', w: 1600, h: 1188, cap: 'Team TN Glenn, November 2026' } },
    { id: 'perry-2015', name: 'Perry 2015', big: '2015', years: [], desc: '2015 birth year', roster: '2025 Fall Roster', page: 'copy-of-tt-2k-15-wilson-ezell',
      coaches: [{ name: 'Lucas Perry', phone: '865-227-9722', photo: 'img/staff/lucas.webp' }],
      verse: ['Philippians 4:13', 'I can do all things through Christ who strengtheneth me.'], sponsors: 1 },
    { id: 'taylor-2015', name: 'Taylor 2015', big: '2015', years: [], desc: '2015 birth year', roster: '', page: 'copy-of-tt-2015-perry', coaches: [] },
    { id: 'hall-33', name: 'Hall 33', big: '33', years: [], desc: '2033 grads', roster: '2025 Fall Roster', page: 'tt-2k-15-wilson-ezell', coaches: [{ name: 'Abby Wilson', phone: '865-742-7571' }] },
    { id: 'howard-34', name: 'Howard 34', big: '34', years: [], desc: '2034 grads', roster: '2025 Fall Roster', page: 'tt-2016-2017-howard', coaches: [{ name: 'Coach Howard' }] },
    { id: 'bunch-34', name: 'Bunch 34', big: '34', years: [], desc: '2034 grads', roster: '', page: 'copy-of-tt-howard-34', coaches: [{ name: 'Kari Bunch' }] },
    { id: 'white-3536', name: 'White 35/36', big: '35/36', years: [], desc: '2035 and 2036 grads', roster: '', page: 'copy-of-tt-glenn-2014', coaches: [] },
    { id: 'plumlee-3738', name: 'Plumlee 37/38', big: '37/38', years: [], desc: '2037 and 2038 grads', roster: '', page: 'copy-of-tt-2017-white', coaches: [] }
  ],

  /* TT Perry sponsors, from the "Thank you to our sponsors" graphic on the Perry 2015 page. */
  sponsors: [['Daisy May\'s Flowers & Gifts', 'Oliver Springs'], ['Discover the Magic Vacations with Samantha', ''], ['Diva Salon', 'Knoxville'], ['Ellis Remodeling & Hardwood', 'Knoxville'], ['Electric Motor Service', 'Knoxville'], ['The Flower Cottage', 'Blaine'], ['Greenhill Gates', 'Rutledge'], ['Miller Brothers Auto & Repair', 'Corryton'], ['Gordon Farms', 'Powell'], ['McMullen Business Development & Consulting', 'Corryton'], ['Perry\'s Decor & Boutique', 'Maynardville'], ['Southern Erections Crane Service LLC', 'Clinton'], ['Stansell Electric', 'Knoxville'], ['Superseed Hydroseeding', 'Knoxville'], ['Tennessee Prep Hoops', 'Alcoa'], ['Thomas Electric', 'Knoxville'], ['True Remodeling', '']],

  /* "Next Level Players" page: the 24 commitment graphics the club has posted. st = wording on the graphic, tt = Team TN team named on it.
     photo = the action photo cut out of the club's graphic, card = the club's full graphic. */
  commits: [
    ['alex-souders', 'Alex Souders', 'Belmont Abbey College', 'Committed', 'Ellison'],
    ['anna-garland', 'Anna Garland', 'Roane State', 'Signed', 'Ellison'],
    ['autumn-harbison', 'Autumn Harbison', 'Walters State', 'Committed', 'Ellison'],
    ['avery-thrift', 'Avery Thrift', 'Roane State', 'Committed', 'Brantley'],
    ['elizabeth-breeden', 'Elizabeth Breeden', 'Mars Hill', 'Signed', 'Ellison'],
    ['ella-brooks', 'Ella Brooks', 'Mars Hill University', '', ''],
    ['ella-malone', 'Ella Malone', 'Brevard College', 'Signed', 'Ellison'],
    ['emily-cox', 'Emily Cox', 'Maryville College', 'Signed', 'Ellison'],
    ['emily-mcdonald', 'Emily McDonald', 'UVA Wise', 'Signed', 'Ellison'],
    ['gatlyn-greeson', 'Gatlyn Greeson', 'Union College', 'Signed', 'Ellison'],
    ['grace-clemmer', 'Grace Clemmer', 'Agnes Scott College', 'Signed', 'Ellison'],
    ['hailey-brooks', 'Hailey Brooks', 'Southeastern University', 'Committed', 'Ellison'],
    ['harley-mccall', 'Harley McCall', 'Montreat College', 'Signed', 'Ellison'],
    ['hayden-keirsey', 'Hayden Keirsey', 'Johnson University', 'Signed', 'Ellison'],
    ['jessica-clark', 'Jessica Clark', 'UVA Wise', 'Committed', 'Ellison'],
    ['kylie-bridwell', 'Kylie Bridwell', 'Johnson University', 'Signed', 'Brantley'],
    ['laney-barber', 'Laney Barber', 'Chattanooga State', 'Signed', 'Ellison'],
    ['leslie-hensley', 'Leslie Hensley', 'Roane State', 'Committed', 'Ellison'],
    ['lexi-esteppe', 'Lexi Esteppe', 'Maryville College', 'Committed', 'Ellison'],
    ['macee-shults', 'Macee Shults', 'Maryville College', 'Signed', 'Ellison'],
    ['marissa-eccles', 'Marissa Eccles', 'LMU', 'Committed', 'Ellison'],
    ['rheanne-tullock', 'Rheanne Tullock', 'Salem', 'Committed', 'Brantley'],
    ['savy-paul', 'Savy Paul', 'UVA Wise', 'Committed', 'Ellison'],
    ['taylor-selby', 'Taylor Selby', 'Agnes Scott College', 'Committed', 'Ellison']
  ].map(function (c) { return { id: c[0], name: c[1], college: c[2], st: c[3], tt: c[4], photo: 'img/commits/' + c[0] + '.webp', card: 'img/commits/' + c[0] + '-card.webp' }; }),

  /* "Next Level Players" page, Ashley Ellison feature, word for word. */
  ashley: {
    name: 'Ashley Ellison',
    text: ['Former TT Ellison Coach, Ashley Ellison, finished up her collegiate softball career at Southeastern University in Lakeland Florida. Her team earned a spot in the NAIA College World Series and ended with a fourth place finish. Ashley had several highlight moments in the field as well as at the plate.',
      'In five years, four at the University of West Georgia and one at Southeastern, Ashley batted .310 and had an amazing fielding percentage of .969. She only committed 28 errors in five years, playing 2b/SS her first two years, 3b her next two and SS her last year. She had a 77 game streak without an error.'],
    stats: [['Games Played', '210'], ['AB', '594'], ['Hits', '184'], ['Batting Average', '.310'], ['Doubles', '31'], ['Triples', '9'], ['HR', '2'], ['RBI', '93'], ['Runs', '128'], ['Walks', '53'], ['SO', '71'], ['HBP', '35'], ['SB', '19-19'], ['Errors', '28'], ['Fielding Chances', '896']]
  },

  /* Posts on the club's public Facebook page. Text is the part of each post that shows without logging in. */
  news: [
    { id: 'tryouts-dec-12', date: '2026-12-03', title: 'Ellison 29/30 tryouts: Saturday, December 12', photo: 'img/misc/tryout-flyer-dec12.webp', tall: 1,
      text: ['Now forming for Spring / Summer 2027.', 'Saturday, December 12, 2026 at 1:00 PM. 1000 Francis Rd, Knoxville, TN.', 'Questions? Call Coach Ellison at 865-389-2478.'], link: ['tryouts.html', 'Sign up for the tryout'] },
    { id: 'aleigha-bates-tusculum', date: '2026-11-25', title: 'Aleigha Bates at Tusculum Softball Camp', photo: 'img/players/aleigha-bates.webp', face: 1,
      text: ['Team TN Ellison 28/29. Aleigha Bates showing off her skills and talent at Tusculum Softball Camp.'], link: ['player.html?p=aleigha-bates', 'Aleigha\'s player page'] },
    { id: 'owl-city', date: '2026-11-22', title: 'Ellison 27/28 at Owl City: 66 runs in six games', photo: 'img/photos/owl-city.webp',
      text: ['Team TN Ellison 27/28. Owl City was just what we needed. We had fun and the atmosphere was amazing. We scored 66 runs in six games. Undefeated in pool play.'], link: ['team.html?t=ellison-2728', 'Ellison 27/28 roster'] },
    { id: 'tt-3031', date: '2026-11-15', title: 'Congratulations TT 30/31!', photo: 'img/photos/tt3031.webp',
      text: ['Congratulations TT 30/31!'], link: ['team.html?t=bucklen-3031', 'Bucklen 30/31 roster'] },
    { id: 'team-tn-glenn', date: '2026-11-15', title: 'Team TN Glenn', photo: 'img/photos/glenn.webp',
      text: ['Team TN Glenn, in the club\'s photo from the weekend.'], link: ['team.html?t=glenn-2014', 'Glenn 2014 team page'] }
  ],

  /* REAL: the December 12 tryout. SAMPLE: every 2027 weekend (the club has not posted a 2027 schedule). */
  events: [
    { name: 'Ellison 29/30 tryouts', start: '2026-12-12', end: '2026-12-12', place: '1000 Francis Rd, Knoxville, TN', time: '1:00 PM', real: 1 },
    { name: 'Spring opener', start: '2027-03-13', end: '2027-03-14', place: 'Site to be announced', who: 'all', sample: 1 },
    { name: 'Early season tournament', start: '2027-04-10', end: '2027-04-11', place: 'Site to be announced', who: 'all', sample: 1 },
    { name: 'College exposure weekend', start: '2027-06-05', end: '2027-06-06', place: 'Site to be announced', who: 'hs', sample: 1 },
    { name: 'Summer tournament', start: '2027-06-19', end: '2027-06-20', place: 'Site to be announced', who: 'all', sample: 1 },
    { name: 'College exposure showcase', start: '2027-06-25', end: '2027-06-27', place: 'Site to be announced', who: 'hs', sample: 1 },
    { name: 'State tournament', start: '2027-07-09', end: '2027-07-11', place: 'Site to be announced', who: 'yth', sample: 1 },
    { name: 'Summer finale', start: '2027-07-23', end: '2027-07-25', place: 'Site to be announced', who: 'all', sample: 1 }
  ],

  /* Photos from the club's site (home page gallery) and its Facebook page. */
  photos: [
    { src: 'img/photos/owl-city.webp', w: 1440, h: 640, cap: 'Ellison 27/28 at Owl City, November 2026' },
    { src: 'img/photos/circle.webp', w: 1281, h: 1600, cap: 'Hands in' },
    { src: 'img/photos/pitcher.webp', w: 1588, h: 1600, cap: 'In the circle' },
    { src: 'img/photos/huddle.webp', w: 1600, h: 1375, cap: 'Meeting in the infield' },
    { src: 'img/photos/team-orange.webp', w: 1024, h: 768, cap: 'Team Tennessee players and coaches' },
    { src: 'img/photos/tt3031.webp', w: 1200, h: 900, cap: 'TT 30/31, November 2026' },
    { src: 'img/photos/runner.webp', w: 1223, h: 1600, cap: 'Coming home' },
    { src: 'img/photos/swing.webp', w: 960, h: 720, cap: 'Contact' },
    { src: 'img/photos/glenn.webp', w: 1600, h: 1188, cap: 'Team TN Glenn, November 2026' },
    { src: 'img/photos/night-team.webp', w: 1600, h: 1200, cap: 'Under the lights' },
    { src: 'img/photos/coach-talk.webp', w: 961, h: 720, cap: 'A word from coach' },
    { src: 'img/photos/batter.webp', w: 960, h: 640, cap: 'At the plate' },
    { src: 'img/photos/play-at-plate.webp', w: 1440, h: 952, cap: 'Play at the plate' },
    { src: 'img/photos/pitch-catch.webp', w: 1440, h: 1022, cap: 'Pitch on the way' },
    { src: 'img/photos/lineup.webp', w: 960, h: 682, cap: 'On the line' }
  ]
};
