/* Nassau Gnats sample site: content, read from the club's own pages on Dec 24, 2026.
   Players are 14U or younger: first name and last initial only, everywhere. */
window.G = {
  // nassaubaseballclub.com header and /contact-us/
  club: {
    name: 'Nassau Baseball Club', nick: 'Gnats', town: 'Yulee, Florida',
    contact: 'Justin Harwell', phone: '(904) 583-9259', tel: '+19045839259',
    email: 'hello@nassaubaseballclub.com',
    fb: 'https://www.facebook.com/nassaubaseball', ig: 'https://www.instagram.com/nassaubaseball/'
  },

  /* Last season: rosters and head coaches from the club's Spring 2026 roster cards.
     12U and 14U are headed "Spring/Summer 2026" there.
     page: has its own page. pic: a photo of that same spring team. res: buzz items shown on the team page. */
  teams: [
    { id: '8u', name: '8U', age: 8, coach: 'John Lang', 
      roster: ['Clifton F', 'David T', 'Dawsyn G', 'Emma T', 'Harrison M', 'Hudson T', 'Hunter H', 'Julian M', 'Kasyn L', 'Landon D', 'Luke P', 'Seth P'],
      page: 1, res: ['8u-first'], say: 'First tournament played, September 2026.' },
    { id: '9u', name: '9U', age: 9, coach: 'Adam Poff', 
      roster: ['Beau B', 'Caleb G', 'Camden S', 'Easton D', 'Grayson P', 'Griffin L', 'John C', 'Lucas H', 'Rhett A', 'Rhett D', 'William L'] },
    { id: '10u', name: '10U', age: 10, coach: 'Treye Wade', 
      roster: ['Bennett J', 'Brenson T', 'Connor D', 'Davis C', 'Davis P', 'Layne W', 'Leo G', 'Mason F', 'Rhett F', 'Ty H', 'William W'],
      page: 1, pic: '10u-jackie-robinson-2026', res: ['10u-vero'], say: 'Champions at the Jackie Robinson complex, May 2026.' },
    { id: '11u', name: '11U', age: 11, coach: 'Ty Brown', 
      roster: ['Copeland P', 'Dierks H', 'Easton Z', 'Eli S', 'Lochlan J', 'Mikey P', 'Nicolas H', 'Ripkin B', 'Rylan W', 'Thomas D', 'Wesley W'] },
    { id: '12u', name: '12U', age: 12, coach: 'Justin Barnes', summer: 1,
      roster: ['Downy C', 'Easton H', 'Garrison G', 'Huck C', 'Lane C', 'Myles N', 'Nolan F', 'Nolan W', 'Parker B', 'Rocco M', 'Ryder G'],
      page: 1, res: ['12u-river', 'rosters'], say: 'Cooperstown is next. The spring 2027 roster is posted.' },
    { id: '13u-jewell', name: '13U Jewell', age: 13, coach: 'Jonathan Jewell', 
      roster: ['Brooks J', 'Brooks S', 'George M', 'Heath H', 'Jackson B', 'Landry F', 'Landyn S', 'Lawson J', 'Logan P', 'Nolan L', 'Ridge S'] },
    { id: '13u-evatt', name: '13U Evatt', age: 13, coach: 'Anthony Evatt', 
      roster: ['Ben G', 'Brayden W', 'Cody V', 'Grant W', 'Hayden J', 'Jonny P', 'Kason H', 'Levi F', 'Nixon W', 'Will P', 'Xavier H'] },
    { id: '14u', name: '14U', age: 14, coach: 'Josh Cassidy', summer: 1,
      roster: ['Austin C', 'Brody D', 'Cory H', 'Crosby K', 'Isaac V', 'Jackson P', 'Jake K', 'Jakob F', 'Jensen G', 'Joseph C', 'Parker G', 'River S', 'Robbie O'],
      page: 1, pic: '14u-coastal-2026', res: ['14u-coastal'], say: 'Five games, five wins, one Coastal World Series. June 2026.' }
  ],

  /* The club's tryouts page (last changed Nov 15, 2026) */
  tryouts: {
    rule: 'League age is how old the player is on April 30, 2027.',
    byAge: {
      7: { s: 'December 4 and 9, 5:30 pm', at: 'ysc', w: 'Open workouts November 24 and December 1' },
      8: { s: 'December 4 and 9, 5:30 pm', at: 'ysc', w: 'Open workouts November 24 and December 1' },
      9: { s: 'December 9, 5:30 pm', at: 'ysc', w: 'Open workout November 24' },
      10: { s: 'December 9, 5:30 pm', at: 'ysc', w: 'Open workout November 24' },
      11: { none: true }, 12: { none: true }, 13: { tba: true }, 14: { tba: true }
    },
    why: [
      'We develop leaders on and off the field.',
      'We place a strong emphasis on mental fortitude, while teaching advanced baseball fundamentals and mechanics.',
      'Experienced and passionate coaches.',
      'Off the field team building activities.',
      'Fundraising opportunities for low cost play.',
      'Our goal is to always be improving while always having FUN!'
    ]
  },

  /* The club's fields and calendar pages, and the camp flyer */
  fields: {
    trib: { n: 'Tributary Park', a: '75375 Edwards Rd, Yulee', t: "The club's main fields." },
    ysc: { n: 'Yulee Sports Complex', a: '86142 Goodbread Rd, Yulee', t: 'Spring 2027 tryouts were held here.' }
  },

  /* The club's Facebook posts on the dates given, except where noted */
  buzz: [
    { k: 'rosters', d: 'December 22, 2026', y: 2026, ages: [12], t: 'Spring 2027 rosters are out', p: 'The club posted its spring rosters, including the 12U team headed for Cooperstown.', img: '12u-game-balls-2026' },
    { k: '12u-river', d: 'December 5, 2026', y: 2026, ages: [12], tag: 'Finalists', t: '12U plays for the River City Rumble title', p: '12U reached the final of the NFB River City Rumble and brought home the finalist banner.', img: '12u-river-city-2026' },
    { k: 'joiner-ropes', d: 'November 15, 2026', y: 2026, ages: [14], tag: 'Champions', t: '14U Joiner wins the Frozen Ropes', p: 'First place at the USSSA North Florida Frozen Ropes. 14U Joiner is a fall 2026 team, and that made it back to back titles to finish the fall.' },
    { k: 'joiner-premier', d: 'November 8, 2026', y: 2026, ages: [14], tag: 'Champions', t: '14U Joiner wins the Fall Florida Premier', p: 'Champions of the Perfect Game Fall Florida Premier Championship.' },
    { k: 'rings', d: 'October 2, 2026', y: 2026, ages: [], tag: 'Rings', t: 'Two teams, two trophies, a lot of rings', p: 'Two of the younger Gnats teams posed with their trophies and pointed their new rings at the camera.', img: 'rings-turf-2026', img2: 'rings-dirt-2026' },
    { k: '8u-first', d: 'September 15, 2026', y: 2026, ages: [8], t: 'First tournament for 8U', p: '8U played its first tournament, then lined up at the fence with its coaches.', img: '8u-september-2026' },
    { k: '14u-coastal', d: 'June 28, 2026', y: 2026, ages: [14], tag: 'Champions', t: '14U goes 5-0 at the Coastal World Series', p: 'Champions of the Southern Sports Promotions Coastal World Series.', img: '14u-coastal-2026' },
    { k: '10u-vero', d: 'May 25, 2026', y: 2026, ages: [10], tag: 'Champions', t: '10U wins at the Jackie Robinson complex', p: 'Champions of the MLB Jackie Robinson Memorial Day Invitational in Vero Beach.', img: '10u-jackie-robinson-2026' },
    // the club's 2026 golf flyer
    { k: 'golf', d: 'February 28, 2026', y: 2026, ages: [12], t: 'Third golf tournament', p: 'The 12U Cooperstown team hosted the 3rd annual golf tournament at Trident Lakes Golf Club.', link: ['golf.html', 'About the golf day'] },
    // the club's 2025 team pages, banner text read off the photos
    { k: '11u-2025', d: '2025', y: 2025, ages: [11], tag: 'Champions', t: '11U wins the USSSA First Coast Cup', p: 'The 2025 11U team with the banner, the cup and the rings.', img: '11u-first-coast-2025' },
    { k: '12u-2025', d: '2025', y: 2025, ages: [12], tag: 'Finalists', t: '12U plays for the Shipyard Park title', p: 'Finalists at Shipyard Park.', img: '12u-shipyard-2025' }
  ],

  /* key: [caption, width, height] */
  photos: {
    '14u-coastal-2026': ['14U, Coastal World Series champions, June 28, 2026', 942, 474],
    'rings-2023': ['Rings, fall 2023', 1286, 1081],
    '12u-game-balls-2026': ['12U with game balls, December 2026', 1072, 834],
    '10u-jackie-robinson-2026': ['10U, champions at the Jackie Robinson complex in Vero Beach, May 25, 2026', 942, 477],
    'rings-turf-2026': ['Rings and a trophy, posted October 2, 2026', 714, 580],
    '11u-first-coast-2025': ['11U, USSSA First Coast Cup champions, 2025', 1400, 997],
    '12u-river-city-2026': ['12U, River City Rumble finalists, December 5, 2026', 942, 479],
    '8u-september-2026': ['8U after its first tournament, September 2026', 1194, 720],
    'rings-dirt-2026': ['Rings and a trophy, posted October 2, 2026', 676, 560],
    '9u-trophy-2025': ['9U with the trophy, 2025', 1080, 891],
    '13u-trophy-2025': ['13U with the trophy, 2025', 1004, 746],
    'green-2023': ['Tournament day, November 2023', 1400, 1188],
    '12u-shipyard-2025': ['12U, Shipyard Park finalists, 2025', 1400, 953],
    'rings-night-2023': ['Rings under the lights, fall 2023', 1300, 1095],
    'trophy-2022': ['Runner up, Happy Easter World Qualifier, 2022', 1400, 840]
  },
  rings: ['rings-2023', 'rings-turf-2026', '11u-first-coast-2025', 'rings-dirt-2026', 'rings-night-2023'],

  /* The club's 2026 sponsor levels */
  levels: [
    { id: 'single', n: 'Single', price: 250, perks: ['Thank you letter and certificate', 'Listed on the club website', 'Featured on club social media', 'Name listed on the team tournament banner'] },
    { id: 'double', n: 'Double', price: 500, perks: ['Thank you letter and certificate', 'Listed on the club website', 'Featured on club social media', 'Logo on the team tournament banner'] },
    { id: 'triple', n: 'Triple', price: 750, perks: ['Thank you letter and certificate', 'Name and logo on the club website', 'Featured on club social media', 'Team sponsor plaque', 'Logo large on the team tournament banner'] },
    { id: 'homerun', n: 'Home Run', price: 1000, perks: ['Thank you letter and certificate', 'Name and logo on the club website, with a link', 'Featured on club social media', 'Team sponsor plaque', 'Logo on all 8 team tournament banners'] }
  ],

  /* The club's 2025 camp flyer (posted Oct 9, 2025) */
  camp: { price: 75, ages: '5 to 11', days:'November 28 and 29', time: '9 am to 12 pm' },

  /* The club's 2026 golf flyer and entry form */
  golf: [
    { id: 'single', n: 'Single golfer', price: 125 },
    { id: 'four', n: 'Foursome', price: 500 },
    { id: 'fourhole', n: 'Foursome with a hole sponsor', price: 600 },
    { id: 'hole', n: 'Hole sponsor', price: 100 }
  ],

  /* What the visitor finds out each time the swatter misses. All from the buzz list above. */
  whiffs: [
    '14U went 5-0 and won the Coastal World Series in June.',
    '10U won the Memorial Day tournament at the Jackie Robinson complex.',
    '14U Joiner won two titles in a row in November.',
    '12U played for the River City Rumble title in December.',
    'Two young Gnats teams showed off new rings in October.',
    '11U won the USSSA First Coast Cup in 2025.'
  ],

  /* One true thing per page, shown when the swatter misses in a page head. Same sources as the page. */
  facts: {
    teams: '91 players were on the spring 2026 rosters.',
    tryouts: 'Open workouts came first, on November 24.',
    buzz: '14U Joiner won two titles in a row in November.',
    camp: 'The 2025 flyer had a turkey in sunglasses on it.',
    sponsors: 'A home run gets you on all 8 team banners.',
    golf: 'There was a prize for the longest drive.',
    photos: 'One of these trophies is from the Happy Easter World Qualifier.',
    about: 'The club would love a team for every youth age group.',
    contact: 'Both fields are in Yulee.',
    '8u': 'The first tournament was in September.',
    '10u': 'The 10U title came at a Memorial Day tournament.',
    '12u': '12U played for a title on December 5.',
    '14u': '14U went 5-0 in June.',
    '404': 'The page moved too.'
  }
};
