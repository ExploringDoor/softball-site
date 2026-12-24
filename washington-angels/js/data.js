/* Washington Angels Fastpitch sample site: all content lives here.
   REAL = taken from the club's public SportsRecruits organization, team and commits pages (read Dec 24, 2026).
   SAMPLE = made up to show a feature, and labelled Sample on the page. */
window.WA = (function () {
  var club = {
    name: 'Washington Angels Fastpitch',
    short: 'Washington Angels',
    home: 'West Richland, Washington',
    region: 'Tri-Cities, Eastern Washington',
    officialSite: 'https://www.washingtonangelsfastpitch.com',
    recruits: 'https://sportsrecruits.com/organization/washingtonangels',
    commitsUrl: 'https://sportsrecruits.com/committed/washingtonangels',
    facebook: 'https://www.facebook.com/WashingtonAngelsGold',
    // REAL club photos, from the club's Facebook page. Each: { src, alt, cap, w, h } (w and h are the file's pixels, so nothing is cropped)
    heroPhoto: { src: 'img/fb/team-red.webp', alt: 'Nine Washington Angels players in red jerseys lined up in an indoor cage', cap: 'At the TNJ Arizona Fall Invitational', w: 1180, h: 764 },
    schedulePhoto: { src: 'img/fb/helmets-wide.webp', alt: 'Angels helmets and gloves lined up in front of players warming up', cap: 'Helmets and gloves lined up during warmups', w: 1000, h: 505 },
    photos: [
      { src: 'img/fb/team-red.webp', alt: 'Nine Washington Angels players in red jerseys lined up in an indoor cage', cap: 'At the TNJ Arizona Fall Invitational', w: 1180, h: 764 },
      { src: 'img/fb/helmets.webp', alt: 'Angels helmets and gloves lined up in front of players warming up', cap: 'Helmets and gloves lined up during warmups', w: 1158, h: 808 }
    ]
  };

  /* ---------- Staff (REAL: SportsRecruits organization page, Staff section) ---------- */
  var staff = [
    { id: 'robert-benson', name: 'Robert Benson', role: 'Director and Recruiting Coordinator', img: 'img/staff/rbenson.webp', pos: '50% 0%', group: 'dir',
      note: 'Listed as recruiting coordinator on every Angels roster, and head coach of 14G Benson/Sitsler.' },
    { id: 'dan-barcomb', name: 'Dan Barcomb', role: 'Director', img: 'img/staff/barcomb.webp', pos: '50% 20%', group: 'dir', note: '' },
    { id: 'mick-hokanson', name: 'Mick Hokanson', role: 'Recruiting Coordinator', img: '', group: 'dir', note: '' },
    { id: 'kelsey-jager', name: 'Kelsey Jager', role: 'Head Coach, 18G Benson/Jager', img: '', group: 'coach', note: '' },
    { id: 'jeremy-kinsey', name: 'Jeremy Kinsey', role: 'Coach, 18G Benson/Jager', img: 'img/staff/kinsey.webp', pos: '50% 25%', group: 'coach', note: '' },
    { id: 'dennis-hiner', name: 'Dennis Hiner', role: 'Coach, 18G Benson/Hiner', img: 'img/staff/hiner.webp', pos: '50% 30%', group: 'coach', note: '' },
    { id: 'tammy-benson', name: 'Tammy Benson', role: 'Coach, 16G Gold Benson/Benson', img: 'img/staff/tbenson.webp', pos: '50% 20%', group: 'coach', note: '' },
    { id: 'emily-benson', name: 'Emily Benson', role: 'Coach, 16G Gold Benson/Benson', img: 'img/staff/ebenson.webp', pos: '50% 20%', group: 'coach',
      note: 'An Emily Benson is on the club\'s 2014 commit list (Western Washington University).' },
    { id: 'bob-hammond', name: 'Bob Hammond', role: 'Coach, 16U Benson/Hammond', img: '', group: 'coach', note: '' },
    { id: 'rob-sitsler', name: 'Rob Sitsler', role: 'Assistant Coach, 14G Benson/Sitsler', img: 'img/staff/sitsler.webp', pos: '50% 20%', group: 'coach', note: '' },
    { id: 'halle-dilger', name: 'Halle Dilger', role: 'Assistant Coach, 14G Benson/Sitsler', img: '', group: 'coach',
      note: 'On the club\'s 2024 commit list (Central Washington University).' },
    { id: 'chris-golden', name: 'Chris Golden', role: 'Head Coach, 14U Golden/Boyce', img: '', group: 'coach', note: '' },
    { id: 'brooklynn-boyce', name: 'Brooklynn Boyce', role: 'Assistant Coach, 14U Golden/Boyce', img: '', group: 'coach', note: '' }
  ];

  /* ---------- Teams and rosters (REAL: SportsRecruits team pages) ----------
     Roster rows: "number|name|grad year|positions". 14U teams show first name and last initial only. */
  var teams = [
    { key: '18j', slug: '18g-benson-jager', name: '18G Benson/Jager', age: '18U', town: 'West Richland, WA', hs: true,
      coaches: [['Kelsey Jager', 'Head Coach'], ['Jeremy Kinsey', 'Coach'], ['Robert Benson', 'Recruiting Coordinator']],
      roster: ['9|Jordan Brannon|2027|SS, UTL, C, INF', '8|Elle Cordero|2027|LF, OF, CF, RF', '14|Teah Garland|2028|1B, P', '2|Abby Gavin|2027|C, 2B',
        '18|Orian Hagen|2027|P, OF', '27|Madison Harris|2027|1B, C, OF', '7|Kenzie Hofstad|2027|SS, OF, UTL', '5|Neve Jimenez|2027|3B',
        '11|Layla Kraft|2027|C, 1B', '24|Brooklyn Moss|2027|OF, CF', '12|Bree Stacy|2028|2B, SS', '99|Adelyn Etzel|2027|1B, P, 3B',
        '3|Brooklyn White|2027|2B, SS, 3B, INF', '71|Samantha Yates|2027|OF, CF, RF, LF'] },
    { key: '18h', slug: '18g-benson-hiner', name: '18G Benson/Hiner', age: '18U', town: 'Richland, WA', hs: true,
      coaches: [['Dennis Hiner', 'Coach'], ['Robert Benson', 'Recruiting Coordinator']],
      roster: ['|Vida Davis|2029|P, OF', '|Gracelyn Downen|2029|P, SS, CF', '|Natalie Hernandez|2028|C, OF', '7|Cindi Howard|2028|CF, OF, UTL',
        '44|Kinsley Jones|2028|C, UTL, 3B, LF, OF', '24|Allison Langdon|2027|CF, RF, LF', '2|Emma Liljenberg|2027|SS, OF, INF, 2B', '27|Darby Litchfield|2028|OF, CF, LF, RF',
        '19|Courtney Morris|2027|C, UTL, SS, 2B', '22|Elyse Oca\u00f1az|2028|SS, INF', '14|Anna Ortega|2027|1B, P, 3B', '47|Brynli Ovenell|2027|3B, 1B, UTL, INF',
        '21|Channing Robison|2028|1B, C', '20|Avigail Rojas|2028|1B, 2B, 3B, OF, UTL'] },
    { key: '16g', slug: '16g-gold-benson-benson', name: '16G Gold Benson/Benson', age: '16U', town: 'West Richland, WA', hs: true,
      coaches: [['Tammy Benson', 'Coach'], ['Emily Benson', 'Coach'], ['Robert Benson', 'Recruiting Coordinator']],
      roster: ['14|Emma Boin|2029|SS, C, INF', '24|Kensie Boyce|2028|1B, 3B, INF', '27|Morgan Currin|2030|P', '22|Emersyn Flieger|2029|2B, OF',
        '|McKinna Griffis|2028|C, 3B, OF', '25|Krista Grootendorst|2028|P, INF', '|Shae Jones|2028|P, 1B', '|Addison Logan|2028|3B, P, 1B',
        '7|Addison Maples|2029|CF', '13|Reagan Mayfield|2030|1B, OF', '23|Taylor Passard|2029|3B, CF, UTL, SS, C', '3|Jazlynn Ramirez|2029|C, UTL',
        '44|Aviana Ramirez|2029|SS, C, UTL', '|Kylie Virgil|2028|C, INF', '11|Hayley Whitemarsh|2029|OF, INF, UTL'] },
    { key: '16h', slug: '16u-benson-hammond', name: '16U Benson/Hammond', age: '16U', town: 'West Richland, WA', hs: true,
      coaches: [['Bob Hammond', 'Coach'], ['Robert Benson', 'Recruiting Coordinator']],
      roster: ['28|Cadence Buscher|2028|P, 1B', '36|Zullah Cubbage|2028|1B, C, 3B', '44|Olivia Dudley|2028|OF, UTL, C, INF', '9|Sasha Garcia|2029|1B, 3B, INF',
        '25|Shaila Hernandez|2029|1B, P, 3B', '15|Aubree Johnson|2029|P, OF', '11|Rylee Morrow|2029|P, 1B', '7|Madelyn Murillo|2030|SS, 2B, LF, RF',
        '4|Brooklyn Ozuna|2029|3B, 1B, OF', '29|Lorraina Palmer|2028|OF, INF', '5|Raelynn Poppoff|2029|C, 3B', '3|Amayiah Ramirez|2028|2B, OF',
        '|Keirah Randolph|2029|P, OF', '23|Siana Valdez|2029|OF, 2B'] },
    { key: '14s', slug: '14g-benson-sitsler', name: '14G Benson/Sitsler', age: '14U', town: 'West Richland, WA', hs: false,
      coaches: [['Robert Benson', 'Head Coach and Recruiting Coordinator'], ['Rob Sitsler', 'Assistant Coach'], ['Halle Dilger', 'Assistant Coach']],
      roster: ['23|Addison C.|2030|C, P, SS, OF', '1|Millie C.|2030|SS, P, 2B', '14|Victoria D.|2031|P, C, INF', '4|Kailynn F.|2031|SS, P, C, 2B',
        '22|Chloe J.|2030|P, 3B, 1B', '6|Scarlett K.|2030|CF, RF', '2|Jayhen K.|2030|CF', '8|Emerson R.|2030|OF, 2B',
        '|Piper S.|2031|P, CF, SS', '55|Easton T.|2030|C, 3B', '24|Darby W.|2030|3B', '33|Brooklyn W.|2030|P, 1B, RF', '11|Kendall Z.|2030|1B, 2B, 3B, INF'] },
    { key: '14g', slug: '14u-golden-boyce', name: '14U Golden/Boyce', age: '14U', town: 'West Richland, WA', hs: false,
      coaches: [['Chris Golden', 'Head Coach'], ['Brooklynn Boyce', 'Assistant Coach'], ['Robert Benson', 'Recruiting Coordinator']],
      roster: ['15|Emily B.|2030|P, 1B', '28|Kyla B.|2031|P, 3B, 1B', '13|Adilynn E.|2031|OF, 2B, CF, C', '99|Gracie F.|2030|CF, 1B, UTL',
        '9|Sophia G.|2031|C, 2B, OF, SS', '4|Janie H.|2030|2B, P, OF', '|Zoe M.|2031|', '|Kaila O.|2032|3B, OF',
        '17|Rylee S.|2031|C, OF, 1B', '1|Kenzie T.|2031|SS, 2B, OF', '18|Paige V.|2031|OF, LF, RF'] }
  ];

  /* ---------- Events (REAL: SportsRecruits event schedules on the six team pages) ---------- */
  var ALL = ['18j', '18h', '16g', '16h', '14s', '14g'];
  var upcoming = [
    { name: 'Kate Austin Memorial', date: 'Jun 12 to 13, 2027', where: 'Pasco, WA', teams: ALL, home: true },
    { name: 'Valley Invite', date: 'Jun 18 to 20, 2027', where: 'Hillsboro, OR', teams: ['18j', '18h', '16g', '16h', '14s'] }
  ];
  var season2026 = [
    { name: 'Kate Austin Memorial', date: 'Jun 13 to 14', where: 'Richland, WA', teams: ALL, home: true },
    { name: 'Triple Crown Valley Invite', date: 'Jun 19 to 21', where: 'Hillsboro, OR', teams: ['18j', '18h', '16g', '16h', '14s'] },
    { name: 'PGF National Qualifier', date: 'Jun 26 to 28', where: 'Milwaukie, OR', teams: ['18j', '16h'] },
    { name: 'NSA State', date: 'Jun 26 to 28', where: 'Tri-Cities, WA', teams: ['18h'], home: true },
    { name: 'IDT', date: 'Jun 29 to Jul 5', where: 'Boulder, CO', teams: ['18j', '16g', '16h'] },
    { name: 'Sluggers and Dingers', date: 'Jul 11 to 12', where: 'Pasco, WA', teams: ALL, home: true },
    { name: 'PGF Nationals, Week 1', date: 'Jul 18 to 25', where: 'Huntington Beach, CA', teams: ['18j', '16h'] },
    { name: 'Triple Crown World Series', date: 'Jul 20', where: 'Portland, OR', teams: ['18h'] },
    { name: 'AFON West (Alliance Fastpitch Open Nationals)', date: 'Jul 21 to 26', where: 'Chino Hills, CA', teams: ['16h'] },
    { name: 'PGF Nationals, Week 2', date: 'Jul 26 to Aug 2', where: 'Huntington Beach, CA', teams: ['16g', '14s'] },
    { name: 'Border Battle', date: 'Sep 12 to 13', where: 'Tri-Cities, WA', teams: ['18h'], home: true },
    { name: 'C of I Invite', date: 'Sep 19 to 20', where: 'Caldwell, ID', teams: ['18j', '18h', '16g'] },
    { name: 'Fall Classic', date: 'Oct 3', where: 'Pasco, WA', teams: ALL, home: true },
    { name: 'Play in Pink', date: 'Oct 11 to 12', where: 'Pasco, WA', teams: ALL, home: true },
    { name: 'The Yard Fall Invite', date: 'Oct 17 to 18', where: '', teams: ['18h', '16h'] },
    { name: 'Ronald McDonald', date: 'Oct 17 to 19', where: 'Houston, TX', teams: ['18j', '16g', '14s'] },
    { name: 'Arizona Fall Invite', date: 'Oct 30 to Nov 1', where: 'Scottsdale, AZ', teams: ['18j', '16g'] },
    { name: 'Arizona Fall Showcase', date: 'Nov 6 to 8', where: 'Scottsdale, AZ', teams: ['16h'] },
    { name: 'USA Preps Neon Nights', date: 'Nov 7 to 8', where: 'Las Vegas, NV', teams: ['18h'] },
    { name: 'Don Battles', date: 'Nov 20 to 22', where: 'Chino Hills, CA', teams: ['18j', '18h'] },
    { name: 'Early Thanksgiving Showcase', date: 'Nov 20 to 22', where: 'Huntington Beach, CA', teams: ['16g', '16h', '14s'] }
  ];
  // National stage events on the club's SportsRecruits schedule, by year (REAL).
  var bigStage = [
    ['2026', 'PGF Nationals (Huntington Beach), IDT (Boulder), AFON West (Chino Hills), Triple Crown World Series (Portland)'],
    ['2025', 'Triple Crown World Series (Portland), IDT (Boulder), Top Gun Select (Shawnee, KS), Coastal Classic (Tampa)'],
    ['2024', 'PGF Nationals (Huntington Beach), TC Nationals (Chino Hills), IDT (Boulder), West Coast World Series (Las Vegas)'],
    ['2023', 'PGF Nationals (Irvine and Huntington Beach), Triple Crown Nationals (Atlanta), IDT (Boulder)'],
    ['2021', 'PGF Nationals (Irvine and Huntington Beach), Triple Crown OKC'],
    ['2020', 'PGF National Championships (Huntington Beach), 18U Gold National Championship (Oklahoma City)'],
    ['2019', 'PGF Nationals (California), Triple Crown World Series (Park City and Reno)']
  ];
  var states = ['Washington', 'Oregon', 'Idaho', 'Montana', 'California', 'Nevada', 'Arizona', 'Utah', 'Colorado', 'Kansas', 'Oklahoma', 'Texas', 'Georgia', 'Florida'];

  /* ---------- College commits (REAL: SportsRecruits "College Commits List" for the club) ----------
     "name|college|division as labelled on that page". Two community colleges that the page labels
     "NCAA DI" are left without a division here. */
  var C = {
    2027: ['Jordan Brannon|University of North Dakota|NCAA DI', 'Jaiden Corbey|North Idaho College|NWAC', 'Elle Cordero|Avila University|NAIA', 'Jenna Davenport|Biola University|NCAA DII',
      'Jordyn Emerick|New Mexico Highlands University|NCAA DII', 'Avery Graham|Whitworth University|NCAA DIII', 'Orian Hagen|Western Washington University|NCAA DII', 'Madison Harris|The College of Idaho|NAIA',
      'Kenzie Hofstad|Western Washington University|NCAA DII', 'Madelyn Hurley|Linfield University|NCAA DIII', 'Neve Jimenez|Western Washington University|NCAA DII', 'Emma Liljenberg|Arizona Christian University|NAIA',
      'Anna Ortega|George Fox University|NCAA DIII', 'Adelyn Etzel|University of Wisconsin River Falls|NCAA DIII', 'Elle Wemhoff|The College of Idaho|NAIA', 'Brooklyn White|Pacific Lutheran University|NCAA DIII',
      'Sierra Whitmore|Southwestern Oregon Community College|NWAC'],
    2026: ['Riley Atwood|Taft College|CCCAA', 'Isabel Barry|William Peace University|NCAA DIII', 'Amilia Borchert|St. Cloud State University|NCAA DII', 'Addie Bowen|Bushnell University|NAIA',
      'Joselyn Dodds|State Fair Community College|NJCAA DI', 'Keilah Franco|Cottey College|NAIA', 'Rio Hayes|Olympic College|NWAC', 'KaeLee Kolden|McLennan Community College|NJCAA DI',
      'Addy Leonetti|Highline College|NWAC', 'Whitney Mackay|Blue Mountain Community College|NWAC', 'Bella Magallon|Columbia Basin College|NWAC', 'Kaydence Mathews|New England College|NCAA DIII',
      'Kaylee Mathson|College of Southern Nevada|NJCAA DI', 'Emmalee Mohr|Western Washington University|NCAA DII', 'Elizabeth O\'Leary|Central Washington University|NCAA DII', 'Danna Quinlan|Corban University|NAIA',
      'Crimson Rice|Presbyterian College|NCAA DI', 'Heidi Sweet|Montana State University Billings|NCAA DII', 'Ava Jo Thorson|Southeastern Community College|NJCAA DI', 'Hannah Towne|Columbia Basin College|NWAC'],
    2025: ['Jenna Barney|University of Montana|NCAA DI', 'Loryn Barney|Eastern Oregon University|NAIA', 'Adrienne Berube|Carroll College|NAIA', 'Payton Chacon|Western Washington University|NCAA DII',
      'Gabriella Garza|Bushnell University|NAIA', 'Aisling Giguiere|Walla Walla Community College|NWAC', 'Amber Harwood|Blue Mountain Community College|NWAC', 'Jadyn Holdren|Central Washington University|NCAA DII',
      'Madi Keon|Briar Cliff University|NAIA', 'Rylee Mangum|Blue Mountain Community College|NWAC', 'Alyssa Melendez|The College of Idaho|NAIA', 'Jessica Melendez|Black Hills State University|NCAA DII',
      'Samantha Melendez|Trinity University (Texas)|NCAA DIII', 'Kendall Murphy|The College of Idaho|NAIA', 'Hadley Oylear|Western Washington University|NCAA DII', 'Rylee Richman|Chemeketa Community College|',
      'Lizzy Romero|Porterville College|CCCAA', 'Ella Sams|Walla Walla Community College|NWAC', 'Riley Smith|Denison University|NCAA DIII', 'Nadia Stroh|Simpson University|NAIA',
      'Carah Sweet|University of Montana|NCAA DI', 'Emry Woods|Dawson Community College|NJCAA DI'],
    2024: ['Ella Booth|Simon Fraser University|U Sports', 'Melise Brown|Central Washington University|NCAA DII', 'Hannah Butcher|Arizona Christian University|NAIA', 'Reese Caranna|Pfeiffer University|NCAA DIII',
      'Ashlyn Crone|Treasure Valley Community College|NWAC', 'Halle Dilger|Central Washington University|NCAA DII', 'Brooke Dodson|North Central University|NCAA DIII', 'Amarie Guzman|Columbia Basin College|NWAC',
      'Katelyn Meyer|North Park University|NCAA DIII', 'Bailey Moore|Blue Mountain Community College|NWAC', 'Gracie Nelson|Western Oregon University|NCAA DII', 'Leah North|The College of Idaho|NAIA',
      'Kaylie Northrop|Appalachian State University|NCAA DI', 'Olivia Oergel|California Lutheran University|NCAA DIII', 'Brooklyn Ragland|Georgian Court University|NCAA DII', 'Carly Reyes Mims|Black Hills State University|NCAA DII',
      'Adriana Rodriguez|Central Washington University|NCAA DII', 'Morgan Ross|Spokane Falls Community College|NWAC', 'Hailey Stallings|St. Cloud Technical and Community College|NJCAA DIII', 'Adrianna Steele|Columbia Basin College|NWAC',
      'Sydney Stocker|Eastern Oregon University|NAIA', 'Kynlea Toner|Whitworth University|NCAA DIII', 'Kendall Townsend|George Fox University|NCAA DIII', 'Dallaney Unseth|Spokane Community College|NWAC',
      'Miccaela Valdez|Wenatchee Valley College|NWAC'],
    2023: ['Lauryn Bergevin|Northwest Nazarene University|NCAA DII', 'Hope Bodak|Western Oregon University|NCAA DII', 'Gracie Boe|Wayland Baptist University|NAIA', 'Joelie Eder|Lower Columbia College|NWAC',
      'Olivia Elrod|Mt. Hood Community College|NWAC', 'Mireyah Galvez|Bellevue College|NWAC', 'Tori Goodell|Southwestern Oregon Community College|NWAC', 'Zoe Hardy|University of Central Arkansas|NCAA DI',
      'Dilynn Hite|Spokane Community College|NWAC', 'Clarissa Howard|Mt. Hood Community College|NWAC', 'Addie Johnson|Whitworth University|NCAA DIII', 'Taylor Klasen|Southern Oregon University|NAIA',
      'Camryn McDonald|Idaho State University|NCAA DI', 'M. Faith Nichols|North Idaho College|NWAC', 'Makala Perez|Allen University|NCAA DII', 'Madison Sanchez|Walla Walla Community College|NWAC',
      'Brooklyn Schneidt|Western Oregon University|NCAA DII', 'Anna-Marie Shaffer|Bellevue College|NWAC', 'Macey Tovar|Mt. Hood Community College|NWAC', 'Izzy Vick|University of St. Thomas (Minnesota)|NCAA DI',
      'Jessica Waters|California Lutheran University|NCAA DIII', 'Samantha Wilks|Blue Mountain Community College|NWAC', 'Asha Zamora|Clackamas Community College|'],
    2022: ['Taryn Barney|University of Texas at Tyler|NCAA DII', 'Isabella Bay|Western Washington University|NCAA DII', 'Bailey Benson|Chaminade University of Honolulu|NCAA DII', 'Graci Brady|Columbia Basin College|NWAC',
      'Chloe Flerchinger|The College of Idaho|NAIA', 'Anika Garcia|Central Washington University|NCAA DII', 'Bailey Hausenbuiller|Columbia Basin College|NWAC', 'Allison Heater|Lower Columbia College|NWAC',
      'Taylor Longhorn|Linfield University|NCAA DIII', 'Sawyer Stenson|Lower Columbia College|NWAC', 'Maliyah Twitty|Lower Columbia College|NWAC'],
    2021: ['Lexi Barcomb|Western Washington University|NCAA DII', 'Amaya Davis|Western Washington University|NCAA DII', 'Hailey Grall|Grand Canyon University|NCAA DI', 'Kiley Heinz|Wenatchee Valley College|NWAC',
      'Hannah Jablonski|University of Montana|NCAA DI', 'Ambrie Jones|The College of Idaho|NAIA', 'Madison Kinsey|The College of Idaho|NAIA', 'Emma Pennala|McCook Community College|NJCAA DI',
      'Isabella Qunell|Bellevue College|NWAC', 'Makayla Sanchez|Wenatchee Valley College|NWAC', 'Phoebe Schultze|Mt. Hood Community College|NWAC', 'Sydney Wells|Fordham University|NCAA DI'],
    2020: ['Ashley Cameron|Arizona State University|NCAA DI', 'Abbie Cuello|Central Washington University|NCAA DII', 'Cienna Gunter|Central Washington University|NCAA DII', 'Madie Harrell|Columbia Basin College|NWAC',
      'Marlee Martin|Arizona Christian University|NAIA', 'Addison Pettit|Bradley University|NCAA DI', 'Annie Polster|The College of Idaho|NAIA', 'Bailey Rose|Portland State University|NCAA DI',
      'Mckenna Stallings|Eastern Oregon University|NAIA', 'Bailey Warren|Winthrop University|NCAA DI'],
    2019: ['Alexis Barreras|Central Washington University|NCAA DII', 'Emily Celisse Garza|University of South Carolina Upstate|NCAA DI', 'Meghan Kinsey|Mt. Hood Community College|NWAC', 'Kate Kukla|University of Texas at El Paso|NCAA DI',
      'Lynsie Miracle|University of Massachusetts Dartmouth|NCAA DIII', 'Sydney Stefani|Idaho State University|NCAA DI'],
    2018: ['Maddie Brandner|Western Oregon University|NCAA DII', 'Macy Christianson|Western Oregon University|NCAA DII', 'Ryen Mullaly|Hawaii Pacific University|NCAA DII', 'Baylei Ozuna|Ottawa University Surprise|NAIA',
      'Sydney Stoner|Columbia Basin College|NWAC', 'Maddy Thomas|Whitworth University|NCAA DIII'],
    2017: ['Mariah Deleon|Western Oregon University|NCAA DII', 'Julianne (JJ) Hammond|Willamette University|NCAA DIII', 'Katie Kastning|Central Washington University|NCAA DII', 'Kelly Kukla|University of Colorado Colorado Springs|NCAA DII',
      'Dominique Martinez|University of Hawaii at Manoa|NCAA DI', 'Mayu Molina|Oregon State University|NCAA DI', 'Alexandria Mulholland|Wesleyan University|NCAA DIII', 'Emma Sweet|Utah Tech University|NCAA DI'],
    2016: ['Megan Aliverti|University of Wisconsin Parkside|NCAA DII', 'Rile Berg|University of Wisconsin Parkside|NCAA DII', 'Jensen Kirkwood|Corban University|NAIA', 'Paige Liikala|Central Washington University|NCAA DII',
      'Kenzie Lowry|Western Oregon University|NCAA DII', 'Madison Martinez|Campbell University|NCAA DI', 'Stephanie Merwin|Oregon State University|NCAA DI', 'Hanna Spero|Central Washington University|NCAA DII'],
    2015: ['Alexis Alaniz|Wenatchee Valley College|NWAC', 'Tawny Becker|George Fox University|NCAA DIII', 'Jenna Castilleja|Arizona Christian University|NAIA', 'Baylee Day|Corban University|NAIA',
      'Emily Dubois|Columbia Basin College|NWAC', 'Jazmynn Jesse|Stetson University|NCAA DI', 'McKenna Mathis|Western Washington University|NCAA DII', 'Abby Perryman|Campbell University|NCAA DI',
      'Victoria Vargas|Columbia Basin College|NWAC', 'Carlie Wyant|Columbia Basin College|NWAC'],
    2014: ['Kayla Andrews|Central Washington University|NCAA DII', 'Emily Benson|Western Washington University|NCAA DII', 'Cheyenne Fletcher|Linfield University|NCAA DIII', 'Taelor Griffin|Central Washington University|NCAA DII',
      'Courtney Kent|Spokane Community College|NWAC', 'Chaliegh Kirkwood|Corban University|NAIA', 'Melanie Oord|Linfield University|NCAA DIII', 'Kadi Patterson|Concordia University (OR)|NCAA DII',
      'Tressa Raddach|Western Washington University|NCAA DII', 'Carlie Richards|Western Washington University|NCAA DII', 'Cylie Richards|Western Washington University|NCAA DII', 'Selena Rima|East Texas A&M University|NCAA DI',
      'Hunter Schneitter|Wenatchee Valley College|NWAC', 'Whitney Weber|University of Colorado Colorado Springs|NCAA DII']
  };
  var commits = [];
  Object.keys(C).sort().reverse().forEach(function (y) {
    C[y].forEach(function (r) { var p = r.split('|'); commits.push({ year: +y, name: p[0], college: p[1], div: p[2] }); });
  });

  // SportsRecruits "Connections" panel on the club page (REAL, as shown Dec 24, 2026).
  var connections = { total: 106, d1: 21, d2: 13, d3: 18, other: 54 };

  /* ---------- SAMPLE content (labelled Sample on the page) ---------- */
  var tryouts = [
    { id: 't14', age: '14U', date: 'Sat, Aug 7, 2027', time: '9:00 to 11:00 AM', where: 'Tri-Cities field to be announced' },
    { id: 't16', age: '16U', date: 'Sat, Aug 7, 2027', time: '12:00 to 2:00 PM', where: 'Tri-Cities field to be announced' },
    { id: 't18', age: '18U', date: 'Sun, Aug 8, 2027', time: '10:00 AM to 12:30 PM', where: 'Tri-Cities field to be announced' }
  ];
  var fees = [
    { id: 'f14', label: '14U season', price: 950 },
    { id: 'f16', label: '16U season', price: 1250 },
    { id: 'f18', label: '18U season', price: 1450 }
  ];
  var extras = [
    { id: 'x1', label: 'Uniform package', price: 185 },
    { id: 'x2', label: 'Winter hitting sessions', price: 120 },
    { id: 'x3', label: 'Recruiting profile setup', price: 60 }
  ];
  var samplePlayer = {
    name: 'Sample Player', num: '00', grad: '2028', pos: 'SS, 2B', team: '18U',
    bats: 'R', throws: 'R',
    measurables: [['Home to first', '2.9 sec'], ['Overhand velocity', '61 mph'], ['Exit velocity', '68 mph'], ['Pop time', 'Not a catcher']],
    academics: 'Honor roll. Interested in nursing and education programs.',
    statement: 'This is where a player writes two or three sentences in her own words about how she plays and what she wants in a college.',
    refs: [['Club coach', 'Head coach name and club email'], ['High school coach', 'Coach name and school email']]
  };

  return { club: club, staff: staff, teams: teams, upcoming: upcoming, season2026: season2026, bigStage: bigStage, states: states,
    commits: commits, connections: connections, tryouts: tryouts, fees: fees, extras: extras, samplePlayer: samplePlayer };
})();
