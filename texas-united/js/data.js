/* Texas United Fastpitch sample site: all content lives here. Read December 24, 2026. */
window.D = {};

/* Contact: https://www.unitedfastpitch.com/about and /tryouts (phone, email, address printed there) */
D.club = { name: 'Texas United Fastpitch', phone: '512-788-4622', email: 'atxfastpitch@gmail.com',
  place: 'ProSource Batting Cages', street: '17709 Steger Ln', city: 'Manor, TX 78653', facebook: 'https://www.facebook.com/texasunitedfp/' };

/* Staff, titles, teams and towns: https://www.unitedfastpitch.com/about ("Meet our staff").
   Sam as coach of the 18U National team: the club's public roster page */
D.homes = {
  manor: { town: 'Manor', area: 'Central Texas', lat: 30.3405, lon: -97.5569, coach: 'Sam Khabbaz', role: 'Executive Director', img: 'sam-khabbaz', team: 'national', teamName: '18U National',
    text: 'The home field and cages are here, on Steger Lane. Sam coaches 18U National, and the January 10 tryout is here too.' },
  corpus: { town: 'Corpus Christi', area: 'South Texas', lat: 27.8006, lon: -97.3964, coach: 'Lindsay Cuellar', role: 'South Texas Area Director Coach', img: 'lindsay-cuellar', team: 'cuellar', teamName: '18U Cuellar',
    text: 'Lindsay runs South Texas and coaches 18U Cuellar, which plays most of its tournaments in Corpus Christi and most of its showcases in Seguin.' },
  jackson: { town: 'Lake Jackson', area: 'Southeast Texas', lat: 29.0339, lon: -95.4344, coach: 'Kevin Klehm', role: 'Southeast Texas Area Director Coach', img: 'kevin-klehm', team: 'klehm', teamName: '16U Klehm',
    text: 'Kevin runs Southeast Texas and coaches 16U Klehm out of Lake Jackson.' }
};
D.staff = [
  { name: 'Sam Khabbaz', role: 'Executive Director', img: 'sam-khabbaz', note: 'Runs the club from Manor and coaches 18U National.', contact: true },
  { name: 'Katie Khabbaz', role: 'Recruiting Director', img: 'katie-khabbaz', note: 'College coaches, this is who to ask about a player.' },
  { name: 'Lindsay Cuellar', role: 'South Texas Area Director Coach', img: 'lindsay-cuellar', note: 'Corpus Christi. Coaches 18U Cuellar.', team: 'cuellar' },
  { name: 'Kevin Klehm', role: 'Southeast Texas Area Director Coach', img: 'kevin-klehm', note: 'Lake Jackson. Coaches 16U Klehm.', team: 'klehm' }
];

/* Rosters: the club's public roster page.
   slug, team, number, first, last, positions, bats, throws, class, cloth, has photo */
