/* Bay State Braves sample site content. Everything here came from the club's own pages unless marked sample:true. */
window.BSB = {
  club: {
    name: 'Bay State Braves', short: 'Braves', town: 'Framingham, Massachusetts',
    tagline: 'Travel baseball built around player development. 9U through 18U, out of DC Baseball Academy in Framingham.',
    phone: '508-254-0767', email: 'info@bravesbaseballclub.com',
    address: ['DC Baseball Academy', '10 Central Street', 'Framingham, MA 01701'],
    instagram: 'https://www.instagram.com/baystatebraves/', facebook: 'https://www.facebook.com/TheBayStateBraves',
    shop: 'https://www.team.shop/en-us', founded: 2014
  },
  /* Team list: the club's own 2025 practice schedule graphic (Facebook, Dec 13 2024). 19 teams. */
  teams: [
    { id: '9u', name: '9U', age: 9, photo: '9u', practice: 'Thursdays, 5:00 to 6:30 PM' },
    { id: '10u-red', name: '10U Red', age: 10, photo: '10u-red', practice: 'Wednesdays, 5:00 to 6:30 PM', league: 'PG New England', division: 'Majors (D1)', coach: 'Brian Rhone',
      roster: [[99, 'AJ Amico'], [4, 'Bill Coode'], [24, 'Dylan Wenzel'], [16, 'Jack Huber'], [20, "Jack O'Malley"], [30, 'Julian Spaman'], [3, 'Luke Tidmarsh'], [6, 'Matthew Barry'], [18, 'Mickey Ferrara'], [11, 'Patrick Hershey'], [27, 'Pete Murillo'], [50, 'Ryan Cochran'], [5, 'Teddy Halloran']],
      results: [['May 17, 2025', 'W 8-7', 'Walk off win, Wayland'], ['May 17, 2025', 'W 18-6', 'Game two, Wayland']], weekend: '3-1' },
    { id: '10u-blue', name: '10U Blue', age: 10, practice: 'Fridays, 5:00 to 6:30 PM', weekend: '2-0-2' },
    { id: '11u-red', name: '11U Red', age: 11, photo: '11u-red', practice: 'Thursdays, 5:30 to 7:00 PM', league: 'PG New England', division: 'Majors (D1)', coach: 'Christopher Panell',
      roster: [[null, 'Andrew Mensi'], [null, 'Bobby Rockwood'], [null, 'Bobby Powers'], [null, 'Bryce Duda'], [null, 'Colin Freni'], [null, 'Dominic Macrelli'], [null, 'Grayson Guigli'], [null, 'Jack Rockwood'], [null, 'Jack Henderson'], [null, 'James Powers'], [null, 'Logan Abraham'], [null, 'Mason Davies']],
      events: [['Silver City Spring Kick Off Tournament', 'Mar 28 to 30', 'Taunton, MA'], ['PG Super 25 New England Regional Qualifier', 'Apr 6 to 8', 'NEBC'], ['PG NE Championship', 'May 9 to 11', 'NEBC'], ['USA Series Memorial Day Classic', 'May 24 to 27', 'South Shore, MA']],
      results: [['May 17, 2025', 'W 4-1', 'vs Connecticut Capitals, East Hartford, CT'], ['May 17, 2025', 'W 12-2', 'vs Connecticut Capitals, East Hartford, CT']], weekend: '2-0' },
    { id: '11u-white', name: '11U White', age: 11, practice: 'Tuesdays, 5:00 to 6:30 PM', results: [['May 17, 2025', 'W 9-1', 'vs Runbirds Baseball, Northboro, MA'], ['May 17, 2025', 'W 10-0', 'vs Runbirds Baseball, Northboro, MA']], weekend: '4-0' },
    { id: '11u-blue', name: '11U Blue', age: 11, photo: '11u-blue', practice: 'Mondays, 5:00 to 6:30 PM', results: [['May 17, 2025', 'W 8-6', 'vs Sluggers Academy, Medfield, MA'], ['May 17, 2025', 'W 11-10', 'vs Sluggers Academy, Medfield, MA']], weekend: '2-0' },
    { id: '12u-red', name: '12U Red', age: 12, photo: '12u-red', practice: 'Tuesdays, 6:00 to 7:30 PM', league: 'PG New England', division: 'Majors (D1)', coach: 'Alex Ingram',
      roster: [[null, 'Andrew Kane'], [null, 'Asher Friedman'], [null, 'Ava Lanzisero'], [null, 'Breccan Martin'], [null, 'Elliot Knowles'], [null, 'Graham Schoener'], [null, 'Harry Scarisbrick'], [null, 'Jai Tortorice'], [null, 'John Hammel'], [null, 'Logan Shanks'], [null, 'Shae Basu'], [null, 'Tristan Bronner']],
      events: [['PG Super 25 New England Regional Qualifier', 'Mar 28 to 30', 'NEBC'], ['PG Super Regional NIT Qualifier', 'May 2 to 4', 'NEBC'], ['USA Series Memorial Day Classic', 'May 24 to 27', 'South Shore, MA']],
      results: [['May 17, 2025', 'W 3-2', 'vs Nokona, Wayland, MA'], ['May 17, 2025', 'W 7-6', 'vs Nokona, Wayland, MA']], weekend: '3-1' },
    { id: '12u-white', name: '12U White', age: 12, practice: 'Thursdays, 6:30 to 8:00 PM' },
    { id: '12u-grey', name: '12U Grey', age: 12, photo: '12u-grey', practice: 'Fridays, 5:00 to 6:30 PM', honors: ['2024: gold bracket finalist, Select NE 12U Championship'] },
    { id: '12u-blue', name: '12U Blue', age: 12, practice: 'Wednesdays, 6:30 to 8:00 PM', honors: ['2023: final four, Select Baseball League 12U D2'] },
    { id: '13u-elite', name: '13U Elite', age: 13, practice: 'Tuesdays, 7:30 to 9:00 PM', results: [['May 17, 2025', 'W 15-4', 'vs North East Baseball, PG 13U Super 25 Qualifier, NEBC']], weekend: '2-1' },
    { id: '13u-red', name: '13U Red', age: 13, practice: 'Fridays, 6:30 to 8:00 PM', results: [['May 17, 2025', 'W 1-0', 'vs Brian Rose Baseball, Wayland, MA. Complete game shutout.']] },
    { id: '13u-white', name: '13U White', age: 13, practice: 'Tuesdays, 6:30 to 8:00 PM' },
    { id: '13u-blue', name: '13U Blue', age: 13, photo: '13u-blue', practice: 'Mondays, 7:30 to 9:00 PM', honors: ['2024: 18-2-1 regular season, a program record 19 games without a loss and 16 wins in a row', '2024: reached the Select 13U D2 championship series'] },
    { id: '14u-elite', name: '14U Elite', age: 14, practice: 'Tuesdays, 5:30 to 7:00 PM', honors: ['2024: second place, D1 Massachusetts State Championship'],
      events: [['PG Super 25 NE Qualifier', 'May 16 to 18', 'NEBC'], ['USA Memorial Day Classic', 'May 23 to 26', 'South Shore, MA'], ['PG Super Regional NIT', 'May 30 to Jun 1', 'NEBC'], ['WNE Open', 'Jul 11 to 14', 'Springfield, MA'], ['TC Summer Nationals', 'Jul 16 to 21', 'Myrtle Beach, SC'], ['TBR Nationals', 'Jul 31 to Aug 2', 'Cooperstown, NY']],
      results: [['May 17, 2025', 'W 9-1', 'vs North East Baseball, PG 14U Super 25 Qualifier, Winchendon. Complete game.']], weekend: '3-1' },
    { id: '14u-red', name: '14U Red', age: 14, practice: 'Thursdays, 7:00 to 8:30 PM', honors: ['2025: champions, NEAAU Jr. WooSox Memorial Day Classic (4-1 on the weekend)', '2024: champions, Select 14U Fall League (9-4 in the final)'] },
    { id: '14u-white', name: '14U White', age: 14, practice: 'Saturdays, 2:00 to 3:30 PM' },
    { id: '15u', name: '15U', age: 15, practice: 'Sundays, 9:30 to 11:00 AM', hs: true },
    { id: '16u', name: '16U', age: 16, practice: 'Skill blocks Wednesday, Thursday and Sunday', hs: true }
  ],
  honors: [
    ['2025', '14U Red', 'Champions, NEAAU Jr. WooSox Memorial Day Classic'],
    ['2024', '14U Red', 'Champions, Select 14U Fall League'],
    ['2024', '14U Elite', 'Second place, D1 Massachusetts State Championship'],
    ['2024', '13U Blue', '18-2-1 regular season, 16 wins in a row, D2 championship series'],
    ['2024', '12U Grey', 'Gold bracket finalist, Select NE 12U Championship'],
    ['2023', '12U Blue', 'Final four, Select Baseball League 12U D2'],
    ['2022', 'Braves program', 'First state championship in program history']
  ],
  /* Staff: bravesbaseballclub.com/staff. Rhone: dcbaseballacademy.com/about-us and the club's 10U Red roster graphic. */
  staff: [
    { id: 'zides', name: 'Evan Zides', role: 'Owner and Head Coach', img: 'zides', small: true, bio: ['Evan Zides is the owner of the Bay State Braves and DC Baseball Academy. Evan is also a head coach and assistant coach for the Braves.', 'Evan started the Braves in 2014. In that time the program has grown from two teams to twenty teams in 2025.'] },
    { id: 'ingram', name: 'Alex Ingram', role: 'Director of Operations and Head Coach', img: 'ingram', bio: ['Alex is the director of operations for the Bay State Braves as well as a head coach. He began his time with the Braves in 2014. He is also the general manager of DC Baseball Academy, the home of the Braves, and started there in 2013.', 'Alex played professionally in Prague, Czech Republic and Beaucaire, France from spring 2011 to fall 2012. While abroad he also coached youth teams, leading the Beaucaire Chevaliers to a national championship in the 12U bracket and a 5th place finish in the 15U bracket.', 'He graduated from Macalester College in 2011 with a degree in Biology and was a four year varsity starting pitcher. As senior captain he led Mac to its first MIAC Conference Championship in 62 years, going 8-1 with a 2.49 ERA and 59 strikeouts, and was named All Conference First Team and team MVP.'] },
    { id: 'fay', name: 'Chris Fay', role: 'Head Coach', img: 'fay', bio: ['Chris joined the Braves in 2018. He is the Wayland High School varsity baseball coach.', 'Chris worked full time as a trainer for Positive Coaching Alliance, a national non-profit that believes in the power of sports to transform lives. He has presented at the World Baseball Coaches\' Convention three years running and has led workshops for the Red Sox Foundation and youth programs across New England on sports psychology.', 'Chris coached at Newbury College in 2007 and 2008 and writes for the New England Baseball Journal on youth baseball and coaching.'] },
    { id: 'panell', name: 'Christopher Panell', role: 'Head Coach', img: 'panell', bio: ['Christopher joined the Braves in 2016 as a staff member running clinics in the greater MetroWest area. He has coached youth baseball for over 25 years, including Williamsport and Lou Tompkins.', 'He works mostly with the 9U to 11U age group and brought the first state championship to the Braves program in 2022.', 'He is also active with Community Investors, a non-profit that brings sports and movement programs to children of all skill levels.'] },
    { id: 'ainsworth', name: 'Justyn Ainsworth', role: 'Head Coach', img: 'ainsworth', bio: ['Justyn joined the DCBA and Braves family in 2023. In 2024 he led the 13U Blue Braves to the D2 championship game.', 'Justyn played varsity baseball at North Attleboro and college baseball at Worcester State University, where he won numerous individual and team awards. He lived in the Cayman Islands for 10 years and loves to travel.'] },
    { id: 'obrien', name: "Colin O'Brien", role: 'Head Coach', img: 'obrien', bio: ['Colin joined the Braves in December of 2024. He played college baseball at Emerson College as a middle infielder and utility player.', 'He has coached youth players in New England for the past six years and enjoys teaching athletes who are excited about becoming better baseball players.'] },
    { id: 'kefalis', name: 'Ben Kefalis', role: 'Head Coach', img: 'kefalis', small: true, bio: ['Ben joined the Braves in 2021. In 2023 his 12U Blue team made the final four of the Select Baseball League 12U D2 division. He is also the JV baseball coach at Wayland High School (2023 to present) and coached Senior Babe Ruth in Middleboro from 2016 to 2019.', 'Ben played college baseball at Eastern Nazarene College from 2013 to 2017. At Bristol-Plymouth he won the Mayflower League Championship in 2012 and was named a Mayflower League All-Star and a Boston Globe All-Scholastic in 2013.'] },
    { id: 'rhone', name: 'Brian Rhone', role: 'Head Coach and DCBA Instructor', img: 'rhone', bio: ['Brian started as an instructor at DC Baseball Academy in January of 2021 after four years as assistant varsity coach at Hamden Hall Country Day School in Connecticut. He was the 12U Director for the CT Bombers from 2017 to 2021.', 'Brian graduated from Newbury College with a B.A. in Sports Management, where he played middle infield for the Nighthawks. He was head coach of the 10U Red in 2025.'] },
    { id: 'gilio', name: 'Mike Gilio', role: 'Head Coach', bio: ['Mike resumed coaching with the Bay State Braves in September of 2024. He has over 18 years of experience in youth baseball, coaching ages 8 through 19.', 'He is the assistant coach of Medfield Senior Legion and was head coach of Medfield Junior Legion.'] },
    { id: 'marchesi', name: 'Jarrod Marchesi', role: 'Head Coach', bio: ['Jarrod has been coaching and instructing since 2011 and has been with the Braves since 2020. His focus is the development of every player: physical, mental and emotional skills.', 'Jarrod pitched four years at Bentley University, finishing in 2009 with Second Team Conference honors in 2008. He stands as a top 5 career leader at Bentley in wins, saves, ERA, innings pitched, winning percentage and games pitched.'] }
  ],
  /* Clinics: dcbaseballacademy.playbookapi.com, read Dec 24 2026. Dates are 2026-27. */
  clinicAges: ['9U / 10U', '11U', '12U', '13U', '14U', '15U / 16U'],
  programs: [
    { id: 'holiday', name: 'Holiday Clinic', note: 'Hit, throw and field before winter practices start. 1:00 to 3:00 PM each day.', ages: [0, 1, 2, 3, 4], price: 60, pack: [3, 180], dates: ['2026-12-28', '2026-12-29', '2026-12-30'], time: '1:00 PM' },
    { id: 'gs', name: 'General Skills, Saturdays', ages: [0], price: 30, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '9:00 AM' },
    { id: 'p11', name: 'Pitching, Saturdays', ages: [1], price: 30, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '9:00 AM' },
    { id: 'h11', name: 'Hitting, Saturdays', ages: [1], price: 30, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '10:00 AM' },
    { id: 'h12', name: 'Hitting, Saturdays', ages: [2], price: 30, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '9:00 AM' },
    { id: 'p12', name: 'Pitching, Saturdays', ages: [2], price: 30, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '10:00 AM' },
    { id: 'sp1112', name: 'Pitching, Sundays', ages: [1, 2], price: 30, dates: ['2027-01-03', '2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07'], time: '9:00 AM' },
    { id: 'sh1112', name: 'Hitting, Sundays', ages: [1, 2], price: 30, dates: ['2027-01-03', '2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07'], time: '10:00 AM' },
    { id: 'sf1112', name: 'Fielding, Sundays', ages: [1, 2], price: 30, dates: ['2027-01-03', '2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07'], time: '11:00 AM' },
    { id: 'p13', name: 'Pitching, Saturdays', ages: [3], price: 30, dates: ['2027-01-02', '2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '11:00 AM' },
    { id: 'h13', name: 'Hitting, Saturdays', ages: [3], price: 30, dates: ['2027-01-02', '2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'], time: '12:00 PM' },
    { id: 'sf1314', name: 'Fielding, Sundays', ages: [3, 4], price: 30, dates: ['2027-01-03', '2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07'], time: '10:00 AM' },
    { id: 'sh1314', name: 'Hitting, Sundays', ages: [3, 4], price: 30, dates: ['2027-01-03', '2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07'], time: '11:00 AM' },
    { id: 'sp1314', name: 'Pitching, Sundays', ages: [3, 4], price: 30, dates: ['2027-01-03', '2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07'], time: '12:00 PM' },
    { id: 'h1416', name: 'Hitting, Saturdays (14U to 16U)', ages: [4, 5], price: 30, dates: ['2027-01-02', '2027-01-09'], time: '12:00 PM' },
    { id: 'c1012w', name: 'Catching, Wednesdays (10U to 12U)', note: 'For catchers with moderate to high experience. Bring your own gear.', ages: [0, 1, 2], price: 40, dates: ['2027-01-06', '2027-01-13', '2027-01-20', '2027-01-27', '2027-02-03'], time: '6:00 PM' },
    { id: 'c1012s', name: 'Catching, Saturdays (10U to 12U)', ages: [0, 1, 2], price: 40, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30'], time: '10:00 AM' },
    { id: 'c1012u', name: 'Catching, Sundays (10U to 12U)', ages: [0, 1, 2], price: 40, dates: ['2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31'], time: '9:00 AM' },
    { id: 'c1316w', name: 'Catching, Wednesdays (13U to 16U)', note: 'For catchers with moderate to high experience. Bring your own gear.', ages: [3, 4, 5], price: 40, dates: ['2027-01-06', '2027-01-13', '2027-01-20', '2027-01-27', '2027-02-03'], time: '7:00 PM' },
    { id: 'c1316s', name: 'Catching, Saturdays (13U to 16U)', ages: [3, 4, 5], price: 40, dates: ['2027-01-09', '2027-01-16', '2027-01-23', '2027-01-30'], time: '11:00 AM' },
    { id: 'c1316u', name: 'Catching, Sundays (13U to 16U)', ages: [3, 4, 5], price: 40, dates: ['2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31'], time: '12:00 PM' }
  ],
  bapp: [
    { id: 'b1', name: 'Return to Throwing', when: 'November 11 to December 19', text: 'Many pitchers are coming back from a throwing break, so block one reconditions the arm and builds strength: plyo ball drills, band work and the start of a throwing program.', done: true },
    { id: 'b2', name: 'Return to Mound Throwing', when: 'January 4 to February 6', text: 'Once arms and bodies are conditioned, bullpens come back. This stage is about velocity, control and fastball development.', price: 400, sessions: 20 },
    { id: 'b3', name: 'Pitch Development and Tryout Prep', when: 'February 8 to March 13', text: 'With fastballs established and strike rates up to standard, the work shifts to offspeed pitches. By March, sessions get pitchers ready for high school tryouts.', price: 400, sessions: 20 }
  ],
  /* dcbaseballacademy.com/our-services */
  lessons: [
    { id: 'p30', name: 'Private lesson, 30 minutes', players: 1, price: 50, braves: 45 },
    { id: 'p60', name: 'Private lesson, 60 minutes', players: 1, price: 90, braves: 80 },
    { id: 's2', name: 'Semi-private, 60 minutes, 2 players', players: 2, price: 100 },
    { id: 's3', name: 'Semi-private, 60 minutes, 3 players', players: 3, price: 130 },
    { id: 's4', name: 'Semi-private, 60 minutes, 4 players', players: 4, price: 155 },
    { id: 'c1', name: 'Cage rental, 1 batting cage, per hour', players: 0, price: 50 },
    { id: 'c2', name: 'Cage rental, 2 batting cages, per hour', players: 0, price: 100 }
  ],
  drills: ['Concrete Feet and Rotations', 'Stride and Throw', "Long Toss and Run n' Guns", 'Hip to Pole Drill', 'Basic Fastball Grips', 'Forehand Glove Positioning', 'Infield Forehand Footwork', 'Crossover Drill', 'Wall and Pole Drill', 'Forearm Series', 'Hurdle Walks', 'Band Series'],
  tryoutRules: ['Each tryout session costs $25.00.', 'Players only need to attend one session, and are welcome at more than one.', 'No cleats are allowed at DC Baseball Academy.', 'Cleats are allowed and recommended at Schwartz Field and Wayland High School.', 'Bring all your baseball equipment and water.', 'If we cannot be outside for an on-field tryout, it moves inside to DC Baseball Academy.'],
  /* Sample dates: the club has not posted its next tryout dates. Windows follow the club's FAQ. */
  tryouts: [
    { id: 't1', ages: '9U and 10U', date: '2027-06-17', time: '6:00 PM', where: 'DC Baseball Academy' },
    { id: 't2', ages: '11U and 12U', date: '2027-06-17', time: '7:30 PM', where: 'DC Baseball Academy' },
    { id: 't3', ages: '13U and 14U', date: '2027-07-08', time: '6:30 PM', where: 'DC Baseball Academy' },
    { id: 't4', ages: '15U to 18U', date: '2027-08-19', time: '6:30 PM', where: 'DC Baseball Academy' }
  ],
  levels: [['Elite', 'Top level tournament schedule'], ['Majors (D1)', 'PG New England Majors'], ['AAA (D1A)', 'PG New England AAA'], ['AA (D2)', 'PG New England AA']],
  fields: [['Schwartz Field', 'Wayland'], ['Art King Field', 'Wayland'], ['Wayland High School', 'Wayland'], ['Featherland Park', 'Sudbury'], ['Feeley Field', 'Sudbury'], ['Home games', 'Sudbury, Wayland and Wellesley']],
  news: [
    { id: 'holiday-2026', date: '2026-12-14', title: 'Holiday Clinics: December 28, 29 and 30', img: 'img/photos/holiday-flyer.webp', flyer: true, body: ['The Braves are running a Holiday Clinic Series at DC Baseball Academy on December 28, 29 and 30, from 1:00 to 3:00 PM.', 'There are groups for 9U and 10U, 11U and 12U, and 13U and 14U. It is a chance to hit, throw and field before winter practices start. Each day is $60, or $180 for all three.'], link: ['clinics.html', 'Sign up for clinics'] },
    { id: 'winter-2027', date: '2026-12-10', title: 'Winter skills clinics start the first weekend of January', img: 'img/photos/cages2.webp', body: ['Saturday and Sunday clinics for pitching, hitting and fielding run from January 2 through February 7 at DCBA. Each clinic is an hour and costs $30.', 'Catching clinics for 10U to 12U and 13U to 16U are led by Joe Napolitano, interim head coach of the Framingham State University baseball team.'], link: ['clinics.html', 'See every clinic'] },
    { id: 'ksp', date: '2026-04-01', title: 'Kessler Sports Performance opens upstairs at DCBA', img: 'img/brand/ksp.webp', logo: true, body: ['Kessler Sports Performance, owned and operated by Tyler Kessler, opened in spring 2026 on the second floor of DC Baseball Academy. Tyler has worked with Braves players for four years.', 'KSP offers private and small group training with a personal program for every athlete, plus a Return to Sport and Activity program for athletes coming back from an injury or physical therapy.'], link: ['facility.html', 'See the facility'] },
    { id: 'woosox-2025', date: '2025-05-26', title: '14U Red wins the Jr. WooSox Memorial Day Classic', img: 'img/photos/p1.webp', body: ['Congratulations to BSB 14U Red on winning the NEAAU Jr. WooSox Memorial Day Classic. The team went 4-1 on the weekend and played some great baseball.', 'It was a complete team effort, with two complete games on the mound and big hits up and down the lineup.'] },
    { id: 'weekend-2025', date: '2025-05-19', title: 'Four walk offs to close the regular season', img: 'img/photos/p18.webp', body: ['What a weekend to be a Brave. The final weekend of the 2025 regular season had four walk off wins, complete game shutouts and plenty of home runs.', '9U went 2-0, 10U Red 3-1, 10U Blue 2-0-2, 11U Red 2-0, 11U White 4-0, 11U Blue 2-0, 12U Red 3-1, 13U Elite 2-1 and 14U Elite 3-1.'], link: ['schedule.html', 'See the scores'] },
    { id: 'fall-2024', date: '2024-10-06', title: '14U Red takes the Select Fall League title', img: 'img/photos/p35.webp', body: ['Congratulations to 14U Red on winning the Select 14U Fall League Championship with a 9-4 win in the final.'] },
    { id: 'blue-2024', date: '2024-06-16', title: '13U Blue sets a program record', img: 'img/photos/p74.webp', body: ['The 13U Blue set a new program record by going 19 games without a loss and winning 16 in a row. They finished the regular season 18-2-1 and hosted the Select 13U D2 best of three playoff series.'] },
    { id: 'grey-2024', date: '2024-04-16', title: '12U Grey reaches the gold bracket final', img: 'img/photos/p151.webp', body: ['Shoutout to 12U Grey on being a finalist in the gold bracket of the Select NE 12U Championship. The boys battled to the end and came up one game short.'] }
  ],
  faq: [
    ['What is the Braves philosophy?', 'The Braves primary philosophy is based around player development and helping our athletes attain their baseball goals.'],
    ['When does training start for 9U to 14U?', 'Our 9U to 14U teams begin in the fall with either fall ball practices or the Perfect Game Fall League. That runs from early September through the end of October.'],
    ['What happens over the winter?', 'From November through the end of March we offer skills clinics on the weekends: pitching, hitting and fielding. Each clinic runs for an hour, groups are 8 to 12 players, and two coaches are present. Clinics have their own fee (about $30). Team practices start in January at DCBA and run for an hour and a half, with a head coach and an assistant coach for each team.'],
    ['When is the season?', 'The PG New England and MA League seasons begin in early April. 9U to 12U seasons end in early June. 13U and 14U seasons end in mid to late June. Depending on level and league scheduling, each team plays one or two doubleheaders per weekend.'],
    ['Do you play tournaments?', 'We take part in tournaments beginning at 11U. The number depends on the team\'s age and division level. The Braves play events run by Perfect Game, Firecracker, USA Tournament Series and more.'],
    ['How do the 15U to 18U teams work?', 'They begin training in late fall with practices at DCBA focused on both team and individual growth. Practices wrap up the week before public high school tryouts, and all players at these ages are expected to make their high school teams. Seasons begin after the high school regular season, and schedules are mostly tournaments.'],
    ['Do you help with college recruiting?', 'College preparation and recruiting aids, seminars and showcases are offered throughout the year for players who want to keep playing past high school.'],
    ['Can my son play town ball or another sport?', 'Yes. While some programs prohibit town ball or other sports, we encourage it. We work with our families so athletes get their baseball training in, even if they need an alternative schedule.'],
    ['How do tryouts work?', 'For players already in the program, the process starts with fall ball. Coaches watch all players through fall, winter and spring, then make team recommendations based on development, statistics and attendance, and we offer contracts to returning players. All new players must attend a group or private tryout.'],
    ['When are tryouts?', 'Club programs generally begin tryouts for 9U to 12U in mid to late June, 13U and 14U in early July, and 15U to 18U in mid to late August.']
  ],
  gallery: [142, 18, 97, 57, 122, 72, 68, 96, 146, 113, 108, 50, 62, 61, 60, 76, 77, 78, 80, 81, 87, 92, 93, 85, 86, 91, 90, 114, 133, 151, 153, 35, 1, 74, 10, 53, 123, 107, 120, 65, 112]
};

window.BSB.sizes = {"img/photos/p96.webp":[1280,960],"img/photos/p80.webp":[913,773],"img/photos/mound.webp":[1080,789],"img/photos/p18.webp":[1400,1148],"img/photos/p120.webp":[1280,960],"img/photos/p62.webp":[1280,960],"img/photos/p35.webp":[1280,1130],"img/photos/p74.webp":[1280,1202],"img/photos/p81.webp":[1280,1083],"img/photos/p78.webp":[1280,1083],"img/photos/p97.webp":[1280,960],"img/photos/holiday-flyer.webp":[1774,887],"img/photos/p65.webp":[1080,812],"img/photos/p90.webp":[1280,960],"img/photos/p146.webp":[1280,1147],"img/photos/p107.webp":[1280,1280],"img/photos/p86.webp":[1280,994],"img/photos/cages2.webp":[1280,854],"img/photos/p53.webp":[960,1280],"img/photos/p151.webp":[1280,1216],"img/photos/p68.webp":[1280,960],"img/photos/p87.webp":[1280,960],"img/photos/p91.webp":[1400,1050],"img/photos/p72.webp":[1170,957],"img/photos/p133.webp":[1080,810],"img/photos/p10.webp":[960,1280],"img/photos/p113.webp":[1280,1280],"img/photos/p92.webp":[1037,1001],"img/photos/p93.webp":[1080,810],"img/photos/p112.webp":[1280,1280],"img/photos/p85.webp":[1280,960],"img/photos/p153.webp":[1061,963],"img/photos/cages1.webp":[1280,854],"img/photos/plate.webp":[1080,811],"img/photos/p50.webp":[1280,1275],"img/photos/p108.webp":[1280,1280],"img/photos/p57.webp":[1080,810],"img/photos/p142.webp":[1280,960],"img/photos/p123.webp":[1050,1400],"img/photos/p61.webp":[1114,1068],"img/photos/p77.webp":[877,742],"img/photos/p76.webp":[1280,1083],"img/photos/p60.webp":[1280,1243],"img/photos/p122.webp":[1280,960],"img/photos/p1.webp":[1269,1280],"img/photos/p114.webp":[1280,1280],"img/teams/11u-blue-2024.webp":[1280,960],"img/teams/10u-red-2024.webp":[1080,810],"img/teams/11u-red-2024.webp":[1170,771],"img/teams/9u-2024.webp":[1280,994],"img/teams/12u-red-2024.webp":[1280,960],"img/teams/12u-grey-2024.webp":[1280,960],"img/teams/13u-blue-2024.webp":[1050,1400],"img/staff/ingram.webp":[675,900],"img/staff/obrien.webp":[675,900],"img/staff/fay.webp":[519,900],"img/staff/zides.webp":[158,244],"img/staff/rhone.webp":[675,900],"img/staff/ainsworth.webp":[675,900],"img/staff/kefalis.webp":[263,228],"img/staff/panell.webp":[675,900]};
