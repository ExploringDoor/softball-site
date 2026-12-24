/* Waco Storm Baseball Club sample site. All content lives here. real = from the club's own pages or public Five Tool team pages. sample = made up to show a feature, and labelled on the page. */
window.STORM = {
  club: {
    name: 'Waco Storm Baseball Club', short: 'Waco Storm', city: 'Waco, Texas', founded: 2004,
    line: 'Where the best players play',
    sub: 'The leading high school and collegiate development program in Central Texas',
    address: '2423 Bagby Ave, Waco, TX', map: 'https://www.google.com/maps/search/?api=1&query=2423+Bagby+Ave+Waco+TX',
    instagram: 'https://www.instagram.com/wacostormbaseballclub/', facebook: 'https://www.facebook.com/p/Waco-Storm-Baseball-Club-100083090744575/',
    contacts: [
      { name: 'Coach Billy Brewer', role: 'Director of Baseball Operations', phone: '(254) 315-3159' },
      { name: 'Mason George', role: 'Director of Player Development', phone: '(254) 644-2855' }
    ],
    sanctions: ['Perfect Game', 'USSSA', 'NCS', 'Texas Premier', 'VTool', 'Small Town Select'],
    proof: [['2004', 'Founded in Waco'], ['400+', 'Storm players on to college and pro ball'], ['30+', 'Pro players'], ['8U to 18U', 'AA, AAA and Majors teams']]
  },

  /* Teams exactly as the club lists them on its Teams page. Youth players shown first name and last initial. */
  teams: [
    { id: '8u-terry', age: '8U', name: 'Terry', photo: 'p04', players: ['Nolan A.', 'Nash A.', 'Colt C.', 'Cross C.', 'Nash D.', 'Lincoln H.', 'Thomas H.', 'Eli R.', 'Brantley T.', 'Clayton W.'] },
    { id: '8u-brown', age: '8U', name: 'Brown', photo: 'p04', players: ['John B.', 'Austin C.', 'Greyson E.', 'Jarrett L.', 'Ethan P.', 'Parker S.', 'Dane T.', 'Axle V.', 'Samuel Y.'] },
    { id: '9u-rosas', age: '9U', name: 'Rosas', coach: 'Garrick Rosas', photo: 'p04', players: ['Eli A.', 'Braden B.', 'Colton B.', 'Granger B.', 'Grayson C.', 'Ridge F.', 'Mateo F.', 'Braxton K.', 'Rhett L.', 'Cash R.', 'Tripp S.', 'Bryson W.'] },
    { id: '9u-rippee', age: '9U', name: 'Rippee', coach: 'Jake Rippee', photo: 'p04', players: ['Tripp C.', 'Cash D.', 'Paxton H.', 'Luke J.', 'Kelson L.', 'Bryan M.', 'Barnes M.', 'Austin R.', 'Clark R.', 'Kade R.', 'Brody S.'] },
    { id: '11u-aa', age: '11U', name: 'AA', level: 'AA', photo: 'p10', players: ['EJ C.', 'Talan D.', 'Cooper F.', 'Lathan R.', 'Joelle S.', 'Clayton T.', 'Jay T.', 'Jake R.', 'Brayden M.'] },
    { id: '11u-vaughn', age: '11U', name: 'Vaughn', level: 'AAA / Majors', photo: 'p10', players: ['Kannon A.', 'Bryce M.', 'Landon M.', 'Bradford M.', 'Easton M.', 'Preston N.', 'Liam R.', 'Noah Ryan S.', 'Ryan T.', 'Chase V.', 'Blaine W.'] },
    { id: '11u-schulz', age: '11U', name: 'Schulz', level: 'AAA', photo: 'p10', players: ['Nash A.', 'Knox C.', 'Jace E.', 'Rhydder G.', 'Lane J.', 'Lawson K.', 'Ryan M.', 'Jace N.', 'Jace O.', 'Trenton R.', 'Brycen R.', 'Tripp W.'] },
    { id: '12u-kainer', age: '12U', name: 'Kainer', coach: 'Matt Kainer', photo: 'p10', players: ['Lincoln B.', 'AJ D.', 'Zane C.', 'Banks L.', 'Tony M.', 'Ricky Carter N.', 'Ethan R.', 'Gavin S.', 'Byron S.', 'Nate W.', 'Pierce C.', 'Roman R.'] },
    { id: '12u-marianos', age: '12U', name: 'Marianos', level: 'AAA', photo: 'p10', players: ['Athen A.', 'Foster B.', 'Emerson B.', 'Isaac L.', 'Scooter P.', 'Hagen P.', 'Trenton S.', 'Levi S.', 'Copeland T.'] },
    { id: '13u-olivarez', age: '13U', name: 'Olivarez', coach: 'Dailen Olivarez', photo: 'p03', players: ['Lawson B.', 'Ismael D.', 'Cason F.', 'Clayton M.', 'Collin R.', 'Ferguson S.', 'Isaiah S.', 'Triton V.', 'Calvin M.'] },
    { id: '14u-castillo', age: '14U', name: 'Castillo', photo: 'p03', players: ['Richard B.', 'Evan G.', 'Jay I.', 'Tristan K.', 'Grady L.', 'Landry M.', 'Cutter M.', 'William P.', 'Ethan W.', 'Brilynne J.', 'Ethan N.'] },
    { id: 'high-school', age: 'HS', name: '2027 / 2028 Brewer', coach: 'Billy Brewer', level: '17U / 18U', photo: 'p01', hs: true }
  ],

  /* High school roster: the public Five Tool team page "Waco Storm 2027/2028 Brewer" (2026 summer). Number, name, class and position only. */
  hs: [
    [1, 'Taylor Badillo', 2027, 'SS'], [2, 'Pax Lopez', 2028, '3B'], [5, 'Greyson Talbert', 2027, 'RHP'], [6, 'Brayden Miller', 2028, 'SS'],
    [10, 'Wyatt Ruth', 2027, 'C'], [11, 'Hunter Hudler', 2028, 'CF'], [12, 'Juan Guerrero', 2027, '3B'], [13, 'Bradley Jones', 2028, 'OF'],
    [16, 'Brody Vaughn', 2028, 'RHP'], [17, 'Cole Sigo', 2027, '2B'], [30, 'Jay Ingram', 2028, 'RHP'], [31, 'Hunter Spanos', 2027, '3B'],
    [44, 'Hunter Morris', 2028, '1B'], [46, 'Luke Ellison', 2028, 'C'], [50, 'Talmage Sedberry', 2027, 'C']
  ],

  /* College as listed on each player's public Five Tool team roster. v = also found on that college's current roster page on Dec 24, 2026. */
  alumni: [
    { name: 'Cullen Kickhoefer', pos: 'LHP', cls: 2025, college: 'Tarleton State University', v: true },
    { name: 'Reed Ketcham', pos: 'SS', cls: 2025, college: 'Hendrix College', v: true },
    { name: 'Garrett Maddox', pos: 'MIF', cls: 2025, college: 'Murray State College' },
    { name: 'Ely Vaughan', pos: 'LHP', cls: 2025, college: 'Nelson University' },
    { name: 'Landen Turnbo', pos: 'MIF', cls: 2025, college: 'Nelson University' },
    { name: 'Tylor Bruce', pos: 'LHP', cls: 2025, college: 'Hill College' },
    { name: 'Jase Garrett', pos: 'MIF', cls: 2023, college: 'Murray State College' },
    { name: 'Zayne Lessman', pos: 'UTIL', cls: 2023, college: 'Luna Community College' }
  ],

  /* Real tournament lines from public Five Tool team pages. Highlights only. */
  results: [
    { y: 2026, d: 'July 10', ev: 'Five Tool Texas UT Dallas Summer Bash', div: '17U / 18U', rec: '3-1' },
    { y: 2025, d: 'June 26', ev: 'Five Tool Texas CTX Championships', div: '17U / 18U', rec: '3-2' },
    { y: 2025, d: 'June 12', ev: 'Five Tool Texas North Texas Showdown', div: '17U', rec: '3-2' },
    { y: 2025, d: 'July 3', ev: 'Five Tool Show', div: '16U', rec: '2-1' },
    { y: 2024, d: 'June 14', ev: 'Five Tool East Texas UT Tyler Showdown', div: '15U / 16U', rec: '3-2' },
    { y: 2023, d: 'July 19', ev: 'Five Tool World Series', div: '16U', rec: '4-1' },
    { y: 2023, d: 'June 29', ev: 'Five Tool Texas CTX Championships', div: '16U', rec: '4-2' },
    { y: 2023, d: 'June 9', ev: 'Five Tool East Texas UT Tyler / Tyler Junior College', div: '15U / 16U', rec: '4-0' },
    { y: 2023, d: 'July 19', ev: 'Five Tool World Series', div: '15U', rec: '3-1' },
    { y: 2022, d: 'June 23', ev: 'Five Tool Texas A&M / SHSU State Championships', div: '16U', rec: '5-0' },
    { y: 2022, d: 'June 23', ev: 'Five Tool East Texas College Series', div: '15U', rec: '4-0' },
    { y: 2022, d: 'June 23', ev: 'Five Tool East Texas College Series', div: '17U', rec: '4-1-1' },
    { y: 2022, d: 'June 9', ev: 'Five Tool South Texas Hill Country Classic', div: '16U', rec: '4-1' },
    { y: 2022, d: 'June 9', ev: 'Five Tool Texas SHSU', div: '17U / 18U', rec: '3-1' }
  ],

  /* SAMPLE spring schedule. Dates and events are made up to show the page. The season window is the club's own. */
  schedule: [
    { date: '2027-02-16', what: 'Spring season opens', where: 'First practices, all 8U to 14U teams', kind: 'club', real: true },
    { date: '2027-02-27', end: '2027-02-28', what: 'Opening weekend tournament', where: 'Waco, TX', who: '8U to 14U', sanction: 'USSSA' },
    { date: '2027-03-13', end: '2027-03-14', what: 'Heart of Texas weekend', where: 'Waco, TX', who: '8U to 12U', sanction: 'NCS' },
    { date: '2027-03-27', end: '2027-03-28', what: 'Austin area tournament', where: 'Round Rock, TX', who: '11U to 14U', sanction: 'Perfect Game' },
    { date: '2027-04-10', end: '2027-04-11', what: 'Central Texas tournament', where: 'Temple, TX', who: '8U to 14U', sanction: 'USSSA' },
    { date: '2027-04-24', end: '2027-04-25', what: 'DFW weekend', where: 'Dallas, TX', who: 'AAA and Majors teams', sanction: 'Texas Premier' },
    { date: '2027-05-08', end: '2027-05-09', what: 'Home weekend', where: 'Waco, TX', who: '8U to 14U', sanction: 'Small Town Select' },
    { date: '2027-05-22', end: '2027-05-23', what: 'High school summer season opens', where: 'Central Texas', who: '15U to 18U', sanction: 'VTool' },
    { date: '2027-06-05', end: '2027-06-06', what: 'State weekend', where: 'Houston, TX', who: 'AAA and Majors teams', sanction: 'USSSA' },
    { date: '2027-06-12', end: '2027-06-13', what: 'Spring season finale', where: 'Waco, TX', who: '8U to 14U', sanction: 'Perfect Game' }
  ],

  /* Real tryout dates from the club's Facebook page (read Dec 24, 2026). Youth age blocks and times are from the club's June 28, 2025 tryout. */
  tryouts: {
    season: '2027',
    hs: { label: 'Sunday, January 10, 2027', time: '1:00 PM', place: 'McLennan Community College', addr: '1400 College Drive, Waco', map: 'https://www.google.com/maps/search/?api=1&query=McLennan+Community+College+1400+College+Drive+Waco+TX' },
    youth: { held: 'December 5, 2026', makeup: 'December 12, 2026' },
    blocks: [['8U to 10U', '9:00 AM'], ['11U to 12U', '10:30 AM'], ['13U to 14U', '12:00 PM']]
  },

  staff: [
    { id: 'brewer', name: 'Billy Brewer', role: 'Founder, Director of Baseball Operations', note: 'Former MLB pitcher: Kansas City Royals, New York Yankees, Philadelphia Phillies. Pitching coordinator and lead college and MLB recruiting contact.', lead: true },
    { id: 'george', name: 'Mason George', role: 'Director of Player Development', note: 'MCC and UTSA catcher.', lead: true },
    { id: 'williams', name: 'Larry Williams', role: 'Coach', note: '20+ years of coaching.' },
    { id: 'vaughn', name: 'Mike Vaughn', role: 'Coach' },
    { id: 'marianos', name: 'Sam Marianos', role: 'Coach', note: 'Cedar Valley Jr College.' },
    { id: 'nichols', name: 'Mike Nichols', role: 'Coach' },
    { id: 'nye', name: 'Eric Nye', role: 'Coach' },
    { id: 'schulz', name: 'Ash Schulz', role: 'Coach' },
    { id: 'kainer', name: 'Matt Kainer', role: 'Coach', note: 'Sam Houston State University. 20+ years of coaching.' },
    { id: 'brown', name: 'Wes Brown', role: 'Coach', note: '20+ years coaching.' },
    { id: 'allee', name: 'Athen Allee', role: 'Assistant Coach' },
    { id: '', name: 'Chris Parkhill', role: 'Coach' },
    { id: '', name: 'Houston Hunt', role: 'Assistant Coach' }
  ],

  /* Approved instructors, exactly as the club lists them on its Training page. Lesson prices are SAMPLE. */
  instructors: [
    { id: 'brewer', name: 'Billy Brewer', phone: '(254) 315-3159', bio: 'Former MLB pitcher for the Kansas City Royals, New York Yankees and Philadelphia Phillies.', teaches: ['Pitching', 'Hitting', 'Defense'], photo: 'brewer' },
    { id: 'george', name: 'Mason George', phone: '(254) 644-2855', bio: 'MCC and UTSA. Catcher and middle infield.', teaches: ['Catching', 'Hitting', 'Infield'], photo: 'george' },
    { id: 'marianos', name: 'Sam Marianos', phone: '(817) 897-4934', bio: 'Cedar Valley Junior College. Catcher.', teaches: ['Catching', 'Hitting'], photo: 'marianos' },
    { id: 'brown', name: 'Wes Brown', phone: '(936) 222-5324', bio: '20 years coaching for multiple organizations. Has worked with some of the best National Team coaches in the country.', teaches: ['Youth Fundamentals', 'Hitting', 'Infield'], photo: 'brown' },
    { id: 'bosson', name: 'Kevin Bosson', phone: '(909) 753-7696', bio: 'Cal Poly Pomona. Professional in Australia and France.', teaches: ['Pitching'] },
    { id: 'kox', name: 'Adrian Kox', phone: '(210) 296-8628', bio: 'Speed and agility training for athletes.', teaches: ['Speed and Agility'] },
    { id: 'clark', name: 'Tripp Clark', phone: '(254) 722-8782', bio: 'Angelo State University. All American catcher. MLB Draft League.', teaches: ['Catching', 'Hitting'] }
  ],
  packs: [{ id: 'one', label: 'Single lesson', n: 1, price: 60 }, { id: 'four', label: '4 lesson pack', n: 4, price: 220 }, { id: 'eight', label: '8 lesson pack', n: 8, price: 400 }],
  drills: [
    ['Throwing', 'Stretching and Throwing Warm Up', 'stretching-and-throwing-warm-up'], ['Throwing', 'Throwing Mechanics', 'throwing-mechanics'],
    ['Infield', 'Infield Skills', 'infield-skills'], ['Infield', 'Infield Training', 'infield-training'],
    ['Catcher', 'Blocking Drills', 'blocking-drills'], ['Catcher', 'Catchers Footwork', 'catchers-footwork'],
    ['Outfield', 'Basic Cutoffs', 'basic-cutoffs'], ['Outfield', 'Outfield Training Drills', 'outfield-training-drills'],
    ['Hitting', 'Hitting Mechanics Simplified', 'hitting-mechanics-simplified']
  ],

  steps: [
    ['Preparation', 'Receiving the necessary information about the exciting yet intimidating recruiting process.'],
    ['Instruction', 'Qualified coaches providing MLB instruction.'],
    ['Marketing', 'A targeted marketing approach including communication, player videos and evaluation camps.'],
    ['Exposure', 'Participation in Premier Baseball, VTool and PG to provide unmatched college and professional exposure.'],
    ['Guidance', 'Recruiting resources for continued guidance.'],
    ['Networking', 'Access to hundreds of college coaches, professional scouts and agents.']
  ],
  actions: [
    ['Choose MLB proven instruction', 'Carefully consider the baseball instruction provided to your son. Make sure your coach is teaching MLB proven fundamentals.'],
    ['Perfect practice makes perfect', 'Obtaining an athletic scholarship is extremely competitive. Know the metrics college coaches are looking for.'],
    ['Play against the best', 'If you are committed to playing college baseball, play against future college players in VTool, Premier Baseball and PG.'],
    ['Hustle', 'Play hard, be a leader and play with passion. It takes no talent to hustle. You are one game away from a scholarship.'],
    ['Learn multiple positions', 'Learn to play more than one position so you become invaluable to a team.'],
    ['Start the recruiting process early', 'Start contacting coaches and attending camps during your freshman season.'],
    ['Focus on academic excellence', 'A stellar academic background is a huge advantage in the recruiting process.'],
    ['Research potential colleges', 'Talk with former Storm players and parents. Visit potential college campuses.'],
    ['Market yourself', 'Attend college camps, complete online questionnaires, and email coaches with stats and accolades.'],
    ['Evaluations', 'Take advantage of college and professional camp evaluations to strengthen areas of development.'],
    ['Make a list of desired colleges', 'Base it on location, curriculum, coaching philosophy and a realistic view of your baseball talent.'],
    ['Know college deadlines', 'Applying to schools and receiving a scholarship are two separate processes. Register with the NCAA and NAIA Eligibility Centers.']
  ],
  levels: [
    ['NCAA Division I', 'Slightly over 300 schools', '34 scholarships as of 2024, out of a 40 man roster'],
    ['NCAA Division II', '250 schools', '9 scholarships per program, full or partial. No roster cap'],
    ['NCAA Division III', '365 schools', 'No athletic scholarships. Many players receive financial aid or academic scholarships'],
    ['NAIA', '185+ schools', '12 athletic scholarships, full or partial'],
    ['NJCAA Division I', '219 teams', '24 scholarships, many full rides'],
    ['NJCAA Division II', '118 schools', '24 scholarships covering tuition, fees and books'],
    ['NJCAA Division III', '99 schools', 'No athletic scholarships']
  ],

  traits: [['Talent', 'Overall baseball ability'], ['Positive Attitude', 'A positive approach to the game'], ['Leader', 'Makes players around him better'], ['Mental Toughness', 'Mentally tough competitor who enjoys a challenge'], ['Hustle', 'It takes no talent to hustle'], ['Coachable', 'Player will take instruction'], ['Passion', 'A passion to be at the ballpark whether practicing or playing the game'], ['Dedication', 'Of both player and parents'], ['Commitment', 'To themselves, their teammates and the Storm program']],

  faq: [
    ['How long are the playing seasons?', 'The Waco Storm plays multiple seasons per year and there are teams from 8U to 18U.<br><b>8U to 14U, Spring:</b> starts the Tuesday after Valentines Day and generally runs until mid June.<br><b>8U to 14U, Fall:</b> runs from September through October and occasionally into the first week of November.<br><b>15U to 18U, Summer:</b> starts roughly the 3rd week of May and runs through July.'],
    ['What are the dues for the Storm?', 'Dues vary from season to season and depend on the team\'s level of play. In the Spring Season players have the option to support the Storm Foundation Dinner by selling tickets, which can offset some or all of the player\'s seasonal dues.'],
    ['What sanctions does the Storm play in?', 'Perfect Game, USSSA, NCS, Texas Premier, VTool and Small Town Select.'],
    ['How far does the Storm travel to play?', '<b>AA teams</b> stay as local as possible for about 60% of the Spring tournaments and generally stay within 150 miles of Waco, not past Dallas or Austin.<br><b>AAA teams</b> stay local for about 40% of the Spring tournaments and may travel as far as Houston, Central Oklahoma or Louisiana.<br><b>Majors (State / National) teams</b> play as little as 10% of their Spring tournaments locally and travel as far as needed to find the best events to build a national rank.'],
    ['How many tournaments do Storm teams play each season?', '<b>Spring, AA teams:</b> between 8 and 10 tournaments depending on weather.<br><b>Spring, AAA teams:</b> 8 tournaments minimum and up to 10.<br><b>Spring, AAA / Majors (State / National):</b> 8 high quality tournaments.<br><b>Fall:</b> all teams play 4 tournaments.'],
    ['How often do teams practice?', 'Storm players get 2 to 3 practices a week. Practices include team strategies with individual offensive and defensive instruction. Optional workouts are offered during the season for players who want more.'],
    ['Does every player have to try out?', 'Yes. All players are required to try out to make a Waco Storm team.']
  ],

  news: [
    { id: 'hs-tryouts', date: 'January 10, 2027', title: 'High school tryouts are January 10 at MCC', photo: 'p01', real: true,
      body: ['High school tryouts are Sunday, January 10, 2027 at 1:00 PM at McLennan Community College, 1400 College Drive, Waco.', 'From the club\'s Facebook page.'], link: ['tryouts.html', 'Tryout details'] },
    { id: 'letter', date: 'From the founder', title: 'A note to Storm parents from Billy Brewer', photo: 'p33', real: true,
      body: ['As we continue our season, we are preparing to field competitive teams from 8U to 18U across all levels: AA, AAA, and Majors. Our goal is to build strong teams capable of competing at State and National levels.', 'Thank you for trusting us with your son\'s development. Whether he is just starting select baseball or is a seasoned player, we have a place for him. Our mission is to support players at all levels with a strong, team first environment.', 'Our coaching staff consists of experienced coaches who have played or coached at the collegiate level or higher. Their focus is on providing solid instruction, game knowledge, and player development.'], sign: 'Billy Brewer, Retired MLB Pitcher, Founder, Waco Storm Baseball Club' },
    { id: 'utd', date: 'July 2026', title: 'High school group goes 3-1 at the UT Dallas Summer Bash', photo: 'p19', real: true,
      body: ['The Storm 2027 / 2028 team went 3-1 at the Five Tool Texas UT Dallas Summer Bash, played July 10, 2026 in the 17U / 18U division.', 'Result as listed on the team\'s public Five Tool page.'] },
    { id: 'foundation', date: 'Storm Foundation', title: 'How the Foundation Dinner can offset your dues', photo: 'p03', real: true,
      body: ['The Storm Foundation is a registered 501c3 charity built to support the facility, infrastructure and equipment needs of the Waco Storm and its players. It also runs a player scholarship program for players who may need financial assistance to play select baseball.', 'In the Spring Season players have the option to sell tickets to the Storm Foundation Dinner, which can offset some or all of the player\'s seasonal dues.'], link: ['foundation.html', 'About the Storm Foundation'] }
  ],

  /* photos that live outside img/photos */
  src: { champs26: 'img/fb/team-five-tool-champions-2026' },
  gallery: ['champs26', 'p01', 'p04', 'p05', 'p07', 'p08', 'p09', 'p03', 'p06', 'p13', 'p17', 'p10', 'p18', 'p19', 'p14', 'p21', 'p22', 'p12', 'p15', 'p20', 'p16', 'p11', 'p26', 'p23', 'p30', 'p31', 'p32', 'p02', 'p33'],
  dims: { champs26: [1068, 370], p01: [1600, 1067], p02: [1067, 1600], p03: [1600, 1068], p04: [1600, 993], p05: [1600, 1138], p06: [1600, 1068], p07: [1600, 1068], p08: [1600, 1068], p09: [1600, 1068], p10: [1600, 1068], p11: [1600, 1067], p12: [1600, 568], p13: [1600, 694], p14: [1600, 1067], p15: [1600, 1067], p16: [1067, 1600], p17: [1600, 1067], p18: [1600, 1067], p19: [1600, 1088], p20: [1067, 1600], p21: [1600, 1068], p22: [1600, 1068], p23: [1600, 1067], p26: [1067, 1600], p30: [1600, 1068], p31: [1068, 1600], p32: [1068, 1600], p33: [1124, 1600] },
  alt: { champs26: 'Waco Storm high school team behind a Five Tool Baseball Champions 2026 banner', p01: 'Storm high school players throwing before a game', p02: 'Storm high school players throwing before a game', p03: 'Storm players and coaches meet on the mound', p04: 'Three Storm players running off the field', p05: 'Storm hitter swinging at sunset', p06: 'Storm hitter at the plate at dusk', p07: 'Storm pitcher throwing under the lights', p08: 'Storm infielder flipping the ball at night', p09: 'Storm catcher reaching for a throw', p10: 'Storm players in a throwing drill', p11: 'Coach hitting fungo', p12: 'Storm player throwing across the infield', p13: 'Storm pitcher delivering from the mound', p14: 'Storm pitcher on the mound at night', p15: 'Storm pitcher in his leg kick', p16: 'Storm pitcher in his windup', p17: 'Storm pitcher at night', p18: 'Storm pitcher following through under the lights', p19: 'Storm runner coming home', p20: 'Storm hitter in the cage', p21: 'Batting cage work at sunset', p22: 'Storm infielder throwing, black and white', p23: 'Storm infielder fielding a ground ball', p26: 'Storm infielder throwing on the run', p30: 'Storm player on the bag', p31: 'Storm player throwing', p32: 'Coach working with an infielder', p33: 'Coach and player at practice' }
};
