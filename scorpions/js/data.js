/* Scorpions Baseball sample site: all content lives here.
   REAL = taken from the club's own public pages (home, tryouts, coaches, questions, members, camps, gallery).
   SAMPLE = made up to show a feature, and marked Sample on the page. */
window.SCORP = {
  club: {
    name: 'Scorpions Baseball',
    also: 'Scorpions Team Easton',
    tagline: 'Developing champions on and off the field.',
    phone: '713-459-4497', phoneNote: 'Call or text Wade',
    bvPhone: '682-532-5753',
    email: 'springscorpions@gmail.com',
    shopEmail: 'scorpionsproshop@gmail.com',
    realSite: 'https://www.scorpionsbaseball.org/',
    tryoutReg: 'http://scorpionsbaseballtx.leagueapps.com/events/5211434-2027-springsummer-tryouts-greater-houston-area',
    lessons: 'https://book.squareup.com/appointments/zwifirjos2e2ec/location/LH7J85S727ZEW/services',
    mission: 'Scorpions Baseball holds its coaches and players to high standards both on the field and off. Excellence in training is the foundation. A player\'s dedication to himself and his team is the commitment. Success on the field is the result. As a member of the Scorpions Baseball family, our coaches, players and parents expect more. Training, goal setting, team commitment, winning and fun are combined to create a comprehensive player development program.',
    goal: 'The goal of Scorpions Baseball is to foster an environment to develop competitive baseball teams and keep it fun for the players, parents and coaches, while maximizing the potential of all its players through a comprehensive training program.'
  },

  locations: [
    { id: 'spring', name: 'Spring / North Houston', place: 'Scorpions Training Facility', addr: '22202 Rothwood, Spring, TX 77389', note: 'Indoor and outdoor turf, air conditioning. Home of the Spring teams, clinics and summer camp.', contact: 'Text Wade at 713-459-4497' },
    { id: 'katy', name: 'West Houston / Katy', place: 'Scorpions Ranch', addr: 'Katy, TX', note: 'Cages and practice areas, a swimming pool, arcade room and bunkhouse. Katy tryouts are held at Katy RAC.', contact: 'Text Wade at 713-459-4497' },
    { id: 'bv', name: 'Bryan / College Station', place: 'Scorpions Team Easton, Brazos Valley', addr: 'Brazos Valley, TX', note: 'High school and youth affiliate teams with access to the Rothwood facility and Scorpions Ranch.', contact: 'Text 682-532-5753 for a private workout' }
  ],

  /* Age groups are REAL (the club's posted 2027 tryout schedule). Coach names and rosters sit behind a password on the club's current site, so they are left open here. */
  teams: [
    { id: '8u', name: '6U to 8U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 9:00', photo: '7006917' },
    { id: '9u', name: '9U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 10:30', photo: '7006907' },
    { id: '10u', name: '10U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 10:30', photo: '7006970' },
    { id: '11u', name: '11U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 12:00', photo: '7006967' },
    { id: '12u', name: '12U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 12:00', photo: '7006966' },
    { id: '13u', name: '13U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 2:00', photo: '7006964' },
    { id: '14u', name: '14U', loc: 'spring', group: 'Youth', tryout: 'Saturday, December 5 at 2:00', photo: '7006965' },
    { id: 'hs-2030', name: 'Showcase 2030', loc: 'spring', group: 'High School Showcase', grad: 2030, tryout: 'Saturday, December 5 at 4:00, or Saturday, December 12 at 10:30', photo: '7006867' },
    { id: 'hs-2029', name: 'Showcase 2029', loc: 'spring', group: 'High School Showcase', grad: 2029, tryout: 'Saturday, December 5 at 4:00, or Saturday, December 12 at 10:30', photo: '7006946' },
    { id: 'hs-2028', name: 'Showcase 2028', loc: 'spring', group: 'High School Showcase', grad: 2028, tryout: 'Saturday, December 5 at 4:00, or Saturday, December 12 at 10:30', photo: '7006897' },
    { id: 'katy-youth', name: 'Katy 7U to 12U', loc: 'katy', group: 'Youth', tryout: 'Tuesday, December 8 at 5:30, Katy RAC', photo: '7006884' },
    { id: 'katy-hs', name: 'Katy 13U to High School', loc: 'katy', group: 'High School Showcase', tryout: 'Tuesday, December 8 at 7:00, Katy RAC', photo: '7006971' },
    { id: 'bv-youth', name: 'Brazos Valley Youth', loc: 'bv', group: 'Youth', tryout: 'Private workout: text 682-532-5753', photo: '7006874' },
    { id: 'bv-hs', name: 'Brazos Valley High School', loc: 'bv', group: 'High School Showcase', tryout: 'Private workout: text 682-532-5753', photo: '7006927' }
  ],

  /* REAL: what members get, from the club's Members page */
  memberGets: [
    'Practice plans that build on each other',
    'Games and tournaments with a competitive team',
    'Group speed and agility training',
    'Weekly fielding, catching and hitting clinics (fall season)',
    'Arm care lessons, training equipment and detailed instructions to prevent injury',
    'Access to top professional training coaches',
    'Professional instructors assisting at practices each month',
    'A commitment from all parents to respect the team and each other',
    'Advanced weight training for older players',
    'Access to player class rooms'
  ],
  bvGets: [
    'Scorpions pre-season scrimmage games and the pre-season All-Scorpions tournament',
    'Access to the Scorpions Rothwood training facility',
    'Space-available access to Scorpions Ranch cages and practice areas in Katy',
    'Team-bonding and father-son weekends at Scorpions Ranch',
    'Annual Perfect Game team fee covered',
    'Perfect Game uniform and gear online store',
    'Organizational support and training for coaches',
    'Players 13 and up: the annual PG Scorpions Showcase',
    'Players 15 and up: the annual Scorpions travel showcase with over 20 college coaches',
    'The Scorpions college recruiting program',
    'Team order discounts with Rawlings and Easton, 20% off retail'
  ],
  hsEvents: ['The exclusive Scorpions PG Showcase', 'Five Tool World Series in Melissa, Texas', 'WWBA National Championship', 'PBR National Championship', 'PG World Series', 'Scorpions private college showcases (last year one was in Waco with 25+ schools)'],
  hsPlus: ['Professional coaches', 'Advanced training', 'Full college recruiting assistance', 'Speed and agility classes'],

  /* REAL: 2027 tryouts as posted on the club's home and tryout pages */
  tryouts: [
    { date: '2026-12-05', where: 'North Houston / Spring', title: 'Youth open tryouts', rows: [['9:00', '6U, 7U, 8U'], ['10:30', '9U, 10U'], ['12:00', '11U, 12U'], ['2:00', '13U, 14U']] },
    { date: '2026-12-05', where: 'North Houston / Spring', title: 'High School Showcase tryout', rows: [['4:00', 'High school, classes of 2030 to 2028']] },
    { date: '2026-12-08', where: 'West Houston / Katy, at Katy RAC', title: 'Katy open tryouts', rows: [['5:30', '7U to 12U'], ['7:00', '13U to high school']], note: 'Please note the date change.' },
    { date: '2026-12-12', where: 'Greater Houston', title: 'High School Showcase tryout', rows: [['10:30', 'High school']] }
  ],
  /* REAL dated items from the club's home page weather update and clinic flyers */
  dates: [
    { date: '2026-12-17', title: 'Winter Youth Infield Clinic, last night', where: 'Scorpions Training Facility, Spring', time: 'Tuesdays and Thursdays, 6:00 to 7:30 PM', kind: 'Clinic' },
    { date: '2026-12-21', title: 'High school infield position practice (rain make-up)', where: 'Scorpions Training Facility, Spring', time: 'Rescheduled from December 3', kind: 'Clinic' },
    { date: '2026-12-22', title: 'Youth Infield Clinic (rain make-up)', where: 'Scorpions Training Facility, Spring', time: 'Rescheduled from December 3', kind: 'Clinic' }
  ],
  /* SAMPLE: a made-up weekend to show how a team's games would list */
  sampleGames: [
    { date: '2027-03-06', title: 'Pool play vs. Sample Opponent', where: 'Sample Park, Field 3', time: '9:00 AM' },
    { date: '2027-03-06', title: 'Pool play vs. Sample Opponent', where: 'Sample Park, Field 1', time: '12:30 PM' },
    { date: '2027-03-07', title: 'Bracket play', where: 'Sample Park', time: 'Time set Saturday night' }
  ],

  /* REAL: the club's Coaches / Lessons page */
  staff: [
    { id: '6710128', name: 'Wade Martinez', role: 'Founder and Club Director', pos: '50% 0%', bio: 'Coach Wade was a catcher at Cy-Fair High School and Southwestern University. After college he returned to the landscape and irrigation business he founded in Spring in 1988, and kept playing amateur baseball for nearly twenty years, winning numerous titles and finishing second in the 18U+ Open Division World Series in Arizona. As a Scorpions coach he has led his teams to dozens of championships, 11 World Series victories and the 2021 12U Cooperstown World Series title. Today he works with high school players on their college recruiting, is a Certified Youth Exercise Specialist, and serves on both the Scorpions Baseball Club and Scorpions Scholarship Foundation boards.' },
    { id: '5225456', name: 'Christian Caudle', role: 'Director of Baseball Operations and Player Development', spec: 'Hitting, Catching', book: 'https://book.squareup.com/appointments/kcw09tj3tfkz1l/location/LH7J85S727ZEW/services', bio: 'Coach Christian played his collegiate career at Texas A&M Kingsville while earning his degree in finance. A standout catcher, he earned multiple all-conference selections and in 2018 was drafted by the St. Louis Cardinals.' },
    { id: '5820391', name: 'Vincent Moore', role: 'Director of Baseball Operations, Houston West. Executive Coordinator of Player Development', spec: 'Hitting, Pitching, Fielding', book: 'https://book.squareup.com/appointments/etb9l125vh65m2/location/LH7J85S727ZEW/services', bio: 'Coach Moore was drafted in the 5th round of the MLB Draft out of high school. His 14-year professional playing career included time with the Atlanta Braves and San Diego Padres organizations. He then coached professionally, where he was twice recognized as Manager of the Year. In 2012 he joined, helped grow and coached at one of Houston\'s biggest select organizations, and after 10 years there he is regarded by many as one of the best coaches in travel baseball.' },
    { id: '6340118', name: 'Dom Robinson', role: 'Trainer / Coach', spec: 'Pitching', book: 'https://book.squareup.com/appointments/y4azynxhk935eu/location/LH7J85S727ZEW/services', bio: 'Coach Dom was a standout at Sam Houston State University and pitched in the Super Regionals for the Bearkats in their storybook 2017 run. His college coaching began as a graduate assistant at SHSU and continued as the pitching coach at Cisco College.' },
    { id: '6695853', name: 'Andrew Huskey', role: 'Recruiting Coordinator, Professional Coach', spec: 'Pitching, Recruiting', bio: 'Coach Huskey is a former Division I pitcher at Stephen F. Austin State University. He brings a personalized approach to helping our athletes navigate the recruiting process and find the right collegiate fit.' },
    { id: '5820385', name: 'Jason Washburn', role: 'High School Recruiting Advisor', spec: 'High School Program, Recruiting', bio: 'Before joining Scorpions Baseball, Coach Washburn was the Director of Baseball Operations at Sam Houston State University. Before that he was the head baseball coach at College Park (for 14 years), Spring and Willis High Schools. He coached the 15U USA National Team to a gold medal in 2015 and played college ball at Texas A&M.' },
    { id: '5473497', name: 'Michael Lopez', role: 'Coach / Trainer', spec: 'Pitching, Hitting', bio: 'Coach Mike played at both the JUCO and NCAA DII levels. A 2022 Oak Ridge High School graduate, he was a First-Team Unanimous All-District designated hitter and Second-Team All-District pitcher, played at Dodge City Community College and finished at the University of Central Oklahoma, where he earned his bachelor\'s degree. A former Scorpions player himself, he specializes in pitching development and pitch design.' },
    { id: '5088189', name: 'Danny Crawford', role: 'Trainer / Coach', spec: 'Pitching', book: 'https://book.squareup.com/appointments/zpi62anb4z09so/location/LH7J85S727ZEW/services', bio: 'Coach Crawford earned 1st-Team All-Conference and 2nd-Team All-American honors at the University of Houston and Seminole Jr. College before being drafted by the Pittsburgh Pirates. Out of high school he was first drafted by the Toronto Blue Jays, but elected to earn his education first.' },
    { id: '6532899', name: 'Trent Rosenauer', role: 'Trainer / Coach', spec: 'Hitting, Pitching, Fielding', book: 'https://book.squareup.com/appointments/8hfe9xhddkr9g8/location/LH7J85S727ZEW/services', bio: 'Coach Trent is a current assistant coach at Concordia Lutheran High School. He was a standout hitter and outfielder at St. Edward\'s University in Austin and a three-year letterman at Tomball Memorial.' },
    { id: '7122394', name: 'Wes Hamilton', role: 'Trainer / Coach', spec: 'Hitting, Pitching, Fielding, Catching', book: 'https://book.squareup.com/appointments/0xno5lnuq525k4/location/LH7J85S727ZEW/services', bio: 'Coach Wes was a two-time 1st-Team All-District player in high school, played at Cedar Valley College and finished at the D1 level at the University of Texas Arlington. He has spent 16 years as a youth baseball coach.' },
    { id: '7122401', name: 'Jeff Asby', role: 'Trainer / Coach', spec: 'Pitching', bio: 'Coach Asby pitched at Navarro Junior College and Angelo State University, where he was a Lone Star Conference Pitcher of the Week and a Pre-Season All-American selection.' },
    { id: '7184141', name: 'Javi Rodriguez', role: 'Trainer / Coach', spec: 'Hitting, Fielding', book: 'https://book.squareup.com/appointments/bdprz0e1ayszpw/location/LH7J85S727ZEW/services', bio: 'Bio coming soon.' },
    { id: '7122403', name: 'John Isom', role: 'Trainer / Coach', spec: 'Hitting, Fielding', book: 'https://book.squareup.com/appointments/9qnawmu1f3v1ph/location/LH7J85S727ZEW/services', bio: 'Coach Isom has 15 years of experience as a coach and has been with the Scorpions for the past 10 seasons. His passion for teaching the game the right way shows in the young men he has helped develop.' },
    { id: '', name: 'Brandon Campos', role: 'Trainer / Coach, Katy and Scorpions Ranch', spec: 'Hitting, Fielding', book: 'https://book.squareup.com/appointments/os0c4vesogzy99/location/LH7J85S727ZEW/services', bio: 'Coach Brandon was a standout at Paetow High School before playing two years at Richland College in Dallas. He has coached camps and clinics around Houston for years and was recently asked to coach for Perfect Game at their national showcases and events.' },
    { id: '7124395', name: 'Landon Martinez', role: 'Trainer / Coach', spec: 'Hitting, Infield', book: 'https://book.squareup.com/appointments/q3h4bkt6utl1sw/location/LH7J85S727ZEW/services', bio: 'Coach Landon is one of our current high school players and a coach in the youth program. He is a top-20 ranked player in Texas and is committed to play at Stanford University. He has coached youth players in camps and clinics for several years and in 2024 was head coach of his first team with us.' },
    { id: '7274397', name: 'Adam Garcia', role: 'Trainer / Coach / Camps', spec: 'Hitting, Catching', bio: 'Coach Adam competed at the NJCAA D1 and NCAA DII levels with Bossier Parish CC, Lubbock Christian University and Henderson State University, where he earned his bachelor\'s degree. A Scorpions alum himself, he brings that experience back to the next generation.' },
    { id: '2622150', name: 'Keeon Johnson', role: 'Certified Personal Trainer', spec: 'Speed and Agility, Strength Training', bio: 'Coach Keeon played football at New Mexico State before a professional career in Europe and in the Arena Football League. He holds numerous fitness certifications from both ACE and ISSA.' },
    { id: '2622557', name: 'Adria Martinez', role: 'Marketing Director', bio: 'Adria serves as the Scorpions high school liaison and has run strength and conditioning for the club since her senior year of high school. She earned a full volleyball scholarship to Rice University, where she studied sports management and helped put Rice volleyball in the top 25 for the first time in program history.' },
    { id: '6710132', name: 'Trevor Werner', role: 'Guest Coach, advanced clinics and Scorpions Ranch experiences', pos: '30% 0%', bio: 'Current MiLB player for the Kansas City Royals. Coach Trevor was a standout at Klein HS before playing four years at Texas A&M University. In 2023 he was drafted by the Royals in the 7th round. He joins us every offseason for the winter clinics and camps.' }
  ],

  /* REAL: every "Committed" graphic on the club's home page. [image id, name, college, high school, class] */
  commits: [
    ['7164036', 'Ben Garrett', 'University of Oregon', 'Grand Oaks HS', 2027],
    ['7122376', 'Landon Martinez', 'Stanford University', 'Concordia Lutheran', 2027],
    ['7122385', 'Owen Eastwood', 'University of Arizona', 'Grand Oaks HS', 2027],
    ['7164039', 'Andrew Clayton', 'University of Richmond', 'Grand Oaks HS', 2027],
    ['7137741', 'Michael Pozzi', 'Tarleton State University', 'A&M Consolidated HS', 2027],
    ['7204373', 'Tyler Durand', 'Coastal Alabama CC', 'Brother Martin HS', 2027],
    ['6969595', 'JT Darden', 'Oklahoma State University', 'Cy-Woods', 2026],
    ['6486774', 'Isaac Robles', 'Rice University', 'Cy-Fair High School', 2026],
    ['7269558', 'Garrett Koshkin', 'Johns Hopkins University', 'Kingwood Park HS', 2026],
    ['7122374', 'Jackson Marshall', 'UNC Asheville', 'Lake Creek HS', 2026],
    ['7122375', 'Coltan Blossom', 'Lafayette College', 'St. John\'s School', 2026],
    ['7167588', 'Gavin Matthews', 'Angelo State University', 'Bridgeland High School', 2026],
    ['7151232', 'Gavin Garcia', 'Angelo State University', 'Magnolia High School', 2026],
    ['7269559', 'Jackson Morrow', 'Trinity University', 'Tomball HS', 2026],
    ['7151235', 'Nick Romano', 'Southwestern University', 'Concordia Lutheran HS', 2026],
    ['7164040', 'Nate Eveler', 'Embry-Riddle Aeronautical University', 'Kingwood Park HS', 2026],
    ['7204371', 'Luke Douglas', 'Concordia University Texas', 'Concordia Lutheran HS', 2026],
    ['7151236', 'Luke Peterson', 'East Texas Baptist University', 'The Woodlands HS', 2026],
    ['7269561', 'Asa Doddema', 'Texas A&M University-Texarkana', 'Magnolia West HS', 2026],
    ['7269562', 'Anthony Polanco', 'Arlington Baptist University', 'Cy-Creek HS', 2026],
    ['6971108', 'Caleb Simons', 'College of the Ozarks', 'Bridgeland HS', 2026],
    ['7204374', 'Jacob Stanard', 'Westminster College', 'Klein Cain High School', 2026],
    ['7269560', 'Corbin Cook', 'Coastal Bend College', 'Tomball HS', 2026],
    ['7204369', 'Colton Tally', 'Murray State College', 'Grand Oaks HS', 2026],
    ['7204588', 'Grant Stratta', 'Paris Junior College', 'Klein HS', 2026],
    ['7269563', 'Beckett Steele', 'Navarro College', 'Magnolia West HS', 2026],
    ['7204370', 'Jacek Scasny', 'Angelina College', 'Cypress Ranch HS', 2026],
    ['7204372', 'Ross Sullivan', 'Angelina College', 'Cy-Woods HS', 2026],
    ['7164041', 'Braxton Onhaizer', 'Cisco Junior College', 'Cypress Ranch HS', 2026],
    ['7026004', 'Mark Macklin', 'Odessa College', 'Fulshear HS', 2026],
    ['7025997', 'Collin Aloisio', 'Sam Houston State University', 'Klein Cain HS', 2025],
    ['7122378', 'Jack Bell', 'St. Thomas University', 'Bridgeland High School', 2025],
    ['7122383', 'Kurt Middleton', 'Texas Wesleyan University', 'Klein Collins HS', 2025],
    ['6977645', 'Braden Cox', 'Colorado Mesa University', 'Klein Cain HS', 2025],
    ['6977690', 'Colton Gilbert', 'Southern Wesleyan University', 'Huntsville HS', 2025],
    ['6971142', 'Garrett Keller', 'Hardin-Simmons University', 'Bridgeland HS', 2025],
    ['6969594', 'Kameron Webb', 'Hardin-Simmons University', 'Grand Oaks HS', 2025],
    ['7026001', 'Nathan Purvis', 'College of St. Scholastica', 'St. John XXIII HS', 2025],
    ['7027699', 'Nolan Cruz', 'Panola College', 'Magnolia West HS', 2025],
    ['6944798', 'Dylan Rostron', 'Odessa College', 'Cy-Fair HS', 2025],
    ['6944799', 'Mason Priest', 'Wharton County Junior College', 'Cypress Ranch HS', 2025],
    ['6675839', 'Ethan Espiricueta', 'James Madison University', 'Cy-Creek High School', 2024],
    ['6655132', 'Easton Dean', 'Sam Houston State University', 'St. Pius X', 2024],
    ['6486979', 'Braylon Mitchell', 'Texas State University', 'Cy-Creek High School', 2024],
    ['6509815', 'Austin Hardy', 'Tarleton State University', 'Klein Oak', 2024],
    ['6675838', 'Matt Macklin', 'UT Permian Basin', 'Fulshear', 2024],
    ['6760133', 'Jaxson Breedlove', 'LeTourneau University', 'The Woodlands HS', 2024],
    ['6655131', 'Garrett Marshall', 'Hendrix College', 'Lake Creek', 2024],
    ['6966849', 'Julian Garcia', 'Wharton County Junior College', 'College Park HS', 2024],
    ['6966854', 'Nolan Hunt', 'Western Texas College', 'Huntsville HS', 2024],
    ['6966855', 'Reed Osborne', 'Western Texas College', 'Klein Oak HS', 2024],
    ['6745894', 'Lane Stockton', 'Western Texas College', 'Tomball Memorial HS', 2024],
    ['6966853', 'Diesel Clark', 'Coastal Bend College', 'Fulshear HS', 2024],
    ['6746181', 'Koy Tollefson', 'Paris Junior College', 'Fulshear HS', 2024],
    ['6509818', 'Kade Meyer', 'Rhodes College', 'John Cooper High School', 2023],
    ['6509814', 'Logan Wilson', 'Southwestern University', 'Willis High School', 2023],
    ['6495841', 'Braydon Caldwell', 'Oklahoma Wesleyan University', '', 2023],
    ['6487794', 'Brady Williamson', 'LeTourneau University', 'Montgomery High School', 2023],
    ['6488168', 'Zach Cline', 'Odessa College', 'College Park High School', 2023]
  ],

  /* REAL: honors graphics posted on the club's home page */
  honors: [
    { img: '7167755', w: 900, h: 691, title: 'All-Texas: 2025 Best of PG/PBR, Top 50 Players in Texas', text: 'Mason Daerr (2029), Cooper Mitchamore (2028), Billy Cole III (2028), Landon Martinez (2027), Ben Garrett (2027) and Owen Eastwood (2027).' },
    { img: '7210551', w: 900, h: 900, title: '2026 Perfect Game Rawlings Texas Region All High School, Underclass', text: '1st Team: Ben Garrett, Ethan Johnson, Owen Eastwood, Landon Martinez, Billy Cole III. 2nd Team: Michael Pozzi, Cooper Mitchamore, Andrew Clayton.' },
    { img: '7210546', w: 900, h: 897, title: '2026 Perfect Game Rawlings Texas Region All High School, Seniors', text: '1st Team: Jeffrey-Todd Darden. 2nd Team: Jackson Marshall, Isaac Robles, Coltan Blossom.' },
    { img: '7095278', w: 900, h: 642, title: 'First day of the 2027 contact period', text: 'Full scholarship commits on day one. Congratulations Landon (Stanford) and Owen (Arizona).' }
  ],

  /* Board for college coaches. REAL rows are current high school players named on the club's public graphics. One SAMPLE row shows the full recruiting page. */
  board: [
    { name: 'Sample Player', grad: 2028, pos: 'SS / RHP', status: '', sample: true },
    { name: 'Mason Daerr', grad: 2029, pos: 'OF', status: '', note: 'PG/PBR Top 50 in Texas: #11 OF, #39 overall' },
    { name: 'Cooper Mitchamore', grad: 2028, pos: 'C', status: '', note: 'PG/PBR Top 50 in Texas: #3 C, #37 overall' },
    { name: 'Billy Cole III', grad: 2028, pos: '3B', status: '', note: 'PG/PBR Top 50 in Texas: #4 3B, #21 overall' },
    { name: 'Landon Martinez', grad: 2027, pos: 'SS', status: 'Stanford University', note: 'PG/PBR Top 50 in Texas: #6 SS, #20 overall' },
    { name: 'Owen Eastwood', grad: 2027, pos: 'C', status: 'University of Arizona', note: 'PG/PBR Top 50 in Texas: #2 C, #32 overall' },
    { name: 'Ben Garrett', grad: 2027, pos: 'RHP', status: 'University of Oregon', note: 'PG/PBR Top 50 in Texas: #9 RHP, #44 overall' },
    { name: 'Andrew Clayton', grad: 2027, pos: 'SS', status: 'University of Richmond', note: '2026 PG Rawlings Texas Region All High School, Underclass 2nd Team' },
    { name: 'Michael Pozzi', grad: 2027, pos: '', status: 'Tarleton State University', note: '2026 PG Rawlings Texas Region All High School, Underclass 2nd Team' },
    { name: 'Tyler Durand', grad: 2027, pos: '', status: 'Coastal Alabama CC', note: '' }
  ],

  /* SAMPLE: everything on the sample player's recruiting page except the club contacts */
  samplePlayer: {
    name: 'Sample Player', num: '7', grad: 2028, pos: 'SS / RHP', bats: 'R', throws: 'R', ht: '6\'0"', wt: '170', school: 'Sample High School', team: 'Showcase 2028',
    meas: [['60 yard', '6.9'], ['Exit velo', '92 mph'], ['Infield velo', '84 mph'], ['Fastball', '85 mph'], ['Pop time', 'n/a'], ['GPA', '3.8']],
    about: 'This is where a short note from the player or his coach goes: how he plays, what he is working on and what he wants to study.'
  },

  /* REAL: club home page and camps page */
  news: [
    { tag: 'Weather update, December 3', title: 'Rainouts rescheduled', text: 'Youth Infield Clinic was rained out and is rescheduled for Tuesday, December 22. High school infield position practice was rained out and is rescheduled for Monday, December 21.' },
    { tag: 'Tryouts', title: '2027 tryouts: youth 6U to 14U and High School Summer Showcase', text: 'Register for a priority evaluation and we will reach out within 72 hours to set up a workout, or come to an open tryout: December 5 in Spring, December 8 at Katy RAC.', img: '7162830', w: 900, h: 559, link: ['tryouts.html', 'Tryout times'] },
    { tag: 'Clinics', title: 'Winter infield, hitting, catching and pitching clinics are open', text: 'Built for serious players. Limited spots in all clinics. Pricing at checkout has been adjusted for the remaining three weeks.', img: '7294156', w: 900, h: 563, link: ['camps.html#signup', 'Sign up for a clinic'] },
    { tag: 'Recruiting', title: 'First day of the 2027 contact period: two full scholarship commits', text: 'Congratulations Landon Martinez (Stanford University) and Owen Eastwood (University of Arizona).', img: '7095278', w: 900, h: 642, link: ['commits.html', 'All commits'] },
    { tag: 'Honors', title: 'Six Scorpions in the All-Texas Top 50', text: '2025 Best of PG/PBR: Mason Daerr, Cooper Mitchamore, Billy Cole III, Landon Martinez, Ben Garrett and Owen Eastwood.', img: '7167755', w: 900, h: 691 },
    { tag: 'Honors', title: '2026 Perfect Game Rawlings Texas Region All High School teams', text: 'Twelve Scorpions named across the Underclass and Senior teams.', img: '7210551', w: 900, h: 900 },
    { tag: 'New location', title: 'Scorpions Team Easton, Brazos Valley', text: 'High school and youth teams in Bryan and College Station. Text 682-532-5753 for a private workout.', img: '7138082', w: 900, h: 890, link: ['teams.html#bv', 'Brazos Valley teams'] },
    { tag: 'Academy', title: 'P4 Pre-High School Preparatory Academy, 5th to 8th graders', text: 'Home schooling? Two spots remain for the spring semester. Full day with schooling, or three-quarter day baseball training only.', img: '7251492', w: 900, h: 900 },
    { tag: 'Showcases', title: 'Heart of Texas Showcase sold out', text: 'The club\'s own college showcases: Heart of Texas in Waco, the San Antonio College Showcase at the University of the Incarnate Word and the New Orleans scout day.', img: '7257583', w: 900, h: 900 }
  ],

  /* REAL: the club's Winter and Summer Camps page and home page */
  clinics: [
    { name: 'Youth Infield Clinic', note: 'Annually our most popular clinic. Under the lights with fast paced drills led by staff and varsity high school players. December 1 to December 17, Tuesdays and Thursdays, 6:00 to 7:30 PM. $229 for 6 sessions.' },
    { name: 'Advanced Infield Clinic', note: 'Train alongside pros and Power 4 players. They take reps and talk with you the whole time, through a two hour workout each night.' },
    { name: 'Advanced Pitching', note: 'Arm care and protocols tailored to each athlete. Mechanical breakdowns for velocity and pitch movement. Pitch sequencing, situational awareness and mound presence.' },
    { name: 'Advanced Catching', note: 'Receiving and framing, footwork and transfers to lower pop times, controlling the run game, pitch calling and leading the staff.' },
    { name: 'Advanced Hitting', note: 'For Major level, JV or Varsity players. Sequencing and attack angles for exit velo, repeatable swing paths, count-specific plate approach.' }
  ],
  /* REAL: the club's four winter clinic flyers (img/gfx/7294156, 7238631) */
  clinicAges: ['6U to 8U', '9U to 12U', '13U to High School'],
  clinicPlans: [
    { id: 'yinf', name: 'Youth Infield Clinic', ages: [0, 1], when: 'Dec 1 to Dec 17, Tuesdays and Thursdays', times: ['6:00 to 7:30 PM', '6:00 to 7:30 PM', ''], led: 'Scorpions staff and varsity high school players', packs: [['6 sessions', 229]] },
    { id: 'ainf', name: 'Advanced Infield Clinic', ages: [2], when: 'Nov 30 to Dec 16, Mondays and Wednesdays', times: ['', '', '6:00 to 8:00 PM'], led: 'Trevor Werner (Royals), Landon Martinez (Stanford), Issac Robles (Rice), Bo Carroway (Baylor), Jake Barron (McLennan)', packs: [['6 sessions', 359]] },
    { id: 'hit', name: 'Advanced Hitting', ages: [1, 2], when: 'Nov 16 to Dec 16, Mondays and Wednesdays, Rothwood facility', times: ['', '6:00 to 7:15 PM', '7:20 to 8:35 PM'], led: 'Christian Caudle (Cardinals) and Vince Moore (Padres)', packs: [['4 sessions', 229], ['8 sessions', 399]] },
    { id: 'cat', name: 'Advanced Catching', ages: [1, 2], when: 'Nov 16 to Dec 16, Mondays and Wednesdays, Rothwood facility', times: ['', '7:20 to 8:35 PM', '6:00 to 7:15 PM'], led: 'Christian Caudle (Cardinals) and Vince Moore (Padres)', packs: [['4 sessions', 229], ['8 sessions', 399]] },
    { id: 'pit', name: 'Advanced Pitching', ages: [1, 2], when: 'Nov 16 to Dec 16, Mondays and Wednesdays, Rothwood facility', times: ['', '7:20 to 8:35 PM', '6:00 to 7:15 PM'], led: 'Andrew Huskey (Stephen F. Austin) and Michael Lopez (Central Oklahoma)', packs: [['4 sessions', 229], ['8 sessions', 399]] }
  ],
  clinicCombo: { ids: ['hit', 'cat'], name: 'Hitting and Catching together', packs: [['4 sessions', 399], ['8 sessions', 599]] },
  campFacts: [
    'Summer Camps 2027: registration opens March 2027',
    'Held at the Training Facility in Spring and Scorpions Ranch in Katy',
    'Both have indoor and outdoor turf areas, plus air conditioning',
    'Monday to Friday, open to everyone, ages 6U to 13U',
    'Baseball Only: 9:00 AM to 12:00 PM',
    'Full Day: 9:00 AM to 3:00 PM with lunch and an afternoon of dodgeball, kickball, wiffleball, basketball and the giant water slides on Wednesdays and Thursdays',
    'In 2026, weeks started at $154 for Baseball Only and $229 for full days, with multi-week discounts',
    'Scorpions Ranch also has a swimming pool (swimmers must pass a swim test)'
  ],
  campPhotos: [['7041524', 800, 450], ['7041526', 800, 600], ['7041520', 800, 434], ['7041528', 800, 450], ['7041534', 800, 600], ['7041531', 600, 600], ['7041530', 800, 600], ['7041525', 600, 600], ['7041529', 600, 600], ['7041532', 453, 600], ['7041535', 450, 600], ['7041521', 425, 600], ['7041527', 600, 600], ['7006900', 774, 600], ['7006902', 800, 533]],

  /* REAL: the club's Questions page */
  faq: [
    { group: 'Members', q: 'I\'m not receiving emails from the club.', a: 'Send an email to scorpionsproshop@gmail.com with the email address you\'d like added, your player\'s full name, playing age, birthday (for verification) and team or coach\'s name if known.' },
    { group: 'Members', q: 'I have a problem with my online account.', a: 'For all billing, log-in, name changes and other issues with your membership, please send a description of the problem to scorpionsproshop@gmail.com.' },
    { group: 'Members', q: 'How long should I expect to wait after I email a request?', a: 'We typically handle all concerns and requests within 2 working days. If you do not receive confirmation or see that it has been resolved, please re-send the email. During peak times emails can get buried, and we sincerely apologize in advance if that happens.' },
    { group: 'Members', q: 'I\'m unhappy and would like to speak with a manager.', a: 'We want to hear from you. Please send all details to springscorpions@gmail.com and a manager will reach out as quickly as possible. For all in-game player concerns (play time, positions, batting line-ups) we wait at least 24 hours to respond, per our parent agreement. We also do not discuss in-game player concerns on Mondays or the day following a tournament.' },
    { group: 'Members', q: 'I need to purchase gear, uniforms, spirit wear, a helmet or pro shop items.', a: 'Our Pro Shops are fully stocked and open at the beginning of each season on a specified day, in the evenings of the first week of each season, and periodically through the season (you\'ll be notified by email). At other times, email what you would like to scorpionsproshop@gmail.com. Items will be pulled and bagged for pickup at whichever facility you\'d like.' },
    { group: 'Not a member yet', q: 'When are youth (6U to 14U) tryouts?', a: 'Before the Spring/Summer and Fall seasons we hold open tryouts for all teams. Dates are posted on our website and social media, and individual age and team tryouts are posted as needed. For a private tryout, please text Wade at 713-459-4497.' },
    { group: 'Not a member yet', q: 'When are High School Showcase team tryouts?', a: 'These are held in December and January for the summer teams and in July and August for the fall teams. We must register and pay for high school tournaments and showcases months in advance, and early tryouts leave time to have uniforms and hats ready. For a private tryout, please text Wade at 713-459-4497.' }
  ],

  /* REAL: from Wade's bio, the gallery and the club's Perfect Game graphics */
  proof: [
    ['2021', '12U Cooperstown World Series title'],
    ['11', 'World Series victories for Coach Wade\'s teams'],
    ['Top 25', 'in the nation: 13U and 14U Scorpions, Perfect Game 2021-22 travel team rankings'],
    ['20+', 'college coaches at the annual Scorpions travel showcase']
  ],

  facilityPhotos: [['6431483', 900, 626, 'Scorpions Training Facility, Spring'], ['7006973', 800, 600, 'Player class room'], ['7006944', 800, 571, 'Outdoor turf'], ['7006866', 800, 571, 'Scorpions Ranch, Katy'], ['7006975', 450, 600, 'Bunkhouse at Scorpions Ranch'], ['7006979', 428, 600, 'Scorpions Ranch']],
  /* REAL: birthday party pricing from the club's page */
  parties: { text: 'Two hours including party room time. Choose two or three activities: kickball, dodgeball, wiffle ball, basketball, batting practice and hitting competitions, flag football and more. A coach hosts and all clean-up is included. Fully artificial turf inside and out means no rainouts.', prices: [['Up to 16 participants', '$455'], ['17 to 24 participants', '$540'], ['25 to 35 participants', '$675']] },

  gallery: [["7006867",800,548],["7006946",800,533],["7006964",744,509],["7006948",800,557],["7006966",604,469],["7006965",800,461],["7006970",758,600],["7006865",723,600],["7006861",800,599],["7006862",800,553],["7006868",800,533],["7006869",481,600],["7006870",443,600],["7006871",638,600],["7006872",799,600],["7006873",667,600],["7006874",800,533],["7006876",546,600],["7006877",800,408],["7006879",718,600],["7006880",400,600],["7006882",276,600],["7006883",600,600],["7006884",759,600],["7006886",680,600],["7006887",795,600],["7006889",654,600],["7006890",670,447],["7006893",647,600],["7006895",600,600],["7006897",800,600],["7006898",573,600],["7006899",800,590],["7006901",800,600],["7006903",452,600],["7006904",398,600],["7006906",800,598],["7006907",757,600],["7006912",800,598],["7006914",800,600],["7006915",618,476],["7006917",800,600],["7006925",718,600],["7006927",800,432],["7006929",640,520],["7006930",640,480],["7006931",800,447],["7006932",450,600],["7006934",785,600],["7006935",650,600],["7006936",470,600],["7006938",800,533],["7006941",800,566],["7006943",450,600],["7006945",613,422],["7006949",535,572],["7006950",450,600],["7006952",450,600],["7006953",449,600],["7006955",430,600],["7006956",450,600],["7006957",450,600],["7006958",447,600],["7006959",450,600],["7006960",450,600],["7006961",450,600],["7006962",450,600],["7006963",449,600],["7006967",756,568],["7006968",497,600],["7006971",725,600],["7006974",391,600],["7006978",450,600],["7006980",484,600]]
};
