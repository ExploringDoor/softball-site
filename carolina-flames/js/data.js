/* Carolina Flames Fast Pitch sample: club content.
   REAL = taken on 2026-12-23 from carolinaflames.net (home, team pages, Coaching Staffs, Tryout Registration,
   Current College Players/Alumni, Faith Coleman Memorial Scholarship, Sponsors, New Player Forms, New Team Request)
   and from the club's public Facebook page (posts and photos, March 2025 to November 2026).
   SAMPLE = made up to show a feature. Every sample item carries sample:true and is labelled Sample on the page. */
window.FLAMES = {
  club: {
    name: 'Carolina Flames Fast Pitch',
    short: 'Carolina Flames',
    founded: 1997,
    tag: '#FLAMESON3',
    town: 'Kenly and Shallotte, North Carolina',
    email: 'carolinaflamessoftball@gmail.com',
    phone: '252-205-9257',
    president: 'Chris Batten',
    facebook: 'https://www.facebook.com/profile.php?id=100084306408602',
    x: 'https://x.com/carolinaflames1',
    field: 'Kenly Parks and Recreation Fields',
    address: '508 S College Avenue, Kenly, NC',
    map: 'https://www.google.com/maps/search/?api=1&query=508+S+College+Avenue+Kenly+NC',
    /* REAL: home page */
    about: 'The Carolina Flames were established in 1997 with the purpose of assisting young ladies in their pursuit of playing softball at the collegiate level. With a focus on each player\'s preparation and recruitment, the Flames have over 160 alumni who played in college.',
    /* REAL: alumni page */
    levels: 'Carolina Flames alumni have played at every level (NCAA Division I, Division II, Division III, NAIA and Junior College) and include National Champions, NCAA Regional representatives, All Americans, Players of the Year, All Conference, All Region, Female Athletes of the Year and All Academic honorees.',
    /* REAL: the club's own FLAMES graphic on every team page */
    values: ['Focus', 'Leadership', 'Accountability', 'Motivation', 'Empowerment', 'Strength'],
    /* REAL: "Partnerships and Sanctions" strip on the club site */
    sanctions: ['USA Softball', 'PGF', 'USSSA Fastpitch', 'Top Gun Sports USA', 'Tier One Fastpitch', 'Connect Sports', 'Extra Inning Softball', 'FloSoftball', 'New Balance']
  },

  /* REAL: the four numbers on the club home page, in the club's words */
  numbers: [
    { n: '1997', l: 'Established', d: 'Nearly 30 years of Carolina Flames softball.' },
    { n: '160+', l: 'College alumni', d: 'Young ladies the Flames have helped play at the college level.' },
    { n: '100%', l: 'College commitment rate', d: 'For graduating seniors in the Showcase programs since 2010.' },
    { n: '135', l: 'Players in the jersey', d: 'Young ladies wearing the Carolina Flames jersey right now.' }
  ],

  /* REAL: team pages, Coaching Staffs page and the contact list on the Tryout Registration page.
     roster rows: [number, name, grad or birth year, position, hometown, school, slug, commit] */
  teams: [
    { id: 'elite', name: '18U Elite', age: 18, tier: 'Showcase', base: 'NC, SC, VA and GA', coach: 'Chris Batten', phone: '252-205-9257', email: 'carolinaflamessoftball@gmail.com', manager: 'Mary Ruth Love',
      blurb: 'A premier girls fast pitch softball team with a primary focus on the college recruitment process. The roster is made up of young ladies from across North and South Carolina and Virginia who all have the singular goal to play at the college level. The Elite team plays in select regional and national showcase exposure events and assists every player in their effort to play in college.',
      season: '2026 to 2027', photo: null,
      roster: [
        ['18', 'Amelia Love', 2029, 'C/MIF', 'Pilot Mountain, NC', 'East Surry High', 'amelia-love'],
        ['15', 'Kiera Baird', 2028, '1B/2B', 'Myrtle Beach, SC', 'North Myrtle Beach High', 'kiera-baird'],
        ['7', 'Karsyn Clifton', 2028, 'OF/MIF', 'Benson, NC', 'West Johnston High', 'karsyn-clifton'],
        ['31', 'Elle Miller', 2028, 'OF/MIF', 'Wilmington, NC', 'Cape Fear Academy', 'elle-miller'],
        ['19', 'Ella Rogers', 2028, 'OF/MIF', 'Columbia, SC', 'AC Flora High', 'ella-rogers'],
        ['6', 'Makayla Hetman', 2027, 'Utility', 'Lexington, SC', 'Riverbluff High', 'makayla-hetman'],
        ['43', 'Emma Rae Love', 2027, 'P/1B/3B', 'Pilot Mountain, NC', 'East Surry High', 'emma-rae-love', 'Surry Community College'],
        ['22', 'Caroline Lyerly', 2027, 'MIF/OF', 'Salisbury, NC', 'Gray Stone Day', ''],
        ['83', 'Addison Barnes', 2027, 'C/1B', 'Wilson, NC', 'Fike High', 'addison-barnes', 'Pitt Community College']
      ] },
    { id: 'love', name: '18U Love', age: 18, tier: 'Showcase', base: 'Pilot Mountain, NC', coach: 'Mary Ruth Love', phone: '336-831-4801', email: 'carolinaflames08.love@gmail.com',
      blurb: 'Showcase team out of Pilot Mountain. Summer 2026 took the team to Rock Hill, Raleigh, Asheville and Salem, Virginia.', season: '2026 to 2027', photo: null, roster: null },
    { id: 'lisi', name: '16U Lisi', age: 16, tier: 'Showcase', base: 'Leland, NC', coach: 'Evan Lisi', phone: '804-658-6120', email: 'carolinaflames2010Lisi@gmail.com',
      blurb: 'Based out of Leland, a developmental division of the Carolina Flames Showcase program with an emphasis on skill development and beginning the process of player recruitment. The team plays regional showcase events and local tournaments to assist each player as they begin the recruitment process.',
      season: '2026 to 2027', photo: 'p96', photoCap: 'Silver bracket runner up, September 2025',
      roster: [
        ['', 'Kylie Scott', 2031, '1B', 'Brunswick, NC', 'South Brunswick High', ''],
        ['3', 'Lily Lopez', 2030, 'C/3B', 'Leland, NC', 'North Brunswick High', 'lily-lopez'],
        ['11', 'Aerona Young', 2030, 'P/1B', 'Bolivia, NC', 'South Brunswick High', ''],
        ['16', 'Adilyn Ngo', 2029, 'C/3B', 'Town Creek, NC', 'North Brunswick High', 'adilyn-ngo'],
        ['7', 'Brynn Bunn', 2028, 'OF', 'Wilmington, NC', 'Hoggard High', ''],
        ['10', 'Quintasia King', 2028, 'OF', 'Columbus, NC', 'South Columbus High', ''],
        ['14', 'Amber Ochoa', 2028, 'P/OF', 'Leland, NC', 'East Columbus High', ''],
        ['24', 'Kaitlin Manchester', 2027, 'OF', 'Wilmington, NC', 'Laney High', 'kaitlin-manchester'],
        ['9', 'Sienna Smith', 2027, '2B/OF', 'Leland, NC', 'North Brunswick High', 'sienna-smith']
      ] },
    { id: 'baker', name: '16U Baker', age: 16, tier: 'Showcase', base: 'Pilot Mountain, NC', coach: 'Dustin Baker', phone: '336-354-2209', email: 'carolinaflames2010Baker@gmail.com',
      blurb: 'Out of Pilot Mountain. Perfect Game 14U Gold champions in October 2025.', season: '2026 to 2027', photo: 'p79', photoCap: 'Perfect Game 14U Gold champions, October 2025', roster: null },
    { id: 'brickel', name: '16U Brickel', age: 16, tier: 'Showcase', base: 'Smithfield, NC', coach: 'Aly Brickel', phone: '419-518-0630', email: 'carolinaflames2010@gmail.com',
      blurb: 'Out of Smithfield, part of the Flames 16U group that feeds the Showcase program.', season: '2026 to 2027', photo: null, roster: null },
    { id: 'wood', name: '12U Wood', age: 12, tier: 'Developmental', base: 'Johnston and Wayne Counties', coach: 'Ryan Wood', phone: '919-279-8227', email: 'carolinaflames2014wood@gmail.com',
      blurb: 'Based out of Johnston and Wayne Counties in eastern NC, a developmental division of the Showcase program with an emphasis on skill development in a highly competitive environment. Formed in November 2025 as a first year 12U team.',
      season: '2025 to 2026', photo: null,
      roster: [['7', 'Kinsley Wood', 2014, 'C/3B/1B'], ['28', 'Audrey Wood', 2014, 'P/MIF/OF'], ['9', 'Emma Iverson', 2014, 'MIF/P/OF'], ['13', 'Carlie Beale', 2014, '3B/1B/OF'], ['23', 'Olive Robinson', 2014, 'SS/P/OF'], ['17', 'Peyton Snarr-Lyles', 2013, '3B/OF'], ['22', 'Fynleigh Paul', 2015, '2B/OF'], ['3', 'Kynleigh Summers', 2014, 'MIF/OF'], ['6', 'Karsyn Kelly', 2014, '1B/OF'], ['12', 'Vivian Musolf', 2013, 'OF/C']] },
    { id: 'summerlin', name: '12U Summerlin', age: 12, tier: 'Developmental', base: 'Smithfield, NC', coach: 'Chad Summerlin', phone: '919-369-6886', email: 'carolinaflames2013@gmail.com',
      blurb: '2013 birth year team out of Smithfield. Finished 2025 at 33 and 11, went 4 and 0 at the USSSA Winter Nationals and reached the title game of a 14U tournament while still a 12U team.',
      season: '2025', photo: 'p46', photoCap: 'USSSA Winter Nationals, November 15, 2025', roster: null },
    { id: 'jenkins12', name: '12U Jenkins', age: 12, tier: 'Developmental', base: 'Nashville, NC', coach: 'Josh Jenkins', phone: '252-292-1628', email: 'carolinaflames2015jenkins@gmail.com',
      blurb: 'Based out of Nashville, NC, a developmental division of the Showcase program with an emphasis on skill development in a highly competitive environment.', season: '2026 to 2027', photo: null, roster: null },
    { id: 'suggs', name: '12U Suggs', age: 12, tier: 'Developmental', base: 'Shallotte, NC', coach: 'Ray Suggs', phone: '910-770-0352', email: 'carolinaflames2015@gmail.com',
      blurb: 'Based out of Shallotte, a developmental division of the Showcase program. Gold bracket champions in March 2026 after 14 hours and six games in one day.',
      season: '2025 to 2026', photo: 'p20', photoCap: 'Gold bracket champions, March 2026',
      roster: [['7', "Dy'Asia King", 2015], ['8', 'Alyssa Hampton', 2015], ['10', 'Bella Ren Suggs', 2015], ['99', 'Callie Lambert', 2015], ['2', 'Gracyn Stewart', 2015], ['59', 'Maleah Simmons', 2014], ['50', 'Arianna Montgomery', 2014], ['4', 'Brilynn Brock', 2015], ['88', 'Aubrey Floyd', 2015], ['9', 'Paisley Stevens', 2015]] },
    { id: 'jenkins10', name: '10U Jenkins', age: 10, tier: 'Developmental', base: 'Nashville, NC', coach: 'Josh Jenkins', phone: '252-292-1628', email: 'carolinaflames2015jenkins@gmail.com',
      blurb: 'Based out of Nashville, NC, competing in a competitive local schedule focused on the skills it takes to play at the highest level.',
      season: '2025 to 2026', photo: null,
      roster: [['10', 'Kynslee Teel', 2016], ['', 'Amelia Gaskins', 2016], ['21', 'Jayden Jenkins', 2015], ['19', 'Paisley Dilda', 2015], ['11', 'Aubri Macklin', 2015], ['12', 'Paisely Taylor', 2015], ['99', 'Lillian Boyd', 2016], ['7', 'Londyn Williams', 2014], ['1', 'Kinsley Perry', ''], ['', 'Brooklynn Wilder', '']] },
    { id: 'jones', name: '10U Jones', age: 10, tier: 'Developmental', base: 'Clayton, NC', coach: 'Owen Jones', phone: '919-900-0492', email: 'carolinaflames2016Jones@gmail.com',
      blurb: '2016 birth year team out of Johnston County. Played its first tournament in September 2025 and moved up to 10U in spring 2026.', season: '2026', photo: 'p80', photoCap: 'With 8U Lewis, October 2025', roster: null },
    { id: 'jenkins8', name: '8U Jenkins', age: 8, tier: 'Developmental', base: 'Nashville, NC', coach: 'Josh Jenkins', phone: '252-292-1628', email: 'carolinaflames2015jenkins@gmail.com',
      blurb: 'Based out of Nashville, NC. Where a Carolina Flame starts.',
      season: '2025 to 2026', photo: null,
      roster: [['2', 'Skylar Jenkins', 2019], ['5', 'Nova Lyons', 2017], ['3', 'Henleigh Bunn', ''], ['', 'Ariel Aguilar', ''], ['', 'Marleigh Adkins', ''], ['', 'Cassidy Deans', ''], ['', 'Zori Hilton', ''], ['1', 'Kinsley Perry', 2016], ['16', 'Brandie Walker', 2016], ['7', 'Londyn Williams', 2016]] },
    { id: 'lewis', name: '8U Lewis', age: 8, tier: 'Developmental', base: 'Shallotte, NC', coach: 'Jacob Lewis', phone: '910-523-2147', email: 'carolinaflames2016@gmail.com',
      blurb: 'The youngest Flames on the coast, out of Shallotte.', season: '2026', photo: null, roster: null }
  ],

  /* REAL: Coaching Staffs page (photos are the club's own). Coaches without a photo get initials. */
  staff: [
    { name: 'Chris Batten', role: 'Organizational President', team: '18U Elite head coach', phone: '252-205-9257', email: 'carolinaflamessoftball@gmail.com', img: 'chris-batten' },
    { name: 'Wayne Branch', role: 'Organizational Vice President', team: '', phone: '910-279-4693', email: 'carolinaflamessoftball@gmail.com', img: 'wayne-branch' },
    { name: 'Mary Ruth Love', role: 'Head Coach', team: '18U Love', phone: '336-831-4801', email: 'carolinaflames08.love@gmail.com', img: 'mary-ruth-love' },
    { name: 'Evan Lisi', role: 'Head Coach', team: '16U Lisi', phone: '804-658-6120', email: 'carolinaflames2010Lisi@gmail.com' },
    { name: 'Dustin Baker', role: 'Head Coach', team: '16U Baker', phone: '336-354-2209', email: 'carolinaflames2010Baker@gmail.com' },
    { name: 'Aly Brickel', role: 'Head Coach', team: '16U Brickel', phone: '419-518-0630', email: 'carolinaflames2010@gmail.com' },
    { name: 'Ryan Wood', role: 'Head Coach', team: '12U Wood', phone: '919-279-8227', email: 'carolinaflames2014wood@gmail.com' },
    { name: 'Chad Summerlin', role: 'Head Coach', team: '12U Summerlin', phone: '919-369-6886', email: 'carolinaflames2013@gmail.com' },
    { name: 'Ray Suggs', role: 'Head Coach', team: '12U Suggs', phone: '910-770-0352', email: 'carolinaflames2015@gmail.com' },
    { name: 'Josh Jenkins', role: 'Head Coach', team: '12U, 10U and 8U Jenkins', phone: '252-292-1628', email: 'carolinaflames2015jenkins@gmail.com' },
    { name: 'Owen Jones', role: 'Head Coach', team: '10U Jones', phone: '919-900-0492', email: 'carolinaflames2016Jones@gmail.com' },
    { name: 'Jacob Lewis', role: 'Head Coach', team: '8U Lewis', phone: '910-523-2147', email: 'carolinaflames2016@gmail.com' }
  ],

  /* REAL: verbal commitments announced on the club home page and Facebook page */
  commits: [
    { name: 'Emma Rae Love', grad: 2027, team: '18U Elite', college: 'Surry Community College', img: 'emma-rae-love', when: 'November 2026', player: 'emma-rae-love' },
    { name: 'Addison Barnes', grad: 2027, team: '18U Elite', college: 'Pitt Community College', img: 'addison-barnes', when: 'October 2026', player: 'addison-barnes' },
    { name: 'Elizabeth Hamann', grad: 2027, team: 'Carolina Flames', college: 'Carolina University', img: '', when: 'August 2026' },
    { name: 'Abbey Jordan', grad: 2026, team: '18U Elite', college: 'East Georgia State College', img: 'c-abbey-jordan' },
    { name: 'Reagan Yancey', grad: 2026, team: '18U Elite', college: 'Chowan University', img: 'c-reagan-yancey' },
    { name: 'Grayson Gillikin', grad: 2026, team: '18U Elite', college: 'Lees McRae College', img: 'c-grayson-gillikin' },
    { name: 'Allie Burgess', grad: 2026, team: '18U Love', college: 'Caldwell Community College', img: 'c-allie-burgess' },
    { name: 'Chloe Paitsel', grad: 2026, team: '18U Love', college: 'Converse University', img: 'c-chloe-paitsel' }
  ],

  /* REAL: "Carolina Flames currently in college" on the alumni page. [slug, name, Flames class, college, honors] */
  inCollege: [
    ['aubree-bass', 'Aubree Bass', 2024, 'Randolph College'],
    ['jaden-clark', 'Jaden Clark', 2024, 'NC Wesleyan University'],
    ['jorden-clark', 'Jorden Clark', 2024, 'Lees McRae College'],
    ['rachel-humphries', 'Rachel Humphries', 2024, 'Pitt Community College', '2025 NJCAA Region X First Team All Region and All Tournament Team'],
    ['kinley-jordan', 'Kinley Jordan', 2024, 'William Peace University'],
    ['mackenzie-burroughs', 'Mackenzie Burroughs', 2023, 'Barton College'],
    ['emily-graham', 'Emily Graham', 2023, 'Southeastern Community College'],
    ['lilli-petty', 'Lilli Petty', 2023, 'Columbia International University', 'Appalachian Athletic Conference All Conference Second Team'],
    ['brooklynn-schwartz', 'Brooklynn Schwartz', 2023, 'Pitt Community College', '2025 NJCAA Region X All Tournament Team'],
    ['mia-aiello', 'Mia Aiello', 2022, 'Christopher Newport University', '2024 NCAA Division III Finals Qualifier'],
    ['kim-bordeaux', 'Kim Bordeaux', 2022, 'William Peace University'],
    ['madyson-daughtry', 'Madyson Daughtry', 2022, 'Queens University'],
    ['kendyl-elliott', 'Kendyl Elliott', 2022, 'Chowan University'],
    ['anna-frazier', 'Anna Frazier', 2022, 'Greensboro College', '2025 USA South All Conference Second Team'],
    ['hannah-moseley', 'Hannah Moseley', 2022, 'Chowan University'],
    ['avery-walston', 'Avery Walston', 2022, 'Lees McRae College'],
    ['gracie-griffin', 'Gracie Griffin', 2021, 'Pfeiffer University', 'Pfeiffer career doubles record (55)'],
    ['skyler-walker', 'Skyler Walker', 2021, 'NC Wesleyan University', '2024 USA South All Conference First Team'],
    ['emma-neeley', 'Emma Neeley', 2021, 'Methodist University'],
    ['raelynn-kramer', 'Raelynn Kramer', 2020, 'Wingate University', '2025 South Atlantic Conference All Conference Second Team']
  ],

  /* REAL: results the club posted on its Facebook page. Banner text is read from the club's own photos. */
  titles: [
    { img: 'p20', t: 'Top Gun USA gold bracket champions', who: '10U Suggs', when: 'March 2026', d: '14 hours and six games in one day.' },
    { img: 'p46', t: 'USSSA Winter Nationals: 4 and 0', who: '12U Summerlin', when: 'November 2025', d: 'Outscored opponents 41 to 3 with two shutouts and a .511 team batting average.' },
    { img: 'p79', t: 'Perfect Game 14U Gold Champions', who: 'Carolina Flames Baker', when: 'October 2025', d: '' },
    { img: 'p73', t: 'Perfect Game Fastpitch Champions', who: '', when: 'October 2025', d: '' },
    { img: 'p89', t: 'Perfect Game Fastpitch Champions', who: '', when: 'September 2025', d: '' },
    { img: 'p102', t: 'Top Gun USA Tournament Champion', who: '', when: 'August 2025', d: '' },
    { img: 'p123', t: 'PG Softball SE Summer World Series Finalist', who: '', when: 'August 2025', d: '' },
    { img: 'p145', t: 'Top Gun USA Tournament Champion', who: '', when: 'July 2025', d: '' },
    { img: 'p183', t: 'Perfect Game Fastpitch Champions', who: '', when: 'June 2025', d: '' },
    { img: 'p203', t: 'Perfect Game Fastpitch Champions', who: '', when: 'May 2025', d: '' },
    { img: 'p217', t: 'Perfect Game Fastpitch Champions', who: '', when: 'April 2025', d: '' },
    { img: 'p220', t: 'Top Gun USA Tournament Champion', who: '', when: 'April 2025', d: '' },
    { img: 'p251', t: 'Blue bracket champions', who: '12U Summerlin', when: 'March 2025', d: '' }
  ],
  /* REAL: numbers from the club's Facebook posts about 12U Summerlin, 2025 */
  summerlin: [['33-11', '2025 record'], ['4-0', 'USSSA Winter Nationals'], ['41-3', 'Runs for and against that day'], ['.511', 'Team batting average that day']],

  /* REAL: schedule printed on the 18U Elite team page for fall 2026, and 18U Love events from Facebook posts */
  events: [
    { team: 'elite', date: 'Aug 29, 2026', name: 'Practice', where: 'Location to be decided' },
    { team: 'elite', date: 'Sep 12, 2026', name: 'Practice', where: 'Location to be decided' },
    { team: 'elite', date: 'Sep 19 and 20, 2026', name: 'Pack Upstate Team Friendly', where: 'Gaffney, SC' },
    { team: 'elite', date: 'Oct 3 and 4, 2026', name: 'Tier One Patriots and Heroes', where: 'Raleigh, NC' },
    { team: 'elite', date: 'Oct 24 and 25, 2026', name: 'Carolina Elite Fall Showcase', where: 'Raleigh, NC' },
    { team: 'elite', date: 'Nov 7 and 8, 2026', name: 'Early Signing Showcase', where: 'Wilmington, NC' },
    { team: 'elite', date: 'Nov 14 and 15, 2026', name: 'Pack Fall Sizzler', where: 'Spartanburg, SC' },
    { team: 'love', date: 'June 2026', name: 'Early Bird Invitational', where: 'Rock Hill, SC' },
    { team: 'love', date: 'June 2026', name: 'Titans Showcase', where: 'Raleigh, NC' },
    { team: 'love', date: 'June 2026', name: 'Great Smokey Showcase', where: 'Asheville, NC' },
    { team: 'love', date: 'July 2026', name: 'Star City Showcase', where: 'Salem, VA' },
    { team: 'wood', date: 'June 2026', name: 'Tournament weekend', where: 'Dunn, NC' },
    { team: 'wood', date: 'March 2026', name: 'Top Gun Spring Sting Classic', where: 'Sara Law complex, Winterville, NC' }
  ],
  /* SAMPLE: shows what a posted spring schedule looks like. Not real dates. */
  sampleEvents: [
    { date: 'Sat Mar 6, 2027', name: 'Spring opener', where: 'Kenly, NC', time: '9:00 AM pool play' },
    { date: 'Sat Mar 20, 2027', name: 'Showcase weekend', where: 'Raleigh, NC', time: 'Game times post Thursday' },
    { date: 'Sat Apr 10, 2027', name: 'Tournament weekend', where: 'Wilson, NC', time: 'Game times post Thursday' }
  ],

  /* REAL: the last organizational tryout the club posted (Tryout Registration page, read 2026-12-23) */
  lastTryout: {
    date: 'Saturday, August 8, 2026',
    kenly: [['Field 2', '8U Jenkins', '9:00 to 10:30 AM'], ['Field 3', '10U Jones and 10U Jenkins', '10:30 AM to 12:00 PM'], ['Field 1', '18U Elite, pitchers and catchers only', '11:00 to 11:45 AM'], ['Field 1', '18U Elite, all players', '12:00 to 3:00 PM'], ['Field 2', '12U Jenkins', '12:30 to 2:00 PM']],
    shallotte: ['12U Suggs', '16U Lisi']
  },

  /* REAL: the club's June 1, 2025 Softball Skills Clinic (Facebook, May 19, 2025). Format, ages, times, town and the $50 price are real.
     SAMPLE: the 2027 dates and the private lesson price. The club lists a Camp/Lesson waiver but posts no lesson price. */
  clinic: {
    name: 'Softball Skills Clinic', town: 'Selma, NC', price: 50, perk: 'Includes a clinic t-shirt',
    last: 'Sunday, June 1, 2025',
    ages: [{ label: 'Ages 7 to 10', time: '9:00 AM to 12:00 PM' }, { label: 'Ages 11 to 13', time: '1:00 PM to 4:00 PM' }],
    sessions: [
      { id: 'c1', name: 'Softball Skills Clinic', date: 'Sunday, June 6, 2027', price: 50, sampleDate: true },
      { id: 'c2', name: 'Softball Skills Clinic', date: 'Sunday, July 11, 2027', price: 50, sampleDate: true },
      { id: 'l1', name: 'Private lesson, 30 minutes', date: 'Scheduled with your coach', price: 40, samplePrice: true }
    ]
  },

  /* REAL: Faith Coleman Memorial Scholarship page */
  scholarship: {
    text: ['Faith Coleman was a 2020 alumna of the Carolina Flames, playing for the 18U team for three years. While playing for the Flames, Faith was an exceptional athlete and an even better teammate and person. She played the game with both passion and excitement and was never seen without a smile.',
      'Faith graduated from West Brunswick High School, where she excelled academically and in sports, especially softball. She loved photography and was a skilled artist, winning awards for her artwork. All of it was second to her love of family and children.',
      'On Thursday, June 9, 2022, Faith tragically passed away. The Carolina Flames established this memorial scholarship to honor her and carry on her memory.'],
    terms: 'A four year scholarship of $500 per year, awarded to a graduating Carolina Flames senior to assist in earning her college degree.',
    winners: [
      { year: 2024, name: 'Jaden Clark', d: 'A 2024 graduate of Northside High School in Pinetown, NC. Jaden joined the program in August 2022 and worked tirelessly on the field and off. She continued her career at Lees McRae College in the fall of 2024.' },
      { year: 2023, name: 'Emily Graham', d: 'The inaugural recipient. A 2023 graduate of Fontainebleau High School in Mandeville, Louisiana, Emily first joined the Flames as a freshman at Cleveland High School in North Carolina, moved to Louisiana, and came back to play her junior year with the goal of attending college in North Carolina.' }
    ]
  },

  /* REAL: sponsor logos shown on the Carolina Flames Sponsors page, named as each logo reads */
  sponsors: ['Confection Connection', 'Full Circle Exterior Solutions', 'Flow Masterz Seamless Gutters', 'Farm Bureau Insurance, Mark Ellenberg', 'First Bank', 'State Farm, Trisha Schwartz', "Kristine's Cleaning Service", 'At Home Pool and Spa', 'Atlantic Chiropractic and Rehab', 'Big Rock Propeller Shop', 'Christian Rholl', 'Craven Outdoors Taxidermy', 'Crystal Coast Heating and Air', "Derrick's Exteriors and Landscaping", 'Greene Family Farms', 'JoeSigns', "Mike Hall's Concrete", 'Port City Motors', 'ProGreen Turf and Landscape', 'Rid-A-Pest', 'Servpro', "Shorty's Tire Center", 'Stone Laboratories', 'The Flame Catering and Banquet Center', 'Port City Taxi'],
  /* REAL: family and business supporters listed on the same page */
  supporters: ["Captain Nance's Seafood", 'Anthony and Heather Bowers', 'Mildred Bowers', 'Edmond and Patricia Bowers', 'Debby Hodges', 'Deborah Hobbs', 'Becky Lee', 'Earl Walton', 'Shane Hobbs', 'Susan Jordan', 'Rhett Pollack', 'Victor Robin Group', "Mimi's Place", 'Leigh and James Monty', 'Aaron Warwick', 'Logan Coltrain', 'Harold Roberson', 'Daniel Stoddard', 'Sabrina Stoddard', 'Nicole Kowalski', 'Ellen Baznik', 'Sue Drumm', 'Steve Arlington, Farm Bureau', 'Teri Tasler', 'Emily Tasler', 'Forest Hill', 'Tasler Painting', 'Kevin Petty', 'Kenneth Starling', 'D and B Logistics', 'Koury Duncan', 'Melanie Weston', 'Jeff Bottoms', 'Denise Hawkins', 'Panthea Pleasants', 'Carly White', 'Daniel Weeks', 'Blaine Norris', 'Clayton Gilpin', 'Eddie Willard', 'Ryle Howard', 'JD Braymyer', 'Chuck Quinn', 'Charlotte Howard', "Bellamy's", 'Carol Moseley', 'Mindy and Chad Held', 'Brooke Lassiter', 'Jordin Phillips', 'Michelle and Jeremy Hyer', 'Mackenzie Elam', 'Ellen Hyer', 'Martha and John Elliott', 'Jeff Randall', 'Amanda Barnes', 'Scott Barnes', 'Linwood Moye', 'Johnny Lamm', 'Dawna Lucas', 'Karen Lamm', 'Louise Bordeaux'],

  /* REAL: from the club's Facebook posts and home page. Dates are the post dates. */
  news: [
    { date: 'Nov 12, 2026', tag: 'Commitment', title: 'Emma Rae Love commits to Surry Community College', body: 'The 2027 pitcher and corner infielder from East Surry High, a member of Carolina Flames Elite, made her commitment official.', img: 'players/emma-rae-love' },
    { date: 'Nov 11, 2026', tag: '18U Elite', title: 'Elite heads to the Pack Fall Sizzler', body: 'Carolina Flames Elite closed the fall at the Pack Fall Sizzler Showcase on November 14 and 15.', img: 'photos/p5' },
    { date: 'Oct 23, 2026', tag: 'Commitment', title: 'Addison Barnes commits to Pitt Community College', body: 'The 2027 catcher and first baseman from Fike High in Wilson is the latest Flame headed to Pitt.', img: 'players/addison-barnes' },
    { date: 'Aug 12, 2026', tag: 'Commitment', title: 'Elizabeth Hamann commits to Carolina University', body: 'The 2027 graduate announced her commitment to Carolina University softball.', img: '' },
    { date: 'Mar 30, 2026', tag: '10U Suggs', title: 'Six games, 14 hours, one gold bracket title', body: 'Carolina Flames Suggs battled through six games in a single day to come home gold bracket champions.', img: 'photos/p20' },
    { date: 'Nov 22, 2025', tag: '12U Summerlin', title: 'Summerlin closes 2025 at 33 and 11', body: 'A 3 and 0 day at the Toys for Tots event in Wendell, 30 runs scored and 2 allowed, wrapped up a 33 and 11 season.', img: 'photos/p35' },
    { date: 'Nov 15, 2025', tag: '12U Summerlin', title: 'A perfect day at the USSSA Winter Nationals', body: 'Four wins, no losses, 41 runs to 3, two shutouts and a .511 team batting average at Walnut Creek Softball Complex.', img: 'photos/p46' },
    { date: 'Nov 2, 2025', tag: '12U Summerlin', title: 'A 12U team in a 14U title game', body: 'Summerlin played up a full age group at the USSSA Queen of the Hill, went 2 and 0 in pool play, earned the two seed and won its way to the championship game.', img: 'photos/p60' },
    { date: 'Oct 5, 2025', tag: '18U Elite', title: 'Home runs at Patriots and Heroes', body: 'Lees McRae commit Grayson Gillikin and Chowan commit Reagan Yancey each hit a solo home run at the Tier One Patriots and Heroes Showcase in Raleigh.', img: 'players/c-grayson-gillikin' },
    { date: 'Sep 7, 2025', tag: '16U Lisi', title: 'Lisi finishes silver bracket runner up', body: 'Five games in one day, four of them back to back, ended with a runner up finish in the silver bracket.', img: 'photos/p96' },
    { date: 'May 4, 2025', tag: 'Alumni', title: 'Gracie Griffin named USA South All Conference First Team', body: 'Days after breaking the Pfeiffer University career doubles record, the Flames alumna earned first team honors.', img: 'alumni/gracie-griffin' }
  ],

  /* REAL photos from the club's Facebook page and website. [file, caption] */
  gallery: [['p233', ''], ['p5', ''], ['p236', ''], ['p9', ''], ['p79', 'Perfect Game Fastpitch Champions, October 2025'], ['p229', ''], ['p201', ''], ['p281', ''], ['p89', 'Perfect Game Fastpitch Champions, September 2025'], ['p235', ''], ['p157', ''], ['p46', '12U Summerlin at the USSSA Winter Nationals, November 2025'], ['p230', ''], ['p264', ''], ['p203', 'Perfect Game Fastpitch Champions, May 2025'], ['p234', ''], ['p164', ''], ['p199', ''], ['p220', 'Top Gun USA Tournament Champion, April 2025'], ['p149', ''], ['p41', ''], ['p183', 'Perfect Game Fastpitch Champions, June 2025'], ['p285', ''], ['p63', ''], ['p102', 'Top Gun USA Tournament Champion, August 2025'], ['p279', ''], ['p125', ''], ['p217', 'Perfect Game Fastpitch Champions, April 2025'], ['p251', '12U Summerlin, blue bracket champions, March 2025'], ['p60', '12U Summerlin at the USSSA Queen of the Hill, November 2025'], ['p35', '12U Summerlin at Toys for Tots, November 2025'], ['p80', '8U Jones and 8U Lewis, October 2025'], ['p123', 'PG Softball SE Summer World Series Finalist, August 2025'], ['p145', 'Top Gun USA Tournament Champion, July 2025'], ['p112', 'Tryout day, August 2025'], ['p169', ''], ['bw1', ''], ['bw2', '']],

  /* SAMPLE: one made up player to show a full recruiting page. Nothing here is a real person. */
  samplePlayer: {
    id: 'sample', name: 'Sample Player', num: '00', grad: 2028, pos: 'SS/2B', bt: 'L/R', ht: '5 ft 6', town: 'Kenly, NC', school: 'Sample High School', team: 'elite', gpa: '4.1', major: 'Exercise Science',
    measurables: [['Home to first', '2.85 s'], ['Overhand velocity', '62 mph'], ['Exit velocity', '68 mph'], ['Pop time (n/a for MIF)', 'n/a'], ['20 yard dash', '2.98 s'], ['Pro agility', '4.55 s']],
    stats: [['Summer 2026', 31, 92, 38, 9, 3, 2, 21, 17, '.413', '.487'], ['Fall 2026', 18, 55, 24, 6, 1, 1, 12, 11, '.436', '.508']],
    schedule: [['Jun 12 to 14, 2027', 'Showcase weekend', 'Raleigh, NC'], ['Jun 26 to 28, 2027', 'Showcase weekend', 'Asheville, NC'], ['Jul 10 to 12, 2027', 'Showcase weekend', 'Virginia Beach, VA']],
    honors: ['All Conference, sophomore season', 'Team captain', 'National Honor Society'],
    note: 'Quick first step, soft hands and a left handed bat that sprays line drives to all fields. Plays shortstop for her high school and second base in travel. Wants to study exercise science.'
  }
};
