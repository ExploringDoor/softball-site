/* O Dawgs Baseball sample site: all content lives here.
   REAL = the club's own site (logo, email, social links, Fall 2024 sponsor form) and the club's public
   Perfect Game organization and team pages, read Dec 24, 2026. Anything flagged sample:true is made up
   to show a feature and is labelled "Sample" on the page.

   PHOTOS: the club's own site has no photos. Drop files in img/photos/ and list them below; every
   page picks them up. Leave empty and the pages stand on type and color. */
window.ODAWGS = {
  club: {
    name: 'O Dawgs Baseball',
    short: 'O Dawgs',
    town: 'Opelika, Alabama',
    email: 'info@odawgsbaseball.com',
    sponsorContact: 'Kurt Branch',
    sponsorPhone: '334-559-1737',
    payable: 'O Dawgs Athletics',
    facebook: 'https://www.facebook.com/odawgsbaseball',
    instagram: 'https://www.instagram.com/odawgsbaseball',
    x: 'https://www.twitter.com/odawgsbaseball',
    youtube: 'https://www.youtube.com/channel/UCfF7yHIKpVdqCeIcSqSK3Rg',
    pg: 'https://www.perfectgame.org/PGBA/Team/default.aspx?orgid=37982&orgteamid=0&Year=2027',
    asOf: 'December 24, 2026'
  },

  /* Lead: add photos here. hero = one wide photo (1600x900 or so). gallery = [file, width, height, caption]. */
  photos: {
    hero: 'img/photos/rings.webp',
    gallery: [['rings.webp', 1232, 826, 'Showing off the rings'], ['state.webp', 1232, 826, 'USSSA Fall State champions'], ['pg-champs.webp', 1216, 826, 'Perfect Game tournament champions']]
  },

  /* Perfect Game organization page totals (real). */
  totals: { champs: 14, runnerUp: 15, third: 28, top3: 57, teams: 9, commits: 5, mvps: 13, mvpitchers: 11 },

  /* 2026-27 season teams, as listed on the club's Perfect Game page. rec is shown only when .500 or better. */
  teams: [
    {
      id: '15u', name: '15U', age: 15, coach: 'Kurt Branch', photo: '', rec: '', hs: true,
      blurb: 'The oldest O Dawgs team. Won the PG SEC Last Pitch Classic in LaGrange on November 8 to close the fall.',
      titles: ['2026 PG SEC Last Pitch Classic champions (15U)'],
      results: [
        { date: '2026-11-08', event: 'PG SEC Last Pitch Classic', place: 'LaGrange, GA', finish: 'Champions',
          games: [['Pool', 'CBA Georgia 15U', 'W 6-0'], ['Championship', 'OGB Elite 15U', 'W 9-1']] },
        { date: '2026-09-13', event: 'PG SEC Fall Sunday Series', place: 'Carrollton, GA', finish: '',
          games: [['Pool', 'Drive 15U Grey', 'W 9-0']] }
      ],
      honors: [
        ['MVP', 'Silas M.', 'PG SEC Last Pitch Classic'],
        ['MVPitcher', 'Jeromy Stewart', 'PG SEC Last Pitch Classic']
      ],
      roster: [
        [1, 'Brooks', 'Anglin', '1B', 2030], [10, 'Mason', 'Battle', 'SS', 2031], [4, 'Charlie', 'Branch', '1B', 2031],
        [3, 'Blaine', 'Bryan', 'SS', 2030], [2, 'Jack', 'Corbitt', 'OF', 2031], [16, 'Brycen', 'Credle', 'OF', 2033],
        [20, 'Bentley', 'Hester', 'SS', 2030], [25, 'Briggs', 'Hutto', 'SS', 2031], [8, 'Trent', 'Lancaster', 'C', 2031],
        [28, 'Isaiah', 'Lyles', 'OF', 2032], [7, 'Silas', 'McCoy', 'OF', 2032], [44, 'Harper', 'Oliver', 'OF', 2031],
        [23, 'Serdarryen', 'Pulliam Jr.', '2B', 2030], [99, 'Parker', 'Risner', '2B', 2030], [7, 'Jeromy', 'Stewart', 'RHP', 2030]
      ]
    },
    {
      id: '14u', name: '14U', age: 14, coach: 'Kurt Branch', photo: '', rec: '',
      blurb: 'Reached the championship game of the PG SEC Fall Sunday Series #4 in LaGrange.',
      titles: [],
      results: [
        { date: '2026-09-27', event: 'PG SEC Fall Sunday Series #4', place: 'LaGrange, GA', finish: 'Finalist',
          games: [['Pool', 'Advanced Baseball Academy South', 'W 11-1']] }
      ],
      honors: [],
      roster: [
        [10, 'Mason', 'Battle', 'SS', 2031], [4, 'Charlie', 'Branch', '1B', 2031], [3, 'Blaine', 'Bryan', 'SS', 2030],
        [2, 'Jack', 'Corbitt', 'OF', 2031], [25, 'Briggs', 'Hutto', 'SS', 2031], [11, 'Brayden', 'Jones', 'OF', 2031],
        [8, 'Trent', 'Lancaster', 'C', 2031], [28, 'Isaiah', 'Lyles', 'OF', 2032], [7, 'Silas', 'McCoy', 'OF', 2032],
        [6, 'Branch', 'Miller', 'OF', 2031], [44, 'Harper', 'Oliver', 'OF', 2031], [99, 'Parker', 'Risner', '2B', 2030],
        [27, 'Iden', 'White', '2B', 2030]
      ]
    },
    {
      id: '13u-select', name: '13U Select', age: 13, coach: 'Danny Earle', photo: '', rec: '',
      blurb: 'Played into the championship game of the PG SEC Last Pitch Classic in LaGrange on November 8.',
      titles: [],
      results: [
        { date: '2026-11-08', event: 'PG SEC Last Pitch Classic', place: 'LaGrange, GA', finish: 'Finalist', games: [] }
      ],
      honors: [],
      roster: [
        [13, 'Baylor', 'Anglin', '2B', 2033], [7, 'Wesley', 'Earle', '1B', 2032], [23, 'Gage', 'Fellows', 'SS', 2032],
        [9, 'Greyson', 'Fernandez', 'OF', 2033], [6, 'Jonathan', 'Guy', '3B', 2033], [21, 'Copeland', 'Jones', 'C', 2033],
        [28, 'Asher', 'Orlandella', 'RHP', 2032], [41, 'Parker', 'Reynolds', 'OF', 2032], [10, 'Landen', 'Sims', '3B', 2033],
        [12, 'Caden', 'Skinner', 'OF', 2032], [19, 'Lafrederick', 'Spence', '1B', 2032], [8, 'Hudson', 'Whitehead', 'OF', 2032],
        [1, 'Walker', 'Wright', 'SS', 2032]
      ]
    },
    {
      id: '11u', name: '11U', age: 11, coach: 'TJ White', photo: '', rec: '',
      blurb: 'Opened the fall with a one run win over 5 Star West in LaGrange.',
      titles: [],
      results: [
        { date: '2026-09-27', event: 'PG SEC Fall Sunday Series #4', place: 'LaGrange, GA', finish: '',
          games: [['Pool', '5 Star West 11U Black', 'W 6-5']] }
      ],
      honors: [],
      roster: [
        [11, 'Easton', 'Bolton', 'C', 2034], [12, 'Quinten', 'Burks II', 'OF', 2033], [26, 'Paxton', 'Jeffers', '3B', 2033],
        [99, 'Judson', 'Joiner', 'C', 2034], [17, 'Waylon', 'Kilpatrick', 'SS', 2034], [8, 'Braylen', 'Lainey', 'LHP', 2033],
        [9, 'Moss', 'Murray', 'LHP', 2034], [7, 'D.R.', 'Sanders', '2B', 2034], [34, 'Leland', 'Stambaugh', '3B', 2034],
        [23, 'Tripp', 'White', 'OF', 2035], [10, 'Cooper', 'Whorton', 'OF', 2034]
      ]
    },
    {
      id: '10u-red', name: '10U Red', age: 10, coach: 'Jesse Edwards', photo: '', rec: '3-0',
      blurb: 'Unbeaten on Perfect Game this fall. Took the PG SEC Fall Sunday Series #4 with a 13-0 final.',
      titles: ['2026 PG SEC Fall Sunday Series #4 champions (10U)'],
      results: [
        { date: '2026-09-27', event: 'PG SEC Fall Sunday Series #4', place: 'LaGrange, GA', finish: 'Champions',
          games: [['Pool', '5 Star West 10U Gold', 'W 5-4'], ['Pool', 'Southeast Game Changers', 'W 16-2'], ['Championship', 'Line Creek Legends 10U', 'W 13-0']] }
      ],
      honors: [
        ['MVP', 'Maddox B.', 'PG SEC Fall Sunday Series #4'],
        ['MVPitcher', 'Eli C.', 'PG SEC Fall Sunday Series #4']
      ],
      roster: [
        [7, 'Maddox', 'Baker', 'SS', 2035], [9, 'Eli', 'Chandlar', 'C', 2035], [11, 'Kayson', 'Coleman', '3B', 2034],
        [19, 'Amir', 'Dunn', 'RHP', 2034], [21, 'Tucker', 'Edwards', '1B', 2035], [88, 'James', 'Fenn', '1B', 2035],
        [2, 'Finn', 'Mason', 'SS', 2035], [8, 'Brayden', 'Medley', '3B', 2036], [23, 'Westin', 'Ragsdale', 'OF', 2035],
        [12, 'Grey', 'Smith', 'OF', 2034]
      ]
    },
    {
      id: '10u-white', name: '10U White', age: 10, coach: 'Jeff Sides', photo: '', rec: '',
      blurb: 'The second O Dawgs team at 10U, playing the Perfect Game fall series in Auburn and Valley.',
      titles: [], results: [], honors: [],
      roster: [
        [3, 'Riley', 'Baldwin', '3B', 2035], [21, 'Beau', 'Belcher', '2B', 2035], [6, 'Milton', 'Burke', '2B', 2036],
        [3, 'Hampton', 'Davis', 'OF', 2036], [30, 'Jacob', 'Granger', 'OF', 2036], [9, 'Willson', 'Granger', 'OF', 2036],
        [14, 'Jack', 'Hammond', 'OF', 2036], [4, 'Kaleb', 'Moss', 'OF', 2033], [12, 'Case', 'Peters', '1B', 2035],
        [98, 'Corey', 'Ramirez', 'SS', 2035], [10, 'Grayson', 'Sides', 'SS', 2036], [8, 'James', 'Speir', 'RHP', 2036],
        [11, 'Jasper', 'Sturdivant', '3B', 2036], [1, 'Brayden', 'Thompson', 'OF', 2035], [22, 'Kolton', 'Ware', 'SS', 2034]
      ]
    },
    {
      id: '9u', name: '9U', age: 9, coach: 'Andrew Bryan', photo: '', rec: '3-0',
      blurb: 'Entered the 10U bracket at the PG SEC Auburn Saturday Series on October 3 and won it, 3-0 on the day.',
      titles: ['2026 PG SEC Auburn Saturday Series #1 champions (10U bracket)'],
      results: [
        { date: '2026-10-03', event: 'PG SEC Auburn Saturday Series #1 (10U)', place: 'Auburn, AL', finish: 'Champions',
          games: [['Pool', 'Beehive Baseball Stars 10U', 'W 15-0'], ['Pool', 'Cole Miners Baseball', 'W 5-2'], ['Championship', 'Cole Miners Baseball', 'W 5-1']] }
      ],
      honors: [
        ['MVP', 'Landon W.', 'PG SEC Auburn Saturday Series #1'],
        ['MVPitcher', 'Bennett H.', 'PG SEC Auburn Saturday Series #1']
      ],
      roster: [
        ['', 'Roman', 'Bryan', 'OF', 2036], ['', 'Khi', 'Doss', '2B', 2036], [13, 'Bennett', 'Haefner', 'OF', 2036],
        ['', 'Rhett', 'Hinkle', 'OF', 2036], [4, 'Bryson', 'Holloway', '3B', 2036], [16, 'Wyatt', 'Lashley', 'C', 2036],
        [11, 'Beckham', 'Pilate', 'OF', 2036], ['', 'Evan', 'Ross', '3B', 2036], ['', 'Brooks', 'White', 'SS', 2036],
        ['', 'Landon', 'White', '1B', 2036], ['', 'Marley', 'Wimberly', 'MIF', 2035]
      ]
    },
    {
      id: '8u', name: '8U', age: 8, coach: '', photo: '', rec: '4-0',
      blurb: 'Four games, four wins and a title at the PG SEC Auburn Saturday Series on October 3.',
      titles: ['2026 PG SEC Auburn Saturday Series #1 champions (8U)'],
      results: [
        { date: '2026-10-03', event: 'PG SEC Auburn Saturday Series #1', place: 'Auburn, AL', finish: 'Champions',
          games: [['Pool', 'Midland Outlaws', 'W 19-2'], ['Pool', 'South Alabama Titans', 'W 12-2'], ['Semifinal', 'Midland Outlaws', 'W 17-11'], ['Championship', 'South Alabama Titans', 'W 11-3']] }
      ],
      honors: [['MVP', 'Banks G.', 'PG SEC Auburn Saturday Series #1']],
      roster: [
        [22, 'Corban', 'Brown', 'RHP', 2037], [10, 'Banks', 'Grantham', '1B', 2037], [8, 'Wyatt', 'Greinke', '2B', 2037],
        [44, 'Legend', 'Hall', '3B', 2037], [13, 'Karter', 'Johnson', '1B', 2035], [11, 'Dontavian', 'Kyles', 'OF', 2037],
        [16, 'Bryce', 'Ross', 'OF', 2036], [7, 'Owen', 'Sanders', 'RHP', 2037], [17, 'Justin', 'Smith', 'SS', 2036],
        [50, 'Mac', 'Watts', 'C', 2037]
      ]
    },
    {
      id: '7u', name: '7U', age: 7, coach: 'Zach Blatt', photo: '', rec: '',
      blurb: 'The youngest Dawgs played on the big league grass at Truist Park in Atlanta on October 25.',
      titles: [],
      results: [
        { date: '2026-10-25', event: 'PG Braves Prospects Tournament at Truist Park', place: 'Atlanta, GA', finish: '',
          games: [['Pool', 'Shamrocks', 'W 19-4']] }
      ],
      honors: [],
      roster: [
        [1, 'Zane', 'Bassett', 'OF', 2038], [10, 'Grayson', 'Blatt', 'OF', 2038], [3, 'Fin', 'Gregory', 'OF', 2038],
        [22, 'Roland', 'Hodnett', '2B', 2038], [45, 'Logan', 'Landreth', '1B', 2038], [19, 'Bo', 'Landrum', '3B', 2038],
        [26, 'Luke', 'Meigs', 'LHP', 2038], [99, 'Crew', 'Peters', '3B', 2037], [4, 'Jace', 'Powell', 'OF', 2038],
        [7, 'Oakley', 'Sanders', 'C', 2038], [6, 'Tifton', 'Still', 'RHP', 2039], [2, 'Tritt', 'Thomaston', 'SS', 2038]
      ]
    }
  ],

  /* High school age players (class of 2030) on the 15U roster. Only what Perfect Game shows publicly:
     name, number, position, bats/throws, class. No height, weight, school or contact details. */
  board: [
    { id: 'brooks-anglin', no: 1, first: 'Brooks', last: 'Anglin', pos: '1B', bt: 'R/R', grad: 2030, team: '15u',
      honors: ['All Tournament, 2026 PG SEC Fall Sunday Series (15U)', 'All Tournament, 2026 PG SEC Last Pitch Classic (15U)'] },
    { id: 'blaine-bryan', no: 3, first: 'Blaine', last: 'Bryan', pos: 'SS', bt: 'R/R', grad: 2030, team: '15u', honors: [] },
    { id: 'bentley-hester', no: 20, first: 'Bentley', last: 'Hester', pos: 'SS', bt: 'R/R', grad: 2030, team: '15u',
      honors: ['All Tournament, 2026 PG SEC Fall Sunday Series (15U)'] },
    { id: 'serdarryen-pulliam', no: 23, first: 'Serdarryen', last: 'Pulliam Jr.', pos: '2B', bt: 'R/R', grad: 2030, team: '15u',
      honors: ['MVPitcher, 2025 PG MLB Player Series (13U)'] },
    { id: 'parker-risner', no: 99, first: 'Parker', last: 'Risner', pos: '2B', bt: 'R/R', grad: 2030, team: '15u', honors: [] },
    { id: 'jeromy-stewart', no: 7, first: 'Jeromy', last: 'Stewart', pos: 'RHP', bt: 'R/R', grad: 2030, team: '15u',
      honors: ['MVPitcher, 2026 PG SEC Last Pitch Classic (15U)', 'All Tournament, 2026 PG SEC Last Pitch Classic (15U)'] }
  ],

  /* Made up to show what a full recruiting page looks like. Labelled Sample on the page. */
  samplePlayer: {
    sample: true, first: 'Sample', last: 'Player', no: 0, pos: 'SS / RHP', bt: 'R/R', grad: 2030,
    measurables: [['60 yard', '7.2'], ['Exit velo', '84'], ['Infield velo', '78'], ['Fastball', '79']],
    about: 'This is where a short note from the coach goes: what kind of player he is, what he does well, and what a college coach should watch for.',
    schedule: 'Where to see him play this spring and summer.'
  },

  /* College commitments credited to O Dawgs on Perfect Game (real). */
  commits: [
    { first: 'Jack', last: 'Branch', college: 'Gordon State College', level: 'Junior college', grad: 2027, pos: '1B', home: 'Opelika, AL' },
    { first: 'Will', last: 'Brandon', college: 'Wallace State (Hanceville)', level: 'Junior college', grad: 2027, pos: '3B', home: 'Opelika, AL' },
    { first: 'Trenton', last: 'Hayes', college: 'Chattahoochee Valley CC', level: 'Junior college', grad: 2027, pos: 'C', home: 'Phenix City, AL' },
    { first: 'Kingston', last: 'Long', college: 'Point University', level: 'NAIA', grad: 2026, pos: 'OF', home: 'Midland, GA' },
    { first: 'Kingsley', last: 'Long', college: 'Point University', level: 'NAIA', grad: 2026, pos: 'SS', home: 'Midland, GA' }
  ],

  /* The 14 Perfect Game championships on the club's organization page (real, newest first). */
  titles: [
    ['2026', '15U', 'PG SEC Last Pitch Classic', 'O Dawgs 15U'],
    ['2026', '8U', 'PG SEC Auburn Saturday Series #1', 'O Dawgs 8U'],
    ['2026', '10U', 'PG SEC Auburn Saturday Series #1', 'O Dawgs 9U'],
    ['2026', '10U', 'PG SEC Fall Sunday Series #4', 'O Dawgs 10U Red'],
    ['2026', '11U', 'PG Champions Cup Challenge', 'O Dawgs 11U Red'],
    ['2026', '9U', 'PG Champions Cup Challenge', 'O Dawgs 9U Red'],
    ['2025', '8U', 'PG Gulf Coast World Series (Gulf Shores, Week 2)', 'O Dawgs 8U Red'],
    ['2025', '12U', 'PGBA Champs Wear The Belts', 'O Dawgs 12U'],
    ['2025', '12U', 'PGBA March Bash', 'O Dawgs 12U'],
    ['2024', '7U', 'PGBA PG Baseball Giveaway', 'O Dawgs 7U'],
    ['2024', '10U', 'PGBA PG Baseball Giveaway', 'O Dawgs 10U Red'],
    ['2023', '12U', 'PGBA Sunday Only Series, Opelika', 'O Dawgs 12U'],
    ['2023', '12U', 'PGBA Sunday Only Series, LaGrange', 'O Dawgs 12U'],
    ['2023', '14U', 'PGBA Alabama Nationals (East)', 'O Dawgs 14U']
  ],

  /* Club story. Facts from the ITG Next interview with Kurt Branch, April 29, 2022, and the club's sponsor form. */
  story: [
    'Kurt Branch started O Dawgs Baseball around 2017 because Opelika did not have much travel ball. His son was 9 at the time, so the club began as a single 9U team.',
    'That first year was a hard one on the scoreboard, the way first years usually are. The club kept going, added an age group at a time, and by 2022 had teams from 7U through 13U and three tournament titles in one season. The 12U team earned an invitation to the Cal Ripken Experience in Pigeon Forge.',
    'Most players still come from Opelika and Auburn, and families now drive in from Valley, Lanett, Phenix City and across the Georgia line. This season the club lists nine teams on Perfect Game, 7U through 15U.',
    'The idea has not changed: teach the game to the next group of kids, and help league ball and baseball in the city grow along the way.'
  ],
  storySource: { label: 'ITG Next, "O Dawgs Baseball Helps Grow Travel Ball in Opelika Area", April 29, 2022', url: 'https://itgnext.com/?p=34434' },

  /* Real sponsor levels from the club's Fall 2024 sponsor form (odawgsbaseball.com/files). */
  sponsor: {
    intro: 'The O Dawgs are a youth travel baseball team based out of Opelika, AL. Sponsorships help with uniform costs, tournament fees and team travel.',
    levels: [
      { id: 'single', name: 'Single', price: 0, what: 'Any amount is appreciated.' },
      { id: 'double', name: 'Double', price: 100, what: 'Link to your site and a post on the O Dawgs Facebook page.' },
      { id: 'triple', name: 'Triple', price: 250, what: 'Company logo on a single team banner on the dugout at every game.' },
      { id: 'homerun', name: 'Home Run', price: 350, what: 'All of the above, single team banner.' },
      { id: 'grandslam', name: 'Grand Slam', price: 500, what: 'All of the above, on all team banners.' },
      { id: 'walkoff', name: 'Walk-Off Winner', price: 1000, what: 'All of the above, and recognized as the team uniform provider.' }
    ]
  },

  /* REAL: spring 2027 tryout dates from the club's own flyer on its Facebook page. */
  tryouts: {
    sample: false,
    sessions: [
      { date: '2027-01-09', time: '2:00 PM', ages: '7U, also January 10', place: 'Field 1, West Ridge Park' },
      { date: '2027-01-09', time: '2:00 PM', ages: '8U, also January 10', place: 'Field 2, West Ridge Park' },
      { date: '2027-01-10', time: '2:00 PM', ages: '10U, also January 17', place: 'Field 4, West Ridge Park' },
      { date: '2027-01-16', time: '2:00 PM', ages: '9U, also January 17', place: 'Field 3, West Ridge Park' },
      { date: '2027-01-16', time: '2:00 PM', ages: '11U, also January 17', place: 'Field 6, West Ridge Park' },
      { date: '2027-01-16', time: '2:00 PM', ages: '12U, also January 17', place: 'Field 7, West Ridge Park' }
    ],
    bring: ['Glove, bat, helmet and cleats', 'Baseball pants and a water bottle', 'Catchers: your own gear if you have it', 'A parent or guardian to sign you in']
  },

  /* SAMPLE: spring dates are not posted yet. */
  upcoming: [
    { date: '2027-02-27', what: 'Spring opener', where: 'Opelika, AL', who: 'All teams' },
    { date: '2027-03-13', what: 'Weekend tournament', where: 'Auburn, AL', who: '7U to 12U' },
    { date: '2027-03-20', what: 'Weekend tournament', where: 'LaGrange, GA', who: '13U to 15U' },
    { date: '2027-04-10', what: 'Weekend tournament', where: 'Valley, AL', who: 'All teams' }
  ],

  /* SAMPLE register fees. */
  fees: { sample: true, items: [['Player registration', 150], ['Uniform package', 120]] },

  /* News written from the real Perfect Game results above. */
  news: [
    { id: 'last-pitch', date: '2026-11-08', tag: '15U', title: '15U close the fall with a title in LaGrange',
      body: ['The 15U Dawgs won the PG SEC Last Pitch Classic at the George Harris Baseball Complex in LaGrange. They opened with a 6-0 shutout of CBA Georgia and took the championship game 9-1 over OGB Elite.',
        'Perfect Game named Silas M. the tournament MVP and Jeromy Stewart the MVPitcher. The 13U Select team played into its own championship game the same day.'] },
    { id: 'truist', date: '2026-10-25', tag: '7U', title: '7U play at Truist Park',
      body: ['The youngest team in the club spent a Sunday on the right field grass at Truist Park in Atlanta for the PG Braves Prospects Tournament, and came home with a 19-4 win over the Shamrocks.'] },
    { id: 'auburn', date: '2026-10-03', tag: '8U and 9U', title: 'Two titles in one Saturday in Auburn',
      body: ['The 8U team went 4-0 at the PG SEC Auburn Saturday Series, scoring 59 runs in four games and beating the South Alabama Titans 11-3 in the final. Banks G. was named MVP.',
        'One field over, the 9U team entered the 10U bracket and won that too: 15-0, 5-2 and a 5-1 championship game against Cole Miners Baseball. Landon W. was MVP and Bennett H. was MVPitcher.'] },
    { id: 'sunday-series', date: '2026-09-27', tag: '10U Red', title: '10U Red win the Fall Sunday Series, 13-0 in the final',
      body: ['10U Red took all three games at the PG SEC Fall Sunday Series #4 in LaGrange: 5-4 over 5 Star West, 16-2 over Southeast Game Changers and 13-0 over Line Creek Legends in the championship. Maddox B. was MVP and Eli C. was MVPitcher.',
        'The 14U team reached its championship game at the same event.'] },
    { id: 'champions-cup', date: '2026-06-01', dateLabel: '2026 season', tag: '9U Red and 11U Red', title: 'Two Champions Cup Challenge titles',
      body: ['9U Red and 11U Red both won their age group at the 2026 PG Champions Cup Challenge. 11U Red finished the 2026 season 6-1 on Perfect Game and 9U Red finished 7-4.'] },
    { id: 'commits', date: '2026-05-01', dateLabel: 'Classes of 2026 and 2027', tag: 'College', title: 'Five O Dawgs have committed to play college baseball',
      body: ['Perfect Game credits the club with five college commitments: Kingston Long and Kingsley Long to Point University, Jack Branch to Gordon State College, Will Brandon to Wallace State in Hanceville and Trenton Hayes to Chattahoochee Valley Community College.'] }
  ]
};
