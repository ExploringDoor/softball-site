/* Viper Baseball Academy sample site. All club content lives here. Anything marked sample:true is made up to show a feature. */
window.VBA = {
  club: {
    name: 'Viper Baseball Academy', short: 'VBA', city: 'Huntsville, Alabama',
    tagline: "Alabama's premier travel baseball and training program",
    banner: 'Since 1999 · 38 MLB Draft Picks · 500+ College Scholarships',
    addr1: '3313 6th Avenue SW', addr2: 'Huntsville, AL 35805',
    phone: '256-508-3591', email: 'info.viperbaseball@gmail.com',
    map: 'https://www.google.com/maps/search/?api=1&query=3313+6th+Avenue+SW+Huntsville+AL+35805',
    facebook: 'https://www.facebook.com/viperbaseballacademy/', instagram: 'https://www.instagram.com/vba_family/', x: 'https://twitter.com/ViperBaseball_'
  },
  about: {
    intro: "Since 1999, VBA has provided a professional baseball environment to help develop young athletes into elite baseball players.",
    goals: [
      'Teach and instruct the fundamentals of baseball in a positive way that will lead to better play.',
      'Help baseball players improve on the fundamentals of the game both physically and mentally.',
      'Create an exciting atmosphere of baseball learning that will aid in developing baseball players in North Alabama.',
      'Prepare and equip baseball players with the techniques and skills needed to advance and play at a higher level.'
    ],
    story: [
      'Rickie Diehl started the North Alabama Vipers travel baseball team in 1998 to give players in his area a more competitive atmosphere and a more structured place to learn.',
      'The success of that one team helped establish Viper Baseball Academy in 2003, bringing in players from North Alabama, from all over the state and from Tennessee.',
      'VBA training is open to players from any league or team.'
    ]
  },
  /* Titles the club lists on its Facebook page intro and on the banners hanging in the facility. */
  titles: [
    ['2024', 'National Elite Champions', 'Listed on the club Facebook page'],
    ['2024', '18U WWBA semifinal', 'Listed on the club Facebook page'],
    ['2020', '18U WWBA National Champions', 'Banner in the facility'],
    ['2020', '14U WWBA semifinal', 'Listed on the club Facebook page'],
    ['', '14U Deep South World Series Champions', 'Banner in the facility'],
    ['2002', 'Cooperstown champions, week 2', 'From Coach Ryan Diehl\'s bio']
  ],
  /* Coach Rickie Diehl's record as written in his bio on the club site. */
  record: [['1,500+', 'games won'], ['78', 'tournaments won'], ['11', 'USSSA state championships'], ['4', 'World Series titles']],
  ages: ['6U', '7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U'],
  /* The 29 teams exactly as the club lists them on its Teams page. */
  teams: [
    ['6U', 'Black'], ['7U', 'Black'], ['8U', 'Black'], ['8U', 'Red'],
    ['9U', 'National'], ['9U', 'Black'], ['9U', 'Red'], ['9U', 'Blue'],
    ['10U', 'Black'], ['10U', 'Red'], ['10U', 'Vandiver'],
    ['11U', 'Platinum'], ['11U', 'Gold'], ['11U', 'Black'], ['11U', 'Red'],
    ['12U', 'Black'], ['12U', 'Red'],
    ['13U', 'Black'], ['13U', 'Vegas Gold'], ['13U', 'West'], ['13U', 'Military'],
    ['14U', 'National'], ['14U', 'American'], ['15U', 'National'], ['15U', 'American'],
    ['16U', 'National'], ['16U', 'American'], ['17U', 'National'], ['17U', 'American']
  ],
  /* Head coaches only where the club's current staff page names the team. */
  teamCoach: { '16u-national': 'shawn-diehl', '14u-national': 'andrew-dennis' },
  staff: [
    { id: 'rickie-diehl', img: 'rickie-diehl-2', name: 'Rickie Diehl', role: 'Owner and pitching instructor', pos: '50% 15%',
      bio: ['Rickie Diehl started the North Alabama Vipers travel baseball team in 1998 to provide a more competitive atmosphere and a more structured learning environment for the players in his area. The success of this one team helped to establish Viper Baseball Academy in 2003.',
        'Over the past 15 years alone, Rickie has served as head coach for over 150 college baseball players and 30 drafted Major League Baseball players. He has won over 1500 games, 78 tournaments, 4 world series and 11 USSSA state championships.',
        'Coach Diehl was the 2011 USSSA Alabama Coach of the Year and has been inducted into the Alabama USSSA Coaches Hall of Fame.'] },
    { id: 'shawn-diehl', img: 'shawn-diehl', name: 'Shawn Diehl', role: 'Hitting instructor, head coach of 16U National', pos: '60% 20%',
      bio: ['Coach Shawn Diehl is a graduate of Belhaven University, where he played under Mississippi Hall of Fame coach Hill Denson. Shawn was a switch hitting shortstop and helped lead Belhaven to the NAIA World Series in Lewiston, Idaho.',
        'He has coached 10U to 17U VBA teams and has been training and developing baseball players at VBA from 2010 to present.'],
      quote: "My ultimate goal is to teach a player how to coach himself both mentally and mechanically. That's when I know I've done a good job." },
    { id: 'ryan-diehl', img: 'ryan-diehl', name: 'Ryan Diehl', role: 'Trainer, head coach of the National teams', pos: '50% 10%',
      bio: ['Coach Ryan Diehl is a 2009 graduate of Sparkman High School, where he helped lead the Senators to consecutive playoff appearances and a semifinal appearance in 2008. He went on to play at Northwest Shoals Community College and finished his degree at the University of Alabama.',
        'Ryan started playing with the North Alabama Vipers in 1998 and helped win state championships, world series championships and a prized Cooperstown championship in week 2 of 2002. He is a trainer at VBA and coaches the VBA National level teams.'] },
    { id: 'chris-telaga', img: 'chris-telaga', name: 'Chris Telaga', role: 'Hitting, pitching and mental game', pos: '50% 12%',
      bio: ['Coach Telaga has been training our players from 2003 to present. He has coached teams from 8U through our nationally recognized 17U and 18U teams and has influenced numerous college and professional players.',
        'He holds Plott Performance Certification, is our Director of Mental Game Development and is the head baseball coach at Whitesburg Christian Academy.'] },
    { id: 'roger-wright', img: 'roger-wright', name: 'Roger Wright', role: 'Pitching instructor', pos: '50% 20%',
      bio: ['Coach Wright is a 1983 graduate of Lee High School and the school\'s all-time wins leader as a pitcher. He played at Calhoun Community College and the University of North Alabama.',
        'He was head baseball coach at Buckhorn High School from 1997 through 2014, where his 2012 team set the school record with 36 wins, then became the pitching coach at the University of Alabama in Huntsville. In 2016 he was inducted into the Madison County Athletic Hall of Fame.'] },
    { id: 'andrew-dennis', img: 'andrew-dennis', name: 'Andrew Dennis', role: 'Head coach of 14U National, catching instructor', pos: '50% 15%',
      bio: ['Andrew Dennis, "A.D.", is a former minor league catcher in the Pittsburgh Pirates organization. He played for VBA from 2002.',
        'He graduated from Huntsville High, where he played on the 2011 state championship team and was named 2011 player of the year. He was a two year starter at Wallace State, signed with UAB in 2013 and was drafted by the Pirates in the 37th round.'] },
    { id: 'kris-west', img: 'kris-west', name: 'Kris West', role: 'Coach', pos: '50% 12%',
      bio: ['Coach West is a graduate of Auburn University, where he pitched from 2007 to 2009. He graduated from Sparkman High School, where he played baseball, football and basketball.',
        'He played baseball for Rickie Diehl before VBA was established and has coached 11U to 15U Viper teams.'],
      quote: 'I consider it a privilege to share my knowledge of the game with young athletes.' }
  ],
  /* Other instructors named on the club's Lessons page. No bios or photos are posted for them. */
  moreInstructors: ['Blake Hall', 'Reid Powers', 'Tyson Ward'],
  training: {
    program: '2026/2027 Off Season Lesson Program',
    teaches: ['Hitting', 'Pitching', 'Catching'],
    facts: [
      ['Who', 'Open to players from any league or team'],
      ['When', 'August through December for middle school and high school players. Younger players go through February.'],
      ['Days', 'Monday, Tuesday, Wednesday, Thursday, Friday and Sunday'],
      ['Length', 'One hour lessons, every week'],
      ['Fees', '$48 for a single weekly lesson. $43 each when you take two or more a week.'],
      ['Billing', 'Billed monthly by email, paid in full on the 1st of the month. You sign up for the complete program.'],
      ['Scheduling', 'Coach Diehl will text you about lesson scheduling.']
    ],
    levels: [['Youth (12U and under)', 'August through February'], ['Middle school', 'August through December'], ['High school', 'August through December']],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sun'],
    single: 48, multi: 43,
    instructors: ['Rickie Diehl', 'Chris Telaga', 'Roger Wright', 'Shawn Diehl', 'Ryan Diehl', 'Andrew Dennis', 'Tyson Ward', 'Reid Powers'],
    spring: {
      title: 'Spring and summer lessons', when: 'March through July',
      text: "Hitting and catching lessons at VBA's indoor facility. Book straight with the coach.",
      coaches: [['Chris Telaga', 'Hitting', '256-682-3918'], ['Shawn Diehl', 'Hitting', '256-508-6723'], ['Blake Hall', 'Hitting', '256-509-4300'], ['Reid Powers', 'Catching', '256-797-4130']]
    }
  },
  facility: {
    text: 'Our indoor facility features three adjustable cages with radar and video in each area. We use state of the art equipment and player development tools for each student, including Rapsodo for instant and accurate data feedback that can\'t be had in a standard batting cage.',
    points: ['Three adjustable cages', 'Radar and video in each area', 'Rapsodo ball flight data', 'Pitching mounds and turf', 'Parent seating and trophy room'],
    photos: [
      ['cage-lane', 1400, 1050, 'Cage lane with the VBA wall pads'], ['seats-cages', 1400, 1050, 'Stadium seats looking into the cages'],
      ['rapsodo', 1080, 1080, 'Rapsodo reading on the tablet: 94.1 mph exit speed'], ['cages-net', 1400, 1050, 'Pitching lanes behind the net'],
      ['trophy-room', 1400, 1050, 'The trophy room'], ['alumni-wall', 1400, 1023, 'The alumni wall'],
      ['lobby', 1400, 1050, 'Lobby and seating'], ['turf-wall', 1400, 1050, 'Turf and padded wall'], ['lobby-cages', 1400, 1050, 'View from the lobby']
    ]
  },
  /* Recent commitments: every one is a graphic the club posted on its own home page. [id, name, college, class or '', photo?] */
  commits: [
    ['zack-johnson', 'Zack Johnson', 'University of Alabama', '2025', 1],
    ['steven-cavaco', 'Steven Cavaco', 'Ohio State University', '2025', 1],
    ['charlie-cassingham', 'Charlie Cassingham', 'South Alabama', '', 1],
    ['jay-fuller', 'Jay Fuller', 'UAB', '', 1],
    ['ryan-davis', 'Ryan Davis', 'Shorter', '', 1],
    ['garrett-ivey', 'Garrett Ivey', 'Bryan College', '', 1],
    ['ryan-everly', 'Ryan Everly', 'Wallace State Community College', '2024', 1],
    ['jt-johnson', 'JT Johnson V', 'Snead State Community College', '2024', 1],
    ['braden-abernathy', 'Braden Abernathy', 'Snead State Community College', '', 1],
    ['drew-puccio', 'Drew Puccio', 'Snead State', '', 1],
    ['owen-todd', 'Owen Todd', 'Wallace State', '', 1],
    ['israel-navarro', 'Israel Navarro', 'Wallace State', '', 1],
    ['jack-shaw', 'Jack Shaw', 'Wallace Dothan Community College', '', 1],
    ['ashton-dickey', 'Ashton Dickey', 'Calhoun Community College', '', 1],
    ['connor-drake', 'Connor Drake', 'Northwest Shoals', '', 1],
    ['hayden-anderson', 'Hayden Anderson', 'Gadsden State', '', 1],
    ['casen-springer', 'Casen Springer', 'Columbia State', '', 1],
    ['jesse-isensee', 'Jesse Isensee', 'Coastal Alabama', '', 1],
    ['daniel-stringfellow', 'Daniel Stringfellow', 'Marion Military Institute', '', 1],
    ['leyton-coffman', 'Leyton Coffman', 'Marion Military Institute', '', 1],
    ['tayte-dunn', 'Tayte Dunn', 'Itawamba Community College', '', 1],
    ['joshua-willhide', 'Joshua Willhide', 'Northwest Mississippi Community College', '', 1],
    ['layton-pohl', 'Layton Pohl', 'Troy', '', 0],
    ['ford-sparkman', 'Ford Sparkman', 'Snead State', '', 0],
    ['griffin-grigsby', 'Griffin Grigsby', 'Bevill State', '', 0]
  ],
  /* MLB draft picks as listed on the club's Alumni page. [name, club, year or '', round-pick or ''] Year is shown only where the club gives the round and pick. */
  draft: [
    ['David Dahl', 'Colorado Rockies', '2012', 'Round 1, pick 10'],
    ['Jed Bradley', 'Milwaukee Brewers', '2011', 'Round 1, pick 15'],
    ['Cody Reed', 'Arizona Diamondbacks', '2014', 'Round 2, pick 54'],
    ['Bruce Maxwell', 'Oakland Athletics', '2012', 'Round 2, pick 62'],
    ['Mikey White', 'Oakland Athletics', '2015', 'Round 2, pick 63'],
    ['Bryce Denton', 'St. Louis Cardinals', '2015', 'Round 2, pick 66'],
    ['Corey Williams', 'Minnesota Twins', '2011', 'Round 3, pick 117'],
    ['Kyle Rose', 'Atlanta Braves', '2009', 'Round 8, pick 238'],
    ['CK Irby', 'Minnesota Twins', '2013', 'Round 10, pick 290'],
    ['Tyler Austin', 'New York Yankees', '2010', 'Round 13, pick 415'],
    ['Kyle Overstreet', 'San Diego Padres', '2015', 'Round 14, pick 417'],
    ['Austin Sexton', 'St. Louis Cardinals', '2016', 'Round 18, pick 556'],
    ['Daniel Koger', 'Colorado Rockies', '2015', 'Round 19, pick 557'],
    ['Garrett Farmer', 'Baltimore Orioles', '2019', 'Round 25, pick 738'],
    ['Andy Hillis', 'St. Louis Cardinals', '2012', 'Round 29, pick 900'],
    ['Anthony Bazzani', 'Baltimore Orioles', '2012', 'Round 31, pick 942'],
    ['Daniel Garner', 'Philadelphia Phillies', '2016', 'Round 32, pick 947'],
    ['Saxon Butler', 'New York Yankees', '2012', 'Round 33, pick 1027'],
    ['James Nix', 'Houston Astros', '2019', 'Round 35, pick 1060'],
    ['Adam Lau', 'Boston Red Sox', '2015', 'Round 37, pick 1101'],
    ['Andrew Dennis', 'Pittsburgh Pirates', '2013', 'Round 37, pick 1109'],
    ['Kyle Wright', 'Atlanta Braves', '', ''],
    ['Keegan Thompson', 'Chicago Cubs', '', ''],
    ['Trey Wingenter', 'San Diego Padres', '', ''],
    ['Jackson Stephens', 'Cincinnati Reds', '', ''],
    ['Rock Rucker', 'Cincinnati Reds', '', ''],
    ['Dakota Bennett', 'Miami Marlins', '', ''],
    ['Greg Lambert', 'San Diego Padres', '', ''],
    ['Tanner Burns', 'Drafted 2017, unsigned', '', ''],
    ['Christian McLeod', '2021 draft', '', '']
  ],
  /* College signees by school, as listed on the club's Alumni page. */
  signees: [
    ['Alabama A&M University', ['Brandon Pooler']], ['Arkansas State University', ['Thomas Lundborg']],
    ['Auburn University', ['Keegan Thompson', 'Blake Logan', 'Daniel Koger', 'David Dahl', 'Brian Houghton', 'Adam Purdy']],
    ['Belhaven University', ['Shawn Diehl']], ['Bevill State', ['Clint Brown']], ['Birmingham Southern', ['Stephen Denton', 'Bruce Maxwell']],
    ['Calhoun', ['Colby Crutcher', 'Mason Throneberry', 'Blake Tally', 'Dalton Brown', 'Kyle Haga', 'Drew Bryson', 'Josh Stranger', 'Wesley Hughes']],
    ['East Tennessee State University', ['Justin Willis']], ['Georgia Tech', ['Tucker Simpson']], ['Georgia Perimeter College', ['Brandon Thomas']],
    ['Jeff State', ['Brandon Reynolds']], ['L. B. Wallace', ['Aaron Hagg']], ['Lambuth University', ['Taylor Gibbs']],
    ['Mississippi State University', ['Glenn Irby', 'Daniel Garner']], ['Naval Academy', ['Tory West']],
    ['Northwest Shoals Community College', ['Brandon Lawing', 'Jamie Dennis', 'Ryan Diehl', 'Taylor Edwards', 'Austin Golden', 'Darron Barry']],
    ['Pensacola State College', ['Saxon Butler']], ['Samford University', ['Art Strauss', 'C. K. Irby']],
    ['Shelton State', ['Brandon Roberts', 'Cayleb Coker', 'Jordan Chism']], ['Snead State', ['Travis Barnett']],
    ['Southern Illinois University', ['Greg Lambert']], ['Troy University', ['Jo-El Bennett', 'Clay Holcomb']], ['Tulane University', ['Alex Facundas']],
    ['University of Alabama', ['A. J. Cole', 'Mikey White', 'Matthew Goodson', 'Kyle Overstreet', 'Trey Pilkington']],
    ['University of Alabama at Birmingham', ['Adam Lau', 'Todd Wilkerson', 'Ben Bullard', 'Chase Mallard']],
    ['University of Alabama in Huntsville', ['Landon Boggs', 'Kyle Jeter']], ['University of Georgia', ['Cooper Moseley']],
    ['University of Louisiana at Lafayette', ['Chase Traffica']], ['University of Louisiana at Monroe', ['Judd Edwards']],
    ['University of Montevallo', ['Collin Dupree']], ['University of North Alabama', ['Tyler Hall', 'Riley Sanderson', 'Josh Cyr', 'Josh Carpenter']],
    ['University of Tennessee', ['Andy Hillis']], ['Vanderbilt', ['Corey Williams', 'Cody Reed', 'Kyle Wright']],
    ['Volunteer State', ['Patrick Dodson', 'Jonathan Reese']], ['Wallace State Hanceville', ['Andrew Dennis', 'Corey Henderson', 'Brad Montgomery']],
    ['West Alabama University', ['Mitchell Wright']]
  ],
  /* High school age players the club has posted about on its Facebook page this month. [name, position, class, high school, note] */
  board: [
    ['Hudson Olive', '', '', '', 'Committed to Troy University', 'n-olive'],
    ['AJ Kramer', 'Two-way', '', '', 'PG Tournament 15U Two-Way Player of the Year', 'n-kramer'],
    ['Kolton Bentley', 'INF', '2027', 'Hazel Green', 'Invited to the 2027 North AL Preseason All-State', 'n-allstate'],
    ['Inman Carson', 'RHP', '2027', 'Oneonta', 'Invited to the 2027 North AL Preseason All-State', 'n-allstate'],
    ['Braden Weathers', '1B', '2027', 'Hartselle', 'Invited to the 2027 North AL Preseason All-State', 'n-allstate']
  ],
  samplePlayer: {
    name: 'Sample Player', num: '00', pos: 'SS / RHP', cls: '2028', team: '16U National', bats: 'R', throws: 'R',
    meas: [['60 yard', '6.9'], ['Exit velo', '91'], ['Infield velo', '84'], ['Fastball', '85']],
    about: 'This page is a made-up example. Each high school age Viper gets one like it: measurables from the Rapsodo sessions at the facility, a summer schedule, video links and a coach contact a college recruiter can use.'
  },
  news: [
    { id: 'n-kramer', date: '2026-12-22', tag: 'Honors', title: 'AJ Kramer named PG Tournament 15U Two-Way Player of the Year',
      text: 'AJ put together an outstanding season on both sides of the ball, posting a 0.94 ERA with 46 strikeouts and just 13 walks over 22.1 innings pitched. At the plate he hit .476 with a .641 on-base percentage. We couldn\'t be more proud of AJ and the hard work, dedication and commitment he continues to put into his game.' },
    { id: 'n-olive', date: '2026-12-16', tag: 'Commitment', title: 'Hudson Olive commits to Troy University',
      text: 'Congratulations to Hudson Olive on his commitment to continue his academic and baseball career at Troy University. The next chapter starts now.' },
    { id: 'n-allstate', date: '2026-12-14', tag: 'Invites', title: 'Three Vipers headed to the 2027 North AL Preseason All-State',
      text: 'INF Kolton Bentley (Hazel Green, 2027), RHP Inman Carson (Oneonta, 2027) and 1B Braden Weathers (Hartselle, 2027) have accepted invites from Prep Baseball Alabama. The event is January 3 at Hartselle High School\'s indoor facility.' },
    { id: 'n-lessons', date: '2026-08-01', nodate: true, tag: 'Training', title: 'Registration is open for the 2026/2027 Off Season Lesson Program',
      text: 'Hitting, pitching and catching lessons at the indoor facility, August through February. Open to players from any league or team.', link: ['training.html#signup', 'Sign up for lessons'] }
  ],
  /* Real dates the club has posted. */
  dates: [
    { date: '2027-01-03', title: '2027 North AL Preseason All-State', where: 'Hartselle High School indoor facility', note: 'Kolton Bentley, Inman Carson and Braden Weathers invited', kind: 'Showcase' }
  ],
  seasons: [
    ['August to December', 'Off Season Lesson Program, middle school and high school players'],
    ['August to February', 'Off Season Lesson Program, younger players'],
    ['March to July', 'Spring and summer lessons, and the travel season']
  ],
  /* Made-up weekend to show how a team schedule looks. */
  sampleGames: [
    { date: '2027-03-13', title: 'vs. Sample Opponent', where: 'Sample Park, Field 3', time: '9:00 AM', res: '' },
    { date: '2027-03-13', title: 'vs. Sample Opponent', where: 'Sample Park, Field 1', time: '12:30 PM', res: '' },
    { date: '2027-03-14', title: 'Bracket play', where: 'Sample Park', time: 'Time set Saturday night', res: '' }
  ],
  sampleResults: [['Mar 6', 'Sample Opponent', 'W 7-2'], ['Mar 6', 'Sample Opponent', 'W 4-3'], ['Mar 7', 'Sample Opponent', 'L 1-5']],
  /* Made-up tryout sessions: the club posts its real dates on Facebook. */
  tryouts: [
    { id: 'a', ages: '6U to 9U', date: '2027-07-17', time: '9:00 to 10:30 AM' },
    { id: 'b', ages: '10U to 12U', date: '2027-07-17', time: '11:00 AM to 12:30 PM' },
    { id: 'c', ages: '13U and 14U', date: '2027-07-18', time: '1:00 to 3:00 PM' },
    { id: 'd', ages: '15U to 17U', date: '2027-07-18', time: '3:30 to 5:30 PM' }
  ],
  gallery: [
    ['photos/huddle', 1600, 1066, 'Pregame huddle under the flag'], ['photos/champs-2020', 960, 405, '2020 18U WWBA National Champions'],
    ['photos/night-game', 1600, 1067, 'Night game at LakePoint'], ['photos/young-infielders', 1170, 992, 'Ready position'],
    ['photos/team-line', 1600, 1066, 'Team photo'], ['photos/at-bat', 1600, 1067, 'At bat at LakePoint'],
    ['photos/coach-and-player', 960, 960, 'Coach Ryan Diehl at first base'], ['photos/toyota-field', 563, 490, 'VBA at Toyota Field'],
    ['photos/banners', 1200, 1600, 'Championship banners in the facility'], ['facility/trophy-room', 1400, 1050, 'The trophy room'],
    ['facility/cage-lane', 1400, 1050, 'Cage lane'], ['facility/alumni-wall', 1400, 1023, 'The alumni wall'],
    ['facility/rapsodo', 1080, 1080, 'Rapsodo session'], ['facility/seats-cages', 1400, 1050, 'Inside the facility'],
    ['photos/then-now', 960, 960, 'Then and now']
  ]
};
