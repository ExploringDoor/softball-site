/* Living Legends Baseball Club sample site: all content lives here.
   REAL = taken from the club's own site (livinglegendsbaseball.com) or from public Perfect Game and Five Tool team pages, read Dec 24, 2026.
   SAMPLE = made up to show a feature, and marked Sample on the page. */
window.LLBC = {
  club: {
    name: 'Living Legends Baseball Club', short: 'Living Legends',
    city: 'Santa Clara, California',
    tagline: 'Play Like a Legend, Live Like a Legend!',
    director: 'Jim Greco', directorRole: 'Program Founder and Director',
    phone: '(408) 390-0537', tel: '4083900537',
    email: 'coachjim@livinglegendsbaseball.com', info: 'info@livinglegendsbaseball.com',
    addr1: '1290 Pomeroy Ave.', addr2: 'Santa Clara, CA 95051',
    realSite: 'https://www.livinglegendsbaseball.com/',
    instagram: 'https://www.instagram.com/livinglegendsbaseballclub/',
    facebook: 'https://www.facebook.com/Living-Legends-Baseball-Club-428496127321775/',
    welcome: 'Living Legends Baseball Club was created to offer a tougher brand of playing baseball where mental and physical toughness and a never quit attitude is needed to succeed. We provide our players the opportunity to compete at the highest levels of youth baseball in a fun and positive, family-friendly atmosphere where they can continue their development while playing the sport they love!',
    welcome2: 'Commitment, desire, hustle, heart, and accepting any challenge are all things our players must have!',
    invite: 'Players in our program are selected by invite only as we focus on putting high quality players on the field who have the passion and will to learn and play the game at the highest levels.'
  },

  /* REAL numbers. Sources are printed next to each on the page. */
  numbers: [
    { n: '63', label: 'Championships won', src: 'Club count on its Championships page, updated Sep 16, 2019' },
    { n: '119', label: 'Championship games played', src: 'Club count on its Championships page, updated Sep 16, 2019' },
    { n: '93', label: 'Perfect Game top three finishes', src: '15 titles, 27 runner up, 51 third place. Perfect Game organization page, Dec 2026' },
    { n: '14', label: 'Teams, 10U to 18U', src: 'Registered with Perfect Game for the 2025-26 season' }
  ],

  /* REAL: About page */
  about: {
    lead: 'The Living Legends Baseball Club focuses on consistent hard work and striving to become a better ball player and person.',
    philosophy: [
      'We instill discipline, teamwork, sportsmanship, honesty, and integrity',
      'We believe in pushing each other to be better, picking each other up when we are down, and to always believe in yourself while giving your all',
      'We focus on team baseball where everyone is expected to contribute, not to be selfish, and to think about the team first',
      'We teach our players to respect and understand the game, and to never give up on anything until the umpire yells "Ball Game!"'
    ],
    body: [
      'To ensure that everyone is given the chance to succeed, all of our players receive equal coaching and training opportunities and are taught to play multiple positions to help strengthen team depth. Our overall objective is to produce a player with the ability to understand and thrive in any baseball situation they come across in their future.',
      'We have created a family-friendly environment where our parents are just as important as our players. In addition to being supportive fans and cheering on the players, we also expect our parents to respect and support the coaching staff and the decisions they make. We encourage an open line of communication between coaches and parents at appropriate times usually before or after an event. We offer player evaluations which are shared with the players and parents when needed. It\'s important that all players and parents set reasonable goals that the player must agree to and be held accountable for.',
      'We believe that character is revealed in times of adversity. By putting these young baseball players in extremely competitive situations, we help them develop the skills needed to succeed not only on the baseball field but in life.'
    ],
    goals: [
      'Provide each player the opportunity to learn, develop, and improve their baseball skills on a regular basis',
      'Provide each player an atmosphere that encourages mental, social, and emotional maturity',
      'Offer individual, team and group instruction by top local coaches and instructors',
      'Develop and field successful teams at all levels',
      'Prepare players for high school and college advancement'
    ]
  },

  /* REAL: coaching staff exactly as listed on the club's About page. Each photo sits in the same block as the name on that page. */
  coaches: [
    { id: 'greco', name: 'Jim Greco', role: 'Program Founder and Director', lines: ['Head Coach at Wilcox High School JV Baseball, 2019 to current', 'Head Coach at Homestead High School JV Baseball, 2015 to 2018'], bio: 'Coach Jim is the founder of the Living Legends program and Manager of multiple teams in the program. Coach Jim has over 30 years of playing experience and over 15 years of coaching and training youth and adult baseball athletes. As a player, he learned to play every position to not only ensure a spot in the lineup and help any team\'s needs but to increase his overall knowledge of how to play the game from different perspectives. Coach Jim was taught to always play hard, hustle, and to be a team first player. All of which he strives to pass on to the players he coaches today.' },
    { id: 'bouldt', name: 'George Bouldt', role: 'Program Co-Founder, Youth Division Manager', lines: [], bio: 'Coach George has over 15 years of playing and coaching experience, and together with Coach Jim, has won multiple championships at all levels of Little League and travel baseball. With an emphasis on positivity, competitiveness, and having a never quit attitude, Coach George strives to bring the best out of each player by providing them an environment to succeed through hard work.' },
    { id: 'currier', name: 'Curtis Currier', role: 'Catching and Hitting Instructor', lines: ['Head Coach at Homestead High School JV Baseball'], bio: 'Coach Curtis brings over 15 years of playing and coaching experience to the Living Legends program. He graduated from Homestead High School where he lettered in baseball, serving primarily as a catcher for 4 years in the program. Curtis has shaped his coaching philosophy around positivity, fundamentals, and building confidence in players. Coach Curtis is also a private and group instructor for catchers in the Living Legends program and outside of the program.' },
    { id: 'maloney', name: 'Craig Maloney', role: '18U Black Manager', lines: [], bio: 'Coach Craig has been coaching travel baseball for the past 11 years and has managed both youth baseball and softball teams. As a respected coach at Serra Little League and throughout the District, Coach Craig was known for consistently building dominating teams that would play team first baseball and always compete at a high level.' },
    { id: 'cardenas', name: 'Luis Cardenas', role: '13U White Assistant Coach', lines: [], nophoto: true, bio: 'Coach Luis brings over 25 years of playing and coaching experience to the Living Legends Baseball Club. His primary position is catcher, and going all out while having fun has been the cornerstone of his success. He attended Silver Creek High School, where he lettered in Baseball and earned the Defensive Player of the Year Award in his Senior Year. Coach Luis is a private instructor for catchers.' },
    { id: 'say', name: 'Fran Say', role: '12U Gray Assistant Coach', lines: [], bio: 'Coach Fran\'s love of baseball began at an early age. Born and raised in San Francisco, Coach Fran played recreational and competitive baseball and softball throughout her youth, including softball at the junior college level. The Living Legends program is proud to have one of the very few female coaches in travel baseball out on the field competing and winning Championships.' },
    { id: 'aldor', name: 'Arnold Aldor', role: '16U White Assistant Coach', lines: [], bio: 'Coach Arnold has been involved with youth baseball for over 5 years and has coached several winning teams at Briarwood Little League, including a District 44 TOC Championship in the Minors division. Coach Arnold brings a fun attitude that the kids love while teaching them about hard work and discipline.' },
    { id: 'meneses', name: 'Anthony Meneses', role: '16U White Assistant Coach', lines: [], bio: 'Coach Anthony has been coaching youth baseball for over 6 years including Little League and All Stars. He instills teamwork, communication, a positive attitude, and respect among his players.' },
    { id: 'rescate', name: 'Sonny Rescate', role: '16U White Assistant Coach', lines: [], bio: 'Coach Sonny has over 10 years of combined baseball playing and coaching experience. Coach Sonny has a passion for teaching kids discipline, sportsmanship, and teamwork through baseball and thrives in a competitive environment while remaining calm under pressure.' },
    { id: 'mitchell', name: 'Jermaine Mitchell', role: '16U Gray Manager', lines: ['Assistant Coach, Wilcox High School JV Baseball'], bio: 'Coach Jermaine has over 30 years of combined playing and coaching experience and an unbridled passion for the game of baseball. He specializes in developing pitching and all areas of fielding. Read, react and recover, both physically and mentally, are key components of his coaching method.' },
    { id: 'bobick', name: 'Mike Bobick', role: '14U White Assistant Coach', lines: [], bio: 'Coach Mike has been actively involved with coaching and organizing youth baseball for over 8 years in the South Bay. He also serves on the board of Sunnyvale Metro Little League as a player agent and has coached one or more teams each spring at levels ranging from T-ball to Majors to All Stars.' },
    { id: 'guarnera', name: 'Joe Guarnera', role: '13U White and 12U Gray Manager, Strength and Conditioning Coach', lines: ['Head Coach, Leigh High School JV Baseball'], bio: 'Coach Joe has over 30 years of baseball experience coaching teams at various levels from Little League to 16-18U and playing through high school into adulthood. Coach Joe is well versed in the Health and Fitness field and brings that knowledge into his coaching to give each player an edge on becoming an elite athlete.' },
    { id: 'martinez', name: 'Pedro Martinez', role: '13U White and 12U Gray Assistant Coach', lines: ['Assistant Coach, Santa Clara High School Varsity Baseball'], bio: 'Coach Pedro brings over 25 years of playing and coaching experience to the Living Legends program. He graduated from Wilcox High School. During his time there, he played all 4 years of baseball, which included outfield on the 2004 CCS championship team.' },
    { id: 'clay', name: 'Ryan Clay', role: 'Assistant Coach', lines: [], bio: 'Coach Ryan Clay was a multi sport athlete playing collegiate baseball and soccer at De Anza College and Huston-Tillotson University (Texas). He was also a Spring Training invitee for the San Diego Padres organization.' },
    { id: 'parsons', name: 'Shane Parsons', role: 'Lead Hitting Instructor', lines: [], bio: 'Shane Parsons grew up in Palo Alto, attending Palo Alto High School where he lettered in football and baseball. His career in baseball continued at Canada College and two years later he transferred to Menlo College, where he batted over .400. Shane was named to the 2010 NCAA Division III All-Independent Team. Shane is the Lead Hitting instructor for the entire Living Legends program.' },
    { id: 'hall', name: 'Cory Hall', role: 'Lead Pitching Instructor', lines: [], bio: 'Cory Hall grew up in Regina, Saskatchewan, and in 2005 was selected to play on the Canadian Jr. National Team (18U). In 2006 Team Canada won the bronze medal at the World Junior Championships in Cuba where Cory was the winning pitcher in the game. He attended Santa Clara University for three seasons and was a 2011 First Team All West Coast Conference selection, then signed and played for three years in the Kansas City Royals Minor League organization.' },
    { id: 'garcia', name: 'Nate Garcia', role: 'Pitching Instructor', lines: [], bio: 'Nate Garcia graduated from Bellarmine College Prep in 2006 then attended Santa Clara University. After college, Nate played professionally for the Fargo-Moorhead RedHawks and spent four years in the Tampa Bay Rays organization.' }
  ],

  /* REAL: teams as registered on Perfect Game (organization 65399). Rosters are the public PG rosters; 14U and under show first name and last initial only.
     Only .500 or better records and top finishes are shown. */
  seasons: [
    { id: 's27', name: '2026-27', note: 'Registered with Perfect Game so far this winter. Head coach listed for each: Jim Greco.' },
    { id: 's26', name: '2025-26', note: 'The 14 teams registered with Perfect Game for the 2025-26 season. Head coach listed for each: Jim Greco.' }
  ],
  teams: [
    { id: '18u', season: 's27', name: '18U', age: '18U', hs: true, record: '2-1', recordNote: 'Perfect Game, fall 2026',
      blurb: 'The oldest Living Legends group, built around the class of 2027. Plays Perfect Game and Five Tool events up and down California.',
      highlights: ['Went 3-0 at the Five Tool California Los Angeles Classic, October 2026', 'Went 5-0 at the Five Tool NorCal Sacramento Show, July 2026', 'Won its pool 2-0 and reached the semifinals of the PG San Diego September Showdown, September 2026', 'Five players named all-tournament at the PG San Diego September Showdown', 'Five Tool record across all seasons: 14-13-1'],
      next: 'PG 18U West MLK Championship, Mesa, Arizona, January 15 to 18, 2027',
      roster: [['7', 'Daniel Alfaro', 'C', 2028], ['5', 'Ryan Cabildo', 'SS', 2027], ['17', 'Wes Calhoun', 'OF', 2027], ['9', 'Hayden Griep', 'OF', 2027], ['21', 'Tyler Huff', 'LHP', 2027], ['25', 'Shaurya Jain', 'RHP', 2027], ['24', 'Preston Jetson', 'OF', 2027], ['8', 'Eliah Laureles', 'LHP', 2027], ['6', 'Samuel Martinez', 'SS', 2027], ['28', 'Joseph Murai', '3B', 2027], ['17', 'Shota Oyama', 'RHP', 2027], ['25', 'Mateo Perez', 'OF', 2027], ['7', 'Julian Valadez', 'RHP', 2027], ['2', 'Jacob Vasquez', 'SS', 2027], ['22', 'Jeremy Wang', 'LHP', 2027]],
      rosterNote: 'Roster as listed on Perfect Game for 2026-27. Numbers from the public Five Tool roster.' },
    { id: '17u-black', season: 's27', name: '17U Black', age: '17U', hs: true, next: 'PG 17U West MLK Championship, Mesa, Arizona, January 15 to 18, 2027', blurb: 'New on the Perfect Game list for 2026-27. First event is the West MLK Championship in Mesa.' },
    { id: '15u-gray-27', season: 's27', name: '15U Gray', age: '15U', hs: true, next: 'PG 15U West MLK Championship, Mesa, Arizona, January 15 to 18, 2027', blurb: 'Back on the Perfect Game list for 2026-27 and headed to the West MLK Championship in Mesa.' },

    { id: '18u-white', season: 's26', name: '18U White', age: '18U', hs: true, record: '4-3', recordNote: 'Perfect Game, 2025-26',
      highlights: ['Preston Jetson and Shaurya Jain named all-tournament at the 2026 18U PG West MLK Championship in Mesa'],
      roster: [['', 'Ryan Cabildo', 'SS', 2027], ['', 'Hayden Griep', 'OF', 2027], ['', 'Tyler Huff', 'LHP', 2027], ['', 'Shaurya Jain', 'RHP', 2027], ['', 'Preston Jetson', 'OF', 2027], ['', 'Samuel Martinez', 'SS', 2027], ['', 'Joseph Murai', '3B', 2027], ['', 'Shota Oyama', 'RHP', 2027], ['', 'Mateo Perez', 'OF', 2027], ['', 'Jordan Slate', 'C', 2026], ['', 'Julian Valadez', 'RHP', 2027], ['', 'Jacob Vasquez', 'SS', 2027], ['', 'Jeremy Wang', 'LHP', 2027]] },
    { id: '18u-black', season: 's26', name: '18U Black', age: '18U', hs: true,
      highlights: ['Played the 2025 Back 2 School Bash and The Luau at Twin Creeks in Sunnyvale'],
      roster: [['', 'Ethan Brown', 'C', 2027], ['', 'Ryan Cabildo', 'SS', 2027], ['', 'Keisuke Fukunishi', '2B', 2027], ['', 'Tyler Huff', 'LHP', 2027], ['', 'Shaurya Jain', 'RHP', 2027], ['', 'Preston Jetson', 'OF', 2027], ['', 'Eliah Laureles', 'LHP', 2027], ['', 'Samuel Martinez', 'SS', 2027], ['', 'Joseph Murai', '3B', 2027], ['', 'Shota Oyama', 'RHP', 2027], ['', 'Mateo Perez', 'OF', 2027], ['', 'Jackson Raines', '2B', 2026], ['', 'Riley Rhoades', '2B', 2026], ['', 'Nathaniel Sanchez', 'LHP', 2026], ['', 'Kishan Shah', '1B', 2026], ['', 'Jordan Slate', 'C', 2026], ['', 'Brandon Stewart', 'SS', 2026], ['', 'Julian Valadez', 'RHP', 2027], ['', 'Andres Valdez', 'LHP', 2027], ['', 'Jacob Vasquez', 'SS', 2027], ['', 'Jeremy Wang', 'LHP', 2027]] },
    { id: '16u-white', season: 's26', name: '16U White', age: '16U', hs: true,
      highlights: ['Reached the semifinals of the 2025 16U The Luau in Sunnyvale', 'Jaxon Rose and Daniel Alfaro named all-tournament at the 2026 17U PG West MLK Championship', 'The year before (2024-25): 14-13-4, ranked 13th in the West region by Perfect Game, and reached the title game of the 2024 18U Fall Brawl'],
      roster: [['7', 'Daniel Alfaro', 'C', 2028], ['', 'Ethan Brown', 'C', 2027], ['4', 'Cole Carino', 'SS', 2028], ['13', 'Joshua Fraleigh', 'C', 2028], ['', 'Tyler Huff', 'LHP', 2027], ['13', 'Owen Partridge', 'C', null], ['', 'Jaxon Rose', '2B', 2027], ['14', 'Roman Sargis', 'OF', 2027], ['17', 'Vidwat Shekar', 'SS', 2028], ['33', 'Yusei Shimamura', 'RHP', 2028], ['', 'Aidan Tatla', 'RHP', 2028]] },
    { id: '16u-black', season: 's26', name: '16U Black', age: '16U', hs: true,
      roster: [['', 'Ryan Catuna', '2B', 2029], ['', 'Ezekiel Cervantes', '2B', 2029], ['', 'Max Hales-Tzoutzov', '3B', 2028], ['', 'Jayden Lutz', 'RHP', 2030], ['', 'Serafino Murphy', '1B', 2028], ['', 'Maximiliano Negrete', 'OF', 2028], ['', 'Ethan Panyanouvong', '1B', 2029], ['', 'Reef Smith', 'C', 2029], ['', 'Aidan Tatla', 'RHP', 2028], ['', 'Matthew Tolbert', 'SS', 2028], ['', 'Jake Wilson', 'OF', 2029]] },
    { id: '15u-gray', season: 's26', name: '15U Gray', age: '15U', hs: true, record: '2-0-1', recordNote: 'Perfect Game, 2025-26',
      highlights: ['Unbeaten at the 2025 15U Back 2 School Bash: won its pool 2-0 (10-0 over Tri-City Colts 15U, 5-2 over Brentwood Blast 2029) and tied its semifinal 2-2'],
      roster: [['7', 'Daniel Alfaro', 'C', 2028], ['4', 'Cole Carino', 'SS', 2028], ['24', 'Anthony Casarez', '3B', 2029], ['13', 'Diego Castro', 'SS', 2029], ['11', 'Jackson Coates', 'OF', 2027], ['6', 'Ian Denny', 'OF', 2029], ['32', 'Owen Ketterer', 'SS', 2028], ['13', 'Owen Partridge', 'C', null], ['2', 'Mateo Reyes', '2B', null], ['17', 'Vidwat Shekar', 'SS', 2028], ['22', 'Emerson Shuayto', 'MIF', 2029], ['14', 'Reef Smith', 'C', 2029], ['7', 'Vihit Talwar', '1B', 2030], ['17', 'Sean Tao', 'LHP', 2029], ['3', 'Davi Vieira', 'RHP', 2029], ['2', 'Jake Wilson', 'OF', 2029]] },
    { id: '14u-black', season: 's26', name: '14U Black', age: '14U', level: 'AAA', record: '4-3', recordNote: 'Perfect Game, 2025-26',
      highlights: ['Won its AAA quarterfinal and reached the Major semifinals of the 2025 14U Back 2 School Bash'],
      roster: [['', 'Quincy C.', 'SS', 2029], ['', 'Zachary E.', 'C', 2030], ['', 'Dominic F.', '1B', 2030], ['0', 'Gabe G.', '2B', 2030], ['', 'Nolan H.', 'OF', 2030], ['', 'Lukas K.', '1B', 2030], ['', 'Keiden K.', 'OF', 2030], ['', 'Maksim L.', '3B', 2030], ['', 'Brendan M.', 'C', 2030], ['', 'Jordan N.', 'SS', 2030], ['', 'Yi-No P.', '3B', 2030], ['', 'Kaisei S.', 'RHP', 2030], ['', 'Drake T.', 'SS', 2030], ['', 'Noa T.', 'SS', 2029], ['', 'Madison T.', '3B', 2029], ['', 'Naithik V.', 'OF', 2030]] },
    { id: '14u-white', season: 's26', name: '14U White', age: '14U', level: 'AA',
      highlights: ['Played up at the 2026 15U PG West MLK Championship in Mesa, where Diego C. and Emerson S. were named all-tournament'],
      roster: [['', 'Anthony C.', '3B', 2029], ['', 'Diego C.', 'SS', 2029], ['', 'Ian D.', 'OF', 2029], ['', 'Levi M.', 'C', 2030], ['', 'Jaxson M.', 'OF', 2029], ['', 'Mateo R.', '2B', 2030], ['', 'Ludo S.', 'C', 2029], ['', 'Emerson S.', 'MIF', 2029], ['', 'Sean T.', 'LHP', 2029], ['', 'Madison T.', '3B', 2029], ['', 'Naithik V.', 'OF', 2030]] },
    { id: '14u-gray', season: 's26', name: '14U Gray', age: '14U', level: 'AA' },
    { id: '13u-black', season: 's26', name: '13U Black', age: '13U', level: 'AA',
      highlights: ['Reached the AA Silver championship game at the 2025 13U The Luau'],
      roster: [['23', 'William A.', 'OF', 2031], ['21', 'Matthew B.', '3B', 2030], ['', 'Andres C.', '3B', 2030], ['', 'Connor D.', 'C', 2030], ['', 'Behrad M.', 'RHP', 2030], ['44', 'Rudra N.', 'RHP', 2030], ['', 'Landen P.', '1B', 2031], ['', 'Jameson P.', '3B', 2030], ['99', 'Damian W.', '2B', 2031]] },
    { id: '13u-white', season: 's26', name: '13U White', age: '13U', level: 'AA' },
    { id: '12u-white', season: 's26', name: '12U White', age: '12U', level: 'AA', record: '2-2', recordNote: 'Perfect Game, 2025-26',
      highlights: ['Runner up in the AA bracket of the 2025 12U Back 2 School Bash', 'The year before (2024-25): top three finishes at the 12U NCTB 42 Classic and the 12U Fathead Classic'],
      roster: [['', 'Robert B.', '2B', 2032], ['1', 'Jacob C.', 'LHP', 2031], ['', 'Mateo G.', 'OF', 2031], ['', 'Colton H.', 'RHP', 2033], ['', 'Santiago H.', '1B', 2031], ['', 'Arlo J.', '1B', 2032], ['', 'Omar N.', 'RHP', 2032], ['', 'Zach P.', '1B', 2031], ['10', 'Carlos R.', '1B', 2031], ['', 'Julian R.', 'C', 2032], ['', 'Viaan T.', 'RHP', 2031], ['', 'Harrison T.', '3B', 2031]] },
    { id: '12u-black', season: 's26', name: '12U Black', age: '12U', level: 'AA' },
    { id: '11u-white', season: 's26', name: '11U White', age: '11U', level: 'AA',
      roster: [['', 'Grant B.', '2B', 2034], ['', 'Connor C.', 'C', 2033], ['', 'Arlo J.', '1B', 2032], ['1', 'Declan K.', 'OF', 2032], ['', 'Rielly K.', '2B', 2033], ['', 'Ronwu L.', 'RHP', 2032], ['26', 'Matthew M.', 'LHP', 2032], ['17', 'Andrew R.', 'OF', 2033], ['', 'Moises S.', 'RHP', 2032]] },
    { id: '10u-white', season: 's26', name: '10U White', age: '10U', level: 'AA' }
  ],

  /* REAL: high school players as listed on the public Five Tool roster for Living Legends 18u and on Perfect Game rosters.
     Shown: number, name, class, position, bats/throws. Nothing else. Players whose class differs between the two sources are left off. */
  players: [
    ['00', 'Victor Cantrabtana', 2028, '1B', '3B', 'L/R'], ['2', 'Jacob Vasquez', 2027, 'SS', 'RHP', 'R/R'], ['4', 'Cole Carino', 2028, 'MIF', '3B', 'R/R'],
    ['5', 'Jordan Au', 2028, 'RHP', 'OF', 'L/R'], ['5', 'Ryan Cabildo', 2027, 'SS', 'RHP', 'R/R'], ['6', 'Samuel Martinez', 2027, '2B', 'SS', 'R/R'],
    ['6', 'Ian Denny', 2029, 'LHP', 'CF', 'L/L'], ['7', 'Daniel Alfaro', 2028, 'C', 'UTIL', 'R/R'], ['7', 'Julian Valadez', 2027, 'RHP', 'OF', 'R/R'],
    ['8', 'Eliah Laureles', 2027, 'LHP', '1B', 'R/L'], ['9', 'Hayden Griep', 2027, '1B', 'RHP', 'R/R'], ['13', 'Diego Castro', 2029, 'SS', '3B', 'R/R'],
    ['14', 'Ethan Brown', 2027, 'C', 'UTIL', 'R/R'], ['15', 'Mason Brooks', 2027, 'RHP', '3B', 'R/R'], ['17', 'Wes Calhoun', 2027, 'CF', '1B', 'L/R'],
    ['17', 'Sean Tao', 2029, 'LHP', '1B', 'L/L'], ['17', 'Shota Oyama', 2027, 'RHP', 'OF', 'R/R'], ['17', 'Vidwat Shekar', 2028, 'SS', 'RHP', 'R/R'],
    ['21', 'Tyler Huff', 2027, 'LHP', 'UTIL', 'L/L'], ['22', 'Emerson Shuayto', 2029, '2B', 'UTIL', 'R/R'], ['22', 'Jeremy Wang', 2027, 'LHP', '1B', 'L/L'],
    ['24', 'Anthony Casarez', 2029, '3B', '', ''], ['24', 'Keyan O\'Connell', 2028, '2B', '', 'R/R'], ['24', 'Jack Wheatonfox', 2028, '2B', 'SS', 'R/R'],
    ['24', 'Preston Jetson', 2027, 'MIF', 'OF', 'R/R'], ['25', 'Mateo Perez', 2027, 'CF', 'LHP', 'L/L'], ['25', 'Shaurya Jain', 2027, 'RHP', '3B', 'R/R'],
    ['27', 'Colby Kennedy', 2029, 'LHP', '1B', 'L/L'], ['28', 'Joseph Murai', 2027, 'C', '3B', 'R/R'], ['29', 'Aidan Tatla', 2028, 'RHP', 'OF', 'R/R'],
    ['75', 'Max Negrete', 2028, '1B', '3B', 'R/R'], ['77', 'Ludo Schloetter', 2029, 'C', '1B', 'L/R'], ['', 'Jaxon Rose', 2027, '2B', '', '']
  ],
  /* REAL: Perfect Game all-tournament selections */
  honors: {
    'Preston Jetson': ['2026 PG San Diego September Showdown (18U)', '2026 18U PG West MLK Championship', '2025 17U PG West MLK Championship'],
    'Shaurya Jain': ['2026 PG San Diego September Showdown (18U)', '2026 18U PG West MLK Championship', '2025 17U PG West MLK Championship'],
    'Julian Valadez': ['2025 17U PG West MLK Championship'],
    'Hayden Griep': ['2026 PG San Diego September Showdown (18U)'],
    'Joseph Murai': ['2026 PG San Diego September Showdown (18U)'],
    'Eliah Laureles': ['2026 PG San Diego September Showdown (18U)'],
    'Daniel Alfaro': ['2026 17U PG West MLK Championship'],
    'Jaxon Rose': ['2026 17U PG West MLK Championship'],
    'Diego Castro': ['2026 15U PG West MLK Championship'],
    'Emerson Shuayto': ['2026 15U PG West MLK Championship']
  },

  /* REAL: college commitments listed for Living Legends players on Perfect Game (organization page) and Five Tool (18u roster). */
  alumni: [
    { name: 'Kai MacQuiddy', college: 'Amherst College', level: 'NCAA Division III', cls: 2025, pos: 'RHP', note: 'On the 2026 Amherst baseball roster as a freshman.', src: 'Perfect Game, Amherst Athletics' },
    { name: 'Dylan Jackson', college: 'Ottawa University', level: 'NAIA', cls: 2026, pos: 'SS', src: 'Perfect Game' },
    { name: 'Dylan Rahbar', college: 'City College of San Francisco', level: 'Junior college', cls: 2026, pos: 'C', src: 'Perfect Game' },
    { name: 'Jordan Slate', college: 'De Anza College', level: 'Junior college', cls: 2026, pos: 'C', src: 'Perfect Game' },
    { name: 'Brandon Stewart', college: 'Modesto Junior College', level: 'Junior college', cls: 2026, pos: 'SS', src: 'Five Tool' }
  ],
  hallOfFame: [{ name: 'Fuma Kera', no: '1' }, { name: 'Brad McWilliams', no: '15' }],

  /* REAL: the club's own championship lists (its 2017, 2018 and Spring 2019 pages), word for word apart from layout. */
  titles: [
    { year: 'Spring 2019', groups: [
      { age: '18U', rows: [['1st', 'NCTB State Championships', 'Justin Vose'], ['Runner up', 'Moonshot Classic', '']] },
      { age: '14U', rows: [['1st', 'Last Chance Showdown', 'Justin Aldor'], ['Runner up', 'Summer Splash', '']] },
      { age: '13U', rows: [['1st', 'July Jamboree', 'Jon Ringer'], ['Runner up', 'Touch Em All', 'Patrick Sanchez']] },
      { age: '12U', rows: [['1st', 'Get Ready to Rumble NIT', 'Daniel Glaser']] },
      { age: '11U', rows: [['Runner up', 'Get Ready to Rumble NIT', '']] },
      { age: '10U', rows: [['1st', 'BaseBrawl', 'Sammy Martinez']] } ] },
    { year: '2018', groups: [
      { age: '18U', rows: [['1st', 'Polar Bear Classic', 'Curran Ozawa Burns'], ['Runner up', 'Scarecrow Classic', ''], ['Runner up', 'Summer Sizzler', ''], ['Runner up', 'Summer Splash', '']] },
      { age: '16U', rows: [['1st', 'PGBA Turkey Bowl', 'Brad McWilliams'], ['1st', 'Halloween Bash', 'Mikey Marx'], ['1st', 'September to Remember', 'Gilbert Murillo'], ['1st', 'Summer Daze', 'Tevis Payne'], ['1st', 'The Luau', 'Brad McWilliams'], ['Runner up', 'Fall Brawl', 'Justin Emgushov'], ['Runner up', 'Moonshot Classic', '']] },
      { age: '14U', rows: [['1st', 'Scarecrow Classic', 'AJ Meneses'], ['1st', 'Mardi Gras Classic', 'Kevin Chen'], ['1st', 'Triple Threat', 'Yuri Peneff'], ['Runner up', 'Christmas Classic', ''], ['Runner up', 'Fall Brawl', ''], ['Runner up', 'Ultimate Labor Day', 'AJ Meneses'], ['Runner up', 'Summer Daze', '']] },
      { age: '13U', rows: [['1st', 'March Mayhem', 'Eugene Jew'], ['1st', 'Father\'s Day Classic', 'Kailash Menon'], ['1st', 'Santa Clara Pony Championship', 'Sean Rescate'], ['Runner up', 'Finals Weekend', '']] },
      { age: '12U', rows: [['1st', 'Strike Out Cancer', 'Sage Romero'], ['Runner up', 'Halloween Scream', '']] },
      { age: '11U', rows: [['1st', 'Fall State Championship', 'AJ Fowler'], ['1st', 'Basebrawl', 'Entire 11U team'], ['Runner up', 'Halloween Havoc', 'Ren Ohara']] },
      { age: '10U', rows: [['1st', 'Lazerz', 'Timmy Fuhrmeister'], ['1st', 'Slugfest', 'Moises De Anda Torres'], ['1st', 'Line Drives', 'Sammy Martinez'], ['1st', 'Gold Glove', 'Felix Chang and Hilbert Chen'], ['Runner up', 'Strike Out Cancer', 'Hilbert Chen']] } ] },
    { year: '2017', groups: [
      { age: '18U', rows: [['2nd', 'Ultimate Labor Day', 'Sean Cheng']] },
      { age: '16U', rows: [['2nd', 'September to Remember', 'Aaron Jew']] },
      { age: '14U', rows: [['1st', 'NCTB', 'Justin Emgushov'], ['1st', 'Fall State Championship', 'Ethan Taylor'], ['1st', 'Last Chance Showdown', 'Bobby Rivera'], ['1st', 'Spring Slugfest (Silver Division)', ''], ['2nd', 'Ultimate Labor Day', 'Ian Kimura']] },
      { age: '13U', rows: [['1st', 'Fathead', 'Sean Rescate and Eric Honer'], ['1st', 'Back to School', 'Josh Willis'], ['2nd', 'Big Timer', ''], ['2nd', 'Fall State Championship', 'Alan Ramirez'], ['2nd', 'Ultimate Labor Day', 'Sean Rescate']] },
      { age: '12U', rows: [['2nd', 'The Rodeo', 'Brandon Yun'], ['2nd', 'Harvest Classic', 'Kevin Gong'], ['2nd', 'The Luau', 'Noah Pang']] },
      { age: '11U', rows: [['1st', 'Big Timer', 'Kyle Kimura and Aditya Jain']] },
      { age: '10U', rows: [['1st', 'Edge of Darkness', 'Jordan Ortiz'], ['1st', 'Going Yard', 'Mateo Escobedo'], ['1st', 'Big Timer', 'Felix Chang and Sean Kimura'], ['2nd', 'All-American', 'Andrew Sun']] } ] }
  ],
  /* REAL: recent top three finishes listed on the club's Perfect Game organization page (the page lists 15; these ten were readable). */
  pgFinishes: [
    ['2025 12U NCTB 42 Classic (AA)', '12U White'], ['2025 14U Winter Showdown (AAA)', '14U White'], ['2024 12U Fathead Classic (AA)', '12U White'],
    ['2024 14U Veterans Day Classic (AA)', '14U White'], ['2024 18U Veterans Day Classic (Open)', '16U White'], ['2024 13U 19th Annual Fall Brawl (AA1)', '13U White'],
    ['2024 18U 19th Annual Fall Brawl', '16U White'], ['2024 13U September to Remember (AA #2)', '13U Black'], ['2024 16U Ultimate Labor Day', '16U White'], ['2024 12U Spring Fever (AA)', 'Black']
  ],

  /* Wall of Legends: REAL team photos from the club's Championships page. Captions only where the club's file name or caption names the event. */
  wall: [
    { f: 'luau-2018-a', w: 960, h: 737, cap: 'The Luau champions, 2018' },
    { f: 'nctb-state-2019-a', w: 960, h: 720, cap: 'NCTB State, July 13 to 14, 2019' },
    { f: 'summer-sizzler-2019-a', w: 981, h: 800, cap: 'Summer Sizzler, August 3 to 4, 2019' },
    { f: 'last-chance-2019', w: 960, h: 794, cap: 'NCTB Last Chance Showdown champions, July 27 to 28, 2019' },
    { f: 'march-mayhem-2018', w: 1100, h: 731, cap: 'March Mayhem champions, 2018' },
    { f: 'gold-glove-2018-a', w: 960, h: 960, cap: 'Gold Glove tournament champions, 2018' },
    { f: 'mardi-gras-2018-a', w: 1080, h: 1080, cap: 'Mardi Gras Classic, February 10 to 11, 2018. Living Legends 14U Gray' },
    { f: 'july-jamboree-2019', w: 960, h: 848, cap: 'July Jamboree, July 13 to 14, 2019' },
    { f: 'summer-sizzler-2019-b', w: 981, h: 800, cap: 'Summer Sizzler, August 3 to 4, 2019' },
    { f: 'nctb-state-2019-b', w: 960, h: 720, cap: 'NCTB State, July 13 to 14, 2019' },
    { f: 'luau-2018-b', w: 960, h: 736, cap: 'The Luau champions, 2018' },
    { f: 'gold-glove-2018-b', w: 960, h: 959, cap: 'Gold Glove tournament champions, 2018' },
    { f: 'mardi-gras-2018-b', w: 1080, h: 1080, cap: 'Mardi Gras Classic, February 10 to 11, 2018. Living Legends 14U Gray' },
    { f: 'summer-sizzler-2018', w: 1080, h: 1080, cap: 'Summer Sizzler, 2018' },
    { f: 'w18-02', w: 960, h: 960 }, { f: 'w18-03', w: 960, h: 720 }, { f: 'w18-04', w: 960, h: 960 }, { f: 'w18-05', w: 960, h: 960 }, { f: 'w18-01', w: 960, h: 960 },
    { f: 'w17-01', w: 960, h: 820 }, { f: 'w17-02', w: 960, h: 960 }, { f: 'w17-04', w: 960, h: 782 }, { f: 'w17-06', w: 960, h: 720 }, { f: 'w17-08', w: 960, h: 772 },
    { f: 'w17-09', w: 960, h: 898 }, { f: 'w17-10', w: 640, h: 640 }, { f: 'w17-11', w: 960, h: 940 }, { f: 'w17-13', w: 960, h: 860 }, { f: 'w17-03', w: 960, h: 960 },
    { f: 'w17-05', w: 750, h: 750 }, { f: 'w17-07', w: 960, h: 518 }, { f: 'w17-12', w: 960, h: 960 }
  ],
  /* REAL: home page lead. Players-only crop of the club's own Wall of Legends photo summer-sizzler-2019-b. full = the uncropped original. */
  heroPhoto: { src: 'img/photos/hero-champions.webp', w: 820, h: 472, cap: 'Summer Sizzler, August 3 to 4, 2019', full: 'img/wall/summer-sizzler-2019-b.webp', wall: 'summer-sizzler-2019-b' },
  /* REAL: from the club's own Facebook page. Event, date and team are not known, so the caption does not say. */
  medals: { src: 'img/fb/medals.webp', w: 1178, h: 836, cap: 'Number one', alt: 'Living Legends team in white jerseys wearing medals around a trophy at night, holding up number one fingers' },
  /* REAL: album covers from the club's photo page, with the club's own album names. */
  albums: [
    { f: 'alb-14u-gray', cap: '14U Gray' }, { f: 'alb-14u-black', cap: '14U Black' }, { f: 'alb-13u-gray', cap: '13U Gray' }, { f: 'alb-12u-gray', cap: '12U Gray' },
    { f: 'alb-clinic', cap: 'Bobby Hill Clinic' }, { f: 'alb-hike', cap: 'Mission Peak Hike' }
  ],
  fields: [{ f: 'field-a', cap: 'Game day' }, { f: 'field-b', cap: 'Cooperstown, 2017' }, { f: 'field-c', cap: 'Las Vegas Spring Series, 2017' }],

  /* REAL results: 18U wins on the public Five Tool team page. Only wins and ties are listed; the page says these are highlights. */
  results: [
    { date: '2026-10-17', event: 'Five Tool California Los Angeles Classic', line: '3-0', games: [['W', '12-1', 'CBA Orange County 18U'], ['W', '15-5', 'So Cal Gahrdians 2027'], ['W', '8-5', 'Bull Dogs']] },
    { date: '2026-10-03', event: 'Five Tool NorCal Fall Classic', line: '', games: [['W', '2-1', 'Southern Oregon Baseball'], ['W', '8-0', 'Seagulls Baseball Academy 18U']] },
    { date: '2026-09-26', event: 'Five Tool NorCal Bay Area Show', line: '', games: [['W', '6-1', 'KNOCKS']] },
    { date: '2026-09-12', event: 'PG San Diego September Showdown (Open)', line: 'Semifinalist', games: [], note: 'Won Pool A 2-0 and reached the semifinals. All-tournament: Preston Jetson, Hayden Griep, Joseph Murai, Eliah Laureles, Shaurya Jain.' },
    { date: '2026-09-05', event: 'Five Tool NorCal Fall Kickoff', line: '2-1-1', games: [['W', '6-0', 'Blast Select 2027'], ['W', '12-0', 'Kali 365-Trosky Baseball'], ['T', '7-7', 'All In Upperclass Select']] },
    { date: '2026-07-02', event: 'Five Tool NorCal Sacramento Show', line: '5-0', games: [['W', '7-4', 'Blacksox Nation 18U'], ['W', '5-2', 'Dirtybirds'], ['W', '14-6', 'Pilipinas Select NorCal'], ['W', '4-1', 'The Show 17U'], ['W', '8-7', 'Cali DirtDevils 2027']] },
    { date: '2025-09-27', event: 'Five Tool NorCal Fall Championships', line: '', games: [['W', '9-4', 'CBA Stockton Upperclass']] }
  ],
  /* REAL upcoming event (Perfect Game team pages). The three rows under it are SAMPLE and marked so on the page. */
  upcoming: [
    { date: '2027-01-15', end: '2027-01-18', title: 'PG West MLK Championship', where: 'Mesa, Arizona', teams: '18U, 17U Black, 15U Gray', real: true },
    { date: '2027-02-06', title: 'Winter workout', where: 'Living Legends practice facility, 1290 Pomeroy Ave', teams: 'All teams', real: false },
    { date: '2027-02-20', title: 'Preseason scrimmage day', where: 'Santa Clara', teams: '10U to 14U', real: false },
    { date: '2027-03-06', title: 'Spring opener', where: 'Twin Creeks Sports Complex, Sunnyvale', teams: '12U to 18U', real: false }
  ],

  /* REAL: the club's four programs and every posted rate (Programs page). Anything without a posted price says so. */
  training: [
    { id: 'throwing', name: 'Throwing Program', from: 'Private 6 packs from $250', who: 'Cory Hall', coach: 'hall', where: 'Inside Pitch, 995 E Santa Clara St., San Jose, CA 95116 (Downstairs)', contact: 'Text Cory Hall at (408) 478-5361',
      blurb: 'Pitching, hitting, defense and catching work with the Living Legends lead pitching instructor. Group programs run Monday through Thursday.',
      groups: ['Living Legends Pitching Group (Living Legends players only)', 'Pitcher Development Program', 'Five Tool Development Program'], groupNote: 'Group rates vary by program. Ask for group pricing.',
      options: [
        { id: 't1', name: 'Private, 1 student: 6 pack of 30 minute sessions', sub: 'One skill only', price: 250 },
        { id: 't2', name: 'Private, 1 student: 6 pack of 60 minute sessions', sub: 'One or two skills', price: 480 },
        { id: 't3', name: 'Private, 2 students: 6 pack of 60 minute sessions', sub: 'One skill only. Price per student', price: 270 },
        { id: 't4', name: 'Private, 2 students: 6 pack of 90 minute sessions', sub: 'One or two skills. Price per student', price: 400 },
        { id: 't5', name: 'In-game video analysis', sub: 'Hitting or pitching. Per analysis', price: 20 },
        { id: 't6', name: 'Power Throwing and Recovery: 3 pack of 60 minute sessions', sub: 'Skill specific fitness, arm maintenance and conditioning', price: 250 }
      ] },
    { id: 'hitting', name: 'Hitting Program', from: 'Lessons from $70 an hour', who: 'Shane Parsons', coach: 'parsons', contact: 'Call Shane Parsons at (650) 868-4365',
      blurb: 'Lessons are tailored to the individual and can focus on every facet of the game: hitting, fielding, proper catch, catching, pitching, base running, speed and agility. Sessions aim to give each student a structured work out, take home drills to target specific areas of weakness and an overall mentorship when it comes to learning the game of baseball or softball.',
      options: [
        { id: 'h1', name: 'Individual private lesson', sub: 'One hour', price: 70 },
        { id: 'h2', name: 'Semi-private / buddy lesson (2 players)', sub: 'One hour', price: 80 }
      ] },
    { id: 'fitness', name: 'Legendary Fitness', from: 'First session $30', who: 'Joe Guarnera', coach: 'guarnera', contact: 'Call Joe Guarnera at (408) 838-6740',
      blurb: 'Joe is the owner and proprietor of Legendary Fitness, the official training program for Living Legends Baseball. Joe has implemented a strength and conditioning along with a speed and agility program for the Living Legends. His main goals are to keep the players in the program healthy, fit, and at the top of their game to compete at an elite level. Working one-on-one or in a group, Joe will set goals and expectations for your son and keep them motivated to be the best athlete they can be.',
      groupNote: 'Group rate discounts and package bundles are also available.',
      options: [ { id: 'f1', name: 'Introductory first session', sub: 'One on one or in a group', price: 30 } ] },
    { id: 'catching', name: 'Catching', from: 'Ask for rates', who: 'Curtis Currier', coach: 'currier', contact: 'Ask Jim Greco at (408) 390-0537',
      blurb: 'Coach Curtis is a private and group instructor for catchers in the Living Legends program and outside of the program. Any catcher wanting to bring their game to another level should be excited to work with Coach Curtis.',
      groupNote: 'The club does not post a rate for catching lessons. Send a request and the staff will follow up.',
      options: [ { id: 'c1', name: 'Catching lesson request', sub: 'Private or group. No rate posted', price: 0 } ] }
  ],

  /* Camps and clinics: the partnership and the wording are REAL (Programs page). The club posts no dates or prices, so every session below is SAMPLE. */
  camps: {
    lead: 'Living Legends has joined up with Cory Hall and his staff from Inside Pitch along with Shane Parsons to create baseball camps and clinics for ANY player, ANY age and skill level. A great opportunity for any child to get REAL training with real professional and college level instructors.',
    ages: ['8 to 10', '11 to 12', '13 to 14', 'High school'],
    sessions: [
      { id: 'k1', name: 'Hitting clinic', date: '2027-01-23', time: '9:00 to 11:00 am', price: 60 },
      { id: 'k2', name: 'Pitching and arm care clinic', date: '2027-01-30', time: '9:00 to 11:00 am', price: 60 },
      { id: 'k3', name: 'Catching clinic', date: '2027-02-06', time: '9:00 to 11:00 am', price: 60 },
      { id: 'k4', name: 'Infield and outfield defense clinic', date: '2027-02-13', time: '9:00 to 11:00 am', price: 60 },
      { id: 'k5', name: 'Spring break camp', date: '2027-03-29', time: 'four mornings, 9:00 am to noon', price: 240 }
    ]
  },

  /* REAL news, written from the public results above and the club's own pages. Dated items carry the event's closing date. */
  news: [
    { id: 'mlk-2027', date: null, tag: 'Coming up', title: 'Three teams headed to Mesa for the PG West MLK Championship', body: ['The 18U, 17U Black and 15U Gray teams are entered in the Perfect Game West MLK Championship in Mesa, Arizona, January 15 to 18, 2027.', 'Living Legends has made the MLK trip each of the last two winters. Preston Jetson and Shaurya Jain were named all-tournament in both 2025 and 2026.'] },
    { id: 'la-classic', date: '2026-10-19', title: '18U goes 3-0 at the Five Tool Los Angeles Classic', body: ['The 18U team went unbeaten in Los Angeles: 12-1 over CBA Orange County 18U, 15-5 over So Cal Gahrdians 2027 and 8-5 over Bull Dogs.', 'It closed a fall that also included a 6-0 win and a 12-0 win at the Five Tool NorCal Fall Kickoff.'] },
    { id: 'san-diego', date: '2026-09-14', title: 'Five named all-tournament at the PG San Diego September Showdown', body: ['The 18U team won its pool 2-0 and reached the semifinals of the Perfect Game San Diego September Showdown.', 'Perfect Game named five Living Legends players to the all-tournament team: Preston Jetson, Hayden Griep, Joseph Murai, Eliah Laureles and Shaurya Jain.'] },
    { id: 'sacramento', date: '2026-07-06', title: '18U sweeps the Five Tool Sacramento Show, 5-0', body: ['Five games, five wins in Sacramento: 7-4 over Blacksox Nation 18U, 5-2 over Dirtybirds, 14-6 over Pilipinas Select NorCal, 4-1 over The Show 17U and 8-7 over Cali DirtDevils 2027.'] },
    { id: 'tryouts', date: null, tag: 'Open now', title: 'Tryouts open for every age group, 10U to 18U', body: ['We are currently holding tryouts for all age groups (10U to 18U). If you are interested in scheduling a tryout, fill out the tryout form.', 'Players in our program are selected by invite only. Questions go to Jim Greco at (408) 390-0537.'] }
  ],

  /* SAMPLE: one made-up player to show what a full recruiting page looks like. Marked Sample on the page. */
  samplePlayer: { name: 'Sample Player', no: '00', cls: 2028, pos: 'SS', pos2: 'RHP', bt: 'R/R', team: '17U Black',
    measurables: [['60 yard dash', '6.9'], ['Exit velocity', '91 mph'], ['Infield velocity', '84 mph'], ['Fastball', '83 to 85 mph'], ['Pop time', 'N/A']],
    stats: [['Games', '24'], ['AVG', '.341'], ['OBP', '.438'], ['RBI', '19'], ['SB', '11']],
    bio: 'A full recruiting page can carry a headshot, measurables, season stats, a video link, academic info the family chooses to share and the coach\'s contact. Everything on this page is made up to show the layout.' }
};
