/* D-1 Elite Washington sample site. Every club fact lives in this file.
   Sources are listed in SOURCES.md. Read from d1elite.com on December 18, 2026. */
window.D1 = {
  club: {
    name: 'D-1 Elite Washington',
    short: 'D-1 Elite',
    city: 'Marysville, Washington',
    motto: 'Play for each other',
    tagline: 'Elite is made, not born',
    director: 'Jared Stohl',
    phone: '(425) 327-9871',
    phoneNote: 'Text message preferred',
    email: 'jstohl20@gmail.com',
    venmo: '@D1elite',
    instagram: 'https://www.instagram.com/d1elitebasketball/',
    facebook: 'https://www.facebook.com/d1elitebasketball/',
    gearStore: 'https://d1elite.gearupsports.net/',
    currentSite: 'https://www.d1elite.com',
    asOf: 'December 18, 2026'
  },

  /* Gyms named on the club's own pages. No street address is shown unless the club printed it. */
  gyms: {
    mphs: { name: 'Marysville Pilchuck High School', short: 'MPHS', town: 'Marysville, WA', use: 'Home gym. Team practices on Tuesdays and Thursdays, trainings on Wednesdays, and Tryout 2.' },
    mghs: { name: 'Marysville Getchell High School', short: 'MGHS', town: 'Marysville, WA', use: 'Tryout 1.' },
    valley: { name: 'Valley Dreams Sports Hub', short: 'Valley Dreams', town: 'Burlington, WA', addr: '1645 South Walnut St, Burlington, WA 98233', use: 'Home of the Only Makes Shooting Series in August and September 2025.' }
  },

  /* Practice blocks exactly as the team pages give them. */
  blocks: {
    early: { practice: 'Tuesdays and Thursdays, 6:00 to 7:30 PM', training: 'Wednesdays, 6:00 to 7:30 PM' },
    seventh: { practice: 'Tuesdays and Thursdays, 7:00 to 9:00 PM', training: 'Wednesdays, 6:00 to 7:30 PM' },
    late: { practice: 'Tuesdays and Thursdays, 7:30 to 9:00 PM', training: 'Wednesdays, 7:30 to 9:00 PM' }
  },

  /* Coaches. "line" is the club's own one line note from its "2026 Coaches Per Team" list. */
  coaches: [
    { id: 'jared-stohl', name: 'Jared Stohl', role: 'Founder and Director', line: 'Oversees all teams and training. University of Portland, class of 2011.' },
    { id: 'joe-fridrich', name: 'Joe Fridrich', role: 'Assistant Director', line: 'Oversees all scheduling. Marysville Pilchuck, 8th year coaching.' },
    { id: 'kaleb-bryson', photo: 'staff/kaleb-bryson.jpg', name: 'Kaleb Bryson', role: 'Coach', line: 'Assistant coach at Everett Community College.' },
    { id: 'luke-dobler', name: 'Luke Dobler', role: 'Coach', line: 'Whitworth University. D-1 Elite alumnus, class of 2022.' },
    { id: 'aaron-carlson', name: 'Aaron Carlson', role: 'Coach', line: '8th year coaching.' },
    { id: 'brandon-palacol', name: 'Brandon Palacol', role: 'Coach', line: '3rd year coaching.' },
    { id: 'tj-rice', name: 'TJ Rice', role: 'Coach', line: '8th year coaching. Current assistant varsity coach at Lakewood.' },
    { id: 'ethan-jackson', name: 'Ethan Jackson', role: 'Coach', line: '3rd year coaching. Former Marysville Pilchuck player with three state appearances.' },
    { id: 'max-mayo', photo: 'alumni/max-mayo.jpg', name: 'Max Mayo', role: 'Coach', line: '2nd year coaching. Played at Bellevue College and is now on the University of Providence roster. D-1 Elite alumnus, class of 2024.' },
    { id: 'brady-phelps', name: 'Brady Phelps', role: 'Coach', line: '5th year coaching. Currently at Marysville Pilchuck.' },
    { id: 'jordan-hentel', name: 'Jordan Hentel', role: 'Coach', line: 'Current player at Everett Community College.' },
    { id: 'grace-walker', name: 'Grace Walker', role: 'Coach', line: '2nd year coaching. Formerly at Skagit CC.' },
    { id: 'jennae-charlton', name: 'Jennae Charlton', role: 'Coach', line: 'Played Division I at the University of Idaho (as Jennae Krell).' },
    { id: 'tristan-murphy', name: 'Tristan Murphy', role: 'Coach', line: 'Played Division I at UTRGV and NAIA at the University of Providence.' }
  ],

  /* Teams. One per team page on d1elite.com, plus Boys 4th from the club's coach list.
     g: B or G. level: youth or hs. roster: names exactly as the club's team page lists them. */
  teams: [
    { id: 'b17-stohl', g: 'B', level: 'hs', mark: '17U', name: 'Boys 17U Super 24', sub: 'Juniors and seniors', coaches: ['jared-stohl', 'kaleb-bryson'], block: 'late', super24: true,
      roster: ['Davien Parks', 'Evan Trinidad', 'Chase Kirkpatrick', 'Henry Selders', 'Yekebir Beyene', 'Kylan Houston', 'Kameron Gleaves', 'Treyson Gibb', 'Carson Rowell', 'Micah Robison'] },
    { id: 'b17-dobler', g: 'B', level: 'hs', mark: '17U', name: 'Boys 17U Super 24, Team Dobler', sub: 'Juniors and seniors', coaches: ['luke-dobler', 'kaleb-bryson'], block: 'late', super24: true,
      roster: ['Montaeo Edwards', 'Luke Edlund', 'Wyatt Dempsey', 'Evan Campbell', 'Chris Tapia', 'Julius Sarrys', 'Mikhaile Saunders'] },
    { id: 'b16', g: 'B', level: 'hs', mark: '16U', name: 'Boys 16U Super 24', sub: 'Sophomores', coaches: ['aaron-carlson'], block: 'late', super24: true, photo: 'champs-2026.jpg', photoCap: '2026 Super 24 champions. Photo from the club\'s home page.', note: 'No team practice in June, only Wednesday training.',
      roster: ['Keyon Carmichael', 'Knox Simmons', 'Joe Sianipar', 'Kai Halligan', 'Chris Marx', 'Justin Nyamache', 'Freddy Mendoza'] },
    { id: 'b15', g: 'B', level: 'hs', mark: '15U', name: 'Boys 15U Super 24', sub: 'Freshmen', coaches: ['brandon-palacol'], block: 'late', super24: true,
      roster: ['Kyler Rowell', 'Austin Klein', 'Porter Clement', 'Harrison Parks', 'Colby Davis', 'Nash Miller', 'Cameron Lowber'] },
    { id: 'b8', g: 'B', level: 'youth', mark: '8th', name: 'Boys 8th Grade', coaches: ['tj-rice'], block: 'late',
      roster: ['Isaac Diaz', 'Zion Palacol', 'Muhammed Jome', 'Mason Bender', 'Bryson Short', 'Kieran Hallam', 'Isaiah Popach'] },
    { id: 'b7', g: 'B', level: 'youth', mark: '7th', name: 'Boys 7th Grade', coaches: ['ethan-jackson'], block: 'seventh',
      roster: ['Kasen Ostrom', 'Dallas Curry', 'Macklin Wenzel', 'Gabriel Faustino', 'Zachary Davis', 'Keoni Robinson', 'Hayden Williams', 'Jake Rice', 'Tyson Fridrich'] },
    { id: 'b6', g: 'B', level: 'youth', mark: '6th', name: 'Boys 6th Grade', coaches: ['max-mayo'], block: 'early',
      roster: ['Madden Wenzel', 'Jace Kvangnes', 'Leo Wilkinson', 'Eli Short', 'Terrence Bobadilla', 'Micah Jackson', 'Tate Headley', 'Jezidiah Echols'] },
    { id: 'b5', g: 'B', level: 'youth', mark: '5th', name: 'Boys 5th Grade', coaches: ['brady-phelps'], block: 'early',
      roster: ['Logan McGuire', 'Easton Dame', 'Emmett Foster', 'Lincoln Meacham', 'Lincoln Miller', 'Conor Adcock', 'Kekoa Stark'] },
    { id: 'b4', g: 'B', level: 'youth', mark: '4th', name: 'Boys 4th Grade', coaches: [], coachNote: 'Coach to be named. Director Jared Stohl assists.', block: 'early', roster: [] },
    { id: 'g8', g: 'G', level: 'youth', mark: '8th', name: 'Girls 8th Grade', coaches: ['joe-fridrich'], block: 'early',
      roster: ['Lilyana Williams', 'Peyton Robinson', 'Shianna Valentine', 'Ella Adams', 'Emma Lacey', 'Kennley Charlton', 'Avery Fridrich', 'Kendall Garka'] },
    { id: 'g7', g: 'G', level: 'youth', mark: '7th', name: 'Girls 7th Grade', coaches: ['tristan-murphy'], block: 'early',
      roster: ['Kylie Marx', 'Brooklyn Johnson', 'Kennedy Dietlin', 'Kohen Campbell', 'Kaliyah Sohappy', 'Makenlee Parks', 'Kristina Williams', 'Aleen Jalal'] },
    { id: 'g6', g: 'G', level: 'youth', mark: '6th', name: 'Girls 6th Grade', coaches: ['jennae-charlton'], block: 'early',
      roster: ['Grace Ward', 'Olivia Goldsmith', 'Lauren Mann', 'Viviana Thomas', 'Maddie Locke', 'Kolette Perasso', 'Mila Arnold', 'Sienna Carter', 'Emery Chillman'] },
    { id: 'g5', g: 'G', level: 'youth', mark: '5th', name: 'Girls 5th Grade', coaches: ['grace-walker'], block: 'early',
      roster: ['Penny Krause', 'Mikaela Bush', 'Isla Houston', 'Harper Capati', 'Makayla McNeil', 'Makayla McDowell', 'Harper Fridrich', 'Finley Worley', 'Olivia Peterson'] },
    { id: 'g4', g: 'G', level: 'youth', mark: '4th', name: 'Girls 4th Grade', coaches: ['jordan-hentel'], block: 'early',
      roster: ['Avery LaVelle', 'Jazzmynn Ondriezek', 'Matina Walsh', 'Millie Durham de Leon', 'Camryn Mann', 'Sadie Mann', 'Poppy Perry', 'Rylie Frank', 'Ella Roy', 'Kaylani Pablo'] }
  ],

  /* Alumni exactly as the club's Alumni page lists them: name, class, college. */
  alumni: [
    { name: 'Bubba Palacol', photo: 'bubba-palacol.jpg', num: '10', pos: 'Guard', ht: '5\'11"', season: '2026 to 27', url: 'https://athletics.everettcc.edu/sports/mbkb/2026-27/bios/palacol_bubba_slh8', rosterSchool: 'Everett CC', note: 'Everett CC Men\'s Basketball Athlete of the Year for 2025 to 26 and All North Region First Team. Averaged 20.4 points and shot 39.3 percent from three.', year: 2025, college: 'Everett Community College' },
    { name: 'Ano Palacol', photo: 'ano-palacol.jpg', num: '4', pos: 'Guard', ht: '5\'10"', season: '2026 to 27', url: 'https://athletics.everettcc.edu/sports/mbkb/2026-27/bios/palacol_mariano_0w9l', rosterSchool: 'Everett CC', year: 2025, college: 'Everett Community College' },
    { name: 'Noah Parker', photo: 'noah-parker.jpg', num: '0', pos: 'Wing', ht: '6\'3"', season: '2026 to 27', url: 'https://athletics.everettcc.edu/sports/mbkb/2026-27/bios/parker_noah_6g60', rosterSchool: 'Everett CC', note: 'Started 22 of 29 games as a freshman in 2025 to 26 and averaged 9.8 points on 50.5 percent shooting.', year: 2025, college: 'Everett Community College' },
    { name: 'Quinn Swanson', note: 'Averaging 20.2 points and 8.0 rebounds through 9 starts for Providence this season, as of December 11.', photo: 'quinn-swanson.jpg', num: '23', pos: '', ht: '6\'1"', season: '2026 to 27', url: 'https://upargos.com/sports/mens-basketball/roster/quinn-swanson/7516', rosterSchool: 'University of Providence', year: 2024, college: 'University of Providence' },
    { name: 'Jaxon Dubiel', note: 'GNAC Player of the Week in November 2026. Averaging 15.5 points through 11 starts, with a 31 point high.', photo: 'jaxon-dubiel.jpg', num: '1', pos: 'Guard', ht: '6\'3"', season: '2026 to 27', url: 'https://wwuvikings.com/sports/mens-basketball/roster/jaxon-dubiel/9462', rosterSchool: 'Western Washington', year: 2024, college: 'Western Washington University' },
    { name: 'Kayden Stuit', year: 2024, college: 'Eastern Washington University' },
    { name: 'Shawn Etheridge', url: 'https://nwacsports.org/sports/mbkb/2025-26/players/shawnetheridge1yai', linkLabel: 'NWAC player page', note: 'No. 0 at Bellevue. Shot 45.8 percent from three in 2025 to 26 (22 of 48) in 32 games.', year: 2024, college: 'Bellevue College' },
    { name: 'Max Mayo', note: 'Two time all defensive team pick at Bellevue College. Now at Providence, with 16 assists in his first 8 games.', photo: 'max-mayo.jpg', num: '15', pos: '', ht: '6\'1"', season: '2026 to 27', url: 'https://upargos.com/sports/mens-basketball/roster/max-mayo/7526', rosterSchool: 'University of Providence', year: 2024, college: 'Bellevue College and University of Providence', now: 'Now coaches the Boys 6th Grade team' },
    { name: 'John Floyd', note: 'In his third season at Providence. Shot 21 of 31 from the field as a freshman in 2024 to 25.', photo: 'john-floyd.jpg', num: '12', pos: '', ht: '6\'2"', season: '2026 to 27', url: 'https://upargos.com/sports/mens-basketball/roster/john-floyd/7512', rosterSchool: 'University of Providence', year: 2024, college: 'University of Providence' },
    { name: 'David Zachman', note: 'GNAC All Academic and NABC Honors Court at Seattle Pacific in 2025 to 26.', photo: 'david-zachman.jpg', num: '14', pos: 'Guard', ht: '6\'5"', season: '2026 to 27', url: 'https://spufalcons.com/sports/mens-basketball/roster/david-zachman/4346', rosterSchool: 'Seattle Pacific', year: 2023, college: 'Seattle Pacific University' },
    { name: 'Taras Fesiienko', year: 2023, college: 'Bates College and Everett Community College' },
    { name: 'Tucker Molina', note: 'Defensive First Team All NWAC at Everett CC, then two seasons at Arizona Christian and a trip to the 2025 NAIA semifinals.', photo: 'tucker-molina.jpg', num: '15', pos: 'Guard and forward', ht: '6\'6"', season: '2024 to 25', url: 'https://acufirestorm.com/sports/mens-basketball/roster/tucker-molina/9396', rosterSchool: 'Arizona Christian', year: 2023, college: 'Arizona Christian University' },
    { name: 'Will Pohland', note: 'Started 22 of 25 games as a senior at Puget Sound and made 80 career threes, six of them in one game at Whitworth.', photo: 'will-pohland.jpg', num: '20', pos: 'Guard', ht: '6\'2"', season: '2024 to 25', url: 'https://loggerathletics.com/sports/mens-basketball/roster/will-pohland/9862', rosterSchool: 'Puget Sound', year: 2023, college: 'University of Puget Sound' },
    { name: 'Jackson Reisner', note: 'Made 104 career threes at Pacific Lutheran: 39.4 percent in 2022 to 23, when he averaged 13.0 points, and 41.1 percent as a senior.', photo: 'jackson-reisner.jpg', num: '11', pos: 'Guard and forward', ht: '6\'3"', season: '2023 to 24', url: 'https://golutes.com/sports/mens-basketball/roster/jackson-reisner/11251', rosterSchool: 'Pacific Lutheran', year: 2022, college: 'Pacific Lutheran University' },
    { name: 'Wyatt Walker', note: 'Class 2A state player of the year at Burlington-Edison, then two seasons at Whitworth with a career high of 15 points.', photo: 'wyatt-walker.jpg', num: '35', pos: 'Forward', ht: '6\'7"', season: '2020 to 21', url: 'https://whitworthpirates.com/sports/mens-basketball/roster/wyatt-walker/4148', rosterSchool: 'Whitworth', year: 2022, college: 'Whitworth University' },
    { name: 'Luke Dobler', year: 2022, college: 'Whitworth University', now: 'Now coaches a 17U team' },
    { name: 'Andrew Devries', year: 2022, college: 'Dordt University' },
    { name: 'Charlie Powers', note: 'Shot 45.7 percent from three as a junior at George Fox, started 19 games as a senior and finished with 512 career points.', photo: 'charlie-powers.jpg', num: '14', pos: 'Guard', ht: '6\'2"', season: '2023 to 24', url: 'https://athletics.georgefox.edu/sports/mens-basketball/roster/charlie-powers/7210', rosterSchool: 'George Fox', year: 2022, college: 'George Fox University' }
  ],

  /* Tryouts as posted on d1elite.com/tryouts on December 18, 2026. */
  tryouts: {
    fee: '$10',
    sessions: [
      { n: 1, gym: 'mghs', days: [
        { who: 'Girls', date: 'Saturday, January 30', slots: [['4th and 5th grade', '5:00 to 6:10 PM'], ['6th and 7th grade', '6:10 to 7:20 PM'], ['8th and 9th grade', '7:20 to 8:30 PM']] },
        { who: 'Boys', date: 'Sunday, January 31', slots: [['4th, 5th and 6th grade', '5:00 to 6:10 PM'], ['7th and 8th grade', '6:10 to 7:20 PM'], ['High school', '7:20 to 8:30 PM']] }
      ] },
      { n: 2, gym: 'mphs', days: [
        { who: 'Girls', date: 'Saturday, February 6', slots: [['4th and 5th grade', '5:00 to 6:10 PM'], ['6th and 7th grade', '6:10 to 7:20 PM'], ['8th and 9th grade', '7:20 to 8:30 PM']] },
        { who: 'Boys', date: 'Sunday, February 7', slots: [['4th, 5th and 6th grade', '5:00 to 6:10 PM'], ['7th and 8th grade', '6:10 to 7:20 PM'], ['High school', '7:20 to 8:30 PM']] }
      ] }
    ],
    know: [
      ['Come to at least one', 'One tryout is required. The club recommends both, because there are a lot of kids and it is hard to remember faces.'],
      ['What it looks like', 'One hour of controlled scrimmage. Expect 5 on 5 or 4 on 4 in spurts of 5 to 7 minutes.'],
      ['What to wear', 'A reversible jersey, ideally from your school or city. If you do not have one, wear white or black.'],
      ['What to bring', 'Your own water bottle, and your own ball to warm up with. It goes back in your bag once games start.'],
      ['The fee', '$10 at the door, or skip the line and pay ahead by Venmo to @D1elite.'],
      ['When you hear', 'Coaches call on Thursday and Friday to ask for commitments, and teams are posted by Saturday morning. A player on the bubble can get a call on Saturday if a spot opens.']
    ],
    grades: ['4th Boys', '5th Boys', '6th Boys', '7th Boys', '8th Boys', 'Freshman Super 24', 'Sophomore Super 24', 'Junior Super 24', '4th Girls', '5th Girls', '6th Girls', '7th Girls', '8th Girls', '9th Girls Puma (NXTPRO circuit)'],
    shirts: ['Youth Small', 'Youth Medium', 'Youth Large', 'Youth XL', 'Adult Small', 'Adult Medium', 'Adult Large', 'Adult XL']
  },

  /* Season and cost facts as posted on the club's Tryouts and Parent Info pages. */
  season: {
    shape: 'Mid March through June for youth teams. High school teams take June off for their school teams and play their tournaments in July.',
    tournaments: 'Seven tournaments. Each coach sends a proposed schedule in the first practice week and the team plays the dates that seven or more players can make.',
    duesYouth: '$750, paid twice (March 15 and May 1), for 4th through 8th grade.',
    duesTravel: 'Three payments of $900 for the circuit travel teams.',
    covers: ['Paid coaches, no parent coaches', 'Gym time for two practices a week', 'Wednesday training', 'Seven tournaments', 'Coaches\' travel costs', 'Training equipment'],
    notCovered: ['Players\' travel costs', 'Extra travel tournaments beyond the first schedule', 'Jerseys, roughly $100 to $200'],
    aid: 'D-1 Elite is a nonprofit. Families under the income threshold can ask the director for the assistance paperwork.'
  },

  /* Photos the club published on its own site. w and h are the real pixel sizes. */
  photos: [
    { f: 'feed-vegas-champs.jpg', w: 1400, h: 1067, cap: 'Girls are champs again at the Las Vegas Main Event' },
    { f: 'feed-2-0.jpg', w: 1400, h: 1400, cap: 'Play for each other. 2 and 0 today.' },
    { f: 'team-boys-banner.jpg', w: 1400, h: 1050, cap: 'Boys team at the Super 24' },
    { f: 'feed-girls-parents.jpg', w: 1400, h: 1067, cap: 'Players and parents after a tournament' },
    { f: 'team-girls-teal.jpg', w: 1400, h: 1050, cap: 'Girls team photo' },
    { f: 'visit-portland.jpg', w: 1400, h: 1400, cap: 'A team visit to the University of Portland, where Jared played' },
    { f: 'team-boys-purple.jpg', w: 1400, h: 1050, cap: 'Boys team photo' },
    { f: 'feed-scoring-record.jpg', w: 1256, h: 1570, cap: 'A D-1 Elite player the night he set his school scoring record' },
    { f: 'champs-2026.jpg', w: 1600, h: 1200, cap: '2026 Super 24 champions' },
    { f: 'game-jumper.jpg', w: 1400, h: 933, cap: 'Game day' },
    { f: 'game-huddle.jpg', w: 1400, h: 946, cap: 'Timeout' },
    { f: 'game-rebound.jpg', w: 1000, h: 1500, cap: 'On the glass' },
    { f: 'champs-shirts.jpg', w: 1400, h: 1050, cap: 'Champions shirts at the Super 24' },
    { f: 'game-drive.jpg', w: 1400, h: 933, cap: 'Attacking the lane' },
    { f: 'team-girls-trophy.jpg', w: 895, h: 895, cap: 'Team photo with the trophy' },
    { f: 'game-shooter.jpg', w: 1400, h: 933, cap: 'Open look' },
    { f: 'team-boys-trophy.jpg', w: 1280, h: 960, cap: 'Team photo with the trophy' },
    { f: 'game-bench.jpg', w: 1400, h: 909, cap: 'From the bench' },
    { f: 'team-early.jpg', w: 960, h: 720, cap: 'Team photo' },
    { f: 'alumni-college.jpg', w: 900, h: 1200, cap: 'Two alumni after a college game' }
  ]
};
