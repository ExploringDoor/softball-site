/* East Coast Tsunami Softball. Every block names the page it came from (all read Dec 24, 2026).
   Players 14U and under: first name and last initial only. No GPAs, schools, emails or phones of players. */
window.D = {
  club: 'East Coast Tsunami Softball',
  // tsunami-softball.com/contact-us.html and /tryouts-2026-2027.html
  phone: '917-642-8673', tel: '+19176428673', president: 'Ray Romano',
  // printed in the club's Gold recruiting brochure on /18u-gold---romano.html
  email: 'rromano@myldi.com',
  fb: 'https://www.facebook.com/eastcoasttsunamisoftball/',
  recruits: 'https://sportsrecruits.com/organization/eastcoasttsunami',

  // Teams: "Expected Teams for 2026-2027" on /tryouts-2026-2027.html, plus the 23U page.
  // Coaches: same page, /23u-gold---romano.html and sportsrecruits.com/organization/eastcoasttsunami
  // need: "Final spots" at the top of /tryouts-2026-2027.html; 18U Gold Romano from the home page
  teams: [
    { id: '10u-white', age: '10U', name: '10U White', coach: '', need: [], photo: '10u-2025', cap: 'The 10U team, 2025.' },
    { id: '12u-blue', age: '12U', name: '12U Blue', coach: '', need: ['P', 'C'], needText: 'Looking for a pitcher and a catcher.', photo: '12u-blue-2025', cap: '12U Blue, runners-up at the Adventure Memorial tournament, 2025.' },
    { id: '14u-black', age: '14U', name: '14U Black', coach: 'Josh Conklin', need: ['1B', '2B', 'SS', '3B', 'LF', 'CF', 'RF', 'C'], needText: 'Looking for infield, outfield and catcher.' },
    { id: '14u-futures', age: '14U', name: '14U Futures', coach: 'Jeannie Kivlon', staff: ['Brooklyn Stout, assistant coach'], need: ['LF', 'CF', 'RF', '1B', '2B', 'SS', '3B'], needText: 'Looking for outfield and infield.', photo: '14u-blue-world-series', cap: 'Softball World Series, Silver Division champions, Virginia Beach, summer 2026. They played last season as 14U Blue.' },
    { id: '16u-elite', age: '16U', name: '16U Elite', coach: 'Mike Politz', need: [], cut: 'team-14u-white', cutw: 1006, cuth: 486, photo: '14u-white-fpn-nationals', cap: 'Third place at Fastpitch Nation nationals, summer 2026, in their last week as 14U White.' },
    { id: '18u-gold-mullen', age: '18U', name: '18U Gold Mullen', coach: 'Amy Mullen', need: [], cut: 'team-18u-elite', cutw: 890, cuth: 392, card: '18u-elite-lineup', photo: 'elite-under-lights', cap: 'Under the lights at the TNT Rising showcase, when they were 18U Elite.' },
    { id: '18u-gold-romano', age: '18U', name: '18U Gold Romano', coach: 'Kaela Romano and Ray Romano', staff: ['Steve Marricone, assistant coach', 'Deanna DuBois and Caitlin Mullin, player assistants from the 23U team'], need: ['P'], needText: 'Adding pitching, classes of 2028 and 2029.' },
    { id: '23u-gold', age: '23U', name: '23U Gold', coach: 'Rob Welter and Shamus Mack', need: [], photo: 'gold-tunnels-to-towers', cap: '18U Gold at sunset during the Tunnel to Towers tournament, 2023. A lot of Gold players come back for 23U.' }
  ],

  // sportsrecruits.com team pages (2026-27 rosters), numbers cross-checked with tsunami-softball.com team pages.
  // Honors and coach's notes: Gold recruiting brochure linked from /18u-gold---romano.html, copied as labelled there.
  // photo:true only where the club's own page pairs the name with a real photo.
  players: [
    ['18u-gold-romano', 'Olivia Healey', '27', 'P, 2B, OF', 2027, { photo: 1, commit: 'Clark University', honors: ['2025 and 2026 1st Team All-Conference', '2025 and 2026 1st Team All-State', '2025 and 2026 1st Team Non-Public B', 'Two year varsity starter'], note: 'Good spins, good bat, solid defender.', major: 'Pre-med' }],
    ['18u-gold-romano', 'Annabella Culican', '11', 'OF', 2027, { photo: 1, commit: 'Camden County College', honors: ['2026 CAL 1st Team All State', 'Four year varsity starter'], note: 'Great teammate, great bat.' }],
    ['18u-gold-romano', 'Vianna Arrington-Phillips', '9', 'SS, 3B, 2B', 2028, { photo: 1, honors: ['2026 2nd Team SEC All-Conference', 'Varsity starter as a freshman and sophomore'], note: 'High effort, team player, fast.' }],
    ['18u-gold-romano', 'Marlie Bass', '99', 'C, 3B', 2028, { photo: 1, honors: ['2026 Defensive MVP', 'Varsity starter as a freshman and sophomore'], note: 'Versatile and powerful.' }],
    ['18u-gold-romano', 'Lola Jandoli', '13', '1B, 3B', 2028, { honors: ['Varsity starter as a freshman'], note: 'Power, versatile.' }],
    ['18u-gold-romano', 'Nina Maglifiore', '10', '1B', 2028, { photo: 1, honors: ['2026 1st Team All-SEC', '2025 1st Team All-SEC, 2nd Group II', 'Varsity starter as a freshman and sophomore'], note: 'Big time power hitter.' }],
    ['18u-gold-romano', 'Olivia Marricone', '11', '2B, P, SS', 2028, { photo: 1, honors: ['2025 and 2026 2nd Team All-Conference', 'Varsity starter as a freshman and sophomore'], note: 'Power, versatile.' }],
    ['18u-gold-romano', 'Emily Perry', '6', '2B, SS, OF', 2028, { honors: ['2026 SEC All-Conference honorable mention', 'Varsity starter as a freshman and sophomore'], note: 'High effort, team player, fast slapper.', major: 'Exercise science' }],
    ['18u-gold-romano', 'Makayla Cheng', '11', 'P, 2B, OF', 2029, { note: 'High effort, fast, outstanding change up.' }],
    ['18u-gold-romano', 'Chloe Cuccolo', '7', 'C, 3B', 2029, { honors: ['1st Team All NJAC', 'Morris County Freshman of the Year', 'Varsity starter as a freshman'], note: 'Big bat, dominating arm.' }],
    ['18u-gold-romano', 'Kristi Heleno', '18', 'P, UTL', 2029, { honors: ['Varsity starter'], note: 'Versatility, power, speed.' }],
    ['18u-gold-romano', 'Michaela Moss', '44', 'P, 1B', 2029, { honors: ['Varsity starter as a freshman'], note: 'Big bat, good speed and spin.' }],
    ['18u-gold-romano', 'Naomi Natoli', '17', 'P, OF', 2029, { note: 'Five tool player: speed, spin, bat.' }],
    ['18u-gold-mullen', 'Alexa Celentano', '00', 'OF, 3B', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Emily Ignacio', '3', 'P, 3B', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Casey Mullen', '6', 'CF, SS', 2028, { photo: 1 }],
    ['18u-gold-mullen', 'Brooke Gillen', '7', 'P, SS, 3B', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Brielle Schumeyer', '18', '2B, SS', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Annie Martin', '21', 'P, SS', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Lyla Zusi', '23', 'OF, UTL', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Gianna Suquilema', '24', 'C, 1B, 3B', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Samantha Sainato', '28', 'OF, C, 1B', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Mia Fernicola', '31', '2B, OF', 2027, { photo: 1 }],
    ['18u-gold-mullen', 'Carlee Mirko', '46', '1B, C, OF', 2027, { photo: 1 }],
    ['16u-elite', 'Addison Goldyn', '4', 'P, SS', 2030, {}],
    ['16u-elite', 'Annelyse Little', '5', 'OF', 2029, {}],
    ['16u-elite', 'Caitlin Breslin', '7', '1B', 2029, {}],
    ['16u-elite', 'Juliet Sclafane', '8', '2B, SS, P, OF', 2029, {}],
    ['16u-elite', 'Alexa Politz', '9', 'P, 2B, OF', 2029, {}],
    ['16u-elite', 'Sofie Stokes', '10', 'INF', 2029, {}],
    ['16u-elite', 'Dakota Murphy', '12', 'P', 2030, {}],
    ['16u-elite', 'Alison Lew', '13', 'C, 3B', 2029, {}],
    ['16u-elite', 'Adrianna Gunther', '14', 'OF, C', 2030, {}],
    ['16u-elite', 'Valeria Granados', '15', 'OF', 2030, {}],
    ['16u-elite', 'Louisa Borden', '22', 'SS, 2B, OF', 2029, {}],
    ['16u-elite', 'Sofia Tran', '26', '3B', 2029, {}],
    ['16u-elite', 'Giada Karaway', '77', 'C', 2029, {}],
    // 14U: first name and last initial only. Kayla M. is 13 on SportsRecruits (2026-27) and 12 on the club's 14U Blue page (2026); the newer list is used.
    ['14u-futures', 'Dakota S.', '2', '3B, C, SS', 0, {}],
    ['14u-futures', 'Ariana A.', '7', '2B, SS', 0, {}],
    ['14u-futures', 'Brooke P.', '8', 'P, 1B, 3B, OF', 0, {}],
    ['14u-futures', 'Riley D.', '9', 'C, OF', 0, {}],
    ['14u-futures', 'Isabella V.', '10', '2B, 3B, SS', 0, {}],
    ['14u-futures', 'Kayla M.', '13', 'OF, 1B', 0, {}],
    ['14u-futures', 'Olivia F.', '14', 'OF, P, 2B', 0, {}],
    ['14u-futures', 'Alexandra D.', '22', '3B, OF, P', 0, {}],
    ['14u-futures', 'Daniella P.', '26', 'P, OF, 1B', 0, {}],
    ['14u-futures', 'Daphne K.', '44', '3B, 2B, OF, SS', 0, {}]
  ],

  // Classes 2012 to 2023: /college-bound.html, with home page commitment lists. 2018 to 2027 also from
  // sportsrecruits.com/committed/eastcoasttsunami. 2024 to 2026 academic names: captions on the home and 18U Gold pages.
  // The club's pages disagree on three: Gianna Mulato (home page twice says Johnson & Wales, College Bound says WPU), Carlie Corrigan (Alvernia on
  // two lists, a Sacred Heart logo beside her photo) and Amber Reed (William Paterson on two lists, Montclair State on the 23U page). Ask Ray.
  // [name, college, note, photo?]  Photos are the club's own, paired with the name in the same block of its page.
  classes: {
    2027: [['Annabella Culican', 'Camden County College', '', 'p'], ['Olivia Healey', 'Clark University', '', 'p'], ['Olivia Blanco', 'Gettysburg College']],
    2026: [['Olivia Mendez', 'Mercer University', 'Honors College', 1], ['Kayleigh McClain', 'SUNY Purchase', '', 1], ['Kira Kristoff', 'The College of New Jersey', 'Academic', 1], ['Hayley Arigo', 'Montclair State University'], ['Caitlin Sedorak', 'Quinnipiac University', 'Academic'], ['Lily Spezza', 'East Stroudsburg University'], ['Sophia Centeno', 'SUNY New Paltz'], ['Victoria Gabryszewski', 'Goldey-Beacom College'], ['Daniella Gizienski', 'Moravian University'], ['Ella Martinelli', 'Salve Regina University'], ['Isabella Mecca', 'Swarthmore College'], ['Olivia Rottner', 'Georgian Court University']],
    2025: [['Emma Politz', 'Rivier University', '', 1], ['Ashley Suhey', 'Rutgers, New Brunswick', 'Academic', 1], ['Sophia Parisi', 'Quinnipiac University', 'Academic', 1], ['Briana Gillen', 'University of Rhode Island', 'Academic', 1], ['Kaitlynn Malloy', 'University of Alabama', 'Academic', 1], ['Brooklyn Stout', 'Wilkes University'], ['Leidy Soto Leyba', 'Saint Elizabeth University'], ['Emily Titsworth', 'Juniata College'], ['Rylee Smith', 'Emmanuel College'], ['Jaimie Dolegowski', 'University of Central Florida', 'Academic']],
    2024: [['Hannah Martin', 'Ohio State University', 'Academic', 1], ['Sofia McBride', 'Rowan University', '', 1], ['Rhi\'Anna Gomez', 'BCCC', 'Academic', 1], ['Gabriella Weiss', 'Albright College']],
    2023: [['Elise Cantu', 'U.S. Coast Guard Academy', '', 1], ['Abby Freideman', 'DeSales University', '', 1], ['Julia Kapitula', 'Wilkes University', 'Captain', 1]],
    2022: [['Faith Reed', 'Susquehanna University', 'Captain', 1], ['Luca Blancato', 'University of Georgia', 'Club softball', 1], ['Nicole Frey', 'University of Delaware', 'Club softball', 1], ['Daniella Velluzzi', 'University of Delaware', 'Club softball', 1], ['Bella Tosca', 'Saint Leo University', '', 1], ['Gabby Vazquez', 'East Stroudsburg University', 'Captain'], ['Kelly Fajardo', 'John Jay College', 'Captain'], ['Adriana Carter', 'DeSales University'], ['Claire Guitmann', 'Tufts University']],
    2021: [['Jenna Devens', 'Saint Michael\'s College', '', 1], ['Julia Swan', 'Fairleigh Dickinson University', '', 1], ['Lori-Anne O\'Connor', 'Fairleigh Dickinson University', '', 1], ['Kayla O\'Brien', 'Wisconsin, Eau Claire', '', 1], ['Alexa Borino', 'Pace University', '', 1], ['Erin Barno', 'SUNY New Paltz', '', 1], ['Carina Whiting', 'Haverford College', '', 1], ['Samantha Romano', 'James Madison University', 'Club softball', 1], ['Gianna Alberti', 'Florida Atlantic University', '', 1], ['Hannah Chalmers', 'Moravian University', 'Nursing', 1]],
    2020: [['Marli Welter', 'Saint Michael\'s College', '', 1], ['Samantha Hess', 'Bentley University', '', 1], ['Erika Mack', 'University of Scranton', '', 1], ['Kaitlin Houser', 'East Stroudsburg University', '', 1], ['Samantha Perez', 'DeSales University', '', 1], ['Hannah McGinn', 'County College of Morris', '', 1], ['Gianna Mulato', 'Johnson & Wales', '', 1]],
    2019: [['Jaci Murphy', 'University of Scranton', '', 1], ['Francesca Testa', 'Franklin & Marshall College', '', 1], ['Jess Burlew', 'Morrisville State College', '', 1], ['Justyne D\'Ascoli', 'County College of Morris']],
    2018: [['Brenna Dolan', 'Arcadia University', '', 1], ['Genna Ricciardi', 'County College of Morris', '', 1], ['Carlie Corrigan', 'Alvernia University', '', 1], ['Jaylene Sierra', 'Coppin State University', '', 1], ['Amber Reed', 'William Paterson University', '', 1], ['Ariel Concepcion', 'Penn State Brandywine', '', 1]],
    2017: [['Samantha Echevarria', 'The College of New Jersey'], ['Rianna Marinelli', 'Stockton University'], ['Noelani Rivera', 'Bentley University'], ['Jenn Sweeney', 'University of Scranton']],
    2016: [['Andee Lupica', 'William Paterson University'], ['Taryn DiGiacomo', 'Kean University'], ['Rachel Grabowski', 'East Stroudsburg University'], ['Madison Bialkowski', 'Gettysburg College'], ['Gina DiOliveira', 'Stevens Institute of Technology'], ['Kailey Weinstein', 'Bloomsburg University']],
    2015: [['Carly Benjamin', 'DeSales University'], ['Katie Kontos', 'Seton Hall University'], ['Monica Onorata', 'The College of New Jersey'], ['Megan Buopane', 'Salisbury University'], ['Ally Tufaro', 'Kean University'], ['Ursula Casiblanco', 'Hamilton College'], ['Shelby Allen', 'Springfield College'], ['Lauryn Sonnenberg', 'The College of New Jersey']],
    2014: [['Kaela Romano', 'Albright College', '', 1], ['Erica Aborlleile', 'Sacred Heart University', '', 1], ['Karley Bussow', 'Wellesley College', '', 1], ['Bria Bartsch', 'The College of New Jersey', '', 1], ['Colleen Frank', 'UMass Lowell', '', 1], ['Daniela Marinaro', 'Stockton University', '', 1], ['Danielle Laube', 'Delaware State University'], ['Jess Bell', 'The College of New Jersey'], ['Megan Jannuzzi', 'County College of Morris'], ['Emily Kline', 'Gordon College']],
    2013: [['Holly Arentowicz', 'Stockton University'], ['Nicole Hernandez', 'Ramapo College'], ['Gabrielle Castelli', 'William Paterson University'], ['Julie Sosnicki', 'St. Thomas Aquinas College'], ['Debra Mazzeo', 'New England College'], ['Victoria Malanga', 'County College of Morris'], ['Maria Lacatena', 'Youngstown State University']],
    2012: [['Taylor Hopf', 'Stockton University'], ['Nicole Tomo', 'Stockton University'], ['Mikayla Melendez', 'Ramapo College'], ['Christine Kline', 'Hunter College']]
  },

  // Players who came back to coach. Kaela: /commitments.html (2014), /board-of-directors.html and the 2026-27 Gold brochure. Genna: home page 2018,
  // /meet-our-coachs.html and the 2025 roster on /12u-white---riccardi.html. Brooklyn: SportsRecruits commits and staff lists. Deanna and Caitlin: /18u-gold---romano.html.
  back: [
    { name: 'Kaela Romano', then: 'alumni/kaela-romano', thenCap: '18U Gold, class of 2014', then2: 'Went on to play at Albright College.', now: 'back/kaela-now', nowAlt: 'Kaela Romano today, laughing', line: 'Now she coaches 18U Gold Romano with Ray and sits on the board as a vice president.' },
    { name: 'Genna Ricciardi', then: 'alumni/genna-ricciardi', thenCap: '18U Gold, class of 2018', then2: 'Went on to County College of Morris.', now: 'back/genna-now', nowAlt: 'Genna Ricciardi in a Titans shirt holding her softball award from County College of Morris', nowCap: 'With her County College of Morris softball award.', line: 'Then she came home and coached 12U White in 2025.' }
  ],

  // /board-of-directors.html, /23u-gold---romano.html, SportsRecruits staff list, brochure on /18u-gold---romano.html
  staff: [
    { name: 'Ray Romano', role: 'President. 18U Gold Romano, player development', photo: 1 },
    { name: 'Kaela Romano', role: 'Head coach, 18U Gold Romano. Vice president', photo: 1, alum: 2014 },
    { name: 'Amy Mullen', role: 'Head coach, 18U Gold Mullen' },
    { name: 'Mike Politz', role: 'Head coach, 16U Elite. Vice president', photo: 1 },
    { name: 'Jeannie Kivlon', role: 'Head coach, 14U Futures', photo: 1 },
    { name: 'Josh Conklin', role: 'Head coach, 14U Black' },
    { name: 'Genna Ricciardi', role: 'Coached 12U White, 2025', photo: 1, alum: 2018 },
    { name: 'Rob Welter', role: 'Co-head coach, 23U Gold. Treasurer' },
    { name: 'Shamus Mack', role: 'Co-head coach, 23U Gold. Vice president' },
    { name: 'Steve Marricone', role: 'Assistant coach, 18U Gold Romano' },
    { name: 'Brooklyn Stout', role: 'Assistant coach, 14U Futures', alum: 2025 },
    { name: 'Deanna DuBois', role: 'Player assistant coach, from the 23U team' },
    { name: 'Caitlin Mullin', role: 'Player assistant coach, from the 23U team' }
  ],
  board: [['Jimmy Castelli', 'Chairman of the board and co-founder'], ['Mark Malanga', 'Co-founder'], ['Ray Romano', 'President'], ['Shamus Mack', 'Vice president'], ['Kaela Romano', 'Vice president'], ['Mike Politz', 'Vice president'], ['Rob Welter', 'Treasurer']],

  // Schedule flyers on the home page, /18u-elite---mullen.html, /16u-elite---politz.html and the Gold brochure
  schedules: [
    { id: 'fall-gold', team: '18U Gold Romano', season: 'Fall 2026', ev: [['Sep 13', 'Drew University College Play Day', ''], ['Sep 19 to 20', 'Xtreme Dimensions Fall Kick Off', 'New Jersey'], ['Sep 27', 'Pennsbury Gems Gold Sundays', ''], ['Oct 3 to 4', 'Jersey Outlaws Fall Showcase', ''], ['Oct 11', 'East Stroudsburg University College Day', ''], ['Oct 17 to 18', 'New England\'s Finest Fall Showcase', ''], ['Oct 24 to 25', 'TNT Last Look Fall Showcase Classic', 'Eastern Pennsylvania'], ['Oct 31 to Nov\u00a01', 'Nightmare Octoberfest', ''], ['Nov 21 to 22', 'TNT Rising Sun Classic', 'Fort Lauderdale, Florida']] },
    { id: 'summer-gold', team: '18U Gold Romano', season: 'Summer 2026', ev: [['Jun 6 to 7', 'Jersey Outlaws Summer Showcase', ''], ['Jun 18 to 20', 'Pennsbury Invitational', ''], ['Jun 24 to 27', 'Team New Jersey Summer Classic', 'Jackson and Howell, NJ'], ['Jul 2 to 5', 'TNT Summer Showcase Classic', 'Eastern Pennsylvania'], ['Jul 9 to 12', 'Summer Scorcher', ''], ['Jul 24 to 25', 'Nightmare Fastpitch', ''], ['Jul 31 to Aug 2', 'New England\'s Finest Showcase', '']] },
    { id: 'summer-elite', team: '18U Elite', season: 'Summer 2026', ev: [['Jun 6 to 7', 'Jersey Outlaws Summer Showcase', 'Jackson, NJ'], ['Jun 18 to 20', 'Pennsbury Invitational', 'Pennsbury, PA'], ['Jun 24 to 27', 'Team New Jersey Summer Classic', 'Jackson, NJ'], ['Jul 2 to 5', 'TNT Summer Showcase Classic', 'Eastern Pennsylvania'], ['Jul 10 to 11', 'Nightmare Summer Showcase', 'Quakertown, PA'], ['Jul 31 to Aug 2', 'New England\'s Finest Showcase', 'Taunton, MA', 'Went 6-0']] },
    { id: 'summer-14w', team: '14U White', season: 'Summer 2026', ev: [['Jun 6 to 7', 'Jersey Outlaws Summer Showcase', 'Jackson, NJ'], ['Jun 13 to 14', 'Northeast States, USSSA', 'Eastern Pennsylvania'], ['Jun 24 to 27', 'The Rock Softball Tournament', 'Franklin, PA'], ['Jul 3 to 5', 'TNT Summer Showcase Classic', 'Eastern Pennsylvania'], ['Jul 18 to 19', 'Sid Lee Viking Classic', 'South Brunswick, NJ'], ['Jul 27 to 31', 'Fastpitch Nation Summer Nationals', 'Windsor, CT', '3rd place']] }
  ],

  // Player pages: the team in short. Club Facebook posts (Aug 1 and 3, 2026; Nov 21, 2025) and the schedule flyers above.
  lately: {
    '18u-gold-mullen': [['6-0', 'at New England\'s Finest in Taunton, MA, last summer, as 18U Elite'], ['Florida', 'for the TNT Rising showcase, November 2025']],
    '16u-elite': [['36-23', 'in their last season, as 14U White'], ['3rd', 'at Fastpitch Nation nationals, Windsor, CT, summer 2026'], ['1st', '16U tournament title, won while they were still a 14U team']],
    '18u-gold-romano': [['Sep 13', 'Drew University College Play Day'], ['Oct 11', 'East Stroudsburg University College Day'], ['Nov 21', 'TNT Rising Sun Classic, Fort Lauderdale, Florida']]
  },

  // Captions on the home page, team pages, /news.html and /a-year-in-review.html; 2026 lines from the club's Facebook posts
  titles: [
    [2026, [['14U Blue', 'Softball World Series, Silver Division champions, Virginia Beach', '14u-blue-world-series'], ['14U White', '3rd at Fastpitch Nation Summer Nationals, 36-23 on the season, and a first 16U tournament title', '14u-white-fpn-nationals'], ['18U Elite', '6-0 at New England\'s Finest', '18u-elite-lineup']]],
    [2025, [['14U White', 'Mother\'s Day champions for the second year running', 'mothers-day-2025'], ['14U White', 'Runner-up, USSSA New York State Championships', '14u-white-ny-states-2025'], ['14U White', '2nd at USSSA Bridge for Bragging Rights', '14u-white-bragging-rights'], ['12U Blue', 'Runner-up, Adventure\'s Annual Memorial Tournament', '12u-blue-2025']]],
    [2024, [['16U', 'Sundaze champions', '16u-sundaze-2024'], ['16U Futures', 'Tournament champions', '16u-rampage-2024'], ['14U Futures', 'Tournament champions', '14u-futures-2024'], ['12U White', 'Tournament champions', '12u-white-2024'], ['12U White', 'Tournament champions', '12u-white-champions-2024'], ['10U', 'Frozen Ropes champions', '10u-frozen-ropes-2024'], ['10U', 'Snowball Classic champions'], ['18U Gold', 'Tournament champions']]],
    [2023, [['12U Blue', 'Rampage Memorial Day champions, 7-0', '12u-blue-rampage-2023'], ['12U Blue', 'Fireball Classic Showdown champions'], ['12U Blue', 'Tsunami Fall Classic champions'], ['12U Blue', 'Frozen Ropes Spring Frenzy champions'], ['14U Futures', 'Mother\'s Day champions']]],
    [2022, [['Futures', 'USSSA 16U Play for the Blue Line champions, 5-0', 'futures-16u-champs-2022'], ['12U White', 'Jenny Finch Invitational champions'], ['12U White', 'Frozen Ropes May Madness champions']]],
    [2021, [['12U Blue', 'USA Softball Spring Fling champions, 5-0'], ['12U Blue', 'USSSA Slide Into Summer champions']]],
    [2016, [['14U Futures', 'USSSA 16U qualifier champions, playing up, 5-0'], ['14U Futures', 'USSSA Big Apple Classic champions']]],
    [2015, [['12U', 'USSSA March Madness champions, 54 runs for and 0 against'], ['12U', 'Memorial Day Mayhem champions, 6-0'], ['12U', '9th at PONY nationals']]],
    [2014, [['16U', 'USSSA 16U State champions, 6-1 on the weekend', '16u-state-champs-2014'], ['16U', 'June Hustle champions']]],
    [2013, [['16U', 'Finch\'s Aces Fall Invitational champions, five straight wins on Sunday', '16u-aces-champs-2013'], ['Showcase', 'Undefeated at New England\'s Finest', 'showcase-undefeated-2013'], ['14U Blue', 'Top eight at the USSSA World Series in Orlando']]]
  ],

  // /hall-of-fame.html and /hall-of-fame-requirements.html. 2020 and 2021 honors are printed on the award graphics on that page.
  hof: [
    [2026, [['Hayley Arigo'], ['Olivia Mendez', '', 1]]], [2025, [['Emma Politz', 'Lifetime Achievement, High Academic Honors', 1]]], [2024, [['Sofia McBride', '', 1], ['Gabriella Weiss']]],
    [2022, [['Faith Reed', 'Lifetime Achievement', 1], ['Luca Blancato', 'Lifetime Achievement', 1], ['Daniella Velluzzi', 'Lifetime Achievement', 1], ['Evelyn Dente', 'Lifetime Achievement', 1], ['Adriana Carter', 'Lifetime Achievement']]],
    [2021, [['Jenna Devens', '2021 Player of the Year, Lifetime Achievement', 1], ['Samantha Romano', 'Lifetime Achievement, High Academic Honors', 1], ['Julia Swan', 'Lifetime Achievement, High Academic Honors', 1], ['Carina Whiting', 'Lifetime Achievement, High Academic Honors', 1]]], [2020, [['Marli Welter', 'Lifetime Achievement, Academic Honors', 1], ['Erika Mack', 'Lifetime Achievement, Academic Honors', 1], ['Samantha Hess', 'Lifetime Achievement, Academic Honors', 1]]],
    [2018, [['Amber Reed', 'Lifetime Achievement, Academic Honors', 1], ['Carlie Corrigan', 'Lifetime Achievement, Academic Honors', 1], ['Taylor Stafford', 'Lifetime Achievement, Academic Honors'], ['Sofie Fachin', 'Lifetime Achievement, Academic Honors']]],
    [2017, [['Samantha Echevarria', 'Lifetime Achievement, Academic Honors'], ['Rianna Marinelli', 'Lifetime Achievement, Academic Honors']]], [2016, [['Taryn DiGiacomo', 'Lifetime Achievement, Academic Honors']]],
    [2015, [['Carly Benjamin', 'Lifetime Achievement, Academic Honors'], ['Katie Kontos', 'Lifetime Achievement, Academic Honors']]], [2014, [['Danielle Laube', 'Lifetime Achievement, Academic Honors'], ['Emily Kline', 'Lifetime Achievement, Academic Honors']]],
    [2013, [['Gabrielle Castelli', 'Lifetime Achievement, Academic Honors'], ['Holly Arentowicz'], ['Victoria Malanga', 'Lifetime Achievement'], ['Nicole Hernandez', 'Academic Honors']]], [2012, [['Taylor Hopf', 'Academic Honors'], ['Mikayla Melendez', 'Academic Honors']]]
  ],

  // Club Facebook posts (dates shown) and tsunami-softball.com home, news and tryouts pages
  news: [
    ['Fall 2026', 'Private tryouts are open', 'Three teams still have spots: 12U Blue, 14U Black and 14U Futures. 18U Gold Romano is adding pitching. Text Ray to set up a time.', '', 'tryouts.html', 'See what each team needs'],
    ['Aug 3, 2026', '18U Elite goes 6-0 at New England\'s Finest', 'Six games in Massachusetts and six wins to close the summer. The same group is 18U Gold Mullen this year.', '18u-elite-lineup', 'team.html?t=18u-gold-mullen', 'Meet the team'],
    ['Aug 2, 2026', '14U Blue wins the Silver title in Virginia Beach', 'Silver Division champions at the Softball World Series, with coach Jeannie Kivlon and Stephanie Komorowski.', '14u-blue-world-series', 'team.html?t=14u-futures', 'Meet the team'],
    ['Aug 1, 2026', 'Third at nationals, and on to 16U', '14U White finished 36-23, took third at Fastpitch Nation nationals and won its first 16U tournament along the way. The team moved up to 16U in the fall.', '14u-white-fpn-nationals', 'team.html?t=16u-elite', 'Meet the team'],
    ['Class of 2026', 'Five Gold seniors head to college', 'Mercer, Quinnipiac, Montclair State, SUNY Purchase and The College of New Jersey. See you at 23U.', '', 'college.html?c=2026', 'See the class'],
    ['Nov 21, 2025', 'Elite under the lights at TNT Rising', 'The Elite team at the TNT Rising showcase in Florida.', 'elite-under-lights', 'photos.html', 'More photos'],
    ['Aug 31, 2024', 'Montana Fouts comes to Parsippany', 'Tsunami hosted a Diamonds in the Dirt all skills clinic at Smith Field Park with Montana Fouts and college coaches.', 'montana-fouts-clinic', 'training.html', 'Training and clinics'],
    ['Summer 2022', 'Jenna Devens plays for Ireland', 'The 2021 Gold pitcher went from Saint Michael\'s College to Team Ireland, and picked up her first international win in the circle.', '', 'college.html?c=2021', 'Class of 2021']
  ],

  // [file, w, h, caption, group]
  photos: [
    ['14u-white-lineup', 1073, 836, '14U White, August 2026', '2026'], ['14u-blue-world-series', 1196, 834, '14U Blue, Silver Division champions, Virginia Beach', '2026'], ['18u-elite-lineup', 1101, 800, '18U Elite, 6-0 at New England\'s Finest', '2026'], ['14u-white-fpn-nationals', 1193, 840, '14U White, 3rd at Fastpitch Nation nationals', '2026'],
    ['elite-under-lights', 1193, 840, 'Elite at the TNT Rising showcase', '2025'], ['mothers-day-2025', 1027, 710, '14U White, Mother\'s Day champions, with the moms', '2025'], ['14u-white-ny-states-2025', 682, 800, '14U White, runner-up at USSSA New York States', '2025'], ['12u-blue-2025', 1067, 620, '12U Blue at the Adventure Memorial tournament', '2025'], ['10u-2025', 1067, 800, 'The 10U team', '2025'], ['10u-rain-2025', 1067, 800, '10U on a rainy day', '2025'], ['14u-white-bragging-rights', 670, 670, '14U White, 2nd at Bridge for Bragging Rights', '2025'],
    ['16u-sundaze-2024', 1031, 800, '16U, Sundaze champions', '2024'], ['16u-rampage-2024', 1067, 800, '16U Futures champions', '2024'], ['montana-fouts-clinic', 1027, 766, 'With Montana Fouts at the Parsippany clinic', '2024'], ['14u-futures-2024', 800, 800, '14U Futures champions', '2024'], ['12u-white-2024', 1067, 740, '12U White champions', '2024'], ['12u-white-champions-2024', 1067, 800, '12U White champions, players and coaches', '2024'], ['10u-frozen-ropes-2024', 1067, 800, '10U, Frozen Ropes champions', '2024'], ['10u-runner-up-2024', 1100, 786, '10U runner-up at Frozen Ropes', '2024'],
    ['gold-tunnels-to-towers', 1100, 766, '18U Gold at sunset, Tunnel to Towers', 'Earlier'], ['elite-number-nine', 720, 541, 'Tsunami Elite in the number 9 jerseys', 'Earlier'], ['12u-blue-rampage-2023', 1100, 733, '12U Blue, 7-0 at Rampage, 2023', 'Earlier'], ['catching-clinic', 965, 728, 'Catching clinic with Jaime Wolbach, 2023', 'Earlier'], ['catching-clinic-young', 1061, 800, 'The younger catchers at the same clinic', 'Earlier'], ['futures-16u-champs-2022', 1067, 800, 'Futures, USSSA 16U champions, 2022', 'Earlier'], ['gold-and-futures-practice', 1100, 487, '18U Gold and 14U Futures practice together on a 100 degree night, 2016', 'Earlier'], ['elite-firecracker-champs', 1100, 733, '18U Elite, Firecracker showcase playback champions', 'Earlier'], ['16u-state-champs-2014', 602, 451, '16U, USSSA State champions, 2014', 'Earlier']
  ]
};
