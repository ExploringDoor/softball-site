/* Georgia Liberty Baseball sample site: content.
   Club facts: galibertybaseball.com. Teams, rosters, events and finishes: the club's public Perfect Game pages. Both read December 24, 2026. */
window.GL = {
  club: {
    name: 'Georgia Liberty Baseball', place: 'Dacula, Georgia', county: 'Gwinnett County',
    jesse: { name: 'Jesse Bailey', phone: '770-547-9701', email: 'jbailey@galibertybaseball.com' },
    jake: { name: 'Jake Edwards', phone: '678-777-6853', email: 'jedwards@galibertybaseball.com' },
    facilityEmail: 'facility@galibertybaseball.com',
    ig: 'https://www.instagram.com/galibertybaseball/', fb: 'https://www.facebook.com/profile.php?id=106245885064726', x: 'https://twitter.com/GALibertybsb',
    pg: 'https://www.perfectgame.org/PGBA/Team/default.aspx?orgid=28414&orgteamid=0&Year=2027'
  },
  mission: 'Georgia Liberty looks to grow young ball-players through competitive teams at all age-groups, dedicated high-level coaching, college recruiting aid and experience, and an inviting and fun atmosphere at a refreshingly reasonable price. Most importantly, we hope to do all this while providing a Christ-like example to our young athletes.',
  quote: { text: 'My son has been with Georgia Liberty for only two seasons, but I can already tell he\u2019s developed so much. At first he struggled with hitting and his confidence, but now he\u2019s confident at the plate!', by: '15U Georgia Liberty parent' },
  teams: [
    { id: '14u-krock', num: '14', tag: 'Krock', name: '14U Krock', group: '14U', img: 'cages-lane', w: 1500, h: 1125, pgid: 321056, note: '' },
    { id: '14u-premier', num: '14', tag: 'Premier', name: '14U Premier', group: '14U', img: 'fall-14u-premier', w: 1000, h: 580, pgid: 297060, cap: '14U Premier, Back to School Bash champions. From the club\u2019s Facebook page.', note: 'Went 3-0 with 26 runs to win the Back to School Bash this fall. The 2026 14U Premier team won the PG Mother\u2019s Day Bash and finished the season 10-8 in Perfect Game events.' },
    { id: '15u-premier', num: '15', tag: 'Premier', name: '15U Premier', group: 'High school', img: 'pitcher', w: 2000, h: 1333, pgid: 297066, note: 'Five players made the all tournament team at the PG SEC Georgia Fall State Tournament in October.' },
    { id: '16u-premier', num: '16', tag: 'Premier', name: '16U Premier', group: 'High school', img: 'team-16u', w: 722, h: 1400, pgid: 297178, note: '' },
    { id: '17u-premier', num: '17', tag: 'Premier', name: '17U Premier', group: 'High school', img: 'red-helmet', w: 1280, h: 1600, pgid: 297179, note: 'Seven all tournament picks this fall across two Perfect Game events in Marietta.' },
    { id: '18u-premier', num: '18', tag: 'Premier', name: '18U Premier', group: 'High school', img: 'liberty-33', w: 994, h: 1600, pgid: 297180, note: 'Opened the fall at the PG WWBA Southeast Jupiter Qualifier. Pitcher Michael Purvis is committed to Thomas University.' },
    { id: '18u-scout', num: '18', tag: 'Scout', name: '18U Scout', group: 'High school', img: 'team-scout', w: 982, h: 1400, pgid: 317919, note: 'The 2026 Scout team was runner up at the PG Battle of the Southeast in June and went 10-9-1. The 2023 Scout team went 11-2 and won the PG East World Series.' },
    { id: 'upperclass', num: '18', tag: 'Upperclass', name: 'Upperclass', group: 'High school', img: 'team-upper', w: 933, h: 1400, pgid: 297181, note: '' }
  ],
  /* From the club's Facebook page, August to November 2026. Months are when the club posted. */
  fall: [
    { img: 'fall-13u-premier', h: 580, team: '13U Premier', res: 'Champions', name: 'Southern Sports Strike Out Cancer', when: 'October 2026' },
    { img: 'fall-14u-premier', h: 580, team: '14U Premier', res: 'Champions', name: 'Back to School Bash', when: 'September 2026', rec: '3-0, 26 runs' },
    { img: 'fall-15u-select', h: 580, team: '15U Select', res: 'Champions', name: 'Atlanta Fall Kickoff', when: 'August 2026', rec: '2-0-1, 31 runs' },
    { img: 'fall-15u-select-2', h: 530, team: '15U Select', res: 'Finalists', name: 'Grand Slam tournament', when: 'November 2026' }
  ],
  events: [
    { team: '14u-premier', name: 'PG SEC Fall Sunday Series at The Grove', date: 'Sep 13', place: 'Covington, GA' },
    { team: '18u-premier', name: 'PG WWBA Southeast Jupiter Qualifier #2', date: 'Sep 18 to 21', place: 'Marietta, GA' },
    { team: '17u-premier', name: 'PG Southeast Fall World Series', date: 'Oct 9 to 11', place: 'Marietta, GA' },
    { team: '18u-premier', name: 'PG Atlanta Fall Classic', date: 'Oct 16 to 18', place: 'Marietta, GA' },
    { team: '15u-premier', name: 'PG SEC Georgia Fall State Tournament', date: 'Oct 18', place: 'Loganville, GA' },
    { team: '17u-premier', name: 'PG Southeast Fall Showdown', date: 'Oct 23 to 25', place: 'Marietta, GA' },
    { team: '17u-premier', name: 'PG Fall Georgia State Championship', date: 'Oct 30 to Nov 1', place: 'Marietta, GA' }
  ],
  spring: [
    { team: '14u-premier', name: 'Spring opener weekend', date: 'Mar 6 to 7', place: 'Dacula Park' },
    { team: '15u-premier', name: 'Tournament weekend', date: 'Mar 20 to 21', place: 'Marietta, GA' },
    { team: '17u-premier', name: 'Summer opener', date: 'Jun 4 to 6', place: 'Marietta, GA' },
    { team: '18u-premier', name: 'Summer opener', date: 'Jun 4 to 6', place: 'Marietta, GA' }
  ],
  titles: [
    { year: '2026', team: '14U Premier', name: 'PG Mother\u2019s Day Bash', place: 'Social Circle, GA', date: 'May 9, 2026', games: [['Reds Baseball', '11-4'], ['Team Elite Prime 14U Grey', '13-1'], ['Evans Aces', '5-2', 'Final']], mvp: 'Brayden Robertson' },
    { year: '2025', team: '14U Premier', name: 'PGBA March Bash', place: 'Carrollton, GA', date: 'March 8 to 9, 2025', games: [['West Ga Hustlers', '9-0'], ['USA Scout Prospects 14U Red', '13-1']], partial: true },
    { year: '2024', team: '17U Premier', name: 'PGBA Fall Series #8', place: 'Franklin, GA', date: 'October 26 to 27, 2024', games: [['USA Scout Elite Red', '10-1'], ['Huntsville Dirt Devils', '6-5'], ['Wahoos Baseball 17U', '6-5', 'Semifinal'], ['NSA Baseball', '7-3', 'Final']], mvp: 'Ryan Morris' },
    { year: '2023', team: '14U', name: 'PGBA Sunday Only Series', place: 'Monroe, GA', date: 'October 22, 2023', games: [['Hardknox Orioles 14U', '8-3'], ['WG Warriors 14U', '5-2'], ['Team Elite 14U Gray', '8-5', 'Final']], mvp: 'Brayson Lee' },
    { year: '2023', team: '18U Scout', name: 'PG East World Series', place: 'Marietta, GA', date: 'July 23 to 26, 2023', games: [['East Cobb Prime', '9-4'], ['Atl Metro RBI', '9-8'], ['Atlanta Blue Jays 17U', '8-0', 'Playoffs'], ['Southeast Sox 18U', '8-3', 'Semifinal'], ['NLB American', '8-5', 'Final']], mvp: 'Blake Bellflower' }
  ],
  seconds: [
    ['2026 18U PG Battle of the Southeast', '18U Scout'], ['2024 13U 54/80 PG Sunday Series #7', '13U Premier'], ['2024 14U PG Sunday Series #3', '14U Premier'],
    ['2024 14U PG Sunday Series #1', '14U Premier'], ['2023 18U PG Fall Georgia State Championship', '18U Premier'], ['2023 18U PG Firecracker Finale', '18U Scout']
  ],
  thirds: [
    ['2026 13U PG Easter Bash', '13U Premier'], ['2025 16U PG Georgia Invitational', 'Underclass'], ['2025 13U PGBA Champs Wear The Belts', '13U Premier'], ['2025 14U PG Southeast Spring Season Opener', '14U Premier'],
    ['2024 18U PG Atlanta Fall Classic', '18U Premier'], ['2024 17U PGBA Georgia Regionals Lagrange', '17U LaGrange'], ['2024 14U PGBA Georgia Classic', '14U'], ['2024 13U PGBA FireBall Classic', '13U Roach'],
    ['2024 11U PG For the Kids Invitational', '11U Krock'], ['2023 18U PGBA Summer Invitational', '18U Select'], ['2023 10U PG Southeast Elite Youth Championship', '10U'], ['2022 Upperclass PG Southeast Labor Day Classic', '18U Premier']
  ],
  scoutAlumni: ['wyatt-visnovske', 'brett-bennett', 'preston-bagwell', 'hunter-sokol', 'alastair-mckinnis', 'bryer-robinson', 'aj-cantrell', 'andrew-chappell'],
  homeAlumni: ['matthew-lyons', 'owen-primm', 'wyatt-getz', 'tyler-williams', 'paul-gaeta', 'jake-renuart', 'eli-mcelwaney', 'andrew-chappell'],
  coaches: [
    { id: 'jake-edwards', name: 'Jake Edwards', role: 'Cofounder, Director of Player Development', img: 1,
      short: 'Assistant coach at Oglethorpe University, and the link between college coaches and Liberty players.',
      bio: ['Assistant coach at Oglethorpe University, working with the infielders and hitters.', 'Leads recruiting for Liberty players as the go between with college programs.', 'Played five years of college baseball at Flagler, Andrew College, Lee and Middle Georgia State: 170 games, 154 hits, three conference championships at three schools.', 'Holds the Andrew College record for games started in a season and a career. Gold glove, second team all conference.', 'Hebron Christian Academy, 2018. Region Player of the Year and second team all state.'] },
    { id: 'jesse-bailey', name: 'Jesse Bailey', role: 'Cofounder, Organizational Director', img: 1,
      short: 'Cofounded Georgia Liberty while at the University of Georgia and runs the organization.',
      bio: ['Cofounded Georgia Liberty while a student at the University of Georgia.', 'Summa Cum Laude, University of Georgia, Management.', 'Won the Scott McIntyre Hustle and Attitude Award at Hebron Christian Academy as a senior on an undefeated region champion.'] },
    { id: 'steven-casey', name: 'Steven Casey', role: 'Pitching Coordinator', img: 0,
      short: 'Threw a no hitter for Florida International and pitched in the Cape Cod League.',
      bio: ['Four years at Florida International University.', 'Pitched in the Cape Cod Baseball League in the summer of 2019.', 'Threw a no hitter against Marshall as a senior and was named National Collegiate Baseball Player of the Week.', 'C-USA All Academic Team. Hebron Christian Academy graduate.'] },
    { id: 'gavin-latham', name: 'Gavin Latham', role: 'Director of Marketing', img: 1, short: 'Liberty alum who went on to play college baseball.',
      bio: ['Georgia Liberty alum, class of 2021.', 'Columbia International University as a freshman, where he made the All Conference Academic team, then Oglethorpe University and the SAA Academic Honor Roll.', 'Second team all region at Hebron Christian Academy.'] },
    { id: 'brandon-randall', name: 'Brandon Randall', role: 'Coach', img: 1, short: 'Former Liberty player, on staff since 2022.',
      bio: ['Former Georgia Liberty player, coaching here since 2022.', 'Student at the University of Georgia. Swam for Piedmont University.', 'Mountain View High School graduate.'] }
  ],
  campAges: ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U'],
  camps: [
    { id: 'catch', name: 'Catching Camp', when: 'January 4, 5 and 6', time: '4:00 to 6:00 PM each day', where: 'Mulberry River Sports Complex', price: 85, open: 1 },
    { id: 'w1', name: 'Winter Week 1: Fielding', when: 'Nov 30, Dec 3, Dec 5', time: 'Mon and Thu 6 to 8 PM, Sat 10 to noon', where: 'Dacula Park', price: 85 },
    { id: 'w2', name: 'Winter Week 2: Pitching', when: 'Dec 7, Dec 10, Dec 12', time: 'Mon and Thu 6 to 8 PM, Sat 10 to noon', where: 'Dacula Park', price: 85 },
    { id: 'w3', name: 'Winter Week 3: Hitting', when: 'Dec 14, Dec 17, Dec 19', time: 'Mon and Thu 6 to 8 PM, Sat 10 to noon', where: 'Mulberry River Sports Complex', price: 85 }
  ],
  news: [
    { date: 'January 4 to 6', title: 'Catching Camp is next', text: 'Three afternoons at Mulberry River Sports Complex for ages 9U to 16U, 4:00 to 6:00 PM. $85.', link: ['camps.html', 'Sign up'], img: ['alumni/harry-bouldin', 'Harry Bouldin catching for Georgia Liberty'] },
    { date: 'Fall 2026', title: 'Seventeen all tournament picks this fall', text: 'The 15U, 17U and 18U Premier teams earned seventeen spots on Perfect Game all tournament teams between September and November.', link: ['players.html', 'See the players'], img: ['photos/pitcher-s', 'Georgia Liberty pitcher'] },
    { date: 'June 2026', title: '18U Scout runner up at Battle of the Southeast', text: 'The Scout team reached the final in Atlanta, and third baseman Caleb Griffin was named MVP. He is listed as committed to Calhoun CC.', link: ['schedule.html', 'All finishes'], img: ['photos/red-helmet-s', 'Georgia Liberty hitter'] },
    { date: 'May 9, 2026', title: '14U Premier wins the Mother\u2019s Day Bash', text: 'Three games, three wins: 11-4, 13-1 and 5-2 over the Evans Aces in the final. Brayden Robertson was the MVP.', link: ['schedule.html', 'All titles'], img: ['photos/huddle-s', 'Georgia Liberty team in a huddle'] },
    { date: 'Class of 2026', title: 'Four more signing graphics', text: 'AJ Cantrell to Middle Georgia State, Tres Criste to Brewton-Parker, David Perkins to Coastal Alabama, and EJ Hannah committed as well.', link: ['commits.html', 'All commits'], img: ['alumni/aj-cantrell', 'AJ Cantrell'] }
  ],
  gallery: [['liberty-33', 994, 1600], ['home-plate', 984, 880, 'Georgia Liberty players celebrate at home plate'], ['fall-15u-select', 1000, 580, '15U Select, Atlanta Fall Kickoff champions'], ['fall-13u-premier', 1000, 580, '13U Premier, Strike Out Cancer champions'], ['fall-14u-premier', 1000, 580, '14U Premier, Back to School Bash champions'], ['fall-15u-select-2', 1000, 530, '15U Select, Grand Slam tournament finalists'], ['pitcher', 2000, 1333], ['red-helmet', 1280, 1600], ['huddle', 1800, 1398], ['team-scout', 982, 1400], ['team-16u', 722, 1400], ['team-upper', 933, 1400], ['cages-inside', 1500, 1125], ['cages-lane', 1500, 1125]]
};