D.players = [
  ['kenedi-adams','national','00','Kenedi','Adams','RHP, OF, MIF','Right','Right','2030','navy',0],
  ['anyssa-martinez','national','1','Anyssa','Martinez','RHP, 3B, OF','Right','Right','2028','pink',1],
  ['kirya-sebek','national','3','Kirya','Sebek','P, MIF, OF','Right','Right','2028','white',1],
  ['cadence-garcia','national','11','Cadence','Garcia','OF, MIF','Left','Right','2027','red',1],
  ['mia-zamarron','national','12','Mia','Zamarron','OF, 2B','Right','Right','2029','blue',1],
  ['aaliyah-garza-martinez','national','14','Aaliyah','Garza-Martinez','OF, 3B, 1B','Right','Right','2029','leg',1],
  ['emmy-nguyen','national','19','Emmy','Nguyen','OF, 1B','Right','Right','2027','legw',1],
  ['aubrey-guerrero','national','23','Aubrey','Guerrero','MIF','Right','Right','2027','navy',1],
  ['madison-estes','national','27','Madison','Estes','C, 3B','Right','Right','2027','pink',1],
  ['tori-luna','national','34','Tori','Luna','C, 3B','Right','Right','2029','white',1],
  ['naylina-escobedo','national','74','Naylina','Escobedo','LHP, Corner','Right','Left','2030','red',0],
  ['ginger-m','national','83','Ginger','M.','C, RHP, OF','Right','Right','2031','blue',0],
  ['kassidee-harding','national','93','Kassidee','Harding','C, 1B, 3B','Right','Right','2030','leg',0],
  ['olivia-palomo','cuellar','1','Olivia','Palomo','1B, 2B, OF','Left','Left','2027','red',1],
  ['lauren-mendoza','cuellar','3','Lauren','Mendoza','P, 3B','Right','Right','2029','blue',1],
  ['kaitlyn-montes','cuellar','3','Kaitlyn','Montes','SS, 2B, OF','Left','Right','2027','leg',1],
  ['ariahna-perez','cuellar','3','Ariahna','Perez','C, 2B, SS, OF','Right','Right','2029','legw',1],
  ['mya-diaz','cuellar','4','Mya','Diaz','P, C, MIF, OF','Right','Right','2030','navy',0],
  ['araceli-fernandez','cuellar','4','Araceli','Fernandez','P, 2B','Right','Right','2029','pink',1],
  ['laura-flores','cuellar','6','Laura','Flores','OF, 3B','Switch','Right','2027','white',1],
  ['sadie-salazar','cuellar','9','Sadie','Salazar','C, OF, SS','Right','Right','2029','red',1],
  ['anabella-garces','cuellar','10','Anabella','Garces','C, OF','Right','Right','2028','blue',1],
  ['yolianna-hernandez','cuellar','10','Yolianna','Hernandez','P, 1B, 3B','Right','Right','2027','leg',1],
  ['tricia-boehm','cuellar','12','Tricia','Boehm','RHP, 1B, 2B','Left','Right','2027','legw',1],
  ['mackenzie-montemayor','cuellar','25','Mackenzie','Montemayor','P, 3B','Right','Right','2029','navy',1],
  ['bailey-cuellar','cuellar','30','Bailey','Cuellar','UTL','Switch','Right','2028','pink',1],
  ['addison-garcia','cuellar','74','Addison','Garcia','OF, 3B, 1B','Right','Right','2028','white',1],
  ['kelsey-cameron','cuellar','77','Kelsey','Cameron','OF','Right','Right','2028','red',1]
].map(function (r) { return { slug: r[0], team: r[1], num: r[2], first: r[3], last: r[4], pos: r[5].split(', '), bats: r[6], throws: r[7], cls: +r[8], cloth: r[9], photo: !!r[10] }; });
D.captains = ['tricia-boehm', 'bailey-cuellar']; /* the "Captain" C on their player cards, same Cuellar page */

D.teams = {
  national: { name: '18U National', home: 'manor', cloth: 'navy', photo: 'national-pink', cap: '18U National in October pink, October 2026',
    intro: 'Coached by Sam Khabbaz out of Manor. Two of the 2027s have already picked a college.' },
  cuellar: { name: '18U Cuellar', home: 'corpus', cloth: 'white', photo: null,
    intro: 'Coached by Lindsay Cuellar out of Corpus Christi, with players from the class of 2027 through 2030.' },
  klehm: { name: '16U Klehm', home: 'jackson', cloth: 'red', photo: null, intro: 'Coached by Kevin Klehm, Southeast Texas area director, out of Lake Jackson.' }
};

/* Tryout: https://www.unitedfastpitch.com/tryouts ("Date: JANUARY 10th 2027, ORGANIZATIONAL TRYOUTS") and the club's Facebook post of Dec 11, 2026 */
D.tryout = { date: 'Sunday, January 10, 2027', short: 'January 10', groups: [
  { k: '12U', time: '9:00 AM to 12:00 PM', s: '090000', e: '120000' }, { k: '14U', time: '1:00 PM to 4:00 PM', s: '130000', e: '160000' },
  { k: '16U', time: '1:00 PM to 4:00 PM', s: '130000', e: '160000' }, { k: '18U', time: '1:00 PM to 4:00 PM', s: '130000', e: '160000' },
  { k: 'National', time: '1:00 PM to 4:00 PM', s: '130000', e: '160000' } ] };

/* Commit list, one tab per class: https://www.unitedfastpitch.com/commits. Two college names spelled the way the colleges do (McLennan, Sul Ross State).
   Portraits: the club's public roster page and the club's own commit gallery.
   sign = signing photo from the club's commit gallery, where the name can be read in the picture or in the club's own file name.
   name, college, class, picture, cloth when there is no picture, signing photo, note */
