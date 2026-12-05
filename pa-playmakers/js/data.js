/* PA Playmakers sample: club content.
   REAL = taken from playmakersbaseball.com (home, About, Staff, Teams, Tryouts, Train With Us, Facilities, Sponsors, Commitments,
   Alumni, FAQ, News) and the club's public Facebook page, facebook.com/paplaymakersbaseball, all read on 2026-12-04.
   SAMPLE = made up to show a feature and marked sample:true (the event schedule and the one "Sample Player" only). */
window.PM = {
  club: {
    name: 'PA Playmakers',
    full: 'PA Playmakers Baseball',
    town: 'New Castle, PA',
    area: 'Western Pennsylvania and Eastern Ohio',
    phone: '724-730-7930',
    email: 'aoliva@playmakersbaseball.com',
    contact: 'Anthony Oliva',
    facebook: 'https://www.facebook.com/paplaymakersbaseball',
    instagram: 'https://www.instagram.com/playmakers_baseball/',
    booksy: 'https://booksy.com/en-us/560452_sansone-baseball-academy_health-fitness_34007_new-castle',
    story3n2: 'https://3n2sports.com/blogs/news/3n2-signs-exclusive-uniform-and-spirit-wear-deal-with-pa-playmakers'
  },

  /* Home page of playmakersbaseball.com, word for word. */
  intro: 'PA Playmakers develops athletes from Western Pennsylvania and Eastern Ohio through structured training, competitive travel baseball, and experiences that prepare players for the next level.',
  who: {
    title: 'Built for players who want more from the game.',
    text: [
      'PA Playmakers is a youth travel baseball organization serving players across Western Pennsylvania and Eastern Ohio.',
      'From the youngest developmental teams through showcase-age baseball, the program is built around teaching the game the right way, challenging athletes in competitive environments, and helping each player continue progressing.',
      'The goal is bigger than winning one weekend. PA Playmakers focuses on developing confident, prepared baseball players who understand how to compete, work, and grow as teammates.'
    ]
  },
  /* "Join the Playmaker Path" on the home page. */
  path: [
    { n: '01', word: 'Build', name: 'Youth Development', text: 'Build fundamentals, confidence, baseball IQ, and strong habits.' },
    { n: '02', word: 'Compete', name: 'Travel Baseball', text: 'Apply development in competitive tournaments and increasingly challenging environments.' },
    { n: '03', word: 'Advance', name: 'Showcase Baseball', text: 'Prepare older athletes for high-level competition and next-step opportunities.' },
    { n: '04', word: 'Join', name: 'Tryouts', text: 'Schedule a tryout for our youth teams or our showcase teams.' }
  ],
  train: [
    'PA Playmakers puts development at the center of the program.',
    'Players work through structured instruction designed to improve fundamentals, decision-making, athletic confidence, and understanding of the game.',
    'Winter development is a major part of the Playmakers approach, giving athletes consistent training before the competitive season begins.'
  ],
  /* About page: "The Playmaker Experience Matters". */
  about: 'Playmakers Baseball is an elite travel baseball organization with players from all over Western Pennsylvania and Eastern Ohio. The organization brings those players together under the Playmakers name to compete throughout the region.',
  values: [
    { k: 'Development', t: 'Build the player', d: 'Create confident, fundamentally sound players through consistent instruction, repetition, and competition.' },
    { k: 'Competition', t: 'Raise the standard', d: 'Challenge athletes in competitive environments that promote discipline, focus, and continued growth.' },
    { k: 'Teamwork', t: 'Play together', d: 'Build unselfish teammates who support one another and contribute to something bigger than themselves.' },
    { k: 'Character', t: 'Represent the Playmakers', d: 'Compete with respect, accountability, and pride in the Playmakers name on and off the field.' }
  ],
  /* "Our Philosophy" on the Train With Us page. */
  philosophy: [
    'The outcome of the game is not the most important objective. The most important objective is that the players strive to win and try their best. If they do their best, they will be successful, regardless of the outcome of the match.',
    'Self-determination and teamwork! The players must learn from the beginning not to be misled by the "self" in self-determination. The team is the most important self-determining entity.',
    'The players are the center of the team, not the coach. The players are taught that they make the choice to excel, but that that choice can\'t be made on game day. The choice to excel is made in and out of practice every day.'
  ],
  quote: { text: 'Excellence is not a skill, it is an attitude.', by: 'Ralph Marston' },

  /* Staff page and each coach's own page. Bio lines are the club's, in the club's order. Phones are the ones the club lists for booking a session. */
  staff: [
    { id: 'anthony', name: 'Anthony Oliva', role: 'Owner / Head Coach', photo: 'img/staff/anthony-oliva.webp', group: 'lead',
      bio: ['Owner of PA Playmakers and Head Coach', 'Created PA Playmakers when 18 years old', 'Won numerous National Events including Baseball Youth Nationals, Ripken Aberdeen, MD., Ripken Myrtle Beach, SC., Sports Force Park, Mid-Atlantic Regional', 'Won 15u National Regionals', 'Set record for being the youngest Coach to win a National Qualifier at 22 years old', 'Runner-Up in the Rawlings Elite World Series at ESPN World Wide Sports Complex at Disney World'] },
    { id: 'johnny-sansone', name: 'Johnny Sansone', role: 'Head Trainer', photo: 'img/staff/johnny-sansone.webp', group: 'trainer', phone: '724-651-5415', trains: 'Hitting, Fielding, Pitching, Catching',
      bio: ['Four year starter at Neshannock High School', 'Won 2 W.P.I.A.L Championships', 'High School Player of the Year in 2011 and 2012', 'Drafted 39th Round by the Detroit Tigers out of High School in 2012', 'Four year starter at Florida State University', 'Played in the Prestigious Cape Cod League in 2014', 'Played in the Northwoods League in 2015', 'Co-Captain Senior year at FSU', 'First Team All-ACC Senior year', 'Led ACC in hits (95) and doubles (26) senior year', '3rd team All American senior year', '2016 Golden Nole Winner', '2014 and 2015 ACC Academic Honor roll', 'Graduated in Sport Management', '4th all time in Doubles at FSU', 'Won ACC Championship', 'Drafted in 8th round by Cincinnati Reds', 'Played 3 seasons for the Reds', '36 Professional Home Runs', 'Owner of Sansone Baseball Academy'] },
    { id: 'richie-serignese', name: 'Richie Serignese', role: 'Pitching Specialist', photo: 'img/staff/richie-serignese.webp', group: 'trainer', phone: '724-651-9323', trains: 'Pitching',
      bio: ['Neshannock High School Baseball, 4 year starter', '2015 WPIAL Champion', '2015 PIAA Champion', '2016 WPIAL Runner-up', '2016 PIAA AA Pittsburgh Post-Gazette Pitcher of the Year', '2016 2nd Team All-State Pitcher', '53 Pitching Wins, PIAA record with a teammate', 'California University of PA player 2017-2021', '57 Appearances, 2nd all time', '10 Saves, 5th all time', '5x Scholar Athlete 2017-2021', '3x PSAC Academic All American', '2017 Cal U Freshmen of the Year', '2x Team Captain', '2x PSAC Male Student Athlete Representative', 'Bachelor of Education', '6 years of experience as a pitching instructor'] },
    { id: 'dante-delillo', name: 'Dante DeLillo', role: 'Head Coach / Instructor', photo: 'img/staff/dante-delillo.webp', group: 'trainer', phone: '724-614-2729', trains: 'Hitting, Fielding, Pitching',
      bio: ['4 Year Starter at Neshannock High School', 'W.P.I.A.L Champion', 'PIAA State Champion', 'Played 3B and Pitched at Cal U', 'Played 3B and Pitched at Mercyhurst North East', 'Played 3B and Pitched at LaRoche University', 'Degree in Psychology', 'Degree in Criminology', 'Forensic Certificate'] },
    { id: 'eddie-lynch', name: 'Eddie Lynch', role: 'Head Coach', photo: 'img/staff/eddie-lynch.webp', group: 'coach',
      bio: ['Head Coach and Baseball Operations', 'Involved in all Baseball Operations', 'Won numerous tournaments across the country, including Baseball Youth Nationals', 'Has coached a winning season every year in multiple age groups'] },
    { id: 'nick-benson', name: 'Nick Benson', role: 'Head Coach / Instructor', photo: 'img/staff/nick-benson.webp', group: 'coach',
      bio: ['Played High School for Shenango', '2nd in the section senior year with most strikeouts pitching', '2 year starter at Eastern Gateway College (Catcher/Infielder)', 'Degree in Criminal Justice', 'Coached 3 years at Shenango High School', '5th year coaching in USSSA Travel Baseball'] },
    { id: 'matt-gibson', name: 'Matt Gibson', role: 'Hitting / Fielding Specialist', photo: 'img/staff/matt-gibson.webp', group: 'trainer', phone: '724-944-5730', trains: 'Hitting, Fielding',
      bio: ['New Castle High School Baseball Team, 4 year starter', 'Max Prep 2017 Player of the Year, Cene Park summer league 2013-2018', 'Two-time Cene Park Batting Champion', 'Played in Pony league 18U World Series in California in 2017', '2018 NABF Senior Division MVP', 'Mercyhurst University Baseball Player 2018-2022', '172 games played, 148 hits, 16 homeruns', 'Two trips to College World Series in Cary, NC', 'College Scholar-Athlete 2018-2021', '2021 PSAC All-Conference Honors', 'NCAA All-Region Baseball Team', 'PSAC First-Team All-Conference', 'Bachelor of Science in Sports Medicine', 'Master of Science in Organizational Leadership'] },
    { id: 'chad-antonelli', name: 'Chad Antonelli', role: 'Head Coach / Instructor', photo: 'img/staff/chad-antonelli.webp', group: 'coach',
      bio: ['New Castle Jr/Sr High School Graduate of 2012', 'University of Akron Graduate of 2016', 'Degree in International Business / Supply Chain Management', 'Currently the Assistant Varsity Baseball Coach at Wilmington Area School District (PA)'] },
    { id: 'jacob-benson', name: 'Jacob Benson', role: 'Head Coach / Instructor', photo: 'img/staff/jacob-benson.webp', group: 'coach',
      bio: ['Played High School baseball at Shenango High School', 'WPIAL Champion', 'PIAA State Runner Up', 'Currently attends Akron University', '5th year Coaching USSSA Travel Baseball'] },
    { id: 'dan-argiro', name: 'Dan Argiro', role: 'Head Coach / Instructor', photo: 'img/staff/dan-argiro.webp', group: 'coach',
      bio: ['New Castle Red Hurricanes 4-year starter', 'Westminster University 2-year starter', 'Career collegiate batting average .376', 'Hit .487 in 2008', '.994 collegiate career fielding %'] },
    { id: 'nick-jacobs', name: 'Nick Jacobs', role: 'Trainer', photo: 'img/staff/nick-jacobs.webp', group: 'trainer', phone: '724-856-6987', trains: 'Hitting, Fielding, Pitching, Rapsodo',
      bio: ['Thiel College 2021-2025', '4 year starter (INF/OF/DH)', 'Over 408 at bats', 'BA .360 SLG .529 OBP .433', 'Single season high batting average .429', 'ABCA/Rawlings All Region', 'D3baseball.com All Region', 'First Team All PAC', '2x All PAC Honorable Mention', 'Team captain', 'Degree in Computer Science / Information Systems'] },
    { id: 'nathan-meeks', name: 'Nathan Meeks', role: 'Head Coach / Trainer', photo: 'img/staff/nathan-meeks.webp', group: 'coach',
      bio: ['CalU 2021-2025', '3 year starter (3B/SS/2B/1B)', 'Career stats: .307 avg .415 slg .416 ob', '155 games played', '424 at bats', '130 total hits', '8 home runs', 'Degree in Marketing', 'Minor in Entrepreneurship', 'Masters in Business Administration'] },
    { id: 'damarian-young', name: 'Damarian Young', role: 'Team Coach', photo: 'img/staff/damarian-young.webp', group: 'coach', bio: [] },
    { id: 'jacob-swope', name: 'Jacob Swope', role: 'Coach', photo: 'img/staff/jacob-swope.webp', group: 'trainer', phone: '724-651-7802', trains: 'Hitting, Fielding', bio: [] },
    { id: 'nicky-maiorano', name: 'Nicky Maiorano', role: 'Coach', photo: 'img/staff/nicky-maiorano.webp', group: 'coach', bio: [] },
    { id: 'phil-gallo', name: 'Phil Gallo Jr', role: 'Coach', photo: '', group: 'coach', bio: [] },
    { id: 'bill-ballack', name: 'Bill Ballack', role: 'Coach', photo: '', group: 'coach', bio: [] },
    { id: 'joe-kulbacki', name: 'Joe Kulbacki', role: 'Team Coach, Lady Playmakers', photo: '', group: 'softball', bio: [] },
    { id: 'erica-minnick', name: 'Erica Minnick', role: 'Coach, Lady Playmakers', photo: '', group: 'softball', bio: [] },
    { id: 'pete-cipolla', name: 'Pete Cipolla', role: 'Coach, Lady Playmakers', photo: '', group: 'softball', bio: [] }
  ],

  /* Train With Us page, word for word. */
  lessons: [
    { n: '01', name: 'Hitting', text: 'Swing mechanics, approach, and timing in the cage.', who: 'Johnny Sansone, Dante DeLillo, Matt Gibson, Nick Jacobs, Jacob Swope' },
    { n: '02', name: 'Fielding', text: 'Footwork, glove work, and throwing for infielders and outfielders.', who: 'Johnny Sansone, Dante DeLillo, Matt Gibson, Nick Jacobs, Jacob Swope' },
    { n: '03', name: 'Pitching', text: 'Mechanics, command, and pitch development.', who: 'Johnny Sansone, Richie Serignese, Dante DeLillo, Nick Jacobs' },
    { n: '04', name: 'Catching', text: 'Receiving, blocking, and throwing from behind the plate.', who: 'Johnny Sansone' },
    { n: '05', name: 'Rapsodo', text: 'Rapsodo pitch and swing tracking to measure progress from session to session.', who: 'Nick Jacobs' },
    { n: '06', name: 'Cage rental', text: 'Rent a cage at Sansone Baseball Academy for your own reps or a team practice. Book through Booksy.', who: '' }
  ],
  facilities: [
    { name: 'Sansone Baseball Academy', line1: '2418 Wilmington Rd.', line2: 'New Castle, PA 16105', note: 'Home facility', map: 'https://www.google.com/maps/search/?api=1&query=Sansone+Baseball+Academy+2418+Wilmington+Rd+New+Castle+PA+16105' },
    { name: 'RAW Athletics', line1: '4619 Edinburg Rd.', line2: 'New Castle, PA 16102', note: '', map: 'https://www.google.com/maps/search/?api=1&query=RAW+Athletics+4619+Edinburg+Rd+New+Castle+PA+16102' }
  ],
  /* Sponsors page (three sponsors, each with its logo) and the 3N2 announcement on the News page. */
  partners: [
    { name: 'Sansone Baseball Academy', note: 'Sponsor and home facility', logo: 'img/partners/sansone.webp' },
    { name: 'Diamond', note: 'Sponsor', logo: 'img/partners/diamond.webp' },
    { name: 'Team Clutch', note: 'Sponsor', logo: 'img/partners/team-clutch.webp' }
  ],

  /* NEW = announced on the club's Facebook page in November 2026 and not yet on the club's own Commitments page. */
  newCommits: [
    { id: 'ryder-jackson', name: 'Ryder Jackson', college: 'Potomac State College', date: '2026-11-30', face: 'img/commits/ryder-jackson.webp', graphic: 'img/commits/ryder-jackson-post.webp', player: 'ryder-jackson-varsity', quote: 'Shout out to our Ryder Jackson on his commitment to Potomac State!!!' },
    { id: 'parker-bailey', name: 'Parker Bailey', college: 'Geneva College', date: '2026-11-18', face: 'img/commits/parker-bailey.webp', graphic: 'img/commits/parker-bailey-post.webp', player: '', quote: 'Congrats to our Parker Bailey on his commitment to Geneva College!!' },
    { id: 'ethan-rex', name: 'Ethan Rex', college: 'University of Mount Union', date: '2026-11-09', face: 'img/commits/ethan-rex.webp', graphic: 'img/commits/ethan-rex-post.webp', player: 'ethan-rex-varsity', quote: 'Congrats to our Ethan Rex on his commitment to The University of Mount Union!!' }
  ],
  /* The club's Commitments page (the Alumni page shows the same fifteen), in the club's order. */
  commits: [
    { name: 'Tanner Scott', college: 'Notre Dame College', logo: 'img/commits/tanner-scott.webp', photo: true, note: 'Los Angeles Dodgers' },
    { name: 'Austin Cooper', college: 'Youngstown State University', logo: 'img/colleges/youngstown-state.webp' },
    { name: 'Frank Fraschetti', college: 'Mercyhurst University', logo: 'img/colleges/mercyhurst.webp' },
    { name: 'Ethan Adams', college: 'Mercyhurst University', logo: 'img/colleges/mercyhurst.webp' },
    { name: 'Danny Depaolo', college: 'Florida Southern', logo: 'img/colleges/florida-southern.webp' },
    { name: 'Hunter Wilson', college: 'Thiel College', logo: 'img/colleges/thiel.webp' },
    { name: 'Damarian Young', college: 'CCAC', logo: 'img/colleges/ccac.webp' },
    { name: 'Dom Cubellis', college: 'Gannon University', logo: 'img/colleges/gannon.webp' },
    { name: 'Matt Pallerino', college: 'Garrett Community College', logo: 'img/colleges/garrett.webp' },
    { name: 'RJ Kissick', college: 'LaRoche University', logo: 'img/colleges/la-roche.webp' },
    { name: 'Roman Golub', college: 'Cal U', logo: 'img/colleges/cal-u.webp' },
    { name: 'Luca Mezzanotte', college: 'Cal U', logo: 'img/colleges/cal-u.webp' },
    { name: 'Paul Malley', college: 'Chatham University', logo: 'img/colleges/chatham.webp' },
    { name: 'Avery Young', college: 'Penn State Beaver', logo: 'img/colleges/penn-state-beaver.webp' },
    { name: 'Dom Filippone', college: 'Geneva College', logo: 'img/colleges/geneva.webp' }
  ],

  /* Tryouts page and FAQ page. */
  tryout: [
    'PA Playmakers is an elite travel baseball organization with players from throughout Western Pennsylvania and Eastern Ohio.',
    'We are currently seeking players for all age groups 8U to 14U, as well as our 15U, 16U, and 17U showcase teams. Players should be ready to work hard, grow as teammates, and compete in a positive environment.'
  ],
  faq: [
    { q: 'How do I schedule a tryout?', a: 'Call or text Anthony Oliva at 724-730-7930 (preferred) or email aoliva@playmakersbaseball.com.' },
    { q: 'Where do you train?', a: 'Our home facility is Sansone Baseball Academy, 2418 Wilmington Rd., New Castle, PA 16105.' },
    { q: 'Where are your players from?', a: 'Our players come from throughout Western Pennsylvania and Eastern Ohio.' },
    { q: 'Who coaches the teams?', a: 'Every team has its own coach, listed on that team\'s page. Meet the full staff on the Coaches page.' },
    { q: 'Where do we get uniforms and team gear?', a: '3N2 Sports is our exclusive uniform and spirit wear partner.' }
  ],

  /* Every item is real: a post on the club's Facebook page or the club's own News page. The date is the date the club posted it. */
  news: [
    { id: 'jackson-potomac-state', date: '2026-11-30', src: 'Facebook', title: 'Ryder Jackson commits to Potomac State', face: 'img/commits/ryder-jackson.webp',
      text: ['"Shout out to our Ryder Jackson on his commitment to Potomac State!!!"', 'Ryder wears number 7 for the Varsity team, coached by Dante DeLillo.'], link: ['player.html?p=ryder-jackson-varsity', 'Ryder\'s player page'] },
    { id: 'bailey-geneva', date: '2026-11-18', src: 'Facebook', title: 'Parker Bailey commits to Geneva College', face: 'img/commits/parker-bailey.webp',
      text: ['"Congrats to our Parker Bailey on his commitment to Geneva College!!"'], link: ['commits.html', 'All Playmakers commitments'] },
    { id: 'few-spots', date: '2026-11-15', src: 'Facebook', title: 'A few spots left at 11U, 12U, 13U and 14U',
      text: ['Looking for a few more players at 11U, 12U, 13U and 14U. Text 724-730-7930 to set up your private tryout. Tryouts are at Sansone Baseball Academy.'], link: ['tryouts.html', 'Tryout sign-up'] },
    { id: 'rex-mount-union', date: '2026-11-09', src: 'Facebook', title: 'Ethan Rex commits to Mount Union', face: 'img/commits/ethan-rex.webp',
      text: ['"Congrats to our Ethan Rex on his commitment to The University of Mount Union!!"', 'Ethan wears number 22 for the Varsity team.'], link: ['player.html?p=ethan-rex-varsity', 'Ethan\'s player page'] },
    { id: '3n2', date: '2026-10-21', src: 'Club news', title: '3N2 signs exclusive uniform and spirit wear deal with PA Playmakers', photo: 'img/photos/3n2-banner.webp',
      text: ['Strategic deal brings 3N2\'s custom gear and nationwide exposure to one of Pennsylvania\'s most competitive baseball programs.'], ext: ['https://3n2sports.com/blogs/news/3n2-signs-exclusive-uniform-and-spirit-wear-deal-with-pa-playmakers', 'Read the full story on 3N2 Sports'] }
  ],

  /* SAMPLE: the club has posted no schedule (its events list is empty). These weekends are made up to show how a schedule reads. */
  events: [
    { id: 'e1', sample: true, start: '2027-04-17', end: '2027-04-18', name: 'Season Opener', place: 'Sample location', ages: [9, 12] },
    { id: 'e2', sample: true, start: '2027-05-01', end: '2027-05-02', name: 'Spring Classic', place: 'Sample location', ages: [9, 14] },
    { id: 'e3', sample: true, start: '2027-05-29', end: '2027-05-31', name: 'Memorial Day Weekend', place: 'Sample location', ages: [9, 18] },
    { id: 'e4', sample: true, start: '2027-06-10', end: '2027-06-13', name: 'Wood Bat Weekend', place: 'Sample location', ages: [15, 18], note: 'College coaches expected' },
    { id: 'e5', sample: true, start: '2027-05-15', end: '2027-05-16', name: 'Spring Softball Classic', place: 'Sample location', ages: [11, 15], sport: 'Softball' },
    { id: 'e5b', sample: true, start: '2027-06-19', end: '2027-06-20', name: 'Lady Playmakers Invitational', place: 'Sample location', ages: [11, 15], sport: 'Softball' },
    { id: 'e5c', sample: true, start: '2027-07-10', end: '2027-07-11', name: 'Summer Softball Showcase', place: 'Sample location', ages: [14, 15], sport: 'Softball', note: 'College coaches expected' },
    { id: 'e6', sample: true, start: '2027-06-24', end: '2027-06-27', name: 'College Coaches Weekend', place: 'Sample location', ages: [15, 18], note: 'College coaches expected' },
    { id: 'e7', sample: true, start: '2027-07-09', end: '2027-07-11', name: 'Midsummer Invitational', place: 'Sample location', ages: [9, 14] },
    { id: 'e8', sample: true, start: '2027-07-15', end: '2027-07-18', name: 'Showcase Weekend', place: 'Sample location', ages: [15, 18], note: 'College coaches expected' },
    { id: 'e9', sample: true, start: '2027-07-23', end: '2027-07-25', name: 'Season Finale', place: 'Sample location', ages: [9, 18] }
  ],

  /* SAMPLE: one made-up player that shows a finished recruiting page. Every value is invented and labelled Sample on the page. */
  samplePlayer: {
    id: 'sample', sample: true, name: 'Sample Player', num: '00', team: 'varsity',
    grad: '2028', pos: 'RHP / SS', bt: 'R / R', ht: '6 ft 1, 180 lb', school: 'Sample High School', gpa: '3.8',
    measurables: [['Fastball', '86 mph'], ['Exit velocity', '92 mph'], ['60 yard dash', '6.9 sec'], ['Infield velocity', '84 mph']]
  },

  /* Every photo is from the club's own site (home page, About, News and its championship gallery). */
  photos: [
    { src: 'img/photos/celebrate.webp', cap: 'Safe at second', w: 1600, h: 1458 },
    { src: 'img/photos/tag.webp', cap: 'A tag at the plate', w: 1600, h: 1138 },
    { src: 'img/photos/huddle.webp', cap: 'Huddle before the game', w: 1600, h: 1031 },
    { src: 'img/photos/lineup.webp', cap: 'Lined up along the baseline', w: 1600, h: 1063 },
    { src: 'img/photos/about.webp', cap: 'Coach and players', w: 1600, h: 1375 },
    { src: 'img/photos/ballpark.webp', cap: 'A Playmaker at the ballpark', w: 1200, h: 1600 },
    { src: 'img/photos/champ-07.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-22.webp', cap: 'Tournament champions', w: 1500, h: 1125, home: true },
    { src: 'img/photos/champ-18.webp', cap: 'Tournament champions', w: 1500, h: 1125, home: true },
    { src: 'img/photos/champ-01.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-12.webp', cap: 'Tournament champions', w: 1500, h: 1125, home: true },
    { src: 'img/photos/champ-21.webp', cap: 'Tournament champions', w: 1500, h: 1125, home: true },
    { src: 'img/photos/champ-02.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-13.webp', cap: 'Tournament champions', w: 1500, h: 1125, home: true },
    { src: 'img/photos/champ-03.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-14.webp', cap: 'Tournament champions', w: 1500, h: 1125 },
    { src: 'img/photos/champ-04.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-15.webp', cap: 'Tournament champions', w: 1500, h: 1125 },
    { src: 'img/photos/champ-05.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-17.webp', cap: 'Tournament champions', w: 1500, h: 1125 },
    { src: 'img/photos/champ-06.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-19.webp', cap: 'Tournament champions', w: 1500, h: 1138 },
    { src: 'img/photos/champ-08.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-20.webp', cap: 'Tournament champions', w: 1500, h: 1125, home: true },
    { src: 'img/photos/champ-09.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-10.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-11.webp', cap: 'Tournament champions', w: 1125, h: 1500 },
    { src: 'img/photos/champ-16.webp', cap: 'Tournament champions', w: 750, h: 999 }
  ],
  /* Facilities and Train With Us pages. */
  facPhotos: [
    { src: 'img/photos/academy.webp', cap: 'Sansone Baseball Academy', ratio: '1179/580', pos: '' },
    { src: 'img/photos/cage.webp', cap: 'Hitting work in the cage', ratio: '3/2', pos: '' },
    { src: 'img/photos/lesson.webp', cap: 'A lesson at Sansone Baseball Academy', ratio: '3/2', pos: '50% 30%' }
  ]
};
