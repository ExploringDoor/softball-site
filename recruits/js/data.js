/* Recruits Baseball Club sample site. All facts read from the club's own pages on Dec 24, 2026 unless a comment says otherwise. */

/* CLUB: https://recruitsbaseball.com/contact-us/ (address, emails), /recruits-teams/12u-national/ and
   /join-recruits/job-opportunities/ (Todd Stein's phone), home page header (social links) */
const CLUB = {
  name: 'Recruits Baseball Club',
  street: '11133 Lindbergh Business Ct.', city: 'St. Louis, MO 63123', inside: 'Inside All American Sports Mall',
  near: 'South County, at 55 and Lindbergh',
  map: 'https://www.google.com/maps/search/?api=1&query=Practice+Factory+11133+Lindbergh+Business+Ct+St+Louis+MO+63123',
  email: 'admin@recruitsbaseball.com', epd: 'epd@recruitsbaseball.com',
  phone: '314-313-4472', phoneWho: 'Todd Stein',
  fb: 'https://www.facebook.com/recruitsbaseballclub/', ig: 'https://www.instagram.com/recruitsbaseball/', x: 'https://twitter.com/stlrecruits',
  store: 'https://recruitsbaseball.aether-stores.io/'
};

/* TRYOUT_SLOTS: tryout flyer on https://recruitsbaseball.com/join-recruits/player-tryouts/ (2026/05/tryout-flyer-5). Location: Webster Groves High School */
const TRYOUT_SLOTS = {
  '9u': ['July 1', '5:30 to 7:00'], '10u': ['July 1', '7:00 to 8:30'], '11u': ['June 30', '7:00 to 8:30'], '12u': ['July 2', '5:30 to 7:00'],
  '13u': ['June 30', '5:30 to 7:00'], '14u': ['July 2', '7:00 to 8:30'], '15u': ['July 7', '6:00 to 7:30'], '16u': ['July 9', '5:30 to 7:00'], '17u': ['July 9', '7:00 to 8:30']
};

/* TEAMS: the 24 teams listed on https://recruitsbaseball.com/recruits-teams/ (that page was last edited Aug 20, 2025).
   Head coach lines on the old team pages are left out on purpose: several are out of date.
   photo = a team that has its own 2026 picture (club Facebook posts, see TITLES) and so its own page. */
const TEAMS = [
  { id: '8u-calcaterra', age: '8u', name: 'Calcaterra' },
  { id: '9u-hills', age: '9u', name: 'Hills' },
  { id: '10u-national', age: '10u', name: 'National', photo: 'champs-10u-national' },
  { id: '11u-national', age: '11u', name: 'National' },
  { id: '11u-american', age: '11u', name: 'American' },
  { id: '12u-national', age: '12u', name: 'National' },
  { id: '12u-american', age: '12u', name: 'American', photo: 'champs-12u-american' },
  { id: '12u-bickham', age: '12u', name: 'Bickham', photo: 'champs-12u-bickham' },
  { id: '13u-national', age: '13u', name: 'National' },
  { id: '13u-hendrixson', age: '13u', name: 'Hendrixson' },
  { id: '13u-monzyk', age: '13u', name: 'Monzyk' },
  { id: '14u-national-black', age: '14u', name: 'National Black' },
  { id: '14u-national-gold', age: '14u', name: 'National Gold' },
  { id: '14u-national-white', age: '14u', name: 'National White' },
  { id: '14u-wg', age: '14u', name: 'WG' },
  { id: '15u-national', age: '15u', name: 'National' },
  { id: '15u-american', age: '15u', name: 'American' },
  { id: '15u-luczak', age: '15u', name: 'Luczak' },
  { id: '15u-recruits', age: '15u', name: 'Recruits' },
  { id: '15u-werner', age: '15u', name: 'Werner' },
  { id: '16u-national', age: '16u', name: 'National', photo: 'champs-16u-national' },
  { id: '16u-recruits', age: '16u', name: 'Recruits' },
  { id: '17u-national', age: '17u', name: 'National' },
  { id: '17u-american', age: '17u', name: 'American' }
];

/* ASK: who the club prints for an age, https://recruitsbaseball.com/about-us/ (edited Oct 19, 2026):
   Maloney "Current 11u Coach", Bickham "13u Coordinator", Mischel "16U Coordinator", Berra "High School Director",
   Ryan Huck "Current 15u Coach", Ryan Good "Current 17u Coach". Every other age goes to Todd Stein, the name on /join-recruits/player-tryouts/ */
const ASK = {
  '11u': ['maloney', 'He coaches 11u and runs our infield work.'], '13u': ['bickham', 'He is the 13u coordinator and directs youth pitching.'],
  '15u': ['berra', 'He is the High School Director. Ryan Huck coaches 15u.'], '16u': ['mischel', 'He is the 16u coordinator and our hitting director.'],
  '17u': ['berra', 'He is the High School Director. Ryan Good coaches 17u.']
};
const ASK_ANY = ['stein', 'He is the President of the club and the person to write about tryouts.'];

