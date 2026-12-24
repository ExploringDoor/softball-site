/* Arlington Heights Thunder Fastpitch sample site. All content here.
   REAL items come from the club's own pages on ahthunder.com (read 2026-12-23) unless a line says Sample. */
window.AHT = {
  club: {
    name: 'Arlington Heights Thunder Fastpitch',
    short: 'Thunder Fastpitch',
    city: 'Arlington Heights, Illinois',
    founded: 2017,
    email: 'boom@ahthunder.com',
    tryoutEmail: 'tryouts@ahthunder.com',
    fundEmail: 'fundraising@ahthunder.com',
    address: '1427 E. Palatine Road, Arlington Heights, IL 60004',
    map: 'https://www.google.com/maps/search/?api=1&query=42.1091402,-87.96479889999999',
    instagram: 'https://www.instagram.com/thunder.fastpitch/',
    facebook: 'https://www.facebook.com/ahthunder1',
    x: 'https://twitter.com/ahthunder1',
    towns: 'Arlington Heights, Mount Prospect, Buffalo Grove, Palatine, Wheeling, Rolling Meadows and nearby towns'
  },

  /* Real numbers, each with where the club states it */
  numbers: [
    { n: '10th', l: 'season', s: 'Founded in 2017' },
    { n: '230+', l: 'athletes', s: '10U through 18U' },
    { n: '9.4', l: 'out of 10', s: 'Family survey, 192 responses' },
    { n: '100%', l: 'made their high school team', s: 'Every eligible Thunder player' }
  ],

  /* The 17 teams on the club's 2026-27 Teams page, in the club's order. Coach names as the club has published them. */
  teams: [
    { id: 'premier', name: 'Thunder Premier', age: 'High school', color: 'premier', coach: 'Jon Kee', role: 'Manager', staff: 'Head coach Amanda Strapko, assistant Colleen Palczynski', note: 'The college exposure team. Thunder Premier plays PGF and similar caliber tournaments and showcase events.', tm: 'Thunder Premier 16U' },
    { id: '10u-black', name: '10U Black', age: '10U', color: 'black', coach: 'Asia Luboyeski', tm: 'Thunder Black 10U' },
    { id: '10u-teal', name: '10U Teal', age: '10U', color: 'teal', coach: 'Coach Alex', tm: 'Thunder Teal 10U' },
    { id: '11u-black', name: '11U Black', age: '11U', color: 'black', coach: 'Laura Pettyjohn', tm: 'Thunder Black 11U' },
    { id: '12u-white', name: '11U/12U White', age: '12U', color: 'white', coach: 'Scott Peterson', tm: 'Thunder White 12U' },
    { id: '12u-black', name: '12U Black', age: '12U', color: 'black', coach: 'Ashley Knezevich', tm: 'Thunder Black 12U' },
    { id: '12u-silver', name: '12U Silver', age: '12U', color: 'silver', coach: 'Shaun Balmer', tm: 'Thunder Silver 12U' },
    { id: '12u-teal', name: '12U Teal', age: '12U', color: 'teal', coach: 'Greg McGrath', tm: 'Thunder Teal 12U' },
    { id: '13u-black', name: '13U Black', age: '13U', color: 'black', coach: 'Jason Barth', staff: 'Assistant Paige Veller', tm: 'Thunder Black 13U' },
    { id: '13u-teal', name: '13U Teal', age: '13U', color: 'teal', coach: 'Justin Kayse', staff: 'Assistant Colleen Palczynski', tm: 'Thunder Teal 13U' },
    { id: '14u-black', name: '14U Black', age: '14U', color: 'black', coach: 'Brian Carlson', tm: 'Thunder Black 14U' },
    { id: '14u-silver', name: '14U Silver', age: '14U', color: 'silver', coach: 'Coach Edgar', tm: 'Thunder Silver 14U' },
    { id: '14u-teal', name: '14U Teal', age: '14U', color: 'teal', coach: 'Laura Pettyjohn', note: 'Won the 14U division at Thunderstorm 2026 with four straight wins on bracket Sunday. Last June, as 13U Teal, Coach Pettyjohn\'s team played up a division and finished second at the Illinois Wave Wipeout.', tm: 'Thunder Teal 14U', champ: 'Thunderstorm 2026 champions, 14U' },
    { id: '15u-black', name: '15U Black', age: '15U', color: 'black', coach: 'Steve Blosch', note: 'Coach Blosch\'s 14U Black team won the Deerfield Warrior Classic in extra innings in June 2026.', tm: 'Thunder Black 15U' },
    { id: '15u-silver', name: '15U Silver', age: '15U', color: 'silver', coach: 'Andy Kraft', note: 'Coach Kraft\'s 14U Silver team finished second at the Fondy Firecracker in Wisconsin in June 2026.', tm: 'Thunder Silver 15U' },
    { id: '15u-teal', name: '15U Teal', age: '15U', color: 'teal', coach: 'Izzy McGuinnis', tm: 'Thunder Teal 15U' },
    { id: '16u-teal', name: '16U Teal', age: '16U', color: 'teal', coach: 'Kayliegh McGovern', tm: 'Thunder Teal 16U' }
  ],

  /* Real: the last roster the club posted (Thunder Premier, 2024 page). Name, number, position, school, class, exactly as posted. */
  premier2024: [
    ['00', 'Gianna Catanzano', 'C / OF', 'Prospect', 2026, 'R/R'],
    ['3', 'Julia Nay', 'OF / 3B', 'Prospect', 2026, 'R/R'],
    ['7', 'Elizabeth Aicher', 'SS / 2B', 'Prospect', 2026, 'R/R'],
    ['11', 'Mary Linker', '3B / 2B', 'Hersey', 2026, 'L/R'],
    ['14', 'Libby McDonough', 'C / OF', 'Prospect', 2026, 'R/R'],
    ['17', 'Gabby Felman', 'RHP / OF', 'Hersey', 2026, 'R/R'],
    ['26', 'Viansa Pollina', 'OF / UT', 'Wheeling', 2026, 'R/R'],
    ['27', 'Maggie Marchialette', 'RHP / 3B / OF', 'Prospect', 2026, 'R/R'],
    ['29', 'Allie Kirch', 'C / OF / 2B', 'Hersey', 2027, 'R/R'],
    ['42', 'Madilyn Van Ryn', 'OF / C', 'Barrington', 2026, 'R/R'],
    ['77', 'Payton Kee', 'RHP / 1B', 'Hersey', 2025, 'R/R']
  ],

  /* Sample only. Fields follow the club's own Player Profile form (see its old profile pages). */
  samplePlayer: {
    name: 'Sample Player', initials: 'SP', num: '00', team: 'Thunder Premier', classOf: 2029, pos: 'SS / 2B', bt: 'R/R', ht: '5\'6"', school: 'Sample High School', gpa: '3.9', major: 'Undecided, leaning engineering',
    about: 'This page shows what every Thunder high school player could have: one link a college coach can open on a phone, with verified numbers, season stats, video and the right adult to contact. Everything on this page is made up to show the layout.',
    measurables: [
      ['Home to first', '2.95 sec'], ['20 yard dash', '3.05 sec'], ['Overhand velocity', '58 mph'], ['Exit velocity', '68 mph'], ['Bat speed', '64 mph'], ['Pop time (catchers)', 'n/a']
    ],
    measDate: 'Tested at the ThunderDome',
    batting: { head: ['Season', 'GP', 'AB', 'AVG', 'OBP', 'SLG', 'H', '2B', '3B', 'HR', 'RBI', 'SB'], rows: [['2026 summer', 38, 112, '.384', '.455', '.527', 43, 9, 2, 1, 27, 14], ['2026 fall', 14, 41, '.366', '.447', '.488', 15, 3, 1, 0, 9, 6]] },
    fielding: { head: ['Season', 'Pos', 'TC', 'PO', 'A', 'E', 'FPCT'], rows: [['2026 summer', 'SS', 121, 44, 71, 6, '.950'], ['2026 fall', 'SS / 2B', 46, 17, 27, 2, '.957']] },
    events: [['Jun 11 to 13', 'PGF National Qualifier', 'Crown Point, IN'], ['Jun 25 to 27', 'Gateway Showcase', 'St. Louis, MO'], ['Jul 22 to 26', 'PGF Midwest Regional', 'Peoria, IL']],
    honors: ['Honor roll, every semester', 'Varsity as a freshman', 'Two sport athlete: softball and basketball']
  },

  /* Real: from the Coaching page (cards updated 2026) */
  coaches: [
    { id: 'jon', name: 'Jon Kee', role: 'Co-founder and President. Manager, Thunder Premier', img: 'jon', facts: [], bio: 'Co-founder of Thunder Fastpitch with more than a decade coaching fastpitch softball and basketball. He leads the club\'s recruiting support program, which helps connect Thunder players with college opportunities.' },
    { id: 'amanda-s', name: 'Amanda Strapko', role: 'Head Coach, Thunder Premier', img: 'amanda-s', facts: ['6+ years coaching', '3 years with Thunder'], spec: 'Hitting, infield, outfield, mental performance', school: 'Glenbrook South High School. Viterbo University', quote: 'Being a role model and connecting with the girls is my favorite part of being a coach.' },
    { id: 'colleen', name: 'Colleen Palczynski', nick: 'Coach Pal', role: 'Assistant Coach, 13U Teal and Premier. Player Development Director', img: 'colleen', facts: ['6+ years coaching', '3 years with Thunder'], spec: 'Hitting, infield, mental performance, recruiting guidance', school: 'Prospect High School. Illinois Wesleyan University', bio: 'Teacher and coach at Buffalo Grove High School, with four years of high school coaching at Prospect and Buffalo Grove.', quote: 'We have so many different opportunities for every age and skill level, as well as coaches that want to help each player improve each season.' },
    { id: 'jackie', name: 'Jackie Orel', role: 'Player Development Director and High School Liaison', img: 'jackie', facts: ['6+ years coaching', '5 years with Thunder'], spec: 'Hitting, catching, outfield', school: 'Prospect High School. Elmhurst University', quote: 'Building relationships with players and watching them grow as players and people over the years.' },
    { id: 'izzy', name: 'Izzy McGuinnis', role: 'Head Coach, 15U Teal', img: 'izzy', facts: ['6+ years coaching', '5 years with Thunder'], spec: 'Hitting, pitching, mental performance, recruiting guidance', school: 'Hersey High School. Harper and Dominican' },
    { id: 'nikki', name: 'Nikki Letzkus', role: 'Assistant Coach. Player development and recruiting', img: 'nikki', facts: ['6+ years coaching', '4 years with Thunder'], spec: 'Hitting, infield, outfield, recruiting guidance', school: 'Maine West. Oakton College and Judson University', bio: 'A high school math teacher who breaks complex skills into simple steps players can act on.', quote: 'The thing I love most about coaching is the humor these girls bring every single day.' },
    { id: 'asia', name: 'Asia Luboyeski', role: 'Head Coach, 10U Black', img: 'asia', facts: ['3 to 5 years coaching', '5 years with Thunder'], spec: 'Outfield, team development', school: 'Hersey High School', bio: 'Her coaching centers on helping players build confidence on and off the field. She loves the game, but players always come first.', quote: 'The best part is getting to know each athlete as a person, not just a player, and watching them grow over time.' },
    { id: 'kayliegh', name: 'Kayliegh McGovern', role: 'Head Coach, 16U Teal', img: 'kayliegh', facts: ['1 to 2 years coaching', '1 year with Thunder'], spec: 'Hitting, catching, infield, mental performance', school: 'Stevenson High School. College of Lake County, club softball at NIU', quote: 'Softball is just as much a mental game as it is a physical one.' },
    { id: 'paige', name: 'Paige Veller', role: 'Assistant Coach, 13U Black', img: 'paige', facts: ['Former Thunder player', 'Plays at Illinois Wesleyan'], spec: 'Hitting, infield, outfield', school: 'Buffalo Grove High School. Illinois Wesleyan University (current)', bio: 'Grew up in a Thunder uniform and now gives back to the program while playing college softball.', quote: 'I grew up playing Thunder, and I still feel that same family atmosphere within my team.' },
    { id: 'amanda-t', name: 'Amanda Turofsky', role: 'Assistant Coach, 12U Teal', img: 'amanda-t', facts: ['3 to 5 years coaching', 'Plays at UW-Whitewater'], spec: 'Hitting, catching, infield, recruiting guidance', school: 'Stevenson High School. University of Wisconsin-Whitewater', bio: 'A current college softball player with a person first, player second approach and firsthand insight into recruiting.', quote: 'Watching each player grow and gain confidence throughout their softball journey is why I coach.' }
  ],

  board: [['President and Treasurer', 'Jon Kee'], ['Vice President', 'Mike Lindberg'], ['Secretary', 'Mark DelBoccio'], ['Player Development Director, High School Liaison', 'Colleen Palczynski'], ['Player Development Director, High School Liaison', 'Jackie Orel'], ['Fundraising Director', 'Scott Kirch']],

  values: [['T', 'Trust', 'Thunder earn the trust of their teammates.'], ['H', 'Honesty', 'Thunder are honest about their actions, no matter who is watching.'], ['U', 'Unity', 'Thunder win or lose together.'], ['N', 'Need', 'Thunder do what is necessary to prepare for every situation, on and off the field.'], ['D', 'Devotion', 'Thunder are committed to their team, education, family and community.'], ['E', 'Effort', 'Thunder bring full energy every day.'], ['R', 'Respect', 'Above all else, Thunder respect the game.']],

  quotes: [
    ['The family culture is real. It truly feels like everyone has each other\'s kid and family in mind when it comes to supporting the team.', 'Thunder parent, 10U'],
    ['Flexibility for the multi-sport athlete. Others claim it, but Thunder walks the talk.', 'Thunder parent, 14U'],
    ['Thunder does a great job of balancing competitive experience with ensuring the kids are still developing and, most importantly, having fun.', 'Thunder parent, 16U'],
    ['With multiple teams at every age level, it provides so much more opportunity to every player.', 'Thunder parent, 10U']
  ],

  /* Real: Accomplishments page table plus the club's own news posts and the public Thunderstorm 2026 bracket */
  titles: [
    [2026, 'Thunderstorm (club\'s own fall tournament)', '14U Teal, champions', 'Public bracket, Oct 4'],
    [2026, 'Deerfield Warrior Classic', '14U champions', ''],
    [2026, 'Candiotti Classic', '12U champions and runner-up', ''],
    [2026, 'Spartan Classic', '14U champions', ''],
    [2026, 'Grayslake Summer Kickoff', '18U champions', ''],
    [2026, 'Queen of the Circle', '10U champions', ''],
    [2026, 'Panda Squeeze', '14U champions', ''],
    [2026, 'Grayslake Pride Tournament', '10U champions', ''],
    [2025, 'Monster Madness', '16U champions', ''],
    [2025, 'Mundelein Fall Frenzy', '12U champions', ''],
    [2025, 'Spartan Classic', '12U champions', ''],
    [2025, 'Grayslake Pride Tournament', '12U champions', ''],
    [2025, 'Franklin Flames', '11U champions', ''],
    [2024, 'Glen Ellyn Invitational', '14U Black, champions', ''],
    [2024, 'Old Glory Classic', '13U Black, champions (14U division)', 'Walk-off in the 7th'],
    [2024, 'NAFA National Qualifier', 'Thunder Premier, 2nd (16U)', ''],
    [2023, 'USSSA Illinois State C Championship', '12U Black, state champions', '6-1 record'],
    [2023, 'LP4U PGF Fall Peoria Showcase', 'Thunder Premier 16U, 2nd', ''],
    [2021, 'Thunderstorm', '11U White, 11U Black and 16U Black, champions', 'Three division titles']
  ],

  colleges: [['Illinois Wesleyan University', 'NCAA Division III', 'Bloomington, IL'], ['Lakeland University', 'NCAA Division III', 'Plymouth, WI'], ['University of Wisconsin-Whitewater', 'NCAA Division III', 'Whitewater, WI'], ['Purdue University', 'Club softball', 'West Lafayette, IN']],
  /* Alumni the club names together with a college. Photo only when name and school match the source exactly. */
  alumni: [{ name: 'Paige Veller', college: 'Illinois Wesleyan University', line: 'Buffalo Grove High School. Now a 13U Black assistant coach', img: 'paige-veller', ini: 'PV' }],
  feeders: ['Buffalo Grove', 'Hersey', 'Prospect', 'Rolling Meadows', 'St. Viator', 'Wheeling'],
  honors: [
    ['Elizabeth Aicher', 'USSSA All-American Team, 2022', 'Selected through the Great Lakes regional tryout in Peoria and played in the All-American Games in Florida.'],
    ['Payton Kee', 'Illinois USSSA All-Star, 2022', 'A Thunder original, chosen for the 16U/18U All-Star Games after a tournament in Roselle. Fifty spots per age division statewide.'],
    ['Thunder Premier 16U', '25-23-2 in spring 2024', 'Season record on the team\'s public GameChanger page, against a PGF and showcase schedule.']
  ],

  /* Training programs. Junior Thunder details and the $250 fee are real (Junior Thunder page, updated Dec 8, 2026). */
  junior: {
    name: '2027 Junior Thunder', fee: 250, start: '2027-01-10', time: '11:00 am to 12:30 pm', deadline: 'December 19, 2026',
    included: ['Twelve structured 90 minute indoor sessions', 'Instruction from Thunder coaches, many of them former high school and college players', 'Mentorship from older Thunder players', 'A Junior Thunder T-shirt', 'All indoor facility and training costs'],
    /* First date is posted by the club. The other eleven Sundays are a Sample that follows the club's stated pattern. */
    dates: ['2027-01-10', '2027-01-17', '2027-01-24', '2027-02-07', '2027-02-14', '2027-02-21', '2027-03-07', '2027-03-14', '2027-03-21', '2027-04-11', '2027-04-18', '2027-04-25'],
    faq: [
      ['Does my daughter need softball experience?', 'No. Junior Thunder is built for girls who are new to softball as well as players with some recreational or house league experience.'],
      ['Is Junior Thunder a travel softball team?', 'No. It is a winter training program. It can help prepare players who may want to attend Thunder travel tryouts next summer.'],
      ['What ages can take part?', 'Girls ages 11 and under. Most past participants have been 8 to 10 years old, and younger players are welcome.'],
      ['Where is it held?', 'Every session is at the ThunderDome, the club\'s indoor training facility at 1427 E. Palatine Road in Arlington Heights.']
    ]
  },
  ages: ['7 and under', '8', '9', '10', '11'],
  shirts: ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M'],

  /* Real program outline from the About page */
  season: [['Mid August', 'Teams start', 'Practices and team activities begin after July evaluations.'], ['Fall', 'Friendlies and one or two tournaments', 'Including Thunderstorm, the club\'s own tournament in Rolling Meadows.'], ['Mid November to April', 'Indoor training', 'One or two sessions a week at the ThunderDome.'], ['Spring and summer', 'Five to seven tournaments', 'A target of 45 to 60 games, depending on level.'], ['July', 'Evaluations', 'Every roster spot is earned each season.']],

  faq: [
    ['What ages can play for Thunder?', 'Thunder offers travel softball for athletes ages 10U through 18U. Teams are formed on age, skill level, development goals and roster needs, with several levels in many age groups.'],
    ['Do team colors show the level of a team?', 'No. Black, Teal, Silver and White are team names, used in place of a coach\'s name. Depending on the season, a Teal or Silver team may be the strongest at its age. The club works to build balanced rosters instead of an A team and a B team, most of all at 10U.'],
    ['What is the fee structure?', 'Fees vary by team and season, based on schedule and coaching structure. Typical fees range from $1,500 to $2,500 per season, and the club offers flexible payment plans.'],
    ['How do evaluations work?', 'Evaluations are held each July. Players are evaluated on skill, coachability and attitude. Selection is competitive, but potential and a willingness to learn count as much as current ability.'],
    ['Do returning players automatically make their team?', 'No. All roster spots are earned each season. Returning players are evaluated alongside new athletes.'],
    ['Can my daughter play other sports?', 'Yes. Thunder strongly supports multi-sport athletes. Winter training is flexible, and players with conflicts can train with other Thunder teams when needed.'],
    ['Where are practices and games held?', 'Teams play and train throughout Arlington Heights, Mount Prospect, Rolling Meadows and Wheeling. Indoor training is at the ThunderDome, near Rand and Palatine Roads.'],
    ['How far do teams travel?', 'Most games are within about an hour. Some tournaments involve light travel to places like Lake Geneva, the Wisconsin Dells, Indianapolis or Michigan, and all travel is discussed with the team in advance.'],
    ['What equipment do players need?', 'A glove, cleats, bat, fielding mask and practice gear. Thunder provides batting helmets, gear bags and other essentials. Catchers supply their own gear.'],
    ['Does Thunder work with outside instructors?', 'Yes. The club has relationships with hitting, pitching, catching and defense instructors, many of whom played college or professional softball, and works with local high school coaches.'],
    ['How do the teams do?', 'The club aims for teams to play near or slightly above .500 so they are challenged at the right level. Success is measured by steady growth and readiness for the next level, not just wins.'],
    ['Is Thunder a nonprofit?', 'Yes. Arlington Heights Thunder Fastpitch is a registered 501(c)(3). All board and director roles are held by volunteers, and donations are tax deductible.']
  ],

  sponsors: ['Alera Group Wealth Services', 'Andy Pollina and Sons', 'Bein and Company', 'Clubhouse Social', 'Cornerstone National Bank and Trust', 'Cruises International', 'DICK\'S Sporting Goods', 'DMR Group', 'Edward Jones, Denny White', 'KG Strength and Performance', 'Optimizely', 'Pearle Vision', 'Petersen Automotive', 'Reese Automotive', 'Tim Travis Insurance Agency', 'Zinga Brewing Company'],

  /* Real news, shortened from the club's own posts */
  news: [
    { id: 'junior-2027', d: '2026-08-06', t: 'Junior Thunder winter training is open for 2027', img: '145', tag: 'Training', p: ['Registration is open for Junior Thunder, the winter fastpitch program for girls ages 11 and under.', 'Twelve 90 minute sessions run on Sundays at the ThunderDome starting January 10, 2027. The fee is $250 per player and beginners are welcome.'], cta: ['training.html', 'See the program and sign up'] },
    { id: 'championship-weekend', d: '2026-06-29', t: 'A championship weekend across Chicagoland and Wisconsin', img: '054', tag: 'Results', p: ['Thunder teams put together a tournament championship, two runner-up finishes and a combined eight game winning streak on one Saturday.', '14U Black won the Deerfield Warrior Classic in extra innings. 13U Teal played up in the 14U division at the Illinois Wave Wipeout and finished second. 14U Silver reached the title game at the Fondy Firecracker in Wisconsin.', '16U Black and Thunder Premier both had strong weekends at the Wheaton Red White and Blue, each falling to the eventual champion.'] },
    { id: 'tenth-season', d: '2026-05-29', t: 'Season ten: 2026-27 tryout information', img: '141', tag: 'Tryouts', p: ['This fall marks Thunder Fastpitch\'s tenth season. Over the past decade the club has helped hundreds of athletes develop their skills, compete, build friendships and get ready for what comes next.', 'Evaluations are held each July. Tryouts for 2026-27 have concluded, and families can still ask about a private tryout where roster needs remain.'], cta: ['tryouts.html', 'Evaluations and private tryouts'] },
    { id: 'banner-weekend', d: '2024-07-01', t: 'Banner weekend: four top two finishes', img: '086', tag: 'Results', p: ['Thunder closed June 2024 with four top two finishes in one weekend, bringing the season total to 17 first or second place finishes.', '14U Black won the Glen Ellyn Invitational. 13U Black won the Old Glory Classic in the 14U division on a walk-off in the bottom of the seventh. Thunder Premier took second at the NAFA National Qualifier and 16U Teal took second at the Old Glory Classic.'] },
    { id: 'thunderdome-open', d: '2024-01-24', t: 'The ThunderDome is open', img: '148', tag: 'Facility', p: ['The club\'s own indoor training facility opened in January 2024 with two retractable batting cages, four tee stations and space for small groups of pitchers or fielders.', 'Volunteers handled the build-out. The club thanked Jason Barth, Justin Marcus and Joe Conrad for the hours they put in. To the players, coaches and families: welcome home.'], cta: ['facility.html', 'Tour the ThunderDome'] },
    { id: 'premier-peoria', d: '2023-10-31', t: 'Thunder Premier takes second at the LP4U PGF Fall Peoria Showcase', img: '010', tag: 'Results', p: ['In its final PGF event of the fall, Thunder Premier 16U finished second in its division.', 'After an opening loss, Premier beat CTW Premier 11-2, then NWI Sox Fastpitch and the TBSA Wahoos to reach the final, where the Lady Expos edged them 10-9 in cold, rainy weather.'] },
    { id: 'state-champs', d: '2023-05-23', t: '12U Black wins the USSSA Illinois State C Championship', img: '103', tag: 'Results', p: ['12U Black went 6-1 at the USSSA Illinois State C Championship in Huntley, with help from several 12U Teal teammates.', 'The team went 4-1 on Sunday in the double elimination bracket and won the title after more than thirteen hours at the ballpark.'] },
    { id: 'thunderstorm-2021', d: '2021-10-01', t: 'Three division titles at Thunderstorm 2021', img: '171', tag: 'Thunderstorm', p: ['The fourth annual Thunderstorm brought thirty-five teams and more than 80 games. Thunder teams won three division titles and one runner-up finish.', '11U White won its first tournament championship. 11U Black came back to reach the final and won while the Arlington Park fireworks went off overhead. 16U Black defended its title one year to the day.'] },
    { id: 'program-doubles', d: '2021-08-09', t: 'From four teams to fourteen', img: '174', tag: 'Club', p: ['After growing from four teams to seven, Thunder expanded to fourteen teams for 2021-22, adding teams from 9U through 16U.', 'The club sees the growth as proof that it is giving young athletes and their families a positive experience, which is the mission.'] }
  ],

  /* Photos: [id, w, h, group, caption]. Captions only where the club's own page or the photo itself says what it is. */
  photos: [
    ['174', 1500, 1048, 'family', 'The whole program under the Thunder scoreboard, 2021'],
    ['062', 1500, 700, 'champs', '2026 Grayslake Summer Kickoff Classic, 18U champions'],
    ['102', 1500, 1078, 'champs', ''],
    ['054', 1280, 960, 'champs', '2026 Deerfield Warrior Classic, 14U champions'],
    ['055', 1500, 1125, 'champs', '2026 Illinois Wave Wipeout, 14U second place'],
    ['056', 1280, 960, 'champs', '2026 Fondy Firecracker, 14U second place'],
    ['057', 640, 480, 'champs', '2026 Candiotti Classic, first and second place'],
    ['069', 1500, 1125, 'champs', '12U Black, three time champions'],
    ['001', 1280, 854, 'champs', '12U Teal championship photo'],
    ['002', 1280, 960, 'champs', 'Thunder Premier 16U championship photo'],
    ['084', 1290, 950, 'champs', '2024 Fall Frenzy champions'],
    ['103', 1500, 898, 'champs', '12U Black, 2023 USSSA Illinois State C champions'],
    ['086', 1500, 1088, 'champs', '14U Black, 2024 Glen Ellyn Invitational champions'],
    ['085', 1188, 747, 'champs', '13U Black, 2024 Old Glory Classic champions'],
    ['146', 1290, 912, 'champs', '16U Teal, second at the 2024 Old Glory Classic'],
    ['010', 1500, 729, 'champs', 'Thunder Premier, 2023 LP4U PGF Fall Peoria Showcase finalists'],
    ['136', 1500, 1004, 'family', 'In the circle at the Chicago Bandits stadium'],
    ['141', 1500, 1000, 'family', ''],
    ['147', 1500, 1125, 'family', ''],
    ['060', 1280, 960, 'champs', ''], ['061', 1280, 1046, 'champs', ''], ['063', 1500, 1125, 'champs', ''], ['065', 1500, 1125, 'champs', ''],
    ['068', 1500, 1124, 'champs', ''], ['072', 1280, 960, 'champs', ''], ['075', 1280, 960, 'champs', ''], ['077', 1500, 1125, 'champs', ''],
    ['164', 1500, 1125, 'family', ''], ['195', 1500, 1125, 'family', ''], ['190', 1500, 1500, 'family', ''],
    ['078', 1500, 1125, 'champs', ''], ['082', 1280, 960, 'champs', ''], ['090', 1500, 1125, 'champs', ''], ['093', 1500, 1125, 'champs', ''],
    ['095', 1500, 1125, 'champs', ''], ['097', 1500, 1125, 'champs', ''], ['104', 1280, 960, 'champs', ''], ['105', 1500, 1000, 'champs', ''],
    ['148', 1500, 562, 'dome', 'Inside the ThunderDome'],
    ['145', 1500, 844, 'dome', 'Junior Thunder'],
    ['159', 1500, 1000, 'dome', 'Junior Thunder'],
    ['150', 1500, 1500, 'dome', 'Winter work off the tee'],
    ['201', 1500, 904, 'dome', 'Junior Thunder, 2021'],
    ['039', 1500, 1072, 'dome', ''], ['040', 1072, 1500, 'dome', ''],
    ['108', 1500, 1125, 'champs', ''], ['113', 1500, 1000, 'champs', ''], ['115', 1500, 1125, 'champs', ''], ['118', 1500, 1125, 'champs', ''],
    ['170', 1500, 1125, 'champs', '11U White, Thunderstorm 2021 champions'],
    ['171', 1500, 1227, 'champs', '11U Black, Thunderstorm 2021 champions'],
    ['172', 1500, 999, 'champs', '16U Black, Thunderstorm 2021 champions'],
    ['169', 1500, 1000, 'champs', '13U Teal, second place, Thunderstorm 2021'],
    ['175', 1500, 999, 'family', 'Chicago Bandits Stadium, 2021'],
    ['185', 1500, 1125, 'family', ''], ['158', 1280, 960, 'family', 'Thunder Night at the Rink'], ['037', 1500, 1125, 'family', ''], ['197', 1500, 1500, 'family', ''], ['189', 1500, 1125, 'family', ''], ['173', 1500, 1125, 'family', 'Golf outing, 2021'],
    ['120', 1500, 1000, 'champs', ''], ['122', 1500, 1125, 'champs', ''], ['126', 1500, 1125, 'champs', ''], ['128', 1500, 1125, 'champs', ''], ['130', 1500, 1125, 'champs', ''],
    ['214', 1500, 1125, 'champs', 'Champs in Glen Ellyn, 2019'],
    ['210', 1500, 1340, 'champs', 'Thunder White 12U, runner-up at Thunderstorm 2019']
  ]
};
