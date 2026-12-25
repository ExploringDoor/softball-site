/* Rip City USA Softball sample. Everything here was read on Dec 24, 2026.
   Players 14 and under: first name and last initial only, everywhere. */
const RC = {};

/* https://www.ripcityusa.com/parent-resources/contact-us/30064 */
RC.contact = {
  name: 'Mollie Watson', role: 'Director of Softball Operations', phone: '978-290-7499', email: 'mollie@ripcityusa.com',
  place: 'The Sports Factory', street: '6 Old Elm Street', town: 'Salisbury, MA 01952', placePhone: '978-499-0063', placeEmail: 'ali@ripcityusa.com',
  map: 'https://www.google.com/maps/search/?api=1&query=The+Sports+Factory+6+Old+Elm+Street+Salisbury+MA+01952',
  facebook: 'https://www.facebook.com/ripcityusa/', instagram: 'https://www.instagram.com/ripcityusasoftball', x: 'https://twitter.com/SoftballRip',
  baseball: { phone: '978-499-0063', email: 'bb@ripcityusa.com' }
};

/* Results: each team's feed on ripcityusa.com/team/272907 to /team/272914 (title and record as the club posted them).
   Game scores and dates: playfpn.com/events/team/ 212337 (10U Watson), 212341 (12U), 212346 (13U), 212349 (14U), 212335 (10U Chiaradonna), 212339 (11U). */
RC.results = [
  { id: 'halloween', team: '13u-beaudoin', event: 'KP Pride Halloween Bash', rec: '6-0', won: true, up: '14U', img: '13u-halloween.webp', w: 1212, h: 812, note: 'Unbeaten in six, with a walk off win in the final.' },
  { id: 'mash', team: '10u-watson', event: 'GSE Monster Mash Bash', rec: '5-0', won: true, date: 'October 31', img: '10u-monster-mash.webp', w: 1000, h: 737 }, /* no game list on purpose: one of the five games was against the club's other 10U team */
  { id: 'norton', team: '10u-watson', event: 'Nightmare on Norton Ave', rec: '6-0', won: true, img: '10u-norton.webp', w: 1000, h: 756 },
  { id: 'thriller', team: '10u-watson', event: 'NH Lightning Thriller', rec: '5-0', won: true, img: '10u-thriller.webp', w: 1000, h: 750 },
  { id: 'nightmare', team: '14u-penniman', event: 'Welcome to Our Nightmare', rec: '2-1', won: false, img: '14u-nightmare.webp', w: 1000, h: 697, note: 'Finalists in a schedule cut short by rain.' },
  { id: 'columbus', team: '12u-penniman', event: 'KP Pride Columbus Day Clash', rec: '6-0', won: true, up: '14U', img: '12u-columbus.webp', w: 1000, h: 693 },
  { id: 'rule10', team: '10u-watson', event: 'FPN Women Rule the Field', rec: '5-1', won: false, date: 'October 10', img: '10u-women-rule.webp', w: 1090, h: 868, note: 'Finalists. The one loss was 9-8.',
    games: [['W', 11, 0, 'CT Stars 10U Holland'], ['W', 9, 2, 'Connecticut Charge 10u'], ['W', 8, 3, 'Bethlehem Burn'], ['L', 8, 9, 'Bethlehem Burn'], ['W', 5, 3, 'Gap2Gap 10u'], ['W', 9, 2, 'CT Stars 10U Holland']] },
  { id: 'rule13', team: '13u-beaudoin', event: 'FPN Women Rule the Field', rec: '5-2', won: false, date: 'October 10', img: '13u-women-rule.webp', w: 949, h: 1000,
    games: [['W', 16, 2, 'CT Charmers 14U Larsen'], ['W', 11, 1, 'CT Stars Fastpitch Kafka 13U'], ['L', 1, 5, 'Polar Crush DiMento'], ['W', 6, 1, 'CD Crossfire 14U'], ['W', 4, 0, 'Capital District Fusion Jon'], ['L', 2, 4, 'Rhody Waverunners 14u'], ['W', 3, 2, 'NE Hurricanes 13U Young']] },
  { id: 'pumpkins', team: '14u-penniman', event: 'FPN Smashing Pumpkins', rec: '6-1', won: true, up: '16U', date: 'October 3', img: '14u-pumpkins.webp', w: 1152, h: 810, note: 'Four straight wins on Sunday to take the 16U title.',
    games: [['L', 2, 5, 'CT Lightning 14u National'], ['W', 7, 3, 'Lady Dukes CT Mihalek'], ['W', 14, 0, 'Storm'], ['W', 3, 2, 'USA Upstate 16U'], ['W', 4, 1, 'Lady Dukes CT Banks'], ['W', 8, 5, 'CT Lightning 14u National'], ['W', 11, 1, 'Chiefs Fastpitch Tfelt']] },
  { id: 'chill', team: '13u-beaudoin', event: 'Miss Shen Fall Chill', rec: '6-1', won: true, date: 'October 2', img: '13u-fall-chill.webp', w: 1000, h: 722, note: 'Seven games in New York, 83 runs scored.',
    games: [['W', 10, 0, 'Miss Shen Destroyers'], ['W', 16, 1, 'Guilderland Wolfpack'], ['L', 2, 10, 'Lady Dukes Dean 14U'], ['W', 23, 7, 'Lady Dukes Dean 14U'], ['W', 7, 6, 'Miss Shen Hurricanes'], ['W', 10, 1, 'Empire State Huskies Rockland 13U'], ['W', 15, 4, 'LI Pride Fastpitch']] },
  { id: 'slamboree', team: '8u-lil-rippers', event: 'Rochester Slamboree', rec: '4-0', won: true, img: '8u-slamboree.webp', w: 1000, h: 750 },
  { id: 'campo', team: '8u-lil-rippers', event: 'Ronald G. Campo Memorial Tournament', rec: '4-1', won: true, img: '8u-campo.webp', w: 1000, h: 830 },
  { id: 'fallball', team: '12u-penniman', event: "FPN It's Fall Ball Y'all", rec: '5-0', won: true, date: 'September 12', img: '12u-fall-ball.webp', w: 1000, h: 743, note: 'Outscored five opponents 47 to 4.',
    games: [['W', 12, 1, 'CT Barracudas 12U Trice'], ['W', 12, 1, 'CT Lightning 12U'], ['W', 5, 0, 'Prime RI 12U'], ['W', 11, 2, 'CT Diamond Club 12U Black'], ['W', 7, 0, 'NE Elite 12U Blackman']] }
];