D.commits = [
  ['Tricia Boehm', 'Howard College', 2027, 'p/tricia-boehm'], ['Madi Estes', 'Davis & Elkins College', 2027, 'p/madison-estes'], ['Cadence Garcia', 'Reid State', 2027, 'p/cadence-garcia'],
  ['Angie Poston', 'Oklahoma Wesleyan', 2026, '', 'navy'], ['Evie Jimenez', 'Southwestern University', 2026, '', 'red'], ['Samuel Khabbaz', 'Schreiner University', 2026, '', 'blue', '', 'Baseball'], ['Aiden Trevino', 'Jamestown College', 2026, '', 'white', '', 'Baseball'],
  ['Mackenzie Uschan', 'Dallas Christian College', 2025, 's/mackenzie-uschan'], ['Elaina Thanos', 'Angelo State University', 2025, 's/elaina-thanos'], ['Kamryn Hartman', 'United States Air Force', 2025, 's/kamryn-hartman', '', 'sign-airforce'], ['Brooke Knox', 'Angelina College', 2025, 's/brooke-knox', '', 'sign-angelina'],
  ['Alexzia Lomas', 'Schreiner University', 2024, 's/alexzia-lomas'], ['Jaylan Roberson', 'St. Mary\'s University', 2024, 's/jaylan-roberson'], ['Brooke Frelke', 'McMurry University', 2024, 's/brooke-frelke', '', 'sign-mcmurry'], ['Kaitlyn Cowan', 'Kansas City Kansas Community College', 2024, 's/kaitlyn-cowan', '', 'sign-kck'],
  ['Jasmine Gruell', 'University of Mary Hardin-Baylor', 2024, 's/jasmine-gruell'], ['Abigail Abraham', 'Texas A&M University', 2024, 's/abigail-abraham'], ['Kaitlyn Haley', 'University of Valley Forge', 2024, '', 'pink'], ['Riley Justice', 'Schreiner University', 2024, '', 'navy'],
  ['Maya Khabbaz', 'Schreiner University', 2023, 's/maya-khabbaz', '', 'sign-schreiner'], ['Tayce Baker', 'Garden City Community College', 2023, '', 'white'], ['Payton Hale', 'University of Arkansas Rich Mountain', 2023, '', 'blue'], ['Larryn Rooks', 'Sul Ross State University', 2023, '', 'navy'],
  ['Annie Charanza', 'Southwestern Assemblies of God University', 2022, 's/annie-charanza', '', 'sign-sagu'], ['Victoria Giganti', 'Northeast Texas Community College', 2022, '', 'navy'], ['Emma Lane', 'Texas A&M University San Antonio', 2022, 's/emma-lane', '', 'sign-tamusa'], ['Madelyn Morua', 'University of Texas', 2022, '', 'blue'],
  ['Madison Beck', 'Schreiner University', 2021, '', 'white'], ['Darelyn Harper', 'Dallas Christian College', 2021, 's/darelyn-harper', '', 'sign-dallas'], ['Ryan Vaughn', 'McLennan Community College', 2021, '', 'pink']
].map(function (r) { return { name: r[0], college: r[1], cls: r[2], img: r[3], cloth: r[4], sign: r[5], note: r[6] }; });
D.signings = [ /* captions say only what can be read in each photo or in the club's own file name */
  ['sign-gardencity', 'Garden City Community College'], ['sign-schreiner', 'Maya Khabbaz, Schreiner University'], ['sign-tamusa', 'Emma Lane, Texas A&M University San Antonio'], ['sign-sagu', 'Annie Charanza, Southwestern Assemblies of God University'] ];