/* STAFF: names, bios https://recruitsbaseball.com/about-us/ ; photos, emails https://recruitsbaseball.com/contact-us/ (photo and name sit in the same column of that page) */
const STAFF = [
  { id: 'stein', name: 'Todd Stein', role: 'President and Senior Director', photo: 1, email: 'tstein@recruitsbaseball.com', bio: ['Former pro player, Arizona Diamondbacks organization', 'Founder of Elite Pitching Development', '20+ years of experience', 'Former pro scout, St. Louis Cardinals'] },
  { id: 'berra', name: 'Cameron Berra', role: 'High School Director and Recruiting Coordinator', photo: 1, email: 'cberra@recruitsbaseball.com', bio: ['Two sport athlete at Eastern Illinois', 'Academic All-American', '10 years coaching Recruits Baseball'] },
  { id: 'herschelman', name: 'Shane Herschelman', role: 'Director of Player Development', photo: 1, email: 'shersch@recruitsbaseball.com', bio: ['Former college coach at Quincy, Missouri S&T, Truman and Maryville'] },
  { id: 'mischel', name: 'Tyler Mischel', role: 'Hitting Director and 16u Coordinator', photo: 1, email: 'tmischel@recruitsbaseball.com', bio: ['Played at Jefferson College and St. Catharine', 'Coaches at Lindbergh High School'] },
  { id: 'bickham', name: 'Conor Bickham', role: 'Director of Youth Pitching and 13u Coordinator', photo: 1, email: 'cbickham@recruitsbaseball.com', bio: ['Pitched at Aurora University', 'Senior Marketing Director'] },
  { id: 'maloney', name: 'Justin Maloney', role: 'Infield Specialist and Director of Youth Hitting', photo: 1, email: 'jmaloney@recruitsbaseball.com', bio: ['Recruits class of 2019', 'Played at Truman State', 'Coaches 11u'] },
  { id: 'lasky', name: 'Joe Lasky', role: 'Director of Strength and Conditioning', bio: ['Lasky Sports Performance', 'Played football at McKendree', 'Certified personal trainer'] },
  { id: 'good', name: 'Ryan Good', role: 'Player Development Coach', bio: ['Athletic Director at ECC', 'Coaches 17u'] },
  { id: 'huck', name: 'Ryan Huck', role: 'Player Development Coach', bio: ['Coaches 15u'] }
];

/* ADVISORS: https://recruitsbaseball.com/about-us/ "Board of Advisors" */
const ADVISORS = [
  ['Jeremy Accardo', 'Former MLB pitcher. Former player development staff and pitching coach, New York Mets. Pitching coach, Arizona State University.'],
  ['Ross Ohlendorf', 'Former MLB pitcher.'],
  ['Marty Stein', 'President, Metro College League.'],
  ['Mike Rosenbaum', 'Former coach. Prospect analyst for MLB Pipeline.'],
  ['Jason Bell', 'MLB field coordinator.'],
  ['Tim Gurnow', 'Recruits class of 2013. Played at Lindenwood.']
];

/* TITLES: posts on https://www.facebook.com/recruitsbaseballclub (captured Dec 24, 2026) */
const TITLES = [
  { d: 'November 5, 2026', t: '13u Menke', w: 'Prep Baseball Eureka Fall League', x: 'Finished the season by winning the fall league.' },
  { d: 'October 4, 2026', t: '12u American', w: 'GMB silver bracket', x: 'Closed out the fall with the Greater Midwest Baseball silver bracket.', img: 'champs-12u-american' },
  { d: 'August 30, 2026', t: '13u American', w: 'GMB champions', x: 'Won their first tournament of the fall.', img: 'champs-13u-american' },
  { d: 'July 12, 2026', t: '16u National', w: 'Play 9 Elite Series, 17u/18u division', x: 'A 16u team that won the 17u/18u division.', img: 'champs-16u-national' },
  { d: 'June 7, 2026', t: '2031 Black (13u)', w: 'Game 7 Open Division', x: 'Took the Open Division in the blue jerseys.', img: 'champs-13u-black' },
  { d: 'June 1, 2026', t: '12u Bickham', w: 'GMB champions', x: 'Another GMB championship for this group.', img: 'champs-12u-bickham' },
  { d: 'April 19, 2026', t: '10u National', w: 'Play 9 Turf Wars, Gold Division', x: 'Rings on by the middle of April.', img: 'champs-10u-national', alt: '10u National in gold jerseys, holding up their rings' }
];

/* PROGRAMS: https://recruitsbaseball.com/our-programs/ and each program page. EPD prices: epd-pricing image on /elite-training/pitching-development/.
   Lasky price: /elite-training/strength-training/ ; November special: club flyer 2026/10/lasky-special */
