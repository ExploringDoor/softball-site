/* ESP Select Baseball and ESP Elite Softball sample site. Content from the club's own pages
   (espbaseballsoftball.com, its public Facebook page) and public USSSA team pages, pulled Dec 24, 2026. */
window.ESP = {
  club: {
    name: 'ESP Select Baseball and ESP Elite Softball',
    short: 'ESP',
    facility: 'Elite Sports Performance',
    town: 'Oswego, Illinois',
    addr1: '1513-1517 Mitchell Drive', addr2: 'Oswego, IL 60543',
    maps: 'https://www.google.com/maps/search/?api=1&query=1517+Mitchell+Drive+Oswego+IL+60543',
    phone: '(630) 554-3494', email: 'espbaseballsoftball@gmail.com',
    taddPhone: '630-303-7585',
    facebook: 'https://www.facebook.com/espbaseballsoftballtraining/', x: 'https://x.com/TaddGibby24',
    shop: 'https://boomerts.chipply.com/ESP2026/?action=viewall',
    site: 'https://espbaseballsoftball.com'
  },

  /* The club's own "By The Numbers" block, quoted as theirs. */
  theirNumbers: [['350', 'Players'], ['33', 'ESP teams'], ['650', 'Outside clients'], ['450', 'College commitments']],

  sides: {
    b: { key: 'b', name: 'ESP Select Baseball', word: 'Baseball', logo: 'img/logo/baseball.webp', photo: 'img/team/bb-13.webp', page: 'baseball.html',
      line: 'Select baseball for 9U through 18U, trained inside our own building on Mitchell Drive.',
      points: ['Teams from 9U to 18U, in Chicago area and regional tournaments', 'Winter training in six 70 foot tunnels and the turf Field House', 'High school teams train in the offseason with the ESP instructor staff', 'More than 20 players on the club\'s pro baseball list'] },
    s: { key: 's', name: 'ESP Elite Softball', word: 'Softball', logo: 'img/logo/softball.webp', photo: 'img/team/sb-team.webp', page: 'softball.html',
      line: 'Fastpitch teams built on the same training floor, with paid coaches and a weight room down the hall.',
      points: ['ESP Elite 16U 2028/2029s, coached by John and Kenzie Fraus', 'Weight room, winter training and private 1 on 1 lessons', 'Softball pitching, hitting, fielding and catching instruction', 'ESP softball alumni have gone on to Stanford, Northwestern and more'] }
  },

  /* Pricing and Offerings page, espbaseballsoftball.com/about-esp/pricing-offerings */
  lessons: {
    skills: ['Hitting', 'Fielding', 'Catching', 'Baseball Pitching', 'Softball Pitching'],
    length: '30 minutes, one on one',
    packs: [['Single lesson', 1, 58], ['4 pack', 4, 224], ['8 pack', 8, 432], ['12 pack', 12, 624], ['20 pack', 20, 1000]]
  },
  tunnels: {
    blurb: 'Six 70 foot tunnels and two 55 foot tunnels.',
    lengths: ['70 foot tunnel', '55 foot tunnel'],
    rates: [['30 minutes', 25, .5], ['1 hour', 40, 1], ['10 hour pack', 350, 10], ['25 hour pack', 750, 25]],
    machine: 10,
    note: 'ESP player discounts apply based on availability. All rentals are paid in full at the time of the rental.'
  },
  fieldHouse: { rate: 200, note: 'The two cages on the Field House ceiling are optional to use and included in the price. Discounted packages available.' },
  teamInstruction: { inHouse: 85, away: 100, note: 'Per instructor, per hour. At ESP the field or cage rental is added. All instructor fees are paid before the team practice.' },
  teamTraining: { rate: 100, note: 'Discounts based on number of hours. Does not include additional cages or Field House space. Training away from ESP is priced by travel time, distance and hours.' },
  weightRoom: { note: 'Hourly, based on availability and the number of hours requested. Call for pricing.' },

  /* Camps and classes: the club's Dec 2026 flyers */
  camps: [
    { id: 'holiday', name: 'Holiday All Skills Camp', tag: 'Baseball', when: 'December 28, 29 and 30, 2026', price: 225, unit: 'per player, all three days',
      flyer: 'img/news/holiday-camp.webp', fw: 1158, fh: 1480,
      groups: [['9U to 11U', '9 AM to 12 PM'], ['12U to 14U', '1 to 4 PM']],
      days: [['2026-12-28', 'Monday, December 28'], ['2026-12-29', 'Tuesday, December 29'], ['2026-12-30', 'Wednesday, December 30']],
      text: 'Back by popular demand, with longer hours and more holiday prizes this year. Fielding, pitching, catching, hitting, base running and game IQ.',
      coaches: [['Drake Fellows', 'Professional pitcher. Won 13 games for Vanderbilt\'s 2019 Division I national champions.'], ['Nick Dalesandro', 'State title at Joliet Catholic, caught at Purdue, drafted by Arizona in 2018, reached Triple-A Reno.'], ['Matt Bottcher', 'First team All-Horizon League at UIC, six years as a pro, American Association All-Star.'], ['Mark Dalesandro', 'Big Ten Player of the Year at Illinois in 1990. Parts of five MLB seasons with the Angels, Blue Jays and White Sox.']],
      prizes: 'Holiday prizes: game used bats, signed baseballs and batting gloves.' },
    { id: 'strength', name: 'Athletic Strength and Development', tag: 'All sports', when: 'Tuesdays from December 1, 2026', price: 200, unit: '10 week class',
      flyer: 'img/news/strength.webp', fw: 1103, fh: 1380,
      groups: [['14U to 16U', '7:30 to 8:30 PM']],
      days: [],
      text: 'A small group class led by trainer Jerome Christmas. Sport specific strengthening, foundational movement patterns and an introduction to the weight room through a structured rotational training system. All sports welcome.',
      coaches: [['Jerome Christmas', 'Trainer. Pillars of the class: strength development, movement and mobility, balance and coordination, performance and confidence.']],
      prizes: '' }
  ],

  /* Staff page and bio pages, espbaseballsoftball.com/staff */
  staff: [
    { id: 'tadd-gibson', name: 'Tadd Gibson', title: 'Owner and Chief Financial Officer', tags: 'b s', lead: true, facts: ['Co-founder of ESP in 2009 and founder of the ESP Select Baseball and ESP Elite Softball organization', 'Four year starter and two year team captain for UIC Flames baseball', 'Top 10 in a number of UIC pitching categories', 'Philadelphia Phillies and Baltimore Orioles associate scout, 1993 to 2016', 'B.S. in Accounting (UIC, 1993) and MBA in Finance (DePaul, 1998)', 'Oswego resident'] },
    { id: 'mark-dalesandro', name: 'Mark Dalesandro', title: 'Owner, Baseball and Softball Instructor', tags: 'b s', lead: true, facts: ['Professional instructor for the past 30 years', 'Two time All American at the University of Illinois (1989 and 1990)', 'Member of Team USA in 1989 and Big Ten Player of the Year in 1990', 'Drafted by the California Angels in the 1990 MLB Draft', '13 year professional career, with parts of five years in the major leagues (Angels, Blue Jays and White Sox)'] },
    { id: 'mike-trimarco', name: 'Mike Trimarco', title: 'Baseball and Softball Hitting and Fielding, Baseball Pitching Coach', tags: 'b s', facts: ['Professional instructor for the past 20 years', 'Drafted by the Baltimore Orioles in the 1993 MLB Draft', 'Played professionally for six and a half years', 'Played college baseball at Aurora University', 'Member of the Chicago Suburban Baseball Hall of Fame'] },
    { id: 'kevin-sullivan', name: 'Kevin Sullivan', title: 'Baseball and Softball Hitting, Catching and Fielding Coach', tags: 'b s', facts: ['Professional instructor for the past 20 years', 'Four year starter and All American catcher at Carthage College, 2000 CCIW Player of the Year', 'Drafted by the Philadelphia Phillies in the 32nd round of the 2000 MLB Draft', 'Played in the Rockies, White Sox and Cubs organizations', 'Catching and hitting coach at Benedictine University since 2016'] },
    { id: 'rachel-may', name: 'Rachel May', title: 'Softball Instructor', tags: 's', facts: ['Former ESP student who trained under Mark Dalesandro', 'One of ESP\'s first Division I scholarship athletes', 'Illinois 4A state softball champion with Minooka in 2013', 'Played softball at the University of Illinois at Chicago, 2013 to 2017', 'ESP 15U softball head coach in 2017, assistant softball coach at St. Xavier University in 2018'] },
    { id: 'logan-gregorio', name: 'Logan Gregorio', title: 'Hitting and Catching Instructor', tags: 'b', isNew: 'Joined October 2026', facts: ['Two time Division III All American catcher at Benedictine University', 'Division I All Region catcher at Northern Illinois, and NIU\'s single season total bases record holder', '18 home runs, 69 RBIs and 75 hits in one season at NIU', 'Played at Auburn in the SEC on a 41 and 20 team that won an NCAA regional', 'Auburn University graduate'] },
    { id: 'justyn-friday', name: 'Justyn Friday', title: 'Hitting and Infield Instructor', tags: 'b', isNew: 'Joined October 2026', facts: ['All Region second baseman and two time captain at Joliet Junior College, where he set the single season stolen base record', 'More than 15 years coaching at the junior high, high school and college levels', 'Varsity assistant coach at Oswego East High School', 'Eight years as assistant head coach of the Illinois Valley Pistol Shrimp of the Prospect League', '2024 Prospect League champion and 2025 Prospect League All-Star Game coach'] },
    { id: 'matt-kelliher', name: 'Matt Kelliher', title: 'Pitching Instructor', tags: 'b', isNew: 'Full time since October 2026', facts: ['Entering his fourth year with ESP', 'Pitched Joliet Junior College to the NJCAA Division III World Series', '13 appearances and a 2.08 ERA for Mount Mercy University in 2026, on a Heart of America conference championship team', 'More than 125 college innings', 'Teaches arm health, repeatable mechanics, mental toughness and pitching IQ'] },
    { id: 'matt-gould', name: 'Matt Gould', title: 'Skill Development: Hitters and Catchers', tags: 'b', facts: ['Professional instructor for seven years', 'Played at Jefferson College and UNC Greensboro', 'As interim head coach at College of DuPage in 2024, went on to finish 33 and 18 with regional and district championships and a 4th place finish at the JUCO World Series', 'Region and District Coach of the Year, 2024', 'Volunteers with catchers and hitters at Benedictine University'] },
    { id: 'scott-dudzienski', name: 'Scott Dudzienski', title: 'ESP Instructor and Coach', tags: 'b', facts: ['Coaching and training at ESP Select Baseball since 2012', 'Coaching baseball in the Chicago area since 2005', 'Specializes in hitting, fielding and pitching', 'Varsity assistant coach at Oswego East High School', 'MLB Academy, USA Baseball and Illinois high school coaching certificates, and uses Rapsodo for hitting and pitching'] },
    { id: 'steve-nowaczyk', name: 'Steve Nowaczyk', title: 'Baseball Pitching Instructor', tags: 'b', facts: ['Pitched at North Central College, 2005 to 2008', 'Chicago White Sox Academy instructor and coach for two years', 'Three years coaching in the Illinois Indians travel program', 'Has given private lessons for 10 years', 'Physical Education teacher'] },
    { id: 'steve-moga', name: 'Steve Moga', title: 'Baseball Coach', tags: 'b', facts: ['Through 2020, 27 years in college baseball as a player and coach, with 726 wins in the dugout', 'Part of 11 conference champions, five regional championships and five World Series teams', 'On the Aurora University staff since fall 2014, working with pitchers and outfielders', 'Waubonsee pitching coach from 2002 to 2014, helping 33 pitchers move on to four year programs', 'Aurora University Male Athlete of the Year as a senior'] },
    { id: 'brady-roberts', name: 'Brady Roberts', title: 'Staff Coach', tags: 'b', facts: ['Four year catcher at Concordia University Chicago with a .318 career average and two Division III World Series trips', 'Holds the Marmion Academy single season batting average record at .487', 'Head coach of the ESP Select 18U team, with 8 championship appearances, 2 championships and a 41 and 19 record over three summers', 'Assistant coach at Illinois Institute of Technology', 'ESP alumnus, class of 2014'] },
    { id: 'carter-turnquist', name: 'Carter Turnquist', title: 'ESP Instructor and Coach', tags: 'b', facts: ['Played with the ESP summer team out of Oswego High School, then four years at Aurora University', 'Won a conference tournament championship and played in three regionals at Aurora', 'Rapsodo certified', 'ESP alumnus, class of 2016', 'The club\'s December 2026 Turf Talk flyer lists him as head baseball coach at the University of Minnesota Morris'] },
    { id: 'mark-nilles', name: 'Mark Nilles', title: 'Athletic Trainer', tags: 'b s', facts: ['Certifications: ATC, CSCS, CES, PES', 'Full time athletic trainer with Advocate Medical Group Physical Therapy', 'Semi pro baseball player for 14 years', 'Former Waubonsee Community College assistant baseball coach', 'Giving lessons since 1997 and training athletes since 1992'] }
  ],
  softballCoaches: 'John and Kenzie Fraus coach the ESP Elite 16U 2028/2029s (from the club\'s December 2026 flyer).',

  /* The club's "MLB" page, as printed there */
  pros: [['Mike Hollenbeck', 'White Sox', 'retired'], ['Jordan Minch', 'Cubs', 'retired'], ['Brett Lilek', 'Marlins', 'retired'], ['Jake Roberts', 'Dodgers', 'retired'], ['Nick Lopez', 'Royals', 'active'], ['Sam Tidabeck', 'Cubs, Rockies', 'active'], ['Dylan Rosa', 'Tigers', 'active'], ['Rylan Bannon', 'Dodgers, Orioles', 'active'], ['Nick Dalesandro', 'Diamondbacks', 'active'], ['Drake Fellows', 'Phillies', 'draft pick'], ['Jordan Mikel', 'White Sox', 'active'], ['Ashton Izzi', 'Diamondbacks', 'active'], ['Noah Schultz', 'White Sox', 'active'], ['Jack Surin', 'Kane County Cougars', 'retired'], ['Nick Santoro', 'Kane County Cougars', 'retired'], ['Brady Miller', 'Mets', 'active'], ['Alex Steinbach', 'multiple clubs', 'retired'], ['Danny Wuestenfeld', 'Joliet Slammers', 'retired'], ['Nick Iannantone', 'Joliet Slammers', 'active'], ['Kyle Moore', 'Schaumburg Flyers', 'active'], ['Michael Hilker, Jr.', 'Twins', 'active']],
  /* Ten 2010 names the club lists with no school */
  extra2010: ['Shawn Daniel', 'Richie Santarelli', 'Matt Vanderzanden', 'Matt Biernat', 'Benny Collesano', 'Michael Camp', 'Jeremy Camp', 'Alec Kowalczyk', 'Jimmy Lukasek', 'Tim Wodzisz'],

  history: [
    ['2009', 'ESP opens in January under Mark Dalesandro, Macey Brooks and Tadd Gibson, in a 25,000 square foot building at 2050 Mitchell Drive, just off Route 30 in Oswego. Within months the owners lease more space at 1517 Mitchell Drive.'],
    ['2010', 'A pilot college exposure team runs in 2010 and 2011, and again in 2012 with the Northern Illinois Reds.'],
    ['2012', 'ESP starts its first youth team.'],
    ['2014', 'In January the business splits into two buildings. Baseball and softball move into 1513-1517 Mitchell Drive.'],
    ['2016', 'After controlled growth from 2012 to 2015, the club runs 25 teams a year.'],
    ['2018', 'Joe Yager and Macey Brooks move into the building in April, making it a one stop training center for athletes of all ages.'],
    ['2019', 'ESP starts its second decade. Athletes now come from as far as Wisconsin and Indiana to train here.']
  ],

  sponsors: ['Fox Valley Orthopedics', 'Prime Cut Lawn Care', 'Oswego Chiropractic', 'DIRECTV', 'Noodles and Company', 'Dream Vacations, Milet Group', 'Fairway Independent Mortgage', 'Milano Bakery', 'Cindy Pierce, Baird and Warner', 'J. Michael Builders', 'Boombah', 'PrimeTime Tournaments', 'Recruiting Video Guy', 'Lansing Sport Shop', 'Dan Klingbeil Glove Repair', 'Boomer T\'s'],

  news: [
    { id: 'holiday-camp', date: '2026-12-08', tag: 'Camp', title: '2026 ESP Holiday All Skills Camp', text: 'The ESP Holiday All Skills Camp is back by popular demand. Great event last year, and everyone has been asking about the details for this year. The club expanded the hours and increased the holiday prizes. Great instruction and fun for both age groups. December 28, 29 and 30.', img: 'holiday-camp', w: 1158, h: 1480, link: ['camps.html#signup', 'Sign up for camp'], src: 'Club site, Latest News' },
    { id: 'turf-talk', date: '2026-12-21', tag: 'Recruiting', title: 'Turf Talk with Carter Turnquist', text: 'ESP hosted a college recruiting talk on Wednesday, December 23 at 3 PM with one of its own: Carter Turnquist, head baseball coach at the University of Minnesota Morris and former Aurora University recruiting coordinator. Plenty of time for parent and player questions. Bring a lawn chair.', img: 'turf-talk', w: 1122, h: 1402, src: 'Club Facebook page' },
    { id: 'softball-opening', date: '2026-12-03', tag: 'Softball', title: 'ESP Elite 2028/2029s looking for one more player', text: 'The ESP Elite 2028/2029s softball squad is looking for another competitive player. Winter training is kicking off. Two paid coaches stressing training and fundamentals, and a competitive schedule with a mix of local and regional competition.', img: 'softball-opening', w: 1206, h: 1206, link: ['tryouts.html#ask', 'Ask about the spot'], src: 'Club Facebook page' },
    { id: 'strength', date: '2026-11-23', tag: 'Class', title: 'Weekly strength and development class with Jerome Christmas', text: 'A small group class built to improve confidence and overall athletic performance. Tuesdays from December 1, 7:30 to 8:30 PM, for 14U to 16U players. All sports welcome. $200 for the 10 week class.', img: 'strength', w: 1103, h: 1380, link: ['camps.html#signup', 'Sign up for the class'], src: 'Club Facebook page' },
    { id: 'logan-gregorio', date: '2026-10-21', tag: 'Staff', title: 'New instructor: Logan Gregorio', text: 'Logan Gregorio joins ESP as a hitting and catching instructor. He went from Division III to the SEC: two time All American catcher at Benedictine, All Region at Northern Illinois with 18 home runs in a season, then Auburn.', staff: 'logan-gregorio', link: ['coaches.html#logan-gregorio', 'Read his bio'], src: 'Club site, Latest News' },
    { id: 'matt-kelliher', date: '2026-10-14', tag: 'Staff', title: 'Matt Kelliher named full time pitching instructor', text: 'Entering his fourth year with ESP, Matt Kelliher expands his role. His instruction centers on arm health, sound mechanics, mental toughness and a high level pitching IQ.', staff: 'matt-kelliher', link: ['coaches.html#matt-kelliher', 'Read his bio'], src: 'Club site, Latest News' },
    { id: 'justyn-friday', date: '2026-10-14', tag: 'Staff', title: 'New instructor: Justyn Friday', text: 'Justyn Friday joined ESP on October 19. He plays a big role in the ESP Select high school teams\' offseason training and works as a hitting and infield instructor, alongside Scott Dudzienski.', staff: 'justyn-friday', link: ['coaches.html#justyn-friday', 'Read his bio'], src: 'Club site, Latest News' },
    { id: 'openings', date: '2026-09-20', tag: 'Baseball', title: '13U Black and 11U have roster spots for 2026-27', text: 'ESP Select 13U Black, a AAA level team with a paid ESP coach, is looking for one more player. ESP Select 11U is looking for one or two more.', img: '13u-black', w: 1122, h: 1402, link: ['tryouts.html#ask', 'Ask about a spot'], src: 'Club Facebook page' },
    { id: 'recap', date: '2026-07-27', tag: 'Baseball', title: 'ESP Select Black 2029: 2026 season recap', text: 'The Black 2029 team finished 14-12-1, reached the quarterfinals of the PBR ABC (6th of 56 teams) and placed 7th of 59 at the PBR Super 15.', img: 'black-2029-recap', w: 1000, h: 1500, link: ['team.html?id=esp-select-black-2029', 'Team page'], src: 'Club Facebook page' },
    { id: 'spiritwear', date: '2026-07-21', tag: 'Gear', title: 'Shop the new Boomer T\'s super store for spiritwear', text: 'Boomer T\'s carries all ESP spiritwear. The store opens in a new tab.', link: ['https://boomerts.chipply.com/ESP2026/?action=viewall', 'Open the store'], src: 'Club site, Latest News' },
    { id: 'alumni-call', date: '2024-12-13', tag: 'Alumni', title: 'ESP is looking for alumni', text: 'If you trained at ESP from 2009 to 2015, before there were ESP teams, and played in college, let Tadd Gibson know at 630-303-7585 so you can be added to the college commits list.', link: ['alumni.html', 'See the list'], src: 'Club site, Latest News' }
  ],

  /* Real dated items for the calendar */
  calendar: [
    { date: '2026-12-28', title: 'Holiday All Skills Camp, day 1', time: '9U to 11U at 9 AM, 12U to 14U at 1 PM', where: 'ESP, 1517 Mitchell Drive', link: 'camps.html#signup' },
    { date: '2026-12-29', title: 'Holiday All Skills Camp, day 2', time: '9U to 11U at 9 AM, 12U to 14U at 1 PM', where: 'ESP, 1517 Mitchell Drive', link: 'camps.html#signup' },
    { date: '2026-12-29', title: 'Athletic Strength and Development class', time: 'Tuesdays, 7:30 to 8:30 PM, 14U to 16U', where: 'ESP weight room', link: 'camps.html#signup' },
    { date: '2026-12-30', title: 'Holiday All Skills Camp, day 3', time: '9U to 11U at 9 AM, 12U to 14U at 1 PM', where: 'ESP, 1517 Mitchell Drive', link: 'camps.html#signup' }
  ],
  /* Made up, to show what a spring calendar looks like. Labelled Sample on the page. */
  sampleCalendar: [
    { date: '2027-03-13', title: 'Indoor scrimmage day, Field House', time: '9 AM to 3 PM', where: 'ESP Field House' },
    { date: '2027-04-10', title: 'Opening weekend tournament', time: 'Saturday and Sunday', where: 'Chicago area' },
    { date: '2027-05-01', title: 'Team photo day', time: '10 AM', where: 'ESP Field House' }
  ],

  /* Facility walk, from the club's Photo Gallery albums (Fieldhouse, Weight Rooms, Training Room) */
  tour: [
    { id: 'tunnels', name: 'Training Center tunnels', text: 'Six 70 foot tunnels and two 55 foot tunnels on turf, with pitching machines, L screens and numbered cages.', photos: ['tr8', 'tr7', 'tr5', 'tr2', 'tr6'] },
    { id: 'fieldhouse', name: 'Field House', text: 'An open turf floor big enough for full team practice, with two drop down cages on the ceiling. Rents by the hour.', photos: ['fh2', 'fh1', 'fh3', 'fh-out'] },
    { id: 'weights', name: 'Weight rooms', text: 'Racks, dumbbells, sleds and med balls under the banner that says it all: show up and do the work.', photos: ['wr1', 'wr4', 'wr6', 'wr2', 'wr3', 'wr7', 'wr8', 'wr5'] },
    { id: 'lobby', name: 'Front desk and the alumni wall', text: 'Walk in past framed jerseys and the posters of ESP players who went on to college and pro ball.', photos: ['tr9', 'wall1', 'tr10', 'wall2', 'tr4', 'tr3', 'tr-out'] }
  ],
  signs: ['sign1', 'sign2', 'sign3', 'sign4', 'sign6'],

  faq: [
    ['How long is a private lesson?', '30 minutes, one on one, in hitting, fielding, catching, baseball pitching or softball pitching.'],
    ['Do I have to play for an ESP team to train here?', 'No. The club counts about 650 outside clients who train at ESP without playing on an ESP team.'],
    ['Does a pitching machine cost extra in a tunnel?', 'Yes, add $10 for the machine.'],
    ['Do ESP players get a discount on tunnels?', 'ESP player discounts apply based on availability.'],
    ['Who do I call?', 'For lessons, the front desk at (630) 554-3494. For team training and the ESP Select and ESP Elite teams, Tadd Gibson at 630-303-7585.']
  ]
};
