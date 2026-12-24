/* South Texas Sliders sample site. Content only. Lists of alumni, rosters and results live in gen.js. */
window.SLIDERS = {
  club: {
    name: 'South Texas Sliders',
    short: 'Sliders',
    tag: 'Established in 2003 | San Antonio, Texas',
    founded: 2003,
    email: 'gmsouthtexassliders@gmail.com',
    mail: ['South Texas Sliders Baseball', '215 West Bandera Road', 'Suite 114 Box 1026', 'Boerne, Texas 78006'],
    tryoutContact: { name: 'Coach Jeff Quillin', phone: '361-522-5609' },
    facebook: 'https://www.facebook.com/stsliders/',
    x: 'https://twitter.com/stsliders',
    portal: 'https://southtexassliders.leagueapps.com/login',
    areas: ['San Antonio', 'Boerne', 'Houston', 'Rio Grande Valley', 'Corpus Christi', 'Eagle Pass']
  },

  /* The club's own About page, word for word in meaning, trimmed for layout. */
  mission: {
    lead: 'The mission of the South Texas Sliders Baseball program is to be successful at accomplishing the following goals.',
    goals: [
      { h: 'Run it right', t: 'Administer the program in an organized, efficient manner that takes into account all age group participants and parents. Continue to improve what is provided to those that are members of our program.' },
      { h: 'Coaches who earn respect', t: 'Provide a coaching staff that helps to improve the abilities of the players, conducts themselves in a manner that is respected by players, parents and opposing programs, and understands that select baseball needs to be fun.' },
      { h: 'A nine month program', t: 'Conduct a nine month program that provides the high standards of the program to all age levels.' }
    ],
    young: { h: '12U to 15U standards', items: ['Improve individual skills', 'Work on understanding the team aspect of baseball', 'Play against competition levels that raise the level of your game', 'Build positive relationships with Sliders staff, teammates and parents'] },
    old: { h: '16U to 18U standards', items: ['Provide a forum in which players can gain exposure to collegiate and professional scouts, and promote our players\' abilities to play at those levels', 'Attend events that attract the best players on a state and national level', 'Work in conjunction with players and parents throughout the recruiting process', 'Play against competition levels that raise the level of your game', 'Build positive relationships with Sliders staff, teammates and parents'] }
  },

  /* From the club's Championships page. */
  titles: [
    { y: '2019', t: 'Texas Premier 16U West Championship' },
    { y: '2018', t: 'Premier Baseball Junior National Champions' },
    { y: '2015', t: 'Premier Baseball Junior National Champions' },
    { y: '2014', t: 'Premier Baseball Junior National Champions' },
    { y: '2014', t: 'Premier Baseball Freshman National Champions' },
    { y: '2011', t: 'Premier Baseball Incoming Freshman National Champions' },
    { y: '2010', t: 'Premier Baseball Junior National Champions' },
    { y: '2010', t: 'Premier Baseball Incoming National Champions' },
    { y: '2005', t: 'Premier Baseball Freshman National Champions' }
  ],

  /* From the club's news posts (all 2019). */
  finishes: [
    { t: '17U Mayer', d: 'Third place at the 2019 Perfect Game WWBA National Championship in Atlanta, a field that started with more than 380 teams. Second year in a row in the top 8.' },
    { t: '16U Horner', d: 'Reached the national championship game at the 2019 Premier National Tournament in Lubbock.' },
    { t: '16U O\'Hara', d: 'Went 7-1 to win the 2019 Texas Premier West Championship in Albuquerque, scoring 3 in the top of the 7th to win 11-9.' },
    { t: '15U Koehl', d: 'Runner-up at the 2019 15U Texas Premier State Tournament. Finished the summer 22-4-2.' },
    { t: '17U Lynch', d: 'Won the consolation championship at the 2019 Premier Baseball National Championship in Joplin, finishing the week 7-1.' }
  ],

  /* team: true shows the photo whole, at its own shape. The fb/ files are from the club's Facebook page. */
  photos: [
    { f: 'fb/team-high-school-hankersley-field', w: 1230, h: 556, team: true, cap: 'Sliders high school players at Hankersley Baseball Field, posted July 2026', pos: '50% 50%' },
    { f: 'fb/team-11u-fall-league-champions', w: 1278, h: 840, team: true, cap: '11U, San Antonio Fall League end of season champions, 2026', pos: '50% 50%' },
    { f: 'fb/team-youth-two-squads', w: 1200, h: 840, team: true, cap: 'Two Sliders youth squads together, posted July 2026', pos: '50% 50%' },
    { f: 'fb/team-2025-houston-super-regional-champions', w: 1200, h: 840, team: true, cap: '2025 Houston Super Regional NIT champions', pos: '50% 50%' },
    { f: 'fb/team-premier-junior-champions', w: 1048, h: 700, team: true, cap: 'Premier Baseball Junior Champions, Joplin, Missouri', pos: '50% 50%' },
    { f: 'pitcher', w: 1024, h: 683, cap: 'On the mound in the home whites', pos: '62% 40%' },
    { f: 'champs-2019', team: true, w: 679, h: 453, cap: '16U O\'Hara, 2019 Texas Premier 16U West champions, Albuquerque', pos: '50% 40%' },
    { f: 'batter', w: 1600, h: 1067, cap: 'Number 21 turns on one', pos: '40% 40%' },
    { f: 'mayer-2019', team: true, w: 683, h: 414, cap: '17U Mayer, third place at the 2019 Perfect Game WWBA National Championship, Atlanta', pos: '50% 35%' },
    { f: 'horner-2019', team: true, w: 1600, h: 1200, cap: '16U Horner after the 2019 Premier National Tournament, Lubbock', pos: '50% 45%' },
    { f: 'runner', w: 1024, h: 683, cap: 'Rounding second', pos: '75% 40%' },
    { f: 'lynch-2019', team: true, w: 1600, h: 900, cap: '17U Lynch, consolation champions at the 2019 Premier Baseball National Championship, Joplin', pos: '50% 40%' },
    { f: 'hitter', w: 1024, h: 683, cap: 'In the box', pos: '42% 45%' },
    { f: 'koehl-2019', team: true, w: 750, h: 541, cap: '15U Koehl, runner-up at the 2019 Texas Premier State Tournament', pos: '50% 30%' },
    { f: 'catcher', w: 1024, h: 683, cap: 'Behind the plate', pos: '50% 45%' },
    { f: 'handshake', w: 1600, h: 1067, cap: 'Good inning', pos: '70% 35%' }
  ],

  /* Tryout areas, sites and coaches to call are from the club's Tryouts page. Dates on that page are from December 2024, so dates here are samples. */
  tryouts: [
    { id: 'sa-hs', area: 'San Antonio, Corpus Christi and Eagle Pass', ages: '15U, 16U, 17U, 18U', site: 'Trinity University', addr: '638-648 Kings Ct, San Antonio, TX 78212', time: 'Check in 12:30pm, workout 1:00pm to 5:00pm', date: '2027-01-10', group: 'High school' },
    { id: 'hou-hs', area: 'Houston', ages: '15U, 16U, 17U, 18U', site: 'Rice University', addr: '6100 Main St, Houston, TX 77005', time: 'Check in 11:30am, tryout 12:00pm to 3:00pm', date: '2027-01-09', group: 'High school' },
    { id: 'rgv-hs', area: 'Rio Grande Valley', ages: '15U, 16U, 17U, 18U', site: 'San Juan Municipal Ballpark', addr: '506 US-83 BUS, San Juan, TX 78589', time: 'Check in 5:30pm, tryout 6:00pm to 7:30pm', date: '2027-01-12', group: 'High school' },
    { id: 'rgv-ms', area: 'Rio Grande Valley', ages: '13U, 14U', site: 'San Juan Municipal Ballpark', addr: '506 US-83 BUS, San Juan, TX 78589', time: 'Check in 5:30pm, tryout 6:00pm to 7:30pm', date: '2027-01-11', group: 'Youth and middle school' },
    { id: 'sa-ms', area: 'San Antonio, Corpus Christi and Eagle Pass', ages: '9U, 12U, 13U, 14U', site: 'Make up tryouts by appointment', addr: '', time: 'Call the club to set a time', date: '', group: 'Youth and middle school' },
    { id: 'boerne', area: 'Boerne', ages: '8U, 9U, 10U, 11U', site: 'Make up tryouts by appointment', addr: '', time: 'Call the club to set a time', date: '', group: 'Youth and middle school' },
    { id: 'hou-ms', area: 'Houston', ages: 'Youth and middle school', site: 'Make up tryouts by appointment', addr: '', time: 'Call the club to set a time', date: '', group: 'Youth and middle school' }
  ],

  /* Youth and middle school teams as named on the club's own Program Schedules page (posted for 2025). */
  youth: [
    { n: '14U SA', c: 'Pena' }, { n: '14U SA', c: 'Pantuso' }, { n: '14U HTX', c: 'Williams' },
    { n: '13U SA', c: 'Martinez' }, { n: '13U HTX', c: 'Perkins' }, { n: '12U SA', c: 'Decker' },
    { n: '11U SA', c: 'Kimbrel' }, { n: '11U HTX', c: 'Teykl' }
  ],

  /* Where the summer goes: every stop below is on the club's own posted summer schedules. */
  circuit: ['Perfect Game WWBA South Invitational, Tomball', 'Perfect Game World Series, Tomball', 'Perfect Game Texas State Championship, Tomball', 'Five Tool World Series stops in Melissa and Franklin', 'AABC qualifiers, Franklin and Melissa', 'Prospect National Championship at TCU, Fort Worth', '2D Scout Games, San Marcos', 'Workout weekends at the LaGrange Fairgrounds field', 'Scrimmages at Trinity University, San Antonio'],

  /* Sliders Invitational: format is from the club's own event page (last posted for June 2020). */
  invitational: {
    name: 'Sliders Invitational',
    sub: 'Powered by PBR',
    ages: ['15U', '16U'],
    facts: [
      ['Who', 'A 15U and 16U invitational held in San Antonio, Texas.'],
      ['Games', 'Five game guarantee, with a chance to play six.'],
      ['Day one', 'Every team goes through a PBR pro style workout at Trinity University: 60s, infield and outfield arm velocity, on field BP and exit velocity. Three or four teams work out together. Pitchers do not throw bullpens that day, they are evaluated during tournament play.'],
      ['Pool play', 'Two pool games on Friday and one on Saturday morning.'],
      ['Bracket', 'Single elimination starts Saturday night. Lose your first bracket game and you still get your fifth game.'],
      ['Gate', 'Tournament pass $15. Daily pass $7.'],
      ['Hotels', 'The club keeps a list of hotels around San Antonio for teams traveling in.']
    ],
    fields: ['UTSA', 'Trinity University', 'St. Mary\'s University', 'Blossom Athletic Center', 'NEISD high school fields', 'Boerne Champion High School', 'Boerne High School'],
    dates: 'June 10 to 13, 2027'
  },

  affiliates: ['Texas Premier', 'Easton', 'Prep Baseball Report', 'Perfect Game'],

  /* News. The 2019 items are the club's own posts. Items marked gen are written for this sample from public results and the club's own lists. */
  news: [
    { id: 'fall-league-2026', home: false, date: '', when: 'November 2026, from the club\'s Facebook page', title: '11U wins the San Antonio Fall League', photo: 'fb/team-11u-fall-league-champions', body: ['The Sliders 11U team took home rings and the banner as 2026 end of season champions of the San Antonio Fall League, run by Five Tool Youth.'] },
    { id: 'commits-2027', gen: true, src: 'From the club\'s commitments list', date: '', title: 'Eight from the 2027 class are committed', photo: '', body: ['The club lists eight college commitments from the 2027 class so far: David Alanis (Brookhaven College), Jack Wells (University of Texas-Arlington), Cannon Cox (Webster University), Carter Peel (Texas Lutheran University), Caden Ramsey (Catawba Valley CC), Cain Chapman (Odessa Junior College), Mateo Zuniga (Ottawa University) and Kris Cruz (Our Lady of the Lake University).', 'The club\'s college lists going back to 2004 are on the alumni page.'], link: ['commits.html', 'See the alumni page'] },
    { id: 'willingham-2026', gen: true, src: 'From public Five Tool results', date: '', title: '18U Willingham goes 17-4-1 on the 2026 Five Tool summer circuit', photo: '', body: ['18U Willingham finished the 2026 Five Tool summer at 17-4-1, including a 5-0 run at the South Texas Summer Show in San Antonio and a 4-0 run at the Houston Space City Show.', 'Results are from the team\'s public Five Tool page.'], link: ['team.html?id=18u-willingham', 'Team page'] },
    { id: 'navy15-2026', gen: true, src: 'From public Five Tool results', date: '', title: '15U Navy finishes the 2026 Five Tool summer 12-4-1', photo: '', body: ['15U Navy went 4-1 at the Alex Bregman 15U World Series in Melissa, 5-2 in the Five Tool Club League and 3-1-1 playing up at the Texas 16U World Series in Franklin.', 'Results are from the team\'s public Five Tool page.'], link: ['team.html?id=15u-navy', 'Team page'] },
    { id: 'barrera-mlb', date: '2019-09-09', title: 'Sliders alumni Tres Barrera called up to MLB', photo: '', body: ['Former South Texas Slider Tres Barrera made his first appearance in MLB as he was called up to the Washington Nationals September roster. Sliders Nation could not be any prouder for you and your family. Congratulations Tres on an amazing accomplishment by an amazing young man.'] },
    { id: 'horner-2019', date: '2019-07-29', title: '16U Horner makes a run to the national championship game', photo: 'horner-2019', body: ['16U Horner gutted their way to the national championship game at the Premier National Tournament in Lubbock, TX. This group of players never knew the word quit and it showed with the way they attacked each game of this tournament. Very proud of each one of these players and coaches.'] },
    { id: 'mayer-2019', date: '2019-07-23', title: '17U Mayer finishes 3rd overall at PG WWBA Atlanta', photo: 'mayer-2019', body: ['17U Mayer finishes in 3rd place in this year\'s Perfect Game WWBA National Championship in Atlanta, Georgia. This tournament started out with 380+ teams from around the country. This is the 2nd year in a row that our 17U Mayer team has finished in the top 8 of this event. Our organization is 1 of 3 select organizations in the country that can say that. We are very proud of this team\'s players, parents and coaches.'] },
    { id: 'ohara-2019', date: '2019-07-20', title: '16U O\'Hara wins the Texas Premier West Championship', photo: 'champs-2019', body: ['South Texas Sliders 16U O\'Hara goes 7-1 to win the Texas Premier West Championship in Albuquerque, NM. They closed out the tournament by scoring 3 in the top of the 7th to win 11-9. Co-MVPs of the tournament were Will Allen and Trajan Lee. All Tournament team selections: Will Allen, Trajan Lee, Stayton Akrom, Gerado Salinas IV and Jagger Edwards.'] },
    { id: 'lynch-2019', date: '2019-07-20', title: '17U Lynch wins the consolation championship in Joplin', photo: 'lynch-2019', body: ['South Texas Sliders 17U Lynch won the consolation championship at the Premier Baseball National Championship. This group finished the week 7-1.'] },
    { id: 'koehl-2019', date: '2019-07-20', title: '15U Koehl finishes the summer with a runner-up finish at Texas Premier State', photo: 'koehl-2019', body: ['15U Koehl finishes the summer with a runner-up finish at this summer\'s 15U Texas Premier State Tournament. This group had a great summer and finishes with an overall record of 22-4-2.'] }
  ],

  /* Everything in this block is made up to show a feature and is labelled Sample on the page. */
  sample: {
    upcoming: [
      { d: '2027-05-28', t: 'Opening weekend tournament', w: 'Houston area' },
      { d: '2027-06-10', t: 'Sliders Invitational', w: 'San Antonio' },
      { d: '2027-06-24', t: 'Summer showcase tournament', w: 'Fort Worth' },
      { d: '2027-07-15', t: 'State championship week', w: 'Tomball' }
    ],
    fees: [
      { id: 'hs', label: 'High school summer (15U to 18U)', amt: 1850 },
      { id: 'ms', label: 'Middle school spring and summer (13U, 14U)', amt: 1450 },
      { id: 'youth', label: 'Youth spring and summer (8U to 12U)', amt: 1150 }
    ],
    player: {
      name: 'Sample Player', num: '00', year: '2028', pos: 'SS / RHP', bt: 'R/R', team: '16U Navy',
      meas: [['60 yard dash', '6.9'], ['Exit velocity', '92 mph'], ['Infield velocity', '84 mph'], ['Fastball', '85 to 87 mph']],
      about: 'This page shows what a full recruiting profile looks like once a family fills it in: measurables, a schedule, video links and a way for a college coach to reach the Sliders staff. Every number on this page is made up.',
      sched: [['June 10 to 13', 'Sliders Invitational', 'San Antonio'], ['June 24 to 27', 'Summer showcase tournament', 'Fort Worth'], ['July 15 to 18', 'State championship week', 'Tomball']]
    }
  }
};