/* Teams: ripcityusa.com menu, /team/ID pages (staff) and /team/ID/roster (numbers).
   Head coaches for 12U, 14U and Gold National: /about/our-coaching-staff/30057.
   Rankings: playfpn.com/events/rankings, 2027 season, read Dec 24, 2026. */
RC.teams = [
  { id: '8u-lil-rippers', age: '8U', name: "Lil' Rippers", full: "8U Lil' Rippers", head: 'Mollie Watson', staff: ['Brittany Gibbs', 'Sarah Robinson'], night: 4,
    roster: [[1, 'Annalya R.'], [2, 'McKenna B.'], [3, 'Gia D.'], [4, 'Jordan G.'], [6, 'Emma D.'], [7, 'Grace V.'], [9, 'Paige T.'], [10, 'Faye V.'], [16, 'Brynlie B.'], [17, 'Brooklynn M.'], [22, 'Eleanor S.'], [24, 'Ayla M.'], [32, 'Nina C.']],
    photo: ['8u-campo.webp', 1000, 830, "The 8U Lil' Rippers, champions at the Ronald G. Campo Memorial Tournament."] },
  { id: '10u-chiaradonna', age: '10U', name: 'Chiaradonna', full: '10U Chiaradonna', head: 'Matt Chiaradonna', staff: ['Derek Martin'], night: 3,
    roster: [['00', 'Chloe M.'], [2, 'Chloe J.'], [3, 'Tanner A.'], [9, 'Skylar B.'], [10, 'Emma D.'], [11, 'Norah M.'], [18, 'Mila R.'], [44, 'Zoe V.'], [57, 'Brooklyn S.'], [95, 'Dakota B.'], [99, 'Summer M.']],
    recs: [['3rd', 'Rochester Howler', 'October 24']] }, /* no team photo on the club's pages, so the roster itself is the picture */
  { id: '10u-watson', age: '10U', name: 'Watson', full: '10U Watson', head: 'Mollie Watson', staff: ['Sarah Robinson'], night: 3,
    roster: [[1, 'Khloe K.'], [4, 'Ariana D.'], [6, 'Emma A.'], [7, 'Victoria M.'], [12, 'Autumn B.'], [13, 'Ivy O.'], [14, 'Sarah T.'], [15, 'Lorali B.'], [17, 'Alijah M.'], [21, 'Tenley M.'], [24, 'Brynn H.']],
    also: ['Ranked 1st of 14 teams in 10U B on Fastpitch Nation, December 24, 2026.'],
    photo: ['10u-thriller.webp', 1000, 750, '10U Watson with the trophies from the NH Lightning Thriller.'] },
  { id: '11u-myers', age: '11U', name: 'Myers', full: '11U Myers', head: 'Tom Myers', staff: ['Harlee-Ann Palmer'], night: 2,
    roster: [['00', 'Stella N.'], [2, 'Avary D.'], [5, 'Adriana C.'], [8, 'Paisley K.'], [11, 'Alaina K.'], [13, 'Kasey P.'], [14, 'Angelina C.'], [15, 'Nicole R.'], [17, 'Lila G.'], [21, 'Hadleigh B.'], [37, 'Reagan W.'], [99, 'Quinn R.']],
    recs: [['3-2', 'Miss Shen Fall Chill', 'October 16, all five games against 12U teams']] }, /* playfpn.com team 212339; no team photo posted */
  { id: '12u-penniman', age: '12U', name: 'Penniman', full: '12U Penniman', head: 'George Penniman', staff: [], night: 2,
    roster: [['0', 'Ariana D.'], ['06', 'Aria P.'], [3, 'Khloe G.'], [7, 'Abigail P.'], [9, 'Tatum C.'], [14, 'London M.'], [16, 'Ryleigh S.'], [17, 'Aria T.'], [22, 'Joey G.'], [23, 'Clara F.'], [31, 'Elizabeth F.'], [33, 'Ainsley C.']],
    also: ['Ranked 3rd of 7 teams in 12U A on Fastpitch Nation, December 24, 2026.'],
    photo: ['12u-fall-ball.webp', 1000, 743, "12U Penniman, unbeaten at the FPN It's Fall Ball Y'all."] },
  { id: '13u-beaudoin', age: '13U', name: 'Beaudoin', full: '13U Beaudoin', head: 'Rob Beaudoin', staff: ['Frank Gassiraro'], night: 1,
    roster: [[2, 'Shanell D.'], [4, 'Madi R.'], [6, 'Emma S.'], [10, 'Natalia C.'], [13, 'Katie C.'], [18, 'Olivia T.'], [19, 'Stella B.'], [23, 'Bella W.'], [29, 'Eleanor V.'], [88, 'Alexia D.'], [99, 'Reagan S.']],
    photo: ['13u-trophy.webp', 912, 868, '13U Beaudoin with the trophy they brought home from New York.'] },
  { id: '14u-penniman', age: '14U', name: 'Penniman', full: '14U Penniman', head: 'George Penniman', staff: ['Rich Simons', 'Maddy Moore'], night: 1,
    roster: [[6, 'Francesca I.'], [7, 'Victoria B.'], [8, 'Amelia R.'], [9, 'Halle B.'], [11, 'Mia D.'], [12, 'Grace H.'], [15, 'Kelsie B.'], [16, 'Giuliana Y.'], [42, 'Bianca P.'], [98, 'Keira M.']],
    also: ['Went 3-0 at the Fastpitch Nation Fall College Showcase, September 19.', 'Ranked 3rd of 13 teams in 14U A on Fastpitch Nation, December 24, 2026.'],
    photo: ['hero-1784.webp', 1784, 1057, '14U Penniman, who won a 16U tournament in October.'] },
  { id: 'gold-national', age: 'Gold', name: 'National', full: 'Gold National', head: 'Jarret Barbarick', staff: ['Mark Grasso'], night: 0, gold: true,
    also: ['Three of the eleven have already committed to play in college.'] }
];

