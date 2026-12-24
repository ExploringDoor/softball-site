/* Arkansas Prospects sample site: content.
   Everything here is taken from arprospects.com (pages and the graphics the club posts there)
   unless the key or a "sample" flag says otherwise. */
window.AP = {
  club: {
    name: 'Arkansas Prospects',
    full: 'Arkansas Prospects Baseball Academy',
    tag: 'Where Prospects Play',
    hash: '#ProspectsPlayHere',
    city: 'Sherwood, Arkansas',
    addr1: '408 Manson Rd. STE 450',
    addr2: 'Sherwood, AR 72120',
    map: 'https://www.google.com/maps/search/?api=1&query=408+Manson+Rd+Sherwood+AR+72120',
    facilityPhone: '501-833-0668',
    contact: { name: 'Scott McWilliams', phone: '501-680-7211' },
    jobs: { name: 'Andy Menard', phone: '501-690-1803' },
    social: [
      ['Facebook', 'https://www.facebook.com/arkansasprospectsbaseballacademy/'],
      ['Instagram', 'https://instagram.com/arprospectsbaseball'],
      ['X', 'https://twitter.com/ARPROSPECTS']
    ],
    softball: 'https://prospects-softball.org/home',
    founded: 2011
  },

  /* Youth teams: Fall 2025 rosters from the club's Current Teams page, shown as first name and last initial. */
  youth: [
    { id: '14-major-billingsley', name: '14 Major / Billingsley', age: '14U', level: 'Major', coach: 'Kevin Billingsley',
      roster: ['JJ F.', 'Sam F.', 'Eli V.', 'Noah T.', 'Maddox M.', 'Drake T.', 'Conner W.', 'Jeter B.', 'Gray G.', 'Beckham B.', 'Kai C.', 'Tucker S.'] },
    { id: '12-major-menard', name: '12 Major / Menard', age: '12U', level: 'Major',
      roster: ['Chase L.', 'Paxon C.', 'Jack S.', 'Jude P.', 'JR H.', 'Nash R.', 'Bobby T.', 'Kallen D.', 'Aspen J.', 'Lincoln H.', 'Jett D.', 'Ari S.'] },
    { id: '12-aaa-thomas', name: '12 AAA / Thomas', age: '12U', level: 'AAA',
      roster: ['Colt L.', 'Cooper H.', 'Marek B.', 'Tanner N.', 'Nathan C.', 'Elijah H.', 'Davis H.', 'Kai S.', 'Logan E.', 'Jase P.', 'Slade M.', 'Madden S.'] },
    { id: '12-aa-wilson', name: '12 AA / Wilson', age: '12U', level: 'AA',
      roster: ['TJ V.', 'Levi P.', 'Porter H.', 'Alex H.', 'Beckett M.', 'Mason V.', 'Kage H.', 'Bradley B.', 'Lakeston R.', 'Luke M.', 'Graeme H.'] },
    { id: '11u-barnett', name: '11U / Barnett', age: '11U', level: '',
      roster: ['Asher V.', 'Eli M.', 'Eli H.', 'Glover B.', 'Lucas G.', 'Kayle C.', 'Michael E.', 'Kyree S.', 'Hudson G.', 'Reed M.', 'Maddox C.'] },
    { id: '10-major-bradshaw', name: '10 Major / Bradshaw', age: '10U', level: 'Major',
      roster: ['Grayson B.', 'Rhett H.', 'Jackie M.', 'Brayden C.', 'Baylor B.', 'Charley S.', 'Logan H.', 'Brady R.', 'Henry E.', 'Decker W.', 'Andrew J.'] }
  ],

  /* Showcase teams and their 2026 summer schedules, from the 2026 Master Schedule graphic in the club's media library (not on a live page). */
  hs: [
    { id: '2029-platinum', name: '2029 Platinum', cls: '2029', sched: [['June 4 to 8', 'Atlanta, GA'], ['June 11 to 14', 'Fayetteville, AR'], ['June 18 to 21', 'St. Louis, MO'], ['June 25 to 28', 'Memphis, TN'], ['July 5 to 9', 'Hoover, AL'], ['July 16 to 20', 'Creekside, MO']] },
    { id: '2029-scout', name: '2029 Scout', cls: '2029', sched: [['June 4 to 8', 'Atlanta, GA'], ['June 11 to 14', 'Fayetteville, AR'], ['June 18 to 21', 'St. Louis, MO'], ['June 25 to 28', 'Memphis, TN'], ['July 5 to 9', 'Hoover, AL'], ['July 15 to 19', 'Creekside, MO']] },
    { id: '2029-select', name: '2029 Select', cls: '2029', sched: [['June 4 to 8', 'Atlanta, GA'], ['June 11 to 14', 'Fayetteville, AR'], ['June 18 to 21', 'St. Louis, MO'], ['June 25 to 28', 'Memphis, TN'], ['July 2 to 5', 'Memphis, TN'], ['July 16 to 20', 'Creekside, MO']] },
    { id: '2028-platinum', name: '2028 Platinum', cls: '2028', sched: [['May 28 to June 1', 'Hoover, AL'], ['June 4 to 8', 'LakePoint, GA'], ['June 16 to 21', 'Melissa, TX'], ['June 27 to July 1', 'Hoover, AL'], ['July 6 to 13', 'Atlanta, GA'], ['July 16 to 20', 'Chicago, IL']] },
    { id: 'midwest-2028', name: 'Midwest 2028', cls: '2028', sched: [['May 28 to June 1', 'Hoover, AL'], ['June 4 to 8', 'East Cobb, GA'], ['June 18 to 21', 'Creekside, MO'], ['June 27 to July 1', 'Hoover, AL'], ['July 6 to 13', 'Atlanta, GA'], ['July 16 to 20', 'Chicago, IL']] },
    { id: '2028-scout', name: '2028 Scout', cls: '2028', sched: [['June 4 to 8', 'Atlanta, GA'], ['June 11 to 14', 'St. Louis, MO'], ['June 18 to 21', 'Creekside, MO'], ['June 25 to 28', 'Fort Worth, TX'], ['July 6 to 13', 'Atlanta, GA'], ['July 16 to 19', 'Memphis, TN']] },
    { id: '2028-select', name: '2028 Select', cls: '2028', sched: [['June 4 to 8', 'Atlanta, GA'], ['June 11 to 14', 'St. Louis, MO'], ['June 18 to 21', 'Creekside, MO'], ['June 25 to 28', 'Fort Worth, TX'], ['July 6 to 13', 'Atlanta, GA'], ['July 16 to 19', 'Memphis, TN']] },
    { id: 'team-26', name: 'Team 26', cls: '26', sched: [['May 28 to 31', 'Connors State'], ['June 6 to 7', 'Little Rock'], ['June 11 to 14', 'St. Louis, MO'], ['June 18 to 21', 'Memphis / ASU'], ['July 9 to 12', 'Mississippi State']] },
    { id: 'midwest-17u', name: 'Midwest 17U', cls: '17U',
      sched: [['June 4 to 8', 'Atlanta, GA'], ['June 10 to 13', 'Cary, NC'], ['June 18 to 22', 'Omaha, NE'], ['June 23 to 30', 'Atlanta, GA'], ['July 11 to 15', 'Hoover, AL'], ['July 17 to 20', 'Chicago, IL'], ['August 7 to 9', 'St. Louis, MO']],
      sched2: [['June 4 to 8', 'Atlanta, GA'], ['June 10 to 13', 'Kansas City, MO'], ['June 18 to 22', 'Omaha, NE'], ['June 25 to 29', 'Creekside, MO'], ['July 9 to 13', 'Westfield, IN'], ['July 15 to 18', 'Northborough, MA'], ['August 7 to 9', 'St. Louis, MO']] },
    { id: '2027-scout', name: '2027 Scout', cls: '2027', sched: [['June 4 to 7', 'St. Louis, MO'], ['June 11 to 14', 'Fayetteville, AR'], ['June 18 to 21', 'Millington, TN'], ['June 24 to 28', 'Creekside, MO'], ['July 9 to 12', 'Joplin, MO'], ['July 16 to 19', 'Millington, TN']] },
    { id: '2027-select', name: '2027 Select', cls: '2027', sched: [['June 4 to 7', 'St. Louis, MO'], ['June 11 to 14', 'Fayetteville, AR'], ['June 18 to 21', 'Millington, TN'], ['June 24 to 28', 'Creekside, MO'], ['July 9 to 12', 'Joplin, MO'], ['July 16 to 19', 'Millington, TN']] }
  ],

  /* Summer tryout testing, from the two "Summer Tryout Results" graphics on the club's home page (posted October 2026).
     [name, 60 yd, exit velo, infield velo, outfield velo, pop time, FB, CH, CB]  '' = not tested */
  /* Noah T. and Ethan E. also appear on the club's 14U and 13U rosters from fall 2025, so they get a last initial and no player page. */
  testing: [
    ['Lyric Gray', '6.7', '88', '', '79', '', '', '', ''],
    ['Noah T.', '8.1', '79', '72', '', '', '74', '63', '65'],
    ['Cooper Andrews', '7.7', '81', '', '76', '', '', '', ''],
    ['Ethan E.', '8.4', '73', '', '68', '', '65', '60', '53'],
    ['Keithan Miller', '', '73', '', '72', '', '', '', ''],
    ['Kade Poole', '6.8', '84', '73', '', '', '80', '71', '64'],
    ['Rhett Rogers', '', '93', '', '81', '1.93', '', '', ''],
    ['Levi Grieff', '8.5', '62', '64', '', '', '69', '65', '58'],
    ['Andrew Meier', '9', '76', '63', '', '2.28', '66', '61', '58'],
    ['Kallen Horn', '7.25', '84', '69', '', '', '', '', ''],
    ['Colin Cox', '7.6', '82', '', '76', '', '73', '65', '61'],
    ['Jake Berry', '7.05', '84', '76', '', '1.9', '', '', ''],
    ['Joshua Webb', '7.5', '65', '', '60', '', '', '', ''],
    ['Brennan Yochum', '8.2', '85', '', '', '', '', '', ''],
    ['Braxton Treece', '7.4', '84', '', '73', '', '71', '65', '62'],
    ['Gavin Mills', '7.15', '88', '', '75', '', '80', '64', '62'],
    ['Tucker Stanford', '', '90', '', '80', '', '', '', ''],
    ['Weston Gentry', '7.8', '74', '', '68', '', '', '', ''],
    ['Lathan Hines', '8.3', '84', '70', '', '', '74', '64', '60'],
    ['Deuce Smith', '7', '72', '', '70', '', '', '', ''],
    ['Max Scroggins', '7.8', '79', '', '', '', '', '', ''],
    ['Rylan Lewis', '7.2', '80', '79', '', '', '', '', ''],
    ['Corey Richardson', '7.2', '83', '71', '', '', '', '', ''],
    ['Mason Money', '7.03', '82', '79', '', '', '', '', '']
  ],
  topMarks: [
    ['Fastest 60', '6.7', 'sec', 'Lyric Gray'],
    ['Top exit velo', '93', 'mph', 'Rhett Rogers'],
    ['Top infield velo', '79', 'mph', 'Rylan Lewis and Mason Money'],
    ['Top outfield velo', '81', 'mph', 'Rhett Rogers'],
    ['Best pop time', '1.90', 'sec', 'Jake Berry'],
    ['Top fastball', '80', 'mph', 'Kade Poole and Gavin Mills']
  ],

  /* Draft picks, from the club's "Where PROspects Play" graphics on its alumni page. */
  pros: [
    ['Jordan Wicks', '1st round, pick 21', 'Chicago Cubs', 'Kansas State'],
    ['Cayden Wallace', '2nd round, pick 49', 'Kansas City Royals', 'Arkansas'],
    ['Tink Hence', '2nd round, pick 63', 'St. Louis Cardinals', 'Watson Chapel HS'],
    ['Jaxon Wiggins', '2nd round, pick 68', 'Chicago Cubs', 'Arkansas'],
    ['Jordan Viars', '3rd round, pick 84', 'Philadelphia Phillies', 'Reedy HS'],
    ['Casey Martin', '3rd round, pick 87', 'Philadelphia Phillies', 'Arkansas'],
    ['Greyson Hitt', '4th round, pick 112', 'Arizona Diamondbacks', 'Alabama'],
    ['Marcus Brown', '5th round, pick 139', 'Washington Nationals', 'Oklahoma State'],
    ['Jack Dougherty', '9th round, pick 267', 'Minnesota Twins', 'Ole Miss']
  ],

  /* Everyone on the club's Staff page, plus everyone whose bio graphic loads in the home page slideshows (checked December 24, 2026). */
  staff: [
    { name: 'Andy Menard', role: 'Owner / GM / Coach', lines: ['Youth travel baseball coach from 2005 to present', 'His youth teams have won 8 state titles and 4 different national championships (Super Series, USSSA, Mid-America, Premier)', '16U team won the Premier National Championship in 2015; 15U team won the Mid-America World Series', 'Coached 38 scholarship players, 26 of them Division 1', '1995 assistant head coach at Hendrix College', 'Pitched at Westark Community College and the University of Arkansas at Little Rock, where he led the team in wins and ERA'] },
    { name: 'Scott McWilliams', role: 'Owner / GM / Coach', lines: ['Harding University and UCA', '1985 to 1986 and 1987 to 1988'] },
    { name: 'Kevin Bohannon', role: 'High School Showcase Coach', lines: [] },
    { name: 'Kevin Billingsley', role: '14U Coach', lines: [] },
    { name: 'A.J. Allen', role: 'Coach / Instructor', lines: ['4 year varsity letterman at North Pulaski High, earning 3 time All Conference, 1 time All State and the team Gold Glove award', 'Played at CBC, where he was a 4 year letterman and a true utility player', 'As a freshman he led the NJCAA in batting average through 34 games at .619 and ended the season 5th at .479 in 2010', 'Has coached several teams from youth to showcase', 'Has led several indoor and outdoor baseball camps'] },
    { name: 'Blake Cobb', role: '12U Coach', lines: ['Ranken Tech, player, 2004 to 2006'] },
    { name: 'Michael Bumpers', role: 'Coach', img: 'bumpers', lines: ['Former Division 1 head coach: 4 years at the University of Arkansas at Pine Bluff', 'Coached 12 years of college baseball', '2009 Natural State Coach of the Year', 'Drafted by the Oakland A\'s in the 1990 MLB Draft', 'Played baseball and football at the University of Arkansas, then 5 years professionally'] },
    { name: 'Brandon Scucchi', role: 'Coach', lines: ['All State as a junior and senior, All Conference as a sophomore', 'Winning pitcher in the high school all state game at Baum Stadium', 'Recruited to the University of Arkansas at Little Rock', 'Managed a wood bat league team for 7 years with former pros and college players'] },
    { name: 'Drew Menard', role: 'Coach / Instructor', lines: ['3 year letterman at NLR High School', '1 World Series championship as a youth coach', 'His 2023 13U Prospects team ranked in the top 20 nationally'] },
    { name: 'Ty Stricklin', role: 'Coach', img: 'stricklin', lines: ['Graduated from Maumelle High School in 2014', 'Middle infielder and 3 year starter at Central Baptist College', 'Volunteer assistant at Maumelle High and Arkansas Baptist'] },
    { name: 'Scott Irvin', role: 'Instructor', img: 'irvin', lines: ['10 years of competitive fastpitch coaching experience', 'Volunteer assistant at White Hall High School', 'Certified Interscholastic Coach'] },
    { name: 'Dustin Bradshaw', role: 'Coach', lines: [] },
    { name: 'Chad Duncan', role: 'Coach', lines: [] },
    { name: 'David Cassanelli', role: 'Coach', lines: [] },
    { name: 'Nick Butler', role: 'Coach', lines: [] },
    { name: 'Chris Pozza', role: 'Coach / Instructor', lines: [] }
  ],

  /* Training. Prices marked real are on the club's own graphics; anything else carries sample:true. */
  memberships: [
    ['12 month', '$39', '$49'],
    ['9 month', '$49', '$59'],
    ['6 month', '$69', '$79']
  ],
  memberPerks: ['Free daily access to cage and mound', 'Member pricing on lessons, camps and clinics', '10% off all apparel', '10% off all personal training', 'Nutritional guidelines'],
  programs: [
    { id: 'hit', name: 'Group Hitting with instructors', price: 25, unit: 'per player, per session', facts: ['1 hour sessions', 'Monday to Friday, 10 AM to 3 PM', '3 sessions per day', 'Up to 8 players per session'], src: 'Price and times from the club\'s summer 2024 flyer.' },
    { id: 'cond', name: 'Training and Conditioning', price: 100, unit: '8 sessions', facts: ['Med ball training', 'Velocity training', 'Speed and agility', 'Tuesdays and Thursdays, 1 to 2 PM'], src: 'Price and times from the club\'s June 2024 flyer.' },
    { id: 'inf-y', name: 'Infield Clinic with Marcus Brown: Youth', price: 60, unit: 'two Saturdays', sample: true, facts: ['Ages 12 to 14', 'Flyer dates October 4 and 11', '10 AM to 12 PM', 'Maumelle High School, 100 Victory Ln., Maumelle'], src: 'Ages, times and place from the club\'s clinic flyer. Price is a sample.' },
    { id: 'inf-h', name: 'Infield Clinic with Marcus Brown: High School', price: 60, unit: 'two Saturdays', sample: true, facts: ['Grades 9 to 12', 'Flyer dates October 4 and 11', '1:30 to 3:30 PM', 'Maumelle High School, 100 Victory Ln., Maumelle'], src: 'Grades, times and place from the club\'s clinic flyer. Price is a sample.' },
    { id: 'velo', name: 'Velocity Camp', price: 120, unit: 'camp', sample: true, allSample: true, facts: [], src: 'Sample listing. The club promotes velocity camps on its home page but posts no details.' }
  ],
  classes: [
    ['Mental preparation', 'To fulfill your potential, you need to be prepared mentally for success as well as physically. We use classroom style teaching methods and concepts to cover all aspects of the game.'],
    ['Pro Arm training', 'Arm strength and accuracy is key to performance. Pitcher, catcher, infielder or outfielder, our Pro Arm Training classes and specific throwing programs will make the most of your potential.'],
    ['Skill training', 'Programs built around the specifics of infield, outfield, pitching, catching, hitting, baserunning and team concepts, so every team is ready before the spring season.']
  ],

  facility: {
    facts: [['9', 'cages for pitching, hitting and skills'], ['10,000+', 'square feet for Prospect players to train'], ['2011', 'first organization in the state with its own training facility']],
    upgrades: ['LED lighting', 'Stalker radar with velo boards', 'Hack Attack pitching machines'],
    photos: [['wide', 1600, 899, 'Inside the Arkansas Prospects training facility'], ['cages1', 1400, 787, 'Turf and cages'], ['lane8', 1400, 787, 'Cage 8'], ['cages2', 1400, 787, 'Pitching mounds and turf'], ['tunnel', 1400, 787, 'Hitting lane'], ['trophies', 1400, 787, 'Trophy shelf'], ['shop', 1400, 885, 'Pro shop'], ['gear', 1400, 787, 'Training gear'], ['sign', 1400, 963, 'Arkansas Prospects Baseball Academy sign']]
  },

  gallery: [
    ['fb/rings', 692, 836, 'Prospects with their championship rings'],
    ['fb/youth-group', 692, 320, 'Young players on the turf'],
    ['fac/wide', 1600, 899, 'The training floor in Sherwood'],
    ['ph/lineup', 1081, 720, 'Prospects in the lineup'],
    ['fac/trophies', 1400, 787, 'Hardware at the facility'],
    ['ph/field', 1440, 740, 'Infield work'],
    ['fac/lane8', 1400, 787, 'Cage 8'],
    ['ph/team11', 828, 565, 'A Prospects youth team and its coaches'],
    ['fac/shop', 1400, 885, 'The pro shop'],
    ['fac/cages1', 1400, 787, 'Turf and cages'],
    ['ph/fist', 1400, 933, 'Between innings'],
    ['fac/lokator', 867, 1200, 'Pitching target'],
    ['fac/balls', 1400, 787, 'Bucket work'],
    ['fac/tee', 675, 1200, 'Tee work'],
    ['fac/sign', 1400, 963, 'The sign out front'],
    ['fac/cages2', 1400, 787, 'Mounds'],
    ['fac/shop2', 1400, 1240, 'Prospects apparel'],
    ['fac/trophies2', 1400, 787, 'Championship belt and trophies'],
    ['fac/gear', 1400, 787, 'Training gear'],
    ['fac/tunnel', 1400, 787, 'Hitting lane']
  ],
  flyers: [
    ['tryouts', 867, 1300, 'Fall / Summer Tryouts flyer'],
    ['results1', 1120, 1400, 'Summer Tryout Results: top performers'],
    ['results2', 1491, 1055, 'Summer Tryout Results: all players'],
    ['fallleague', 854, 1281, 'High School Fall League flyer'],
    ['master2026', 1500, 1500, '2026 summer schedule, from the club\'s media library'],
    ['memberships', 1024, 768, 'Memberships']
  ],

  news: [
    { tag: 'Registration', title: '2027 Summer High School registration is open', body: 'Registration for the 2027 summer high school program is open. The club takes sign ups online.', link: ['register.html', 'Register'] },
    { tag: 'Tryouts', title: 'Summer tryout results are posted', body: 'Lyric Gray ran the fastest 60 at 6.7 seconds. Rhett Rogers had the top exit velo at 93 mph and the top outfield velo at 81 mph. Jake Berry had the best pop time at 1.90. Kade Poole and Gavin Mills each touched 80 mph on the mound.', link: ['players.html', 'See every number'], gfx: 'results1' },
    { tag: 'Tryouts', title: 'Fall / Summer tryouts at Gary Hogan Field', body: 'Tryouts were held August 15 from 10:00 AM to 1:00 PM at Gary Hogan Field at UALR.', link: ['tryouts.html', 'Tryout info'], gfx: 'tryouts' },
    { tag: 'High school', title: 'High School Fall League at Gary Hogan Field', body: 'The Arkansas Prospects High School Fall League plays at Gary Hogan Field at the University of Arkansas at Little Rock. Compete, develop your game and get recruited.', link: ['schedule.html', 'Schedule'], gfx: 'fallleague' }
  ],

  sponsors: ['Crain Automotive Team', 'Premier Baseball', 'CASM Sports', 'The Series', 'Balls N Strikes', 'Burns Park Baseball', 'Everett Buick GMC', 'Doublebee\'s', 'First Security Bank', 'Arkansas Specialty Orthopaedics'],
  gear: ['Wilson', 'Louisville Slugger', 'EvoShield', 'DeMarini'],

  /* SAMPLE content, shown with a Sample label on the page. */
  samplePlayer: {
    name: 'Sample Player', cls: '2028', pos: 'SS / RHP', bt: 'R / R', team: '2028 Platinum',
    meas: [['60 yard', '6.9 sec'], ['Exit velo', '91 mph'], ['Infield velo', '84 mph'], ['Fastball', '85 mph'], ['Pop time', 'n/a']],
    about: 'This is what a Prospects recruiting page looks like once a player and his coach fill it in. A college coach gets the numbers, the summer schedule and a way to reach the staff, all on one phone screen.',
    video: ['Hitting, open side', 'Infield, 5 reps', 'Bullpen, 15 pitches']
  },
  sampleWeekend: [
    ['Thu', '9:00 AM', 'Pool game 1', 'Field 4'],
    ['Fri', '11:30 AM', 'Pool game 2', 'Field 2'],
    ['Sat', '2:00 PM', 'Pool game 3', 'Field 7'],
    ['Sun', 'TBD', 'Bracket play', 'TBD']
  ],
  fees: [['Summer high school season', '$1,950'], ['Uniform package', '$275'], ['Sibling discount', '$100 off']]
};
