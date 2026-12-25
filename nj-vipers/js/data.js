/* North Jersey Vipers sample site: content. Every block names the club page it was read from on December 24, 2026.
   14U and younger: first name and last initial only. Nothing private about any player is in this file. */
window.NJV = {
  club: {
    name: 'North Jersey Vipers', phone: '201-697-9834', email: 'vipersnj1@gmail.com', /* footer and contact page, northjerseyvipers.com */
    den: '37 Rockland Park Ave, Tappan, NY', ig: 'https://www.instagram.com/northjerseyviperssoftball/', fb: 'https://www.facebook.com/nj.vipers.2025/' /* the Facebook icon on the club's own home and contact pages */
  },

  /* Birth years: northjerseyvipers.com/tryouts-seasons, "Levels". Futures birth years: /join-the-2025-26-vipers-2 */
  years: { 2019: 'futures', 2018: 'futures', 2017: 'futures', 2016: '10u', 2015: '12u', 2014: '12u', 2013: '14u', 2012: '14u', 2011: '16u', 2010: '16u', 2009: '18u', 2008: '18u' },

  /* What each level is: Big Picture deck 26/27, "Viper Philosophy", and /join-the-2025-26-vipers-2 */
  levels: {
    futures: { name: 'Futures', born: '2017, 2018 and 2019', teams: ['futures-10u'], say: 'Throw, catch and love the game', about: 'An entry level, part instruction and part competition. The focus is training and development, with pitching and catching introduced early and without stress. The club wants her playing other sports too.' },
    '10u': { name: '10U', born: '2016', teams: ['futures-10u'], say: 'Her first real softball', about: 'Intro to competitive softball. Competitive instruction, with an eye on avoiding burnout.' },
    '12u': { name: '12U', born: '2014 and 2015', teams: ['12u-white', '12u-black'], say: 'The game gets bigger here', about: 'Builds on 10U and plays a little deeper into the summer. First year is tough (read that again). Second year teams will compete in a nationals tournament.' },
    '14u': { name: '14U', born: '2012 and 2013', teams: ['14u-white', '14u-rwb'], say: 'Starts to look like high school', about: 'Starts resembling the higher levels, with more commitment and a first showcase event. This is not a casual commitment. Can include nationals.' },
    '16u': { name: '16U', born: '2010 and 2011', teams: ['16u-germano'], say: 'College coaches start watching', about: 'All high school players. The introduction to college showcase events continues.' },
    '18u': { name: '18U', born: '2008 and 2009', teams: ['18u'], say: 'Showcase softball', about: 'Advanced and showcase driven. Very competitive.' }
  },

  /* Teams, coaches and rosters: the team pages linked from northjerseyvipers.com/teams (updated by the club in September and October 2026) */
  teams: [
    { id: 'futures-10u', level: ['futures', '10u'], name: 'Futures and 10U', short: 'Futures/10U', lead: ['Sheila Serafin Goulding, commissioner'], fall: '', /* /futures */
      roster: [['Leah C.', 11, 'IF, OF'], ['Valentina A.', 20, 'C, IF, OF'], ['Camryn S.', 18, 'IF, OF'], ['Madison V.', 10, 'IF, OF'], ['Peyton S.', 1, 'IF, OF'], ['Hayoung K.', 8, 'IF, OF'], ['Kaitlyn B.', 13, 'IF, OF'], ['Samantha A.', 20, 'IF, OF'], ['Chloe K.', 78, 'IF, OF'], ['Isabella C.', 14, 'IF, OF'], ['Michaela B.', 15, 'IF, OF, P'], ['Olivia V.', 10, 'IF, OF'], ['Zara G.', 7, 'IF, OF'], ['Londyn S.', 20, 'IF, OF, P'], ['Deborah G.', 6, 'IF, OF'], ['Penelope T.', 7, 'IF, OF']] },
    { id: '12u-white', level: ['12u'], name: '12U White', short: '12U White', lead: ['Kevin Vradenburg, head coach', 'James Sutter, assistant', 'James DiCola, assistant'], fall: '', /* /10u-vradenburg */
      roster: [['Alexandra A.', 8, 'IF, OF'], ['Peyton S.', '', 'IF, OF'], ['Reagan S.', 21, 'IF, OF'], ['Jazzlyne M.', '', 'IF, OF'], ['Kylie V.', 45, 'IF, OF, P'], ['Jordana D.', 17, 'IF, OF'], ['Chloe S.', '', 'IF, OF'], ['Shannon M.', 27, 'P, IF, OF'], ['Olivia M.', '', 'IF, OF'], ['Ally P.', 13, 'IF, OF'], ['Cece R.', 9, 'IF, OF'], ['Kalye L.', '', 'IF, OF'], ['Ellie P.', 11, 'IF, OF'], ['Leann S.', '', 'IF, OF'], ['Elle C.', '', 'IF, OF']] },
    { id: '12u-black', level: ['12u'], name: '12U Black', short: '12U Black', lead: ['Gabriella Ramundo, head coach', 'Rob Brinkman, assistant', 'Raegen Germano, assistant', 'Lou Joglar, assistant'], fall: 'Parkway League doubleheaders on fall weekends.', /* /12u-ramundo */
      roster: [['Charlotte B.', 33, 'SS, C'], ['Daniela D.', 17, 'IF, OF'], ['Austen D.', 84, 'C, 3B'], ['Jordana N.', 70, '1B, OF, P'], ['Naavia J.', 29, 'C, 1B'], ['Emily M.', 14, 'P, 1B'], ['Adrianna "AJ" D.', 10, 'IF, OF'], ['Scarlett G.', 99, '1B, P'], ['Cora M.', 7, '2B, OF'], ['Olivia M.', 15, 'OF, 3B'], ['Helen U.', 4, 'OF'], ['Willa B.', 25, 'OF'], ['Catherine B.', 19, 'OF, 3B']] },
    { id: '14u-white', level: ['14u'], name: '14U White', short: '14U White', lead: ['Brianna Schryver, head coach', 'Joe Perrone, assistant', 'Ray Ortiz, assistant'], fall: '', /* /12u-white */
      roster: [['Carson M.', 28, 'CF, SS'], ['JoJo P.', 22, 'C, OF'], ['Olive S.', '00', '2B, P'], ['Abbey R.', 24, '1B, OF'], ['Hailey B.', 14, '2B, P, OF'], ['Lucy D.', 2, 'SS, OF'], ['Ariana R.', 8, 'OF, P'], ['Sofia O.', 23, 'P, C, OF'], ['Brooke A.', 17, '2B, OF'], ['Emily P.', 19, '3B, OF'], ['Emma L.', 7, '3B, OF'], ['Catalina A.', 17, 'UT'], ['Daniela J.', 26, '1B'], ['Chloe F.', 22, 'P, 1B']] },
    { id: '14u-rwb', level: ['14u'], name: '14U RWB', short: '14U RWB', lead: ['Mikalya Reimer, head coach', 'Sam Campos, assistant', 'Sophia Coleman, assistant'], fall: 'Jefferson League in the fall.', /* /12u-black-villanueva */
      roster: [['Ava K.', 8, 'IF, OF'], ['Ava R.', 8, 'OF, 2B'], ['Demi L.', 20, 'OF, 1B'], ['Devon S.', 1, 'IF, P'], ['Ellen D.', 7, 'C, OF'], ['Emily S.', 16, 'OF, SS'], ['Emma N.', 37, 'IF, OF'], ['Gia S.', 23, 'P, OF'], ['Lauren M.', '', 'IF, OF'], ['Olivia M.', '', 'IF, OF'], ['Rebecca L.', 12, 'IF, OF, P'], ['Vita C.', 13, 'IF, P, OF']] },
    { id: '16u-germano', level: ['16u'], name: '16U Germano', short: '16U Germano', lead: ['Lindsey Germano, head coach', 'Nick Squitieri, assistant', 'Bob Germano, assistant'], fall: 'College showcases in the fall and summer.', players: true },
    { id: '18u', level: ['18u'], name: '18U', short: '18U', lead: ['Greg Schanck, head coach', 'Frank Mariconti, head coach', 'Steve Olshalsky, associate head coach', 'Dino Eliopoulos, associate head coach', 'Steve Lappetito, assistant'], fall: 'Philly RBI Showcase, TNT, New England\'s Finest and Rising Sun.', players: true }
  ],

  /* High school age players. Name, number, position, school: /14-16u-germano and /16-18u. Class year: the club's own SportsRecruits page. */
  players: [
    ['ella-couch', 'Ella Couch', 2, 'OF', '2B', 2029, 'Northern Valley Demarest', '16u-germano'],
    ['nat-medel', 'Nat Medel', 8, 'OF', '2B, P, SS', 2029, 'River Dell', '16u-germano'],
    ['abigail-swanson', 'Abigail Swanson', 5, 'P, 1B', '', 2029, 'Albertus Magnus', '16u-germano'],
    ['julianna-dangelis', 'Julianna D\'Angelis', 7, '2B, OF', '', 2029, 'Northern Valley Old Tappan', '16u-germano'],
    ['riley-fletcher', 'Riley Fletcher', 39, 'SS', '', 2029, 'Dumont', '16u-germano'],
    ['brianna-depalo', 'Brianna DePalo', 17, '3B', '1B', 2029, 'Cresskill', '16u-germano'],
    ['julia-furnari', 'Julia Furnari', 11, 'C, 1B', '', 2029, 'North Rockland', '16u-germano'],
    ['blake-kelly', 'Blake Kelly', 12, 'P, 1B', '', 2029, 'Ridgewood', '16u-germano'],
    ['naya-kratz', 'Naya Kratz', 3, 'OF', '', 2029, 'Nyack', '16u-germano'],
    ['madison-squitieri', 'Madison Squitieri', 15, 'C', '1B', 2029, 'Clarkstown North', '16u-germano'],
    ['mya-salle', 'Mya Salle', 23, 'OF, P', '', 2029, 'Pearl River', '16u-germano'],
    ['chloe-park', 'Chloe Park', 4, 'OF, P', '', 2029, 'Fort Lee', '16u-germano'],
    ['juliet-fisher', 'Juliet Fisher', 9, 'C, IF, OF', '', 2027, 'Immaculate Heart Academy', '18u'],
    ['emma-hartwig', 'Emma Hartwig', 8, 'IF, OF', '', 2027, 'Cornwall Central', '18u'],
    ['julianna-olshalsky', 'Julianna Olshalsky', 15, 'IF, OF, C', '', 2027, 'Ramsey', '18u'],
    ['sophia-mariconti', 'Sophia Mariconti', 15, 'IF, OF', '2B, SS, 3B', 2028, 'Westwood', '18u'],
    ['lillian-schanck', 'Lillian Schanck', 2, '1B, P', 'OF', 2028, 'Northern Valley Old Tappan', '18u'],
    ['giada-maharaj', 'Giada Maharaj', 31, 'IF, OF', '2B', 2028, 'Northern Valley Old Tappan', '18u'],
    ['ava-novembre', 'Ava Novembre', 7, 'IF, OF', '1B', 2028, 'Northern Valley Old Tappan', '18u'],
    ['mia-eliopoulos', 'Mia Eliopoulos', 5, 'IF, OF, P', '1B', 2028, 'Bergen Tech', '18u'],
    ['riley-lappetito', 'Riley Lappetito', 55, 'P, OF', '', 2028, 'Clarkstown South', '18u'],
    ['kristina-celenza', 'Kristina Celenza', 3, 'IF, OF', '2B, SS', 2028, '', '18u'],
    ['reagan-fliegel', 'Reagan Fliegel', 37, 'C', 'UTL', 2028, 'Northern Highlands', '18u'],
    ['lilly-berkowitz', 'Lilly Berkowitz', 13, 'IF, OF, P', 'SS, 2B', 2029, 'Pascack Valley', '18u'],
    ['mackenzie-mullin', 'Mackenzie Mullin', 11, 'OF, 1B', 'UTL', 2030, 'Waldwick', '18u'],
    ['birdie-roiz', 'Birdie Roiz', 55, 'C', 'OF', 2030, 'Ridgewood', '18u']
  ],

  /* Raegen's record: the club's Open Pitching flyer, Big Picture deck page 29. */
  /* Coaches: bios on northjerseyvipers.com/team/..., roles as printed on this season's team pages. Commissioners: slide 3 of the 2026/27 Big Picture deck, uploaded September 2026.
     The club's coaches page still prints an older commissioner title for Jerry Mercadante, so no title is shown for him. Season counts in the bios are undated and are left out. */
  coaches: [
    { id: 'bob-germano', name: 'Bob Germano', role: 'Founder and owner. Assistant, 16U', bio: 'Coaching competitive fastpitch for over 20 years, with USSSA New Jersey state championships at both 12U and 16U. First team all state at Park Ridge, where he is in the school Hall of Fame, then Seton Hall. Played men\'s fastpitch for more than 25 years.' },
    { id: 'sheila-serafin-goulding', name: 'Sheila Serafin Goulding', role: 'Commissioner, Futures through 12U', bio: 'Educator and high school coach. Has coached every Viper level, from Futures up through 18U Premier.' },
    { id: 'lindsey-germano', name: 'Lindsey Germano', role: 'Head coach, 16U Germano', viper: 'Vipers class of 2018', line: 'A 16U state champion as a Viper.', bio: 'Part of the founding Vipers class, "The Filthy Few." A 16U state champion as a Viper and first team all county at Old Tappan. Seton Hall graduate, elementary school teacher.' },
    { id: 'gabriella-ramundo', name: 'Gabriella Ramundo', role: 'Head coach, 12U Black', viper: 'Founding Viper', line: 'On the first Vipers team.', bio: 'On the first Vipers team. Won a state sectional title in 2017 and the Bergen County championship in 2019 at Old Tappan. Four years at High Point University, captain in 2022-23.' },
    { id: 'raegen-germano', name: 'Raegen Germano', role: 'Assistant coach, 12U Black', viper: 'Viper from the start', line: 'Runs Open Pitching at the Den.', bio: 'Holds the strikeout record at Old Tappan, won a Bergen County title and struck out more than 400 college hitters at Roger Williams, where she is a four time all conference pitcher. Runs Open Pitching at the Den.' },
    { id: 'regan-lynch', name: 'Regan Lynch', role: 'Assistant coach', viper: 'Viper for three years', line: 'Played on the 14U to 18U teams.', bio: 'Played on the 14U to 18U teams and earned all league honors pitching for Leonia High School. Student at Montclair State.' },
    /* Sam Campos: assistant on this season's 14U RWB page; listed with the Viper college players in the club's Alumni Town Hall post of Jan 5, 2024 and its Nov 2, 2022 post (northjerseyvipers.teamsnapsites.com) */
    { id: 'sam-campos', name: 'Sam Campos', role: 'Assistant coach, 14U RWB', viper: 'Viper alumna', line: 'Went on to William Paterson.', bio: 'Played for the Vipers, then went on to William Paterson. One of the college players at the club\'s Alumni Town Hall in December 2023.' },
    { id: 'kevin-vradenburg', name: 'Kevin Vradenburg', role: 'Head coach, 12U White', bio: 'Started with Futures in 2024 and was instrumental in building that level. Ran the summer Renegades 10U program in 2025.' },
    { id: 'brianna-schryver', name: 'Brianna Schryver', role: 'Head coach, 14U White', bio: 'Four year starter and two year captain at St. Thomas Aquinas College, with more than 120 career hits and a place on the school\'s All Decade Team for the 2000s. Teacher in Tenafly.' },
    { id: 'greg-schanck', name: 'Greg Schanck', role: 'Head coach, 18U', bio: 'All time RBI leader at Oneonta State, where he was player of the year twice and all conference four times.' },
    { id: 'frank-mariconti', name: 'Frank Mariconti', role: 'Head coach, 18U. Commissioner, 14U to 18U, and recruiting', bio: 'All state at Saint Joseph Regional and a scholarship player at Dominican College, where he played in the 1996 College World Series. More than 9 years coaching girls softball.' },
    { id: 'steve-olshalsky', name: 'Steve Olshalsky', role: 'Associate head coach, 18U', bio: 'High school principal, played baseball at William Paterson and coached softball at the college level. Sits on the club\'s senior advisory board.' },
    { id: 'dino-eliopoulos', name: 'Dino Eliopoulos', role: 'Associate head coach, 18U', bio: 'Athletic director at Ridgefield Park High School. Won several softball league titles with Midland Park.' },
    { id: 'nick-squitieri', name: 'Nick Squitieri', role: 'Assistant coach, 16U Germano', bio: 'Played baseball and hockey at Clarkstown North and hockey at Fordham. Still plays men\'s league softball.' },
    { id: 'ray-ortiz', name: 'Ray Ortiz', role: 'Assistant coach, 14U White', bio: 'Led the 12s through the Bridgewater bracket to a season ending championship.' },
    { id: 'rob-brinkman', name: 'Rob Brinkman', role: 'Assistant coach, 12U Black', bio: 'Fifteen years coaching rec, travel and club softball. Seton Hall graduate.' },
    { id: 'joe-perrone', name: 'Joe Perrone', role: 'Assistant coach, 14U White', bio: 'Grew up in a baseball family and is a regular on his town\'s softball fields.' },
    { id: 'james-dicola', name: 'James DiCola', role: 'Assistant coach, 12U White', bio: 'A long history in the Northern Valley: high school ball, men\'s softball and now baseball.' }
  ],
  staffOnly: ['Mikalya Reimer, head coach, 14U RWB', 'Sophia Coleman, assistant, 14U RWB', 'James Sutter, assistant, 12U White', 'Lou Joglar, assistant, 12U Black', 'Steve Lappetito, assistant, 18U', 'Rachel Schanck, 18U staff', 'Jerry Mercadante, who has coached Vipers from 12U through 18U Premier'],

  /* Alumni. Savannah Ring: club home page, club post of Feb 7, 2022 (northjerseyvipers.teamsnapsites.com) and her UConn roster page. Others: coach bios on the club site. */
  alumni: [
    ['Savannah Ring', 'UConn', '2022', 'A Viper from age 9. North Jersey Player of the Year in 2021, New Jersey Hitter of the Year with a .570 average and 14 home runs, and MaxPreps\' pick as the best player in the state.'],
    ['Raegen Germano', 'Roger Williams', '2022', 'Four time all conference pitcher with more than 400 college strikeouts. Coaches 12U Black.'],
    ['Gabriella Ramundo', 'High Point', '2019', 'Four years of softball at High Point, captain in 2022-23 and a conference player of the week. Head coach of 12U Black.'],
    ['Emma Mercadante', 'Immaculata', '2021', 'Pitched at Immaculata. Her sister Leah was a Viper too, class of 2018.'],
    ['Lindsey Germano', 'Seton Hall', '2018', '16U state champion as a Viper, Seton Hall class of 2022. Head coach of 16U Germano.'],
    ['Regan Lynch', 'Montclair State', '', 'All league pitcher at Leonia. Back with the Vipers as a coach.'],
    ['Kacey Olshalsky', 'South Carolina', '2024', 'Vipers class of 2024.']
  ],
  /* 2021 honors: club post of July 6, 2021 */
  honors21: [['First team All Bergen', ['McKenna Lont, Ramapo', 'Savannah Ring, Ramapo', 'Cara Kochakian, Immaculate Heart', 'Raegen Germano, Old Tappan']], ['First team All Rockland', ['Julz Koch']], ['Second team All Bergen', ['Savannah Nowak, Ramapo', 'Olivia Cataldo, Old Tappan']], ['Third team All Bergen', ['Olivia Jarvis, Ramsey', 'Ysabellah Otero, New Milford']]],
  /* Colleges: the logo wall at northjerseyvipers.com/alumni shows 41 school logos (14, 12 and 15 on its three images). Listed here: logos that carry the school's name, plus five the club's own posts name:
     William Paterson, Cortland, Fairfield, Sacred Heart (club team) in the Jan 5, 2024 Town Hall post, Curry in the Feb 1, 2022 commitments post. */
  colleges: ['Baruch', 'Bates', 'Bloomfield', 'Bucknell', 'Cortland', 'Curry', 'Dartmouth', 'Emerson', 'Fairfield', 'Franklin & Marshall', 'Georgian Court', 'High Point', 'Hunter', 'Immaculata', 'Lafayette', 'Lancaster Bible', 'Methodist', 'Middlebury', 'NJCU', 'NJIT', 'Pace', 'Ramapo', 'Rider', 'Rochester', 'Roger Williams', 'Rowan', 'Rutgers Newark', 'Sacred Heart', 'Scranton', 'South Carolina', 'St. Thomas Aquinas', 'Stonehill', 'UConn', 'UMass Dartmouth', 'University of Chicago', 'Western Connecticut', 'Widener', 'William Paterson'],

  /* Towns: the hometown lines on the five 14U and younger team pages, counted by town, never by player */
  towns: [
    ['Hawthorne', 'NJ', 40.949, -74.154, ['futures-10u']], ['Northvale', 'NJ', 41.007, -73.949, ['futures-10u']], ['Montvale', 'NJ', 41.047, -74.023, ['futures-10u', '12u-black', '14u-white']], ['River Vale', 'NJ', 40.995, -74.012, ['futures-10u', '12u-white']],
    ['Oakland', 'NJ', 41.013, -74.264, ['futures-10u', '12u-white']], ['Washington Township', 'NJ', 40.989, -74.065, ['futures-10u', '12u-black', '14u-white']], ['Closter', 'NJ', 40.973, -73.961, ['futures-10u']], ['Old Tappan', 'NJ', 41.011, -73.991, ['futures-10u', '12u-white', '14u-white', '14u-rwb']],
    ['Rutherford', 'NJ', 40.827, -74.107, ['futures-10u', '12u-white']], ['Clifton', 'NJ', 40.858, -74.164, ['futures-10u']], ['Franklin Lakes', 'NJ', 41.017, -74.206, ['12u-white']], ['Westwood', 'NJ', 40.991, -74.033, ['12u-white', '14u-white']],
    ['Mahwah', 'NJ', 41.089, -74.144, ['12u-white']], ['Upper Saddle River', 'NJ', 41.059, -74.099, ['12u-white']], ['Ridgewood', 'NJ', 40.979, -74.117, ['12u-black', '14u-white']], ['Hillsdale', 'NJ', 41.003, -74.040, ['12u-black']],
    ['New Milford', 'NJ', 40.935, -74.019, ['12u-black']], ['Park Ridge', 'NJ', 41.038, -74.041, ['12u-black', '14u-white', '14u-rwb']], ['River Edge', 'NJ', 40.929, -74.040, ['12u-black']], ['Fort Lee', 'NJ', 40.851, -73.970, ['14u-white', '14u-rwb']],
    ['Pearl River', 'NY', 41.059, -74.022, ['12u-white', '12u-black']], ['New City', 'NY', 41.148, -73.989, ['12u-white', '12u-black']], ['Nyack', 'NY', 41.091, -73.918, ['12u-black']], ['Orangeburg', 'NY', 41.046, -73.950, ['12u-black']], ['Congers', 'NY', 41.151, -73.945, ['14u-white']], ['Warwick', 'NY', 41.256, -74.360, ['14u-white']]
  ],

  /* The year: northjerseyvipers.com/tryouts-seasons ("Viper Philosophy For Seasons") and the Big Picture deck ("Conversations We Have") */
  months: [
    ['Sep', 'September', 'Fall season', ['One practice a week and/or a weekend event', 'New teammates, new coaches, new plays', 'Medium schedule, more casual'], 'We love this place!'],
    ['Oct', 'October', 'Fall season', ['Scrimmages, fall league, one and two day tournaments', 'Showcases for the high school teams', 'Fall sports are fine. Work it out with her coach'], ''],
    ['Nov', 'November', 'Moving inside', ['Fall season wraps up around November 15', 'Superdome workouts, pitching and open hitting begin', 'Alumni open house and the annual fundraiser'], ''],
    ['Dec', 'December', 'Light by design', ['November and December are kept light on purpose', 'Superdome weekends continue', 'A holiday event to close out the fall'], ''],
    ['Jan', 'January', 'Winter starts in earnest', ['Around January 2, two practices a week', 'Weekly Superdome workouts for the whole club', 'Extra Den time, first come first served'], ''],
    ['Feb', 'February', 'Cabin fever', ['Superdome, Den, pitching, catching and clinics', 'Teams may play one indoor event to measure the work'], 'There are not going to be enough innings! I am nervous we won\'t play enough.'],
    ['Mar', 'March', 'Heading outside', ['Winter ends around March 15', 'High school players leave for their school teams'], 'Why can\'t I get more playing time at this position? Oh, by the way, we are away on vacation the next two weeks.'],
    ['Apr', 'April', 'Everything starts at once', ['Rec, town travel and middle school ball all begin', 'Practices week by week, as fields allow'], ''],
    ['May', 'May', 'Tournaments', ['About seven tournaments is the norm for spring and summer', 'High school players start coming back after Memorial Day'], 'I have a game with my other team and can only make the first two games.'],
    ['Jun', 'June', 'Summer season', ['Futures and 10U finish up', 'High school teams start their summer', 'Tryouts for next season begin'], 'We want to practice more, but I have to make my rec games, town travel practices and lessons.'],
    ['Jul', 'July', 'Full speed', ['High school teams play two or three 3 day showcases', '12U and 14U may play nationals', 'Season ends near the end of the month'], 'We are playing all the time, and we are exhausted.'],
    ['Aug', 'August', 'Repeat', ['Tryouts and team selections finish early in the month', 'Practices begin late August'], 'When do we start again? We can\'t wait!']
  ],

  /* Showcases: event list on the club's SportsRecruits page. League and winter lines: team pages and /tryouts-seasons */
  events: [
    ['2027-01-02', '2027-01-02', 'Winter training starts in earnest', 'Viper Den and Waldwick Superdome', 'All teams', 'next', 'Around Jan 2'] /* the club prints "+/- Jan 2nd" */,
    ['2026-11-14', '2026-11-14', 'Back to the 80s fundraiser night', 'Westwood, NJ', 'Whole club', 'past'],
    ['2026-10-24', '2026-10-25', 'TNT Showcase', 'Quakertown, PA', 'High school teams', 'past'],
    ['2026-10-17', '2026-10-19', 'New England\'s Finest', 'Bridgewater, MA', 'High school teams', 'past'],
    ['2026-10-10', '2026-10-11', 'NJ Fall Classic', 'Great Meadows, NJ', 'High school teams', 'past'],
    ['2026-10-07', '2026-10-08', 'Kraze Showcase', 'Carteret, NJ', 'High school teams', 'past'],
    ['2026-07-17', '2026-07-19', 'Northern Exposure Showcase', 'Meriden, CT', 'High school teams', 'past'],
    ['2026-06-27', '2026-06-28', 'Monroe Thunder Summer Classic', 'Monroe, NJ', 'High school teams', 'past'],
    ['2026-06-26', '2026-06-26', 'Phillies UYA Showcase', 'Philadelphia, PA', 'High school teams', 'past'],
    ['2025-11-21', '2025-11-23', 'TNT Sunrise Classic', 'Plantation, FL', 'High school teams', 'past'],
    ['2025-10-25', '2025-10-26', 'TNT Showcase', 'Quakertown, PA', 'High school teams', 'past'],
    ['2025-10-18', '2025-10-19', 'New England\'s Finest Showcase', 'Bridgewater, MA', 'High school teams', 'past'],
    ['2025-09-20', '2025-09-20', 'Immaculata Showcase', 'Immaculata, PA', 'High school teams', 'past'],
    ['2025-07-11', '2025-07-13', 'Northern Exposure Showcase', 'Meriden, CT', 'High school teams', 'past']
  ],

  /* Timeline: "Viper Timeline" slide in the Big Picture deck, /wp-content/uploads/2026/09/vipersbigpicture2627.pdf.
     Not on that slide: the 27-2 record (Northern Valley Sports article the club posted March 2, 2022), Liz Germano naming the club (Meet The Owner page), Savannah Ring (club post of Feb 7, 2022). */
  timeline: [
    ['2010/11', 'It starts', 'The founding players and coaches meet.'],
    ['2011/12', 'First Vipers team', 'Liz Germano picks the name. That first team finishes 27-2.'],
    ['2013/14', '14U Vipers Black', 'The Renegades, the summer program where nobody gets cut, starts too.'],
    ['2014/15', 'The Den opens', 'A six month lease in Tappan, enough room for five teams and one winter.'],
    ['2015/16', '16U state champions', 'USSSA New Jersey. Now seven teams, and the Den goes full time.'],
    ['2016/17', '12U state champions', 'National finals, an eighth team, and the first Vipers graduate.'],
    ['2017/18', '12U state champions again', 'The first two all county players.'],
    ['2018/19', 'SportsRecruits comes on board', 'For the girls who want to play in college.'],
    ['2019/20', 'First 18U Premier team', 'The Den moves to number 37.'],
    ['2020/21', 'Five first team all county', 'Savannah Ring, a Viper since she was 9, is North Jersey Player of the Year in 2021.'],
    ['2021/22', 'Four more first team all county', 'Nine teams, 8U to 18U, plus three Renegades teams.'],
    ['2022/23', 'Indoor high school league', 'Three Renegades teams again, too.'],
    ['2023/24', 'The Superdome', 'Winter workouts move into Waldwick. The Den expands.'],
    ['2024/25', 'Nationals champs', 'The Pit opens and the club brings in its own pitching coach.'],
    ['2026/27', 'Today', 'Futures through 18U, with more space, more staff and more +1.']
  ],

  /* +1: /tryouts-seasons ("Offerings") and /facility-rentals */
  plus: [
    { id: 'hitting', name: 'Open Hitting', when: 'Mondays, through mid March', cost: 20, unit: 'a week', who: 'All ages', short: 'At least 100 swings a session. Mondays, $20.', text: 'At least 100 swings a session with the senior staff. Come every week or when you can.' },
    { id: 'pitching', name: 'Open Pitching', when: 'All winter', cost: 0, unit: 'included', who: '10U and up', short: 'All winter, 10U and up. Bring your own catcher.', text: 'More than 25 hours of pitching time and sessions last season. Bring your own catcher.' },
    { id: 'catching', name: 'Catching Sessions', when: 'Winter', cost: 0, unit: 'included', who: '10U and up', short: 'Run by professional catchers last season.', text: 'Seven sessions, 14 hours, run by professional catchers last season. Coming back this year.' },
    { id: 'dome', name: 'Superdome Workouts', when: 'Weekends, mid November to mid March', cost: 0, unit: 'included', who: '10U to 18U, Futures at selected sessions', short: 'Two hours on weekends, November to March.', text: 'Two hour club workouts at the Waldwick Superdome. First hour 10U and 12U, second hour 14U and up.' },
    { id: 'clinics', name: '+1 Clinics', when: 'Through the year', cost: 0, unit: 'included', who: 'All teams', short: 'Outfield, infield, baserunning, pitchers\' fielding.', text: 'Outfield, infield, baserunning and pitchers\' fielding practice, announced in the weekly email.' }
  ],

  /* The Den: Big Picture deck, "Indoor Facility" */
  den: [['December 2014', 'Opens on a six month lease, enough for five teams and one winter'], ['May 2015', 'Becomes full time'], ['Winter 2016', 'A third net goes up'], ['Fall 2016', 'More space, new turf, better lights'], ['Spring 2020', 'Moves to number 37'], ['Summer 2024', 'More space again: The Pit opens'], ['2025', 'Green space added for outdoor bullpens']],

  /* Parent notes: northjerseyvipers.com/testimonials. Numbers are the club's own. */
  notes: [
    ['', 'I will stand up and swear in open court that the Viper organization has made all the difference in my daughter\'s softball life. You make the kids want to play the game and want to play it well.', 'James C., Viper parent', 'family'],
    [8, 'I wanted to tell you that my daughter loves the team and the organization. She made me order a bunch of stuff from the team store tonight!', 'October 2024', 'family'],
    [71, 'We do what we say. Commitment to player development. Just win baby!', '2023/24', 'coaching'],
    [70, 'The amount of practice time and extra practice reps you provide are awesome and really help in development.', '2023/24', 'training'],
    [69, 'We appreciate all the clinics that have been offered this season. I wish we had time to do them all.', '2023/24', 'training'],
    [68, 'Everything.', '2023/24', 'family'],
    [61, 'Camaraderie of the girls is phenomenal. I also like the fact that the tournaments are not too far away.', '2023/24', 'family'],
    [60, 'I think it\'s fantastic that Bobby leads by example and rolls his sleeves up. With most other organizations, you don\'t see this.', '2023/24', 'coaching'],
    [55, 'One of the things that had scared us away from club experience was rigidity in schedule and backlash against conflicts. I think the Vipers get it.', '2023/24', 'schedule'],
    [52, 'I believe my daughter is learning the game the correct way while also taking pride in the organization she plays for.', '2022/23', 'coaching'],
    [50, 'I am very happy with all the opportunity to train. There was probably an opportunity to train 5 of 7 days per week.', '2022/23', 'training'],
    [44, 'Surprising to me is that you exceeded my expectations. You set the bar high and have exceeded it!!!', '2022/23', 'family'],
    [35, 'I like the support from top to bottom. No matter which coach comes to help at any level, they all invest in the kids.', '2022/23', 'coaching'],
    [26, 'You guys know a lot of stuff about softball and you teach it to the girls in a way that they can understand and remember.', '2022/23', 'coaching'],
    [23, 'Having the calendars for games and practices set well in advance helps ensure we can make use of all the opportunities.', '2022/23', 'schedule'],
    [15, 'I came away feeling so validated and inspired in our decision to become part of a Viper Family. The ROI we get all around is truly unparalleled!', 'January 2025', 'family'],
    [10, 'It\'s about them playing a game they love. Learning to be part of a team, learning the game the right way and most importantly making life long memories and great friends.', '', 'family'],
    [7, 'She loves the coaches and everything else the program encompasses. As a dad that\'s all I can ask for.', '', 'family']
  ],

  /* House rules: Big Picture deck, "Non-Negotiables", "Who are you" and "We Support Multi-Sport Athletes" */
  rules: [
    ['Coaches coach, players play, parents cheer', 'Parents stay out of the dugout unless a player is badly hurt.'],
    ['The 48 hour rule', 'No talk about lineups, positions or game decisions until 48 hours after the game. From 12U up, the player is part of the conversation.'],
    ['Run hard to first', 'Full speed on every ground ball, and hustle on and off the field.'],
    ['Mistakes happen', 'Errors, bad calls, strikeouts, rough innings. Own your play and move on. Never blame a teammate.'],
    ['Tell her coach early', 'If she has to miss, mark it in the app. From 12U up she contacts the coach herself.'],
    ['Play other sports', 'Soccer, field hockey or volleyball in the fall. Track, hockey or basketball in the winter. In spring and summer the Vipers come first.']
  ],

  /* Uniform pack: northjerseyvipers.com/uniform-package and /tryouts-seasons ("in the $350-400 range") */
  uniform: { Jerseys: ['Vipers USA jersey', 'Black sleeveless', 'Pinstripe', 'Cancer awareness jersey, proceeds donated to research'], Pants: ['Black', 'White', 'Pinstripe'], Socks: ['Black', 'Blue', 'Red', 'Lime', 'Pink'], Belts: ['Black', 'Blue', 'Lime', 'Pink'], Gear: ['Black helmet', 'Bat bag'] }
};

