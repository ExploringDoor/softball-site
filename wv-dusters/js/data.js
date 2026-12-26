/* West Virginia Dusters. Real facts only, each with the page it was read on (Dec 25, 2026).
   S  = https://www.westvirginiadusters.com
   FB = https://www.facebook.com/Wvdusters, with the date of the post
   FB16 = https://www.facebook.com/wvdusters04, the 16U Morrison page
   Every team moved up one age in the fall, so an 11U photo from May 2026 is the 12U of fall 2026. */
window.CLUB = {
  name: 'West Virginia Dusters',            // S footer
  place: 'Huntington, West Virginia',        // city only, on purpose
  since: 1996,                               // S home and S/history
  ages: '8U to 18U',                         // S home
  teamCount: 12,                             // S site menu
  email: 'wvdustersfp@gmail.com',            // S/contact
  phones: [                                  // S/contact, printed exactly like this, no titles
    { who: 'Steve Dillow', phone: '740-534-3857' },
    { who: 'Josh Morrison', phone: '740-646-4861' }
  ],
  facebook: 'https://www.facebook.com/Wvdusters',
  facebook16: 'https://www.facebook.com/wvdusters04',
  store: 'https://wvdusters-dillow.itemorder.com'   // S/14u-dillow, team store by Dan's Sport Shop
};

/* From here to there. Matched twice, all but the last one: the club or her college says Dusters, and
   the college prints her town. The first twelve ride the Duster on the home page, in this order.
   from the college page: town, school = high school, pos, honor, url = her page or the roster.
   short = the way the club writes the college on S/camps. nowShort = now, for the narrow table. */
window.PLAYERS = [
  // The college page says WV Dusters. First team all state 2022, same page.
  { name: 'Olivia Hylton', town: 'Pineville', state: 'WV', to: 'Fairmont State', pos: 'Pitcher', school: 'Wyoming East', honor: 'First team all state in 2022.', url: 'https://fightingfalcons.com/sports/softball/roster/olivia-hylton/8023' },
  // Dusters: caption on S/photo-gallery. Coach since June 26, 2023, 2026 season: https://herdzone.com/sports/softball/roster/coaches/morgan-zerkle/2146
  { name: 'Morgan Zerkle', town: 'Milton', state: 'WV', to: 'Marshall', now: "Now she\u2019s their head coach.", nowShort: 'Head coach there now.', honor: 'Played there 2014 to 2017, then Team USA and pro ball. Head coach at Marshall since June 2023.', url: 'https://herdzone.com/sports/softball/roster/coaches/morgan-zerkle/2146' },
  // Dusters: https://www.irontontribune.com/?p=410748 (2020 team list). Head coach of the 15U: S/14u-dillow
  { name: 'Addi Dillow', town: 'Coal Grove', state: 'OH', to: 'West Virginia State', short: 'WV State', now: 'Now she coaches our 15U.', school: 'Dawson-Bryant', honor: 'On the team 2022 to 2024.', url: 'https://wvsuyellowjackets.com/sports/softball/roster/2024' },
  // The college page says WV Dusters
  { name: 'Alexa Foresha', town: 'Follansbee', state: 'WV', to: 'Fairmont State', pos: 'Infield', school: 'Brooke', url: 'https://fightingfalcons.com/sports/softball/roster/alexa-foresha/8019' },
  // Club side: S/copy-of-16u-morrison
  { name: 'Cassidy Cummings', town: 'Ripley', state: 'WV', to: 'West Virginia State', short: 'WV State', pos: 'Infield', url: 'https://wvsuyellowjackets.com/sports/softball/roster/2026' },
  // Club side: Ironton Tribune 2020 team list
  { name: 'Hannah Wilson', town: 'Raceland', state: 'KY', to: 'West Virginia State', short: 'WV State', honor: 'On the 2022 team.', url: 'https://wvsuyellowjackets.com/sports/softball/roster/2022' },
  // Club side: S/copy-of-16u-morrison
  { name: 'Faith Heater', town: 'Weston', state: 'WV', to: 'Davis & Elkins', pos: 'Catcher and utility', school: 'Lewis County', url: 'https://senatornation.com/sports/softball/roster/2026' },
  { name: 'Ashlee Spence', town: 'Wheelersburg', state: 'OH', to: 'Shawnee State', pos: 'Infield', school: 'South Webster', honor: 'On the 2025 team.', url: 'https://ssubears.com/sports/softball/roster/2025' },
  { name: 'Alex Hill', town: 'Buffalo', state: 'WV', to: 'West Virginia State', short: 'WV State', pos: 'Pitcher', school: 'South Charleston', url: 'https://wvsuyellowjackets.com/sports/softball/roster/2026' },
  { name: 'Mianna Oglesby', town: 'Scott Depot', state: 'WV', to: 'University of Charleston', short: 'U of Charleston', pos: 'Outfield', school: 'Winfield', url: 'https://ucgoldeneagles.com/sports/softball/roster' },
  { name: 'Keegan Uhl', town: 'Millersburg', state: 'OH', to: 'Shawnee State', pos: 'Infield', school: 'West Holmes', url: 'https://ssubears.com/sports/softball/roster/2026' },
  { name: 'Abbie Deeds', town: 'Ironton', state: 'OH', to: 'Shawnee State', pos: 'Pitcher', school: 'Dawson-Bryant', url: 'https://ssubears.com/sports/softball/roster/2026' },
  // From here on: in the Hall of Education, not on the Duster.
  // The college page says WV Dusters. First team all state 2023, same page.
  { name: 'Sophia Frye', town: 'Charleston', state: 'WV', to: 'Fairmont State', pos: 'Catcher', school: 'South Charleston', honor: 'First team all state in 2023.', url: 'https://fightingfalcons.com/sports/softball/roster/sophia-frye/8845' },
  // The college page: "played summer ASA ball for the WV Dusters under Steve Hall"
  { name: 'Samantha Spurlock', town: 'Huntington', state: 'WV', to: 'Marshall', school: 'Huntington High', honor: 'Played summer ball for Steve Hall.', url: 'https://herdzone.com/sports/softball/roster/samantha-spurlock/3222' },
  // The college page says WV Dusters
  { name: 'Camryn Michallas', town: 'Huntington', state: 'WV', to: 'Marshall', school: 'Huntington High', honor: 'Played at Akron and Gulf Coast State first, then came home to Marshall.', url: 'https://herdzone.com/sports/softball/roster/camryn-michallas/7677' },
  // Club side: Ironton Tribune 2020 team list. Rio Grande names Emma Elkins of Logan, WV in 2024.
  { name: 'Emma Elkins', town: 'Logan', state: 'WV', to: 'Rio Grande' }
];