/* Gold National roster, numbers and head shots: ripcityusa.com/team/272914/roster.
   Classes and colleges: ripcityusa.com/about/college-softball-alumni/30059 */
RC.gold = [
  { id: 'claire-puglielli', no: 2, name: 'Claire Puglielli', img: true },
  { id: 'elizabeth-barbarick', no: 5, name: 'Elizabeth Barbarick', college: 'Merrimack College', div: 'Division I', cls: 2027 },
  { id: 'lexey-boucher', no: 10, name: 'Lexey Boucher', img: true },
  { id: 'taylor-king', no: 11, name: 'Taylor King', img: true },
  { id: 'logan-schaap', no: 13, name: 'Logan Schaap', img: true },
  { id: 'finley-heath', no: 18, name: 'Finley Heath', img: true },
  { id: 'alyssa-pratt', no: 20, name: 'Alyssa Pratt', img: true },
  { id: 'jenna-beaudoin', no: 22, name: 'Jenna Beaudoin', img: true },
  { id: 'aurelia-teheen', no: 24, name: 'Aurelia Teheen', college: 'Curry College', div: 'Division III', cls: 2027 },
  { id: 'maddie-bellavia', no: 33, name: 'Maddie Bellavia', college: 'Southern New Hampshire University', short: 'Southern New Hampshire', div: 'Division II', cls: 2028 },
  { id: 'taylor-gassiraro', no: 98, name: 'Taylor Gassiraro', img: true }
];

