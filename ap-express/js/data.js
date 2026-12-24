/* AP Express Baseball sample site. All content here. REAL = from atpbaseball.com, the club's Swift booking page
   and public Perfect Game team pages (read Dec 24, 2026). Anything marked sample:true is made up to show a feature. */
window.AP = {
  club: {
    name: 'AP Express',
    full: 'AP Express Baseball',
    legal: 'Amateur to Pro, LLC',
    city: 'Montgomery, Texas',
    address1: '15130 Rabon Chapel Road',
    address2: 'Montgomery, TX 77316',
    phone: '281-635-2206',
    email: 'info@atp-llc.com',
    sponsorEmail: 'jburks@atp-llc.com',
    facebook: 'https://www.facebook.com/APExpressBaseball',
    instagram: 'https://www.instagram.com/expressap',
    map: 'https://www.google.com/maps/search/?api=1&query=15130+Rabon+Chapel+Road+Montgomery+TX+77316',
    motto: ['Train', 'Develop', 'Compete', 'Lead', 'Succeed'],
    mission: 'Our mission is to mold our youth into quality individuals of character with integrity through hard work and quality leadership.',
    about: 'AP Express is a competitive baseball and softball organization committed to the training and development of youth players. We are located in Montgomery, Texas, with three fields, four covered outdoor cages and an 11,500 sq. ft. indoor, climate controlled training facility with eight 70 ft. cages.',
    hours: [
      ['Monday to Thursday', '4:00 PM to 9:00 PM'],
      ['Friday', 'Closed'],
      ['Saturday and Sunday', '8:00 AM to 2:00 PM']
    ],
    hoursNote: 'Times subject to change. Limited to members, rentals and scheduled lessons.'
  },

  facts: [
    ['13', 'Spring 2027 teams'],
    ['11,500', 'sq. ft. indoor facility'],
    ['8', '70 ft. indoor cages'],
    ['3', 'fields on site']
  ],

  /* Spring 2027 teams exactly as the club lists them on its Teams page. */
  teams: [
    { slug: '7u-ballard', age: '7U', coach: 'Ballard', cls: 'AA' },
    { slug: '8u-burks', age: '8U', coach: 'Burks', cls: 'AA', photo: 'burks-8u' },
    { slug: '9u-hodges', age: '9U', coach: 'Hodges', cls: 'AA',
      roster: [[8,'Dash A.','SS',2035],[7,'Kyrie B.','3B',2036],[44,'Greyson C.','2B',2036],[42,'Marc F.','3B',2036],[5,'Rhett F.','OF',2036],[2,'Keith H.','OF',2036],[0,'Lucas M.','RHP',2035],[99,'Logan M.','3B',2036],[1,'Grayson R.','OF',2036],[26,'Kamdyn T.','3B',2035],[17,'Olsen U.','OF',2036],[24,'Hudson W.','C',2036]] },
    { slug: '9u-bourgeois', age: '9U', coach: 'Bourgeois', cls: 'AA' },
    { slug: '10u-thompson', age: '10U', coach: 'Thompson', cls: 'AA', photo: 'thompson-10u',
      record: '13-4-1', honors: ['Fall 2026 Sunday Double Header League champions, 11-0'],
      roster: [[73,'Abraham A.','3B',2035],['','Mateo B.','OF',2035],[14,'Duke G.','3B',2035],['','Lathon H.','C',2034],[33,'Harrison H.','3B',2035],[88,'Landon H.','1B',2035],[10,'Izy I.','OF',2035],[77,'Luke M.','2B',2035],[44,'Huntlee M.','OF',2035],['','Reign M.','OF',2035],['','Nehemiah R.','SS',2036],[9,'Gabriel T.','RHP',2034],[1,'Ren T.','3B',2034],['','Luke V.','SS',2036],[98,'Evan W.','3B',2035],['','Sebastian W.','SS',2035],[11,'Zaxton Z.','SS',2035]],
      run: 'thompson-dh' },
    { slug: '10u-cork', age: '10U', coach: 'Cork', cls: 'AA' },
    { slug: '10u-hutchins', age: '10U', coach: 'Hutchins', cls: 'AA',
      roster: [[65,'Griffin B.','C',2035],[3,'Truett B.','RHP',2035],[45,'Colt C.','2B',2035],[7,'Mason C.','OF',2035],[99,'Cason H.','RHP',2035],[11,'Luke J.','3B',2035],[14,'Jase J.','SS',2036],[11,'Bradley L.','OF',2035],[17,'Maximilian M.','LHP',2035],[6,'Colton P.','LHP',2035],[23,'Wade R.','SS',2035],[75,'Gavin W.','3B',2034]] },
    { slug: '11u-white', age: '11U', coach: 'White', cls: 'AAA / Majors', photo: 'white-11u',
      record: '14-11', honors: ['Finalist, PG Battle of the Bats at Premier (AAA), August 2026', 'Finalist, PG Battle of the Big Dawgs, October 2026'],
      roster: [[88,'Aaron A.','OF',2034],[13,'Jaxon B.','3B',2034],[1,'Kannon C.','OF',2034],[3,'Adler C.','SS',2035],[30,'Elliott E.','C',2034],[88,'Steele H.','C',2034],[27,'Kolton M.','2B',2034],[7,'Jaxon R.','RHP',2034],[2,'Wesley R.','C',2036],[22,'Steele S.','1B',2033],[11,'Briggs T.','SS',2035],[44,'Westin W.','1B',2034],[99,'Diesel W.','C',2035]],
      run: 'white-bats' },
    { slug: '11u-culp', age: '11U', coach: 'Culp', cls: 'AAA' },
    { slug: '13u-turley', age: '13U', coach: 'Turley', cls: 'AAA', photo: 'turley-12u',
      roster: [[41,'Noah A.','2B',2032],[44,'Casten F.','1B',2032],[7,'Grayson F.','3B',2032],[18,'Rusty G.','SS',2031],[27,'Landon H.','3B',2032],[2,'Ray L.','SS',2032],[42,'Jaxson P.','LHP',2032],[22,'Luca R.','OF',2031],[26,'Kiptyn T.','SS',2032]] },
    { slug: '13u-blackard', age: '13U', coach: 'Blackard', cls: 'AAA',
      record: '5-3-1', honors: ['Finalist, PGBA Back to School Classic (AAA), August 2026'],
      roster: [[13,'Grant B.','LHP',2032],[2,'Callan C.','2B',2032],[0,'Brayden H.','SS',2032],[57,'Gabriel J.','RHP',2032],[11,'Luke J.','SS',2031],[19,'Josh L.','C',2032],[6,'Dillon M.','RHP',2032],[27,'Brody R.','OF',2032],[7,'Cohen S.','3B',2031],[1,'Graham S.','OF',2032]],
      run: 'blackard-bts' },
    { slug: '14u-kettner', age: '14U', coach: 'Kettner', cls: 'AA',
      roster: [[12,'Shawn A.','OF',2031],[14,'Carter C.','OF',2031],[2,'Bryse E.','LHP',2031],[0,'Antonio F.','3B',2031],[11,'Jace F.','SS',2031],[3,'Elijah F.','MIF',2031],[44,'Ethan G.','1B',2030],[34,'Noah G.','2B',2031],[27,'Austin K.','SS',2031],[5,'Lane K.','SS',2031],[50,'Daniel K.','SS',2032],[2,'Josiah N.','SS',2032],[23,'Jacob P.','1B',2031],[30,'Carter W.','1B',2031],[7,'Eli W.','3B',2031],[33,'Eli W.','C',2030]] },
    { slug: '14u-harughty', age: '14U', coach: 'Harughty', cls: 'Majors', photo: 'harughty-13u', honors: ['Perfect Game tournament champions as 13U Harughty, Spring 2026'],
      roster: [[10,'Braddock A.','C',2031],[1,'Landen B.','C',2031],[23,'Samuel G.','RHP',2031],[12,'Cason H.','OF',2031],[4,'Emmett H.','OF',2031],[11,'Jagger J.','OF',2031],[27,'Austin K.','SS',2031],[3,'Ethan R.','2B',2031],[33,'Easton S.','OF',2031],[11,'Blake S.','3B',2031],[31,'Deakon T.','OF',2031],[22,'Colton W.','3B',2031],[7,'Kemper Y.','1B',2031]] }
  ],

  /* Club photos with the club's own captions (Photo Gallery page). w/h keep every box the photo's own shape. */
  photos: {
    'thompson-10u': { w: 1232, h: 834, team: '10U Thompson', cap: 'DH League Champs', when: 'Fall 2026', title: true },
    'white-11u': { w: 1600, h: 1200, team: '11U White', cap: 'PG 2nd Place', when: 'Fall 2026', title: true },
    'harughty-13u': { w: 1200, h: 1600, team: '13U Harughty', cap: 'PG Champs', when: 'Spring 2026', title: true },
    'sidney-11u': { w: 1600, h: 1200, team: '10U Sidney', cap: 'PG Champs', when: 'Spring 2026', title: true },
    'turley-12u': { w: 1600, h: 1200, team: '12U Turley', cap: 'Rocker B Ranch', when: 'Spring 2026' },
    'burks-8u': { w: 1600, h: 1200, team: '8U Burks', cap: 'Cancer Awareness Jerseys', when: 'Fall 2026' },
    'facility': { w: 1600, h: 1200, team: 'AP Express Facility', cap: 'Indoor turf and cages', when: 'Montgomery, TX' }
  },
  photoOrder: ['thompson-10u', 'white-11u', 'sidney-11u', 'harughty-13u', 'burks-8u', 'turley-12u', 'facility'],

  /* Real results from public Perfect Game team pages, 2026 to 2027 membership year. Highlights only. */
  runs: {
    'thompson-dh': {
      team: '10U Thompson', slug: '10u-thompson', event: '2026 10U Fall Sunday Double Header League at Farm League (AA)',
      where: 'Spring, TX', dates: 'Sep 13 to Nov 15, 2026', finish: 'Champions', line: '11-0, outscored opponents 118 to 22',
      games: [
        ['Sep 13', 'Pool', 'W', '8-1', 'Sting Baseball 10U'],
        ['Sep 13', 'Pool', 'W', '11-4', 'Texas Core Baseball 10U Alexander'],
        ['Sep 27', 'Pool', 'W', '14-2', 'Texas Lonestar Baseball 10U Gafford'],
        ['Sep 27', 'Pool', 'W', '14-3', 'Backyard Ballers Grey'],
        ['Oct 11', 'Pool', 'W', '12-0', 'Scorpions Team Easton (Red)'],
        ['Oct 11', 'Pool', 'W', '11-0', 'Humble Elite 10U McCutcheon'],
        ['Oct 25', 'Pool', 'W', '15-4', 'Texas Lonestar Baseball 10U Bouska'],
        ['Oct 25', 'Pool', 'W', '8-0', 'Canes Houston 10U Cypress'],
        ['Nov 8', 'Quarterfinal', 'W', '11-1', 'Texas Lonestar Baseball 10U Gafford'],
        ['Nov 8', 'Semifinal', 'W', '4-2', 'Scorpions Team Easton (Red)'],
        ['Nov 8', 'Championship', 'W', '10-5', 'Fairfield Ducks 10U Udell']
      ]
    },
    'white-bats': {
      team: '11U White', slug: '11u-white', event: '2026 11U PG Battle of the Bats at Premier (AAA)',
      where: 'Tomball, TX', dates: 'Aug 29 to 30, 2026', finish: 'Finalist', line: '4 wins on the way to the championship game',
      games: [
        ['Aug 29', 'Pool', 'W', '9-1', 'Marucci Elite Texas Landers'],
        ['Aug 29', 'Pool', 'W', '8-7', 'BB Zone ThunderBears 11U'],
        ['Aug 30', 'Quarterfinal', 'W', '10-2', 'WU Oilers'],
        ['Aug 30', 'Semifinal', 'W', '9-5', 'Banditos 11U White'],
        ['Aug 30', 'Championship', 'L', '3-8', 'Ghost Runners']
      ]
    },
    'blackard-bts': {
      team: '13U Blackard', slug: '13u-blackard', event: '2026 13U PGBA Back to School Classic (AAA)',
      where: 'Houston, TX', dates: 'Aug 29 to 30, 2026', finish: 'Finalist', line: '3 bracket wins in one day to reach the championship game',
      games: [
        ['Aug 29', 'Pool', 'W', '3-1', 'DrillBit Roughnecks 13U Towles'],
        ['Aug 30', 'Playoffs Round 1', 'W', '6-5', 'H-Town Hawks Blue'],
        ['Aug 30', 'Quarterfinal', 'W', '9-6', 'Mainland Militia'],
        ['Aug 30', 'Semifinal', 'W', '12-4', 'Texas Baseball Club Ruderman'],
        ['Aug 30', 'Championship', 'L', '7-8', 'Houston Velocity Larzabal']
      ]
    }
  },

  titles: [
    { fall: true, photo: 'thompson-10u', head: 'League champions', team: '10U Thompson', text: 'Fall 2026 Sunday Double Header League. 11 wins, no losses.', link: 'team.html?t=10u-thompson' },
    { fall: true, photo: 'white-11u', head: 'PG finalists', team: '11U White', text: 'Perfect Game Battle of the Big Dawgs, Fall 2026.', link: 'team.html?t=11u-white' },
    { photo: 'sidney-11u', head: 'PG champions', team: '10U Sidney', text: 'Perfect Game tournament champions, Spring 2026.', link: 'photos.html' },
    { photo: 'harughty-13u', head: 'PG champions', team: '13U Harughty', text: 'Perfect Game tournament champions, Spring 2026.', link: 'team.html?t=14u-harughty' }
  ],

  /* Instructors: names, bios and call or text numbers as printed on the club's Professional Instructors page. */
  staff: [
    { name: 'Jerry Burks', sport: 'Baseball', role: 'Owner, Amateur to Pro, LLC', phone: '281-635-2206',
      tags: ['Rapsodo certified', 'Hitting', 'Pitching', 'Fielding'],
      bio: 'Jerry is the owner of Amateur to Pro, LLC. He brings nearly 40 years of experience playing and coaching high level baseball and is a certified professional baseball instructor in Rapsodo pitching and hitting. He offers private lessons in hitting, pitching and fielding.' },
    { name: 'Don Turley', sport: 'Baseball', role: 'Organizational Director', phone: '832-250-8926',
      tags: ['27 years as an MLB scout', 'All positions'],
      bio: 'Don serves as organizational director at AP Express. He coached the Northwest 45 Little League team to a National Championship and a Junior team to a World Championship, and has years of experience coaching select and showcase teams. He was a major league scout for 27 years with the Houston Astros and Tampa Bay Rays organizations.' },
    { name: 'Justin Thompson', sport: 'Baseball', role: 'Instructor', phone: '281-450-6777', img: 'justin-thompson',
      tags: ['MLB All-Star pitcher', 'Pitching', 'Fielding', 'Hitting'],
      bio: 'A graduate of Klein Oak High School, Justin was a 1st round draft choice of the Detroit Tigers and an All-Star pitcher. He pitched for the Detroit Tigers and the Texas Rangers until injuries ended his playing career, then served as a pitching coach in the Rangers organization. He has taught young players pitching, fielding and hitting for many years.' },
    { name: 'Chen "Buddy" Yen', sport: 'Baseball', role: 'Instructor', phone: '713-320-3918', img: 'buddy-yen',
      tags: ['Kansas City Royals draftee', 'Pitching', 'Hitting'],
      bio: 'Buddy pitched at Klein Oak High School, San Jacinto College and the University of Louisiana at Lafayette before he was drafted by the Kansas City Royals organization, where he earned the Rolaids Relief Player of the Year award. He has been a successful coach with AP Express and offers private lessons in pitching and hitting to members and the public.' },
    { name: 'Jonathan Hamilton', sport: 'Baseball', role: 'Instructor', phone: '936-203-8929', img: 'jonathan-hamilton',
      tags: ['Nearly 30 years coaching', 'Strength and conditioning', 'Mental performance'],
      bio: 'Jonathan brings nearly 30 years of coaching experience across baseball, strength and conditioning, nutrition and mental performance, with athletes from youth recreational to Division I. He was a 4 year varsity starter at Klein Oak High School and played at Sam Houston until injuries cut his career short. He is a nationally accredited personal trainer and mental performance coach.' },
    { name: 'Anthony Giansanti', sport: 'Baseball', role: 'Instructor', phone: '860-373-1879',
      tags: ['8 year pro player', 'Infield', 'Outfield', 'Hitting'],
      bio: 'Anthony played 8 years of professional baseball, 7 seasons in the Chicago Cubs organization and 1 with the Sugar Land Skeeters, where he was an Atlantic League All-Star at shortstop, second base and all three outfield spots. He is an upbeat motivator whose goal is to build all-star players and all-star individuals.' },
    { name: 'Matt Bess', sport: 'Baseball', role: 'Instructor', phone: '936-788-4995',
      tags: ['Fundamentals', 'Mental preparation'],
      bio: 'Matt played at Montgomery High School and at the collegiate level, and coached varsity baseball and football at Magnolia West High School. He teaches strong fundamentals and mental preparation, and currently coaches his son\'s select team.' },
    { name: 'Tammie Davis', sport: 'Softball', role: 'Instructor', phone: '713-992-2279', textOnly: true,
      tags: ['Pitching', 'Hitting', 'Slapping', 'Catching', 'Mental performance'],
      bio: 'Tammie brings nearly 30 years of coaching at the D1, JUCO, NAIA and elite travel softball levels. She has developed hundreds of athletes, including D1 players, World Series champions, Olympians and professionals, and helped improve the pitching staff at UIW. She is a certified Mental Performance Mastery Coach.' },
    { name: 'Brittany Darilek', sport: 'Softball', role: 'Instructor', phone: '832-630-8238',
      tags: ['Hitting', 'Fielding', 'Throwing', 'Catching'],
      bio: 'Brittany has more than 15 years of competitive playing experience and more than 8 years of private instruction. She has more than 10 years of high level travel softball coaching, including 16U Texas Blaze Gold, and has helped more than 50 athletes reach college softball. She is the head softball coach at Concordia Lutheran High School.' }
  ],

  /* January camp: every detail from the club's flyer and its Swift booking page. */
  camp: {
    name: 'Baseball Camp', dates: 'January 4 and 5, 2027', time: '5:00 PM to 7:00 PM', price: 125,
    ages: 'Ages 4 to 14', limit: 'Limited to 50 players', where: 'AP Express Facility, 15130 Rabon Chapel Rd., Montgomery, TX 77316',
    stations: ['Hitting', 'Pitching', 'Defense', 'Base running'],
    coaches: ['Chen "Buddy" Yen', 'Jonathan Hamilton', 'Justin Thompson'],
    signupBy: 'Sign up by January 4'
  },
  campAges: ['4 to 6', '7 to 8', '9 to 10', '11 to 12', '13 to 14'],
  campItems: [
    { id: 'camp', name: 'Baseball Camp, both nights', note: 'Mon Jan 4 and Tue Jan 5, 5:00 to 7:00 PM', price: 125 },
    { id: 'rap1', name: 'Rapsodo individual training session', note: 'One 30 minute baseline evaluation or session', price: 125 },
    { id: 'rap5', name: 'Rapsodo individual training, 5 pack', note: 'Five individual training sessions', price: 500 }
  ],

  /* Lessons and prices as listed on the club's Swift booking page. */
  lessons: [
    { id: 'hit', name: 'Baseball Hitting Lesson', len: '30 min', price: 50 },
    { id: 'pitch', name: 'Baseball Pitching Lesson', len: '30 min', price: 50 },
    { id: 'field', name: 'Baseball Fielding Lesson', len: '30 min', price: 50 },
    { id: 'raphit', name: 'Rapsodo Hitting', len: '30 min', price: 125 },
    { id: 'rappitch', name: 'Rapsodo Pitching', len: '30 min, ages 9 and up', price: 125 }
  ],

  rentals: [
    { id: 'cage', name: 'Individual Cage Rental', note: 'Single player rental. Starts at $15 for 30 minutes', price: 15, unit: '30 min' },
    { id: 'team', name: 'Team Cage Rental, 2 cages', note: 'Two cages for your team', price: 125, unit: '1 hour' },
    { id: 'field', name: 'Field Rental', note: 'One of three fields on site', price: 150, unit: '2 hours' },
    { id: 'video', name: 'Video Room', note: '', price: 25, unit: '30 min' }
  ],

  memberships: [
    { name: 'Monthly Off Season', price: '$100', per: 'per month', note: 'Monthly membership through the off season.' },
    { name: 'Winter Off Season', price: '$175', per: 'per year', note: 'December and January cage membership.' },
    { name: 'Development Program', price: '$150', per: 'per month', note: 'For players focused solely on refining and developing their baseball skills.' }
  ],

  sponsorTiers: [
    { name: 'Single', price: '$500', items: ['One 4 x 4 sign on the front fence', '1 year from date of purchase'] },
    { name: 'Double', price: '$1,000', items: ['One 4 x 8 sign on the front fence', '1 year from date of purchase'] },
    { name: 'Triple', price: '$2,500', items: ['One 4 x 8 sign on the front fence', 'Outfield sign placement', 'Listing on our website', '1 year from date of purchase'] },
    { name: 'Home Run', price: '$5,000', items: ['One 4 x 8 sign on the front fence', 'Outfield fence sign', 'Listing as a corporate sponsor on our website', 'Two 4 x 4 signs on each field', '1 year from date of purchase'] }
  ],
  sponsorFacts: [['800 to 1,000', 'people per week of foot traffic at our facility'], ['8', 'full size indoor cages with professional instructors'], ['Tournaments', 'at most levels'], ['Local exposure', 'throughout Montgomery County and beyond']],
  sponsors: [
    { name: 'Prino Outdoor Living', img: 'prino' },
    { name: 'Drive Tech A.D.A.S.', img: 'drive-tech' },
    { name: 'MidSouth Fiber Internet', img: 'midsouth' },
    { name: 'TR Facility Services', img: 'tr-facility' },
    { name: 'Brandi Jackson, Berkshire Hathaway HomeServices', img: 'brandi-jackson' }
  ],

  /* News: written for this sample from the club's own pages and public results. Nothing invented. */
  news: [
    { id: 'spring-2027', date: 'December 2026', tag: 'Teams', title: 'Spring 2027 teams are set',
      photo: 'white-11u',
      body: ['AP Express has named 13 teams for Spring 2027, from 7U through 14U. Congratulations to all the players that made a Spring 2027 AP roster.', 'Every team trains at the AP Express facility on Rabon Chapel Road, with three fields, covered outdoor cages and the indoor building a short walk apart.'],
      link: ['See the teams', 'teams.html'] },
    { id: 'january-camp', date: 'January 4 and 5, 2027', tag: 'Camp', title: 'Baseball Camp opens the new year',
      photo: 'facility',
      body: ['Two nights of hitting, pitching, defense and base running with Buddy Yen, Jonathan Hamilton and Justin Thompson. Ages 4 to 14, 5:00 PM to 7:00 PM both nights, $125.', 'The camp is limited to 50 players.'],
      link: ['Camp details and sign up', 'camps.html'] },
    { id: 'thompson-champs', date: 'November 8, 2026', tag: 'Results', title: '10U Thompson runs the table in the fall league',
      photo: 'thompson-10u',
      body: ['10U Thompson won the 2026 Fall Sunday Double Header League (AA) with 11 wins and no losses, finishing with three wins on championship Sunday.', 'Across the 11 games the team outscored opponents 118 to 22.'],
      link: ['Game by game', 'schedule.html'] },
    { id: 'white-finalist', date: 'October 18, 2026', tag: 'Results', title: '11U White takes home rings from Battle of the Big Dawgs',
      photo: 'white-11u',
      body: ['11U White finished as finalists at Perfect Game Battle of the Big Dawgs. The team also reached the championship game of PG Battle of the Bats at Premier in August.'],
      link: ['11U White team page', 'team.html?t=11u-white'] },
    { id: 'cancer-awareness', date: 'Fall 2026', tag: 'Community', title: '8U Burks wears pink for cancer awareness',
      photo: 'burks-8u',
      body: ['8U Burks took the field in pink cancer awareness jerseys this fall.'],
      link: ['More photos', 'photos.html'] },
    { id: 'scholarship', date: '2025', tag: 'Community', title: 'AP Express scholarship awards',
      body: ['AP Express recognized its 2025 scholarship recipients with the AP Express Scholarship Award.'],
      link: ['Alumni and scholarships', 'alumni.html'] }
  ],

  /* Spring 2027 tryouts, from the club's Facebook page (read Dec 24, 2026). */
  tryouts: [
    ['6U to 8U', 'December 7, 2026', '5:00 to 7:00 PM'],
    ['9U and 10U', 'December 8, 2026', '5:00 to 6:00 PM'],
    ['11U and 12U', 'December 8, 2026', '6:00 to 7:00 PM'],
    ['13U and 14U', 'December 8, 2026', '7:00 to 8:00 PM']
  ],

  /* SAMPLE content: made up to show a feature. Always labelled Sample on the page. */
  sampleSchedule: [
    ['Feb 20 to 21', 'Sample Spring Opener', 'Houston, TX', '9U to 14U'],
    ['Mar 6 to 7', 'Sample March Classic', 'Tomball, TX', '7U to 11U'],
    ['Mar 27 to 28', 'Sample Super NIT', 'Katy, TX', '13U and 14U'],
    ['Apr 17 to 18', 'Sample Spring Championships', 'Willis, TX', 'All teams']
  ],
  samplePlayer: {
    name: 'Sample Player', team: '14U', number: 0, cls: 2031, pos: 'SS / RHP', bt: 'R / R',
    measurables: [['60 yard', '7.4'], ['Exit velocity', '78 mph'], ['Fastball', '70 mph'], ['Pop time', '2.3']],
    about: 'This is a sample profile. A real page would carry a player\'s own photo, Rapsodo numbers from the AP Express facility, a short video list and his coach\'s contact, all approved by the family first.'
  }
};