/* 18U Cuellar schedule: the club's public roster page. Dates, names and places as listed. */
D.schedule = [
  ['2026-12-20', '', 'Winter Wonderland Tournament', 'Tournament', 'Legacy Sports Complex, Corpus Christi'], ['2026-12-05', '2026-12-06', 'Winter Wonderland Showcase', 'Showcase', 'Jumbo Evans Sports Park, Spring Branch'],
  ['2026-11-21', '2026-11-22', 'Stars Across Texas Showcase', 'Showcase', 'Huber Ranch, Seguin'], ['2026-11-07', '2026-11-08', 'Salute To Service Tournament', 'Tournament', ''],
  ['2026-10-17', '2026-10-18', 'Stars Across Texas Showcase', 'Showcase', 'Huber Ranch, Seguin'], ['2026-10-04', '', 'Pink Out Tournament', 'Tournament', 'Legacy Sports Complex, Corpus Christi'],
  ['2026-09-06', '', 'Fall Ball Bash', 'Tournament', 'Legacy Sports Complex, Corpus Christi'], ['2026-08-29', '2026-08-30', 'Stars Across Texas Showcase', 'Showcase', 'Huber Ranch, Seguin'],
  ['2026-08-09', '', 'Coastal Bend Season Showdown', 'Tournament', 'Portland Sports Complex, Portland'], ['2026-07-24', '2026-07-26', 'Stars of Texas Showcase', 'Showcase', 'Huber Ranch, Seguin'],
  ['2026-07-05', '', 'Stars and Stripes', 'Tournament', 'Legacy Sports Complex, Corpus Christi'], ['2026-06-26', '2026-06-28', 'Lone Star Summer Showcase', 'Showcase', 'Huber Ranch, Seguin'],
  ['2026-06-12', '2026-06-14', 'Midnight Madness', 'Tournament', 'Legacy Sports Complex, Corpus Christi'], ['2026-06-07', '', 'Queen of The Hill', 'Tournament', 'Greenwood Sports Park, Corpus Christi'] ];
/* Trips: the club's public roster page for 2021 to 2023; plaque in the club's home page photo for the 16U finish; the club's Facebook post of June 26, 2026 for El Paso */
D.trips = [ ['2026', 'El Paso, Texas', 'Triple Crown Western Nationals'], ['2024', 'Alabama Gulf Coast', 'USSSA Fastpitch National Championships, 16U, 4th place'], ['2023', 'Gulf Shores, Alabama', 'USSSA National Championship and Showcase'], ['2022', 'Denver, Colorado', 'Colorado Sparkler'], ['2021', 'Broken Arrow, Oklahoma', 'Broken Arrow Showcase'] ];

/* Lessons and clinics: flyers on https://www.unitedfastpitch.com/camps and the club's camp registration form (dates and prices below are the December 2025 ones) */
D.lessons = { half: 40, hour: 75, skills: ['Catching', 'Hitting', 'Fielding'], days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], times: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'],
  clinics: [ { k: 'sun', name: 'Sunday clinic', when: 'December 21', price: 65, note: '8U to 12U, 9 AM to 12 PM. 14U to high school, 2 PM to 5 PM.' }, { k: 'wk', name: 'Weekday clinic', when: 'December 23 and 30', price: 90, note: '6:00 PM to 8:30 PM, both evenings.' } ], bundle: 200 };

/* Uniform packages, contents and prices: product pages in https://www.unitedfastpitch.com/team-shop */
D.packages = [
  { k: 'Standard', price: 360, jerseys: ['Gray practice', 'Pinstripe, 2 button', 'Navy', 'Red'], pants: ['Pinstripe', 'Navy'], cloths: ['white', 'navy', 'red'] },
  { k: 'Gold', price: 430, jerseys: ['Gray practice', 'Navy pinstripe, 2 button', 'White pinstripe, 2 button', 'Navy', 'Red'], pants: ['White pinstripe', 'Navy pinstripe', 'Navy'], cloths: ['navy', 'white', 'red'] },
  { k: 'National', price: 460, jerseys: ['Gray practice', 'Navy pinstripe, 2 button', 'White pinstripe, 2 button', 'Baby blue pinstripe, 2 button', 'White throwback'], pants: ['Baby blue pinstripe', 'White pinstripe', 'Navy pinstripe', 'Navy'], cloths: ['navy', 'white', 'blue'] },
  { k: 'Military', price: 345, jerseys: ['Black military', 'Green military', 'White military'], pants: ['Navy', 'Black'], cloths: [], photo: 'uni-military' } ];

