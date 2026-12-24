/* Khaos Softball Club sample site. Content pulled from khaossoftball.com, the club's Zeffy pages
   and its public SportsRecruits organization page on Dec 24, 2026. Anything marked sample is made up. */
window.KS = {
  club: {
    name: 'Khaos Softball Club', short: 'Khaos Softball', city: 'Wichita, Kansas',
    motto: 'Attitude. Effort. Energy.', founded: 2017,
    phone: '(316) 573-6366', phoneWho: 'Nate Crane', email: 'khaostryc@gmail.com',
    facebook: 'https://www.facebook.com/khaossoftballclub',
    sr: 'https://my.sportsrecruits.com/organization/khaos_softball_club',
    review: 'https://g.page/r/CUR2S4X7ttPKEAI/review',
    workoutAddr: '6501 W Irving St, Wichita, KS 67209'
  },
  about: [
    'Khaos Softball Club, founded in 2017 by Nate and Amanda Crane, is a locally run, 501c3 non-profit, competitive fastpitch organization in the Greater Wichita, Kansas metro area.',
    'Our mission is to continue our growth by building a strong foundation in which our young athletes can begin to develop important life skills that will benefit them and their futures. As an organization, we are rooted in the basics, so we strongly emphasize teaching fundamentals, positive attitudes, and always supporting our teammates.',
    'We work to ensure that every athlete enjoys their experience by fostering a culture that allows each athlete to build their self-confidence through their successes and failures.'
  ],
  why: 'Girls who play sports learn teamwork and goal setting, and it shows in the classroom and in their confidence. Over 80% of women holding C-level positions today report having played competitive sports at some point during their childhood.',
  offers: ['Organizational support', 'Affordable cost structure', 'Great uniform options', 'Futures and Prospects program', 'Instructional off-season program', 'College recruiting profiles and assistance', 'Annual organizational formal banquet'],
  /* id, age/class, program, name, coach, phone, openings text, open flag, note */
  teams: [
    { id: 'futures-crane', age: '8U', prog: 'Futures', name: 'Crane', coach: 'Nate Crane', phone: '(316) 573-6366', open: 0, spots: 'Roster currently full',
      roster: [['Ashtyn Toth', '1'], ['Analia Lopez', '4'], ['Collins Gerstner', '5'], ['Fynlee Crane', '6'], ['Sofia Galaviz', '7'], ['Carlie Johnson', '8'], ['Spencer Summers', '17'], ['Camila Garcia', '19'], ['Olivia Elliott', '75'], ['Allie Albin', '77'], ['Ava Soliz', '99']] },
    { id: 'futures-cantrell', age: '10C', prog: 'Futures', name: 'Cantrell', coach: 'Garrett Cantrell', phone: '(316) 706-5916', open: 1, spots: '7 to 8 roster spots open', note: 'This will be a Genesis Spring / Summer League team only. Contact Nate Crane to discuss: call or text (316) 573-6366.', askPhone: '(316) 573-6366', askWho: 'Nate Crane', roster: [] },
    { id: 'futures-teal', age: '10C', prog: 'Futures', name: 'Teal', coach: 'Joe Hutchinson', phone: '(574) 904-9593', open: 0, spots: 'Roster currently full',
      roster: [['Taryn Oberle'], ['Harper Henry'], ['Kate Newton'], ['McKenna Pack'], ['Zoe Hutchinson'], ['Alex Maley'], ['Hensley Funk'], ['Sophie Traffas'], ['Jaylynn Holder'], ['Joey Wilson'], ['Molly McGinnis'], ['Lilly DeMott'], ['Bella Perez']] },
    { id: 'futures-lubbers', age: '10B', prog: 'Futures', name: 'Lubbers', coach: 'Mandy Lubbers', phone: '(316) 259-6130', open: 0, spots: 'Roster currently full',
      roster: [['Alexandria Hertzel'], ['Makenlee Fenstermaker'], ['Olivia Garrison'], ['Danielle Rinkenbaugh'], ['Tynlee Lubbers'], ['Addelynn Summers'], ['Cora Iverson'], ['Sydney Randstand'], ['Brynn Roberts']] },
    { id: 'futures-coffey', age: '12B', prog: 'Futures', name: 'Coffey', coach: 'Kyle Coffey', phone: '(316) 250-2620', open: 1, spots: '4 roster spots open',
      roster: [['Karsyn Coffey'], ['Bailey Ewertz'], ['Kya Moreno'], ['Landrey Hauserman'], ['Audrey Cherney'], ['Ellie Machutta'], ['Felicity Williams']] },
    { id: 'premier-blue-2032', age: '12B', prog: 'Premier', name: 'Blue 2032', coach: 'Tony Short', phone: '(316) 204-9279', open: 1, spots: '1 roster spot open', photo: 'blue-trio',
      roster: [['Emily Short'], ['Arya Hadley'], ['Sloan Brantley'], ['Kate Buchanan'], ['Kiki Johnson'], ['Stella Brady'], ['Roselynn Myatt'], ['Tylar Pingry'], ['Leilah Tomlinson'], ['Elsie Brown'], ['Mallorie Norris'], ['Paisley McCurdy']] },
    { id: 'futures-14u', age: '14C', prog: 'Futures', name: '14U', coach: 'Kim Philpott', phone: '(316) 249-4233', open: 1, spots: '1 to 2 roster spots open',
      roster: [['Jaelynn Hanson'], ['Sam Philpott'], ['Kaleigha Dixon'], ['Ellie Dunn'], ['Chloe Crider'], ['Brelynn Flory'], ['Brooklyn Anderson']] },
    { id: 'futures-koon', age: '14C', prog: 'Futures', name: 'Koon', coach: 'Morgan Koon', phone: '(316) 619-7516', open: 1, spots: '1 to 2 roster spots open',
      roster: [['Sydney Koon'], ['Birdie Hockett'], ['Cariad Roberts'], ['Savanna Blake'], ['Avery Williams'], ['Hadli Baker'], ['Sadie Sabala'], ['Evelyn Guerrero'], ['Emma Woodson'], ['Lexi Patterson']] },
    { id: 'prospects-orange', age: '14B', prog: 'Prospects', name: 'Orange', coach: 'Chance Myatt', phone: '(316) 295-7949', open: 0, spots: 'Roster currently full', yt: 'https://www.youtube.com/@khaossoftball-myatt821',
      roster: [['McKinley Klausmeyer', '', '2032'], ['Khloe Grey', '', '2030'], ['Madalyn Winter', '', '2031'], ['Tatum Hackleman', '9', '2030', '1B, UTL, C, OF'], ['Kylee Neises', '', '2031'], ['Boston Harrod', '', '2031'], ['Aubrie Cox', '', '2031'], ['Briley Meier', '23', '2031', '1B, 3B, C, OF'], ['Rachel Degenhardt', '26', '2031', '1B, P'], ['Elin Ferguson', '27', '2031', 'SS, CF, 3B, 1B'], ['Cambree Wayman', '35', '2031', 'P, SS, 3B'], ['Harper Johnston', '', '2031']] },
    { id: 'premier-orange', age: '14B', prog: 'Premier', name: 'Orange', coach: 'Chance Myatt', phone: '(316) 295-7949', open: 0, spots: 'Roster currently full', yt: 'https://www.youtube.com/@khaostoth',
      roster: [['Evelyn Myatt', '10', '2030', 'C, CF, 1B'], ['Abigail Short', '', '2031'], ['Josslyn Lewis', '', '2030'], ['Averie Norris', '4', '2030', 'UTL, OF, 2B, SS'], ['Kaylie Barrett', '', '2030'], ['Rilynn Steinkirchner', '', '2030'], ['Baylen Andrews', '', '2030'], ['Tatum Larson', '', '2031'], ['Annabelle Nett', '', '2030'], ['Prestyn Francis', '', '2030'], ['Layla Similton', '', '2031']] },
    { id: 'premier-kroell', age: '16B', prog: 'Premier', name: 'Kroell', coach: 'Michelle Kroell', phone: '(559) 288-8044', open: 0, spots: 'Roster currently full', hs: 1,
      roster: [['Paige McPherson', '1', '2029', '2B, P'], ['Sophia Frohlich-Phipps', '', '2028'], ['Amayah Stacy', '', '2029'], ['Mila Holzman', '', '2029'], ['Maddie Koehn', '', '2029'], ['Macey Dawson', '30', '2029', 'P, 3B, INF, 1B'], ['Lexi Bybee', '', '2030', 'C'], ['Jordyn Grayson', '22', '2029', 'RF, 2B, LF, OF'], ['Hannah Glamann', '', '2029'], ['Emalynn Schauner', '29', '2029', 'P, UTL, INF'], ['Addison Payne', '', '2030'], ['Adelyne Mason', '', '2028', 'LF, 2B, CF'], ['Aspen Roach', '', '2030', 'C']] },
    { id: 'premier-grey', age: '16A', prog: 'Premier', name: 'Grey 28/29', coach: 'Nate Crane', phone: '(316) 573-6366', open: 0, spots: 'Roster currently full', hs: 1, photo: 'champs', yt: 'https://www.youtube.com/@khaossoftballgrey',
      staff: ['Hali Walters', 'Carissa Palacioz-Domebo'], roster: 'players' },
    { id: 'premier-rardin', age: '18B', prog: 'Premier', name: 'Rardin', coach: 'Ashley Rardin', phone: '(316) 409-9176', open: 1, spots: '3 to 4 roster spots open', hs: 1,
      roster: [['Keygan Rardin'], ['Riley Philpott', '', '2029', '1B, P, SS, 3B'], ['Markayla McFall'], ['Aspen Roach', '', '2030', 'C'], ['Harper Hollinghead'], ['Sophia Johnson'], ['Ajiona Wilson'], ['Caylee Sallee'], ['Roxanne Berry']] }
  ],
  /* Premier Grey 28/29: every line below is on the club's own team page */
  players: [
    { id: 'rylie-crane', name: 'Rylie Crane', num: '6', pos: 'MIF / 3B / OF', city: 'Wichita, KS', school: 'Goddard High School', yr: 2028, bt: 'R/R', img: 1, sr: 'rylie_crane' },
    { id: 'bryclyn-redenius', name: 'Bryclyn Redenius', num: '1', pos: '2B / MIF / OF', city: 'Wichita, KS', school: 'Goddard High School', yr: 2028, bt: 'L/R', img: 1, sr: 'bryclyn_redenius' },
    { id: 'olivia-garcia', name: 'Olivia Garcia', nick: 'Sauce', num: '19', pos: 'C / 3B / OF', city: 'Wichita, KS', school: 'Bishop Carroll Catholic High School', yr: 2028, bt: 'R/R', img: 1, sr: 'olivia_garcia12' },
    { id: 'miralet-robinson', name: 'Miralet Robinson', num: '15', pos: 'LHP / OF', city: 'Wichita, KS', school: 'Bishop Carroll Catholic High School', yr: 2028, bt: 'L/L', img: 1, sr: 'miralet_robinson' },
    { id: 'bentlea-sampson', name: 'Bentlea Sampson', num: '11', pos: 'RHP / 3B / SS', city: 'Arkansas City, KS', school: 'Arkansas City High School', yr: 2028, bt: 'R/R', img: 1, sr: 'bentlea_sampson' },
    { id: 'kaylee-harris', name: 'Kaylee Harris', num: '12', pos: 'C / MIF / OF', city: 'Goessel, KS', school: 'McPherson High School', yr: 2028, bt: 'R/R', img: 0, sr: 'kaylee_harris5' },
    { id: 'georgia-gulick', name: 'Georgia Gulick', num: '5', pos: 'SS / 3B / OF', city: 'Wellington, KS', school: 'Wellington High School', yr: 2029, bt: 'R/R', img: 1, sr: 'georgia_gulick' },
    { id: 'sophia-castorena', name: 'Sophia Castorena', num: '50', pos: 'OF / 3B', city: 'Wichita, KS', school: 'Goddard High School', yr: 2029, bt: 'R/R', img: 1, sr: 'sophia_castorena' },
    { id: 'sydney-domebo', name: 'Sydney Domebo', num: '27', pos: 'RHP / OF / 3B', city: 'Wichita, KS', school: 'Bishop Carroll Catholic High School', yr: 2029, bt: 'R/R', img: 1, sr: 'sydney_domebo' },
    { id: 'ella-chamberlain', name: 'Ella Chamberlain', num: '25', pos: 'RHP / CIF', city: 'Salina, KS', school: 'Salina South High School', yr: 2029, bt: 'R/R', img: 1, sr: 'ella_chamberlain4' },
    { id: 'charlotte-chamoff', name: 'Charlotte Chamoff', num: '55', pos: 'OF / MIF', city: 'Minneapolis, KS', school: 'Minneapolis High School', yr: 2029, bt: 'R/R', img: 1, sr: 'charlotte_chamoff' },
    { id: 'caylie-kvasnicka', name: 'Caylie Kvasnicka', num: '18', pos: 'C / CIF / OF', city: 'Salina, KS', school: 'Salina Central High School', yr: 2029, bt: 'R/R', img: 1, sr: 'caylie_kvasnicka' }
  ],
  samplePlayer: { id: 'sample', name: 'Sample Player', num: '00', pos: 'SS / 2B', city: 'Wichita, KS', school: 'Sample High School', yr: 2029, bt: 'R/R',
    meas: [['Home to first', '2.9 s'], ['Overhand velo', '58 mph'], ['Exit velo', '64 mph'], ['Pop time', '1.9 s']],
    about: 'This page shows what a full recruiting profile can hold: measurables, a short note from the player, her summer schedule and a link a college coach can save. Every number here is made up.' },
  /* Highlights only, all from the club's own Premier Grey 28/29 page and its coaching clinic flyer */
  titles: [
    { yr: '2025', what: 'National Champions', where: 'USSSA Midwest Nationals, 16B', team: 'Premier Grey 28/29' },
    { yr: '2025', what: 'Finalist', where: 'Top Gun Air Capital Showcase, 16U', team: 'Premier Grey 28/29' },
    { yr: '2024', what: '1st place', where: 'Memorial Day Stars and Stripes Classic, Wichita', team: 'Khaos Grey' },
    { yr: '2024', what: '5th place', where: 'Music City Nationals, Nashville, Tennessee', team: 'Khaos Grey' }
  ],
  /* Premier Grey 28/29 event list as posted on the club's SportsRecruits page */
  events: [
    ['2026-11-13', '2026-11-15', 'El Gigante 8GG NIT', 'Oklahoma City area, OK'],
    ['2026-11-07', '', 'Oklahoma Wesleyan Travel Team Day (doubleheader scrimmage)', 'Bartlesville, OK'],
    ['2026-11-01', '', 'Allen College Travel Team Showcase Round Robin', 'Iola, KS'],
    ['2026-10-25', '', 'Pratt College Scrimmage Showcase', 'Pratt, KS'],
    ['2026-10-18', '', 'College Showcase Scrimmage vs Kansas Wesleyan', 'Salina, KS'],
    ['2026-09-27', '', 'Sterling College Showcase Clinic', 'Valley Center, KS'],
    ['2026-09-20', '', 'Cowley College Travel Team Day', 'Arkansas City, KS'],
    ['2026-07-09', '2026-07-12', 'USSSA Midwest Nationals', 'Wichita, KS'],
    ['2026-06-27', '2026-06-28', 'Top Gun Oklahoma College Prospect Series', 'Broken Arrow, OK'],
    ['2026-06-19', '2026-06-21', 'USSSA Kansas State Tournament', 'Wichita, KS'],
    ['2026-06-05', '2026-06-07', 'Top Gun Heartland College Showcase', 'Kansas City, KS'],
    ['2025-11-07', '2025-11-09', 'Play for the Rings (6 game guarantee)', 'Wichita, KS'],
    ['2025-10-05', '', 'Cowley County Showcase Camp', 'Arkansas City, KS'],
    ['2025-09-20', '', 'Bethany College Scrimmage', 'Lindsborg, KS'],
    ['2025-09-14', '', 'Neosho Classic: Neosho / Allen County College Scrimmages', 'Chanute, KS'],
    ['2025-06-27', '2025-06-29', 'Top Gun Air Capital Showcase', 'Wichita, KS', 'Finalist, 16U'],
    ['2025-06-20', '2025-06-22', 'Diamond Legacy Summer Championships', 'Park City, KS'],
    ['2025-06-12', '2025-06-15', 'Top Gun Invitational, Maverick', 'Shawnee, KS']
  ],
  sampleGames: [
    ['2027-03-20', '2027-03-21', 'Spring opener', 'Wichita, KS'],
    ['2027-04-10', '2027-04-11', 'April weekend tournament', 'Derby, KS'],
    ['2027-05-29', '2027-05-31', 'Memorial Day weekend tournament', 'Wichita, KS']
  ],
  colleges: ['Bethany College', 'Cowley College', 'Sterling College', 'Kansas Wesleyan', 'Pratt Community College', 'Allen Community College', 'Oklahoma Wesleyan', 'Neosho County Community College'],
  /* Winter Workouts: the class list the club posted for Week 5 (12/20) */
  workout: {
    rules: ['Class types and times change from week to week so more athletes can get in.', 'New weekly classes open to Khaos athletes each Monday at 7:00pm and to the public each Friday at 7:00pm.', 'Classes are no additional cost for Khaos athletes.', '$10 per class for non-Khaos athletes. Cash, check, CashApp or Venmo.', 'Pitchers are required to bring their own catcher. A mask must be worn under 16 years old.', 'Class sizes are limited. If you cannot attend, contact us so we can open your spot.'],
    pillars: ['Strength and conditioning', 'Skill development', 'Competitive reps', 'Game preparation'],
    tiers: [['all', 'Show all'], ['0', 'Tier 0 (beginner)'], ['1', 'Tier 1'], ['2', 'Tier 2'], ['3', 'Tier 3'], ['hs', '8th to 12th grade']],
    classes: [
      { id: 'c1', t: '9:00 to 10:00am', n: 'Base Running, Speed and Agility', d: 'Agility, speed and running mechanics', for: ['0', '1', '2', '3', 'hs'], tag: 'All tiers' },
      { id: 'c2', t: '10:00 to 11:30am', n: 'Infield and Outfield', d: 'Fielding fundamentals, glove and footwork', for: ['2'], tag: 'Tier 2' },
      { id: 'c3', t: '11:30am to 12:30pm', n: 'Infield and Outfield', d: 'Infield and outfield fundamentals, mechanics', for: ['1'], tag: 'Tier 1' },
      { id: 'c4', t: '12:30 to 1:15pm', n: 'Pitching, brand new pitcher', d: 'Bring your own catcher', for: ['0'], tag: 'Tier 0' },
      { id: 'c5', t: '12:30 to 1:30pm', n: 'The Recruiting Project', d: 'Homework recap, introduction to SportsRecruits and FieldLevel. Parents welcome.', for: ['hs'], tag: '8th to 12th grade' },
      { id: 'c6', t: '1:30 to 2:30pm', n: 'Pitching', d: 'Bring your own catcher', for: ['1'], tag: 'Tier 1' },
      { id: 'c7', t: '1:30 to 2:30pm', n: 'Catching, reps only', d: 'No class. Need your own gear. Live catch the Tier 1 pitchers.', for: ['1'], tag: 'Tier 1' },
      { id: 'c8', t: '2:30 to 3:30pm', n: 'Pitching', d: 'Bring your own catcher', for: ['2'], tag: 'Tier 2' },
      { id: 'c9', t: '2:30 to 3:30pm', n: 'Catching, reps only', d: 'No class. Need your own gear. Live catch the Tier 2 pitchers.', for: ['2'], tag: 'Tier 2' },
      { id: 'c10', t: '3:30 to 5:00pm', n: 'Fielding', d: 'Glove and footwork', for: ['3'], tag: 'Tier 3' },
      { id: 'c11', t: '5:00 to 6:00pm', n: 'Pitching', d: 'Bring your own catcher', for: ['3'], tag: 'Tier 3' },
      { id: 'c12', t: '5:00 to 6:00pm', n: 'Catching, reps only', d: 'No class. Need your own gear. Catch the Tier 3 pitchers.', for: ['3'], tag: 'Tier 3' },
      { id: 'c13', t: '6:00 to 7:00pm', n: 'Pitching, circuit and bullpen', d: 'Bring your own catcher', for: ['3', 'hs'], tag: 'Tier 3, 8th to 12th grade' },
      { id: 'c14', t: '6:00 to 7:00pm', n: 'Catching, reps only', d: 'No class. Need your own gear. Catch the Tier 3 pitchers.', for: ['3', 'hs'], tag: 'Tier 3' }
    ]
  },
  fees: [['Initial payment (1 of 2)', '$250', 'Initial half of the out of pocket player fee'], ['Second payment (2 of 2)', '$250', 'Second half of the out of pocket player fee'], ['Pay in full', '$500', 'Total minimum out of pocket Fall and Spring fee'], ['Manual payment plan', '$25 and up', 'Pay what you can, any amount']],
  sponsorTiers: [['Spectator', '$50', 'Team thank you recognition for supporting Khaos Athletics.'], ['Single', '$150', 'Company logo on 1 Khaos Softball or Khaos Baseball team banner for the season, plus team recognition.'], ['Double', '$500', 'Company logo on 5 Khaos team banners. Social media recognition, embedded company website link, plus team recognition.'], ['Triple', '$750', 'Company logo on 10 Khaos team banners. Social media recognition, embedded company website link, plus team recognition.'], ['Home Run', '$1,000', 'Company logo on 13 Khaos team banners. Social media recognition, embedded company website link, plus team recognition.'], ['Grand Slam', '$2,500', 'Company logo on all Khaos team banners. Recognition as an Official Khaos Athletics Organization Partner, organization-wide digital and social media recognition during the season, embedded company website link, plus team recognition.']],
  /* file number, name, link, logo ok to show (business cards with faces and personal numbers are listed by name only) */
  sponsors: [[2, 'Copper Coin Dairy Queens', 'https://www.dairyqueen.com/en-us/', 1], [3, 'Crane and Co. Boutique', 'https://shopcraneandco.com/store', 1], [4, "Chick N Max", 'https://chicknmax.com/', 1], [5, 'Cornejo Holdings', '', 1], [6, 'Party Bounce Rentals', 'https://partybouncemoonwalks.com/', 1], [7, 'Wichita Metal Works', '', 1], [8, '316 Balloons', 'https://www.316balloons.com/', 1], [9, 'Jordan Chiropractic and Acupuncture', 'https://jordanchiro.com/', 1], [10, 'Wichita Machine Products', 'https://wichitamachineproducts.com/', 1], [11, 'Circle C Paving', 'https://www.circlecpaving.com/', 1], [12, 'ICT Chiropractic and Acupuncture', 'https://ictchiro.com/', 1], [13, 'Dustin Sylvester, State Farm', '', 0], [14, 'Family MedCenters', 'https://www.familymedcenters.net/', 1], [15, 'The Cornhole Cave', 'https://thecornholecave.com/', 1], [16, 'Salon Crave', 'https://saloncravewichita.com/', 1], [17, 'Berry Tractor', '', 1], [18, 'Devoted Bookkeeping', 'https://devotedbookkeeping.com/', 1], [19, 'Gressel Oil Field Service and Copeland Acid and Cement', '', 1], [20, 'The Clean House ICT', '', 0], [21, 'Goddard Storage', '', 1], [22, 'South Central Radon', '', 1], [23, 'Wichita Wood Floor Specialists', 'https://wichitawoodfloorspecialists.com/', 1], [24, 'Walnut Valley Packing', '', 1], [25, 'Wade West, Edward Jones', '', 0], [26, 'Bushell and Sons Construction', '', 1], [27, 'Samar Edenfield, ERA Distinctive Properties', '', 0], [28, 'Wildhorse Stone', 'https://wildhorsestone.com/', 1], [29, 'MeadowLark Adult Care Homes', '', 0], [30, 'Apex Energy', '', 1], [31, 'Gutter Commander', '', 1], [32, 'Sandlian Iron and Metal', 'https://sandlianautosalvage.com/', 1], [33, 'Maximum Pest Management', 'https://maxpestmgmt.com/', 1], [34, 'Jim Morgan Pest Control', 'https://jimmorganpestcontrol.com/', 1], [35, 'Dynamic NC', 'https://dynamicnc.net/', 1], [36, 'bk builds', 'https://bkbuildskc.com/', 1], [37, 'Key Construction', '', 1], [38, 'Clover Co Design', 'https://clovercodesign.com/', 1], [39, 'Larson and Brown, Estate Planning Attorneys', 'https://larsonbrown.law/', 1], [40, 'Progressions Salon and Day Spa', 'https://www.progressionssalonanddayspa.com/', 1], [41, 'Kaw Valley Engineering', 'https://kveng.com/', 1], [42, 'Gough Financial Group', 'https://www.gfgks.com/', 1], [43, 'Garrett Pepper, Berkshire Hathaway PenFed Realty', '', 0], [44, 'Warner Diesel', '', 1], [45, 'Yoder Meats', 'https://yodermeatsks.com/', 1], [46, 'Parman Tanner Soule and Jackson CPAs', 'http://www.ptsjcpas.com/', 1], [47, "JT's Liquor", 'https://jtsliquor.com/', 1], [48, 'Fisher Lumber Company', 'https://fisherlumber.net/', 1], [49, 'Myers Automotive', 'https://myersautoks.com/', 1], [50, 'Martsolf Enterprises', 'https://martsolf.net/', 1], [51, 'Baker Cattle', '', 1]],
  staffExtra: [
    { name: 'Hali Walters', role: 'Coach, Premier Grey 28/29', img: 'hali-walters', bio: 'Friends University Falcons. 2020 KCAC Softball Athlete of the Year, First Team All Conference in 2019 and 2021, 2021 Gold Glove Team and top 5 on the Friends all-time strikeout list. Former Friends University pitching coach and recruiting coordinator.' },
    { name: 'Carissa Palacioz-Domebo', role: 'Coach, Premier Grey 28/29', bio: '' }
  ],
  coachNotes: { 'Nate Crane': 'Founder and organization director. Started Khaos with Amanda Crane in 2017.', 'Tony Short': 'Led Khaos Blue to a 9U national championship.', 'Michelle Kroell': 'Played at Friends University. Joined the Khaos staff as a head coach.' },
  coachImg: { 'Michelle Kroell': 'michelle-kroell' },
  leadership: [['8U Crane', 'Ember Vela and Hadley West'], ['10U Teal', 'Zoe Hutchinson and McKenna Pack'], ['10U Lubbers', 'Bella Regier and Addelyn Summers'], ['11U Blue', 'Kate Buchanan and Stella Brady'], ['12U Coffey', 'Landrey Hauserman and Kya Moreno'], ['12U Hockett', 'Sydney Koon and Birdie Hockett'], ['13U Orange', 'Evelyn Myatt and Abby Short'], ['14U Clanton', 'Kenzie Monroe and Alivia Clanton'], ['14U Purple', 'Maren Swilley and Phoenix Dennison'], ['15U Grey', 'Bryclyn Redenius and Rylie Crane'], ['16U Black', 'Adelya Ball and Kailee Ramey']],
  news: [
    { tag: 'December 2026', title: 'Winter Workouts are back', text: 'Strength and conditioning, skill development, competitive reps and game preparation at 6501 W Irving St. Free for Khaos athletes, $10 a class for everyone else. Week 5 ran on 12/20.', img: 'winter', link: ['workouts.html', 'See the class list and sign up'] },
    { tag: 'December 2026', title: 'Pop-up flash sale: winter workout gear', text: 'Dryfit tees and dryfit hoodies, 10% off with the code on the flyer. The sale opened Tuesday 12/1 at 6:00pm and closed Wednesday 12/9 at midnight, with orders ready for pickup before Christmas.', img: 'flashsale' },
    { tag: '2026/27 season', title: 'Roster openings on six teams', text: 'Coffey 12B, Premier Blue 2032, both 14C Futures teams, Premier Rardin 18B and the new Cantrell 10C team all have spots. Each head coach sets up a private tryout.', img: 'openings', link: ['tryouts.html', 'See every opening'] },
    { tag: 'Staff', title: 'Welcome, Coach Hali Walters', text: 'The 2020 KCAC Softball Athlete of the Year and former Friends University pitching coach joins the Khaos staff.', img: 'welcome-walters', link: ['coaches.html', 'Meet the coaches'] },
    { tag: 'Staff', title: 'Welcome, Coach Michelle Kroell', text: 'The former Friends University Falcon takes over Premier Kroell at 16B.', img: 'welcome-kroell', link: ['team.html?t=premier-kroell', 'Premier Kroell'] },
    { tag: 'Banquet', title: 'Dirt 2 Diamonds Banquet', text: 'The annual formal banquet. Keynote speaker Brittany Henning, head softball coach at Newman University, 2016 NCAA national champion with Oklahoma and 2015 Kansas Gatorade Athlete of the Year. Guest speaker Hali Walters of Friends University. Guest M.C. Dain of the Dain and Josh Sports and Music Show, DJ Greg Pianga of DJ O.G.P, and a pop-up shop from Keith Means, the KS Bat Guy.', img: 'banq-henning', more: ['banq-walters'] },
    { tag: 'Summer 2025', title: 'Premier Grey 28/29 wins Midwest Nationals', text: 'National champions in 16B at the 2025 Midwest Nationals, and a finalist at the Top Gun Air Capital Showcase the same summer.', photo: 'champs', link: ['team.html?t=premier-grey', 'Premier Grey 28/29'] },
    { tag: 'March 15, 2025', title: 'Independent team coaching clinic', text: 'Rules, practice planning, working with umpires, how to use the DP/FLEX, the role of assistants, hitting mechanics and pitching mechanics, taught by Nate Crane, Chance Myatt, Jill Thompson, Tony Short, Jennifer Toth, Tina Nickel and Erin Carney. $25 individual, $50 for a whole staff.', img: 'clinic' },
    { tag: 'December 1, 2024', title: 'Demo day with Headbanger Sports and the KS Bat Guy', text: 'Bats, nets, tees, balls, gloves, cleats and catchers gear to try at Parisi Speed School, 6501 W Irving.', img: 'demoday' }
  ],
  gfxDims: { winter: [1400, 789], flashsale: [1400, 788], openings: [1400, 788], sponsor: [1400, 788], 'coaches-wanted': [1400, 1145], satellite: [1400, 1145], 'banq-henning': [1400, 727], 'banq-walters': [1400, 735], clinic: [940, 754], demoday: [1400, 1074], 'welcome-walters': [1089, 1400], 'welcome-kroell': [1087, 1400], weme: [1400, 1348] },
  photos: [['action-banner', 1156, 579, 'Khaos players in action, from the club\'s Facebook banner'], ['hero', 1600, 800, 'Three Premier Grey 28/29 players'], ['champs', 960, 460, 'Premier Grey 28/29 with the 2025 Midwest Nationals 16B championship hardware'], ['topgun', 940, 746, 'Runner-up at the 2025 Top Gun Air Capital Showcase, 16U'], ['blue-trio', 1600, 800, 'Premier Blue 2032'], ['uniform', 1520, 760, 'The pink pinstripe jersey']]
};