const EPD_PLANS = [
  { id: 'intro', name: 'Introductory', price: 265, who: 'Perfect for youth or intro level pitchers', gets: ['Pitching workouts posted monthly', 'Full access to the recovery program'] },
  { id: 'athlete', name: 'Athlete', price: 300, who: 'For pitchers moving up to higher level throwing', gets: ['Everything in Introductory', 'Come in up to twice a week', 'Weekly workout plans'], tag: 'Top pick' },
  { id: 'pro', name: 'Professional', price: 340, who: 'For pitchers who want a custom plan', gets: ['Everything in Athlete', 'Personalized training', 'Full access to the app', 'Unlimited lessons'] }
];
const PROGRAMS = [
  { id: 'hitting', name: 'Elite Hitting Development', who: 'cberra@recruitsbaseball.com', lead: 'mischel', text: 'Weekly hitting classes, all year. Tee work, soft toss, live pitching, pitch recognition, and a plan at the plate.', list: ['Swing fundamentals', 'Plate approach and discipline', 'Pitch recognition', 'The mental side of hitting', 'Vision and reaction', 'Live batting practice'] },
  { id: 'infield', name: 'Elite Infield Academy', who: 'jmaloney@recruitsbaseball.com', lead: 'maloney', text: 'Clean glove work, footwork and throwing, taught by a former college infielder. Players learn where to be before the ball is hit.', list: ['Glove work', 'Footwork', 'Throwing mechanics', 'Anticipation and positioning', 'Decision making'] },
  { id: 'catching', name: 'Elite Catching Development', who: 'admin@recruitsbaseball.com', text: 'Game situations for the hardest spot on the field, built around each catcher.', list: ['Receiving for more called strikes', 'Blocking', 'Throwing footwork and pop time', 'Pitch calling', 'Leadership', 'Injury prevention'] },
  { id: 'strength', name: 'Lasky Sports Performance', price: 175, who: 'admin@recruitsbaseball.com', lead: 'lasky', text: 'Strength and speed for ballplayers with Joe Lasky. Each athlete picks two days a week, 15 spots to a session.', list: ['Two sessions a week', 'Power, strength, speed and mobility', 'Baseball specific lifting', 'All done in house at Practice Factory'] },
  { id: 'remote', name: 'EPD Remote', who: 'epd@recruitsbaseball.com', text: 'The pitching program for players who live too far to drive in. Workouts arrive in the TrainHeroic app, you send video, the staff sends back exactly what they see.', list: ['Arm care and recovery', 'Velocity progressions', 'Command drills', 'Bullpen planning', 'Video breakdowns'] },
  { id: 'hsteam', name: 'EPD for High School Teams', who: 'epd@recruitsbaseball.com', text: 'The staff works with a whole pitching staff and its coaches: an assessment for every arm, a throwing plan, and workloads tracked from winter through the season.', list: ['Every pitcher assessed', 'Throwing and bullpen plans', 'Workload tracking', 'Weekly video feedback'] }
];

/* CAMPS: https://recruitsbaseball.com/facility/campsclinics/ and the club's camp flyers in its media library (new-year-camp-1, BF-camp-webpage, jan-19-camp) */
const CAMPS = [
  { name: 'Black Friday Camp', date: 'November 28, 2025', time: '9:00 to 1:00', extra: 'Lunch provided', price: 100 },
  { name: "New Year's Camp", date: 'January 2, 2026', time: '9:00 to 1:00', extra: 'Lunch provided', price: 100 },
  { name: 'Youth Winter Skills Camp', date: 'January 19, 2026', time: '9:00 to 1:00', extra: 'Free pizza', price: 100 }
];

/* QUOTES: parent, player and coach quotes the club posts on /join-recruits/player-tryouts-2/, /facility/campsclinics/, /elite-training/pitching-development/ and /join-recruits/bring-a-team/ */
const QUOTES = {
  club: [
    ["He used to dread practice with other teams, and now he's dragging me out the door early just to get there. The coaches actually teach instead of just yelling instructions.", 'Parent of a 14U player'],
    ["They push you, but they explain everything and make you feel like you're improving on purpose, not by accident.", 'High school player'],
    ["My kid actually talks about what he learned on the drive home instead of just saying, 'It was fine.' That alone makes it worth it.", 'Parent of a 12U player']
  ],
  camp: [
    ["The camp didn't feel like a babysitting service like so many others. These guys actually coach.", 'Parent of a 12U player'],
    ['The coaches were incredibly patient with the younger kids. They kept things moving, kept the energy high, and still managed to actually teach.', 'Parent of a 9U player'],
    ['He came home talking nonstop about the drills they did and the coaches he worked with.', 'Parent of a 10U athlete']
  ],
  epd: [
    ["The biggest difference with EPD is how personal the coaching feels. They don't just hand you a program, they actually coach you.", 'Junior college pitcher'],
    ['The coaches explain everything in a way he understands, and he buys in because he sees the results every week.', 'Parent of a 16U pitcher']
  ],
  team: [
    ['They take so much off my plate and handle development at a level that\'s honestly hard to match on your own.', 'High school head coach'],
    ["I've coached for 20+ years, and it's rare to see a group that teaches the game this well.", '14U club coach']
  ]
};

/* PHOTOS: club media library (recruitsbaseball.com/wp-content/uploads) and club Facebook page */
const PHOTOS = [
  ['champs-16u-national', '16u National, July 2026'], ['play-7739', 'A swing in front of the dugout, 2021'], ['champs-13u-american', '13u American, August 2026'], ['play-7840', 'Tag play, 2021'],
  ['signing-maloney-rausch', 'Justin Maloney and Fischer Rausch on signing day'], ['champs-12u-bickham', '12u Bickham, June 2026'], ['play-7848', 'Behind the plate, 2021'], ['gym-glove-on-plate', 'Practice Factory'],
  ['champs-10u-national', '10u National, April 2026'], ['play-7631', 'Going back on a fly ball, 2021'], ['old-cornfield', 'Out of the corn, 2013'], ['champs-12u-american', '12u American, October 2026'],
  ['play-7692', 'In the box, 2021'], ['locker-hojnacki', 'Michael Hojnacki\'s locker at Bradley'], ['champs-13u-black', '2031 Black, June 2026'], ['play-7820', 'On the mound, 2021'],
  ['old-sunset', 'Hardware at sundown'], ['play-7620', 'On his toes, 2021'], ['old-louisville', 'Team talk in a big ballpark'], ['old-woodbat', 'Pastime wood bat championship'],
  ['play-7752', 'Loading up, 2021'], ['old-plaque', 'Another plaque'], ['play-7849', 'Number 3, 2021'], ['old-fence', 'At the fence, 2014'], ['play-7605', 'Taking a lead, 2021'], ['gym-weights', 'Weight room'], ['play-7803', 'Waiting on it, 2021'], ['old-rings', 'Rings in']
];