/* News: dates and facts from the club's Facebook page posts, captured December 24, 2026, and https://www.unitedfastpitch.com/commits */
D.news = [
  ['December 11, 2026', 'Organizational tryout is January 10', '12U goes in the morning, 14U through 18U and National in the afternoon, all at the cages in Manor.', 'huddle', 'tryouts.html', 'Pick your time'],
  ['December 10, 2026', 'Cadence Garcia signs with Reid State', 'Number 11 made her pick in September and sat down at the signing table in December. She is one of three 2027s on the college quilt.', 'p/cadence-garcia', 'commits.html', 'See the quilt'],
  ['November 15, 2026', 'Rings on, around home plate', 'One of our younger teams lay down in a circle around the plate and put all their rings in the middle.', 'ring-circle', 'photos.html', 'More photos'],
  ['November 14, 2026', 'Fourth annual Turkey Shoot Out', 'Several Texas United teams at one park, so everybody got in the same picture.', 'whole-club', 'photos.html', 'More photos'],
  ['October 26, 2026', '18U National in pink pinstripes', 'Team photo on the infield, coaches included.', 'national-pink', 'team-national.html', 'Meet the team'],
  ['October 3, 2026', 'The club ran its own 12U Fall Classic', 'It followed the Father\'s Day Classic for 10U and 12U on June 21.', 'blue-team', 'schedule.html', 'Schedule', 'Baby blue pinstripes, September 2026'],
  ['June 26, 2026', 'Western Nationals in El Paso', 'Our older players went out west for the Triple Crown college camp and showcase.', 'western-nationals', 'players.html', 'Players for college coaches'] ];

/* Facility: https://www.unitedfastpitch.com/facility */
D.rooms = [ ['Field', 'A private softball field with covered dugouts.', ['fac-infield', 'fac-dugout', 'fac-field']], ['Cages', 'Indoor batting cages, out of the sun and the rain.', ['fac-cages', 'fac-tunnel', 'cage-swing']], ['Weight room', 'A full fitness center next to the cages.', ['fac-gym', 'fac-racks']], ['The building', 'There is an outdoor turf area too.', ['fac-building']] ];
/* Sponsors: "Texas United Sponsors" on https://www.unitedfastpitch.com */
D.sponsors = ['ProSource Batting Cages', 'Easton', 'New Balance', 'Extra Innings Direct', 'eero', 'Dream Team Sports Photography'];

/* Gallery: the club's own site and Facebook page */
D.photos = [ ['western-nationals', 'Western Nationals, El Paso, June 2026'], ['national-pink', '18U National, October 2026'], ['whole-club', 'Turkey Shoot Out, November 2026'], ['ring-circle', 'Rings in, November 2026'], ['usssa-nationals', '16U, 4th place, USSSA National Championships'], ['blue-team', 'Baby blue pinstripes, September 2026'], ['rings-night', 'Ring night, November 2026'], ['national-dugout', '18U National with Sam, September 2026'], ['handshake', 'Good game line'], ['huddle', 'All in'], ['studio-team', 'Picture day'], ['team-selfie', 'Team selfie'], ['home-run-ball', 'Home run number one, October 11, 2026'], ['cage-swing', 'Swings in the cages'], ['fac-infield', 'The home field'], ['fac-dugout', 'Third base side'] ];

