/* All Aspects NWI Select. Everything here was read on Dec 24, 2026 from the club's own pages.
   HOME  = allaspectsbaseballandsoftballacademy.wordpress.com/  (last edited Sept 26, 2026)
   TRAVEL= .../all-aspects-shockers-baseball-part-time-full-time-baseball-travel-teams/
   FB    = facebook.com/AllAspectsBaseballandSoftballAcademy (posts dated in the comments) */
window.D = {
  club: 'All Aspects NWI Select',
  phone: '708-595-0919', tel: '+17085950919', email: 'allaspectsbryan@yahoo.com', // HOME
  addr: ['Triple Crown All Stars', '2208 US-41', 'Schererville, IN 46375'], // HOME
  fb: 'https://www.facebook.com/AllAspectsBaseballandSoftballAcademy',

  full: 'All Aspects Baseball and Softball Academy', // HOME, page title

  /* 2027 managers and roster needs: HOME "2027 Managers" and TRAVEL, read together.
     spot = the club lists an opening without naming a position. any = the club prints "all positions will be considered".
     11U: HOME (Sept 26) still says full. The newer FB flyer of Dec 21, 2026 asks for an 11U player, so it is open here. */
  teams: [
    { id: '9u', age: 9, mgr: 'Michael and Jessica Mallee', last: 'Mallee', spot: '2 roster spots open', line: '2 roster spots', long: 'Two roster spots are open.', say: 'has 2 roster spots open.' },
    { id: '11u', age: 11, mgr: 'Jeremey and Julia Ortiz', last: 'Ortiz', spot: 'Roster spot open', line: 'Looking for a player', long: 'This team is looking for a player.', say: 'is looking for a player.' },
    { id: '12u-holmes', age: 12, mgr: 'Ryan Holmes and Gary Roberts', last: 'Holmes and Roberts', full: true, line: 'Full' },
    { id: '12u-scudella', age: 12, mgr: 'John Scudella', last: 'Scudella', full: true, line: 'Full' },
    { id: '13u', age: 13, mgr: 'Andrew Sweetin and John Palaggi', last: 'Sweetin and Palaggi', full: true, line: 'Full' },
    { id: '14u', age: 14, mgr: 'Scott Holmes', last: 'Holmes', need: ['C', 'P'], ut: true, line: 'Catcher, utility and pitcher', long: 'A catcher, a utility player who also pitches, and players who only pitch.' },
    { id: '15u', age: 15, mgr: 'Pat Coe', last: 'Coe', need: ['P', 'SS', '2B', '1B', 'LF', 'CF', 'RF'], ut: true, any: true, spots: 'two spots', line: '2 players, all positions considered', long: 'Two players. Middle infield, first base, outfield and utility players who also pitch, and players who only pitch. All positions will be considered.' },
    { id: '17u-wiersema', age: 17, mgr: 'Chad Wiersema', last: 'Wiersema', any: true, spots: 'one spot', line: '1 player, all positions considered', long: 'One player. All positions will be considered.' },
    { id: '17u-graham', age: 17, mgr: 'Chris Graham', last: 'Graham', need: ['C', 'CF', 'P'], ut: true, line: 'Catcher, center field, utility, pitchers', long: 'A catcher, a center fielder, utility players who also pitch, and players who only pitch.' },
    { id: '18u', age: 18, mgr: 'Bryan Milburn', last: 'Milburn', need: ['C', 'P'], ut: true, line: 'Catcher, utility and pitcher', long: 'A catcher, a utility player who also pitches, and players who only pitch.' }
  ],

  /* TRAVEL page: season, practice, gear */
  youth: { name: '10U to 14U', games: '10 to 12 tournaments', when: 'April to July' },
  hs: { name: '15U to 18U', games: '6 to 8 tournaments', when: 'June and July' },
  gear: [['3', 'jerseys'], ['2', 'pants'], ['2', 'hats'], ['1', 'helmet'], ['1', 'backpack or rolling catcher bag']],
  indoor: [['Sparta Dome', 'Crown Point, Indiana', 'Team practice, 90 minutes a week'], ['Triple Crown All Stars', 'Schererville, Indiana', 'Hitting practice, 60 minutes a week']],
  outdoor: [['Rohrman Park', 'Schererville, Indiana'], ['Riverside Park', 'Hammond and Munster, Indiana'], ['Dowling Park', 'Hammond, Indiana'], ["Fireman's Park", 'Monee, Illinois'], ['Heritage Park', 'Crete, Illinois']], // HOME
  schools: { Indiana: ['Lake Central', 'Hanover Central', 'Crown Point', 'Andrean', 'Munster', 'Highland', 'Boone Grove', 'Chesterton', 'Lowell', 'Bishop Noll', 'Hammond', 'Kankakee Valley', 'Griffith', 'Portage', 'Valparaiso', 'North Newton'],
    Illinois: ['Homewood-Flossmoor', 'Marian Catholic', 'Lincoln-Way West', 'St. Laurence', 'T.F. South', 'Crete-Monee', 'Beecher', 'Whitney Young', 'Bloom'] },

  /* Instructors: site menu plus each instructor's page. does: b = baseball, s = softball */
  staff: [
    { id: 'bryan', name: 'Bryan Milburn', role: 'Owner. Baseball and softball', b: ['hit', 'pitch', 'catch', 'field'], s: ['hit', 'pitch', 'catch', 'field'], short: 'Hitting, throwing, pitching and fielding', img: ['bryan-milburn.webp', 960, 686, 'Bryan in 2012'],
      bio: ['Started All Aspects in 2007 and has been teaching baseball and softball here ever since. He specializes in hitting, overhand throwing, pitching and fielding.', 'Assistant varsity coach at Crete-Monee High School since 2022, with two Southland Conference championships. Assistant coach with the USA-LABC 18U team, with gold medals in Santo Domingo in 2024, 2025 and 2026.', 'President of the Crete Area Youth Baseball Softball Association since 2010 and of the Will/Kan Baseball League since 2014. He runs NWI Select and manages the 18U team.'] }, // /bryan-milburn/
    { id: 'paski', name: 'Pascual Santiago', role: 'Baseball, ages 7 to college and pro', b: ['pitch', 'field', 'hit'], s: [], short: 'Pitching, fielding, hitting and fundamentals',
      bio: ['Coach Paski has more than 20 years in the game, from high school up to pro ball. He has been bullpen coach for the Gary RailCats, pitching coach for the Joliet Slammers and bench coach for the Windy City ThunderBolts.', 'Head coach at Prairie State College from 2019 to 2022. In 2017 he managed the Old Orchard Beach Surge and was an all star manager in the Empire League.'] }, // /pascual-santiago/
    { id: 'tom', name: 'Tom Hansen', role: 'Baseball and softball', b: ['hit', 'pitch'], s: ['hit', 'pitch'], short: 'Hitting, pitching and fundamentals', img: ['tom-hansen.webp', 472, 354, 'Tom teaching hitting at the academy, from the 2016 photos'],
      bio: ['More than 24 years of teaching hitting, pitching and fundamentals in both games. Players he has coached have gone on to play in high school and college, and some were drafted.'] }, // /tom-hansen/
    { id: 'angela', name: 'Angela Williams', role: 'Softball', b: [], s: ['pitch'], short: 'Softball pitching and fundamentals', img: ['angela-williams.webp', 640, 780, ''],
      bio: ['Played college softball at Northern Illinois and at Reinhardt University, where her teams won two conference championships while she played third, short and the outfield.', 'Assistant varsity coach at Homewood-Flossmoor High School and director of softball for Royals Elite.'] }, // /genna-locicero-softball/ (page is about Angela Williams)
    { id: 'aaron', name: 'Aaron Cook', role: 'Baseball', b: ['catch', 'pitch', 'hit'], s: [], short: 'Catching, pitching and hitting', bio: ['Works with catchers, pitchers and hitters.'] } // site menu
  ],
  price: { 30: 45, 60: 80 }, // HOME, 30 and 1 hour lesson pages
  gifts: [25, 50], // /gift-certificates/

  /* The spots on the field. a = what a lesson there is called */
  spots: {
    P: { n: 'Pitcher', a: 'pitch', l: 'Pitching', x: 187.5, y: 288 }, C: { n: 'Catcher', a: 'catch', l: 'Catching', x: 187.5, y: 397 },
    '1B': { n: 'First base', a: 'field', l: 'Fielding', x: 279, y: 264 }, '2B': { n: 'Second base', a: 'field', l: 'Fielding', x: 236, y: 215 },
    '3B': { n: 'Third base', a: 'field', l: 'Fielding', x: 96, y: 264 }, SS: { n: 'Shortstop', a: 'field', l: 'Fielding', x: 139, y: 215 },
    LF: { n: 'Left field', a: 'field', l: 'Fielding', x: 66, y: 146 }, CF: { n: 'Center field', a: 'field', l: 'Fielding', x: 187.5, y: 112 }, RF: { n: 'Right field', a: 'field', l: 'Fielding', x: 309, y: 146 },
    BAT: { n: 'Hitter', a: 'hit', l: 'Hitting', x: 131, y: 366 }
  },
  aspects: { hit: ['Hitting', ['BAT']], pitch: ['Pitching', ['P']], catch: ['Catching', ['C']], field: ['Fielding', ['1B', '2B', '3B', 'SS', 'LF', 'CF', 'RF']] },

  /* Winter camps: FB post, December 2026. Triple Crown, Schererville. */
  camps: {
    base: { t: 'Baseball camp', who: 'Ages 10 to 14', note: '$55 a session, $100 for both on the same day, $190 for all four.', s: [
      ['m-p', 'Mon', 'Dec 28', 'Pitching', '10:00 to 11:30 AM'], ['m-h', 'Mon', 'Dec 28', 'Hitting', '12:00 to 1:30 PM'],
      ['w-p', 'Wed', 'Dec 30', 'Pitching', '10:00 to 11:30 AM'], ['w-h', 'Wed', 'Dec 30', 'Hitting', '12:00 to 1:30 PM']] },
    soft: { t: 'Softball camp', who: '10U through 14U', note: '$60 a day. Pitching and hitting both days.', s: [
      ['m-s', 'Mon', 'Dec 28', 'Pitching and hitting', '2:00 to 3:30 PM'], ['w-s', 'Wed', 'Dec 30', 'Pitching and hitting', '2:00 to 3:30 PM']] }
  },

  /* Results. FB captions, plus what the plaque or banner in the photo says. Highlights only.
     May 2026: the certificate says Purdue Invitational and the FB caption says Purdue Opener, so the title only says where.
     July 2026 17U: FB names the Kerry Wood Northside Showcase, the plaque in the photo cannot be read, so no event name here.
     July 2026 16U: the plaque reads Runner-Up, Team Exposure, Last Summer Showcase, Purdue University Northwest. */
  wins: [
    { y: 2026, when: 'May 2026', team: '16U Wiersema', t: 'Champions at Purdue Northwest', d: 'Four games, four wins.', plate: 'Champions', img: 'purdue-2026.webp', w: 1400, h: 806 },
    { y: 2026, when: 'June 2026', team: '16U Quaderer', t: "Father's Day Classic champions", d: 'A Team Exposure tournament. The home plate went home with them.', plate: 'Champions', img: 'fathers-day-2026.webp', w: 1400, h: 934 },
    { y: 2026, when: 'July 2026', team: '16U Quaderer', t: 'Game Day USA Super Regional champions', d: 'Won in Aurora, Illinois. Rings all around.', plate: 'Champions', img: 'super-regional-2026.webp', w: 1400, h: 1050 },
    { y: 2026, when: 'July 2026', team: '17U Milburn', t: '18U division champions', d: 'The 17U team won it playing up in the 18U division.', plate: 'Champions', img: 'champions-17u-2026.webp', w: 1500, h: 1211 },
    { y: 2026, when: 'July 2026', team: '16U Wiersema', t: 'Last Summer Showcase runner up', d: 'A Team Exposure tournament at Purdue Northwest.', plate: 'Runner up', img: 'runner-up-2026.webp', w: 1400, h: 1311 },
    { y: 2025, when: '2025', team: '15U', t: 'Purdue Opener champions', d: 'A Team Exposure tournament at Purdue Northwest.', plate: 'Champions', img: 'purdue-opener-2025.webp', w: 1063, h: 776 },
    { y: 2025, when: 'July 2025', team: '15U Wiersema', t: 'ETS Sports champions', d: 'Won in Lakeville, Indiana.', plate: 'Champions', img: 'ets-2025.webp', w: 999, h: 670 },
    { y: 2025, when: '2025', team: '16U', t: 'Bombsquad champions', d: '', plate: 'Champions', img: 'bombsquad-2025.webp', w: 564, h: 425 },
    { y: 2025, when: 'July 2025', team: 'NWI Select', t: 'Game Day USA Silver Series finalist', d: '', plate: 'Finalist', img: 'silver-series-2025.webp', w: 1158, h: 804 },
    { y: 2024, when: '2024', team: '16U', t: 'Battle by the Lake champions', d: 'Augie Schmidt Field at Carthage College, Kenosha, Wisconsin.', plate: 'Champions', img: 'carthage-2024.webp', w: 1400, h: 1188 }
  ],
  /* /triple-a-fall-high-school-baseball-team/ and /bryan-milburn/ */
  older: [
    ['2019', 'Champions of the Crown Point High School Babe Ruth Fall League and the Ho Chunk Fall Sunday League.'],
    ['2018', 'Three fall high school teams. Runner up at the Rob Mackey tournament.'],
    ['2017', 'Runner up at the Rob Mackey tournament. Second place in both the Saturday and Sunday leagues.'],
    ['2016', 'Rob Mackey tournament champions, 5 and 0, and a 13 and 2 fall league season.'],
    ['2015', 'The fall high school team goes 11 and 4 and takes second in the Saturday league tournament.'],
    ['2007', 'Bryan Milburn opens All Aspects and starts running travel teams.']
  ],
  news: [
    { d: 'December 21, 2026', t: 'Winter break tryouts for 2027 openings', b: ['Private tryouts are open over winter break for the spring and summer 2027 teams. We still need a 9U player, an 11U player, a 14U catcher, a 15U player and a catcher for 17U or 18U.', 'Utility players and players who only pitch are welcome too. Call or text Bryan Milburn to set one up.'], a: ['Ask for a tryout', 'tryouts.html'] },
    { d: 'December 2026', t: 'Baseball and softball camps on December 28 and 30', b: ['Two days at Triple Crown in Schererville. Baseball pitching is 10:00 to 11:30 and hitting is 12:00 to 1:30, for ages 10 to 14. Softball pitching and hitting is 2:00 to 3:30, for 10U through 14U.'], a: ['Pick your sessions', 'camps.html'] },
    { d: 'July 27, 2026', t: '17U plays up and wins the 18U division', b: ["Bryan Milburn's 17U team took home the champions plaque, and Chad Wiersema's 16U team was runner up at the Last Summer Showcase at Purdue Northwest."], img: 'champions-17u-2026.webp', w: 1500, h: 1211, a: ['See the summer', 'champions.html'] },
    { d: 'July 20, 2026', t: '16U wins the Game Day USA Super Regional', b: ["Sean Quaderer's 16U team won in Aurora, Illinois and closed the summer at 14 and 12."], img: 'super-regional-2026.webp', w: 1400, h: 1050 },
    { d: 'May 31, 2026', t: '16U opens with a title at Purdue Northwest', b: ["Chad Wiersema's 16U team went 4 and 0 and came home with the championship."], img: 'purdue-2026.webp', w: 1400, h: 806 }
  ],
  photos: [
    ['purdue-2026.webp', '16U Wiersema, champions at Purdue Northwest, May 2026', 1400, 806], ['sparta-dome.webp', 'Sparta Dome, Crown Point', 1400, 1050],
    ['super-regional-2026.webp', '16U Quaderer, Game Day USA Super Regional champions, July 2026', 1400, 1050], ['champions-17u-2026.webp', '17U Milburn, 18U division champions, July 2026', 1500, 1211],
    ['fathers-day-2026.webp', "16U Quaderer, Father's Day Classic champions, June 2026", 1400, 934], ['bleachers-2026.webp', 'NWI Select, summer 2026', 1116, 868],
    ['runner-up-2026.webp', '16U Wiersema, Last Summer Showcase runner up, July 2026', 1400, 1311], ['carthage-2024.webp', '16U, Battle by the Lake champions, Carthage College, 2024', 1400, 1188],
    ['purdue-opener-2025.webp', '15U, Purdue Opener champions, 2025', 1063, 776], ['ets-2025.webp', '15U Wiersema, ETS Sports champions, July 2025', 999, 670],
    ['silver-series-2025.webp', 'Game Day USA Silver Series finalist, July 2025', 1158, 804], ['camp-fastpitch.webp', 'Fastpitch camp, from the 2016 photos', 960, 720],
    ['fall-2018.webp', 'Fall high school team, 2018', 960, 720]
  ]
};
