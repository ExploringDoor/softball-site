/* MKW Elite Girls Basketball sample site: all content lives here.
   REAL = taken from the club's own public pages: mkwelitebasketball.com (home page and blog posts),
          its Facebook page (facebook.com/hanoverhavocgirlsbball) and Instagram (@mkw_elite), read December 23, 2026.
   SAMPLE = made up to show a feature, and marked Sample on the page. */
window.MKW = {
  photos: window.MKW_PHOTOS || [],

  club: {
    name: 'MKW Elite Girls Basketball',
    city: 'Richmond, Virginia',
    tagline: 'We build confidence, skills, and character to make great players.',
    phone: '804-519-7212', email: 'dfordva@gmail.com',
    director: 'David Ford', directorRole: 'Director and President, MKW Elite Girls Basketball',
    realSite: 'https://mkwelitebasketball.com'
  },

  /* REAL: the February 21, 2027 tryout post (Facebook, December 2026) and the club site. */
  tryout: {
    short: 'Sunday, Feb 21', long: 'Sunday, February 21, 2027',
    who: 'All teams, 2nd through 12th grade,',
    gym: 'UTurn, 2101 Maywill St., Richmond', gymShort: 'UTurn (2101 Maywill St.)', gymName: 'UTurn', addr: '2101 Maywill St., Richmond, VA',
    map: 'https://maps.app.goo.gl/RXLEhaBgHxK3VZYUA',
    intro: 'Tryouts for every MKW team are Sunday, February 21 at UTurn. Come be part of the area\'s largest all girls basketball organization.',
    slots: { A: '1:00 to 2:30 PM', B: '3:00 to 5:00 PM' },
    grades: [['2nd', 'A'], ['3rd', 'A'], ['4th', 'A'], ['5th', 'A'], ['6th', 'A'], ['7th', 'A'], ['8th', 'B'], ['9th', 'B'], ['10th', 'B'], ['11th', 'B'], ['12th', 'B']],
    sessions: [
      { time: '1:00 to 2:30 PM', h: '2nd through 7th grade', teams: ['2036-elite', '2035-elite', '2035-blue', '2034-elite', '2034-blue', '2033-elite', '2033-blue', '2032-elite', '2032-select'] },
      { time: '3:00 to 5:00 PM', h: '8th grade and high school', teams: ['2031-elite', '2031-select', '2031-purple', '2030-elite', '2030-select', '2029-elite', 'hs-blue', '2028-elite'] }
    ],
    photo: 'tryout',
    know: ['Register before you come so the coaches have her name and grade.', 'MKW has multiple teams in each grade: national Elite, Select and local teams.', 'Two practices a week built on ball handling, defense, shooting form, basketball IQ and passing.', 'Multi sport athletes are welcome. The club says it has some flexibility to work around other schedules.', 'All coaches are USA Basketball certified.'],
    formWhy: ['Pick a grade and the form shows the right session and gym.', 'Parents get a text confirmation with the address.', 'Coaches get one check in list instead of a spreadsheet export.'],
    after: [
      ['Practice', 'Two practices per week focused on skill development: ball handling, defense, shooting form, basketball IQ and passing.'],
      ['Tournaments', 'A couple of tournaments a month. Mostly local for elementary and middle school teams. Elite teams play a college exposure schedule, with exposure teams playing into the July NCAA live period.'],
      ['Season', 'The season runs until early June for most teams. High school exposure teams finish in late July.']
    ],
    feeNote: 'Fees are not listed on the club\'s current site. The last amounts it posted were for spring 2024: $95 per month paid quarterly, a $125 tournament fee and $140 for a uniform for new players.'
  },

  /* REAL: the 17 teams named in the club's December 2026 tryout posts. Coaches from the club's September 2026 "Meet the Staff" posts. */
  teams: [
    { id: '2036-elite', year: '2036', name: 'Elite 2036', level: 'elite', tier: 'Elite', group: '2036', groupBig: '2036', groupSmall: '2nd and 3rd grade', gradeLabel: '2nd and 3rd grade', gradeShort: '2nd and 3rd', gradeOpt: '3rd', slot: 'A', blurb: 'The youngest team in the program. Fundamentals first, and a lot of fun.', facts: ['2nd and 3rd grade team', 'Plays local', 'Two practices a week'] },
    { id: '2035-elite', year: '2035', name: 'Elite 2035', level: 'elite', tier: 'Elite', group: '2035', groupBig: '2035', groupSmall: '4th grade', gradeLabel: '4th grade', gradeShort: '4th', gradeOpt: '4th', slot: 'A', blurb: 'Fourth grade Elite team.', facts: ['4th grade team', 'Plays local', 'Ran a diaper drive with Little Hands Virginia in October 2026'] },
    { id: '2035-blue', year: '2035', name: 'Blue 2035', level: 'blue', tier: 'Local', group: '2035', groupBig: '2035', groupSmall: '4th grade', gradeLabel: '4th grade', gradeShort: '4th', gradeOpt: '4th', slot: 'A', blurb: 'Fourth grade local team.', facts: ['4th grade team', 'Plays local', 'Two practices a week'] },
    { id: '2034-elite', year: '2034', name: 'Elite 2034', level: 'elite', tier: 'Elite', group: '2034', groupBig: '2034', groupSmall: '5th grade', gradeLabel: '5th grade', gradeShort: '5th', gradeOpt: '5th', slot: 'A', coach: 'David Ford', blurb: 'Fifth grade Elite team, coached by the club\'s director.', facts: ['5th grade team', 'Head coach: David Ford', 'Plays local'] },
    { id: '2034-blue', year: '2034', name: 'Blue 2034', level: 'blue', tier: 'Local', group: '2034', groupBig: '2034', groupSmall: '5th grade', gradeLabel: '5th grade', gradeShort: '5th', gradeOpt: '5th', slot: 'A', coach: 'David Ford', blurb: 'Fifth grade local team.', facts: ['5th grade team', 'Head coach: David Ford', 'Plays local'] },
    { id: '2033-elite', year: '2033', name: 'Elite 2033', level: 'elite', tier: 'National', group: '2033', groupBig: '2033', groupSmall: '6th grade', gradeLabel: '6th grade, National Team', gradeShort: '6th', gradeOpt: '6th', slot: 'A', coach: 'David Ford', photo: 'team-2033', blurb: 'Undefeated this winter and starting to compete at the national level this season.', facts: ['7-0 on the season as of December 20, 2026', 'Playing up in a 7th grade division', '2026 PGTH Winter League champions', '2026 Teammate Basketball Virginia State champions, playing up in the 6th grade division', 'Head coach: David Ford'] },
    { id: '2033-blue', year: '2033', name: 'Blue 2033', level: 'blue', tier: 'Local', group: '2033', groupBig: '2033', groupSmall: '6th grade', gradeLabel: '6th grade', gradeShort: '6th', gradeOpt: '6th', slot: 'A', coach: 'Codie Helig', blurb: 'Sixth grade local team that has been playing up a grade and winning.', facts: ['Undefeated on the season as of December 13, 2026', 'Playing up in a 7th grade division', 'Head coach: Codie Helig'] },
    { id: '2032-elite', year: '2032', name: 'Elite 2032', level: 'elite', tier: 'National', group: '2032', groupBig: '2032', groupSmall: '7th grade', gradeLabel: '7th grade, National Team', gradeShort: '7th', gradeOpt: '7th', slot: 'A', coach: 'Jonathan Hochman', photo: 'team-2032', blurb: 'Lost only two games to teams in its own age group all of last season, and earned an invite to the Elite 40 circuit.', facts: ['2026 Beast of the East national champions', '2026 Run for the Roses Platinum runner-up (4-1)', '2026 DMV Challenge champions', 'Playing the MADE Hoops Winter League at Spooky Nook', 'Head coach: Jonathan Hochman, since 2023'] },
    { id: '2032-select', year: '2032', name: 'Select 2032', level: 'select', tier: 'Pre-National', group: '2032', groupBig: '2032', groupSmall: '7th grade', gradeLabel: '7th grade, Pre-National Team', gradeShort: '7th', gradeOpt: '7th', slot: 'A', coach: 'Paris Sparx and Makayla Stanley', blurb: 'The step between local and national play for 7th graders.', facts: ['Pre-National team', 'Part of the 7-1 and 5-1 Manassas weekends this winter', 'Head coach: Paris Sparx. Assistant: Makayla Stanley'] },
    { id: '2031-elite', year: '2031', name: 'Elite 2031', level: 'elite', tier: 'National', group: '2031', groupBig: '2031', groupSmall: '8th grade', gradeLabel: '8th grade, National Team, Elite 40', gradeShort: '8th', gradeOpt: '8th', slot: 'B', coach: 'Anthony Cuevas', photo: 'rings', blurb: 'One of the top 8th grade teams in the country, and now part of the Elite 40 circuit.', facts: ['2026 Beast of the East national champions', '2026 Run for the Roses Gold runner-up', '2026 Boo Williams Summer Invitational champions', '2026 Prep Girls Hoops champions in Hampton (3-0, 119-39)', 'MADE Hoops Winter Series East Coast Final semifinalists', 'Head coach: Anthony Cuevas, since 2023'] },
    { id: '2031-select', year: '2031', name: 'Select 2031', level: 'select', tier: 'National', group: '2031', groupBig: '2031', groupSmall: '8th grade', gradeLabel: '8th grade, National Team', gradeShort: '8th', gradeOpt: '8th', slot: 'B', coach: 'Omari White', blurb: 'A second national team for 8th graders.', facts: ['National team', 'Part of the 7-1 Manassas weekend in November 2026', 'Finished top 3 with both other MKW teams at a Zero Gravity event in spring 2026', 'Head coach: Omari White'] },
    { id: '2031-purple', year: '2031', name: 'Purple 2031', level: 'purple', tier: 'Local', group: '2031', groupBig: '2031', groupSmall: '8th grade', gradeLabel: '8th grade, local team', gradeShort: '8th', gradeOpt: '8th', slot: 'B', coach: 'Tori Wilson', blurb: 'The local 8th grade team.', facts: ['Local team', 'Head coach: Tori Wilson'] },
    { id: '2030-elite', year: '2030', name: 'Elite 2030', level: 'elite', tier: 'National', group: '2030', groupBig: '2030', groupSmall: '9th grade', gradeLabel: '9th grade, National Team', gradeShort: '9th', gradeOpt: '9th', slot: 'B', photo: 'r4r-team', blurb: 'The 2026 Run for the Roses Gold Bracket champions. All 10 players made their high school varsity teams this fall.', facts: ['2026 Run for the Roses Gold Bracket champions', '10 for 10: every player made varsity as a freshman', 'Reached the 2026 Boo Williams Summer League Invitational championship game', 'Won the 2025 Sleigh Bells Slam at JMU (3-0)'] },
    { id: '2030-select', year: '2030', name: 'Select 2030', level: 'select', tier: 'National', group: '2030', groupBig: '2030', groupSmall: '9th grade', gradeLabel: '9th grade, National Team', gradeShort: '9th', gradeOpt: '9th', slot: 'B', blurb: 'A second national team for the class of 2030.', facts: ['National team', 'Plays a national exposure schedule'] },
    { id: '2029-elite', year: '2029', name: 'Elite 2029', level: 'elite', tier: 'National', group: '2029', groupBig: '2029', groupSmall: '10th grade', gradeLabel: '10th grade, National Team', gradeShort: '10th', gradeOpt: '10th', slot: 'B', coach: 'David Ford', blurb: 'Entering the season when their names start filling out college coaches\' recruiting boards.', facts: ['2026 Shamrock Showcase champions', '2026 Virginia State Championship runner-up', 'Played Run for the Roses and the Hoop Group championship in July 2026', 'Head coach: David Ford'] },
    { id: '2028-elite', year: '2028', name: 'Elite 2028', level: 'elite', tier: 'National', group: '2028', groupBig: '2028', groupSmall: '11th grade', gradeLabel: '11th grade, National Team', gradeShort: '11th', gradeOpt: '11th', slot: 'B', coach: 'David Ford', blurb: 'The final chapter: the last AAU season for the class of 2028, played in front of college coaches at every NCAA live period.', facts: ['Hoop Group National Summer Championship semifinalists, 2026', '2-2 in the Run for the Roses Platinum Bracket, 2026', 'Runner-up to MKW Elite 2027 at the Boo Williams Summer League Invitational', 'Head coach: David Ford'] },
    { id: 'hs-blue', year: '', name: 'Blue High School', level: 'blue', tier: 'Local', group: 'hs', groupBig: 'HS', groupSmall: '9th to 12th grade', gradeLabel: '9th through 12th grade, local team', gradeShort: '9th to 12th', gradeOpt: '9th', slot: 'B', blurb: 'A local high school team for players who want to keep playing without the travel.', facts: ['Open to 9th through 12th graders', 'Plays local'] }
  ],

  levels: [
    { k: 'elite', name: 'Elite', h: 'National teams', p: 'Starting in 6th grade, Elite teams play a national exposure schedule. High school Elite teams play through the July NCAA live periods in front of college coaches.' },
    { k: 'select', name: 'Select', h: 'National prep', p: 'Select teams also travel. The club calls the 7th grade Select team its Pre-National team: the step between local and national play.' },
    { k: 'blue', name: 'Blue and Purple', h: 'Local teams', p: 'Local teams stay close to Richmond, with the same two practices a week and the same coaching standards.' }
  ],

  facts: [
    ['17', 'teams on the February tryout list, 2nd grade through high school'],
    ['4', 'MKW teams in a Run for the Roses title game in 2026. Two won it.'],
    ['10/10', 'MKW Elite 2030 players who made varsity as freshmen'],
    ['100%', 'of the MKW Elite 2026 roster headed to college']
  ],

  /* REAL: from the club's posts (most are listed in its September 25, 2026 post) and its site. */
  titles: [
    { year: '2026', title: 'Run for the Roses Gold Bracket champions', who: 'MKW Elite 2030, Louisville' },
    { year: '2026', title: 'Beast of the East national champions', who: 'MKW Elite 2031 and MKW Elite 2032, Greensboro' },
    { year: '2026', title: 'Run for the Roses Bronze champions', who: 'MKW Elite 2027' },
    { year: '2026', title: 'Run for the Roses Gold runner-up', who: 'MKW Elite 2031' },
    { year: '2026', title: 'Run for the Roses Platinum runner-up', who: 'MKW Elite 2032 (4-1)' },
    { year: '2026', title: 'Boo Williams Summer Invitational champions', who: 'MKW Elite 2031' },
    { year: '2026', title: 'Zero Gravity Virginia State champions', who: 'MKW Elite 2027 (4-0)' },
    { year: '2026', title: 'Prep Girls Hoops champions, Hampton', who: 'MKW Elite 2031 (3-0, 119-39 combined)' },
    { year: '2026', title: 'Shamrock Showcase champions', who: 'MKW Elite 2029' },
    { year: '2026', title: 'PGTH Winter League champions', who: 'MKW Elite 2033 (34-8 in the final)' },
    { year: '2026', title: 'Teammate Basketball Virginia State champions', who: 'MKW Elite 2033, playing up in the 6th grade division' },
    { year: '2026', title: 'DMV Challenge champions', who: 'MKW Elite 2032' },
    { year: '2025', title: 'Sleigh Bells Slam champions at JMU', who: 'MKW Elite 2030 (3-0)' },
    { year: '2018', title: 'AYBT East Coast National Championship', who: 'Coach Ford\'s team, from the club site' }
  ],

  /* REAL: winter 2026-27 results from the club's posts. */
  results: [
    { date: '2026-12-20', event: 'MADE Hoops Winter League', where: 'Spooky Nook, PA', teams: 'Elite 2032', rec: '1-2', note: 'Faced both of last season\'s championship teams, each ranked in the top 13 nationally.', ids: ['2032-elite'] },
    { date: '2026-12-19', event: 'Dream Chasers tournament', where: '', teams: 'Elite 2033', rec: '2-0', note: 'Now 7-0 on the season.', ids: ['2033-elite'] },
    { date: '2026-12-12', event: 'Manassas', where: 'Manassas, VA', teams: 'Elite 2033, Blue 2033, Select 2032', rec: '5-1', note: 'Elite 2033 and Blue 2033 played up in a 7th grade division and stayed undefeated.', ids: ['2033-elite', '2033-blue', '2032-select'] },
    { date: '2026-12-05', event: 'Manassas', where: 'Manassas, VA', teams: 'Elite 2032', rec: '2-0', note: 'Warm up for the MADE Hoops Winter League.', ids: ['2032-elite'] },
    { date: '2026-11-21', event: 'Manassas', where: 'Manassas, VA', teams: 'Elite 2033, Blue 2033, Select 2032, Select 2031', rec: '7-1', note: 'Outscored opponents 294-107.', ids: ['2033-elite', '2033-blue', '2032-select', '2031-select'] }
  ],
  upcoming: [
    { date: '2026-12-28', name: 'Holiday Basketball and Sports Camp', when: 'Dec 28 to 31, 9:00 AM to 2:00 PM daily', where: 'UTurn, 2101 Maywill St., Richmond', href: 'camps.html#signup', cta: 'Sign up' },
    { date: '2026-12-30', name: 'Winter Skills Camp', when: 'Wednesday, Dec 30, 9:00 to 11:00 AM, 5th grade and under', where: 'UTurn, 2101 Maywill St., Richmond', href: 'camps.html#signup', cta: 'Sign up' },
    { date: '2027-02-21', name: 'Tryouts: 2nd through 7th grade', when: 'Sunday, Feb 21, 1:00 to 2:30 PM', where: 'UTurn, 2101 Maywill St., Richmond', href: 'tryouts.html#signup', cta: 'Register' },
    { date: '2027-02-21', name: 'Tryouts: 8th grade and high school', when: 'Sunday, Feb 21, 3:00 to 5:00 PM', where: 'UTurn, 2101 Maywill St., Richmond', href: 'tryouts.html#signup', cta: 'Register' }
  ],
  /* SAMPLE: made up rows, labelled Sample on the page. */
  sampleSched: [
    ['Mar 13 to 14', 'Spring Tip Off', 'Richmond, VA', 'All teams'],
    ['Mar 27 to 28', 'Capital City Classic', 'Henrico, VA', '4th through 8th grade'],
    ['Apr 17 to 18', 'Spring Live Period Showcase', 'Hampton, VA', 'High school Elite and Select'],
    ['May 8 to 9', 'Mother\'s Day Shootout', 'Manassas, VA', 'Blue and Purple teams'],
    ['Jul 8 to 11', 'Summer National Tournament', 'Louisville, KY', 'Elite teams, 6th grade and up']
  ],

  /* REAL: rewritten from the club's Facebook and Instagram posts. */
  news: [
    { id: 'spooky', date: '2026-12-22', tag: 'Elite 2032', title: '2032 takes on the best at Spooky Nook', photo: 'team-2032', body: 'MKW Elite 2032 went on the road to Spooky Nook for the MADE Hoops Winter League and faced both of last season\'s championship teams, each ranked in the top 13 nationally. They finished 1-2, loved the competition, and held their holiday party on the trip.' },
    { id: 'undefeated', date: '2026-12-20', tag: 'Elite 2033', title: '2033 moves to 7-0', photo: 'team-2033', body: 'MKW Elite 2033 went 2-0 at the Dream Chasers tournament on Saturday and is now 7-0 on the season. A week earlier in Manassas they played up in a 7th grade division and stayed unbeaten.' },
    { id: 'spiders', date: '2026-12-14', tag: 'Middle school', title: 'Halftime at the Richmond Spiders', photo: 'spiders-group', body: 'MKW middle school teams played the halftime show at the Richmond Spiders women\'s game against Liberty and, in the club\'s words, did not disappoint.' },
    { id: 'sperberg', date: '2026-12-21', tag: 'Commit', title: 'Scarlett Sperberg commits to Gardner-Webb', body: 'MKW Elite 2028 guard Scarlett Sperberg committed to play Division I lacrosse at Gardner-Webb. She is one of the original MKW players from when the doors first opened, and the club calls her one of the top point guards in the area. She will play her final AAU season for MKW this year.' },
    { id: 'gifts', date: '2026-12-12', tag: 'Community', title: 'Fourth year of holiday gifts for Hanover Safe Place', photo: 'giving-1', body: 'For the fourth year in a row, MKW families collected holiday gifts for a family served by Hanover Safe Place. The family sent back a handwritten thank you note.' },
    { id: 'media', date: '2026-12-09', tag: 'Program', title: 'Media Day, three days of it', photo: 'media-4', body: 'Every MKW team sat for team and player photos over three days in December.' },
    { id: 'manassas', date: '2026-11-22', tag: 'Results', title: '7-1 in Manassas to open the winter', photo: 'game-7', body: 'Elite 2033, Blue 2033, Select 2032 and Select 2031 went a combined 7-1 in Manassas, outscoring opponents 294-107.' },
    { id: 'anderson', date: '2026-11-16', tag: 'Commit', title: 'Daphne Anderson commits to Salisbury', body: 'MKW Elite 2027\'s Daphne Anderson, a senior at Louisa High School, committed to play at Salisbury University. She came to MKW five years ago. The club describes her as smart, tough, crafty and a relentless defender whose character is off the charts.' },
    { id: 'varsity', date: '2026-11-12', tag: 'Elite 2030', title: '10 for 10: every 2030 player makes varsity', photo: 'r4r-team', body: 'All ten MKW Elite 2030 players made their high school varsity teams as freshmen. The same group went from an opposing coach saying they would get demolished on the road to winning the Gold Bracket at Run for the Roses.' },
    { id: 'staff', date: '2026-09-25', tag: 'Program', title: 'Six years of building', body: 'The club marked six years of building a girls program with pathways that start in elementary school, and introduced its staff in a Meet the Staff series through September.' },
    { id: 'r4r', date: '2026-07-13', tag: 'Run for the Roses', title: 'Six teams, four title games, two championships', photo: 'r4r-celebrate', body: 'Six MKW Elite teams went to Run for the Roses in Louisville, which the club calls the largest girls basketball tournament in the world. Four reached a championship game and two won: Elite 2030 took the Gold Bracket and Elite 2027 won Bronze. Elite 2031 was the Gold runner-up and Elite 2032 the Platinum runner-up.' },
    { id: 'rings', date: '2026-05-25', tag: 'Beast of the East', title: 'Championship rings for 2031 and 2032', photo: 'rings', body: 'MKW Elite 2031 and MKW Elite 2032 picked up their championship rings from the Beast of the East National Exposure Tournament in Greensboro.' },
    { id: 'class26', date: '2026-05-23', tag: 'Class of 2026', title: 'Every 2026 senior is headed to college', body: 'The club reported that 100% of the MKW Elite 2026 roster is attending college, including several who will play college basketball.' },
    { id: 'rosenfeldt', date: '2026-05-07', tag: 'Commit', title: 'Claire Rosenfeldt commits to Dickinson', body: 'MKW Elite 2026\'s Claire Rosenfeldt committed to Dickinson College, where she will be a two sport athlete: basketball and pole vault.' },
    { id: 'brady', date: '2026-03-01', tag: 'Commit', title: 'Peyton Brady commits to Bridgewater', body: 'MKW Elite 2026\'s Peyton Brady committed to Bridgewater College. The club called her extremely versatile with a very high basketball IQ. By October she was on the floor with the Bridgewater Eagles.' }
  ],

  /* REAL: camps, clinics and 3v3 from the club's posts and blog. Winter camps are current. Summer rows are the 2026 dates and prices. */
  campsIntro: 'Skills camps over winter break, weekly skills clinics all summer and a 3v3 league that has sold out three years running. MKW players and non members are both welcome.',
  campGroups: [{ k: 'elem', name: 'Elementary', sub: '5th grade and under' }, { k: 'mid', name: 'Middle school', sub: '6th to 8th grade' }, { k: 'high', name: 'High school', sub: '9th to 12th grade' }],
  camps: [
    { id: 'winter', live: true, date: '2026-12-30', name: 'Winter Skills Camp', who: 'Girls, 5th grade and under', when: 'Wednesday, Dec 30, 9:00 to 11:00 AM', where: 'UTurn, 2101 Maywill St., Richmond', price: 45,
      blurb: 'Ball handling, shooting, finishing, defense and passing, ending in a scrimmage.', points: ['Coached by former Bridgewater College point guard Kayla Ford and MKW director David Ford', 'Bring a basketball, energy and a water bottle', 'Limited space'],
      groups: ['elem'], by: { elem: { when: 'Wed, Dec 30, 9:00 to 11:00 AM', price: 45 } } },
    { id: 'holiday', live: true, date: '2026-12-28', name: 'Holiday Basketball and Sports Camp', who: 'Girls, ages 5 to 14', when: 'Dec 28 to 31, 9:00 AM to 2:00 PM daily', where: 'UTurn, 2101 Maywill St., Richmond', price: 225,
      blurb: 'A week of basketball training, sports activities, games and competitions over winter break.', points: ['Skill development, shooting and ball handling drills', 'Speed and agility work, team competitions, daily games and challenges', 'Prizes and awards given daily', 'Bring a basketball, water bottle, athletic shoes, lunch and a snack'],
      groups: ['elem', 'mid'], by: { elem: { when: 'Dec 28 to 31, 9:00 AM to 2:00 PM', price: 225 }, mid: { when: 'Dec 28 to 31, 9:00 AM to 2:00 PM', price: 225 } } },
    { id: 'skills', live: false, name: 'Summer Skills Clinics', who: 'Rising 2nd through 12th grade', where: 'UTurn, 2101 Maywill St., Richmond', pastNote: 'summer 2026 dates',
      blurb: 'Weekly clinics on shooting, ball handling, passing, defense, court awareness and basketball IQ, finishing with live scrimmages. The club says more than 98% of its 6th graders made their middle school teams over the past five years.',
      table: [['Elementary, rising 2nd to 5th', 'Tuesdays, Jul 7 to Aug 25, 6:00 to 7:30 PM', 85], ['Middle school, rising 6th to 8th', 'Thursdays, Jul 16 to Aug 20, 6:00 to 7:45 PM', 95], ['High school, rising 9th to 12th', 'Mondays, Aug 3 to Oct 19, 6:00 to 8:00 PM', 135]],
      points: ['One price covers as many sessions as you can attend', 'All skill levels welcome'],
      groups: ['elem', 'mid', 'high'], by: { elem: { when: 'Tuesdays, Jul 7 to Aug 25, 6:00 to 7:30 PM', price: 85 }, mid: { when: 'Thursdays, Jul 16 to Aug 20, 6:00 to 7:45 PM', price: 95 }, high: { when: 'Mondays, Aug 3 to Oct 19, 6:00 to 8:00 PM', price: 135 } } },
    { id: '3v3', live: false, name: '3v3 Summer League', who: 'Rising 5th and under through 12th grade', where: 'UTurn, 2101 Maywill St., Richmond', pastNote: 'summer 2026 dates',
      blurb: 'Four Sundays in August, 8 to 12 games, five players per team and single elimination playoffs on the final Sunday. More than 80 middle school girls played in 2026.',
      table: [['Rising 5th and under', 'Sundays, Aug 2 to 23, 1:00 to 2:30 PM', 100], ['Rising 6th to 8th', 'Sundays, Aug 2 to 23, 3:00 to 4:30 PM', 100], ['Rising 9th to 12th', 'Sundays, Aug 2 to 23, 5:00 to 6:30 PM', 100]],
      points: ['League T-shirt included', 'Teams are balanced by MKW coaches', 'Sold out three years in a row'],
      groups: ['elem', 'mid', 'high'], by: { elem: { when: 'Sundays, Aug 2 to 23, 1:00 to 2:30 PM', price: 100 }, mid: { when: 'Sundays, Aug 2 to 23, 3:00 to 4:30 PM', price: 100 }, high: { when: 'Sundays, Aug 2 to 23, 5:00 to 6:30 PM', price: 100 } } }
  ],
  meganClinic: 'Megan Walker hosted the first MKW Shooting Clinic at St. Joseph\'s Villa in May 2023, and WTVR CBS 6 came out to cover it. The club also runs a Middle School Prep Camp each August with coaches Speedy Baughman and Rick Brennan, now in its fifth year.',

  megan: {
    short: 'Megan Walker led Monacan High School to three Virginia Class 4A state championships, was the No. 1 recruit in the country in the class of 2017 and the national player of the year, then became an All-American at UConn and a WNBA draft pick.',
    bio: ['Megan Walker played for Monacan High School, where she helped lead her team to three Virginia Class 4A state championships. She was ranked the No. 1 recruit nationally in the class of 2017.', 'In three seasons at UConn she totaled 1,251 points and 559 rebounds and was named a 2020 All-American. She was drafted into the WNBA as a junior in 2020 by the New York Liberty.', 'The club says its players get opportunities unlike any other organization in the area thanks to the network she has built from Monacan to UConn to the pros.'],
    stats: [['No. 1', 'recruit in the class of 2017'], ['1,251', 'points in three seasons at UConn'], ['2020', 'All-American and WNBA draft pick']]
  },

  /* REAL: the club site bio and its September 2026 "Meet the Staff" posts. */
  staffLine: 'Former college players, high school and middle school coaches and experienced AAU coaches. All MKW coaches are USA Basketball certified.',
  coaches: [
    { name: 'David Ford', role: 'Director and President. Head coach: high school national teams, Elite 2033, Elite 2034, Blue 2034', img: 'ford', big: true, bio: ['Coach Ford has coached girls basketball for 16 years and served as an organization director for 12, which makes him one of the longest tenured coaches in the area. Players he has coached have gone on to every level of college basketball, including multiple Division I players. Every player who has completed his program has gone on to college.', 'Six years ago he revived the organization that became MKW Elite Girls Basketball, now the area\'s largest and only exclusively girls program. A lifelong Hanover County resident and father of five, four of them daughters, he also serves on the board of Hanover Youth Basketball.', 'His teams have won the 2018 AYBT East Coast National Championship and the Coaches Choice Inner Harbor Challenge, among others.'] },
    { name: 'Megan Walker', role: 'The MKW in MKW Elite', img: 'megan', bio: ['2017 national player of the year at Monacan High School, 2020 All-American at UConn and a WNBA draft pick. She hosts MKW clinics and her network opens doors for MKW players.'] },
    { name: 'Anthony Cuevas', role: 'Head coach, Elite 2031', img: 'cuevas', bio: ['Two time New York State high school champion at Peekskill, All-Region player and later assistant coach at Alfred State College. Head coach of MKW Elite 2031 since 2023, a group that won the Beast of the East and the Boo Williams Summer Invitational and finished second at Run for the Roses in 2026.'] },
    { name: 'Jonathan Hochman', role: 'Head coach, Elite 2032', img: 'hochman', bio: ['Head coach of MKW Elite 2032 since 2023. Coached four years at Denbigh High School and was head coach at Grafton High School for six. His team lost only two games to teams in its own age group all of last season.'] },
    { name: 'Paris Sparx and Makayla Stanley', role: 'Head coach and assistant coach, Select 2032', img: 'paris', bio: ['Paris grew up in Richmond basketball, scored more than 1,500 career points and played professionally in Belize and Italy. Makayla was a four time All-State player at Glen Allen and played Division I at West Virginia, and now leads the girls programs at Glen Allen High School and Hungary Creek Middle School.'] },
    { name: 'Codie Helig', role: 'Head coach, Blue 2033', img: 'helig', bio: ['A lifelong Hanover resident with 20 years in the game. Played at Lee-Davis High School and at Mary Baldwin University. In her second year with MKW.'] },
    { name: 'Omari White', role: 'Head coach, Select 2031', img: 'white', bio: ['Introduced as head coach of MKW Select 2031 in the club\'s September 2026 Meet the Staff series.'] },
    { name: 'Tori Wilson', role: 'Head coach, Purple 2031', bio: ['Has coached youth basketball for several seasons and has been with MKW for the past year, with a focus on building each player\'s confidence.'] },
    { name: 'Kayla Ford', role: 'Camp coach', bio: ['Former Bridgewater College point guard. Coaches the Winter Skills Camp with David Ford.'] },
    { name: 'Hanna Grace Daniel', role: 'Coach, Elite 2034. MKW Elite 2026 alum', bio: ['One of the toughest players the club says it has coached, now back in the gym helping coach the 5th graders.'] }
  ],
  coachPoints: ['Skills and fundamentals are at the core of every practice.', 'Versatility instead of fixed positions.', 'We teach you how to play, not just how to run a play.', 'Positive reinforcement, confidence and basketball IQ, from elementary school to the college level.'],

  about: {
    lead: 'MKW Elite, Megan Walker Girls Basketball, is Central Virginia\'s only exclusively girls AAU organization: a travel program that takes players from elementary school through high school and on to college teams.',
    photo: 'spiders-group', givePhoto: 'giving-1',
    philosophy: ['MKW Elite is a travel basketball organization in Richmond, Virginia, focused on taking players from elementary through high school levels and propelling them onto a college team. We emphasize character before talent, hard work instead of entitlement, and team before individuals.', 'Skills and fundamentals are at the core of every team practice. We prioritize developing basketball players over scheming up opportunities for individuals, teaching versatility instead of fixed positions, and fostering an understanding of all in team basketball.'],
    history: [
      ['Havoc Girls Basketball', 'The program began as Havoc Girls Basketball in Hanover County. Coach Ford\'s teams won the 2018 AYBT East Coast National Championship and the Coaches Choice Inner Harbor Challenge.'],
      ['MKW Elite', 'Six years ago Coach Ford revived the organization that became MKW Elite, named for Megan Walker. She hosted the first MKW Shooting Clinic in May 2023.'],
      ['Elite 40', 'MKW is now an Elite 40 organization. Elite 2031 and Elite 2032 earned invitations to the Elite 40 circuit after their 2026 seasons.']
    ],
    program: [
      { h: 'Grades 4 to 8', items: ['The year runs from September through June. Tryouts are in the fall, with open spots filled through the year.', 'Two practices a week.', 'November to February: about one tournament a month, usually one day events within two hours of Richmond.', 'March to June: about two tournaments a month, usually two day events. Elite teams from 6th grade up also play exposure tournaments.'] },
      { h: 'Grades 9 to 11', items: ['The year runs from February through July. Tryouts follow the high school season.', 'Two practices a week.', 'March to July: about two weekend tournaments a month, most within three hours of Richmond.', 'Higher profile exposure tournaments mean longer trips, including the July NCAA live periods.'] }
    ],
    give: ['Holiday gifts for a Hanover Safe Place family, four years running.', 'Volunteers at the Ginter Park Food Bank.', 'A diaper drive with Little Hands Virginia, run by the 2035 team.', 'Meal and hygiene kits packed for the Atlantic Outreach Group.', 'A youth charity basketball camp organized by an MKW Elite 2028 player.']
  },

  gyms: [
    { name: 'UTurn', addr: '2101 Maywill St., Richmond, VA', use: 'Tryouts, camps, clinics and the 3v3 league', map: 'https://maps.app.goo.gl/RXLEhaBgHxK3VZYUA' },
    { name: 'St. Joseph\'s Villa', addr: 'Brook Road, Richmond, VA', use: 'Listed on the club site as the team practice gym', map: '' }
  ],
  social: [['Facebook', 'https://www.facebook.com/hanoverhavocgirlsbball', 'MKW Elite Girl\'s Basketball'], ['Instagram', 'https://www.instagram.com/mkw_elite', '@mkw_elite']],

  /* REAL: only players the club has named in its own public posts, with what the post said. */
  board: {
    years: [2028, 2029, 2030],
    players: [
      { name: 'Scarlett Sperberg', year: 2028, line: 'Point guard, MKW Elite 2028', note: 'Committed to Gardner-Webb (lacrosse)', href: 'news.html#sperberg' },
      { name: 'Carrie Burton', year: 2028, line: 'Guard, MKW Elite 2028', note: '2nd team All-District. Won the club 3 point contest (15 of 25)', href: 'players.html' },
      { name: 'Makenzee Dunson', year: 2028, line: 'MKW Elite 2028', note: 'Regional champion, 6th Man Award, 4.0 student', href: 'players.html' },
      { name: 'Sample Player', year: 2029, line: '5\'9" guard, MKW Elite 2029', sample: true, href: 'player.html?id=sample' },
      { name: 'Hailey Doolen', year: 2029, line: 'MKW Elite 2029', note: '2nd team All-Region as a freshman', href: 'players.html' }
    ],
    ghost: { 2028: 'Full roster added by the coach after tryouts', 2029: 'Full roster added by the coach after tryouts', 2030: '10 players, all on varsity. Roster added by the coach.' },
    why: ['MKW Elite high school teams travel to every NCAA live period.', 'More than 600 college programs sent coaches to Run for the Roses, where six MKW teams played in 2026.', 'MKW Elite 2027 had 17 college offers and counting as of September 2026.']
  },
  /* SAMPLE: an invented player to show the full recruiting page. */
  samplePlayer: {
    name: 'Sample Player', no: '23', ht: '5\'9"', pos: 'G', year: '2029', team: 'MKW Elite 2029',
    statHead: ['Season', 'GP', 'PPG', 'RPG', 'APG', 'SPG', 'FG%', '3P%', 'FT%'],
    stats: [['2026 club', '34', '12.4', '4.1', '3.6', '2.2', '44', '36', '78'], ['2025-26 school', '22', '10.8', '3.7', '4.0', '2.5', '42', '33', '74']],
    about: [['Academics', '3.8 GPA, honor roll. Interested in nursing and exercise science.'], ['Game', 'Combo guard who defends the other team\'s best player and makes the extra pass.']],
    events: [['2027-04-17', 'Spring Live Period Showcase', 'Hampton, VA'], ['2027-07-08', 'Summer National Tournament', 'Louisville, KY']]
  },

  /* REAL: commits and college players named in the club's posts. */
  alumni: {
    intro: 'MKW exists to get players from elementary school to a college team. These are the players the club has named in its own posts.',
    photo: 'r4r-celebrate',
    commits: [
      { id: 'brady', name: 'Peyton Brady', college: 'Bridgewater College', cls: '2026', line: 'Playing this season with the Bridgewater Eagles', news: 'brady' },
      { id: 'rosenfeldt', name: 'Claire Rosenfeldt', college: 'Dickinson College', cls: '2026', line: 'Basketball and pole vault', news: 'rosenfeldt' },
      { id: 'anderson', name: 'Daphne Anderson', college: 'Salisbury University', cls: '2027', line: 'Committed November 2026', news: 'anderson' },
      { id: 'sperberg', name: 'Scarlett Sperberg', college: 'Gardner-Webb University', cls: '2028', line: 'Division I lacrosse. Committed December 2026', news: 'sperberg' }
    ],
    claims: ['100% of the MKW Elite 2026 roster is attending college, including several playing college basketball (club post, May 2026).', 'MKW Elite 2027: 17 college offers and counting (club post, September 2026).', 'Last year\'s 11th grade team placed nine players on college basketball teams (club site).', 'Every player who has completed Coach Ford\'s program has gone on to college (club post, September 2026).', 'All ten MKW Elite 2030 players made varsity as freshmen (club post, November 2026).']
  },

  register: {
    steps: ['The coach sends the family an offer by text after tryouts.', 'The parent opens this page, confirms the team, picks uniform sizes and jersey numbers.', 'The family picks a payment plan and pays on a secure checkout page run by the payment company. The club never handles card numbers.'],
    plans: ['Pay in full', 'Quarterly payments', 'Monthly payments'],
    feeNote: 'No fees are shown because the club has not posted current ones. On the live site each plan shows the real amount for that team.'
  },

  home: { hero: 'r4r-celebrate', megan: 'megan-group', camp: 'camp', strip: ['game-2', 'game-4', 'camp-3', 'huddle'] },
  galleries: [
    { name: 'Game days', note: 'Manassas and Spooky Nook, winter 2026.', ids: ['game-7', 'game-1', 'game-2', 'spooky-game', 'game-4', 'game-3', 'game-6', 'game-5', 'huddle'] },
    { name: 'Teams and trophies', note: 'Run for the Roses, Beast of the East and this winter.', ids: ['r4r-celebrate', 'r4r-team', 'rings', 'team-2032', 'team-2033', 'zg-champs', 'r4r-sign', 'spiders-group', 'spiders-seven'] },
    { name: 'Around the program', note: 'Media Day, tryouts, the 3v3 league and giving back.', ids: ['media-1', 'media-2', 'media-3', 'media-4', 'tryout', 'camp', 'camp-2', 'camp-3', 'ford-hs', 'megan-group', 'giving-1'] }
  ]
};