/* Twelve teams, widest turn of the Duster first. S site menu.
   Coaches: full names only where a page proves them, last name for the rest.
   who = coaches, first one is the one to call. line = what is true about them this season. */
window.TEAMS = [
  // Title: FB October 4, 2025. S/18u is an old page (2023 schedule): no number from it, call Steve
  { id: '18u-felty', name: '18U Felty', page: '18u-felty.html', photo: '18u-felty-2025',
    who: 'George Felty', call: ['Steve Dillow', '740-534-3857'],
    line: 'High school champions at our own Fall Classic in October 2025.' },
  // S/18u-morrison, headshots, roster and summer 2027 schedule all current
  { id: '16u-morrison', name: '16U Morrison', page: '16u-morrison.html', photo: '16u-morrison-2026',
    who: 'Josh Morrison, with Shawn Crum and Ryan Morrow', call: ['Josh Morrison', '740-646-4861'],
    line: 'Ten players from three states, and five big events in summer 2027.' },
  { id: '16u-jordan', name: '16U Jordan', who: 'Coach Jordan', line: 'One of our two 16U teams.' },
  // S/14u-dillow (coaches), FB July 2026 tryout posts ("non-parent head coaches"), FB October 5, 2026
  { id: '15u-dillow', name: '15U Dillow', page: '15u-dillow.html', photo: '14u-dillow-2026',
    who: 'Addi Dillow, with Steve Dillow and Josh Morrison', call: ['Addi Dillow', '740-646-4824'],
    line: 'Silver finalists in the high school division at our Fall Classic in October 2026.' },
  // FB October 5, 2026: "High School Division Gold Bracket Champions - WV Dusters-Eastham 2030/2031"
  // Music City: accepted list, https://tennesseefastpitch.com/news/default.html
  { id: '14u-eastham', name: '14U Eastham', who: 'Coach Eastham', more: ['See the Fall Classic', 'tournaments.html#fall-classic'],
    line: 'Classes of 2030 and 2031. They won the high school gold bracket at our Fall Classic in October 2026, and they are accepted for the Music City World Series near Nashville, July 6 to 10, 2027.' },
  // S/10u is an old page: no number from it, call Steve. FB October 5, 2026: "14u Champions - WV Dusters 14u-McDaniel"
  { id: '14u-mcdaniel', name: '14U McDaniel', who: 'Jack McDaniel', call: ['Steve Dillow', '740-534-3857'], more: ['See the Fall Classic', 'tournaments.html#fall-classic'],
    line: '14U champions at our Fall Classic in October 2026.' },
  // FB July 22, 2025, March 22, 2026 and May 31, 2026
  { id: '12u-bayes', name: '12U Bayes', page: '12u-bayes.html', photo: '10u-bayes-2025',
    who: 'Coach Bayes', line: 'NCS Nationals champions, Silver Division, as a 10U in July 2025.' },
  { id: '11u-miller', name: '11U Miller', who: 'Coach Miller', line: 'One of our two 11U teams.' },
  { id: '11u-gatrell', name: '11U Gatrell', who: 'Coach Gatrell', line: 'One of our two 11U teams.' },
  // FB February 22, April 5 and May 17, 2026
  { id: '10u-walizer', name: '10U Walizer', page: '10u-walizer.html', photo: '8u-walizer-2026',
    who: 'Coach Walizer', line: 'Won three tournaments in 2026 as an 8U.' },
  { id: '10u-gibson', name: '10U Gibson', who: 'Coach Gibson', line: 'One of our two 10U teams.' },
  // FB September 20, 2026
  { id: '8u-meade', name: '8U Meade', page: '8u-meade.html', photo: '8u-meade-2026',
    who: 'Coach Meade', line: 'New in fall 2026, and runner up that September.' }
];