/* PARTNERS: logos on the home page of recruitsbaseball.com */
const PARTNERS = ['Rawlings', 'Rapsodo', 'New Balance Baseball', 'Perfect Game', 'Prep Baseball Report', 'Greater Midwest Baseball', 'Pastime Tournaments', 'Bullpen Tournaments', 'Diamond Sports Promotions', 'Mid-America Baseball', 'St. Louis Metro Collegiate League', 'St. Louis Scout Games', 'Program 15', 'JAW Bats', 'TAP Conditioning', 'Winning Streak', 'Between the Lines'];

/* SOFTBALL: https://recruitsbaseball.com/join-recruits/softball-tryouts/ (page last updated June 22, 2026) */
const SOFTBALL = { who: 'Jamesell Kee', role: 'Senior Director', email: 'jkee@recruitsbaseball.com', where: 'Parkway North High School softball field', slots: [['10u', 'July 19', '2:00 to 3:30'], ['12u', 'July 19', '2:00 to 3:30'], ['16u', 'July 19', '3:30 to 5:00'], ['18u', 'July 19', '3:30 to 5:00']] };

/* HOME_HATS: the hats on the home page table, picked from the college list below */
/* NO_LETTER: colleges that have closed, or have no baseball team, so there is no coach to write to */
const NO_LETTER = ['macmurray', 'lindenwood-belleville', 'marymount', 'iowa-wesleyan', 'fontbonne', 'drake'];
const HOME_HATS = ['missouri', 'notre-dame', 'nebraska', 'jefferson', 'arkansas', 'truman', 'princeton', 'semo', 'eastern-illinois', 'mckendree', 'northwestern', 'maryville', 'central-michigan', 'spring-hill', 'lindenwood'];

/* COLLEGES: id: [name, cap letters, crown, letter, bill]. School colors read from https://en.wikipedia.org/wiki/Module:College_color/data and each
   two year college's Wikipedia page, Dec 24, 2026. Gray hats = no published colors found. Letters are plain type, not school logos. */