/* College commitments, in the club's own order: ripcityusa.com/about/college-softball-alumni/30059
   The club's words: "all past or present collegiate softball players that have played for at least one of our head coaches." */
RC.college = [
  ['Aurelia Teheen', 2027, 'Curry College', 3], ['Maddie Bellavia', 2028, 'Southern New Hampshire University', 2], ['Elizabeth Barbarick', 2027, 'Merrimack College', 1], ['Gabrielle Del Gaizo', 2027, 'Wellesley College', 3],
  ['Leah Storey', 2026, 'Franklin Pierce University', 2], ['Reese Bryant', 2026, 'University of Maine', 1], ['Lucy Gelbstein', 2026, 'University of Rochester', 3], ['Mollie Wheale', 2026, 'Long Island University', 1],
  ['Dinkenesh Levesque', 2026, 'Southern New Hampshire University', 2], ['Ellie Russo', 2026, 'Bentley University', 2], ['Fenway Schouller', 2026, 'Bentley University', 2], ['Maeva Shapiro', 2026, 'Monmouth University', 1],
  ['Angelique Ceballos', 2025, 'Stevens Institute of Technology', 3], ['Luka Bornhorst', 2025, 'Stonehill College', 1], ['Isabella Boyer', 2025, 'Saint Anselm College', 2], ['Juliann Pike', 2025, 'University at Albany', 1], ['Abigail Austen', 2025, 'Wentworth Institute of Technology', 3],
  ['Brigid Gaffny', 2024, 'Bates College', 3], ['Thyanais Santiago', 2024, 'UMass Lowell', 1], ['Amber Bretton', 2024, 'University of Connecticut', 1],
  ['Samantha Ryan', 2023, 'Saint Anselm College', 2], ['Kate Gagne', 2023, 'Worcester Polytechnic Institute', 3], ['Kaci Mollison', 2023, "Saint Michael's College", 2], ['Maddie Parrish', 2023, 'Emmanuel College', 3], ['Nina Covino', 2023, 'Curry College', 3],
  ['Alana DeLisle', 2022, 'University of Southern Maine', 3], ['Brianna McInnes', 2022, 'Emmanuel College', 3], ['Kaitlyn Shawney', 2022, 'Wentworth Institute of Technology', 3], ['Hayley Rapaglia', 2022, 'Rivier University', 3], ['Avry Nelson', 2022, 'Rivier University', 3], ['Makenna Donovan', 2022, 'Rivier University', 3], ['Cassie Sleeper', 2022, 'Eastern Nazarene College', 3],
  ['Ella Harris', 2021, 'UMass Lowell', 1], ['Nicole Basil', 2021, 'Merrimack College', 1], ['Sydney Emerson', 2021, 'Merrimack College', 1], ['Autumn Stevens', 2021, 'Southern New Hampshire University', 2], ['Stephanie Tardugno', 2021, 'Saint Anselm College', 2], ['Alicia Habib', 2021, 'Assumption University', 2],
  ['Reagan Kelly', 2020, 'Boston University', 1]
].map(([name, cls, college, div]) => ({ name, cls, college, div }));

/* Staff: ripcityusa.com/about/our-coaching-staff/30057, assistants from each /team/ID page */
RC.staff = [
  { name: 'George Penniman', role: 'Program Owner', teams: ['12u-penniman', '14u-penniman'] },
  { name: 'Ali Thibodeau', role: 'Program Owner', teams: [] },
  { name: 'Mollie Watson', role: 'Softball Director', teams: ['8u-lil-rippers', '10u-watson'] },
  { name: 'Jarret Barbarick', role: 'Head Coach', teams: ['gold-national'] },
  { name: 'Heather Ross', role: 'Recruiting Liaison, WPI Head Coach', teams: [] },
  { name: 'Tom Myers', role: 'Head Coach', teams: ['11u-myers'] },
  { name: 'Rob Beaudoin', role: 'Head Coach', teams: ['13u-beaudoin'] },
  { name: 'Matt Chiaradonna', role: 'Head Coach', teams: ['10u-chiaradonna'] }
];

