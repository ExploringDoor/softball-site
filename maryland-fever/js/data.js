/* Maryland Fever Softball. Every block names the page it was read from (Dec 24, 2026).
   SITE = sites.google.com/view/marylandfeversoftball   F07 = the Fever 2007 team's own site   FB = facebook.com/MarylandFever */
window.MF = {
  club: {
    name: 'Maryland Fever Softball',
    /* SITE /home and /teams-team-pages (Leadership Contact) */
    coordinator: 'Gary Williams', role: 'Fever Travel Coordinator', phone: '410-935-0899', email: 'williams.gary@gmail.com',
    /* SITE /sponsorships */
    clubEmail: 'mdfever@outlook.com',
    facebook: 'https://www.facebook.com/MarylandFever',
    /* SITE /fields */
    home: { name: 'Western Regional Park', address: '14800 Carrs Mill Rd., Woodbine, MD 21723' }
  },

  /* SITE /home and /teams-team-pages, 2026 to 2027 list. "Ryan" is the team name on SITE and FB for Coach Ryan Dick's team. */
  ages: [
    { id: '18', label: '18U', tone: 18, cut: 'img/cut/18ulfl.webp', w: 1100, h: 925, teams: ['18u-piller', '18u-bonier'],
      cap: 'First place, Love\u00a0for\u00a0Lauren, October\u00a02026', alt: 'Eleven 18U Fever players with medals and a plaque, in white jerseys with Maryland flag sleeves' },
    { id: '14', label: '14U', tone: 14, cut: 'img/photos/14u-wide.webp', w: 1280, h: 640, photo: 1, teams: ['14u-williams'],
      cap: '14U Williams, our A / National team', alt: 'The 14U Williams team in black Fever jerseys, lined up with bats and gloves' },
    { id: '13', label: '13U', tone: 13, cut: 'img/cut/13d.webp', w: 977, h: 646, go: '13u-ryan', teams: ['13u-miller', '13u-ryan'],
      cap: '13U Ryan, one of our two 13U teams', alt: 'The 13U Ryan team in red Fever Softball shirts' },
    { id: '11', label: '11U', tone: 11, cut: 'img/cut/11u.webp', w: 973, h: 912, teams: ['11u-faulkner'],
      cap: '11U Faulkner', alt: 'The 11U Faulkner team and coaches in red Fever Softball shirts' },
    { id: '10', label: '10U', tone: 10, cut: 'img/cut/10u.webp', w: 1100, h: 853, teams: ['10u-fiorelli'],
      cap: '10U Fiorelli, Fall CML champions, November 2026', alt: 'The 10U Fiorelli team holding out their championship rings' }
  ],
  teams: {
    '18u-piller': { age: '18', name: '18U Piller', coach: 'Jimmy Piller', assts: ['Norm Simpkins', 'David Seaton'], level: 'B', photo: 'img/photos/18u-piller.webp', w: 951, h: 720, framed: true,
      link: 'https://www.instagram.com/md_fever_piller/', linkText: '@md_fever_piller on Instagram' },
    '18u-bonier': { age: '18', name: '18U Bonier', coach: 'Tom Bonier', level: 'B', cut: 'img/cut/18b.webp', w: 1100, h: 723, photo: 'img/photos/18u-bonier.webp',
      link: 'https://www.facebook.com/profile.php?id=100094244446363', linkText: '18U Bonier on Facebook' },
    '14u-williams': { age: '14', name: '14U Williams', coach: 'Gary Williams', level: 'A / National', photo: 'img/photos/14u-williams.webp', w: 1280, h: 971, framed: true,
      link: 'https://www.facebook.com/FeverNational', linkText: 'Fever National on Facebook', extra: 'Coach Williams is also the Fever travel coordinator.' },
    '13u-miller': { age: '13', name: '13U Miller', coach: 'Josh Miller', level: 'A', photo: 'img/photos/13u-miller.webp', w: 423, h: 320, framed: true, small: true,
      link: 'https://www.facebook.com/profile.php?id=61562720936839', linkText: '13U Miller on Facebook',
      /* SITE /fever-sponsored-tournaments, 2026 finishers, 12O */
      result: { h: 'Second in 12 Open at the 2026 Fever tournament', p: 'Coach Miller\'s 12U team finished second at our own Eastern National Qualifier in June 2026.' } },
    '13u-ryan': { age: '13', name: '13U Ryan', coach: 'Ryan Dick', ask: 'Ryan', level: 'C', cut: 'img/cut/13d.webp', w: 977, h: 646, photo: 'img/photos/13u-ryan.webp',
      link: 'https://www.facebook.com/profile.php?id=61577987634145', linkText: '13U Ryan on Facebook' },
    '11u-faulkner': { age: '11', name: '11U Faulkner', coach: 'Randy Faulkner', cut: 'img/cut/11u.webp', w: 973, h: 912, photo: 'img/photos/11u-faulkner.webp',
      link: 'https://www.facebook.com/profile.php?id=61566291087026', linkText: '11U Faulkner on Facebook' },
    '10u-fiorelli': { age: '10', name: '10U Fiorelli', coach: 'Evan Fiorelli', cut: 'img/cut/10u.webp', w: 1100, h: 853, photo: 'img/photos/10u-fall-champions-2026.webp',
      link: 'https://www.facebook.com/MDFever10u', linkText: 'MD Fever 10U on Facebook',
      /* FB post, Nov 8, 2026 */
      result: { h: 'Fall CML Tournament Champions', p: 'Won November 8, 2026, with the rings to show for it.' } }
  },

  /* SITE /fever-sponsored-tournaments and FB post, Dec 11, 2026 */
  frenzy: {
    register: 'https://mdsoftball.com/pages/event/detail/6900681507', fee: 695,
    facts: [['When', 'Saturday and Sunday, June 5 and 6, 2027'], ['Who', '10U, 12U, 14U, 16U and 18U Open'], ['Where', 'Western Regional Park, Alpha Ridge Park and surrounding fields'], ['Entry', '$695 a team, 4 game guarantee'], ['At the gate', 'No gate fees'], ['On the field', '2 umpires every game, MVP medals'], ['What is at stake', 'Berths to USA Softball "A" Eastern Nationals in each age group']],
    years: [
      { y: 2026, n: 53, d: [['10 Open', 'East Coast Elite', 'Panthers Select Black'], ['12 Open', 'Starz Gold 12U Buxton', 'Maryland Fever 12U Miller'], ['14 Open', 'Athletics Mercado Dolby 2030', 'Delmarva Freedom 13U'], ['16 Open', 'MD Stars Fastpitch 2029', 'Northern Calvert Fury 16U Hall'], ['18 Open', 'Heartbreakers 18U Gold National', 'Olney Cougars 16U Anderson']] },
      { y: 2025, out: 'Rain', note: 'Cancelled because of rain.' },
      { y: 2024, n: 49, d: [['10 Open', 'Empire State Huskies 10U Wheatley', 'Edge Softball'], ['12 Open', 'Brunswick Steam 12U Lowery', 'Heartbreakers 12U'], ['14 Open', 'Carolina Naturals', 'MD Stars 14U Parson'], ['16 Open', 'Maryland Fever 2007', 'Gold Coast Hurricanes 16U Pfistner'], ['18 Open', '18U Heartbreakers Gold National', 'Empire State Huskies']] },
      { y: 2023, n: 33, d: [['10 Open', 'Edge Softball', 'TNT Maryland'], ['12 Open', 'Freedom Firebirds 2010', 'Olney Cougars DiNenna'], ['14 Open', 'Northern Calvert Fury Sypolt', 'Maryland Fever'], ['16 Open', 'Maryland Fever 2007', 'Freedom Firebirds Connor'], ['18 Open', '18U Heartbreakers Gold National', 'Heartbreakers 18U Elite']] },
      { y: 2022, n: 27, note: '14U, 16U and 18U only that year.', d: [['14 Open', '5 Star', 'Maryland Fever 2007'], ['16 Open', 'Maryland Thunderbolts', 'Virginia Stars Cardinale'], ['18 Open', 'Heartbreakers Gold', 'East Coast Titans 18U']] },
      { y: 2021, out: 'Covid', note: 'Called off because of Covid.' },
      { y: 2020, out: 'Covid', note: 'Called off because of Covid.' },
      { y: 2019, n: 51, note: 'Teams from Delaware, New Jersey, Maryland, Pennsylvania and Virginia.', d: [['12U', 'Delaware Swoop', 'Wagner\'s 12U'], ['14U', 'PA Outlaws Gold', 'Wagner\'s 14U'], ['16U', 'Delaware Magic 16U', 'Phoenix Warriors Jones 16U'], ['18U', 'Gold Coast Hurricanes Wilkens 18A', 'Olney Cougars 18U Black']] }
    ]
  },

  /* SITE /fever-college-players. Names, years and colleges as listed, spelling of colleges tidied. */
  college: [
    [2026, [['Hailey Facchine', 'Frostburg State University'], ['Lila Moxley', 'Stevenson University'], ['Olivia Smith', 'Notre Dame of Maryland University'], ['Brooke Sullivan', 'Potomac State']]],
    [2025, [['Kaylee Fischer', 'CCBC Catonsville'], ['Kendall Jackman', 'Lancaster Bible College'], ['Mallory Johnson', 'Penn State Berks'], ['Emma Lane', 'Stevenson University'], ['Ryley Winebrunner', 'Stevenson University']]],
    [2024, [['Kayla Musgrove', 'CCBC Catonsville'], ['Jaynie Simpkins', 'Allegany College of Maryland'], ['Gina Sullivan', 'Carolina University'], ['Abby Webb', 'CCBC Catonsville']]],
    [2023, [['Piper Barnes', 'Frederick Community College'], ['Cassidy Barth', 'CCBC Catonsville'], ['Jordan Bayles', 'Howard Community College'], ['Rachel Cox', 'CCBC Catonsville'], ['Jocelyn DeMoss', 'Carolina University'], ['Ashleigh Gerber', 'Shenandoah University']]],
    [2022, [['Maison Burton', 'Lincoln University, PA'], ['Abby Sanders', 'Lebanon Valley College']]],
    [2021, [['Cam Cropper', 'CCBC Catonsville'], ['Kaylie Magill', 'Juniata College']]],
    [2020, [['Savannah Bayles', 'Washington Adventist University'], ['Emily Clapsaddle', 'Chatham University'], ['Ellie Henneberg', 'Bowie State University'], ['Bri Hoskinson', 'CCBC Catonsville'], ['Jenna Jew', 'Syracuse University (club)'], ['Erin McGuire', 'CCBC Catonsville'], ['Samantha Smith', 'Pfeiffer University'], ['Mary Wagenblast', 'University of Scranton']]],
    [2019, [['Tatum Barrass', 'Bethany College'], ['Julia Colton', 'UMBC'], ['Jenna Kenyon', 'Cairn University']]],
    [2015, [['Alexis Burke', 'Notre Dame College'], ['Kinsey Johnson', 'Virginia Tech'], ['Casey Kidwell', 'CCBC Catonsville'], ['Kortney Thomas', 'Bluffton University'], ['Cat Ramagnano', 'Chesapeake College'], ['Toria Yan', 'MIT'], ['Abby Zalucki', 'Gettysburg College']]],
    [2014, [['Emily Bowman', 'Swarthmore College'], ['Alex Herschman', 'McDaniel College'], ['Ali Krizmanich', 'West Virginia University (club)'], ['Kayli Paugh', 'Hood College'], ['Kaya Roberts', 'Point Park University']]],
    [2013, [['Nicole Bradford', 'Frostburg State University'], ['Maddie Gravanda', 'CCBC'], ['Briana Jones', 'Morgan State University'], ['Marissa Saglimbeni', 'Hood College'], ['Morgan Wolfe', 'Stevenson University']]],
    [2012, [['Kim Dorsey', 'Salisbury University'], ['Sammi O\'Connor', 'CCBC']]],
    [2011, [['Kaitlyn Griffith', 'George Mason University'], ['Amanda Segrist', 'Indiana University of Pennsylvania']]],
    [2010, [['Casey Schmidt', 'Grove City College (volleyball and softball)']]],
    [2008, [['Lindsay Brown', 'Salisbury University']]]
  ],
  /* SITE lists her under two different years, so no year is shown */
  collegeNoYear: [['Hailey Seaton', 'SUNY Fredonia']],
  /* Portraits: F07 /home/roster (name and photo in the same block). Honors: F07 /home/high-school-highlights.
     Kinsey Johnson facts: hokiesports.com/sports/softball/roster/kinsey-johnson/9141 (bio names WHC Fever 18UA) */
  featured: [
    { n: 'Hailey Facchine', c: 'Frostburg State University', y: 2026, img: 'img/alumni/hailey-facchine.webp', note: 'Carroll County Pitcher of the Year at Manchester Valley High School.' },
    { n: 'Olivia Smith', c: 'Notre Dame of Maryland University', y: 2026, img: 'img/alumni/olivia-smith.webp', note: 'First team all county outfielder at Manchester Valley High School.' },
    { n: 'Brooke Sullivan', c: 'Potomac State', y: 2026, img: 'img/alumni/brooke-sullivan.webp', note: 'Pitcher and second base for Fever 2007. Westminster High School.' },
    { n: 'Emma Lane', c: 'Stevenson University', y: 2025, img: 'img/alumni/emma-lane.webp', note: 'Number 7 for Fever 2007.' },
    { n: 'Kinsey Johnson', c: 'Virginia Tech', y: 2015, note: 'River Hill High School, Howard County Player of the Year, then the outfield at Virginia Tech.' }
  ],

  /* SITE /high-schools-represented */
  schools: [
    ['Howard County', ['Atholton', 'Centennial', 'Glenelg', 'Hammond', 'Howard', 'Marriotts Ridge', 'Mt. Hebron', 'Oakland Mills', 'Reservoir', 'River Hill']],
    ['Private schools', ['Archbishop Spalding', 'Chapelgate Christian Academy', 'Glenelg Country School', 'Good Counsel', 'McDonogh', 'Mount de Sales', 'Notre Dame Prep']],
    ['Carroll County', ['Century', 'Francis Scott Key', 'Liberty', 'Manchester Valley', 'South Carroll', 'Westminster']],
    ['Anne Arundel County', ['Arundel', 'Chesapeake', 'Glen Burnie', 'North County']],
    ['Frederick County', ['Frederick', 'Linganore', 'Oakdale']],
    ['Montgomery County', ['Albert Einstein', 'Magruder', 'Sherwood']],
    ['Baltimore County', ['Catonsville', 'Lansdowne']]
  ],

  /* F07 /home/accomplishments, in the order printed there */
  trophies: [
    { d: 'June 2025', t: 'USA Independence Showcase', p: 'Silver Bracket Champions', w: 'Hagerstown', r: '5-2', img: 'img/photos/fever-2007-2025-independence.webp', s: 1 },
    { d: 'October 2024', t: 'USA Softball Fall Fest', p: 'First place', w: 'Essex', r: '5-0', img: 'img/photos/fever-2007-2024-fall-fest.webp', s: 1 },
    { d: 'June 2024', t: 'Maryland Fever Tournament', p: 'First place', w: 'Woodbine', r: '6-0', img: 'img/photos/fever-2007-2024-fever.webp', s: 1 },
    { d: 'May 2024', t: 'USSSA Play 2 Remember', p: 'First place', w: 'Columbia', r: '5-1', img: 'img/photos/fever-2007-2024-play-2-remember.webp', s: 1 },
    { d: 'February 2024', t: 'Presidents Day Duel, 18U', p: 'First place', w: 'Gambrills', r: '2-0', s: 1 },
    { d: 'November 2023', t: 'USSSA Turning Back Time, 18U', p: 'Finalist', w: 'Laurel', r: '5-1', img: 'img/photos/fever-2007-2023-turning-back-time.webp' },
    { d: 'July 2023', t: 'USSSA Summer Sizzler, 18U', p: 'Finalist', w: 'Elkridge', r: '5-1' },
    { d: 'July 2023', t: 'USSSA Firecracker', p: 'Finalist', w: 'Ellicott City', r: '4-0' },
    { d: 'June 2023', t: 'Maryland Fever National Qualifier', p: 'First place', w: 'Woodbine', r: '5-1-1', img: 'img/photos/fever-2007-2023-fever.webp', s: 1 },
    { d: 'May 2023', t: 'USSSA Play to Remember', p: 'First place', w: 'Laurel', r: '5-1-1', img: 'img/photos/fever-2007-2023-play-to-remember.webp', s: 1 },
    { d: 'September 2022', t: 'USSSA Fall Brawl', p: 'First place', w: 'Ellicott City', r: '6-0', img: 'img/photos/fever-2007-2022-fall-brawl.webp', s: 1 },
    { d: 'July 2022', t: 'USA Softball Rip It and Grip It', p: 'First place', w: 'Hagerstown', r: '6-1', img: 'img/photos/fever-2007-2022-rip-it.webp', s: 1 }
  ],

  /* FB posts (dates as posted), SITE /home, SITE /fever-open-practices-tryouts */
  year: [
    { m: 'Feb', v: 24, t: 'Winter workouts', p: 'Fever teams train virtually year round. In February they train indoors, with younger and older girls in the same gym.', img: 'img/photos/winter-workout-2024.webp', w: 1328, h: 722, cap: 'February 17, 2024', alt: 'About fifty Fever players of all ages in red shirts on gym bleachers' },
    { m: 'May', v: 66, t: 'Spring tournaments', p: 'Fever 2007 won USSSA Play to Remember in Laurel in May 2023, then Play 2 Remember in Columbia in May 2024.', img: 'img/photos/fever-2007-2024-play-2-remember.webp', w: 1100, h: 618, cap: 'Fever 2007, May 2024', alt: 'Fever 2007 players with medals and a champions plaque' },
    { m: 'Jun', v: 82, t: 'Fever Frenzy', p: 'We host. June 5 and 6, 2027, 10U to 18U Open, at Western Regional Park, Alpha Ridge and nearby fields. Open practices for the next season start in June too.', href: 'fever-frenzy.html', link: 'Fever Frenzy details', img: 'img/photos/plate-meeting.webp', w: 1280, h: 934, cap: 'Plate meeting at the Fever tournament', alt: 'Coaches, players and umpires meeting at home plate, seen through the backstop' },
    { m: 'Jul', v: 95, t: 'Tryouts', p: 'Open practices and tryouts for the next season carry on through July.', href: 'tryouts.html', link: 'Tryout information' },
    { m: 'Aug', v: 88, t: 'Showcase and clinic', p: 'On August 14, 2026 we held a Summer Showcase and Instructional Clinic with The Softball Warehouse at Western Regional Park. Eight college programs were on the list.', href: 'recruiting.html', link: 'For college coaches' },
    { m: 'Sep', v: 74, t: 'Into the fall', p: 'Fever 2007 went 6 and 0 to win the USSSA Fall Brawl in Ellicott City in September 2022.', img: 'img/photos/fever-2007-2022-fall-brawl.webp', w: 899, h: 899, cap: 'Fever 2007, September 2022', alt: 'Fever 2007 players holding a tournament champion plaque' },
    { m: 'Oct', v: 54, t: 'Fall ball', p: 'On October 3 and 4, 2026 our 18U girls went to Westminster and took first place at Love for Lauren.', href: 'teams.html', link: 'Meet the 18U teams', img: 'img/photos/18u-love-for-lauren-2026.webp', w: 1128, h: 882, cap: '18U, October 2026', alt: 'Eleven 18U Fever players with medals and a plaque on the field at night' },
    { m: 'Nov', v: 38, t: 'One more trophy', p: 'On November 8, 2026, 10U Fiorelli finished the fall as CML Tournament Champions.', href: 'team-10u-fiorelli.html', link: 'Meet 10U Fiorelli', img: 'img/photos/10u-fall-champions-2026.webp', w: 670, h: 700, cap: '10U Fiorelli, November 2026', alt: '10U Fiorelli players holding out their rings in front of a red maple' }
  ],
  /* FB posts */
  news: [
    { d: 'December 11, 2026', t: 'Fever Frenzy is open for 2027', p: 'June 5 and 6, 2027 in Woodbine. USA Softball Eastern National Qualifier, 10U to 18U Open. $695, four game guarantee, no gate fees.', href: 'fever-frenzy.html', link: 'Enter a team', logo: 1 },
    { d: 'November 8, 2026', t: '10U Fiorelli win the Fall CML Tournament', p: 'Champions, with the rings to prove it.', img: 'img/photos/10u-fall-champions-2026.webp', w: 670, h: 700, alt: '10U Fiorelli players holding out their rings in front of a red maple', href: 'team-10u-fiorelli.html', link: 'Meet 10U Fiorelli' },
    { d: 'October 3 and 4, 2026', t: '18U takes first at Love for Lauren', p: 'First place in Westminster, ahead of the Westminster Rockets.', img: 'img/photos/18u-love-for-lauren-2026.webp', w: 1128, h: 882, alt: 'Eleven 18U Fever players with medals and a plaque on the field at night', href: 'teams.html', link: 'Both 18U teams' },
    { d: 'August 14, 2026', t: 'Summer Showcase and Instructional Clinic', p: 'Held with The Softball Warehouse at Western Regional Park, with eight college programs on the list.' , href: 'recruiting.html', link: 'For college coaches' },
    { d: 'June 2026', t: '53 teams came to Woodbine', p: 'Our tournament awarded berths to USA "A" Eastern Nationals in all five age groups. Fever 12U Miller finished second in 12 Open.', href: 'fever-frenzy.html#results', link: 'All the finishers' }
  ],

  /* SITE /fields (field list), hcpss.org/schools (school addresses), howardcountymd.gov (community center) and SITE /weather-lines (Howard County Recreation and Parks inclement weather numbers) */
  rain: { WR: '410-313-4372', CEN: '410-313-4454', ROCK: '410-313-4455', SAV: '410-313-4456', SCH: '410-313-4458', MEAD: '410-313-2727', PS: '410-313-6827' },
  fields: [
    ['Western Regional Park', '14800 Carrs Mill Rd., Woodbine, MD 21723', 'WR', 'Our home field'],
    ['Alpha Ridge Park', '11685 East Old Frederick Road, Marriottsville, MD 21104', 'WR', 'Fever Frenzy field'],
    ['Bushy Park Elementary', '14601 Carrs Mill Road, Glenwood, MD 21738', 'PS'],
    ['Centennial Park East', 'Woodland Road, Columbia, MD', 'CEN'], ['Centennial Park North', 'Old Annapolis Road, Columbia, MD', 'CEN'], ['Centennial Park South', '10000 Route 108, Columbia, MD', 'CEN'], ['Centennial Park West', 'Centennial Lane, Columbia, MD', 'CEN'],
    ['Clarksville Elementary', '12041 Route 108, Clarksville, MD 21029', 'PS'], ['Clarksville Middle', '6535 South Trotter Road, Clarksville, MD 21044', 'PS'],
    ['Cradlerock Elementary', '6700 Cradlerock Way, Columbia, MD 21045', 'PS'], ['Dayton Oaks Elementary', '4691 Ten Oaks Road, Dayton, MD 21036', 'SCH'],
    ['Folly Quarter Middle', '13500 Triadelphia Road, Ellicott City, MD 21042', 'PS'], ['Fulton Elementary', '11600 Scaggsville Rd., Fulton, MD 20759', 'PS'], ['Glenelg High', '14025 Burntwoods Road, Glenelg, MD 21737', 'PS'],
    ['Gary J. Arthur Community Center', '2400 Route 97, Cooksville, MD 21723'], ['Glenwood Middle', '2680 Route 97, Glenwood, MD 21738', 'PS'], ['Harper\'s Choice Middle', '5450 Beaverkill Road, Columbia, MD 21044', 'PS'],
    ['Jeffers Hill Elementary', '6001 Tamar Drive, Columbia, MD 21045', 'PS'], ['Kiwanis-Wallas Park', '3300 Norbert\'s Way, Ellicott City, MD'], ['Lime Kiln Middle', '11650 Scaggsville Road, Fulton, MD 20759', 'PS'],
    ['Lisbon Elementary', '15901 Frederick Road, Woodbine, MD 21797', 'PS'], ['Long Reach High', '6101 Old Dobbin Lane, Columbia, MD 21045', 'PS'], ['Longfellow Elementary', '5470 Hesperus Drive, Columbia, MD 21044', 'PS'],
    ['Manor Woods Elementary', '11575 Frederick Road, Ellicott City, MD 21042', 'PS'], ['Meadowbrook Park', '5001 Meadowbrook Lane, Ellicott City, MD 21043', 'MEAD'], ['Mount Hebron High', '9440 Old Frederick Road (Route 99), Ellicott City, MD 21042', 'PS'],
    ['Mount View Middle', '12101 Woodford Dr., Marriottsville, MD 21104', 'PS'], ['Oakland Mills High', '9410 Kilimanjaro Road, Columbia, MD 21045', 'PS'], ['Oakland Mills Middle', '9540 Kilimanjaro Road, Columbia, MD 21045', 'PS'],
    ['Phelps Luck Elementary', '5370 Oldstone Court, Columbia, MD 21045', 'PS'], ['Pointers Run Elementary', '6600 South Trotter Road, Clarksville, MD 21044', 'PS'], ['Reservoir High', '11550 Scaggsville Road, Fulton, MD 20759', 'PS'],
    ['River Hill High', '12101 Route 108, Clarksville, MD 21029', 'PS'], ['Rockburn Branch Park East', '5400 Landing Road, Elkridge, MD 21075', 'ROCK'], ['Rockburn Branch Park West', '6105 Rockburn Branch Park Road, Elkridge, MD 21075', 'ROCK'],
    ['Running Brook Elementary', '5215 W. Running Brook Road, Columbia, MD 21044', 'PS'], ['Savage Park', '8400 Fair Street, Savage, MD 20763', 'SAV'], ['Schooley Mill Park', '12975 Hall Shop Road, Highland, MD 20777', 'SCH'],
    ['Stevens Forest Elementary', '6045 Stevens Forest Road, Columbia, MD 21045', 'PS'], ['Swansfield Elementary', '5610 Cedar Lane, Columbia, MD 21044', 'PS'], ['Talbott Springs Elementary', '9550 Basket Ring Road, Columbia, MD 21045', 'PS'],
    ['Thunder Hill Elementary', '9357 Mellenbrook Road, Columbia, MD 21045', 'PS'], ['Triadelphia Ridge Elementary', '13400 Triadelphia Road, Ellicott City, MD 21042', 'PS'], ['Waterloo Elementary', '5940 Waterloo Road, Columbia, MD 21045', 'PS'],
    ['Waterloo Park', 'Old Waterloo Road, Elkridge, MD', 'ROCK'], ['West Friendship Elementary', '12500 Frederick Road, West Friendship, MD 21794', 'PS'], ['Wilde Lake High', '5460 Trumpeter Road, Columbia, MD 21044', 'PS'], ['Wilde Lake Middle', '10481 Cross Fox Lane, Columbia, MD 21044', 'PS']
  ],

  /* SITE /sponsorships. "Team" is the Fever team named under each logo on that page (last season's names). */
  sponsors: [
    ['EV Power Solutions', 'ev-power-solutions', 'https://makeevez.com/'], ['Thunderbolts Speed School', 'thunderbolts', 'https://www.thunderboltsmd.com/', 'k'], ['Mallick Plumbing and Heating', 'mallick', 'https://www.mallickplumbing.com/'],
    ['Gasch Printing', 'gasch', 'https://gaschprinting.com/'], ['Flagship Orthodontics', 'flagship', 'https://www.flagshipsmiles.com/'], ['Hillmuth Auto Care', 'hillmuth', 'https://www.hillmuth.com/'],
    ['Designer Audiology', 'designer-audiology', 'https://designeraudiology.com/'], ['Concrete General', 'concrete-general', 'https://concretegeneral.com/', 'k'], ['Paul\'s Termite and Pest Solutions', 'pauls', '', 'c']
  ],

  photos: [
    ['18u-love-for-lauren-2026', 1128, 882, '18U, first place at Love for Lauren, October 2026'], ['10u-fall-champions-2026', 670, 700, '10U Fiorelli, Fall CML champions, November 2026'],
    ['winter-workout-2024', 1328, 722, 'Winter workout, February 2024'], ['18u-piller', 951, 720, '18U Piller'], ['18u-bonier', 1280, 969, '18U Bonier'], ['14u-williams', 1280, 971, '14U Williams'],
    ['13u-ryan', 1280, 972, '13U Ryan'], ['11u-faulkner', 640, 487, '11U Faulkner'], ['10u-2026', 1280, 969, '10U and coaches'], ['12u-finalists-2024', 1194, 772, '12U finalists, October 2024'],
    ['fever-2007-2025-independence', 1100, 618, 'Fever 2007, Independence Showcase champions, June 2025'], ['fever-2007-2024-fever', 1100, 618, 'Fever 2007, 16 Open champions at our own tournament, June 2024'],
    ['fever-2007-2023-fever', 1100, 1101, 'Fever 2007, champions at home, June 2023'], ['fever-2007-2023-play-to-remember', 1100, 1100, 'Fever 2007, Play to Remember champions, May 2023'],
    ['fever-2007-2022-rip-it', 812, 834, 'Fever 2007, Rip It and Grip It, July 2022'], ['fever-2007-2022-fall-brawl', 899, 899, 'Fever 2007, Fall Brawl champions, September 2022'],
    ['fever-2007-2023-clearwater', 1100, 1100, 'Fever 2007 in Clearwater, July 2023'], ['fever-barnes-2023', 1280, 736, 'Fever Barnes, Halloween Scream, October 2023'],
    ['2017-10u-champions', 1280, 720, 'Fever 06, 10U champions at our 2017 tournament'], ['plate-meeting', 1280, 934, 'Plate meeting at the Fever tournament'], ['mentoring-group', 1280, 587, 'Mentoring program'], ['mentoring-baserunning', 1280, 934, 'Baserunning at a mentoring night'],
    ['teams-white', 1238, 719, 'Whites and red belts'], ['teams-night', 960, 539, 'Night game'], ['teams-red', 1280, 718, 'Red shirt day']
  ]
};