/* Photos. Every one is from northjerseyvipers.com, the club's Big Picture deck, or its Facebook page. [file, width, height, alt, caption] */
(function (D) {
  D.playerPics = {}; D.players.forEach(function (p) { D.playerPics[p[0]] = '50% 25%'; });
  delete D.playerPics['mia-eliopoulos']; delete D.playerPics['reagan-fliegel']; /* no photo on the club's own page */
  D.fullPics = ['giada-maharaj', 'sophia-mariconti', 'lillian-schanck', 'juliet-fisher'];
  D.coachPics = { 'bob-germano': '50% 15%', 'lindsey-germano': '50% 15%', 'sheila-serafin-goulding': '60% 10%', 'kevin-vradenburg': '50% 0', 'brianna-schryver': '50% 10%', 'nick-squitieri': '50% 0', 'dino-eliopoulos': '50% 10%', 'james-dicola': '50% 20%', 'steve-olshalsky': '50% 0' }; /* Greg Schanck and Frank Mariconti: the only photos on the club's page are in other teams' playing uniforms, so initials */
  D.teamPics = {
    'futures-10u': ['teams/futures.webp', 470, 288, 'Four young Vipers in club shirts smiling on the bench', 'Futures, fall 2025.'],
    '12u-white': ['pics/12u-white-pink.webp', 940, 678, 'The team in pink Vipers shirts with their coaches', 'In cancer awareness pink, fall 2025.'],
    '12u-black': ['teams/12u-black.webp', 768, 576, 'The 12U Black team in pinstripes on the infield at night', '12U Black, fall 2026.'],
    '14u-white': ['teams/14u-white.webp', 1024, 768, 'The 14U White team dressed as umpires with fake mustaches', '14U White, taking over for the umpires. September 2026.'],
    '14u-rwb': ['teams/14u-rwb.webp', 1024, 885, 'The 14U RWB team behind the backstop', '14U RWB, September 2026.'],
    '16u-germano': ['pics/linds-den.webp', 650, 482, 'Coach Lindsey Germano taking a selfie with her team inside the Viper Den', 'Coach Lindsey and the team in the Viper Den, fall 2025.'],
    '18u': ['teams/18u-1200.webp', 1200, 752, 'The 18U Vipers in pinstripes on a dark infield', '18U media day, 2025/26 season.']
  };
  D.teamMore = { '12u-black': ['pics/12u-black-coaches.webp', 768, 576, 'The 12U Black team with its coaches', 'With the coaches.'], 'futures-10u': ['pics/huddle.webp', 480, 440, 'Young Vipers with hands up in a team huddle', 'Hands in.'] };
  D.founding = ['pics/founding.webp', 640, 460, 'Vipers players stacked in a human pyramid on a turf field', 'The founding team.'];
  D.first10 = ['pics/first-10u.webp', 526, 376, 'The first 10U Vipers team holding trophies', 'The first 10U team. Five of them finished as Vipers.'];
  D.every = [['pics/everywhere-1.webp', 620, 307, 'Nearly forty Vipers in three rows, each in her own high school uniform, behind a Vipers banner', 'High school Vipers, each in her own school uniform.'], ['pics/everywhere-2.webp', 609, 308, 'Vipers in three rows wearing different high school uniforms under a Vipers banner', 'Another year, the same idea.']];
  D.denPic = ['pics/14u-den.webp', 900, 1216, 'Six Vipers, four in batting helmets, inside the Viper Den', 'Inside the Viper Den, September 2026.'];
  D.denMore = [['pics/den-banner.webp', 330, 217, 'Vipers banner over the cages reading It is All or Nothing', 'The sign over the cages.'], ['pics/pit.webp', 330, 217, 'A new training room painted black, white and lime', 'The Pit.']];
  D.hitPic = D.teamPics['16u-germano'];
  D.homePic = ['pics/12u-black-coaches.webp', 768, 576, 'The 12U Black team in pinstripes with its coaches on the infield', '12U Black and its coaches, fall 2026. Two of them were Vipers first.'];
  D.domePic = ['pics/dome.webp', 562, 438, 'Green turf under the white roof of the Waldwick Superdome', ''];
  D.tryPic = ['pics/huddle.webp', 480, 440, 'Young Vipers with hands up in a team huddle', 'Hands in, younger Vipers.'];
  D.bobPic = ['pics/bob-cake.webp', 470, 684, 'Bob Germano holding a cake that says Viper', 'Bob, with cake.'];
  D.schPic = ['pics/bob.webp', 822, 684, 'Bob Germano with a bat on his shoulder', 'Bob Germano, director of the scholarship.'];
  D.uniPic = ['pics/uniforms.webp', 1024, 536, 'The full Vipers uniform pack', 'The pack, from the club\'s uniform page. Numbers only on the back, and her graduation year on the sleeve.'];
  D.gallery = [
    D.teamPics['18u'].concat('now'), D.teamPics['12u-black'].concat('now'), D.teamPics['14u-white'].concat('now'), D.teamPics['14u-rwb'].concat('now'), D.denPic.concat('now'), D.teamPics['16u-germano'].concat('now'), D.teamPics['12u-white'].concat('now'), D.teamPics['futures-10u'].concat('now'),
    ['pics/bri-team.webp', 549, 414, 'A Vipers team in white jerseys kneeling and standing on the infield', 'Coach Brianna\'s team in the white jerseys, posted July 2025.', 'then'],
    D.founding.concat('then'), D.first10.concat('then'), D.every[0].concat('then'), D.every[1].concat('then'),
    ['pics/premier-2021.webp', 648, 882, 'The 18U Premier team crowding into a selfie', '18U Premier, 2021.', 'then'],
    ['pics/team-12u-white.webp', 1160, 808, 'The 2020 12U White team in two rows', '12U White, February 2020, playing up in a 14U tournament in Danbury.', 'then'],
    ['pics/team-10u-bats.webp', 1066, 778, 'The 2020 10U team posed with bats', '10U, February 2020.', 'then'],
    ['pics/team-2005-danbury.webp', 1160, 685, 'The Vipers 2005 team after a win', 'Vipers 2005 after a win in Danbury, February 2020.', 'then']
  ];
  /* News: dates from the club's flyers in the Big Picture deck, /fundraiser-event-page-2025, SportsRecruits and team pages */
  D.news = [
    ['November 14, 2026', 'Back to the 80s in Westwood', 'The annual fundraiser went back to the 80s, with music, dancing, a buffet and raffles. Every dollar of proceeds goes to indoor training, events, coaches and equipment.', 'scholarship.html#party', 'About the fundraiser', null],
    ['October 2026', 'Four showcases in one month', 'The high school teams were at the Kraze Showcase, the NJ Fall Classic, New England\'s Finest and the TNT Showcase, in three states.', 'season.html#events', 'The full list', null],
    ['September 25, 2026', 'Open Pitching with Raegen Germano', 'The Den opened up for pitchers from 10U on up, with Raegen running it. She was a Viper from the start and went on to strike out more than 400 college hitters at Roger Williams.', 'training.html', 'Winter training', null],
    ['September 2026', 'New rosters are up', 'Seven teams, Futures through 18U, with new faces from New City to Rutherford.', 'teams.html', 'Find a team', ['teams/14u-rwb.webp', 1024, 885, 'The 14U RWB team behind the backstop', '']],
    ['February 7, 2022', 'New Jersey gets a Ring', 'MaxPreps names the best high school softball player in every state. For New Jersey it is Savannah Ring, a Viper since she was 9 and headed to UConn.', 'alumni.html', 'More about Vipers alumni', null]
  ];
})(window.NJV);