/* January clinics: ripcityusa.com/program/january-clinics-2027/37806 (text and flyer) */
RC.clinics = [
  { id: 'beg-hit', name: 'Beginners hitting', day: 'Sat', time: '9:30 to 10:30 AM', lo: 6, hi: 13, ages: '6 to 10', older: 11, about: 'Tee drills, front toss, machine work and bunting. Older players who are new to the game are welcome too.' },
  { id: 'adv-hit', name: 'Advanced hitting', day: 'Sat', time: '10:30 to 11:30 AM', lo: 9, hi: 13, ages: '9 to 13', about: 'For ages 11 to 13 with softball experience, or experienced club players at 9 and 10 who can keep pace with older kids.' },
  { id: 'catch', name: 'Catchers', day: 'Sat', time: '11:30 AM to 12:30 PM', lo: 7, hi: 13, ages: '7 to 13', about: 'Stance, receiving, blocking, throwing, bunts, dropped third strikes, tag plays and popups.' },
  { id: 'throw', name: 'Throwing', day: 'Tue', time: '5:00 to 6:00 PM', lo: 6, hi: 13, ages: '6 to 13', about: 'Velocity, accuracy, strength and healthy arm mechanics, using High Level Throwing techniques.' },
  { id: 'field', name: 'Fielding', day: 'Tue', time: '6:00 to 7:00 PM', lo: 6, hi: 13, ages: '6 to 13', about: 'Infield and outfield, in small groups by age and skill, each with its own instructor.' }
];
/* the club's words for beginners hitting: "recommended for ages 6-10 or older players with minimal experience", so 11 to 13 can pick it too */
RC.clinicDates = { Sat: ['Jan 2', 'Jan 9', 'Jan 16', 'Jan 23'], Tue: ['Jan 5', 'Jan 12', 'Jan 19', 'Jan 26'] };
RC.clinicPrice = { family: 160, general: 180 };

/* Tryouts: flyer on ripcityusa.com/program/rip-city-usa-softball-tryouts/10237 (2026 dates, now past) */
RC.nights = [
  { ages: '16U and 18U', date: 'Monday, July 20' }, { ages: '13U and 14U', date: 'Tuesday, July 21' }, { ages: '11U and 12U', date: 'Wednesday, July 22' },
  { ages: '9U and 10U', date: 'Thursday, July 23' }, { ages: '6U and 8U', date: 'Friday, July 24' }
];

/* Training year: ripcityusa.com/about/our-softball-training/29779 */
RC.seasons = [
  { id: 'fall', name: 'Fall', dates: 'September 1 to November 17', week: ['Team practice', 'Team practice'], also: 'Scrimmages and tournaments.' },
  { id: 'winter', name: 'Winter', dates: 'January 1 to March 31', week: ['Team practice', 'Team practice', 'Third team practice, some weeks', 'Catchers only', 'Pitchers only', 'Mental training, 14U to 18U'], also: 'Indoor scrimmages all winter. The schedule may vary for high school players.' },
  { id: 'spring', name: 'Spring', dates: 'April 1 to June 5', week: ['Team practice', 'Team practice'], also: 'Preseason scrimmages, then tournaments. The schedule may vary for high school players.' },
  { id: 'summer', name: 'Summer', dates: 'June 5 to July 31', week: ['Team practice', 'Team practice'], also: 'Tournament season.' }
];
/* ripcityusa.com/about/program-features/30065 */
RC.included = ['Fall, winter and spring training programs', 'Full uniform sets', 'A practice uniform: two shirts and a pair of pants', 'Sweatshirt, equipment bag and helmet, each with the team name and her number', 'Free membership to The Sports Factory', 'Unlimited use of open space at The Sports Factory', 'A discount on merchandise at The Sports Factory'];