const COLLEGES = {
  "arkansas-state": ["Arkansas State University", "ASU", "#CC092F", "#000000", "#CC092F"],
  "beloit": ["Beloit College", "B", "#003865", "#F2A900", "#003865"],
  "black-hawk": ["Black Hawk College", "BH", "#000000", "#FFD700", "#000000"],
  "bradley": ["Bradley University", "B", "#A50000", "#FFFFFF", "#000000"],
  "central-college": ["Central College", "C", "#E4002B", "#FFFFFF", "#E4002B"],
  "central-methodist": ["Central Methodist University", "CM", "#006341", "#FFFFFF", "#010101"],
  "central-michigan": ["Central Michigan University", "CMU", "#6A0032", "#FFC82E", "#6A0032"],
  "claflin": ["Claflin University", "C", "#CD2C23", "#ffffff", "#52131C"],
  "csu-pueblo": ["Colorado State University Pueblo", "CSP", "#00396A", "#FFFFFF", "#AD123A"],
  "covenant": ["Covenant College", "C", "#003DA5", "#FFFFFF", "#002855"],
  "crowder": ["Crowder College", "C", "#8d9196", "#111111", "#4b4f54"],
  "culver-stockton": ["Culver-Stockton College", "CS", "#003594", "#FFFFFF", "#010101"],
  "depauw": ["DePauw University", "D", "#111C24", "#FFCF01", "#111C24"],
  "denison": ["Denison University", "D", "#A6192E", "#FFFFFF", "#010101"],
  "drake": ["Drake University", "D", "#1B4677", "#ffffff", "#1B4677"],
  "drury": ["Drury University", "D", "#E31837", "#FFFFFF", "#6A737B"],
  "dyersburg": ["Dyersburg State", "DS", "#14284b", "#ffffff", "#c8102e"],
  "east-central": ["East Central CC", "EC", "#8d9196", "#111111", "#4b4f54"],
  "eastern-illinois": ["Eastern Illinois University", "EIU", "#004C97", "#FFFFFF", "#75787B"],
  "emory": ["Emory University", "E", "#002878", "#D28E00", "#002878"],
  "evangel": ["Evangel University", "E", "#75243D", "#98988F", "#75243D"],
  "fgcu": ["Florida Gulf Coast", "FG", "#004785", "#FFFFFF", "#00794C"],
  "evansville": ["University of Evansville", "UE", "#470A68", "#ED8B00", "#470A68"],
  "fontbonne": ["Fontbonne University", "F", "#250E62", "#FFB81C", "#250E62"],
  "freed-hardeman": ["Freed-Hardeman University", "FH", "#6F2C3F", "#FFCD00", "#6F2C3F"],
  "gordon": ["Gordon College (MA)", "G", "#003882", "#ffffff", "#003882"],
  "greenville": ["Greenville College", "G", "#E35205", "#010101", "#E35205"],
  "hawaii-pacific": ["Hawaii Pacific University", "HP", "#007298", "#FFFFFF", "#71B1C8"],
  "heartland": ["Heartland CC", "H", "#1c4fa1", "#ffffff", "#000000"],
  "murray-state": ["Murray State University", "M", "#002144", "#ECAC00", "#002144"],
  "hesston": ["Hesston College", "H", "#862633", "#F2A900", "#862633"],
  "illinois-college": ["Illinois College", "IC", "#004A77", "#FFFFFF", "#828A93"],
  "illinois-wesleyan": ["Illinois Wesleyan University", "IW", "#006747", "#C1C6C8", "#006747"],
  "indiana-state": ["Indiana State University", "ISU", "#224E92", "#CECFCE", "#224E92"],
  "indiana-tech": ["Indiana Tech", "IT", "#FA4616", "#000000", "#FA4616"],
  "iowa-wesleyan": ["Iowa Wesleyan", "IW", "#4a207e", "#ffffff", "#4a207e"],
  "iowa-western": ["Iowa Western CC", "IW", "#1f4fb0", "#ffffff", "#1f4fb0"],
  "jefferson": ["Jefferson College", "JC", "#001489", "#ffffff", "#c8102e"],
  "john-a-logan": ["John A. Logan College", "JAL", "#20438f", "#c0c0c0", "#20438f"],
  "john-wood": ["John Wood CC", "JW", "#3D9A33", "#ffffff", "#3D9A33"],
  "johnson-county": ["Johnson County CC", "JC", "#17325D", "#FECB00", "#17325D"],
  "lake-land": ["Lake Land College", "LL", "#AF0000", "#ffffff", "#000000"],
  "lewis-clark": ["Lewis & Clark CC", "LC", "#8d9196", "#111111", "#4b4f54"],
  "lindenwood-belleville": ["Lindenwood Belleville", "LB", "#8d9196", "#111111", "#4b4f54"],
  "lindenwood": ["Lindenwood University", "L", "#000000", "#B5A36A", "#000000"],
  "macmurray": ["MacMurray College", "M", "#8d9196", "#111111", "#4b4f54"],
  "macalester": ["Macalester College", "M", "#01426A", "#FFFFFF", "#D44420"],
  "maple-woods": ["Maple Woods CC", "MW", "#002366", "#ffffff", "#002366"],
  "maryville": ["Maryville University", "M", "#C8102E", "#FFFFFF", "#2C2A29"],
  "webster": ["Webster University", "W", "#151345", "#ffc41b", "#151345"],
  "mchenry": ["McHenry CC", "M", "#4b3190", "#fdbb30", "#4b3190"],
  "keiser": ["Keiser University", "K", "#0d295e", "#FFFFFF", "#006db3"],
  "mckendree": ["McKendree University", "MCK", "#470A68", "#B7970C", "#470A68"],
  "millikin": ["Millikin University", "M", "#113c61", "#FFFFFF", "#113c61"],
  "mineral-area": ["Mineral Area College", "MA", "#c8102e", "#000000", "#c8102e"],
  "missouri-baptist": ["Missouri Baptist University", "MB", "#002144", "#a5acb0", "#002144"],
  "missouri-st": ["Missouri S&T", "S&T", "#154734", "#CEB888", "#154734"],
  "missouri-southern": ["Missouri Southern State University", "MS", "#006338", "#F6CF3F", "#006338"],
  "missouri-western": ["Missouri Western State University", "MW", "#000000", "#FFC700", "#000000"],
  "north-central-cc": ["North Central CC", "NC", "#8d9196", "#111111", "#4b4f54"],
  "north-central-college": ["North Central College", "NC", "#ab3541", "#FFFFFF", "#231f20"],
  "william-woods": ["William Woods", "WW", "#124734", "#ffffff", "#124734"],
  "north-iowa": ["North Iowa CC", "NI", "#007FFF", "#ffffff", "#007FFF"],
  "northwestern": ["Northwestern University", "N", "#582C83", "#FFFFFF", "#000000"],
  "parkland": ["Parkland College", "P", "#8d9196", "#111111", "#4b4f54"],
  "princeton": ["Princeton University", "P", "#111111", "#E77500", "#E77500"],
  "quincy": ["Quincy University", "Q", "#581E00", "#FFD457", "#581E00"],
  "regis": ["Regis University", "R", "#002B49", "#F1C400", "#002B49"],
  "rend-lake": ["Rend Lake College", "RL", "#CC0000", "#000000", "#CC0000"],
  "southern-nazarene": ["Southern Nazarene University", "SN", "#891717", "#FFFFFF", "#000000"],
  "indianapolis": ["University of Indianapolis", "UI", "#9D2136", "#C0BFBA", "#9D2136"],
  "rockhurst": ["Rockhurst University", "R", "#0046AD", "#FFFFFF", "#000000"],
  "siu": ["SIU Carbondale", "SIU", "#72253D", "#FFFFFF", "#7C868D"],
  "siue": ["SIU Edwardsville", "SIUE", "#D81E05", "#000000", "#D81E05"],
  "stlcc": ["St. Louis Community College", "STL", "#13294b", "#c0c0c0", "#13294b"],
  "swic": ["Southwestern Illinois College", "SW", "#005DAB", "#FFFFFF", "#005DAB"],
  "southeast-illinois": ["Southeast Illinois College", "SE", "#0037b3", "#ffd90f", "#0037b3"],
  "semo": ["Southeast Missouri State", "SE", "#CE1126", "#000000", "#CE1126"],
  "spring-hill": ["Spring Hill College", "SH", "#49176D", "#FFFFFF", "#49176D"],
  "st-charles": ["St. Charles Community College", "SC", "#931638", "#ffffff", "#919693"],
  "marymount": ["Marymount California University", "MC", "#05329D", "#FEFEFE", "#05329D"],
  "three-rivers": ["Three Rivers College", "TR", "#000000", "#EFB62A", "#000000"],
  "truman": ["Truman State University", "T", "#510C76", "#FFFFFF", "#510C76"],
  "ut-martin": ["UT Martin", "UTM", "#0D223F", "#F58220", "#0D223F"],
  "arkansas": ["University of Arkansas", "A", "#9D2235", "#ffffff", "#9D2235"],
  "central-missouri": ["University of Central Missouri", "CM", "#CF202E", "#000000", "#CF202E"],
  "uis": ["University of Illinois Springfield", "UIS", "#002a5c", "#c8ae8c", "#002a5c"],
  "missouri": ["University of Missouri", "MU", "#111111", "#FDB719", "#111111"],
  "umsl": ["University of Missouri St. Louis", "UMSL", "#B5121B", "#EEB211", "#B5121B"],
  "nebraska": ["University of Nebraska", "N", "#D00000", "#ffffff", "#D00000"],
  "notre-dame": ["University of Notre Dame", "ND", "#0C2340", "#C99700", "#0C2340"],
  "wabash-valley": ["Wabash Valley CC", "WV", "#000000", "#d0202e", "#000000"],
  "western-illinois": ["Western Illinois University", "WIU", "#663399", "#FFCC00", "#663399"],
  "westminster": ["Westminster College", "W", "#002F56", "#6EB1DF", "#002F56"],
  "lewis-clark-u": ["Lewis & Clark", "LC", "#8d9196", "#111111", "#4b4f54"]
};