/* 16U Morrison. S/18u-morrison: number, positions, high school and class as printed there, all "Uncommitted". */
window.SIXTEEN = [
  { no: 5, name: 'Sofie Emerick', pos: '1B, C', hs: 'Cabell Midland', st: 'WV', grad: 2030, img: 'sofie-emerick' },
  { no: 6, name: 'Brooklyn Anderson', pos: 'MIF, P', hs: 'Chesapeake', st: 'OH', grad: 2028, img: 'brooklyn-anderson' },
  { no: 8, name: 'Addalyn Woods', pos: 'SS, UTL', hs: 'Lawrence County', st: 'KY', grad: 2028, img: 'addalyn-woods' },
  { no: 12, name: 'Aylin Morrow', pos: '3B, UTL', hs: 'Wheelersburg', st: 'OH', grad: 2028, img: 'aylin-morrow' },
  { no: 14, name: 'Maddie Cornwell', pos: '2B, C', hs: 'Fairland', st: 'OH', grad: 2029, img: 'maddie-cornwell' },
  { no: 15, name: 'Lexi Crum', pos: '3B, 2B', hs: 'Lawrence County', st: 'KY', grad: 2028, img: 'lexi-crum' },
  { no: 18, name: 'Lilly Dunn', pos: 'OF, UTL', hs: 'Harrison County', st: 'KY', grad: 2029, img: 'lilly-dunn' },
  { no: 44, name: 'KJ Collins', pos: 'OF, SS', hs: 'Chesapeake', st: 'OH', grad: 2028, img: 'kj-collins' },
  { no: 50, name: 'Makenna Parcell', pos: '3B, 1B', hs: 'Sissonville', st: 'WV', grad: 2028, img: 'makenna-parcell' },
  { no: 99, name: 'Maddie Fuchs', pos: 'P, 1B', hs: 'New Albany', st: 'OH', grad: 2028, img: 'maddie-fuchs' }
];
/* Summer 2027, S/18u-morrison, "tentative and subject to change" */
window.SUMMER = [
  ['June 11 to 13', 'Laser Nation Summer Showcase', 'Columbus, Ohio'],
  ['June 18 to 20', 'Sheer Madness Showcase', 'North Ridgeville, Ohio'],
  ['June 25 to 27', 'Midwest Elite Invite', 'Marion, Ohio'],
  ['July 9 to 11', 'Buckeye RecruitFest', 'Columbus, Ohio'],
  ['July 16 to 18', 'Scenic City World Series', 'Chattanooga, Tennessee']
];

