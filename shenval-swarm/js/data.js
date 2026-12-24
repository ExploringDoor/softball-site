/* ShenVal Swarm sample site. All content lives here.
   REAL = taken from the club's own pages (shenvalswarm.org), read Dec 24, 2026.
   SAMPLE = made up to show a feature, and labelled Sample on the page. */
window.SVS = {
  /* REAL: home, About Us and Program pages */
  club: {
    name: 'ShenVal Swarm',
    street: '291 Independence Drive', city: 'Winchester, VA 22602',
    president: 'Eddie Jefferies', phone: '540-409-7633', email: 'edjeffries1@yahoo.com',
    coordinator: 'Eric Rudden', coordEmail: 'ericrudden@shenvalswarm.org',
    facebook: 'https://www.facebook.com/ShenValSwarm', instagram: 'https://www.instagram.com/shenval_swarm_org/', official: 'https://shenvalswarm.org',
    mission: 'ShenVal Swarm is a 501(c)(3) nonprofit organization committed to providing fastpitch softball players with an experience that fosters positive self-esteem, team spirit, and individual growth through personal achievement and team play.',
    creed: 'Confident athletes today and community leaders for tomorrow.'
  },

  /* REAL: the nine teams in the club's Teams menu for 2026-2027. past = the name to look up on the trophy wall. */
  teams: [
    { id: '18u-gerald', age: '18U', name: 'Gerald', past: 'Gerald' },
    { id: '18u-gold', age: '18U', name: 'Gold' },
    { id: '18u-smoot', age: '18U', name: 'Smoot', past: 'Smoot' },
    { id: '16u-crawford', age: '16U', name: 'Crawford' },
    { id: '14u-black', age: '14U', name: 'Black' },
    { id: '14u-fazenbaker', age: '14U', name: 'Fazenbaker', past: 'Fazenbaker' },
    { id: '12u-jenkins', age: '12U', name: 'Jenkins' },
    { id: '12u-ramey', age: '12U', name: 'Ramey' },
    { id: '12u-rudden', age: '12U', name: 'Rudden' }
  ],

  /* REAL: 18U Gerald and 18U Smoot roster pages, plus each player's own page on the club site.
     num = jersey on the club's 2024-25 16U Gerald roster. Birth dates, emails, GPAs and ID numbers on those pages are left out on purpose. */
  players: [
    { name: 'Carleigh Baugher', team: '18u-gerald', photo: 1, grad: 2027, pos: ['3B'], num: '99', home: 'Front Royal, VA', report: 'Carleigh has strong defensive skills at fielding hard hit balls and making rapid throws to first base. Her quick reflexes allows her to cover the hot corner effectively, while her powerful arm ensures accurate throws under pressure. As a homerun hitter, Carleigh brings a significant offensive advantage, consistently driving the ball with power and precision, making her a dual threat on both defense and offense.' },
    { name: 'Olivia Butler', team: '18u-gerald', photo: 1, grad: 2027, pos: ['C', 'UT'], num: '18', home: 'Spring Mills, WV', report: 'Olivia brings unparalleled versatility and value to the team. As a catcher she excels in managing the pitcher, blocking pitches, and making quick and accurate throws to prevent stolen bases. Her ability to adapt to multiple positions, combined with her defensive skills and game awareness, makes her a reliable option anywhere on the field.' },
    { name: 'Alexis Edwards', team: '18u-gerald', photo: 1, grad: 2027, pos: ['C'], num: '22', home: 'Winchester, VA', report: 'Lexi is a strong catcher with a powerful bat. She combines defensive skill with offensive firepower. Lexi excels at controlling the game behind the plate, making precise throws, and handling pitchers skillfully while delivering key hits that can change the game\'s outcome. She is the motivator on the field.' },
    { name: 'Sophia Gerald', team: '18u-gerald', photo: 1, grad: 2027, pos: ['RHP', 'IF'], num: '10', home: 'Winchester, VA', report: 'Sophia is a strong pitcher with a powerful bat. On the mound, she dominates with precise pitches and the ability to strike out batters while maintaining control of the game. At the plate, her strength allows her to deliver impactful hits, contributing to her team\'s offense. This combination of pitching precision and batting power makes her a valuable asset.' },
    { name: 'Kaylen Giza', team: '18u-gerald', photo: 1, grad: 2027, pos: ['1B'], num: '7', home: 'Winchester, VA', report: 'Kaylen is a strong first baseman who\'s always making tough catches and stretching for outs with a reliable glove and solid footwork. Offensively, her bat brings consistent run production, often driving in key RBIs and delivering clutch hits. Her combination of defensive stability and offensive strength makes Kaylen an essential contributor to her team\'s success.' },
    { name: 'Alexis Wagner', team: '18u-gerald', photo: 1, grad: 2027, pos: ['OF', 'IF'], num: '19', home: 'Spring Mills, WV', report: 'Alexis is a fast outfielder and a solid infielder. Her speed allows her to cover vast ground in the outfield, making difficult catches look effortless, while her reliability in the infield ensures key plays are made with precision. Alexis also has a powerful bat which contributes offensively, using her speed to turn hits into extra bases and apply pressure on the defense.' },
    { name: 'Peyton DeHaven', team: '18u-gerald', photo: 1, grad: 2028, pos: ['C', 'OF', '3B'], home: 'Berryville, VA', report: 'Peyton is a hardworking right handed hitter that manages her grades, works with her hitting coach, catches for her pitcher\'s lessons, and will still stay late to put in some reps and get there early to help set up. Strong arm catcher to control the run game and if she is in the outfield reads the ball off the bat extremely well to make a quick break. Aggressive base runner, methodical bat for contact to get her team a run or hit for power when needed. Experienced third baseman and short stop for her high school team as well.' },
    { name: 'Madyson Thacker', team: '18u-gerald', photo: 1, grad: 2028, pos: ['3B', '1B', 'RHP'], home: 'Winchester, VA', report: 'Mady is very methodical and extremely smooth. She thrives off her teammates energy and loves to see her team succeed. If the game is on the line she is who you hope is on deck! Mady does a lot of damage when she steps in the box with record breaking RBIs and home runs. Power hitter and is equally effective playing the corners or dominating the circle. She has a good work ethic and isn\'t afraid to ask questions and willing to learn. Her performance is just rock solid all around.' },
    { name: 'Sophia Zimmerman', team: '18u-gerald', photo: 1, grad: 2028, pos: ['SS', 'IF'], num: '00', home: 'Stephens City, VA', report: 'Sophia is a strong shortstop with a powerful bat and keen base running intelligence. Defensively, she exhibits exceptional range, quick reflexes, and a strong arm, making challenging plays look routine. Offensively, her powerful bat adds a consistent threat while, her sharp instincts on the bases allow her to capitalize on opportunities, advancing strategically and scoring crucial runs.' },
    { name: 'Brooke Hardy', team: '18u-gerald', photo: 1, grad: 2029, pos: ['OF', '2B'], home: 'Charles Town, WV', report: 'Fast describes Brooke the best. 2.8 Home to first and continues to get faster. Hard worker when no one is watching, she will take any advice that she gets and makes time to get better. You can physically see her confidence and skill grow. In the Outfield she will layout to make incredible catches or close a gap that should be a base hit any day. She is a great bunter and contact hitter that can focus on placement of the ball and moving runners or scoring RBI\'s. No sacrifice will ever hurt this girls feelings! Great team mate as well.' },
    { name: 'Reece Madagan', team: '18u-gerald', photo: 1, grad: 2029, pos: ['C', '1B', '3B'], home: 'Winchester, VA', report: 'Reece is a power hitter that can lay down a bunt at any given moment to surprise any defense. Always willing to learn and adjust with a loud outgoing personality. Great teammate very useful on defense, catching multiple games and going straight to corners on either side being very effective without a sign of fatigue. Strong arm catcher and very critical of everything she does, no shortage of heart or hustle in her. Has speed and laser focus!' },
    { name: 'Molly Maynard', team: '18u-gerald', photo: 1, pos: [] },
    { name: 'Katilyn Brannon', team: '18u-gerald', photo: 1, pos: [] },
    { name: 'Camryn Mallow', team: '18u-smoot', pos: [] },
    /* REAL: the club's "Players" page. It gives no team name for this list. */
    { name: 'Gabriella Gibson', grad: 2029, pos: ['P', 'OF'], num: '84', bt: 'R/R' },
    { name: 'Piper Hunt', grad: 2029, pos: ['P', '1B'], num: '13', bt: 'R/R' },
    { name: 'Beth Mantz', grad: 2029, pos: ['C', '3B'], num: '16', bt: 'R/R' },
    { name: 'Madi Settle', grad: 2029, pos: ['C', 'SS'], num: '1', bt: 'R/R' },
    { name: 'Bella Soltero', grad: 2029, pos: ['C', 'SS'], num: '25', bt: 'R/R' },
    { name: 'Leila Thyson', grad: 2029, pos: ['C', 'SS'], num: '22', bt: 'R/R' },
    { name: 'Sophie Valentine', grad: 2029, pos: ['2B', 'P'], num: '2', bt: 'R/R' },
    { name: 'Atlee Whittington', grad: 2029, pos: ['OF', '1B'], num: '3', bt: 'L/R' },
    { name: 'Brynna Wiseley', grad: 2029, pos: ['P', '1B'], num: '0', bt: 'R/R' },
    { name: 'Sophia Cissel', grad: 2030, pos: ['OF'], num: '92', bt: 'R/R' },
    { name: 'Alex Gibson', grad: 2030, pos: ['P', '2B'], num: '60', bt: 'R/R' },
    { name: 'Ayla Hall', grad: 2030, pos: ['P', 'OF'], num: '9', bt: 'R/R' },
    { name: 'Emily Mills', grad: 2030, pos: ['3B', '1B'], num: '8', bt: 'R/R' }
  ],

  /* SAMPLE */
  samplePlayer: {
    kv: [['Class', '2028'], ['Positions', 'SS / 2B'], ['Bats / throws', 'L/R'], ['Jersey', '12']],
    meas: [['Home to first', '2.9 sec'], ['Overhand velo', '61 mph'], ['Exit velo', '66 mph'], ['Pop time', 'n/a']],
    where: [['Mar 20 to 21', 'Sample spring showcase'], ['Jun 12 to 13', 'Sample exposure weekend'], ['Jul 17 to 18', 'Sample summer finale']]
  },

  /* REAL: both Hive Hardware pages. season, team, event, result, image, width, height */
  trophies: [
    ["2021-22", "16U Tirona", "USSSA Ice Cube Rumble 16U", "champ", "16u-tirona-usssa-ice-cube-rumble-16u", 1024, 731],
    ["2021-22", "14U Mayhew", "USSSA Girls Night Out 14U Open", "champ", "14u-mayhew-usssa-girls-night-out-14u-open", 1024, 878],
    ["2021-22", "16U Mills", "USSSA Winter Wonderland", "2nd", "16u-mills-usssa-winter-wonderland", 1024, 768],
    ["2021-22", "16U Mills", "USSSA Crown Trophy Fall Challenge NIT 16U B", "champ", "16u-mills-usssa-crown-trophy-fall-challenge-nit-16u-b", 1024, 683],
    ["2021-22", "16U Tirona", "USA Softball Frozen Finale D2/D3/JUCO Showcase 16U B", "champ", "16u-tirona-usa-softball-frozen-finale-d2-d3-juco-showcase-16", 1024, 731],
    ["2021-22", "16U Mills", "USSSA Rumble In The Dome 16U", "champ", "16u-mills-usssa-rumble-in-the-dome-16u", 1024, 512],
    ["2021-22", "16U Mills", "USSSA Beat the Snow 18U Open", "champ", "16u-mills-usssa-beat-the-snow-18u-open", 1024, 768],
    ["2021-22", "12U Gerald", "Softball Nation 12U Open", "2nd", "12u-gerald-softball-nation-12u-open", 1024, 789],
    ["2021-22", "12U Gerald", "USSSA Military Appreciation 12U B", "champ", "12u-gerald-usssa-military-appreciation-12u-b", 1024, 829],
    ["2021-22", "16U Tirona", "USA Softball College Exposure Showcase 16/18U Open", "2nd", "16u-tirona-usa-softball-college-exposure-showcase-16-18u-ope", 1024, 732],
    ["2021-22", "9U Fazenbaker", "Softball Nation All About the Pink 8U", "champ", "9u-fazenbaker-softball-nation-all-about-the-pink-8u", 1024, 872],
    ["2021-22", "14U Smoot", "Softball Nation Fall Festival Invitational", "champ", "14u-smoot-softball-nation-fall-festival-invitational", 1024, 812],
    ["2021-22", "16U Tirona", "USSSA Pumpkin Smash 16U Open", "2nd", "16u-tirona-usssa-pumpkin-smash-16u-open", 1024, 796],
    ["2021-22", "12U Gerald", "USA Softball Petersburg Invitational 12U Open", "2nd", "12u-gerald-usa-softball-petersburg-invitational-12u-open", 1024, 864],
    ["2021-22", "11U DeHaven", "USA Softball Pumpkin Spice Open 12U Open", "champ", "11u-dehaven-usa-softball-pumpkin-spice-open-12u-open", 1024, 680],
    ["2021-22", "11U DeHaven", "USSSA Breast Cancer Awareness NIT 12U \"B\" White Bracket", "champ", "11u-dehaven-usa-softball-pumpkin-spice-open-12u-open", 1024, 680],
    ["2021-22", "16U Tirona", "NIT Potomac River Clash 16U Open", "champ", "16u-tirona-usa-softball-nit-potomac-river-clash-16u-open", 1024, 731],
    ["2021-22", "14U Mayhew", "USSSA Stingrays Fall Classic 14U B", "2nd", "14u-mayhew-usssa-stingrays-fall-classic-14u-b", 1024, 822],
    ["2021-22", "14U Mayhew", "USSSA Madison Small 13U Open", "champ", "14u-mayhew-usssa-madison-small-13u-open", 1024, 748],
    ["2021-22", "16U Jackson", "Softball Nation Battle of the Bats 16U", "champ", "16u-jackson-softball-nation-battle-of-the-bats-16u", 1024, 582],
    ["2021-22", "14U Smoot", "Softball Nation Girls 14U", "2nd", "14u-smoot-softball-nation-girls-14u", 1024, 839],
    ["2021-22", "14U Smoot", "Softball Nation Girls Going Gold for Childhood Cancer 14U", "2nd", "14u-smoot-softball-nation-girls-going-gold-for-childhood-can", 1024, 749],
    ["2021-22", "11U DeHaven", "Softball Nation Girls Labor Day Invitational 12U Open", "champ", "11u-dehaven-softball-nation-girls-labor-day-invitational-12u", 1024, 765],
    ["2021-22", "12U Gerald & 11U DeHaven", "Musselman Tournament", "both", "12u-gerald-11u-dehaven-musselman-tournament", 1024, 483],
    ["2021-22", "16U Tirona", "USA Softball Fall Opener 16/18U Open", "2nd", "16u-tirona-usa-softball-fall-opener-16-18u-open", 1024, 732],
    ["2021-22", "14U Smoot", "Softball Nation Girls Throwdown Invitational 14U Gold", "champ", "14u-smoot-softball-nation-girls-throwdown-invitational-14u-g", 1024, 830],
    ["2020-21", "10U Wiley", "Myrtle Beach Youth Nationals", "2nd", "10u-wiley-myrtle-beach-youth-nationals", 1024, 869],
    ["2020-21", "14U Smoot", "Softball Nation VA Western State", "2nd", "14u-smoot-softball-nation-va-western-state", 1024, 827],
    ["2020-21", "8U Moxley", "Softball Nation Virginia Western State 8U", "2nd", "8u-moxley-softball-nation-virginia-western-state-8u", 1024, 794],
    ["2020-21", "16U Tirona", "VA USSSA Loudoun Firecracker NIT 16U Open", "champ", "16u-tirona-va-usssa-loudoun-firecracker-nit-16u-open", 1024, 732],
    ["2020-21", "12U Gerald", "Softball Nation Summer Slam 12U", "2nd", "12u-gerald-softball-nation-summer-slam-12u", 1024, 954],
    ["2020-21", "14U Smoot", "Softball Nation Summer Slam", "2nd", "14u-smoot-softball-nation-summer-slam", 1024, 698],
    ["2020-21", "8U Moxley", "Softball Nation Girls Diamond Fever", "champ", "8u-moxley-softball-nation-girls-diamond-fever", 1024, 727],
    ["2020-21", "14U Mills", "VA USSSA Loudoun Firecracker NIT 16U B Gold", "champ", "14u-mills-va-usssa-loudoun-firecracker-nit-16u-b-gold", 1024, 839],
    ["2020-21", "12U Mayhew", "Softball Nation Firecracker Summer Classic Invitational", "champ", "12u-mayhew-softball-nation-firecracker-summer-classic-invita", 1024, 862],
    ["2020-21", "12U Gerald", "Softball Nation Diamond Shoot Out", "champ", "12u-gerald-softball-nation-diamond-shoot-out", 1024, 1004],
    ["2020-21", "12U Gerald", "Softball Nation Girls Diamond Fever", "champ", "12u-gerald-softball-nation-girls-diamond-fever", 1024, 688],
    ["2020-21", "16U Jackson", "VA USSSA Loudoun Firecracker NIT 16U B Silver", "champ", "16u-jackson-va-usssa-loudoun-firecracker-nit-16u-b-silver", 1024, 698],
    ["2020-21", "12U Mayhew", "USSSA Summer Jam 12U \"B\" Super Regional", "champ", "12u-mayhew-usssa-summer-jam-12u-b-super-regional", 1024, 637],
    ["2020-21", "16U Tirona", "USSSA Virginia State \"B\" Tournament", "champ", "16u-tirona-usssa-virginia-state-b-tournament", 1024, 731],
    ["2020-21", "12U Mayhew", "USSSA NOVA NIT", "champ", "12u-mayhew-usssa-nova-nit", 1024, 552],
    ["2020-21", "8U Moxley", "Softball Nation Moorefield Madness", "champ", "8u-moxley-softball-nation-moorefield-madness", 1024, 772],
    ["2020-21", "12U Mayhew", "VA USSSA State Tournament 12U Open Division", "2nd", "12u-mayhew-va-usssa-state-tournament-12u-open-division", 1024, 683],
    ["2020-21", "8U Moxley", "Softball Nation Valley Bash Shoot-Out", "2nd", "8u-moxley-softball-nation-valley-bash-shoot-out", 1024, 771],
    ["2020-21", "10U Wiley", "USSSA Momma Won't Mind 10U Open", "champ", "10u-wiley-usssa-momma-won-t-mind-10u-open", 1024, 800],
    ["2020-21", "14U Mills", "Softball Nation Girls Rock'n it Invitational 14U", "champ", "14u-mills-softball-nation-girls-rock-n-it-invitational-14u", 1024, 736],
    ["2020-21", "14U Smoot", "USSSA VA State Championship 14U B Silver", "2nd", "14u-smoot-usssa-va-state-championship-14u-b-silver", 1024, 693],
    ["2020-21", "14U Smoot", "USSSA Stingrays Spring Classic Silver", "2nd", "14u-smoot-usssa-stingrays-spring-classic-silver", 1024, 686],
    ["2020-21", "12U Gerald", "USA Softball Cottontail Classic", "champ", "12u-gerald-usa-softball-cottontail-classic", 1024, 629],
    ["2020-21", "12U Mayhew", "USSSA Black-Eyed Susan 12U Open", "2nd", "12u-mayhew-usssa-black-eyed-susan-12u-open", 1024, 613],
    ["2020-21", "14U Mills", "Softball Nation Girls Frostbite Spring Training", "champ", "14u-mills-softball-nation-girls-frostbite-spring-training", 1024, 866],
    ["2020-21", "10U Wiley", "USSSA Stingrays Spring Classic Open 10U \"B\"", "2nd", "10u-wiley-usssa-stingrays-spring-classic-open-10u-b", 1024, 728],
    ["2020-21", "14U Smoot", "Softball Nation Moorefield Madness", "2nd", "14u-smoot-softball-nation-moorefield-madness", 1024, 702],
    ["2020-21", "12U Gerald", "Softball Nation Spring Training", "champ", "12u-gerald-softball-nation-spring-training", 1024, 768],
    ["2020-21", "14U Smoot", "USSSA Crushers Smackdown", "2nd", "14u-smoot-usssa-crushers-smackdown", 1024, 704],
    ["2020-21", "12U Mayhew", "USSSA Stingrays Spring Classic Open Division", "2nd", "12u-mayhew-usssa-stingrays-spring-classic-open-division", 1024, 507],
    ["2020-21", "10U Wiley", "USA Softball of TN: Break Out The Bats & Break The Ice", "champ", "10u-wiley-usa-softball-of-tn-break-out-the-bats-break-the-ic", 1024, 603],
    ["2020-21", "12U Mayhew", "USSSA Xplosion Kaboom Spring Classic Open Division", "2nd", "12u-mayhew-usssa-xplosion-kaboom-spring-classic-open-divisio", 1024, 636],
    ["2020-21", "14U Mills", "Softball Nation St. Patrick's Day Special", "2nd", "14u-mills-softball-nation-st-patrick-s-day-special", 1024, 768],
    ["2020-21", "14U Mills", "USSSA Crown Trophy Fall NIT \"B\" Division", "2nd", "14u-mills-usssa-crown-trophy-fall-nit-b-division", 1024, 686],
    ["2020-21", "12U Mayhew", "Softball Nation Warren Spring Opener 12U Open Gold", "champ", "12u-mayhew-softball-nation-warren-spring-opener-12u-open-gol", 1024, 726],
    ["2020-21", "10U Wiley", "USSSA Xplosion Kaboom Spring Classic", "2nd", "10u-wiley-usssa-xplosion-kaboom-spring-classic", 1024, 592],
    ["2020-21", "12U Gerald", "USSSA Freeze Bullying Class C", "champ", "12u-gerald-usssa-freeze-bullying-class-c", 1024, 811],
    ["2020-21", "14U Mills", "USA Softball TN: Break Out The Bats & Break The Ice", "2nd", "14u-mills-usa-softball-tn-break-out-the-bats-break-the-ice", 1024, 677],
    ["2020-21", "12U Mayhew", "Softball Nation Spring Training 12U Gold", "2nd", "12u-mayhew-softball-nation-spring-training-12u-gold", 1024, 745],
    ["2020-21", "10U Wiley", "Breast Cancer Awareness 10U \"C\" Division", "2nd", "10u-wiley-breast-cancer-awareness-10u-c-division", 1024, 568],
    ["2020-21", "12U Gerald", "Softball Nation Fall Festival 10U", "champ", "12u-gerald-softball-nation-fall-festival-10u", 1024, 1004],
    ["2020-21", "16U Tirona", "Girls Night Out", "2nd", "16u-tirona-girls-night-out", 1024, 778],
    ["2020-21", "14U Mills", "USSSA Battle at Legacy Park", "2nd", "14u-mills-usssa-battle-at-legacy-park", 1024, 683],
    ["2020-21", "12U Mayhew", "USSSA Freeze Bullying 12U Open", "2nd", "12u-mayhew-usssa-freeze-bullying-12u-open", 1024, 696],
    ["2020-21", "10U Wiley", "Strike Out Cancer Open Tournament", "champ", "10u-wiley-strike-out-cancer-open-tournament", 1024, 819],
    ["2020-21", "10U Wiley", "Stingrays Fall Classic \"C\" Division", "champ", "10u-wiley-stingrays-fall-classic-c-division", 1024, 768],
    ["2020-21", "12U Gerald", "Breast Cancer Awareness \"C\" Division", "champ", "12u-gerald-breast-cancer-awareness-c-division", 1017, 1024],
    ["2020-21", "16U Tirona", "USA Softball NOVA Fall Classic", "2nd", "16u-tirona-usa-softball-nova-fall-classic", 1024, 731],
    ["2020-21", "14U Mills", "NSA Appreciation 16U", "champ", "14u-mills-nsa-appreciation-16u", 1024, 723],
    ["2020-21", "12U Mayhew", "USSSA Stingrays Fall Classic \"B\" Division", "2nd", "12u-mayhew-usssa-stingrays-spring-classic-open-division", 1024, 507],
    ["2020-21", "12U Gerald", "USSSA Stingrays Fall Classic \"C\" Division", "2nd", "12u-gerald-usssa-stingrays-fall-classic-c-division", 1024, 890]
  ],

  /* REAL: Board of Directors page */
  board: [
    ['Eddie Jefferies', 'President'], ['Chad Gerald', 'Vice President'], ['Summer Marsten', 'Assistant Vice President'],
    ['Eric Rudden', 'Coaching Coordinator'], ['Jody Shull', 'Secretary and Director'], ['Jaime DeHaven', 'Treasurer and Director'],
    ['Alex Hannigan', 'Director'], ['Joseph Marsten', 'Director'], ['Burt Soltero', 'Director and Webmaster']
  ],

  /* REAL: Program page */
  promises: [
    'Display sportsmanship on the field at all times and against all opponents and umpires, setting a proper example for your daughter.',
    'Encourage your daughter, correct her, instruct her, but never demean her, regarding her play.',
    'Communicate openly with you and your daughter and put her in a position to succeed.',
    'Incorporate the instruction your daughter is receiving from hitting and pitching coaches.',
    'Provide a balanced environment of competitive instruction and play mixed with the right amount of fun to ensure their continued love of the game.',
    'Never overuse your daughter to the point of physical exhaustion or potential injury. Your daughter\'s health and well-being are foremost in our minds.'
  ],
  expects: [
    'Faithfully attend all practices, scrimmages and team meetings.',
    'Attend all scheduled tournaments and games.',
    'Discuss any absences or scheduling conflicts with the head coach.',
    'Put forth your best effort during all games and practices.',
    'Show respect for your teammates, your coaches, parents and fans.',
    'Demonstrate sportsmanship and respect for umpires and the opposing team.',
    'Have a positive attitude.',
    'Give your full attention to your coaches.'
  ],

  /* REAL: partners on the club's home page. third value = logo file */
  sponsors: [
    ['Preslee Real Estate', 'https://presleerealestate.com/', 'preslee'], ['MB Builders, Inc.', 'https://mbbuildersva.com/', 'mb-builders'],
    ['YHB CPAs & Consultants', 'https://yhbcpa.com/', 'yhb'], ['James River Equipment', 'https://www.jamesriverequipment.com', 'james-river'],
    ['Rhino Linings of Winchester', 'https://www.rhinoliningsofwinchester.com/', 'rhino'], ['F.O.E. Winchester Aerie #824', 'http://www.foe.com/', 'foe'],
    ['Stronghold Technology', '', 'stronghold'], ['Anthony\'s Pizza', '', 'anthonys'],
    ['Power Concepts Inc', 'http://www.powerconceptsinc.com', ''], ['Stuart M. Perry', 'https://stuartmperry.com/', ''],
    ['Martins Pumping Service LLC', 'https://martinspumpingservice.com/', ''], ['Larry Royston Septic Service', '', '']
  ],

  /* SAMPLE */
  schedule: [
    ['2027-03-20', '2027-03-21', 'Sample spring opener', '16U and 18U'], ['2027-04-10', '2027-04-11', 'Sample home weekend', '12U and 14U'],
    ['2027-04-24', '2027-04-25', 'Sample qualifier', 'All ages'], ['2027-05-08', '2027-05-09', 'Sample invitational', '12U'],
    ['2027-06-12', '2027-06-13', 'Sample college exposure weekend', '18U'], ['2027-06-26', '2027-06-27', 'Sample state tournament', 'All ages'],
    ['2027-07-17', '2027-07-18', 'Sample summer finale', '16U and 18U']
  ],
  tryouts: [['2027-08-07', '12U', '9:00 AM'], ['2027-08-07', '14U', '11:00 AM'], ['2027-08-08', '16U and 18U', '10:00 AM']],
  fees: [['12U', 900], ['14U', 1100], ['16U', 1300], ['18U', 1300]],
  adds: [['Extra jersey', 65], ['Bat bag', 80], ['Fan shirt', 25]],
  slots: ['5:00 PM', '6:15 PM', '7:30 PM'],
  week: {
    Mon: ['12U Jenkins', '14U Black', '18U Gold'], Tue: ['12U Ramey', '16U Crawford', ''], Wed: ['12U Rudden', '14U Fazenbaker', '18U Gerald'],
    Thu: ['12U Jenkins', '', '18U Smoot'], Fri: ['', '16U Crawford', ''], Sat: ['12U Ramey', '', '18U Gerald'], Sun: ['', '14U Black', 'Board meeting']
  },

  /* REAL facts from the club's pages, written up for this sample */
  news: [
    ['seniors', 'Players', 'Six from the class of 2027 on 18U Gerald', 'Carleigh Baugher, Olivia Butler, Alexis Edwards, Sophia Gerald, Kaylen Giza and Alexis Wagner are all listed in the class of 2027. Two catchers, a pitcher, both corners and a fast outfielder. Every one has a page with the scouting report the club wrote for her.', 'players.html', 'Players board', 'img/players/olivia-butler.webp'],
    ['teams', 'Teams', 'Nine teams for 2026-27', 'The club lists three teams at 12U, two at 14U, one at 16U and three at 18U for the season that runs from August through July.', 'teams.html', 'See the teams', ''],
    ['hardware', 'Hive Hardware', '41 titles in two seasons', 'The 2020-21 and 2021-22 trophy photos are all in one place now. Filter by season, age group or finish, and tap any picture to see the whole team.', 'trophies.html', 'Open the trophy wall', ''],
    ['partners', 'Community', 'Twelve partners behind the Swarm', 'The club lists twelve partners on its site. Players can also find their own sponsors and take part in fundraisers to bring down the cost of travel softball.', 'about.html#partners', 'Meet the partners', '']
  ]
};