/* Towns for the distance finder: town centers, straight line miles */
D.towns = [['Abilene',32.45,-99.73],['Alice',27.75,-98.07],['Amarillo',35.20,-101.83],['Angleton',29.17,-95.43],['Austin',30.27,-97.74],['Bastrop',30.11,-97.32],['Bay City',28.98,-95.97],['Baytown',29.74,-94.98],['Beaumont',30.08,-94.13],['Beeville',28.40,-97.75],['Belton',31.06,-97.46],['Big Spring',32.25,-101.48],['Boerne',29.79,-98.73],['Brenham',30.17,-96.40],['Brownsville',25.90,-97.50],['Brownwood',31.71,-98.99],['Bryan',30.67,-96.37],['Cedar Park',30.51,-97.82],['Childress',34.43,-100.20],['Cleburne',32.35,-97.39],['College Station',30.63,-96.33],['Conroe',30.31,-95.46],['Corpus Christi',27.80,-97.40],['Corsicana',32.10,-96.47],['Dalhart',36.06,-102.51],['Dallas',32.78,-96.80],['Del Rio',29.36,-100.90],['Denton',33.21,-97.13],['Eagle Pass',28.71,-100.50],['El Paso',31.76,-106.49],['Elgin',30.35,-97.37],['Fort Stockton',30.89,-102.88],['Fort Worth',32.76,-97.33],['Fredericksburg',30.28,-98.87],['Galveston',29.30,-94.80],['Georgetown',30.63,-97.68],['Giddings',30.18,-96.94],['Gonzales',29.50,-97.45],['Harker Heights',31.08,-97.66],['Harlingen',26.19,-97.70],['Houston',29.76,-95.37],['Huntsville',30.72,-95.55],['Hutto',30.54,-97.55],['Katy',29.79,-95.82],['Kerrville',30.05,-99.14],['Killeen',31.12,-97.73],['Kingsville',27.52,-97.86],['La Grange',29.91,-96.88],['Lake Jackson',29.03,-95.43],['Laredo',27.51,-99.51],['Leander',30.58,-97.85],['Lockhart',29.88,-97.67],['Longview',32.50,-94.74],['Lubbock',33.58,-101.86],['Lufkin',31.34,-94.73],['Manor',30.34,-97.56],['Marfa',30.31,-104.02],['Marshall',32.54,-94.37],['McAllen',26.20,-98.23],['Midland',32.00,-102.08],['Mount Pleasant',33.16,-94.97],['Nacogdoches',31.60,-94.66],['New Braunfels',29.70,-98.12],['Odessa',31.85,-102.37],['Palacios',28.71,-96.22],['Paris',33.66,-95.56],['Pearland',29.56,-95.29],['Pecos',31.42,-103.49],['Pflugerville',30.44,-97.62],['Plainview',34.18,-101.71],['Port Arthur',29.90,-93.93],['Portland',27.88,-97.32],['Presidio',29.56,-104.37],['Rockport',28.02,-97.05],['Round Rock',30.51,-97.68],['San Angelo',31.46,-100.44],['San Antonio',29.42,-98.49],['San Marcos',29.88,-97.94],['Seguin',29.57,-97.96],['Sherman',33.64,-96.61],['Smithville',30.01,-97.16],['Sonora',30.57,-100.64],['Sugar Land',29.62,-95.63],['Taylor',30.57,-97.41],['Temple',31.10,-97.34],['Texarkana',33.43,-94.05],['Tyler',32.35,-95.30],['Uvalde',29.21,-99.79],['Van Horn',31.04,-104.83],['Victoria',28.81,-97.00],['Waco',31.55,-97.15],['Wichita Falls',33.91,-98.49],['Zapata',26.91,-99.27]];
/* Texas outline in the quilt picture's own pixels, for "is that tap in Texas" */
D.tx = [[477,46],[475,676],[48,676],[59,707],[97,750],[123,761],[194,837],[254,876],[278,949],[314,1016],[356,1050],[440,1093],[464,1099],[499,1047],[518,998],[560,974],[590,985],[674,988],[721,1044],[761,1082],[781,1110],[805,1197],[859,1267],[901,1306],[907,1368],[929,1394],[949,1457],[985,1466],[1057,1508],[1123,1513],[1153,1537],[1182,1522],[1171,1460],[1157,1390],[1157,1334],[1180,1278],[1218,1229],[1272,1186],[1356,1135],[1426,1085],[1470,1050],[1512,1026],[1578,998],[1596,942],[1593,872],[1596,830],[1614,791],[1580,729],[1555,677],[1555,533],[1555,459],[1502,446],[1446,424],[1404,413],[1349,414],[1302,427],[1248,416],[1176,420],[1111,406],[1069,381],[1009,375],[943,364],[889,340],[841,318],[841,46],[477,46]];
/* picture sizes, so the page does not jump while they load */
D.dim = {"blue-team":[1500,796],"cage-swing":[1200,800],"fac-building":[1500,999],"fac-cages":[1300,866],"fac-dugout":[1500,999],"fac-field":[1500,999],"fac-gym":[1500,999],"fac-infield":[1500,999],"fac-racks":[1500,999],"fac-tunnel":[1300,866],"handshake":[1500,1318],"home-run-ball":[826,1100],"huddle":[1200,800],"logo-sm":[220,208],"logo":[737,697],"national-dugout":[1500,843],"national-pink":[1326,730],"quilt-1400":[1400,1339],"quilt-820":[820,784],"ring-circle":[1194,834],"rings-night":[1186,774],"sign-airforce":[899,1200],"sign-angelina":[899,1200],"sign-dallas":[1080,803],"sign-gardencity":[1080,810],"sign-kck":[1080,810],"sign-mcmurry":[1200,900],"sign-sagu":[642,520],"sign-schreiner":[1080,811],"sign-tamusa":[1079,1071],"studio-team":[1200,800],"team-selfie":[960,720],"uni-jerseys":[1500,1125],"uni-military":[746,900],"uni-navy":[970,1100],"uni-package":[1500,1077],"uni-white":[876,1300],"usssa-nationals":[1350,910],"western-nationals":[1254,836],"whole-club":[1326,534]};
