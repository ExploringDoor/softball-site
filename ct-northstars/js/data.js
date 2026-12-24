/* CT Northstars sample site content. Everything here is from ctnorthstars.com (read Dec 24, 2026) unless marked sample. */
window.CNS = {
  club: {
    name: 'CT Northstars',
    legal: 'CT Your Own NorthStars Basketball Program Inc.',
    est: 1997,
    plex: { name: 'Northstars SportsPlex', addr: '310 Albany Turnpike, Canton, CT 06019', phone: '(860) 352-8037' },
    office: { name: 'Northstars Office', addr: '1973 Park Street, Hartford, CT 06106', phone: '(860) 523-4888' },
    katie: { name: 'Katie DaCosta', phone: '(860) 985-7005', email: 'KatieDaCosta@ctnorthstars.com' },
    ray: { name: 'Ray DaCosta', phone: '(860) 847-2323', email: 'RayDaCosta@ctnorthstars.com' },
    social: [['Instagram', 'https://www.instagram.com/ctnorthstars/'], ['Facebook', 'https://www.facebook.com/CtNorthStars'], ['X', 'https://twitter.com/ctnorthstars']]
  },

  /* [id, w, h, alt, caption] */
  gallery: [
    ['girls-black-2017', 1066, 800, 'CT Northstars girls team in black uniforms with their red team bags', 'Northstars girls on the road, 2017 season'],
    ['girls-trophy-2017', 1066, 800, 'CT Northstars girls team with a championship trophy', 'Tournament champions, 2017 season'],
    ['girls-fusion-2018', 769, 796, 'CT Northstars 9th grade girls with the Mass Fusion trophy', '9th Grade Girls, Mass Fusion Spring Showdown champions, April 2018'],
    ['boys-vertical-2018', 800, 600, 'CT Northstars 17 and Under boys in Vertical Hoops champion shirts', '17 and Under Boys, Vertical Hoops Tournament champions, April 2018'],
    ['boys-trophy-2017', 1100, 710, 'CT Northstars boys team with a tournament trophy', 'Tournament champions, 2017 season'],
    ['huddle-2018', 718, 792, 'CT Northstars 8th grade boys in a team huddle, seen from above', '8th Grade Boys, team huddle, 2018'],
    ['timeout-2018', 1067, 800, 'CT Northstars 11th grade boys during a time out', '11th Grade Boys, time out, 2018'],
    ['girls-9th-classic-2018', 450, 443, 'CT Northstars 9th grade team in Spring Classic champion shirts', '9th Grade, CT Northstars Spring Classic champions, 2018'],
    ['boys-6th-classic-2018', 1067, 800, 'CT Northstars 6th grade boys in Spring Classic champion shirts', '6th Grade, CT Northstars Spring Classic champions, 2018'],
    ['fusion-banner-2018', 698, 289, 'CT Northstars 11th grade team holding the Mass Fusion Spring Showdown banner', '11th Grade, Mass Fusion champions, April 2018'],
    ['girls-red-2017', 1066, 800, 'CT Northstars girls team in red uniforms', 'Northstars girls, 2017 season'],
    ['girls-pink-2017', 1066, 800, 'CT Northstars girls team in tournament shirts', 'Tournament weekend, 2017 season'],
    ['girls-team-2017', 800, 1066, 'CT Northstars girls team photo in black uniforms', 'Northstars girls, 2017 season'],
    ['boys-blue-2017', 1066, 800, 'CT Northstars boys team in champion shirts', 'Tournament champions, 2017 season'],
    ['boys-white-2017', 1066, 800, 'CT Northstars boys team in tournament shirts', 'Tournament weekend, 2017 season'],
    ['boys-hall-2017', 1066, 800, 'CT Northstars boys team in champion shirts', 'Tournament champions, 2017 season'],
    ['boys-red-2017', 1024, 768, 'CT Northstars boys team in red tournament shirts', 'Tournament weekend, 2017 season'],
    ['boys-gym-2017', 1066, 800, 'CT Northstars boys team after a tournament', 'Northstars boys, 2017 season'],
    ['boys-outside-2017', 1066, 800, 'CT Northstars boys team in black uniforms', 'Northstars boys, 2017 season'],
    ['clinic-sportsplex', 1179, 566, 'Players in defensive stance during a clinic at the Northstars SportsPlex', 'Clinic at the Northstars SportsPlex, Canton']
  ],

  /* Result tiles from the club's own Facebook graphics. Class, record, result and coach are printed on each tile.
     The tiles were cropped below the event name, so check `event` against the original post before changing it.
     The graphics give no dates, so none are shown. group = team page the class year belongs to. */
  results: [
    { img: '2029-junior-hoophall', w: 336, h: 390, cls: 'Class of 2029', side: 'Girls', event: 'Junior HoopHall', rec: '3-0', group: 'girls-hs', alt: 'Class of 2029 girls in black champions shirts with a trophy' },
    { img: '2029-boys-battle-belt', w: 332, h: 382, cls: 'Class of 2029', side: 'Boys', event: 'ZG Battle For the Belt', rec: '3-1', group: 'boys-hs', alt: 'Class of 2029 boys in white ZG champions shirts holding a championship belt' },
    { img: '2028-grand-finale', w: 340, h: 390, cls: 'Class of 2028', side: 'Girls', event: 'ZG NY Grand Finale', rec: '3-0', group: 'girls-hs', alt: 'Class of 2028 girls in black Northstars uniforms' },
    { img: '2034-2035-battle-belt', w: 332, h: 384, cls: 'Class of 2034 and 2035', side: 'Boys', event: 'ZG Battle For the Belt', rec: '5-0', group: 'boys-38', alt: 'Class of 2034 and 2035 boys in white ZG champions shirts holding a championship belt' },
    { img: '2032-clash-of-champions', w: 332, h: 382, cls: 'Class of 2032', side: 'Girls', event: 'ZG Clash of Champions', rec: '4-0', group: 'girls-38', alt: 'Class of 2032 girls in orange shirts in front of the Northstars mural' },
    { img: '2029-girls-battle-belt', w: 332, h: 382, cls: 'Class of 2029', side: 'Girls', event: 'ZG Battle For the Belt', rec: '4-0', group: 'girls-hs', alt: 'Class of 2029 girls in white ZG champions shirts with a championship belt in front of the Northstars mural' },
    { img: '2029-clash-of-champions', w: 330, h: 382, cls: 'Class of 2029', side: 'Girls', event: 'ZG Clash of Champions', rec: '3-0', group: 'girls-hs', alt: 'Class of 2029 girls in black Northstars uniforms on the court' }
  ],

  /* Program groups: exactly the four groups the club holds tryouts for. */
  teams: [
    { id: 'girls-hs', side: 'Girls', grade: '9th to 12th Grade', short: 'High School Girls', photo: 'girls-fusion-2018',
      circuit: 'UA Rise Circuit', levels: [['Elite teams', 'UA Rise Circuit at 15U, 16U and 17U, plus college showcase tournaments.'], ['State teams', 'Connecticut and New England tournaments.']],
      blurb: 'The elite girls teams play the UA Rise Circuit, Under Armour\'s league style circuit for 15U, 16U and 17U travel teams. The club says it is one of the only Connecticut programs on it, with the travel kept to the East Coast.',
      titles: ['2018: 9th Grade Girls, Mass Fusion Spring Showdown champions', '2018: 9th Grade, CT Northstars Spring Classic champions', '2017: 9th Grade Girls, Zero Gravity National Tournament champions'],
      pics: ['girls-fusion-2018', 'girls-9th-classic-2018', 'girls-black-2017'] },
    { id: 'boys-hs', side: 'Boys', grade: '9th to 12th Grade', short: 'High School Boys', photo: 'boys-vertical-2018',
      circuit: 'ZGXL and Hoop Group', levels: [['Elite teams', 'ZGXL Circuit and Hoop Group Circuit, plus college showcase tournaments.'], ['State teams', 'Connecticut and New England tournaments.']],
      blurb: 'The elite boys teams represent the program in 2026-27 on the ZGXL Circuit and the Hoop Group Circuit, with college showcase weekends on the spring schedule.',
      titles: ['2019: 15 and Under Boys, gold medal, CT AAU State Tournament', '2019: 15 and Under Boys, silver medal, CT AAU State Tournament', '2018: 17 and Under Boys, silver medal, Division I States', '2018: 17 and Under Boys, Vertical Hoops Tournament champions', '2015: 15 and Under Boys, gold medal, Division I States', '2014: 17 and Under Boys, 3rd place at AAU Nationals', '2014: 17 and Under Boys, gold medal, Division I States'],
      pics: ['boys-vertical-2018', 'timeout-2018', 'fusion-banner-2018'] },
    { id: 'girls-38', side: 'Girls', grade: '3rd to 8th Grade', short: '3rd to 8th Girls', photo: 'girls-trophy-2017',
      circuit: 'State and regional', levels: [['AAU teams', 'Fall, spring and summer AAU seasons.'], ['Winter travel', 'Winter travel teams for grades 3 to 8.']],
      blurb: 'Younger players learn the skills they need to compete at the circuit level later on. Girls teams run from 3rd grade through 8th grade across the fall, winter, spring and summer seasons.',
      titles: ['2021: 4th and 5th Grade Girls, CNS Winter League champions', '2018: 10 and Under Girls, gold medal, Division I States', '2018: 14 and Under Girls, silver medal, Division I States', '2018: 11 and Under Girls, bronze medal, Division I States', '2017: 8th Grade Girls, NH Spartans, Maine by the Beach and CT Heat tournament champions', '2017: 6th Grade Girls, Maine By the Beach champions, 4 and 0', '2016: 14 and Under Girls, gold medal, Division I States'],
      pics: ['girls-trophy-2017', 'girls-red-2017', 'girls-team-2017'] },
    { id: 'boys-38', side: 'Boys', grade: '3rd to 8th Grade', short: '3rd to 8th Boys', photo: 'boys-trophy-2017',
      circuit: 'State and regional', levels: [['AAU teams', 'Fall, spring and summer AAU seasons.'], ['Winter travel', 'Winter travel teams for grades 3 to 8.']],
      blurb: 'Boys teams run from 3rd grade through 8th grade. The focus in these years is fundamentals, teamwork and learning how to compete.',
      titles: ['2019: 12 and Under Boys, gold medal, CT AAU State Tournament', '2019: 13 and Under Boys, silver medal, CT AAU State Tournament', '2019: 11 and Under and 12 and Under Boys, bronze medals, CT AAU State Tournament', '2018: 8th Grade Boys, CT Roughriders tournament champions', '2018: 6th Grade, CT Northstars Spring Classic champions', '2017: 5th Grade Boys, NEBC Vermont tournament champions, 4 and 0', '2017: 7th Grade Boys, Boston Warriors tournament champions, 3 and 0'],
      pics: ['boys-trophy-2017', 'huddle-2018', 'boys-6th-classic-2018'] }
  ],

  seasons: [
    { name: 'Spring AAU', when: 'Tryouts August to November, season in spring', lines: ['Elite teams: 11 tournaments, 2 practices a week', 'UA Rise Circuit and ZGXL Circuit', 'College showcase tournaments', 'State teams: 8 tournaments, 2 practices a week', 'Uniforms and backpacks'] },
    { name: 'Summer AAU', when: 'Tryouts in June', lines: ['Elite teams: 4 tournaments, 3 to 4 of them top college exposure events', '2 practices a week', 'State teams: 4 tournaments, 1 to 2 practices a week', 'Summer League', 'Uniforms and backpacks'] },
    { name: 'Fall AAU', when: 'Tryouts late July and August', lines: ['4 tournaments', '1 practice a week', 'CT Northstars Fall League', 'Based at the Northstars SportsPlex in Canton'] },
    { name: 'Winter Travel', when: 'Tryouts late October and November', lines: ['Grades 3 to 8, girls and boys', 'Travel season alongside town and school ball', 'Home gym: Northstars SportsPlex'] }
  ],
  showcases: ['Hoop Group', 'Basketbull', 'Run to the Roses', 'Gym Rats', 'USJN', 'NERR', 'Rumble in the Bronx', 'UA Rise', 'ZGXL'],

  /* Tryout dates exactly as posted on the club's tryout pages. */
  tryouts: {
    fee: 20,
    spring: { title: 'Spring 2027 AAU tryouts', note: 'These dates were posted for fall 2026 and have passed. Ask about a late evaluation with the form below.',
      hs: [['2026-08-29', 'Girls 11:00 to 12:30. 9th Boys 9:00 to 10:30. 10th to 12th Boys 1:00 to 2:30'], ['2026-10-12', 'Girls 7:00 to 8:00. 9th Boys 7:00 to 8:00. 10th to 12th Boys 8:00 to 9:00'], ['2026-10-28', 'Girls 7:00 to 8:00. 9th Boys 7:00 to 8:00. 10th to 12th Boys 8:00 to 9:00'], ['2026-11-19', 'Girls 7:00 to 8:00. Boys 8:00 to 9:00'], ['2026-11-21', 'Girls 9:00 to 10:00 AM. Boys 10:00 to 11:00 AM'], ['2026-11-23', 'Girls 7:00 to 8:00. Boys 8:00 to 9:00']],
      ms: [['2026-10-12', 'Girls 5:00 to 6:00. Boys 6:00 to 7:00'], ['2026-10-28', 'Girls 5:00 to 6:00. Boys 6:00 to 7:00'], ['2026-11-18', 'Girls 6:30 to 7:30. Boys 7:30 to 8:30'], ['2026-11-21', 'Girls 9:00 to 10:00 AM. Boys 10:00 to 11:00 AM'], ['2026-11-23', 'Girls 6:30 to 7:30. Boys 7:30 to 8:30']] },
    winter: [['2026-10-29', 'Girls 5:30 to 6:30. Boys 6:30 to 7:30'], ['2026-11-05', 'Girls 5:30 to 6:30. Boys 6:30 to 7:30'], ['2026-11-12', 'Girls 5:30 to 6:30. Boys 6:30 to 7:30']],
    fall: [['2026-07-31', '3rd to 8th: Girls 5:30, Boys 6:30. 9th to 12th: Girls 7:00, Boys 8:00'], ['2026-08-08', '3rd to 8th: Girls 1:00, Boys 2:30. 9th to 12th: Girls 4:00, Boys 5:30'], ['2026-08-14', '3rd to 8th: Girls 5:30, Boys 6:30. 9th to 12th: Girls 7:00, Boys 8:00'], ['2026-08-19', '3rd to 8th: Girls 5:30, Boys 6:30. 9th to 12th: Girls 7:00, Boys 8:00'], ['2026-08-22', '3rd to 8th: Girls 3:00, Boys 4:00. 9th to 12th: Girls 5:00, Boys 6:00']]
  },

  /* Clinics, camps and training. Prices and dates as posted on the club's pages. */
  clinics: [
    { id: 'newyear', name: 'New Year, New Moves and Skills Clinic', date: '2027-01-02', grades: [1, 8], gradeTxt: '1st to 8th grade',
      text: 'Start the year with a morning of fundamentals: ball handling, shooting mechanics, defensive skills, agility and footwork, and basketball IQ.',
      opts: [['Morning session', '9:00 to 12:00', 50]] },
    { id: 'mlk', name: 'MLK Day Basketball Clinic', date: '2027-01-18', grades: [1, 8], gradeTxt: '1st to 8th grade',
      text: 'A school holiday clinic that breaks the game down: dribbling, defense, shooting mechanics and agility.',
      opts: [['Morning session', '9:00 to 12:00', 50], ['Afternoon session', '1:00 to 4:00', 50], ['All day with lunch', '9:00 to 4:00', 100]] },
    { id: 'presidents', name: 'Presidents\' Day Basketball Clinic', date: '2027-02-15', grades: [1, 8], gradeTxt: '1st to 8th grade',
      text: 'Same format as MLK Day. Come for the morning, the afternoon, or stay all day with lunch.',
      opts: [['Morning session', '9:00 to 12:00', 50], ['Afternoon session', '1:00 to 4:00', 50], ['All day with lunch', '9:00 to 4:00', 100]] },
    { id: 'mini', name: 'Mini Basketball', date: '2027-01-22', grades: [-1, 5], gradeTxt: 'Pre-K to 5th grade', series: true,
      text: 'Friday night fundamentals for the youngest players with Katie DaCosta, Ray DaCosta and the Northstars staff. 6:00 to 7:30.',
      opts: [['Session 4', 'Fridays, January 22 to February 19', 200], ['Session 5', 'Fridays, February 26 to March 19', 200]] },
    { id: 'skills', name: 'Basketball Clinics', date: '2027-01-22', grades: [5, 11], gradeTxt: '5th to 11th grade', series: true,
      text: 'Friday night skill work for older players: dribbling, defense, shooting mechanics and agility. 7:30 to 9:30.',
      opts: [['Session 4', 'Fridays, January 22 to February 19', 200], ['Session 5', 'Fridays, February 26 to March 19', 200]] }
  ],
  earlier: [
    ['Shooting Clinic with Coach Juan "Tiny" Cains', 'Mondays, September 28 to October 26, 2026. Grades 3 to 7 at 5:00, grades 8 to 12 at 6:30. $200.'],
    ['Strength and Conditioning', 'Fall sessions for grades 3 to 12 in the weight room at the SportsPlex. $250 a session block.'],
    ['Rise and Grind Skills Lab', 'A free pre season skills lab for grades 3 to 12 in October.'],
    ['Columbus Day and Black Friday clinics', 'School holiday clinics, $50 a session.'],
    ['Summer Basketball Clinics', 'Four day sessions from mid June to mid August 2026, mornings and afternoons, $175 a session or four sessions for $650.']
  ],

  /* Tournaments the club hosts. 2026 dates and prices as posted. */
  tournaments: [
    { id: 'springshowdown', name: 'Spring Showdown', date: 'March 28 to 29', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'easter', name: 'Easter Classic', date: 'April 4', grades: '3rd to 12th', games: '2', cost: 190, one: true },
    { id: 'springclassic', name: 'Spring Classic', date: 'April 11 to 12', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'springfling', name: 'Spring Fling', date: 'April 19', grades: '3rd to 12th', games: '3+', cost: 190, one: true },
    { id: 'mothersday', name: 'Mother\'s Day Run', date: 'May 9', grades: '3rd to 12th', games: '2', cost: 190, one: true },
    { id: 'maymadness', name: 'May Madness Shootout', date: 'May 16 to 17', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'memorialday', name: 'Memorial Day Classic', date: 'May 23 to 24', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'mayhoopfest', name: 'May Hoopfest', date: 'May 30 to 31', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'summersizzler', name: 'Summer Sizzler', date: 'June 6 to 7', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'summerblast', name: 'Summer Blast', date: 'June 13 to 14', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'summerjamfest', name: 'Summer Jam Fest', date: 'June 20 to 21', grades: '3rd to 12th', games: '3+', cost: 375 },
    { id: 'fallfest', name: 'Fall Classic', date: 'October 17 to 18', grades: '3rd to 12th', games: '3+', cost: 325 , sampleCost: true },
    { id: 'hoopsgiving', name: 'Thanksgiving Shootout', date: 'November 28 to 29', grades: '3rd to 8th', games: '3+', cost: 300 },
    { id: 'holidayshootout', name: 'Holiday Shootout', date: 'December 26 to 27', grades: '3rd to 8th', games: '4', cost: 300, next: true }
  ],

  leagues: [
    { id: 'winter-league', name: 'CNS Travel Winter League', when: 'Sundays, December 13 to March 7', who: 'Grades 3 to 8, girls and boys. Elementary (3rd and 4th), 5th and 6th, 7th and 8th divisions', cost: 450, per: 'team', games: '10 game guarantee including playoffs', flyer: 'winter-league',
      text: 'Back for its 30th year. School, travel and AAU teams are welcome, and the schedule is built around your town and travel league games. Playing every other weekend is fine.' },
    { id: 'fall-league', name: 'Fall Tune Up League', when: 'September to November. 3rd to 8th on Saturdays, high school on Sundays', who: 'Grades 3 to 12, girls and boys. Teams or individual players', cost: 700, per: 'team', games: '9 game guarantee including playoffs',
      text: 'A tune up league before the school season, with an All Star Game to close it out. Players who sign up alone are placed on teams by skill level.' },
    { id: 'summer-league', name: 'Summer League', when: 'Mid July to mid August, weeknights 6:00 to 8:00', who: 'Grades 3 to 12, girls and boys. Teams or individual players', cost: 500, per: 'team', games: '8 game guarantee', indiv: 130,
      text: 'Keeps players sharp between AAU and school ball. Summer League goes by the grade a player is finishing, not the grade coming up.' }
  ],

  /* Staff. Directors are listed on the club's Contacts page. Other coaches are from the bios on the club's site. */
  directors: [
    { id: 'katie-dacosta', name: 'Katie DaCosta', role: 'Director and Head Coach', img: true,
      tags: ['Division 1 player, Central Connecticut State', 'AAU Coach of the Year 2013, boys basketball', '100 varsity wins'],
      bio: ['Katie has been part of AAU basketball since 1994. A four year varsity starter, three time all conference player and Academic All-State player, she went on to play Division 1 basketball at Central Connecticut State University.',
        'She has coached varsity girls at Classical Magnet, Enfield High, East Catholic and Bloomfield High, where her team won the first CCC North Division championship in school history and reached the Class M semifinals in 2020. She coached at Manchester Community College, has served as Secretary of CT AAU, and runs the club\'s camps and Mini Basketball. She was named a CREC Shining Star in 2017 and joined the Bulkeley High School Hall of Fame in 2018.'] },
    { id: 'ray-dacosta', name: 'Ray DaCosta', role: 'Director and Head Coach', img: true,
      tags: ['Runs the Northstars AAU program', 'Co-founded the Connecticut Basketball Group', 'CYO basketball director since 1983'],
      bio: ['Ray runs the Connecticut Northstars, which has grown into one of the largest boys and girls basketball programs in the state and has helped hundreds of student athletes go on to play in college.',
        'He co-founded the Connecticut Basketball Group so players could be seen by Division 2 and Division 3 college coaches. He has coached boys and girls from 6th grade to high school, including varsity girls at Weaver High, freshman girls at Enfield High and high school boys in Darien, along with travel, CYO and AAU teams.'] }
  ],
  coaches: [
    { id: 'john-antolini', name: 'John Antolini', role: 'Head Coach', img: true, bio: 'Varsity boys head coach at East Hampton. Led the girls program at Sports and Medical Science Academy to the 2018 state championship game, and officiated high school and college basketball for many years.' },
    { id: 'sebastian-golino', name: 'Sebastian Golino', role: 'Head Coach', img: true, bio: 'Born and raised in Hartford. Played at South Catholic and East Catholic, and has coached Glastonbury recreation, all star and travel teams. Known to players as Coach Seb.' },
    { id: 'jess-kolakoski', name: 'Jess Kolakoski', role: 'Strength and Conditioning Coach', img: true, bio: 'Three sport All-State athlete at Wolcott High and its all time leading scorer with 1,424 points. Played college basketball at Southern Connecticut State.' },
    { id: 'jim-percival', name: 'Jim Percival', role: 'Head Coach', bio: 'Physical education and wellness teacher with more than 20 years of middle school and high school coaching experience.' },
    { id: 'sammy-gonzalez', name: 'Sammy Gonzalez Jr.', role: 'Head Coach', bio: 'Hartford native and Providence College graduate who worked with the Providence Division 1 women\'s practice team. A Northstars parent turned coach.' },
    { id: 'patrick-mcgurl', name: 'Patrick McGurl', role: 'Assistant Head Coach', bio: 'Co-captain at Western New England College. Has been a head coach with CT Wave boys and girls teams and with Ellington boys travel.' }
  ],

  /* Alumni the club itself names on its own pages. Photos are the club's own. */
  alumni: [
    { name: 'Leonard Okonya', img: 'leonard-okonya', where: 'Clark University', note: 'All-State player and state champion at the Academy of Science and Innovation. Played two years for the Northstars and won the AAU state tournament. The club\'s bio says he was headed to Clark to keep playing.' },
    { name: 'Nathan Alston', img: 'nathan-alston', where: 'Saint Joseph\'s College of Maine', note: 'Played two years for the Northstars, including a trip overseas. The club\'s bio says he was headed to Saint Joseph\'s to continue his basketball career.' },
    { name: 'Kay-Loni Johnson', img: 'kay-loni-johnson', where: 'Northstars alumna, back as a head coach', note: 'Came back to coach in the program and led a 12 and Under team to the gold medal at the 2019 CT AAU State Tournament.' },
    { name: 'Isaiah Torres', img: 'isaiah-torres', where: 'Northstars alumnus, back as a head coach', note: 'Played seven years of AAU with the Northstars, including four Nationals and two international tournaments.' }
  ],

  history: [
    ['2019', ['12 and Under Boys: gold medal, CT AAU State Tournament', '15 and Under Boys: gold medal, CT AAU State Tournament', '13 and Under Boys and 15 and Under Boys: silver medals', '11 and Under Boys and 12 and Under Boys: bronze medals']],
    ['2018', ['10 and Under Girls: gold medal, Division I States', '17 and Under Boys: silver medal, Division I States', '14 and Under Girls: silver medal, Division I States', '14 and Under Boys: silver medal, Division II States', 'Tournament wins: Vertical Hoops (17U), Mass Fusion (9th and 11th grade), CT Roughriders (8th Boys), Spring Classic (6th and 9th grade)']],
    ['2017', ['11 and Under Boys and 14 and Under Boys: silver medals, Division II States', 'Sixteen tournament titles posted, including Zero Gravity Nationals (9th Girls), Beast of the East (9th Boys) and three brackets at the NEBC Vermont tournament']],
    ['2016', ['14 and Under Girls: gold medal, Division I States', '10 and Under Boys: 2nd place, Division II States']],
    ['2015', ['15 and Under Boys: gold medal, Division I States', '17 and Under Boys: 3rd place, Division I States']],
    ['2014', ['17 and Under Boys: 3rd place at AAU Nationals', '17 and Under Boys: gold medal, Division I States', '16 and Under Boys: silver medal, Division I States']]
  ],

  /* Real dated items for the calendar. */
  dates: [
    { d: '2026-12-26', e: '2026-12-27', t: 'Holiday Shootout', s: 'Boys and girls, 3rd to 8th grade. 4 game guarantee. Northstars SportsPlex', href: 'tournaments.html' },
    { d: '2027-01-02', t: 'New Year, New Moves and Skills Clinic', s: '1st to 8th grade, 9:00 to 12:00. $50', href: 'camps.html#signup' },
    { d: '2027-01-08', t: 'Friday Open Gym', s: 'Every Friday through June 25. Grades 3 to 8 at 6:00, high school and adults at 8:00. $10', href: 'facility.html' },
    { d: '2027-01-18', t: 'MLK Day Basketball Clinic', s: '1st to 8th grade. Morning, afternoon or all day with lunch', href: 'camps.html#signup' },
    { d: '2027-01-22', t: 'Mini Basketball and Basketball Clinics, Session 4', s: 'Fridays through February 19. Pre-K to 5th at 6:00, 5th to 11th at 7:30. $200', href: 'camps.html#signup' },
    { d: '2027-02-15', t: 'Presidents\' Day Basketball Clinic', s: '1st to 8th grade. Morning, afternoon or all day with lunch', href: 'camps.html#signup' },
    { d: '2027-02-26', t: 'Mini Basketball and Basketball Clinics, Session 5', s: 'Fridays through March 19. $200', href: 'camps.html#signup' },
    { d: '2027-03-07', t: 'CNS Travel Winter League wraps up', s: 'Sundays since December 13. Grades 3 to 8', href: 'leagues.html' }
  ],

  news: [
    { t: '30 years of Northstars basketball', tag: 'Program', b: 'CT Northstars is celebrating its 30th year as the longest running boys and girls AAU program in Connecticut. The program was established in 1997.' },
    { t: 'Girls program joins the UA Rise Circuit', tag: 'Girls', b: 'The girls program has joined the UA Rise Circuit for elite 15U, 16U and 17U travel teams. It is a league style format with strong exposure, and the travel stays on the East Coast.' },
    { t: 'Elite boys on the ZGXL and Hoop Group circuits', tag: 'Boys', b: 'The elite boys teams represent the program on the national stage in 2026-27 on the ZGXL Circuit and the Hoop Group Circuit.' },
    { t: 'Best of Hartford, six years running', tag: 'Award', b: 'CT Northstars won the 2024 Best of Hartford Award for the sixth year in a row, which qualified the program for the Hartford Business Hall of Fame.' },
    { t: 'Winter League is back for its 30th year', tag: 'League', b: 'The CNS Travel Winter League runs on Sundays at the SportsPlex with flexible scheduling around town and travel games.' },
    { t: 'Friday open gyms return to the SportsPlex', tag: 'SportsPlex', b: 'Pick up games, open court time and shooting reps every Friday night. Grades 3 to 8 from 6:00 to 8:00, high school and adults from 8:00 to 10:00. $10 at the door.' },
    { t: 'Shooting clinic with Coach Juan "Tiny" Cains', tag: 'Training', b: 'The fall shooting clinic focused on footwork, release speed and mechanics for grades 3 to 12 on Monday nights.' }
  ]
};
