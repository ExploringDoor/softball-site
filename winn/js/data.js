/* Winn Baseball sample: all site content lives here.
   REAL = taken from winnbaseball.com (and winncages.com for the facility) on 2026-12-04.
   SAMPLE = made up to show a feature and marked sample:true. It always shows a "Sample" tag on the page. */
window.WINN = {
  club: {
    name: 'Winn Baseball',
    city: 'Chula Vista, San Diego',
    ages: '7U to 18U',
    phone: '619-646-3081',
    phoneNote: 'Best way to contact is through text message',
    email: 'gowinnbaseball@gmail.com',
    address: ['1045 Bay Blvd, Suite D', 'Chula Vista, CA 91911'],
    map: 'https://www.google.com/maps/search/?api=1&query=1045+Bay+Blvd+Suite+D+Chula+Vista+CA+91911',
    instagram: 'https://www.instagram.com/winnbaseball/',
    cages: 'https://www.winncages.com',
    mission: 'Winn Baseball’s goal is to educate, train, and develop boys into successful young athletes. We are committed to helping them become motivated and passionate in achieving both their baseball and life goals.',
    mission2: 'Our mission is to build more than just great players, we aim to create a strong community of young athletes who, alongside their parents and coaches, grow into confident and passionate leaders in society.',
    story: [
      'Winn Baseball was started in July 2023 by Steve and Krissy Winnick. As a family-run organization, Steve and Krissy work together to oversee every part of the program, including scheduling, planning, practices, tournaments, and communication.',
      'Behind them is an amazing team of coaches who help run practices and coach at tournaments. Our coaches represent the Winn Baseball attitude by creating a family-friendly atmosphere, promoting healthy competition, and always caring for the kids both on and off the field.'
    ],
    why: [
      'Elite indoor training facility',
      'Top-tier coaching staff',
      'Long-term developmental and recruiting support',
      'Players can grow within the same program all the way through 18U baseball'
    ]
  },

  programs: {
    winn: {
      name: 'Winn Baseball', ages: '7U to 13U', logo: 'img/logo-w.png',
      lines: [
        'Winn Baseball offers 2 programs: Competitive and Developmental.',
        'Competitive players play tournaments. Developmental players practice only.',
        'Competitive and Developmental players practice separately.',
        'The Competitive program has at least 2 teams per age group: Red and Navy.'
      ]
    },
    bears: {
      name: 'CA Bears', ages: '14U to 18U', logo: 'img/logo-ca.png',
      lines: [
        'High School Prep and High School teams.',
        '14U to 18U play High School prospect tournaments in the summer.'
      ]
    }
  },

  tournaments: [
    'Red and Navy teams play 1 to 2 tournaments a month.',
    'Most of the tournaments we play are local in San Diego, Fallbrook, and Temecula.',
    'Some teams travel to Huntington Beach, Riverside, Arizona, and Las Vegas.',
    'Every year we bring our 12U teams to Cooperstown Dreams Park in Cooperstown, New York.',
    '14U to 18U play High School prospect tournaments in the summer.'
  ],

  /* Age groups are the ones on the club's 2026-2027 Registration page. Red and Navy come from Team Info. */
  winnAges: ['8U', '9U', '10U', '11U', '12U', '13U'],
  bearsAges: ['14U', '15U', '16U', '17U/18U'],

  fees: {
    winnMonthly: 155, bearsMonthly: 185,
    note: 'There is no registration or yearly fee. Sibling discounts available.',
    packages: [
      { id: 'comp', name: 'Winn Competitive player package', price: 499, logo: 'img/logo-w.png',
        items: ['Navy hoodie', '2 practice shirts: 1 navy and 1 red', 'Navy hooded facility practice shirt', 'Navy practice shorts', 'Practice hat', 'Pinstripe jersey and pants', '3 jerseys with player name', 'Grey pants, pink socks and belt, red stripe socks', '4 game hats', 'Helmet and helmet sticker'] },
      { id: 'bears', name: 'CA Bears x Winn player package', price: 425, logo: 'img/logo-ca.png',
        items: ['Red hoodie', 'Red and royal practice shirts', 'Royal hooded facility practice shirt', 'Royal practice shorts', '2 jerseys with player name', '2 game hats'] },
      { id: 'dev', name: 'Winn Developmental player package', price: 225, logo: 'img/logo-w-usa.png',
        items: ['Helmet and helmet sticker'] }
    ]
  },

  leaders: [
    { id: 'steve-winnick', name: 'Steve Winnick', role: 'Owner and Head Coach', photo: 'img/coaches/steve-winnick.webp',
      short: 'Drafted by the New York Mets in 2010. Played at the University of San Diego and Point Loma Nazarene.',
      bio: [
        'Steve is the founder and head coach of Winn Baseball in San Diego, where he leads youth teams across different age groups, emphasizing not just skills on the field but the character, teamwork, and grit that comes with great baseball. He’s deeply invested in developing young athletes into strong players and good people.',
        'Before coaching, Steve played professionally. He was drafted by the New York Mets out of Point Loma Nazarene in the 31st round of the 2010 draft. He pitched for a couple of seasons in the Mets’ minor league system, logging a 5-2 record and a 3.25 ERA over 43 games. That experience gives him real credibility when he’s coaching young players; he’s been through the grind himself.',
        'Steve was an All-State player in high school and played collegiately at both the University of San Diego and Point Loma Nazarene University as a two-way player at shortstop and pitcher. During his college career, he won two West Coast Conference championships at USD and helped lead Point Loma Nazarene to two NAIA World Series appearances, finishing 2nd and 3rd nationally. He was drafted by the New York Mets in 2010 and played professionally from 2010 to 2012.',
        'His coaching experience includes managing teams at Sweetwater Valley Little League since 2018, serving as an assistant varsity coach at Calvary Christian from 2018 to 2020, coaching with Grind Baseball from 2021 to 2023, and providing private pitching and hitting instruction from 2022 to 2025.'
      ] },
    { id: 'krissy-winnick', name: 'Krissy Winnick', role: 'Owner and Director of Baseball Operations', photo: 'img/coaches/krissy-winnick.webp', photoNote: 'Steve and Krissy Winnick',
      short: 'Co-founder and co-owner. Runs scheduling, communication, tournaments and team coordination from 7U through 18U.',
      bio: [
        'Krissy Winnick is the co-founder and co-owner of Winn Baseball. As the operational leader behind the program, Krissy ensures every aspect of Winn Baseball runs with excellence, from scheduling and communication to tournaments, team coordination, and overall player support across all teams from 7U through 18U.',
        'Krissy brings organization, dedication, and heart to the Winn Baseball community. She is the driving force behind the scenes, managing the details that keep practices efficient, coaches prepared, and players set up for success. Her commitment to building a positive, family-focused environment has helped shape Winn Baseball into more than just a program. It’s a thriving community where young athletes can learn, grow, and love the game.'
      ] },
    { id: 'dave-palet', name: 'Dave Palet', role: 'Head of CA Bears', photo: 'img/coaches/dave-palet.webp',
      short: 'Founded the CA Bears in 2010. Varsity Baseball Coach at Bonita Vista High School.',
      bio: [
        'Dave Palet is a highly respected baseball coach known for his passion for player development, leadership, and helping athletes prepare for the next level both on and off the field. In 2010, Coach Palet founded the CA Bears organization, building a program centered around competitive baseball, accountability, and long-term player development. Over the years, the CA Bears became known for helping athletes advance to high school, collegiate, and professional baseball opportunities.',
        'As the Head Coach of the CA Bears program and Varsity Baseball Coach at Bonita Vista High School, Coach Palet has helped guide numerous players to continue their baseball careers at the collegiate level. His coaching philosophy centers around preparing athletes for high school baseball, college recruiting, and life beyond the game through hard work, baseball IQ, and strong team culture.'
      ] }
  ],

  /* Names and photos exactly as captioned on the club's Coaches page. The page lists no titles or teams for them. */
  coaches: [
    ['Matthew Chapman', 'matthew-chapman'], ['Timothy Berroth', 'timothy-berroth'], ['Peyton Berroth', 'peyton-berroth'],
    ['Max Sakamoto', 'max-sakamoto'], ['Manny Hernandez', 'manny-hernandez'], ['Joey Hinzo', 'joey-hinzo'],
    ['Vince Maruca', 'vince-maruca'], ['Michael Chapman', 'michael-chapman'], ['Adrian Pimental', 'adrian-pimental'],
    ['Jose Reynoso', 'jose-reynoso'], ['Daniel Camacho', 'daniel-camacho'], ['Greg West', 'greg-west'],
    ['Willie Heien', 'willie-heien'], ['Abraham Madrigal', 'abraham-madrigal'], ['Steve Ford', 'steve-ford']
  ],

  bears: {
    merger: [
      'CA Bears travel ball program is merging with Winn Baseball to become our new High School Prep through High School Program. Winn Baseball will remain 8U to 13U and we will be transitioning to the Bears name from ages 14U to 18U (8th grade through High School). This will create many opportunities for Winn players to start in our program at a young age and continue baseball at Winn all the way to 18 years old.',
      'Winn is excited to join forces with Dave Palet and the Bears coaches to continue the Bears legacy. Dave has been coaching travel ball and high school for many years. Bears have had many boys continue in their baseball career into college, professional baseball, and even Major League Baseball.',
      'This partnership opens the door for our players to have access to more than 100 Division I college programs and all 30 Major League Baseball teams.'
    ],
    est: 'Winn Baseball x CA Bears, Est 2025',
    titles: '137 championships since 2010',
    site: 'https://www.californiabearsbaseballclub.com'
  },

  /* Bears alumni exactly as listed on the club's CA Bears page. */
  alumniPro: [
    { name: 'Casey Schmitt', org: 'SF Giants', school: 'SDSU', note: '2-Time All-American' },
    { name: 'Jacob Boone', org: 'Nationals', school: 'Princeton' },
    { name: 'Julian Escobedo', org: 'Guardians', school: 'SDSU', note: '2018 All MWC Team' },
    { name: 'Daniel McElveny', org: 'Red Sox', school: 'SDSU' },
    { name: 'Noah Nunez', org: 'NY Mets', school: 'SDSU' },
    { name: 'DaShawn Keirsey Jr.', org: 'Twins', school: 'Utah', note: '3-Time All-Pac-12 Offense and Defense' },
    { name: 'Connor Lunn', org: 'Cardinals', school: 'USC', note: 'Pac-12 1st Team' },
    { name: 'Ben Ramirez', org: 'Mariners', school: 'USC' },
    { name: 'Jack Stronach', org: 'Padres', school: 'UCLA' }
  ],
  alumniCollege: [
    ['David Whittle', 'SDSU / UC Riverside'], ['Michael Diffley', 'UCSB / SDSU'], ['Matt Richardson', 'Cal / Utah'], ['Blake Peyton', 'Arizona'],
    ['Ismael Castanon', 'Fresno State'], ['Josh Hughes', 'Cal State Northridge'], ['Victor Castaneda', 'Cal State San Marcos'], ['Adiel Torres', 'Biola'],
    ['Hunter Kaul', 'Biola'], ['Chris Williams', 'Army'], ['Alex Verdugo', 'LBSU / UNLV'], ['Aaron Barkley', 'Mississippi Valley St.', 'Johnny Bench Award Finalist'],
    ['Micah Pietila-Wiggs', 'New Mexico'], ['Braden Sanford', 'Cal State Bakersfield'], ['Trevor Hazelhurst', 'SDSU'], ['Luis Sosa', 'Georgetown'],
    ['Ethan Wright', 'Tennessee Wesleyan'], ['Alejandro Cesena', 'SUNY Poly'], ['Darren Chapman', 'Western Oregon'], ['Zac Bridger', 'Northwestern'],
    ['Sam Terry', 'San Francisco State'], ['Ryan Major', 'LSU / Shreveport'], ['Bryan Reyes', 'Lewis-Clark State / Vanguard University'], ['Slater Theisen', 'Vanguard University'],
    ['Mason Thompson', 'Point Loma'], ['Juan Sanchez', 'Delaware State'], ['Aidan Rasmussen', 'Chico State'], ['Michael Moreno', 'Cal State Stanislaus'],
    ['Vito Fowler', 'Hope International'], ['Jerry Alessi', 'Arizona Christian'], ['Jason Peabody', 'Wayne State'], ['Daniel Leon', 'University of Sioux Falls'],
    ['Brandon Ridgels', 'Southwestern and Tabor College'], ['Aidan Millan', 'Southwestern'], ['Glen Huggins', 'Southwestern'], ['Gio Armas', 'Southwestern'],
    ['Jordan Bleish', 'Southwestern'], ['Ivan Murillo', 'Southwestern'], ['Dante Millan', 'Southwestern'], ['Kasey Regala', 'Southwestern'],
    ['Ty Vann', 'Southwestern'], ['Chase Taylor', 'Southwestern'], ['Tristen Salinas', 'Grossmont'], ['Bailey Roberson', 'Grossmont', '2018 Starting Pitcher of the Year, Grossmont College'],
    ['Brady Joslyn', 'Grossmont'], ['Dylan Craft', 'Grossmont'], ['Noah Quintana', 'Grossmont'], ['Jason Gonzalez', 'Grossmont'], ['Bowen Sanford', 'San Diego City CC']
  ],

  facility: {
    intro: [
      'Winn Baseball is proud to have its very own Baseball Facility!',
      'The facility and batting cages are located in Chula Vista, CA and open to the public. Winn Baseball players rent cages at a discounted rate.'
    ],
    about: 'Winn Baseball Facility strives to provide a quality indoor baseball training environment, while serving the community and giving athletes the space to train and develop both their skills and their character. We are committed to providing the highest quality batting cages in the most family-friendly and welcoming space.',
    headline: ['Indoor batting cages', 'Strength and conditioning area', 'Pitching-only cage'],
    uses: 'Baseball, softball, hitting, pitching and fielding',
    features: ['HitTrax', 'Radar gun', 'Gaming area', 'Snacks and drinks', 'TVs', 'Lots of seating', 'Parking'],
    news: 'Winn Cages has expanded. More cages available, and 24 hour access is coming soon.'
  },

  /* Real items from the club's own pages. The club posts no dates for them, so none are shown. */
  news: [
    { id: 'bears', tag: 'Program', title: 'CA Bears joins Winn Baseball', photo: 'home-074.webp',
      text: 'The CA Bears travel ball program is merging with Winn Baseball to become the High School Prep through High School program. Winn stays the name for the younger teams and 14U to 18U play as the Bears, led by Dave Palet.', link: ['bears.html', 'Read about the Bears'] },
    { id: 'cages', tag: 'Facility', title: 'Winn Cages has expanded', photo: 'fac-142.webp',
      text: 'More cages are available at the facility on Bay Boulevard, with a strength and conditioning area and a pitching-only cage. 24 hour access is coming soon.', link: ['facility.html', 'See the facility'] },
    { id: 'reg', tag: 'Registration', title: '2026-2027 registration is open by invitation', photo: 'team-104.webp',
      text: 'Registration for the 2026-2027 age groups is open for 8U through 17U/18U. Players must receive an invitation before registering. There is no registration or yearly fee.', link: ['register.html', 'How to register'] },
    { id: 'coop', tag: '12U', title: 'Cooperstown every year for our 12U teams', photo: 'team-132.webp',
      text: 'Every year we bring our 12U teams to Cooperstown Dreams Park in Cooperstown, New York.', link: ['cooperstown.html', 'About the trip'] },
    { id: 'gear', tag: 'Players', title: 'Gear discount with Baseline Sports', photo: 'team-112.webp',
      text: 'Winn Baseball is excited to partner with Baseline Sports to offer discounted prices for many different baseball companies. Current players get the discount code from the club.', link: ['contact.html', 'Ask the club'] }
  ],

  /* SAMPLE schedule. The places are the ones the club says it plays; every date and event name is made up. */
  events: [
    { sample: true, start: '2027-01-16', end: '2027-01-17', prog: 'winn', name: 'Tournament weekend', where: 'San Diego, CA', who: 'Red and Navy teams' },
    { sample: true, start: '2027-01-30', end: '2027-01-31', prog: 'winn', name: 'Tournament weekend', where: 'Fallbrook, CA', who: 'Red and Navy teams' },
    { sample: true, start: '2027-02-13', end: '2027-02-14', prog: 'winn', name: 'Tournament weekend', where: 'Temecula, CA', who: 'Red and Navy teams' },
    { sample: true, start: '2027-03-06', end: '2027-03-07', prog: 'winn', name: 'Tournament weekend', where: 'San Diego, CA', who: 'Red and Navy teams' },
    { sample: true, start: '2027-03-20', end: '2027-03-21', prog: 'winn', name: 'Travel tournament', where: 'Huntington Beach, CA', who: 'Select teams' },
    { sample: true, start: '2027-04-10', end: '2027-04-11', prog: 'winn', name: 'Travel tournament', where: 'Riverside, CA', who: 'Select teams' },
    { sample: true, start: '2027-04-24', end: '2027-04-25', prog: 'winn', name: 'Travel tournament', where: 'Arizona', who: 'Select teams' },
    { sample: true, start: '2027-05-29', end: '2027-05-31', prog: 'winn', name: 'Travel tournament', where: 'Las Vegas, NV', who: 'Select teams' },
    { sample: true, start: '2027-06-12', end: '2027-06-18', prog: 'winn', age: '12U', name: 'Cooperstown Dreams Park week', where: 'Cooperstown, NY', who: '12U teams' },
    { sample: true, start: '2027-06-18', end: '2027-06-20', prog: 'bears', name: 'High School prospect tournament', where: 'San Diego, CA', who: 'CA Bears 14U to 18U' },
    { sample: true, start: '2027-07-09', end: '2027-07-11', prog: 'bears', name: 'High School prospect tournament', where: 'Arizona', who: 'CA Bears 15U to 18U' },
    { sample: true, start: '2027-07-23', end: '2027-07-25', prog: 'bears', name: 'High School prospect tournament', where: 'Riverside, CA', who: 'CA Bears 15U to 18U' }
  ],

  /* SAMPLE player. Not a real person. Shows what each CA Bears player would get. */
  players: [
    { sample: true, id: 'sample-player', name: 'Sample Player', num: '00', team: 'bears-16u', grad: 2029, pos: ['RHP', 'SS'], bats: 'R', throws: 'R',
      ht: '6’0"', wt: '170 lb',
      measurables: [['Fastball', '84 mph'], ['Exit velocity', '88 mph'], ['60 yard dash', '7.1 sec'], ['Infield velocity', '80 mph']],
      academics: [['GPA', '3.7'], ['Intended major', 'Undecided']],
      about: 'This is where a short note from the player goes: what he does well, what he is working on, and what he wants in a college program. A coach reads it in fifteen seconds.',
      coachNote: 'This is where the Bears staff adds its own word on the player: work habits, makeup, and how he projects.' }
  ]
};