/* COMMITS: every line of https://recruitsbaseball.com/recruits-teams/alumni/ read Dec 24, 2026, in the club's own order.
   [class, name, [college ids], note as the club prints it] */
const COMMITS = [
  [2027, "Max Simokaitis", ["nebraska"]],
  [2027, "Brayden Good", ["central-michigan"]],
  [2027, "Jack Dalton", ["johnson-county"]],
  [2027, "Tyler Sweeney", ["lindenwood"]],
  [2027, "Jackson Ijames", ["mineral-area"]],
  [2027, "Zaiedan Jean-Louis", ["three-rivers"]],
  [2027, "Karsen Stout", ["three-rivers"]],
  [2027, "Henry Brown", ["stlcc"]],
  [2026, "Nolan Sissom", ["missouri"]],
  [2026, "Luke Condrin", ["notre-dame"]],
  [2026, "Brady Tanner", ["indiana-state"]],
  [2026, "Luke Blackwell", ["john-a-logan"]],
  [2026, "Brendan Pyle", ["johnson-county"]],
  [2026, "Devin Freeman", ["missouri-southern"]],
  [2026, "Cade Gustafson", ["missouri-southern"]],
  [2026, "Landon Matthews", ["maryville"]],
  [2026, "Jack Voorhees", ["st-charles"]],
  [2026, "Cooper Brown", ["missouri-st"]],
  [2026, "Anden Hyde", ["jefferson"]],
  [2026, "Benj Smith", ["jefferson"]],
  [2026, "Chase Roeder", ["emory"]],
  [2026, "Jacob Noland", ["jefferson"]],
  [2026, "Jordan Schneider", ["jefferson"]],
  [2026, "Dane Greis", ["crowder"]],
  [2026, "Ben Hiatt", ["rockhurst"]],
  [2026, "Grant Mehrhoff", ["jefferson"]],
  [2025, "James Unwin", ["denison"]],
  [2025, "Wyatt McDaniel", ["jefferson"]],
  [2025, "Colton Dryden", ["missouri-southern"]],
  [2025, "Jackson Miller", ["quincy"]],
  [2025, "Teagan Thomason", ["mckendree"]],
  [2024, "Eli Woodall", ["lindenwood"]],
  [2024, "Nathan Higgins", ["stlcc"]],
  [2024, "Hayden Boyd", ["jefferson"]],
  [2024, "Kody Brown", ["lake-land"]],
  [2024, "Jackson Reiter", ["wabash-valley"]],
  [2024, "Noah Scheller-Houska", ["stlcc"]],
  [2024, "Drew Holsted", ["john-wood"]],
  [2024, "Cody Shaffer", ["black-hawk"]],
  [2024, "Brady Lowe", ["quincy"]],
  [2024, "Jackson Torbit", ["central-college"], "Baseball and football"],
  [2024, "Isaiah Simms", ["indiana-tech"]],
  [2024, "Gus DiLorenzo", ["st-charles"]],
  [2024, "Peter Hartmann", ["central-methodist"]],
  [2024, "Devan Jordan", ["claflin"]],
  [2024, "Derek Dankenbring", ["stlcc"]],
  [2023, "Wyatt Brown", ["eastern-illinois"]],
  [2023, "Collin Maloney", ["arkansas-state"]],
  [2023, "Conner Flieg", ["drury"]],
  [2023, "Tyler Bizzle", ["missouri-st"]],
  [2023, "Joe Wright", ["missouri-southern"]],
  [2023, "Jayson Shorb", ["missouri-western"]],
  [2023, "Anthony Valenti", ["st-charles"]],
  [2023, "Jeremy Vickers", ["lake-land"]],
  [2023, "Ajani Henke", ["lake-land"]],
  [2023, "Andrew Orscheln", ["lindenwood"]],
  [2023, "Keaton Anderson", ["missouri-southern"]],
  [2023, "Gage Lewis", ["missouri-st"]],
  [2022, "Brendan Wilson", ["eastern-illinois"]],
  [2022, "Eli Hill", ["eastern-illinois"]],
  [2022, "Luke Melton", ["eastern-illinois"]],
  [2022, "Jack Potteiger", ["eastern-illinois"]],
  [2022, "Nate Caraballo", ["lake-land"]],
  [2022, "Jeff Verseman", ["mckendree"]],
  [2022, "Randon Mahurin", ["stlcc"]],
  [2022, "Zane Roos", ["jefferson"]],
  [2022, "Chase Brock", ["lindenwood"]],
  [2022, "Hayden Sanborn", ["westminster"]],
  [2022, "Jacob Haag", ["jefferson"]],
  [2022, "Drew Politte", ["dyersburg"]],
  [2022, "Ethan Smith", ["missouri-southern"]],
  [2022, "Will Stockmann", ["quincy"]],
  [2022, "Eli Hoerner", ["iowa-western"]],
  [2021, "Ryan Karl", ["parkland"]],
  [2021, "Joey Dasho", ["semo"]],
  [2021, "Zach Dantuono", ["missouri"]],
  [2021, "Trent Schlittler", ["spring-hill"]],
  [2021, "Carson Katz", ["spring-hill"]],
  [2021, "Peyton Cizek", ["spring-hill"]],
  [2021, "Andrew Alwell", ["csu-pueblo"]],
  [2021, "Owen Rudolphi", ["csu-pueblo"]],
  [2021, "Landon Klein", ["missouri-western"]],
  [2021, "Justin Prager", ["lake-land"]],
  [2021, "Cal Reynolds", ["beloit"]],
  [2021, "Chase Bradley", ["iowa-wesleyan"]],
  [2021, "Adam Connaway", ["east-central"]],
  [2021, "Rory Lutz", ["mckendree"]],
  [2021, "Kendal Brookins", ["rend-lake"]],
  [2020, "Austin Troesser", ["missouri"]],
  [2020, "Zach Lopez", ["st-charles"]],
  [2020, "Braden Harmon", ["mckendree"]],
  [2020, "Drew Hnilo", ["truman"]],
  [2020, "Jacob McCauley", ["drake"], "Football"],
  [2020, "Ethan Largent", ["stlcc"]],
  [2019, "Fischer Rausch", ["semo"]],
  [2019, "Justin Maloney", ["truman"]],
  [2019, "Braden Spawr", ["semo"]],
  [2019, "TJ Williams", ["st-charles"]],
  [2019, "Steven Burkett", ["illinois-wesleyan"]],
  [2019, "Luke Trapp", ["st-charles"]],
  [2019, "Chase Beard", ["st-charles"]],
  [2019, "Garrett Ray", ["mineral-area"]],
  [2019, "Mitchell Davis", ["stlcc"]],
  [2019, "Ryan Waller", ["maryville"]],
  [2019, "David Olejnik", ["western-illinois"]],
  [2018, "Braden Mahurin", ["missouri-st"]],
  [2018, "William Scheipeter", ["spring-hill"]],
  [2018, "Cy Steen", ["evangel"]],
  [2018, "Zeb Roos", ["heartland"]],
  [2018, "Caleb Buehrle", ["truman"]],
  [2018, "Joey Bock", ["emory"]],
  [2018, "Austin Fleming", ["lindenwood-belleville"]],
  [2018, "Brendan Meissner", ["stlcc"]],
  [2018, "Wilson Graves", ["depauw"]],
  [2018, "Ethan Eckrich", ["john-wood"]],
  [2018, "Jake Helland", ["fontbonne"]],
  [2018, "Adam Rackoweicki", ["rockhurst"]],
  [2018, "Jacob Abell", ["hawaii-pacific"]],
  [2017, "Trey Smith", ["indianapolis"]],
  [2017, "Sam Cox", ["jefferson"]],
  [2017, "Austin Francis", ["mckendree"]],
  [2017, "Ty Shylanski", ["mckendree"]],
  [2017, "Brandon Whitehead", ["north-central-cc"]],
  [2017, "Will Sprick", ["truman"]],
  [2017, "Ethan Kleinheider", ["truman"]],
  [2017, "Michael Hojnacki", ["bradley"]],
  [2017, "Tyler Rystrom", ["southeast-illinois"]],
  [2017, "Tyler Kiakkonen", ["north-central-cc"]],
  [2017, "Blake Hutchinson", ["stlcc"]],
  [2017, "Colin Hall", ["mckendree"]],
  [2017, "Jack Nickens", ["macmurray"]],
  [2016, "Nick Cauley", ["northwestern"]],
  [2016, "Ramzi Haddad", ["princeton"]],
  [2016, "Eli Fox", ["illinois-college"]],
  [2016, "Owen Pyatt", ["jefferson"]],
  [2016, "Matt Blake", ["stlcc"]],
  [2016, "Avery Braun", ["umsl"]],
  [2016, "Caleb Newberry", ["jefferson"]],
  [2016, "Matt Herman", ["rend-lake", "indianapolis"]],
  [2016, "Sam Lucas", ["north-central-cc"]],
  [2016, "Sam Ballard", ["parkland"], "2019 draft, 28th, Padres"],
  [2016, "Hunter Capstick", ["lindenwood-belleville"]],
  [2016, "Hunter Laiten", ["fontbonne"]],
  [2016, "Alexander Bearden", ["macalester"]],
  [2016, "Dallas Johnson", ["hesston"]],
  [2016, "Michael Castillo", ["culver-stockton"]],
  [2016, "Lance Chapman", ["north-central-cc"]],
  [2016, "Justin Kutz", ["central-methodist"]],
  [2016, "Tyler Lien", ["north-iowa"]],
  [2016, "Mark Nappier", ["swic"]],
  [2016, "Derik Allen", ["missouri-baptist"]],
  [2016, "Aaron Bonnell", ["lewis-clark"]],
  [2016, "Jacob Kannallakan", ["lewis-clark"]],
  [2016, "Devin Colley", ["siue"]],
  [2016, "Parker Lutz", ["greenville"]],
  [2015, "Brian Coulter", ["siue"]],
  [2015, "Daniel Covert", ["maryville"]],
  [2015, "Ben Kelsch", ["central-missouri"]],
  [2015, "Derek Renner", ["maryville"]],
  [2015, "Chris Little", ["maryville"]],
  [2015, "Tyler Ludwig", ["webster"]],
  [2015, "Garrett Sherfy", ["rend-lake"]],
  [2015, "Charlie Kreh", ["truman"]],
  [2015, "Jonathan Hoevelmann", ["fontbonne"]],
  [2015, "Troy Beilsmith", ["evansville"]],
  [2015, "Hunter Brewer", ["lewis-clark-u"]],
  [2015, "Tanner Maskey", ["rend-lake", "southern-nazarene"]],
  [2015, "Ben Cusac", ["mchenry", "keiser"]],
  [2015, "Jono Lazaroff", ["st-charles", "marymount"]],
  [2015, "Cherokee Boyton", ["maryville"]],
  [2014, "Austin Buzick", ["ut-martin"]],
  [2014, "Cameron Dulle", ["missouri"], "2019 draft, St. Louis Cardinals"],
  [2014, "Luke Lucas", ["central-missouri"]],
  [2014, "Collin Einertson", ["depauw"]],
  [2013, "JC DeMuri", ["quincy"]],
  [2013, "Drew Harper", ["uis"]],
  [2013, "Cody Massey", ["swic"]],
  [2013, "Tanner Murphy", ["siu"], "4th round draft pick, Atlanta Braves"],
  [2013, "Kyle Uhrich", ["maryville", "webster"], "Gateway Grizzlies"],
  [2013, "Brandon Miller", ["lindenwood"]],
  [2013, "Chase Young", ["ut-martin"]],
  [2013, "Tyler Anderson", ["murray-state"]],
  [2013, "Jake Smith", ["arkansas"]],
  [2013, "Aaron Lohmann", ["rend-lake"]],
  [2013, "Tim Gurnow", ["lindenwood"]],
  [2013, "Luke Izold", ["rend-lake"]],
  [2013, "Joey Clemente", ["fontbonne"]],
  [2013, "Ben Mitchell", ["covenant"]],
  [2013, "Adam Hanks", ["jefferson"]],
  [2013, "Joel Mason", ["greenville"]],
  [2013, "Seth English", ["freed-hardeman"]],
  [2013, "Kelan Doria", ["spring-hill"]],
  [2013, "Logan Mueth", ["lewis-clark"]],
  [2013, "Davis Vanderslice", ["gordon"]],
  [2013, "Jordan Heckler", ["western-illinois"]],
  [2013, "Bryce Bell", ["maple-woods"]],
  [2013, "Rudy May", ["stlcc"]],
  [2012, "Will Miller", ["westminster"]],
  [2012, "Greg Hardnett", ["spring-hill"]],
  [2012, "Michael Kaelin", ["regis"]],
  [2012, "Connor Hanley", ["fontbonne"]],
  [2011, "Danny Heim", ["wabash-valley", "maryville"]],
  [2011, "Chad Gendron", ["heartland", "murray-state"], "River City Rascals"],
  [2011, "Robbie Gordon", ["lewis-clark", "maryville"], "36th round draft pick, St. Louis Cardinals, 2016"],
  [2011, "Andy Robbins", ["spring-hill"]],
  [2011, "Mark O'Moran", ["fontbonne"]],
  [2011, "Jimmy Ball", ["north-central-college", "william-woods"]],
  [2011, "Matt Swofford", ["millikin"]],
  [2011, "Danny Boyer", ["jefferson"]],
  [2011, "Forrest Hermann", ["fgcu", "evansville"]],
  [2011, "Patrick Woerner", ["uis"]]
];