/* Greenchip Prospect Camp, S/camps. Everything here is the July 14, 2026 camp. */
window.CAMP = {
  price: 250, spots: 72, pitchers: 18,
  colleges: ['Marshall', 'Rio Grande', 'Fairmont State', 'Shawnee State', 'Glenville State', 'WV State', 'Pikeville', 'Davis & Elkins', 'KCU', 'WVU Tech', 'Morehead State', 'Bluefield State', 'Cal PA', 'Georgetown', 'Wilmington', 'Ohio', 'Ohio Christian', 'Muskingum', 'Northern Kentucky', 'Marietta'],
  day: {
    pitcher: [['8:15', 'Check in'], ['8:30', 'Warm up, then the pitching session'], ['9:00', 'Camp starts'], ['Lunch', 'Box lunch, and a recruiting talk for the parents'], ['3:30', 'Done']],
    other: [['9:00', 'Check in'], ['9:15', 'Warm up'], ['Lunch', 'Box lunch, and a recruiting talk for the parents'], ['3:30', 'Done']]
  }
};

/* Photos. file = img/p/<key>.webp, small = there is a smaller one for phones (-s).
   Captions say a team only when the club's post names it with that picture. Where the club posted
   several teams together, the caption names the tournament. The order on the Photos page is in js/pages.js. */