/* News: the club's Facebook posts (dates from the page) and the team feeds above */
RC.news = [
  { date: 'December 17, 2026', title: 'January clinics are open', text: 'Hitting and catching on Saturdays, throwing and fielding on Tuesdays, for ages 6 to 13.', link: ['clinics.html', 'Pick her clinics'] },
  { date: 'December 15, 2026', title: 'Aurelia Teheen commits to Curry College', text: 'The Gold National player joins the Division III program in fall 2027.', link: ['player-aurelia-teheen.html', 'Her page'] },
  { date: 'November 4, 2026', title: '12U and 14U scrimmage on the home field', text: 'Both teams hosted scrimmages in Salisbury before 14U left for the NJ Pride Powerball Invitational.', img: ['home-field.webp', 1300, 806, 'Players on the home field in front of the Rip City fence.'] },
  { date: 'October 28, 2026', title: 'Maddie Bellavia commits to Southern New Hampshire', text: 'A junior on Gold National, she joins the Division II program in fall 2028.', link: ['player-maddie-bellavia.html', 'Her page'] },
  { date: 'October 27, 2026', title: '13U goes 6-0 and wins the Halloween Bash', text: 'A 14U title for the 13U team, finished with a walk off win in the final.', img: ['13u-halloween.webp', 1212, 812, 'The 13U team with medals and the 14U champion plaque.'], link: ['team-13u-beaudoin.html', '13U Beaudoin'] },
  { date: 'October 12, 2026', title: '10U plays for a title in the rain', text: 'Five wins and one loss at Fastpitch Nation Park, and finalist rings for 10U Watson.', img: ['10u-women-rule.webp', 1090, 868, '10U Watson with rings and the finalist plaque.'], link: ['team-10u-watson.html', '10U Watson'] },
  { date: 'October 7, 2026', title: '14U wins a 16U tournament', text: 'Six wins and one loss at the FPN Smashing Pumpkins, with four straight on Sunday.', img: ['14u-pumpkins.webp', 1152, 810, 'The 14U team with rings and the 16U champion plaque.'], link: ['team-14u-penniman.html', '14U Penniman'] },
  { date: 'October 5, 2026', title: '13U brings a trophy home from New York', text: 'Seven games, six wins and 83 runs at the Miss Shen Fall Chill.', img: ['13u-trophy.webp', 912, 868, 'The 13U team making faces with a tall green trophy.'], link: ['team-13u-beaudoin.html', '13U Beaudoin'] }
];

/* The team at the end drives the age buttons. All from fall 2026 except the mud, which the club posted without a date. */
RC.photos = [
  ['hero-1784.webp', 1784, 1057, '14U Penniman in the stars and stripes, fall 2026', '14u-penniman'], ['14u-pumpkins.webp', 1152, 810, '14U Penniman, 16U champions at the FPN Smashing Pumpkins', '14u-penniman'],
  ['13u-trophy.webp', 912, 868, '13U Beaudoin with the trophy from New York', '13u-beaudoin'], ['13u-halloween.webp', 1212, 812, '13U Beaudoin, 14U champions at the Halloween Bash', '13u-beaudoin'],
  ['home-field.webp', 1300, 806, 'The home field in Salisbury, November 2026'], ['12u-columbus.webp', 1000, 693, '12U Penniman, 14U champions at the Columbus Day Clash', '12u-penniman'],
  ['10u-women-rule.webp', 1090, 868, '10U Watson, finalists at Fastpitch Nation Park', '10u-watson'], ['mud.webp', 1026, 418, 'A muddy one'],
  ['8u-slamboree.webp', 1000, 750, "8U Lil' Rippers, Rochester Slamboree champions", '8u-lil-rippers'],
  ['10u-monster-mash.webp', 1000, 737, '10U Watson, GSE Monster Mash Bash champions', '10u-watson'], ['12u-fall-ball.webp', 1000, 743, "12U Penniman, It's Fall Ball Y'all champions", '12u-penniman'],
  ['13u-fall-chill.webp', 1000, 722, '13U Beaudoin, Miss Shen Fall Chill champions', '13u-beaudoin'], ['8u-campo.webp', 1000, 830, "8U Lil' Rippers, Ronald G. Campo Memorial champions", '8u-lil-rippers'],
  ['10u-norton.webp', 1000, 756, '10U Watson, Nightmare on Norton Ave champions', '10u-watson'], ['10u-thriller.webp', 1000, 750, '10U Watson, NH Lightning Thriller champions', '10u-watson'],
  ['14u-nightmare.webp', 1000, 697, '14U Penniman, Welcome to Our Nightmare finalists', '14u-penniman'], ['13u-women-rule.webp', 949, 1000, '13U Beaudoin, Women Rule the Field finalists', '13u-beaudoin'],
  ['cages.webp', 1792, 458, 'The cages at The Sports Factory']
];
