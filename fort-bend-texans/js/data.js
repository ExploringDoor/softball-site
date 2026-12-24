/* Fort Bend Texans sample site: all content lives here. Real items come from fortbendtexans.com, the club's public
   Perfect Game organization page and its public Five Tool team page (checked Dec 23, 2026). Anything marked sample:true is made up to show a feature. */
window.FBT = {
  club: {
    name: 'Fort Bend Texans', short: 'Texans', motto: 'Better Baseball. Better Men.',
    city: 'Sugar Land, Texas', phone: '(346) 708-0995', email: 'treasurer@fortbendtexans.com',
    field: 'West Sugar Land Jr/Sr Field', addr1: '4809 New Territory Blvd', addr2: 'Sugar Land, Texas 77479',
    map: 'https://www.google.com/maps/search/?api=1&query=4809+New+Territory+Blvd+Sugar+Land+TX+77479',
    mission: 'The Fort Bend Texans develop and prepare individual ballplayers with fundamentals and mechanics in hitting, fielding, throwing, pitching and base running. As a Christian organization, we also emphasize development of life skills required to succeed both on the baseball field and in the field of life.',
    nonprofit: 'The Fort Bend Texans is a 501(c)(3) tax exempt organization.'
  },

  /* Perfect Game organization page, read Dec 23, 2026 */
  pg: [['72', 'college commitments'], ['10', 'players drafted'], ['2', 'MLB debuts'], ['12', 'PG top 3 finishes']],

  teams: [
    { id: '9u', name: '9U', div: 'Lower Division', forming: true, tryout: '6:00 to 7:30 pm', fee: 'ld', photo: 't10-pgfeb-2023', cap: 'Texans 10U, finalists at the Perfect Game February Classic at Premier, February 2023.', results: [] },
    { id: '10u', name: '10U', div: 'Lower Division', forming: true, tryout: '6:00 to 7:30 pm', fee: 'ld', photo: 't10-bombs-2025', cap: '10U, finalists at the USSSA Bombs for Moms tournament, May 2025.',
      results: [['2025', 'USSSA Bombs for Moms', 'Finalist'], ['2023', 'USSSA March Mayhem', 'Finalist'], ['2023', 'Perfect Game February Classic at Premier', 'Finalist']] },
    { id: '11u', name: '11U', div: 'Lower Division', tryout: '6:00 to 7:30 pm', fee: 'ld', photo: 't11-blast-2021', cap: '11U, PGBA July Blast champions, July 2021.',
      results: [['2021', 'PGBA July Blast', 'Champions']] },
    { id: '12u', name: '12U', div: 'Lower Division', tryout: '7:30 to 9:00 pm', fee: 'ld', photo: 't13-fathers-2023', cap: 'Texans 13U, Scrap Yard Father\'s Day Classic champions, June 2023.',
      results: [['2025', 'PGBA Superbowl Showdown One Day Event', 'Runner up'], ['2022', '300 Point Belt Wars at Baseball USA (12U Blue)', 'Runner up']] },
    { id: '13u', name: '13U', div: 'Lower Division', tryout: '7:30 to 9:00 pm', fee: 'ld', photo: 't13-slugger-2021', cap: '13U Blue, Perfect Game Dick\'s Sporting Goods Young Slugger Series champions, June 2021.',
      results: [['2023', 'Scrap Yard Father\'s Day Classic', 'Champions'], ['2022', 'Slumpbuster at Baseball USA (13U Blue)', 'Third place'], ['2021', 'Perfect Game Dick\'s Sporting Goods Young Slugger Series (13U Blue)', 'Champions'], ['2019', 'Nations Baseball Texas State Tournament, 13U Select (13U Blue, 5-0)', 'Champions']] },
    { id: '14u', name: '14U', div: 'Lower Division', tryout: '7:30 to 9:00 pm', fee: '14', photo: 't14-daytona-2022', cap: '14U Blue went 7-0 to win the 2022 Daytona Beach World Series.',
      results: [['2026', 'PGBA Swing for the Ring', 'Third place'], ['2025', 'PGBA Easter One Day Event', 'Third place'], ['2024', 'PGBA July Battle of the Gold Cup (14U Red)', 'Runner up'], ['2024', 'Fireworks Festival at Baseball USA (14U Red)', 'Third place'], ['2024', 'PGBA March Big Dawg Classic (14U White)', 'Runner up'], ['2023', 'Gulf Coast Select Championships', 'Runner up'], ['2022', 'Daytona Beach World Series (14U Blue, 7-0)', 'Champions'], ['2022', 'VTool Easter Weekend Tournament, Open Division (14U Blue)', 'Champions'], ['2022', '300 Point Belt Wars at Baseball USA (14U Red)', 'Third place'], ['2021', 'Five Tool Youth Super 20 National Qualifier, Division II', 'Champions'], ['2020', 'PG Summer Kick Off', 'Third place'], ['2019', 'KNLL Toys for Tots Tournament (14U Blue)', 'Division champions']] },
    { id: '16u', name: '16U', div: 'High School', tryout: '', fee: 'hs', photo: 't16-saints-2019', cap: '16U after winning the Saints National College Coaches Showcase Tournament at Constellation Field, June 2019.',
      results: [['2019', 'Saints National 6 Day College Coaches Showcase Tournament, Constellation Field', 'Champions']] },
    { id: '17u', name: '17U', div: 'High School', tryout: '', fee: 'hs', photo: 't17-tbt-2020', cap: '17U after an extra inning championship win, December 6, 2020.',
      results: [['2020', 'TBT tournament (won the final in extra innings)', 'Champions']] }
  ],

  /* 2027 Spring/Summer fee table, from the club's home page */
  fees: {
    reg: 190, late: 20, down: 680,
    rows: [
      { id: 'ld', name: 'Lower Division, 10U to 13U', price: 2900, reg: true, dates: 'January 13 to July 1', notes: [] },
      { id: '14', name: '14U + Summer High School', price: 3150, reg: false, dates: 'January 13 to August 4', notes: ['Players will move to the FBT High School Division in May', 'Players can play Mickey Mantle League and FBT'] },
      { id: '14s', name: '14U Short Season', price: 2400, reg: true, dates: 'January 20 to May 13', notes: ['Players will not move to the FBT High School Division'] },
      { id: 'hs', name: 'High School', price: 2700, reg: true, dates: 'May 5 to August 4', notes: [] }
    ]
  },

  tryouts: {
    title: '2027 Spring Tryouts, Lower Division',
    days: ['Tuesday, December 1, 2026', 'Tuesday, December 8, 2026'],
    slots: [['9U', '6:00 to 7:30 pm', true], ['10U', '6:00 to 7:30 pm', true], ['11U', '6:00 to 7:30 pm', false], ['12U', '7:30 to 9:00 pm', false], ['13U / 14U', '7:30 to 9:00 pm', false]],
    where: '5350 New Territory Blvd, Field S8, Sugar Land, Texas 77479',
    missed: 'If you have missed a regular scheduled tryout date, please plan to attend the next scheduled practice for a workout with our coaches. You will need to complete the Tryout Registration Form and introduce yourself to Coach Brian Williams when you arrive.',
    hs: 'High School: the last posted high school tryouts were open tryouts during Wednesday practices, 6:30 to 8:00 pm, at New Territory Sports, Field S8. Summer high school tryouts were held in May in 2026.'
  },

  /* Class of 2027, as listed on the club's public Five Tool team page. Name, number, class and positions only. */
  players: [
    { id: 'bryce-early', n: 'Bryce Early', no: '3', cls: 2027, pos: '3B / OF' },
    { id: 'colten-topper', n: 'Colten Topper', no: '4', cls: 2027, pos: 'RHP / MIF', since: 'On the Texans 13U roster in 2021/22.' },
    { id: 'tyler-arriaga', n: 'Tyler Arriaga', no: '18', cls: 2027, pos: '1B / RHP', since: 'On the Texans 13U roster in 2021/22.' },
    { id: 'ian-murray', n: 'Ian Murray', no: '26', cls: 2027, pos: 'C / 3B' },
    { id: 'jake-mahaffey', n: 'Jake Mahaffey', no: '27', cls: 2027, pos: 'LHP / 1B', commit: 'Frank Phillips College' },
    { id: 'colin-haskell', n: 'Colin Haskell', no: '57', cls: 2027, pos: 'RHP', since: 'On the Texans 13U roster in 2021/22.' },
    { id: 'nikolai-woods', n: 'Nikolai Woods', no: '74', cls: 2027, pos: 'OF / UTL' }
  ],

  /* Pros. src: c = the club's own Scholarships and Awards page or news, pg = Perfect Game organization page */
  pros: [
    { n: 'Randal Grichuk', hs: 'Lamar Consolidated', line: '2009 1st round pick, LA Angels. Drafted out of high school.', src: 'c' },
    { n: 'Colton Cowser', hs: 'Class of 2018', line: '2021 1st round pick, Orioles. MLB debut July 5, 2023.', src: 'pg' },
    { n: 'Ty Madden', hs: 'Class of 2018', line: '2021 1st round competitive balance pick, Tigers. MLB debut August 26, 2024.', src: 'pg' },
    { n: 'Ross Seaton', hs: 'Second Baptist', line: '2008 3rd round pick, Houston Astros. Drafted out of high school.', src: 'c' },
    { n: 'Stone Garrett', hs: 'George Ranch, 2014', line: '2014 8th round pick, Miami Marlins.', src: 'c' },
    { n: 'Charcer Burks', hs: 'Travis, 2013', line: '2013 9th round pick, Chicago Cubs. 2016 Rawlings Gold Glove winner in the minors.', src: 'c' },
    { n: 'Duncan Robinson', hs: 'Class of 2012', line: '2016 9th round pick, Cubs.', src: 'pg' },
    { n: 'Kyle Winkler', hs: 'Kempner', line: 'TCU. 2011 10th round pick, Arizona Diamondbacks.', src: 'c' },
    { n: 'Silento Sayles', hs: 'Port Gibson, MS', line: '2013 14th round pick, Cleveland.', src: 'c' },
    { n: 'Korey Holland', hs: 'Class of 2018', line: '2018 14th round pick, Cleveland.', src: 'pg' },
    { n: 'Spencer Griffin', hs: 'Travis, 2015', line: 'Wharton County JC. 2017 16th round pick, LA Angels.', src: 'c', img: 'spencer-griffin', full: 'griffin-signing' },
    { n: 'Nate Bertness', hs: 'Class of 2013', line: '2015 16th round pick, Angels.', src: 'pg' },
    { n: 'Avain Rachal', hs: 'Class of 2012', line: '2012 22nd round pick, Reds.', src: 'pg' }
  ],

  /* College signings and commitments. [name, college, class, src, img, full photo] */
  alumni: [
    ['Camden Kolenko', 'Eastern Oklahoma State College', 2027, 'pg'], ['Jake Mahaffey', 'Frank Phillips College', 2027, 'pg'],
    ['Zane Atkinson', 'Coastal Bend College', 2026, 'pg'], ['Major Richardson', 'Tyler Junior College', 2026, 'pg'], ['Carlos Robinson', 'Itawamba CC', 2026, 'pg'],
    ['Herman Hernandez', 'Richland College', 2025, 'c', 'herman-hernandez', 'hernandez-signing'], ['James Trammel', 'Schreiner University', 2025, 'c', 'james-trammel', 'trammel-signing'], ['Mikey Lewis', 'Dillard University', 2025, 'c', '', 'lewis-graphic'], ['Nikolas Hellriegel', 'Southern Arkansas University Tech', 2025, 'pg'],
    ['Caden Segura', 'York College', 2024, 'pg'], ['Colton Stavinoha', 'Oklahoma Wesleyan University', 2024, 'pg'], ['Thomas Moss', 'Trinity University', 2024, 'pg'], ['Brance Farrell', 'San Jacinto College', 2024, 'pg'],
    ['Decedric Brown', 'Arkansas Baptist College', 2023, 'pg'], ['Cord Copley', 'Stephen F. Austin', 2023, 'pg'], ['Vernon Clay', 'Georgetown', 2023, 'pg'],
    ['Terrance Johnson', 'Alcorn State University', 2022, 'c', 'terrance-johnson', 'johnson-mccroy'], ['Rashad McCroy', 'Mountain View College', 2022, 'c', 'rashad-mccroy', 'johnson-mccroy'], ['Alex Coronado', 'Philander Smith College', 2022, 'pg'], ['Rodrick Simpson', 'Mississippi Valley State', 2022, 'pg'],
    ['Bryceson Williams', 'Southwestern University', 2021, 'c', 'bryceson-williams', 'bwilliams-signing'], ['Andy Martinez', 'Illinois Institute of Technology', 2021, 'c', 'andy-martinez', 'martinez-signing'], ['Alex Garcia', 'Illinois Institute of Technology', 2021, 'c', 'alex-garcia', 'garcia-signing'], ['Victor Clay', 'Rust College', 2021, 'c', 'victor-clay', 'clay-signing'],
    ['Ryan Branch', 'Amarillo College', 2021, 'pg'], ['Arnoldo Saenz', 'Iowa Lakes CC', 2021, 'pg'], ['Zachary Longshore', 'Texas Lutheran University', 2021, 'pg'], ['Cooper Lovelace', 'Newman University', 2021, 'pg'],
    ['Kolby Wilson', 'Temple College', 2020, 'pg'],
    ['Porter Cox', 'Stephen F. Austin State University', 2019, 'c', 'porter-cox', 'cox-signing'], ['Brennan Williams', 'Jackson State University', 2019, 'c'], ['David Pagan', 'Wharton County Junior College', 2019, 'pg'],
    ['Matthew Riley', 'Southwestern Assemblies of God University', 2018, 'c', 'matthew-riley', 'riley-signing'], ['Brandon Setliff', 'Texas Lutheran University', 2018, 'c', 'brandon-setliff', 'setliff-signing'], ['Dre Melton', 'Mississippi Delta CC', 2018, 'c', 'dre-melton', 'melton-signing'], ['Matt Reed', 'Mississippi Delta CC', 2018, 'c'],
    ['Ty Madden', 'Texas', 2018, 'pg'], ['Colton Cowser', 'Sam Houston State', 2018, 'pg'], ['Korey Holland', 'Texas', 2018, 'pg'], ['JT Manbeck', 'Dayton', 2018, 'pg'], ['Nick Wolff', 'Blinn College', 2018, 'pg'],
    ['Sam Brinkman', 'Regis University', 2017, 'c'], ['Seth Soliz', 'East Texas Baptist University', 2017, 'c', 'seth-soliz', 'soliz-signing'], ['Kerry Boykins Jr.', 'Grambling State', 2017, 'pg'], ['Tyler Erickson', 'Centenary', 2017, 'pg'], ['Phillip Woullard', 'FSCJ', 2017, 'pg'],
    ['Jaylyn Williams', 'Jackson State', 2016, 'pg'], ['Elijah Nelson', 'Northwestern State', 2016, 'pg'], ['Cole Pletka', 'Dayton', 2016, 'pg'], ['Sammy Pleus', 'Blinn College', 2016, 'pg'], ['Charles Robinson', 'Wharton County Junior College', 2016, 'pg'],
    ['Jon Coss', 'Chicago State University', 2015, 'c', 'jon-coss', 'coss-signing'], ['Cooper Weatherly', 'Wharton County Junior College', 2015, 'c'], ['Bukhari Brown', 'Alcorn State', 2015, 'pg'], ['Hugo Casilla', 'Chattanooga State', 2015, 'pg'], ['Sarah Hudek', 'Bossier Parish CC', 2015, 'pg'], ['Ryan Stacy', 'UTSA', 2015, 'pg'], ['Evian Benjamin', 'Sam Houston State', 2015, 'pg'],
    ['Grant Page', 'Stephen F. Austin State University', 2014, 'c'], ['Ryan Manz', 'Stephen F. Austin State University', 2014, 'c'], ['Travarus Ansley', 'Wharton County Junior College', 2014, 'c'], ['Jake Dame', 'Ranger College', 2014, 'c'], ['Thomas Ochoa', 'Galveston College', 2014, 'c'], ['Will Peters', 'University of Texas at Dallas', 2014, 'c'], ['Will Preston', 'Southwestern University', 2014, 'c'], ['Robert Wehman', 'Southwestern University', 2014, 'pg'], ['Carlos Elizondo', 'Trinity University', 2014, 'pg'],
    ['Chad Ramsey', 'New Mexico State', 2013, 'c'], ['Ty Slanina', 'Texas Christian University', 2013, 'c'], ['Dylan McGee', 'Trinity University', 2013, 'c'], ['Richard Alamo', 'Cisco College', 2013, 'c'], ['Michael Hungate', 'Cisco College', 2013, 'c'], ['Eric Johnson', 'McLennan College', 2013, 'c'], ['Jordan Rodriguez', 'Alvin College', 2013, 'c'], ['Jonathan Tauzin', 'McLennan College', 2013, 'c'], ['Seth Ballew', 'Sam Houston State', 2013, 'pg'], ['Brian Martin', 'Louisiana Tech', 2013, 'pg'], ['Cristian Cooper', 'Ranger College', 2013, 'pg'],
    ['Ryan Jozwiak', 'Texas A&M International University', 2012, 'c'], ['Duncan Robinson', 'Dartmouth', 2012, 'pg'], ['Alan Norman', 'Pepperdine', 2012, 'pg'], ['Avain Rachal', 'University of Houston', 2012, 'pg'], ['Daniel Posway', 'Loyola University New Orleans', 2012, 'pg'], ['Ashton Williams', 'Hill College', 2012, 'pg'], ['Trace Frick', 'Hill College', 2012, 'pg'], ['Taylor Walton', 'Hill College', 2012, 'pg'], ['Austin Bass', 'Labette CC', 2012, 'pg'],
    ['Alec Horvath', 'West Virginia', 2011, 'pg'],
    ['Wade Konvicka', 'Tulane University', 2010, 'c'], ['Eric Hughes', 'Stephen F. Austin', 2010, 'c'], ['Kobie Hadjik', 'Houston Baptist University', 2010, 'c'], ['JW Gaeke', 'Angelina College, then Stephen F. Austin', 2010, 'c'], ['Mikal Laricci', 'University of Houston Victoria', 2010, 'c'], ['Markus Carr', 'Blinn College', 2010, 'c'], ['Jake Kane', 'Blinn College', 2010, 'c'], ['A.J. Glasshof', 'Wharton County Junior College', 2010, 'c'], ['Gevon Jackson', 'Wharton County Junior College', 2010, 'c'], ['Michael Blackwell', 'Galveston College', 2010, 'c'], ['Christian DeLeon', 'North Central Junior College', 2010, 'c'],
    ['Brandon Wood', 'Texas A&M', 2009, 'c'], ['Blake Doerr', 'Houston Baptist University', 2009, 'c'], ['Cody Neel', 'Wharton County Junior College', 2009, 'c'], ['Bradley Porras', 'Wharton County Junior College', 2009, 'c'],
    ['Miles Landry', 'Baylor University', 2008, 'c'], ['Walker Dille', 'TCU (football scholarship)', 2008, 'c'], ['Corey Hall', 'Houston Baptist University', 2008, 'c'], ['David Hunt', 'Concordia University', 2008, 'c']
  ],

  staff: [
    { n: 'Brian Williams', role: 'Head Coordinator', phone: '281-703-5699', bio: 'Co-founder of the Fort Bend Texans. Listed by Perfect Game as head coach of every Texans team. Tryouts, playing time and tournament questions all go through Coach Williams.' },
    { n: 'Debbie Page', role: 'Business Manager', phone: '281-671-8607', bio: 'Registration, fees and payment plans. Reach her at treasurer@fortbendtexans.com.' },
    { n: 'Fernando Martinez', role: 'Coach', phone: '281-910-6026' },
    { n: 'Ruben Castellano', role: 'Coach', phone: '978-476-3229' },
    { n: 'Courtney Hawkins', role: 'Speed & Agility Coach', phone: '713-259-9290', bio: 'Runs the speed and agility sessions that are part of every Texans season.' },
    { n: 'Cody Wile', role: 'Assistant Coach', phone: '832-289-6972' },
    { n: 'Brennan Williams', role: 'Assistant Coach', phone: '281-702-5647', bio: 'Texans alumnus. Signed with Jackson State University out of Stephen F. Austin High School, class of 2019.' },
    { n: 'Matthew Haas', role: 'Junior Coach', phone: '281-468-3751' },
    { n: 'Emorson Shelvin', role: 'Intern Coach', phone: '281-714-7822' },
    { n: 'Ty Floyd', role: 'Intern Coach', phone: '832-588-7915' }
  ],

  philosophy: [
    'Improve the opportunities for players to enjoy youth and high school athletics in a true player development atmosphere, delivered by coaches with direct game knowledge and experience (professional, collegiate, significant high school).',
    'Bring the long established and very successful Instructional League concepts used in professional baseball to the high school "select" level.',
    'Emphasize important personal character qualities: players taking personal responsibility for their own participation and development, taking an organized approach, being realistic about your strengths and weaknesses and finding a way to contribute, and maintaining a temperate and positive attitude about your participation.'
  ],
  notDaddyBall: 'We are not a program about "Daddy-ball," "parent youth sports babysitting," game stress other than the game situation, or a misplaced focus on achievement being measured by a lucky hit, a bad call, or poor sportsmanship.',
  winLine: 'We work to win but don\'t mind losing "select" baseball games. We often discuss our success in terms of what our players do later or outside of our program.',

  quotes: [
    { q: 'To your credit, you have focused on measuring your success not by counting wins and losses, but by the success and accomplishments of your players once they graduate from your program.', by: 'Harold B., father of a 16U player' },
    { q: 'I just wanted to let you know that I made the Travis sophomore baseball team. I wouldn\'t have done it without all of the reps and opportunity you gave me.', by: 'Zachary Z., player' },
    { q: 'Michael still talks about playing for the Texans. I wanted you to know that you had a very positive influence on him.', by: 'Kay, parent' },
    { q: 'I can definitely see a difference in the young men who took this approach and those who remained with individual teams.', by: 'Joe P., parent' }
  ],

  outreach: {
    ms: 'The Fort Bend Texans Mississippi Outreach Program was established to provide an opportunity for young players to continue their educations by earning athletic scholarships. Working with local baseball coaches, we identify players to attend college showcase events in Texas, Georgia and Florida. The Fort Bend Texans provide travel expenses, lodging and food, and also cover the player\'s share of player team fees.',
    msGoal: 'Our goal is to raise $16,000 a year for this outreach.',
    schol: 'There are many players in our local community who are experiencing financial need. It is our goal to never turn away a player because of financial need. The Dennis & Velma Carter Memorial Scholarship Fund raises funds for players who demonstrate a desire to work hard, respect themselves and their peers, maintain their grades, and provide service back to the organization.',
    gear: 'The Texans donate gently used equipment and uniforms to HiS PRINT Ministries, which ships sporting equipment from its Pearland warehouse to teams in Croatia and the Balkans.'
  },

  travel: ['17U Perfect Game WWBA National Championship (Atlanta)', '16U Perfect Game WWBA National Championship (Atlanta)', '15U Perfect Game WWBA National Championship (Atlanta)', '14U USA Baseball Championships (West Palm Beach, Florida)', '13U Triple Crown World Series (Steamboat Springs, Colorado)', '12U Triple Crown World Series (Ogden, Utah)'],
  hs2024: ['Saints College Combine / Showcase', 'Saints Tournaments', 'RB Schreiner & Brookhaven Showcase', 'PG WWBA National Tournament', 'RB Blinn Showcase Tournament', 'RB 10+ College Coach Showcase'],

  fields: {
    practice: [['WSL Jr/Sr Field', 'Outdoor practices and tryouts'], ['Extreme Cages', 'Indoor practices'], ['Sandhill Park', 'Speed and agility training']],
    games: ['Bear Creek', 'Katy Park', 'Katy National & Katy American LL', 'Baseball USA']
  },

  faq: [
    ['What does the annual registration fee cover?', '$190, paid once per year and due at registration. It covers player insurance, 2 game jerseys, 1 practice jersey and 2 caps.'],
    ['What does my player need to bring?', 'The Fort Bend Texans provide the cap and jerseys. Players provide white pants, royal blue belts and royal blue socks.'],
    ['Who coaches my son\'s team?', 'We typically bring 3 to 6 coaches for practices and two coaches for games. All our coaches will get to know the players on each team and you will see them rotate at your games.'],
    ['Can parents help coach?', 'The Fort Bend Texans hire professional coaches to manage our teams and develop our players. Baseball matters such as play time and tournament availability go to the Head Coordinator, Brian Williams, not the game coach.'],
    ['How is playing time decided?', 'Players are put on the field on the basis of pursuing and achieving specific goals developed with their coaches. We provide equal opportunity for all players, but this does not generally translate to precisely equal innings, at-bats or pitch count.'],
    ['Can I pay by cash or check?', 'Cash and check payments must be approved in advance by Coach Williams. Once approved, contact treasurer@fortbendtexans.com for registration instructions.']
  ],

  /* News: the club's own posts, shortened. d = date posted on fortbendtexans.com */
  news: [
    { d: '2026-11-09', t: '2027 Spring Tryouts, Lower Division', x: 'Tryouts for 9U through 14U were held Tuesday, December 1 and Tuesday, December 8 at 5350 New Territory Blvd, Field S8. New teams are forming at 9U and 10U for spring.', tag: 'Tryouts', full: 'flyer-2027', link: 'tryouts.html' },
    { d: '2026-08-31', t: 'Open High School Tryouts', x: 'Looking for a few more players. Open tryouts during Wednesday practices, 6:30 to 8:00, at New Territory Sports, Field S8.', tag: 'Tryouts', link: 'tryouts.html' },
    { d: '2025-05-13', t: 'Herman Hernandez named First Team Pitcher, District 20-6A', x: 'Congratulations to Herman Hernandez (George Ranch, class of 2025) on his season awards: District 20-6A First Team Pitcher, George Ranch Co-Outstanding Pitcher, District 20-6A Academic All District and THSCA Academic All State Honorable Mention.', tag: 'Honors', img: 'news/hernandez-plaque', w: 768, h: 1024 },
    { d: '2025-05-12', t: '10U Finalist in the Bombs for Moms Tournament', x: 'Congratulations to the 10U for their success on the weekend at the USSSA Bombs for Moms tournament.', tag: 'Results', img: 'photos/t10-bombs-2025', w: 1320, h: 1382 },
    { d: '2025-02-12', t: 'Herman Hernandez Signs with Richland College', x: 'Congratulations to Herman Hernandez on his signing to play baseball and continue his education at Richland College.', tag: 'Signings', img: 'news/hernandez-signing', w: 798, h: 610 },
    { d: '2025-02-05', t: 'Mikey Lewis Signs with Dillard University', x: 'Congratulations to Mikey Lewis on his signing to continue his education and play ball at Dillard University.', tag: 'Signings', full: 'lewis-graphic' },
    { d: '2025-02-01', t: 'James Trammel Signs with Schreiner University', x: 'Congratulations to James Trammel on his signing to play baseball and football while he continues his education at Schreiner University.', tag: 'Signings', img: 'news/trammel-signing', w: 1278, h: 1400 },
    { d: '2024-03-25', t: '14U White, Silver Finalist at the Big Dawg Classic', x: 'Congrats to the 14U White on a great weekend.', tag: 'Results', img: 'photos/t14-bigdawg-2024', w: 1225, h: 853 },
    { d: '2023-06-21', t: '13U Win Father\'s Day Classic', x: 'Congratulations to the 13U on winning the Scrap Yard Father\'s Day Classic.', tag: 'Results', img: 'photos/t13-fathers-2023', w: 640, h: 480 },
    { d: '2023-03-07', t: '10U Finalists in the USSSA March Mayhem', x: 'Congratulations to the 10U who were finalists in the USSSA March Mayhem tournament.', tag: 'Results', img: 'photos/t10-mayhem-2023', w: 1224, h: 689 },
    { d: '2023-03-07', t: '10U Finalist in the Perfect Game February Classic at Premier', x: 'Congratulations to the 10U who were finalists in the Perfect Game February Classic at Premier.', tag: 'Results', img: 'photos/t10-pgfeb-2023', w: 1600, h: 1200 },
    { d: '2022-06-28', t: 'Mississippi Outreach Ministry College Signees', x: 'Two class of 2022 participants in our Mississippi Outreach Program have signed to continue their education while playing baseball in college: Terrance Johnson with Alcorn State University and Rashad McCroy with Mountain View College in Dallas.', tag: 'Signings', img: 'news/johnson-mccroy', w: 913, h: 514 },
    { d: '2022-06-26', t: '14U Blue Win Daytona Beach World Series', x: 'Undefeated 14U Blue take home the gold. The Fort Bend Texans 14U Blue went 7-0 to win the 2022 Daytona Beach World Series.', tag: 'Results', img: 'photos/t14-daytona-2022', w: 1342, h: 1007 },
    { d: '2022-04-18', t: '14U Blue Wins VTool Easter Tourney', x: 'Congratulations to the Fort Bend Texans 14U Blue on winning the Open Division of the VTool Easter Weekend Tournament.', tag: 'Results', img: 'photos/t14-easter-2022', w: 1439, h: 1092 },
    { d: '2021-09-20', t: 'Bryceson Williams Signs with Southwestern University', x: 'Congratulations to Bryceson Williams (P/3B/OF, Stephen F. Austin High School class of 2021) and his family on his signing a letter of intent to play baseball and continue his education at Southwestern University.', tag: 'Signings', img: 'news/bwilliams-signing', w: 1400, h: 788 },
    { d: '2021-07-12', t: '11U Win PGBA July Blast', x: 'Congratulations to the 11U team on winning the PGBA July Blast. Way to go, boys.', tag: 'Results', img: 'photos/t11-blast-2021', w: 1224, h: 815 },
    { d: '2021-07-05', t: 'Victor Clay Signs with Rust College', x: 'Congratulations to Victor Clay (2B, George Ranch High School class of 2021) on his athletic scholarship and letter of intent to play baseball for Rust College in Holly Springs, Mississippi.', tag: 'Signings', img: 'news/clay-signing', w: 1158, h: 1280 },
    { d: '2021-07-05', t: 'Alex Garcia and Andy Martinez Sign with Illinois Tech', x: 'Alex Garcia (P, George Ranch class of 2021) and Andy Martinez (P/3B, Strake Jesuit class of 2021) each signed a letter of intent to play baseball at Illinois Institute of Technology.', tag: 'Signings', img: 'news/garcia-signing', w: 1400, h: 840 },
    { d: '2021-06-28', t: '13U Blue Win the PG Young Slugger Series', x: 'Congrats to the 13U Blue on winning the 2021 Perfect Game Dick\'s Sporting Goods Young Slugger Series.', tag: 'Results', img: 'photos/t13-slugger-2021', w: 1600, h: 1198 },
    { d: '2021-04-19', t: '14U Five Tool Tourney Champs', x: 'Congratulations to the 14U on winning the Five Tool Youth Super 20 National Qualifier Division II Tournament, April 16 to 18.', tag: 'Results', img: 'photos/t14-fivetool-2021', w: 1600, h: 1066 },
    { d: '2020-12-07', t: '17U Tourney Champs', x: 'Congrats to the 17U team on their exciting extra inning championship win on December 6. The win was a wonderful finale for our graduating seniors. Go Texans!', tag: 'Results', img: 'photos/t17-tbt-2020', w: 1280, h: 960 },
    { d: '2020-10-19', t: 'Perfect Game All Tournament Players', x: 'Named Perfect Game Fall All Tournament players: Cord Copley, Alexander Burnell, Taylor Brown and Cayden Dare (2020 PG South Elite Fall Championship), and Diego DeLeon, Alejandro Garcia, Andy Martinez and Joey Gutierrez (2020 WWBA South Qualifier).', tag: 'Honors' },
    { d: '2019-12-08', t: '14U Blue Tourney Champs', x: 'Congratulations to the 14U Blue on winning their division in the 2019 KNLL Toys for Tots Tournament. What a great way to end the season, and a great event to support less fortunate children in our community.', tag: 'Results', img: 'photos/t14-toys-2019', w: 1600, h: 1200 },
    { d: '2019-06-23', t: '16U Tournament Champions', x: 'Congratulations to the Fort Bend Texans 16U on winning the Saints National 6 day College Coaches Showcase Tournament at Constellation Field.', tag: 'Results', img: 'photos/t16-saints-2019', w: 1600, h: 1200 },
    { d: '2019-06-23', t: '13U Blue Sweep the Nations State Tournament', x: 'Congratulations to the 13U Blue team on their 5-0 sweep to win the 13U Select Division of the Nations Baseball Texas State Tournament.', tag: 'Results', img: 'photos/t13-nations-2019', w: 1600, h: 1200 },
    { d: '2018-12-06', t: 'Porter Cox Commits to SFA', x: 'Congratulations to Porter Cox (OF, Stephen F. Austin High School class of 2019) and his family on his decision to continue his academic and athletic career at Stephen F. Austin State University.', tag: 'Signings', img: 'news/cox-signing', w: 1400, h: 788 },
    { d: '2017-07-04', t: 'Spencer Griffin Signs with the LA Angels', x: 'Congratulations to Spencer Griffin (Travis High School class of 2015) and his family on his official signing with the LA Angels. Spencer was the Angels\' 16th round pick in the 2017 Major League Baseball Draft.', tag: 'Pros', img: 'news/griffin-signing', w: 1120, h: 1400 }
  ],

  gallery: [
    ['t14-daytona-2022', 1342, 1007, '14U Blue, 2022 Daytona Beach World Series champions (7-0)'],
    ['t10-bombs-2025', 1320, 1382, '10U, USSSA Bombs for Moms finalists, May 2025'],
    ['t16-saints-2019', 1600, 1200, '16U at Constellation Field, Saints National showcase champions, June 2019'],
    ['t14-fivetool-2021', 1600, 1066, '14U, Five Tool Youth Super 20 National Qualifier champions, April 2021'],
    ['t13-slugger-2021', 1600, 1198, '13U Blue, PG Young Slugger Series champions, June 2021'],
    ['t14-bigdawg-2024', 1225, 853, '14U White, Big Dawg Classic silver finalists, March 24, 2024'],
    ['t14-easter-2022', 1439, 1092, '14U Blue, VTool Easter Weekend champions, April 2022'],
    ['t17-huddle-2020', 1280, 960, '17U huddle, December 2020'],
    ['t11-blast-2021', 1224, 815, '11U, PGBA July Blast champions, July 2021'],
    ['t17-tbt-2020', 1280, 960, '17U, tournament champions, December 6, 2020'],
    ['t10-pgfeb-2023', 1600, 1200, '10U, Perfect Game February Classic finalists, February 2023'],
    ['t13-nations-2019', 1600, 1200, '13U Blue, Nations Baseball Texas State champions, June 2019'],
    ['t14-toys-2019', 1600, 1200, '14U Blue, KNLL Toys for Tots division champions, December 2019'],
    ['t10-mayhem-2023', 1224, 689, '10U, USSSA March Mayhem finalists, March 2023'],
    ['t14-prayer-2020', 769, 513, '14U Blue, July 2020'],
    ['t13-fathers-2023', 640, 480, '13U, Scrap Yard Father\'s Day Classic champions, June 2023'],
    ['t14-blue-2020', 573, 382, '14U Blue, tournament champions, July 2020'],
    ['t14-usssa-2018', 577, 433, '14U at the USSSA Baden Baseball Championships, October 2018']
  ],

  /* Skills School: a real Texans program (practice only, no games). Current price is not posted, so prices here are samples. */
  skills: {
    what: 'Skills School is practice only, with no games. Skills School players train with the Texans coaches but are not on an active FBT roster.',
    lastPrice: 'Last posted price: $950 for the Fall 2022 Lower Division Skills School.',
    groups: ['Lower Division, 9U to 14U', 'High School, 15U to 18U'],
    sessions: [
      { id: 'sp', name: 'Spring / Summer 2027 Skills School', when: 'Practices on the Lower Division calendar, January 13 to July 1', price: 950 },
      { id: 'fa', name: 'Fall 2027 Skills School', when: 'Fall season practices', price: 950 }
    ],
    week: [['Speed and agility', 'With Coach Courtney Hawkins. Sandhill Park.'], ['Fielding and hitting', 'Outdoor practices at WSL Jr/Sr Field.'], ['Indoor work', 'One weekly practice indoors at Extreme Cages when the season calls for it.']]
  },

  /* SAMPLE: made up to show how a team schedule would look. */
  sampleSchedule: [
    ['2027-01-13', 'First practice of the Spring/Summer season', 'WSL Jr/Sr Field', '6:00 pm', 'real'],
    ['2027-01-18', 'Speed and agility', 'Sandhill Park', '6:00 pm', 'sample'],
    ['2027-02-27', 'Tournament weekend', 'Baseball USA', 'Times posted Thursday', 'sample'],
    ['2027-03-13', 'Tournament weekend', 'Katy Park', 'Times posted Thursday', 'sample'],
    ['2027-04-03', 'Tournament weekend', 'Bear Creek', 'Times posted Thursday', 'sample'],
    ['2027-05-05', 'High School Division season begins', 'WSL Jr/Sr Field', '6:30 pm', 'real'],
    ['2027-07-01', 'Last day of the 10U to 13U season', '', '', 'real'],
    ['2027-08-04', 'Last day of the 14U and High School seasons', '', '', 'real']
  ],

  samplePlayer: { id: 'sample', n: 'Sample Player', no: '00', cls: 2028, pos: 'SS / RHP', sample: true,
    meas: [['Height / weight', '6\'0" / 175'], ['Bats / throws', 'R / R'], ['60 yard', '6.9'], ['Exit velocity', '91 mph'], ['Fastball', '84 to 86'], ['Infield velocity', '85 mph'], ['GPA', '3.8']],
    events: ['Saints College Combine / Showcase', 'PG WWBA National Tournament', 'RB 10+ College Coach Showcase'] }
};
