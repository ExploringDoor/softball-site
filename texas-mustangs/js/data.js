/* Texas Mustangs Baseball sample: all content.
   REAL = taken from the club's own pages (texasmustangsbaseball.com, its tryout flyers, the Mustangs Baseball Foundation
   site, the club's Facebook page) or the teams' public Five Tool pages. Anything made up is under `sample` and is
   labelled Sample on the page. Player names come only from the high school teams' public Five Tool rosters
   (number, name, grad year, position). Youth rosters are not public and are not shown. */
window.MUSTANGS = {
  club: {
    name: 'Texas Mustangs Baseball',
    full: 'Texas Mustangs Baseball Club',
    line1: 'Helping Great Players Become Great Men',
    line2: 'Baseball is for a season. Character is for a lifetime.',
    area: 'Lakeway and Lake Travis, Texas',
    contact: 'Trent Reynolds',
    phone: '512-413-4466',
    email: 'trent@texasmustangsbaseball.com',
    clubhouse: '4900 Doss Road, Austin, TX 78734',
    clubhouseMap: 'https://www.google.com/maps/search/?api=1&query=4900+Doss+Road+Austin+TX+78734',
    office: '2111 Ranch Rd 620 N, Lakeway, TX 78734',
    facebook: 'https://www.facebook.com/texasmustangsbaseball',
    instagram: 'https://www.instagram.com/texasmustangsbaseball/',
    x: 'https://x.com/texasmustangsbb',
    tiktok: 'https://www.tiktok.com/@texasmustangsbb',
    youtube: 'https://www.youtube.com/@TexasMustangsBaseball',
    shop: 'https://shop.texasmustangsbaseball.com/',
    site: 'https://texasmustangsbaseball.com/',
    collegeCount: 200
  },

  /* texasmustangsbaseball.com, home page */
  about: [
    'At Texas Mustangs Baseball Club, we believe that character and player development are the most important things we can focus on. We teach players how to self-evaluate so they can coach themselves. Each and every player is in an environment where they are free to learn any and all positions that make sense for them as they continue their baseball journey.',
    "Our approach is to create a positive growth-minded environment with the player's best interest in mind. Every success and every mistake is seen as a learning opportunity with the long-term development of the player as the priority.",
    'Most importantly, we teach parents to focus on what kind of man their son will be when he is 23, not just what kind of baseball player he becomes. We teach parents and players how to build a healthy relationship that will last well beyond the end of their baseball career.'
  ],

  /* texasmustangsbaseball.com/select-teams */
  programs: {
    youth: {
      title: 'Youth teams',
      ages: '8U, 9U, 10U, 11U, 12U, 13U and 14U',
      seasons: [['Fall season', 'Late September to November'], ['Spring season', 'Late February to May']],
      levels: 'AA, AAA and Majors',
      expect: [
        'High level coaching',
        'Quality facilities with practice options among the following locations: Lake Travis Area (Lake Travis HS, Vandegrift HS, Bee Creek, LTYA) and Mustang Clubhouse in Lakeway',
        'Performance based playing time',
        'Weekly live bullpens',
        'Elite Facility Membership: a code with unlimited access to the facility including HitTrax and ProBatter pitching machines when a cage is available ($1500 yearly value)',
        'Tournament schedule tailored to each team',
        'Coach guided goal setting for hitting, pitching and throwing goals, and best positional focus for the season',
        'Goals developed by each player to help them become in control of their development',
        'Regular semi-private instruction included during the season',
        'Partnership with high school coaches and preparation to make and be impact players for their high school',
        'Instruction is included during the offseason from time of deposit',
        'All additional instruction is at a discounted rate for team members'
      ]
    },
    hs: {
      title: 'High school teams',
      ages: '15U, 16U, 17U and 18U',
      seasons: [['Summer season', 'Late May to July'], ['Fall season', 'Late September to November']],
      expect: [
        'College recruitment and preparation',
        'Focus on each player becoming bigger, faster, and stronger with practice and game schedules to accommodate this goal',
        'High level coaching',
        'Quality facilities with practice options among the following locations: Lake Travis Area (Lake Travis HS, Vandegrift HS, Bee Creek, LTYA) and Mustang Clubhouse in Lakeway',
        'A season plan focused on the individual needs of the player and their current journey',
        'Elite Facility Membership: a code with unlimited access to the facility including HitTrax and ProBatter pitching machines when a cage is available ($1500 yearly value)',
        'Tournament and game reps tailored to each team\'s needs',
        'Coach guided goal setting for hitting, pitching and throwing goals, and best positional focus for the season',
        'Goals developed by each player to help them become in control of their development',
        'Partnership with high school coaches',
        'Regular semi-private instruction included during the season',
        'Instruction is included during the offseason from time of deposit',
        'All additional instruction is at a discounted rate for team members'
      ]
    },
    deposit: 'Requires a non-refundable $500 deposit to secure a spot.'
  },

  /* The club's tryout flyers and Facebook posts list these ten */
  provide: ['Positive culture', 'High level head coaches', 'Individual development plans', 'Quality facilities', 'Character centered', 'Performance based playing time', 'Included instruction and facility access', 'Weekly bullpens', 'Win every pitch mindset', 'Fast paced, high rep practices'],

  /* TEAMS.
     hs: the seven Austin teams in the Five Tool team directory, named as listed there (div = Five Tool division).
     youth: every team named in the club's fall 2026 weekly results posts on Facebook, named as posted. */
  teams: [
    { id: '15u-kunz', g: 'hs', age: 15, badge: '15', name: 'Kunz 15U', div: '15U', coach: 'Kunz' },
    { id: '15u-reynolds-2030', g: 'hs', age: 15, badge: '15', name: 'Reynolds 15U', div: '15U', coach: 'Reynolds' },
    { id: '15u-reynolds', g: 'hs', age: 16, badge: '15', name: '15U Reynolds', div: '16U', coach: 'Reynolds', head: 'Trent Reynolds', fb: '15u Reynolds' },
    { id: '16u', g: 'hs', age: 16, name: '16U', div: '16U' },
    { id: '16u-mader', g: 'hs', age: 16, name: '16U Mader', div: '16U', coach: 'Mader' },
    { id: '17-18u', g: 'hs', age: 18, badge: '17/18', name: '17/18U', div: '18U' },
    { id: '18u', g: 'hs', age: 18, name: '18U', div: '18U' },

    { id: '8u-bauer', g: 'youth', age: 8, coach: 'Bauer' },
    { id: '8u-sanders', g: 'youth', age: 8, coach: 'Sanders' },
    { id: '9u-disantis', g: 'youth', age: 9, coach: 'DiSantis' },
    { id: '9u-harvey', g: 'youth', age: 9, coach: 'Harvey' },
    { id: '10u-flatt', g: 'youth', age: 10, coach: 'Flatt' },
    { id: '10u-franz', g: 'youth', age: 10, coach: 'Franz', level: 'AAA' },
    { id: '10u-morace', g: 'youth', age: 10, coach: 'Morace' },
    { id: '11u-beeler', g: 'youth', age: 11, coach: 'Beeler' },
    { id: '11u-cervantes', g: 'youth', age: 11, coach: 'Cervantes' },
    { id: '11u-cronk', g: 'youth', age: 11, coach: 'Cronk' },
    { id: '11u-johnson', g: 'youth', age: 11, coach: 'Johnson' },
    { id: '11u-morace', g: 'youth', age: 11, coach: 'Morace' },
    { id: '11u-sanders', g: 'youth', age: 11, coach: 'Sanders' },
    { id: '12u-beeler', g: 'youth', age: 12, coach: 'Beeler' },
    { id: '12u-kellett', g: 'youth', age: 12, coach: 'Kellett' },
    { id: '12u-plsek', g: 'youth', age: 12, coach: 'Plsek' },
    { id: '12u-reynolds', g: 'youth', age: 12, coach: 'Reynolds' },
    { id: '12u-rosholm', g: 'youth', age: 12, coach: 'Rosholm' },
    { id: '12u-sanders', g: 'youth', age: 12, coach: 'Sanders' },
    { id: '13u-beaird', g: 'youth', age: 13, coach: 'Beaird' },
    { id: '13u-glenn', g: 'youth', age: 13, coach: 'Glenn' },
    { id: '13u-rader', g: 'youth', age: 13, coach: 'Rader' },
    { id: '14u-cervantes', g: 'youth', age: 14, coach: 'Cervantes' },
    { id: '14u-glenn', g: 'youth', age: 14, coach: 'Glenn' },
    { id: '14u-rader', g: 'youth', age: 14, coach: 'Rader' }
  ],

  /* Levels the club listed for each fall age group (Facebook, "a few Fall spots remaining") */
  levels: { 8: 'AAA / AA', 9: 'AAA / AA', 10: 'AAA / AA', 11: 'Major / AAA / AA', 12: 'Major / AAA / AA', 13: 'Major / AA', 14: 'Major / AAA / AA' },

  /* Weekly results posts from the club's Facebook page, newest first. Team names as posted. Each post covers one
     weekend and names the tournaments played that weekend. Players named in the posts are left out on purpose. */
  fall: [
    { t: ["PG Veteran's Day Classic", 'Five Tool Youth Club Championships'], champs: ['12u Plsek', '12u Kellett', '13u Glenn', '14u Cervantes'], ru: ['8u Bauer', '11u Johnson', '15u Reynolds'] },
    { t: ['PG Buck Fever Shootout', 'Five Tool Youth Mash and Bash'], champs: ['11u Sanders'], ru: ['12u Rosholm', '12u Sanders', '13u Rader', '14u Glenn', '14u Rader'] },
    { t: ['PG Halloween Bash', 'Five Tool North Halloween State Championships', 'Five Tool Spooky State Tournament'], champs: ['10u Morace', '11u Cronk', '11u Morace', '12u Sanders', '12u Plsek', '14u Glenn'], ru: ['8u Sanders', '11u Cervantes', '12u Beeler'] },
    { t: [], champs: ['9u DiSantis', '10u Morace', '11u Beeler', '11u Johnson', '12u Kellett', '13u Glenn'], ru: ['8u Sanders'] },
    { t: ['PG October Breast Cancer Pink Out', 'Five Tool Legends Of The Fall'], champs: ['9u DiSantis', '10u Franz', '11u Johnson', '12u Plsek'], ru: [] },
    { t: ['5 Tool Diamond Harvest', 'PG CTX Regional Games', 'PG Hurricane Harvey Memorial Super Regional NIT'], champs: ['8u Sanders', '11u Beeler'], ru: [], semi: ['14u Glenn'] },
    { t: ['PG Bats Of Fall', 'Five Tool Fall Super NIT'], champs: ['10u Franz'], ru: ['9u DiSantis', '10u Flatt', '12u Rosholm', '13u Beaird', '15u Reynolds'] },
    { t: ['PG Central Texas Full Super Regional NIT', 'Five Tool Fall Ball Bash'], champs: ['9u DiSantis', '11u Sanders'], ru: ['12u Sanders', '13u Beaird'] },
    { t: ['PG Fall CTX Belt Wars', 'Five Tool Youth Leaf Raker Rumble'], champs: ['11u Johnson', '12u Reynolds', '15u Reynolds'], ru: ['9u Harvey', '12u Beeler'] }
  ],
  spring: [
    { t: ['PG Cinco de Mayo'], champs: ['11u Babb', '11u Sanders', '12u Rader'], ru: ['10u Morace', '13u Mader'] },
    { t: ['PG Belt Wars'], champs: ['11u Plsek', '11u Babb', '13u Mader', '14u Kunz'], ru: ['10u Morace'] },
    { t: ['PG Swing Into Spring'], champs: ['8u Harvey', '9u Gerone'], ru: ['9u Kunz', '13u Rader'] },
    { t: ['PG Lone Star State Super Regional NIT'], champs: ['11u Sanders'], ru: [] },
    { t: ['PG Easter One Day'], champs: ['9u Flatt', '12u Mader', '13u Mader'], ru: ['10u Garcia', '12u Rader'] }
  ],

  /* Events on each team's public Five Tool page (date the event started, event, division played). */
  fivetool: {
    '15u-reynolds': [
      ['2026-07-09', 'Five Tool South Texas Summer Shootout', '17U/18U'],
      ['2026-06-09', 'Alex Bregman 15U World Series', '15U'],
      ['2026-05-29', 'Five Tool South Texas Summer Kickoff', '15U'],
      ['2025-10-24', 'Five Tool South Texas Fall Slugfest', '16U'],
      ['2025-10-17', 'Five Tool South Texas Fall Bash', '18U'],
      ['2025-09-26', 'Five Tool South Texas Fall Cap City Classic', '16U']
    ],
    '16u': [
      ['2026-05-29', 'Five Tool South Texas Summer Kickoff', '15U']
    ],
    '17-18u': [
      ['2026-11-07', 'Five Tool South Texas Fall ATX Finale', '18U'],
      ['2026-10-24', 'Five Tool South Texas Fall Slugfest', '18U'],
      ['2026-07-23', 'Five Tool South Texas Austin Summer Slam', '17U/18U'],
      ['2026-07-09', 'Five Tool South Texas Summer Shootout', '17U/18U'],
      ['2026-06-11', 'Five Tool South Texas Cap City Classic', '17U/18U']
    ],
    '18u': [
      ['2026-07-23', 'Five Tool South Texas Austin Summer Slam', '17U/18U'],
      ['2026-07-09', 'Five Tool South Texas Summer Shootout', '17U/18U'],
      ['2026-06-11', 'Five Tool South Texas Cap City Classic', '17U/18U'],
      ['2026-05-29', 'Five Tool South Texas Summer Kickoff', '17U/18U']
    ]
  },

  /* Coaches and staff. Photos for the first two come from the Mustangs Baseball Foundation site. The rest are named by
     the club on its Facebook page; the line under each name is the club's own wording. */
  staff: [
    { id: 'trent', name: 'Trent Reynolds', role: 'Co-owner', photo: 'img/staff/trent.webp',
      lines: ['Co-owner of the Texas Mustangs and president of the Mustangs Baseball Foundation.', 'Head coach of the 15U Reynolds team. Trent is the person to text about tryouts, roster spots and instruction.'],
      quote: 'Texas Mustangs co-owner Trent Reynolds teaches his players, Baseball is for a Season, Character is for a Lifetime.' },
    { id: 'josh', name: 'Josh Sanders', role: 'Co-owner', photo: 'img/staff/josh.webp',
      lines: ['Co-owner of the Texas Mustangs and vice president of the Mustangs Baseball Foundation.', 'Runs the winter clinic with Coach Ryan Rogers.'],
      quote: 'Texas Mustangs Co-Owner Josh Sanders, on how rosters are formed and classification of players.' },
    { id: 'rogers', name: 'Ryan Rogers', role: 'Coach', quote: 'Come get quality infield, outfield and hitting reps this off season run by Coach Josh Sanders & Coach Ryan Rogers with Lake Travis High School Baseball and Mustangs Staff!' },
    { id: 'morace', name: 'Dom Morace', role: 'Coach', quote: 'Mustangs Coach Dom Morace works with 10 & 11U players to improve their baseball IQ.' },
    { id: 'franz', name: 'Otto Franz', role: 'Pitching', quote: 'Former All-American Pitcher Otto Franz shares three key principles to effective pitching.' },
    { id: 'rader', name: 'Kyle Rader', role: 'Coach', quote: 'Former TRPD, LT and Collegiate standout Kyle Rader shares his knowledge of the game and how to excel at every level of baseball.' },
    { id: 'varljen', name: 'Chris Varljen', role: 'Hitting staff', quote: 'Former Collegiate player Chris Varljen joins Mustangs hitting staff. As a former client of Trent Reynolds, Varljen is excited to share his knowledge with Mustang Nation.' }
  ],

  /* Tryouts: the club's Summer '27 HS and Spring '27 Youth flyers, and its tryouts page (updated Nov 30, 2026) */
  tryouts: {
    now: ["Still looking for a team for Spring or Summer '27?", 'We have some room on our select teams at almost every age from 8u to High School. If you missed our tryouts, had a change of mind about your current team, or tried out and feel we missed the appropriate level for your kid, we would love to take a look to see if there is a fit.', 'Should you want to set up a look or get signed up for instruction, please text Trent Reynolds to set up a time: 512-413-4466.'],
    different: 'We are different, so we realized our tryouts need to be different too. For an all encompassing tryout, new players will be able to experience our Mustang Clubhouse and work with our coaches at a field by having a two day format.',
    hsMeasure: 'All new players trying out will be able to get their laser time 60, field velo, exit velocity, and pitching velocity.',
    youthMeasure: 'All new players trying out will be able to get their exit velocity and pitching velocity.',
    fields: [
      ['The Mustang Clubhouse', '4900 Doss Road, Austin, TX 78734'],
      ['Lake Travis Baseball Field and Softball Field', '3324 RR 620 S, Austin, TX 78738'],
      ['Concordia Baseball Field', '11400 Concordia Univ Dr, Austin, TX 78726']
    ],
    hs: [
      ['Fri Nov 13 or Sat Nov 14', 'New players only. Time slots on Sign Up Genius after registering', 'The Mustang Clubhouse'],
      ['Tue Nov 17', 'New and returning players, 7:00 to 9:30 PM', 'Concordia Baseball Field']
    ],
    youth: [
      ['Fri Nov 13 to Sat Nov 14', '7U to 14U new players, time on sign up', 'The Mustang Clubhouse'],
      ['Sun Nov 15', '8U, 5:00 to 7:00 PM', 'Lake Travis Baseball Field'],
      ['Mon Nov 16', '9U, 5:30 to 7:30 PM. 10U, 7:30 to 9:30 PM', 'Lake Travis Softball Field'],
      ['Wed Nov 18', '13U, 6:00 to 8:00 PM. 14U, 8:00 to 10:00 PM', 'Concordia Baseball Field'],
      ['Thu Nov 19', '11U, 5:30 to 7:30 PM. 12U, 7:30 to 9:30 PM', 'Lake Travis Baseball Field']
    ],
    trips: [['12U teams', 'Cooperstown Dreams Park'], ['11U, 13U and 14U teams', 'To be announced']]
  },

  /* Mustangs Baseball Foundation: texasmustangsbaseballclub.org */
  foundation: {
    name: 'Texas Mustangs Baseball Foundation',
    head: 'Every Kid Deserves a Swing',
    mission: 'The Texas Mustangs Baseball Foundation is a 501(c)(3) nonprofit dedicated to shaping character and empowering youth through baseball, service, and fellowship. Through scholarships, equipment, and financial support, we remove barriers so every player can compete, learn, and grow, on and off the field.',
    who: [
      'The Texas Mustangs Baseball Foundation is proud to carry forward a mission that is bigger than the game itself. We believe baseball is a powerful tool for shaping character, building community, and opening doors for young athletes. That is why we provide uniforms, equipment, training, travel, and tournament support for players who might otherwise miss out on the opportunity to play at a competitive level.',
      "Each year, the Mustangs have awarded the equivalent of $22,000 to $40,000 in scholarships, ensuring that financial limitations never stand in the way of a player's growth. With the establishment of our 501(c)(3) foundation, we have created a formal pathway for fundraising, scholarship allocation, and community partnerships that extend our reach even further."
    ],
    values: [
      ['Service', "We host food and clothing drives, partner with local schools to provide for students in need; partner with Dell Children's to provide Activity Kits for patients; write cards for Meals on Wheels recipients, volunteer time at the RBI Austin Clinics, Central Texas Food Bank, Salvation Army & Brown Santa."],
      ['Character', 'Developing character is key to our process and the most valuable service we provide. Inside our teams, we teach players how to treat everybody with respect. We also teach them that nothing is given to you in life, and you have to earn your time and opportunities.'],
      ['Fundamentals', 'Teaching the fundamentals of baseball is what we provide for every player. This is true from our hitting instruction that builds a professional swing, to our focus on pitching and fielding mechanics, to our catching preparation. Beyond that, we place a high focus on Baseball IQ.'],
      ['Accountability', 'Players are asked to track their work outside of regular practice. As players get older, we require them to manage their emails properly, respond to text messages, and communicate availability to coaches. We require players to have conversations with their coach directly as to their current progress and playing time.']
    ],
    board: [
      { name: 'Trent Reynolds', role: 'President', photo: 'img/staff/trent.webp' },
      { name: 'Josh Sanders', role: 'Vice President', photo: 'img/staff/josh.webp' },
      { name: 'Katy Reynolds', role: 'Treasurer', photo: 'img/staff/katy.webp' },
      { name: 'Jerretta Baugher', role: 'Secretary', photo: 'img/staff/jerretta.webp' }
    ],
    events: [
      ['Got Your Back', '9/18/25', 'Donation of school and personal supplies to Maplewood and Lake Travis Elementary Schools'],
      ['Costume and Coat Drive', '11/1 to 11/6, 2025', 'Halloween costume and coat donation benefiting Kostumes for Kids'],
      ['Candy swap drop', '11/1/25', 'Halloween candy donation to local Veterans'],
      ['Food Drive', '11/1 to 11/7, 2025', 'Food donation to a local food bank'],
      ["Home Runs & Hold 'Em", '11/8/25', 'Raise funds for the scholarship fund']
    ],
    donate: 'https://givebutter.com/texas-mustangs-baseball-foundation-2026',
    site: 'https://www.texasmustangsbaseballclub.org/',
    email: 'Foundation@texasmustangsbaseball.com',
    charity: '33-3293660'
  },

  /* News: every item is the club's own post or page. `when` is as exact as the source shows. */
  news: [
    { id: 'rosters', when: 'December 2, 2026', title: 'How Mustangs rosters are formed', photo: 'img/photos/hs-blue.webp', pos: '50% 30%', src: 'Facebook',
      text: ['Texas Mustangs Co-Owner Josh Sanders, on how rosters are formed and classification of players. Limited roster spots still available for all age groups. Contact Trent Reynolds 512-413-4466 for individual tryout.'], link: ['tryouts.html', 'Set up a tryout'] },
    { id: 'winter-clinic', when: 'Winter 2026', title: 'Spots available for the first Winter Clinic of the season', photo: 'img/photos/club-turf.webp', pos: '50% 40%', src: 'Facebook',
      text: ['Spots available for our 1st Winter Clinic of the season!', 'Come get quality infield, outfield and hitting reps this off season run by Coach Josh Sanders & Coach Ryan Rogers with Lake Travis High School Baseball and Mustangs Staff! Will be a high energy and fun environment, filled with plenty of reps to learn and stay fresh.'], link: ['contact.html', 'Ask about clinics'] },
    { id: 'record-teams', when: 'Fall 2026', title: 'A record number of teams next spring', photo: 'img/photos/red-youth.webp', pos: '50% 30%', src: 'Facebook',
      text: ['Texas Mustangs will field a record number of teams next spring.'], link: ['teams.html', 'See the teams'] },
    { id: 'veterans-day', when: 'Fall 2026', title: "Four Mustangs teams win on Veteran's Day Classic weekend", photo: 'img/photos/pg-champs-night.webp', pos: '50% 35%', src: 'Facebook',
      text: ["At the PG Veteran's Day Classic and the Five Tool Youth Club Championships, 12u Plsek, 12u Kellett, 13u Glenn and 14u Cervantes all finished as champions. 8u Bauer, 11u Johnson and 15u Reynolds were runner-ups."], link: ['results.html', 'All results'] },
    { id: 'still-looking', when: 'November 30, 2026', title: "Still looking for a team for Spring or Summer '27?", photo: 'img/photos/hs-team.webp', pos: '50% 20%', src: 'Club site',
      text: ['We have some room on our select teams at almost every age from 8u to High School. If you missed our tryouts, had a change of mind about your current team, or tried out and feel we missed the appropriate level for your kid, we would love to take a look to see if there is a fit.'], link: ['tryouts.html', 'Tryouts'] },
    { id: 'varljen', when: 'Fall 2026', title: 'Chris Varljen joins the Mustangs hitting staff', src: 'Facebook',
      text: ['Former Collegiate player Chris Varljen joins Mustangs hitting staff. As a former client of Trent Reynolds, Varljen is excited to share his knowledge with Mustang Nation.'], link: ['coaches.html', 'Meet the coaches'] },
    { id: 'extra-work', when: 'Fall 2026', title: 'Extra instruction after field practice', photo: 'img/photos/club-cages-coach.webp', pos: '50% 40%', src: 'Facebook',
      text: ['Texas Mustangs offer extra instruction for catchers, pitchers and hitters after field practice.'] },
    { id: 'vegas', when: 'Spring 2026', title: '10U Sanders at the Perfect Game Super NIT in Las Vegas', src: 'Facebook',
      text: ['Mustangs 10U Sanders took on the Perfect Game Super NIT in Las Vegas and delivered a strong performance: 4-0 in pool play (5-1 overall), the #2 seed in the top bracket, and a run to the semifinals before a 7-6 heartbreaker against the #7 team in the nation.', 'This is what it looks like when development meets competition.'] },
    { id: 'cooperstown', when: 'May 2026', title: 'Cooperstown this month, Omaha in June', photo: 'img/photos/rings-team.webp', pos: '50% 35%', src: 'Facebook',
      text: ["We're going to Cooperstown late this month and Omaha in June! Any help to our players getting there by donating at the links in our bio are much appreciated!"], link: ['foundation.html', 'The foundation'] }
  ],

  /* Photos: w/h are the saved file sizes. All from the club's site, the foundation site or the club's Facebook page. */
  photos: [
    { src: 'img/photos/hs-team.webp', w: 1600, h: 1067, cap: 'High school Mustangs' },
    { src: 'img/photos/red-youth.webp', w: 1600, h: 1243, cap: 'Mustangs in red' },
    { src: 'img/photos/pg-champs-night.webp', w: 1600, h: 1200, cap: 'Perfect Game tournament champions' },
    { src: 'img/photos/blue-team.webp', w: 1600, h: 1067, cap: 'Mustangs in blue' },
    { src: 'img/photos/rings-hands.webp', w: 1152, h: 1152, cap: 'Championship rings' },
    { src: 'img/photos/super-regional.webp', w: 1600, h: 1511, cap: 'Super Regional finalists, Houston' },
    { src: 'img/photos/youth-blue.webp', w: 1600, h: 1067, cap: 'Mustangs and their coaches' },
    { src: 'img/photos/pg-champs-green.webp', w: 1600, h: 1066, cap: 'Perfect Game tournament champions' },
    { src: 'img/photos/at-bat.webp', w: 934, h: 1400, cap: 'On deck' },
    { src: 'img/photos/pg-champs-banner.webp', w: 1600, h: 1200, cap: 'Perfect Game tournament champions' },
    { src: 'img/photos/rings-team.webp', w: 1152, h: 1152, cap: 'Rings for the whole team' },
    { src: 'img/photos/champs-teal.webp', w: 1600, h: 1365, cap: 'Tournament champions' },
    { src: 'img/photos/night-team.webp', w: 1600, h: 1200, cap: 'A late night win' },
    { src: 'img/photos/red-team-coaches.webp', w: 1400, h: 1400, cap: 'Mustangs and their coaches' },
    { src: 'img/photos/pg-champs-dirt.webp', w: 1600, h: 1200, cap: 'Perfect Game tournament champions' },
    { src: 'img/photos/pg-champs-blue.webp', w: 1400, h: 1400, cap: 'Perfect Game tournament champions' },
    { src: 'img/photos/hs-blue.webp', w: 766, h: 513, cap: 'High school Mustangs' },
    { src: 'img/photos/club-cage.webp', w: 1400, h: 1400, cap: 'Cage work' },
    { src: 'img/photos/club-hittrax.webp', w: 977, h: 977, cap: 'HitTrax home run challenge' },
    { src: 'img/photos/club-turf.webp', w: 810, h: 811, cap: 'Indoor reps' },
    { src: 'img/photos/club-players.webp', w: 1400, h: 1400, cap: 'Mustangs indoors' },
    { src: 'img/photos/club-classroom.webp', w: 878, h: 878, cap: 'Classroom session' },
    { src: 'img/photos/service-bags.webp', w: 1079, h: 1350, cap: 'Packing bags for a service project' },
    { src: 'img/photos/service-cards.webp', w: 1079, h: 1080, cap: 'Making cards for a service project' },
    { src: 'img/photos/parent-meeting.webp', w: 1400, h: 1400, cap: 'Mustangs families together' }
  ],

  /* REAL: each high school team's roster as listed on its public Five Tool team page (fivetool.org/teams, read Dec 4 2026).
     Only number, name, grad year and position are carried over. Format: [number, name, grad year, position, second position] */
  rosters: {
    '15u-kunz': [['0', 'Liam Foster', '2030', 'C', 'SS'], ['2', 'Jack Riske', '2030', '2B', 'OF'], ['4', 'Ethan Fulmer', '2030', '2B', 'SS'], ['7', 'Pierce Abernethy', '2030', 'RHP', '1B'], ['8', 'Joshua Reza', '2031', 'C', 'RHP'], ['10', 'Parker Berry', '2030', '3B', 'RHP'], ['12', 'Connelly Rue', '2030', 'RHP', 'OF'], ['17', 'Joey Levin', '2030', 'RHP', 'OF'], ['22', 'Beau Taylor', '2030', '1B', 'RHP'], ['28', 'Hugo Tsai', '2030', 'LHP', 'OF'], ['33', 'Trey Kempler', '2030', '2B', 'OF'], ['35', 'Dean Knaus', '2030', '3B', 'RHP'], ['42', 'William Dempsey', '2030', 'RHP', '3B']],
    '15u-reynolds-2030': [['4', 'Clay Durham', '2030', 'C', 'CF'], ['6', 'Caleb Beaird', '2030', 'SS', 'RHP'], ['7', 'Carson Carroll', '2030', '1B', 'RHP'], ['8', 'Joshua Reza', '2031', 'C', 'RHP'], ['8', 'William Saltsman', '2030', 'OF', 'RHP'], ['9', 'Will Faust', '2030', 'UTL', 'RHP'], ['11', 'Lachlan Crump', '2030', 'C', '1B'], ['12', 'Connelly Rue', '2030', 'RHP', 'OF'], ['18', 'Owen East', '2030', '1B', 'LHP'], ['19', 'Mason Oh', '2030', '3B', 'RHP'], ['22', 'Colt Walker', '2030', 'SS', 'RHP'], ['24', 'Ashton Adams', '2030', 'OF', 'LHP'], ['27', 'Kaiden Rogalewski', '2031', '1B', 'RHP'], ['33', 'Colin Christensen', '', '', ''], ['35', 'Max Reynolds', '2032', 'C', 'SS'], ['37', 'Grant Freeborg', '2029', '3B', '1B'], ['42', 'Jacob Dart', '', '', ''], ['43', 'Grayson Adams', '2030', 'CF', '2B'], ['96', 'Noah Scesa', '2029', 'RHP', 'SS']],
    '15u-reynolds': [['1', 'Wyatt Loomer', '2029', 'MIF', 'C'], ['3', 'Rylan Lonon', '2029', 'SS', 'RHP'], ['4', 'Kingston Castilleja', '2029', 'MIF', 'UTL'], ['5', 'Lucas Ritts', '2029', 'OF', 'RHP'], ['9', 'Carter Sult', '2029', '3B', 'RHP'], ['11', 'Zach Looper', '2029', 'C', 'CF'], ['14', 'Bowman Seals', '2029', 'C', 'CF'], ['15', 'Luke Bauer', '2029', 'C', '1B'], ['21', 'Alex Lokken', '2029', 'UTL', 'RHP'], ['25', 'Brayden Ribble', '2029', 'SS', 'RHP'], ['27', 'Cooper Carroll', '2029', 'RHP', '1B'], ['30', 'Cameron Hartley', '2029', 'RHP', '3B'], ['37', 'Grant Freeborg', '2029', '3B', '1B'], ['65', 'Christian Choe', '2030', 'SS', '3B'], ['67', 'Christian Parks', '2030', '3B', 'RHP'], ['76', 'Roman Martinez', '2029', 'RHP', 'UTL'], ['86', 'Mason Lecas', '2029', 'LHP', 'OF'], ['96', 'Noah Scesa', '2029', 'RHP', 'SS']],
    '16u': [['2', 'Evan Hauser', '2029', 'OF', 'RHP'], ['6', 'Caleb Beaird', '2030', 'SS', 'RHP'], ['7', 'Gabriel Galarza', '2029', 'OF', 'LHP'], ['7', 'Carson Carroll', '2030', '1B', 'RHP'], ['8', 'William Saltsman', '2030', 'OF', 'RHP'], ['9', 'Will Faust', '2030', 'UTL', 'RHP'], ['11', 'Lachlan Crump', '2030', 'C', '1B'], ['14', 'Cash Carroll', '2030', 'CF', '2B'], ['18', 'Owen East', '2030', '1B', 'LHP'], ['18', 'Teak Head', '2029', 'C', '2B'], ['18', 'Jude Sansoucy', '2029', 'C', 'OF'], ['22', 'Ashton McCrohan', '2029', 'SS', '3B'], ['22', 'Colt Walker', '2030', 'SS', 'RHP'], ['23', 'Jude Benbrook', '2030', '3B', 'SS'], ['24', 'Ashton Adams', '2030', 'OF', 'LHP'], ['37', 'Grant Freeborg', '2029', '3B', '1B'], ['43', 'Grayson Adams', '2030', 'CF', '2B'], ['68', 'Carter Pedersen', '2030', '1B', '3B'], ['99', 'Cooper Reavis', '2029', '1B', '3B']],
    '16u-mader': [['2', 'Evan Hauser', '2029', 'OF', 'RHP'], ['3', 'Matthew Shields', '2029', '1B', 'OF'], ['7', 'Gabriel Galarza', '2029', 'OF', 'LHP'], ['11', 'Chase McWhorter', '2029', '1B', 'OF'], ['13', 'Hudson Schlegel', '2028', '3B', 'RHP'], ['15', 'Luke Bauer', '2029', 'C', '1B'], ['17', 'Paxton Dominy', '2029', 'SS', '2B'], ['18', 'Teak Head', '2029', 'C', '2B'], ['22', 'Ashton McCrohan', '2029', 'SS', '3B'], ['23', 'Aidan Galles', '2029', 'SS', '2B'], ['27', 'Miles Brown', '2029', 'RHP', 'OF'], ['33', 'Carlton Smith', '2029', 'CF', 'LF'], ['34', 'Carson Woodcock', '2029', '2B', 'SS'], ['37', 'Grant Freeborg', '2029', '3B', '1B'], ['44', 'Cooper Burns', '2029', '3B', 'RHP'], ['45', 'Elliott Lucke', '2028', 'RHP', '1B']],
    '17-18u': [['1', 'Judd Brown', '2028', 'OF', ''], ['1', 'Anthony Longmire', '2027', 'SS', 'CF'], ['7', 'Wesley Mantelli', '2028', 'C', 'OF'], ['8', 'Austin Ellis', '2027', 'RHP', '1B'], ['9', 'Carter Sult', '2029', '3B', 'RHP'], ['13', 'Knox Frazier', '2027', 'SS', '3B'], ['16', 'Maclain Brown', '2028', 'C', 'UTL'], ['17', 'Matthew Jordan', '2028', 'OF', 'RHP'], ['17', 'Paxton Dominy', '2029', 'SS', '2B'], ['21', 'William Minto', '2027', '1B', 'RHP'], ['21', 'Cooper Chitsey', '2027', 'OF', 'LHP'], ['23', 'Aidan Galles', '2029', 'SS', '2B'], ['35', 'Spencer Kenney', '2027', 'OF', '1B'], ['45', 'Elliott Lucke', '2028', 'RHP', '1B'], ['67', 'Ethan Scesa', '2027', 'C', 'RHP'], ['68', 'Joseph Spence', '2029', '1B', 'CF']],
    '18u': [['1', 'Nico Benavides', '2028', 'CF', 'OF'], ['4', 'Braxton Blair', '2027', 'RHP', 'SS'], ['5', 'Austin Andrews', '2027', '2B', ''], ['6', 'Caleb Beaird', '2030', 'SS', 'RHP'], ['8', 'Austin Ellis', '2027', 'RHP', '1B'], ['10', 'Jaydence Mitchell', '2028', 'CF', 'SS'], ['12', 'Wade Dillard', '2027', '3B', 'C'], ['12', 'Andrew Silvertooth', '2028', '1B', 'RHP'], ['13', 'Knox Frazier', '2027', 'SS', '3B'], ['16', 'Maclain Brown', '2028', 'C', 'UTL'], ['17', 'Matthew Jordan', '2028', 'OF', 'RHP'], ['22', 'Colt Walker', '2030', 'SS', 'RHP'], ['33', 'Alexavier Miranda', '2027', 'RHP', '1B'], ['35', 'Spencer Kenney', '2027', 'OF', '1B'], ['67', 'Anderson Liscum', '2028', '1B', 'LHP'], ['73', 'Diego Canadell', '2028', '2B', '3B'], ['99', 'Bennett Ungaro', '2027', '2B', 'RHP']]
  },
  /* SAMPLE: made up, to show how the college board works. Labelled Sample on the page. */
  sample: {
    commit: { name: 'Sample Player', college: 'Sample University', grad: '2027', pos: 'RHP' }
  }
};
