/* Clearwater Bullets sample site content.
   REAL = taken from clearwaterbullets.org (home page and the Klinefelter roster flyer PDF) or the public USSSA team pages, read Dec 24, 2026.
   Anything made up to show a feature is marked sample:true and labelled "Sample" on the page. */
window.CB = {
  club: {
    name: 'Clearwater Bullets',
    full: 'Clearwater Bullets Fastpitch',
    city: 'Clearwater, Florida',
    founded: 'September 30, 1994',
    mail: ['Clearwater Bullets', 'PO Box 6153', 'Clearwater, FL 33758-6153'],
    mission: 'We are a nonprofit organization centered around fastpitch softball that was founded on September 30, 1994. Our mission is to help youth learn valuable life skills through the sport of softball. We aim to help young student-athletes develop into productive members of society through mentoring and coaching.',
    field: 'We have teams spread out all over the Tampa Bay area. We have 5 teams who are based out of Eddie C Moore in Clearwater due to the generosity of the City of Clearwater.',
    teamsLine: 'We have teams in age groups 10u through 18u. We do have more than one team per age group. All our coaches are Level 2 background checked.',
    donate: 'We are a 501c.3 nonprofit organization. Your donation will help us support our young student-athletes with uniforms, equipment and travel.',
    contactName: 'John Klinefelter', contactRole: 'President, 18U head coach', phone: '727-647-7881', email: 'john.k@clearwaterbullets.org'
  },

  /* The 12 teams exactly as the club lists them under "Our Teams". fb = the link the club's own team button uses. */
  teams: [
    { id: 'sanchez-10u', name: 'Sanchez 10U', age: '10U', coach: 'Genave Sanchez', phone: '(813) 494-1142', fb: 'https://www.facebook.com/profile.php?id=61583246708858' },
    { id: 'patton-12u', name: 'Patton 12U', age: '12U', coach: 'David Patton', phone: '(813) 463-3899' },
    { id: 'barnas-12u', name: 'Barnas 12U', age: '12U', coach: 'Katelyn Barnas', phone: '(980) 230-1731', fb: 'https://www.facebook.com/profile.php?id=61577891333184' },
    { id: 'sanchez-12u', name: 'Sanchez 12U', age: '12U', coach: 'Genave Sanchez', phone: '(813) 494-1142', fb: 'https://www.facebook.com/profile.php?id=61583246708858' },
    { id: 'kerr-14u', name: 'Kerr 14U', age: '14U', coach: 'Tommy Kerr', phone: '(770) 722-3441', fb: 'https://www.facebook.com/profile.php?id=61578171627590', photo: 'img/team-kerr.webp', photoW: 590, photoH: 443 },
    { id: 'erbrick-14u', name: 'Erbrick 14U', age: '14U', coach: 'Andrew Erbrick', phone: '(561) 317-3434', fb: 'https://www.facebook.com/profile.php?id=61563604015604',
      results: [
        { season: 'Fall 2026', cls: '14 & Under A', record: '14-4', events: [
          { place: 'Champions', name: 'CF Party in Kissimmee', date: 'Nov 14 to 15, 2026', where: 'Kissimmee, FL', rec: '6-2' },
          { place: 'Third', name: 'CF Marucci Asura Series Southeast Slam', date: 'Oct 3 to 4, 2026', where: 'Seminole County, FL', rec: '5-1' },
          { place: 'Fifth', name: 'CF Mustangs Southeast Elite Qualifier', date: 'Sep 12 to 13, 2026', where: 'Viera, FL', rec: '3-1' }
        ], games: [
          ['Nov 15', 'W', 'Tampa Mustangs Ohana 14U', '5-3'], ['Nov 15', 'W', 'AFA 14u - Perez', '11-1'], ['Nov 15', 'W', 'Impact Caymol Mayhew', '5-1'], ['Nov 15', 'W', 'Firecrackers FL - Brigman 14U', '10-4'], ['Nov 15', 'W', 'BP Softball Academy, Owls, 14u', '13-1']
        ] },
        { season: '2025-26 season', cls: '14 & Under B', record: '45-23-3', events: [
          { place: 'Champions', name: 'Superbowl Slam', date: 'Feb 7 to 8, 2026', where: 'Tampa, FL', rec: '6-0' },
          { place: 'Champions', name: 'Bounty Bash', date: 'Nov 8 to 9, 2025', where: 'Bradenton, FL', rec: '4-2' },
          { place: 'Finalist', name: 'CF (Open/B) Seminole Blast', date: 'Feb 28 to Mar 1, 2026', where: 'Longwood, FL', rec: '4-2' },
          { place: 'Finalist', name: 'Fall Bling', date: 'Sep 27 to 28, 2025', where: 'Odessa, FL', rec: '3-3' },
          { place: 'Third', name: 'Battle of the Belts', date: 'May 16 to 17, 2026', where: 'Tampa, FL', rec: '4-1' },
          { place: 'Third', name: 'Easton Ghost Series', date: 'May 2 to 3, 2026', where: 'Pinellas Park, FL', rec: '3-1' },
          { place: 'Third', name: 'Spring Shootout', date: 'Mar 28 to 29, 2026', where: 'Seffner, FL', rec: '4-2' },
          { place: 'Third', name: 'Monster Smash', date: 'Oct 25 to 26, 2025', where: 'Tampa, FL', rec: '3-2' },
          { place: 'Third', name: 'Under Armour Shootout', date: 'Oct 18 to 19, 2025', where: 'Odessa, FL', rec: '3-1-1' },
          { place: 'Third', name: 'Fall Slugfest', date: 'Sep 20 to 21, 2025', where: 'Tampa, FL', rec: '2-2-1' }
        ] }
      ] },
    { id: 'bfl-14u', name: 'BFL 14U', age: '14U', fb: 'https://www.facebook.com/profile.php?id=61576679917203', coachNote: 'The club lists Michelle Beckert, (727) 418-7645, among its 14U coaches.' },
    { id: 'dixie-14u', name: 'Dixie 14U', age: '14U', coach: 'Shannon Dixie', phone: '(419) 205-8796' },
    { id: 'kasparek-16u', name: 'Kasparek 16U', age: '16U', coach: 'Nikole Kasparek', phone: '(727) 259-9070', fb: 'https://www.facebook.com/profile.php?id=61561700481032', photo: 'img/team-kasparek.webp', photoW: 472, photoH: 590,
      results: [
        { season: 'Fall 2026', cls: '16 & Under B', record: '7-2-1', events: [
          { place: 'Champions', name: 'Snowball Showdown', date: 'Dec 12 to 13, 2026', where: 'Sprowls Horizon Park, FL', rec: '5-0', note: 'Listed by USSSA in the 18 B division.' },
          { place: 'Third', name: '7-Inning Southern Star Showcase, Clearwater', date: 'Sep 25 to 27, 2026', where: 'Clearwater, FL', rec: '2-2-1' }
        ], games: [
          ['Dec 13', 'W', 'Indiana Magic Gold 16U Kassab', '9-4'], ['Dec 13', 'W', 'Team Tampa Hewitt/ Laymance', '5-0'], ['Dec 12', 'W', 'Team Tampa TAP', '19-2'], ['Dec 12', 'W', 'Academy 23 Athletics - RamaSanto', '4-3'], ['Dec 12', 'W', 'Indiana Magic Gold 16U Kassab', '7-0']
        ] }
      ] },
    { id: 'srq', name: 'SRQ', age: '', fb: 'https://www.facebook.com/profile.php?id=61593181168576' },
    { id: 'jankiewicz-16u', name: 'Jankiewicz 16U', age: '16U', coach: 'Erin Jankiewicz', phone: '(727) 348-0076', fb: 'https://www.facebook.com/profile.php?id=61560555476959' },
    { id: 'klinefelter-18u', name: 'Klinefelter 18U', age: '18U', coach: 'John Klinefelter', phone: '(727) 647-7881', email: 'john.k@clearwaterbullets.org', fb: 'https://www.facebook.com/profile.php?id=100079493889609', roster: true,
      results: [
        { season: 'Fall 2026', cls: '18 & Under A', record: '6-0', events: [
          { place: 'Champions', name: '7-Inning Southern Star Showcase, Clearwater', date: 'Sep 25 to 27, 2026', where: 'Clearwater, FL', rec: '6-0' }
        ], games: [
          ['Sep 27', 'W', 'Batbusters Roberts 18U', '4-0'], ['Sep 27', 'W', 'Impact Gollin 16U', '10-9'], ['Sep 26', 'W', 'Talons - Red', '5-1'], ['Sep 26', 'W', 'Fury Platinum 18U Bianco Conrad', '3-2'], ['Sep 25', 'W', 'Charlotte Thunder', '12-1']
        ] },
        { season: '2025-26 season', cls: '18 & Under A', record: '4-0', events: [
          { place: 'Finalist', name: '7 Inning Southern Star Showcase, Florida', date: 'Jun 5 to 7, 2026', where: 'Longwood, FL', rec: '4-0' }
        ], games: [
          ['Jun 7', 'W', 'Impact Gold Florida', '11-3'], ['Jun 6', 'W', 'Fury Platinum Bianco/Conrad 16U', '12-3'], ['Jun 6', 'W', 'Batbusters Roberts 2010', '6-1'], ['Jun 5', 'W', 'Parkland Power 18U - Kelley', '3-0']
        ] }
      ] }
  ],

  /* Tom Forkan is listed by the club under 16U coaches without a team name. */
  otherCoaches: [{ name: 'Tom Forkan', phone: '(973) 452-1445', age: '16U' }, { name: 'Michelle Beckert', phone: '(727) 418-7645', age: '14U' }],

  board: [
    { name: 'John Klinefelter', role: 'President', photo: 'img/board-john.webp', pos: '50% 4%', bio: 'John Klinefelter has been with the Clearwater Bullets organization since 2011. He took over as President in 2019 and also coaches an 18u team.' },
    { name: 'David Patton', role: 'Vice President', bio: 'David Patton has been with the Clearwater Bullets organization since 2020. He coaches two teams in the organization.' },
    { name: 'Carrie Klinefelter', role: 'Treasurer', photo: 'img/board-carrie.webp', pos: '50% 10%', bio: 'Carrie Klinefelter has been with the Clearwater Bullets organization since 2011. She has been the Treasurer since 2016. Carrie coordinates all purchases including uniforms and equipment for all Clearwater Bullets teams.' }
  ],

  /* Klinefelter 18U roster, from the club's own roster flyer (PDF on clearwaterbullets.org). Email and GPA on the flyer are left out on purpose. */
  players: [
    { id: 'kody-teet', n: 1, name: 'Kody Teet', yr: 2029, pos: 'MI/3B', bt: 'R/R', major: 'Business & Marketing', img: 'teet' },
    { id: 'madyson-whitaker', n: 2, name: 'Madyson Whitaker', yr: 2027, pos: 'RHP/MI', bt: 'L/R', major: 'Veterinary Medicine', img: 'whitaker', commit: 'West Alabama', commitFull: 'University of West Alabama' },
    { id: 'mylee-gilbert', n: 4, name: 'Mylee Gilbert', yr: 2028, pos: 'MI', bt: 'R/R', major: 'Interior Design/Business', img: 'gilbert' },
    { id: 'abi-avant', n: 6, name: 'Abi Avant', yr: 2027, pos: '1B/OF/2B', bt: 'L/R', major: 'Nursing', img: 'avant' },
    { id: 'sophia-cohen', n: 7, name: 'Sophia Cohen', yr: 2027, pos: 'OF/1B', bt: 'R/R', major: 'Biology', img: 'cohen' },
    { id: 'raegan-kirchen', n: 11, name: 'Raegan Kirchen', yr: 2028, pos: 'OF', bt: 'R/L', major: 'Bio/Kinesiology/Health Science', img: 'kirchen' },
    { id: 'ava-king', n: 15, name: 'Ava King', yr: 2029, pos: 'RHP/2B', bt: 'R/R', major: 'Pre-Vet/Nursing', img: 'king' },
    { id: 'madison-siders', n: 16, name: 'Madison Siders', yr: 2028, pos: 'RHP/1B', bt: 'R/R', major: 'Exercise Science/Physical Therapy', img: 'siders' },
    { id: 'karina-lozada', n: 17, name: 'Karina Lozada', yr: 2027, pos: 'RHP/2B', bt: 'R/R', major: 'Biochemical Engineering', img: 'lozada' },
    { id: 'maddy-conner', n: 18, name: 'Maddy Conner', yr: 2028, pos: 'C/OF', bt: 'R/R', major: 'Business & Marketing', img: 'conner' },
    { id: 'ariana-arroyo', n: 22, name: 'Ariana Arroyo', yr: 2027, pos: 'C/3B', bt: 'R/R', major: 'Physical Therapy', img: 'arroyo' },
    { id: 'audrina-savarese', n: 23, name: 'Audrina Savarese', yr: 2028, pos: 'OF/MI', bt: 'R/R', major: 'Business', img: 'savarese' },
    { id: 'kali-coffaro', n: 24, name: 'Kali Coffaro', yr: 2028, pos: 'C/3B', bt: 'R/R', major: 'Criminology & Sociology', img: 'coffaro' },
    { id: 'lina-chapman', n: 28, name: 'Lina Chapman', yr: 2027, pos: 'OF', bt: 'R/R', major: 'Kinesiology', img: 'chapman' },
    { id: 'brianna-shephard', n: 29, name: 'Brianna Shephard', yr: 2027, pos: 'SS/UTL', bt: 'R/R', major: 'Exercise Science', img: 'shephard' },
    { id: 'alexis-rosado', n: 44, name: 'Alexis Rosado', yr: 2027, pos: 'SS/3B', bt: 'R/R', major: 'Nursing', img: 'rosado', commit: 'SCF', commitFull: 'State College of Florida' }
  ],

  /* Alumni confirmed from a college's own signing day release. */
  alumni: [
    { name: 'Elise McQuiston', college: 'South Florida', cls: 'Signed November 2024', pos: 'Utility', team: 'Klinefelter 18U', src: 'USF Athletics signing class release, Nov 15, 2024' }
  ],

  /* Klinefelter 18U fall schedule, from the club's roster flyer. */
  fall18: [
    { d: 'Sep 25 to 27', name: 'Southern Star Showcase', where: 'Clearwater, FL', result: 'Champions, 6-0' },
    { d: 'Oct 2 to 4', name: 'Top Gun', where: 'Clearwater, FL' },
    { d: 'Oct 23 to 25', name: 'Ray Seymour', where: 'Lakeland, FL' },
    { d: 'Oct 30 to Nov 1', name: 'Show Me The Money', where: 'Newberry, FL' },
    { d: 'Nov 6 to 8', name: 'Rock Gold Invitational', where: 'Tampa, FL' },
    { d: 'Nov 13 to 15', name: 'Backwards K', where: 'Newberry, FL' },
    { d: 'Nov 20 to 22', name: 'Triple Crown Showcase', where: 'Clearwater, FL' },
    { d: 'Dec 12 to 13', name: 'PGF States', where: 'Newberry, FL' }
  ],

  partners: [
    { name: 'Clearwater for Youth', img: 'img/partners/cfy.webp' },
    { name: 'City of Clearwater', img: 'img/partners/clearwater.webp' },
    { name: 'Mizuno Fastpitch Softball', img: 'img/partners/mizuno.png' }
  ],

  photos: [
    { src: 'img/hero.webp', w: 1286, h: 857, cap: 'Clearwater Bullets at the dugout' },
    { src: 'img/club-summer.webp', w: 1600, h: 1200, cap: 'The whole club together' },
    { src: 'img/club-winter.webp', w: 1600, h: 1200, cap: 'All ages, one organization' },
    { src: 'img/team-kasparek.webp', w: 472, h: 590, cap: 'Kasparek team' },
    { src: 'img/team-kerr.webp', w: 590, h: 443, cap: 'Kerr team' }
  ],

  /* News written for this sample from the club's flyer and public USSSA results. Facts and dates are real. */
  news: [
    { id: 'snowball', date: 'December 13, 2026', title: 'Kasparek 16U goes 5-0 to win the Snowball Showdown', team: 'kasparek-16u',
      body: ['Clearwater Bullets Kasparek closed out the fall with a perfect weekend at Sprowls Horizon Park, winning all five games at the USSSA Snowball Showdown on December 12 and 13.', 'The weekend included a 7-0 shutout and a 4-3 one run win on Saturday, then 5-0 and 9-4 wins on Sunday to take the title.'] },
    { id: 'kissimmee', date: 'November 15, 2026', title: 'Erbrick 14U wins the CF Party in Kissimmee', team: 'erbrick-14u',
      body: ['Clearwater Bullets Erbrick won the USSSA CF Party in Kissimmee on November 14 and 15, finishing the weekend 6-2.', 'USSSA lists five Bullets wins on Sunday, November 15, including a 5-3 win over Tampa Mustangs Ohana 14U. The team is 14-4 this fall, registered in 14 & Under A.'] },
    { id: 'southern-star', date: 'September 27, 2026', title: 'Klinefelter 18U sweeps the Southern Star Showcase at home', team: 'klinefelter-18u',
      body: ['Clearwater Bullets Klinefelter went 6-0 to win the 7-Inning Southern Star Showcase in Clearwater, September 25 to 27.', 'The weekend included a 10-9 win over Impact Gollin 16U and a 4-0 shutout of Batbusters Roberts 18U on the final day.'] },
    { id: 'commits', date: 'Fall 2026', title: 'Three Bullets seniors are committed', team: 'klinefelter-18u', link: ['commits.html', 'See the commits'],
      body: ['The Klinefelter 18U roster flyer lists members of the class of 2027 as committed, including Madyson Whitaker (West Alabama) and Alexis Rosado (State College of Florida).'] }
  ]
};