window.PHOTOS = {
  // FB October 5, 2026
  'fall-classic-2026': { w: 1281, h: 884, small: 1, cap: 'Dusters at the 2026 Strikeout Cancer Fall Classic. Grayson, Kentucky, October 2026.', alt: 'Ten Dusters in gray shirts hold out their rings around a trophy at sunset' },
  'fall-classic-2026-green': { w: 900, h: 731, small: 1, cap: 'Dusters under the lights at the 2026 Strikeout Cancer Fall Classic.', alt: 'Dusters in green shirts hold out their rings around a trophy at night' },
  'fall-classic-2026-30-years': { w: 900, h: 1001, small: 1, cap: 'The 30 Years shirts at the 2026 Strikeout Cancer Fall Classic.', alt: 'Dusters in navy 30 Years shirts hold out their rings with a trophy' },
  // FB September 20, 2026
  '8u-meade-2026': { w: 1169, h: 1012, small: 1, cap: '8U Meade, runner up in September 2026.', alt: '8U Meade in green with four coaches behind them' },
  // FB16 September 13, 2026
  '16u-morrison-2026': { w: 1505, h: 797, small: 1, cap: '16U Morrison in green and the other finalist in blue. Fastpitch Fall Classic, September 2026.', alt: '16U Morrison in green posing together with the other finalist in light blue' },
  // FB May 31, 2026
  '14u-dillow-2026': { w: 1171, h: 1001, small: 1, cap: 'Runner up at the Breeze Blast in Wellston, Ohio, May 2026. They were 14U then.', alt: 'Eleven Dusters in white pinstripes hold out their rings' },
  'bayes-bellamy-2026': { w: 1309, h: 837, small: 1, cap: '11U Bayes and 12U Bellamy, winner and runner up of the Autism Awareness Tournament. Grayson, May 2026.', alt: 'Two Dusters teams together on the infield at night' },
  // FB April 5, 2026
  '8u-walizer-2026': { w: 1100, h: 862, small: 1, cap: '8U Walizer, Easter Showdown champions, April 2026. They play 10U now.', alt: '8U Walizer in pinstripes holding a big blue champion belt, three coaches behind them' },
  // FB March 28, 2026
  'welcome-to-spring-2': { w: 1258, h: 945, small: 1, cap: 'Rings and a trophy at Welcome to Spring, March 2026.', alt: 'Ten Dusters in white and green hold out their rings' },
  'welcome-to-spring-3': { w: 1178, h: 1001, small: 1, cap: 'Dusters with a trophy at Welcome to Spring, March 2026.', alt: 'Dusters in green with three coaches and a trophy' },
  // FB October 4, 2025
  '18u-felty-2025': { w: 1278, h: 945, small: 1, cap: '18U Felty, high school champions at the 2025 Strikeout Cancer Fall Classic.', alt: 'Eleven Dusters in navy pinstripes hold out their rings around a 2025 trophy' },
  // FB July 22, 2025
  '10u-bayes-2025': { w: 1260, h: 945, small: 1, cap: '10U Bayes, NCS Nationals champions, Silver Division. Johnson City, Tennessee, July 2025.', alt: '10U Bayes with two coaches and a champion plaque' },
  // FB16 July 6, 2025
  '16u-morrison-2025': { w: 1308, h: 917, small: 1, cap: 'Josh Morrison\u2019s team at the Buckeye RecruitFest, July 2025.', alt: 'Ten Dusters in white pinstripes with medals around their necks' },
  // FB16 May 20, 2025
  '16u-morrison-run': { w: 972, h: 1225, small: 1, cap: 'On the bases, May 2025.', alt: 'A Dusters base runner in navy pinstripes' },
  // FB July 2025. Small on purpose: names can be read on the large original. Never on the Photos page.
  'greenchip-circle': { w: 470, h: 390, cap: 'Players from many clubs at Greenchip, July 2025.', alt: 'Campers in the shirts of many clubs line up around home plate' },
  'patch-30-years': { w: 585, h: 655, cap: 'The 30 year shirt.', alt: '30 Years Dusters West Virginia, 1996 to 2026, printed on navy cloth' },
  // S/photo-gallery
  'dusters-softballs': { w: 720, h: 720, cap: 'Dusters softballs.', alt: 'Six yellow softballs in a box, each with the Dusters logo' },
  // S/photo-gallery, captions there
  'steve-and-kelli': { w: 720, h: 960, cap: 'Steve Hall with his daughter Kelli.', alt: 'Steve Hall and his daughter Kelli, both dressed for the game' },
  'steve-teaching': { w: 1000, h: 1331, small: 1, cap: 'Steve Hall giving instruction.', alt: 'Steve Hall explains something to a Dusters batter in front of the dugout' },
  'steve-trophies': { w: 512, h: 730, cap: 'Steve Hall shaking hands at the trophies.', alt: 'Steve Hall in a green Dusters sweatshirt shakes a player\u2019s hand' },
  'michael-cooper': { w: 816, h: 612, cap: 'Michael Cooper giving instruction.', alt: 'Michael Cooper talks with number 21 on the infield' },
  'early-dusters': { w: 720, h: 540, cap: 'An early Dusters team.', alt: 'An early Dusters team in green with a tall trophy, pines behind them' },
  '03s-firecracker': { w: 750, h: 583, cap: 'The \u201903s, Firecracker Frenzy champions.', alt: 'Ten Dusters in green hold out their rings' },
  '04s-ohio-state': { w: 1136, h: 1083, small: 1, cap: 'The \u201904s, 16U Ohio State champions.', alt: 'Dusters with infield dirt on their uniforms hold out their rings, two coaches behind them' },
  '04s-back-to-school': { w: 1100, h: 1055, small: 1, cap: 'The \u201904s, runner up at the Back to School Finale.', alt: 'Nine Dusters with a runner up plaque' },
  '09s-top-gun': { w: 690, h: 730, cap: 'The \u201909s, Top Gun Summer World Series champions.', alt: 'Dusters in gray pinstripes hold up giant rings' },
  '10u-tom-dooley': { w: 960, h: 720, small: 1, cap: '10U, Tom Dooley Memorial champions, 2021.', alt: 'A 10U Dusters team with medals and a plaque' },
  '18u-tom-dooley': { w: 735, h: 583, cap: '18U, runner up at the Tom Dooley Memorial.', alt: 'An 18U Dusters team in navy with a plaque' },
  'six-03s': { w: 750, h: 906, cap: 'Six players from our \u201903 team.', alt: 'Six former teammates in the shirts of their schools' }
};

/* The menu, widest first. */
window.PAGES = [
  ['Teams', 'teams.html'],
  ['Tryouts', 'tryouts.html'],
  ['Hall of Education', 'hall-of-education.html'],   // their own name for the college list, S/hall-of-education
  ['Prospect camp', 'camp.html'],                     // S/camps
  ['Tournaments', 'tournaments.html'],                // S/tournaments and FB 2026
  ['Coaches', 'coaches.html'],
  ['History', 'history.html'],
  ['Photos', 'photos.html'],
  ['Contact', 'contact.html']
];
