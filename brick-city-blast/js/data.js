/* Brick City Blast sample site content. Every block names the page it was read from (all read December 24, 2026). */
var BCB = {
  club: 'Brick City Blast',
  /* PO box and 501(c)(3): 2027 sponsorship form PDF on brickcityblast.com/forms */
  po: ['Brick City Blast', 'P.O. Box 24603', 'Huber Heights, Ohio 45424'],
  facebook: 'https://www.facebook.com/profile.php?id=100064782099995',
  clubEmail: 'brickcityblastbaseballclub@gmail.com', /* printed on the club's Facebook page */
  softballEmail: 'bcladyblast2025@gmail.com', /* printed with the 12U softball team on brickcityblast.com/team-4 */
  lisa: { name: 'Lisa Knueve', role: 'President and Treasurer', phone: '937-657-7718' }, /* brickcityblast.com/services-4 */

  /* here: 1 = no roster, dates or photo of its own yet, so its house opens on the street instead of on a page.
     https://www.brickcityblast.com/team-4 (coaches). House numbers are the age group. */
  teams: [
    { id: '8u', num: '8', age: '7U/8U', sport: 'Baseball', coach: 'Steve Banks', house: ['white', 'ranch'] },
    { id: '9u', num: '9', age: '9U', sport: 'Baseball', coach: 'Matt Wilcox', house: ['red', 'gable'],
      /* the team's 2027 spring page at Action Sports Center */
      roster: [['1', 'Wyatt S.', 'RF, CF'], ['2', 'Deuce B.', 'MIF, C'], ['3', 'Anthony T.', '3B, 1B'], ['6', 'Zaiden W.', 'MIF, Utility'], ['8', 'Lachlan C.', 'Utility'], ['16', 'Landon D.', 'CF, SS'], ['17', 'Graeson B.', 'C, 3B'], ['19', 'JT R.', 'LF, 2B'], ['22', 'Brayson H.', 'SS, LF'], ['75', 'Wyatt P.', 'Utility'], ['98', 'Kody F.', '1B, C']] },
    { id: '10u', num: '10', age: '10U', sport: 'Baseball', coach: 'Travis Grimm', house: ['buff', 'garage'],
      /* the same, for 10U */
      roster: [['3', 'Cam W.', 'C, RF'], ['4', 'Simon M.', '1B, LHP'], ['7', 'Grayson M.', 'Utility, MIF'], ['10', 'Jaxson D.', '1B, CF'], ['12', 'Nolan W.', 'SS, Utility'], ['22', 'Adam D.', '2B, Utility'], ['23', 'Jordy R.', 'Utility'], ['24', 'Luke A.', 'RHP, SS'], ['31', 'Maddex H.', 'Utility'], ['44', 'Beau G.', '1B, 3B'], ['79', 'Case A.', '1B, 3B']] },
    { id: '11u', num: '11', age: '11U', sport: 'Baseball', coach: 'Fred Mayberry', house: ['brown', 'two'],
      /* the same, for 11U */
      roster: [['1', 'Max R.', 'Utility, CF'], ['4', 'Brantley O.', 'OF, 2B'], ['5', 'Bently M.', 'C, RHP'], ['7', 'Emmett C.', '3B, Utility'], ['9', 'Ayden E.', '2B'], ['11', 'Korben E.', '1B, SS'], ['12', 'Myles P.', 'C, 2B'], ['27', 'Jayce S.', 'OF'], ['44', 'Deacon W.', 'C, 3B'], ['45', 'Dekker G.', '1B, Utility'], ['87', 'Carson D.', '1B, RHP'], ['99', 'Kye M.', 'SS, RHP']] },
    { id: '12u-softball', here: 1, num: '12', age: '12U', sport: 'Softball', coach: 'Josh Parker', house: ['orange', 'porch'] },
    { id: '14u', num: '14', age: '14U', sport: 'Baseball', coach: 'Matt Stiffler', house: ['deep', 'ranch'] },
    { id: '14u-softball', num: '14', age: '14U', sport: 'Softball', coach: 'Jim Marshall', house: ['slate', 'gable'] },
    { id: '15u-ross', here: 1, num: '15', age: '15U', sport: 'Baseball', coach: 'Joe Ross', house: ['buff', 'two'], tag: 'Ross' },
    { id: '15u-mervar', here: 1, num: '15', age: '15U', sport: 'Baseball', coach: 'Bill Mervar', house: ['red', 'porch'], tag: 'Mervar' }
  ],

  /* https://www.brickcityblast.com/services-4 (Contact page) */
  board: [
    { role: 'President and Treasurer', name: 'Lisa Knueve' },
    { role: 'Vice President', name: 'Freddie Mayberry' },
    { role: '2nd Vice President', name: 'Matt Stiffler' },
    { role: 'Board Member', name: 'Matt Wilcox' },
    { role: 'Board Member', name: 'Jonah Booher' }
  ],

  /* Spring 2027: each team's own page at Action Sports Center, plus each event page there for dates and place */
  places: { asc: ['Action Sports Center', '1103 Gateway Drive, Dayton, OH 45404'], dsc: ['Dayton Sports Complex', '4801 Salem Ave, Dayton, OH 45416'] },
  events: [
    { s: '2027-02-14', e: '2027-02-14', name: 'Dayton Indoor Blast', at: 'dsc', teams: ['9u'], note: 'One day, all indoors.' },
    { s: '2027-02-27', e: '2027-02-28', name: 'Ice Breaker', at: 'asc', teams: ['11u', '14u'], note: 'Three game guarantee.' },
    { s: '2027-02-28', e: '2027-02-28', name: 'Dayton Indoor Blast #2', at: 'dsc', teams: ['8u', '9u'], note: 'One day, all indoors.' },
    { s: '2027-03-05', e: '2027-03-07', name: 'Opening Day', at: 'asc', teams: ['14u'], note: 'Three game guarantee.' },
    { s: '2027-03-22', e: '2027-07-06', name: 'Action Baseball League', at: 'asc', teams: ['8u', '9u', '10u', '11u', '14u'], league: 1, nights: { '8u': 'Monday nights.', all: '8U plays Monday nights. 9U to 14U play Monday through Thursday.', one: 'Games Monday through Thursday.' }, note: '12 game guarantee, including the year end tournament June 21 to July 6.' },
    { s: '2027-04-30', e: '2027-05-02', name: 'Dinger De Mayo', at: 'asc', teams: ['9u', '10u'], note: '' },
    { s: '2027-05-21', e: '2027-05-23', name: 'Freaky Fast Classic', at: 'asc', teams: ['10u'], note: '' },
    { s: '2027-06-18', e: '2027-06-20', name: 'Brick City Wood Bat Classic', at: 'asc', teams: ['9u', '10u', '11u', '14u'], note: 'Three game guarantee. Wood bats only.' }
  ],

  /* fb = the club's own Facebook page; asc = Action Sports Center team pages */
  wins: [
    { t: '13U', big: '4-0', txt: 'St. Patrick\'s Day champions in Cincinnati', when: 'March 2026' },       /* fb Mar 15, 2026 */
    { t: '8U', big: '1st', txt: 'Champion City Strike Fest', when: 'June 2026' },                          /* fb June 14, 2026 */
    { t: '18U', big: '5-0', txt: 'Crooked Number Crusher champions in Bellefontaine', when: 'July 2025' }, /* fb July 14, 2025 */
    { t: '18U', big: '1st', txt: 'Brick City Blast Woodbat Tournament', when: 'June 2025' },               /* fb June 23, 2025 */
    { t: '11U', big: '5-0', txt: 'at the Freaky Fast Classic', when: 'May 2026', more: 1 },                /* asc 11u spring 2026 */
    { t: '11U', big: '3-0', txt: 'at the Siick Apparel Halloween Bash', when: 'October 2025', more: 1 },   /* asc 11u fall 2025 */
    { t: '11U', big: '3-0', txt: 'at the Fall Shootout', when: 'September 2025', more: 1 },                /* asc 11u fall 2025 */
    { t: '14U softball', big: '2nd', txt: 'played for the title at Fields of Fright and took second', when: 'October 2026' } /* fb Oct 12, 2026 */
  ],
  /* Season records at Action Sports Center, from each team page there (.500 or better shown) */
  records: [
    ['14-2-1', '11U', 'Fall 2025'], ['10-6', '14U', 'Spring 2026'], ['12-9-1', '13U', 'Spring 2026'], ['13-10', '8U', 'Spring 2026'], ['11-10-1', 'Our other 14U', 'Spring 2026']
  ],

  /* https://www.brickcityblast.com/sponsorships */
  sponsors: ['Amy Incorporated', 'PK Title LLC', 'Casey\'s', 'Advantage Plumbing & Drain Solutions', 'Buckeye Ecocare', 'Ford\'s Transmission', 'Chapel', 'G.A. Wintzer & Son Company', 'Vivid Electric & Services', 'TDS Restaurants Inc.', 'Los Pitayos LLC'],

  /* Towns on the 2027 9U, 10U and 11U rosters at Action Sports Center, as a list only. x, y in miles from Huber Heights. */
  towns: [['Huber Heights', 39.8439, -84.1247], ['Dayton', 39.7589, -84.1916], ['Vandalia', 39.8906, -84.1988], ['Fairborn', 39.8209, -84.0194], ['Enon', 39.8781, -83.9369], ['New Carlisle', 39.9362, -84.0255], ['Springfield', 39.9242, -83.8088], ['Tipp City', 39.9612, -84.1722], ['Troy', 40.0395, -84.2033], ['Piqua', 40.1448, -84.2424], ['Englewood', 39.8776, -84.3022], ['West Milton', 39.9626, -84.3280], ['Lewisburg', 39.8462, -84.5397], ['Centerville', 39.6284, -84.1594], ['Urbana', 40.1084, -83.7524], ['St. Paris', 40.1284, -83.9597], ['Wapakoneta', 40.5678, -84.1936]],

  /* Facebook page posts, 2025 and 2026, and the two field addresses printed there */
  hosted: [
    { id: 'rumble', name: 'Rip Rap Rumble', last: 'May 1 to 3, 2026', ages: '8U, 12U, 13U, 14U', fee: '', place: '6140 Rip Rap Rd, Dayton', month: 'Spring', img: 'black-rings-day', alt: 'A Blast team in black jerseys holding out their rings' },
    { id: 'bash', name: 'Brick City Halloween Bash', last: 'October 16 to 18, 2026', ages: '9U, 11U, 14U', fee: '$99 entry', place: '4140 Chambersburg Rd, Dayton', month: 'Fall', img: 'red-under-lights', alt: 'A Blast team in red under the lights' }
  ],
  fields: [
    ['Home field', '4140 Chambersburg Rd, Dayton, OH 45424'],
    ['Rip Rap fields', '6140 Rip Rap Rd, Dayton, OH 45424'],
    ['Action Sports Center', '1103 Gateway Drive, Dayton, OH 45404']
  ],

  news: [
    { d: 'December 5, 2026', h: 'We walked in the Huber Heights Christmas Parade', p: 'Coaches, parents and players turned out for this year\'s parade.' },
    { d: 'October 12, 2026', h: '14U Lady Blast at Fields of Fright', p: 'Played for the title at Fields of Fright and took second.', to: ['team-14u-softball.html', 'See the team'] },
    { d: 'October 2026', h: 'Halloween Bash at Chambersburg Road', p: 'Our fall tournament ran October 16 to 18 for 9U, 11U and 14U.' },
    { d: 'June 14, 2026', h: '8U wins the Champion City Strike Fest', p: '', to: ['wins.html', 'On the wall'] },
    { d: 'March 15, 2026', h: '13U goes 4-0 and wins St. Patrick\'s Day in Cincinnati', p: '51 runs scored on the weekend. Four allowed.', to: ['wins.html', 'See the team picture'] },
    { d: 'July 14, 2025', h: '18U goes 5-0 under the lights in Bellefontaine', p: 'Crooked Number Crusher champions.', img: '18u-lights-2025' },
    { d: 'June 23, 2025', h: '18U wins the Woodbat Tournament', p: 'Wood bats, red jerseys and a win in our own tournament.' }
  ],

  /* img/photos: club website home page gallery and the club's Facebook page. Captions say only what the picture or post shows. */
  photos: [
    ['red-rings', 'Red on red, rings out', 1300, 975], ['13u-mvp-2026', '13U, St. Patrick\'s Day champions, March 2026', 978, 732],
    ['stripes-rings', 'Stars and stripes jerseys', 1300, 975], ['lady-blast-14u-2026', '14U Lady Blast, October 2026', 590, 577], ['love-my-mom', 'Tournament champions in I Love My Mom shirts', 1300, 975],
    ['white-rings-dusk', 'One more ring before dark', 1041, 1300], ['finalist-yalls', '17/18U finalists at the Y\'alls Fireworks Frenzy', 1300, 975], ['red-under-lights', 'Under the lights', 1300, 975],
    ['black-rings-day', 'Black and red', 1300, 975], ['18u-lights-2025', '18U, champions in Bellefontaine, July 2025', 670, 417], ['white-rings-sun', 'Rings and red pants', 975, 1300],
    ['red-rings-bleachers', 'Eleven players, eleven rings', 1300, 975], ['18u-woodbat-2025', '18U, wood bat champions, June 2025', 1194, 742], ['red-rings-dirt', 'Coaches in the back row', 1300, 975],
    ['black-rings-evening', 'Somebody always lies down in front', 1300, 975], ['red-rings-night', 'Night game, five coaches, a lot of rings', 1300, 975], ['white-lights', 'Two in front this time', 975, 1300], ['18u-chalk', 'On the chalk', 1300, 975], ['stripes-sun', 'Straight into the sun', 1300, 975]
  ]
};