/* SIZES: pixel size of each picture in img/, so pages do not jump while they load */
const SIZES = {"champs-10u-national":[1194,834],"champs-12u-american":[1042,836],"champs-12u-bickham":[1300,731],"champs-13u-american":[1000,732],"champs-13u-black":[1194,792],"champs-16u-national":[1230,772],"coach-berra":[840,700],"coach-bickham":[840,700],"coach-herschelman":[840,700],"coach-maloney":[840,700],"coach-mischel":[840,700],"coach-stein":[840,700],"epd-gun":[520,588],"gym-cages-long":[1500,1125],"gym-cages":[1300,731],"gym-camp-stretch":[1000,1333],"gym-glove-on-plate":[1300,975],"gym-turf-flag":[1500,843],"gym-turf-wide":[1300,975],"gym-turf":[1500,843],"gym-weight-room":[1300,975],"gym-weights":[1300,975],"jersey-gordon":[462,525],"locker-hojnacki":[795,525],"logo-softball":[430,430],"logo":[400,400],"murphy":[322,376],"old-cornfield":[533,533],"old-fence":[960,540],"old-louisville":[1400,1050],"old-plaque":[1400,1050],"old-rings":[720,720],"old-sunset":[650,486],"old-woodbat":[1400,1049],"play-7605":[1400,934],"play-7620":[1400,934],"play-7631":[1400,934],"play-7692":[1400,934],"play-7739":[1400,934],"play-7752":[1400,934],"play-7803":[1400,934],"play-7820":[1400,934],"play-7840":[1400,934],"play-7848":[1400,934],"play-7849":[1400,934],"player-at-table":[678,728],"signing-maloney-rausch":[648,525]};
