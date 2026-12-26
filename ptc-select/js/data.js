/* PTC Select Basketball. Real facts only, every block names its source (all read Dec 25, 2026).
   B = https://www.ptcselectbasketball.com/teams/default.asp?u=PTCSELECTFALLBASKETB&s=basketball */
window.PTC = {
  club: {
    name: 'Peachtree City Select Basketball', short: 'PTC Select',           // home page, crest, flyer
    town: 'Peachtree City, Georgia',
    range: '4th to 11th grade',                                             // B&p=custom&pagename=2027+Travel+Basketball++Info
    person: 'Laforrest Leake', role: 'Director of Operations',              // B&p=coaches
    phone: '704-712-1571', email: 'ptcselectbasketball@gmail.com'           // B&p=custom&pagename=Contact+
  },

  // The 100 miles of cart path under the headline on the home page:
  // https://exploregeorgia.org/peachtree-city/outdoors-nature/trails-tours/golf-cart-paths-through-peachtree-city

  // B&p=custom&pagename=2027+Travel+Basketball++Info. The time is printed only on the club's flyer (home page picture).
  tryout: {
    day: 'January 10', year: 2027, time: '7:00 to 8:45 PM', who: '6th, 7th and 8th grade girls',
    place: 'The Bridge Community Center', street: '225 Willowbend Rd, Peachtree City, GA 30269', map: 'https://maps.apple.com/?q=The+Bridge+Community+Center&amp;address=225+Willowbend+Rd,+Peachtree+City,+GA+30269',
    cost: 'Free', rule: 'Register before you come. There is no sign up at the door.'
  },

  // Same page: cost estimate, what it covers, and the two seasons.
  season: {
    cost: '$925 to $1,400', covers: ['Uniform package', 'Practices', 'Five tournaments, guaranteed'],
    local: 'February to Memorial Day weekend',
    puma: 'February to August, June off'
  },

  /* The seats, front to back. Names and graduation years: B&p=teams.
     Tryout dates: 2027 Travel Basketball Info page. 7th grade Puma (class of 2032), November 8, 2026: the Facebook page. */
  seats: [
    { id: '5-girls',  big: '5th',  small: ['girls'],         name: '5th grade girls',       plate: '2034', tryout: 'ask' },
    { id: '5-boys',   big: '5th',  small: ['boys'],          name: '5th grade boys',        plate: '2034', tryout: 'dec20' },
    { id: '6-girls',  big: '6th',  small: ['girls'],         name: '6th grade girls',       plate: '2033', tryout: 'jan10', page: 'team-6th-grade-girls.html' },
    { id: '6-boys',   big: '6th',  small: ['boys'],          name: '6th grade boys',        plate: '2033', tryout: 'dec20' },
    { id: '7-girls',  big: '7th',  small: ['girls'],         name: '7th grade girls',       plate: '2032', tryout: 'jan10', page: 'team-7th-grade-girls.html' },
    { id: '7-boys',   big: '7th',  small: ['boys'],          name: '7th grade boys',        plate: '2032', tryout: 'dec20', page: 'team-7th-grade-boys.html' },
    { id: '7-puma',   big: '7th',  small: ['boys', 'Puma'],  name: '7th grade boys, Puma', ask: '7th boys Puma',  plate: '2032', tryout: 'nov8',  puma: true },
    { id: '8-girls',  big: '8th',  small: ['girls'],         name: '8th grade girls',       plate: '2031', tryout: 'jan10', page: 'team-8th-grade-girls.html' },
    { id: '8-boys',   big: '8th',  small: ['boys'],          name: '8th grade boys',        plate: '2031', tryout: 'dec13' },
    { id: '9-girls',  big: '9th',  small: ['girls'],         name: '9th grade girls',       plate: '2030', tryout: 'ask', page: 'team-9th-grade-girls.html' },
    { id: '9-boys',   big: '9th',  small: ['boys'],          name: '9th grade boys',        plate: '2030', tryout: 'dec13' },
    { id: '9-puma',   big: '9th',  small: ['boys', 'Puma'],  name: '9th grade boys, Puma', ask: '9th boys Puma',  plate: '2030', tryout: 'dec13', puma: true },
    { id: '10-puma',  big: '10th', small: ['boys', 'Puma'],  name: '10th grade boys, Puma', ask: '10th boys Puma', plate: '2029', tryout: 'ask',   puma: true, page: 'team-10th-grade-boys-puma.html' },
    { id: 'hs-girls', lines: ['High school', 'girls'], name: 'High school girls', plate: 'HS', tryout: 'ask', page: 'team-high-school-girls.html' }
  ],

  /* The weekend on the home page. Club's own Facebook post, March 29, 2026 (page id 100089406998071):
     champions 9th grade boys, 8th grade girls, 7th grade girls, 6th grade boys; 5th/6th grade girls 2nd place.
     The photo is the 7th grade girls from that post. Grades are the spring 2026 grades.
     Then the drawing on the back of the cart, and the picture it opens. */
  weekend: { when: 'March 2026', results: [
    ['9th', 'boys', 'Champions', 'ring', 'boys-9-puma-rings-2026'], ['8th', 'girls', 'Champions', 'cup', 'girls-8-champions-2026'], ['7th', 'girls', 'Champions', 'tall', 'girls-7-champions-2026'], ['6th', 'boys', 'Champions', 'ring2', 'boys-6-rings-2026'], ['5th, 6th', 'girls', 'Second place']
  ] },

  /* Local or Puma. 2027 Travel Basketball Info page: the two seasons. "Puma Circuit" is the club's own name for it (same page and flyer). */
  kinds: {
    local: 'Local teams start practice in February and play through Memorial Day weekend.',
    puma: 'Puma teams play in the Puma Circuit, February to August, with all of June off.'
  },

  /* The pictures. Grades are the grade they were in that year.
     FB = the club's own Facebook page (id 100089406998071), date of the post. SITE = home page of the club's website, the caption above the picture. */
  photos: {
    'girls-8-9-march-madness-2026': { w: 1471, h: 806, team: '8th and 9th grade girls', what: 'March Madness champions', when: 'March 2026', where: 'Shiloh High School, Snellville', said: 'First tournament of the season. First championship of the season.', alt: 'Eleven girls in white Peachtree uniforms holding up their championship rings' }, // FB March 8, 2026
    'girls-8-champions-2026': { w: 1310, h: 916, team: '8th grade girls', what: 'Champions', when: 'March 2026', alt: 'Ten 8th grade girls in white Peachtree uniforms with medals and a tall trophy' }, // FB March 29, 2026
    'girls-7-champions-2026': { w: 1394, h: 845, team: '7th grade girls', what: 'Champions', when: 'March 2026', alt: 'Nine 7th grade girls in royal blue at center court, one finger up, with a tall trophy' }, // FB March 29, 2026
    'boys-9-puma-rings-2026': { w: 1433, h: 834, team: '9th grade boys, Puma', what: 'Champions', when: 'March 2026', alt: 'Eight 9th grade boys in white and black Puma uniforms and a coach holding out their rings' }, // FB March 29, 2026
    'boys-6-rings-2026': { w: 1309, h: 918, team: '6th grade boys', what: 'Champions', when: 'March 2026', alt: 'Seven 6th grade boys in royal blue pointing their rings at the camera, two men behind' }, // FB March 29, 2026
    'girls-5-6-second-2026': { w: 1310, h: 916, team: '5th and 6th grade girls', what: 'Second place', when: 'March 2026', alt: 'The 5th and 6th grade girls in royal blue with medals and a trophy, two men behind' }, // FB March 29, 2026
    'girls-hs-border-wars-2026': { w: 1506, h: 798, team: 'High school girls, Sisk', what: 'Second place, Border Wars', when: 'April 2026', alt: 'Ten high school girls in royal blue in a row, the one in the middle holding the trophy' }, // FB April 20, 2026
    'girls-7-mothers-day-2026': { w: 1450, h: 810, team: '7th grade girls', what: 'Second place, Mother’s Day Classic', when: 'May 2026', where: 'Columbus, Georgia', alt: 'Eight 7th grade girls in royal blue against a gym wall with a plaque' }, // FB May 9, 2026
    'girls-7-ballerz-2026': { w: 1484, h: 806, team: '7th grade girls', what: 'Second place, Ballerz Classic', when: 'May 31, 2026', alt: 'Eight 7th grade girls in white with a trophy' }, // FB, Georgia Tarheel Sports graphic
    'girls-7-check-2025': { w: 1310, h: 916, team: '7th grade girls', what: 'Champions, and a check for $100', when: 'July 13, 2025', said: '7th grade girls had to sneak in one more championship before they officially start 8th grade.', alt: 'Seven girls in light blue Select uniforms with medals and a giant check made out to PTC Select' }, // FB July 15, 2025; date and amount are on the check
    'boys-8-champions-2025': { w: 1282, h: 907, team: '8th grade boys', what: 'Champions', when: 'March 23, 2025', where: 'Douglasville, Georgia', alt: 'Eight boys in light blue Select uniforms and two men under the basket' }, // FB March 23, 2025; the bracket in the same post reads 8th Boys
    'rings-2025': { w: 974, h: 1218, team: '8th grade boys', what: 'The rings from that weekend', when: 'March 2025', where: 'Douglasville, Georgia', alt: 'A circle of hands, a championship ring on every one' }, // FB March 23, 2025
    'boys-two-trophies-2025': { w: 600, h: 450, team: 'Two boys teams', what: 'Two trophies', when: 'Spring 2025', alt: 'Two PTC Select boys teams side by side, one in black and one in light blue, each with a trophy' }, // SITE, file put up April 1, 2025
    'girls-biting-medals-2025': { w: 600, h: 450, team: 'Girls', what: 'Checking that the medals are real', when: '2025', alt: 'Nine girls in black biting their medals around a trophy, a man in light blue behind them' }, // SITE, uniforms and file 2025
    'boys-hoist-2023': { w: 1102, h: 1086, team: 'Boys', what: 'It took all of them to lift it', when: '2023', alt: 'Boys in white with argyle down the sides, all lifting one trophy' }, // FB, posted January 6, 2024
    'boys-10-cinco-2023': { w: 600, h: 450, team: '10th grade boys', what: 'Champions', when: 'May 2023', said: '10th Grade boys win Cinco De Mayo Championship!', alt: 'The 10th grade boys in charcoal in a row across the gym with two men' }, // SITE
    'girls-6-rings-2023': { w: 600, h: 479, team: '6th grade girls', what: 'Rings', when: 'May 2023', alt: 'Ten 6th grade girls in white and coral showing their rings' }, // SITE
    'girls-8-ship-2023': { w: 600, h: 450, team: '8th grade girls', what: 'Medals', when: 'May 2023', said: '8th Grade girls with the ‘Ship’', alt: 'Six 8th grade girls in charcoal with medals outside the gym doors at night' }, // SITE
    'girls-7-porter-2023': { w: 600, h: 450, team: '7th grade girls', what: 'Winners at Porter Sports', when: 'May 2023', said: '7th grade Girls with the win at Porter Sports!!', alt: 'Ten 7th grade girls in charcoal with medals and a plaque, two men behind' }, // SITE
    'boys-7-runner-up-2023': { w: 600, h: 450, team: '7th grade boys', what: 'Second place', when: 'March 2023', alt: 'Nine 7th grade boys, the one in front making a face behind the trophy' }, // SITE
    // tryouts and games
    'tryouts-girls-2026': { w: 1190, h: 830, team: 'Tryouts, 5th and 6th grade', what: 'Listening to the coach', when: 'January 2026', where: 'J.C. Booth Middle School', alt: 'A coach talks to a circle of girls at tryouts, two of them with numbers on their backs' }, // FB January 12, 2026
    'tryouts-boys-2026': { w: 1310, h: 916, team: 'Tryouts, 5th and 6th grade', what: 'Looking for somebody open', when: 'January 2026', where: 'J.C. Booth Middle School', said: 'This is PTC Select.', alt: 'A boy in a green shirt turns with the ball while two others guard him' }, // FB January 12, 2026
    'tryouts-boys-pass-2026': { w: 1264, h: 888, team: 'Tryouts, 5th and 6th grade', what: 'Over the top', when: 'January 2026', where: 'J.C. Booth Middle School', alt: 'A boy in blue throws a pass over a defender with his arm up' }, // FB January 12, 2026
    'girls-jv-game-2025': { w: 1310, h: 916, team: 'JV girls', what: 'Run 4 Roses Classic', when: 'July 2025', where: 'Louisville, Kentucky', alt: 'A high school girl in black holds the ball over her head, a defender in front of her' }, // FB July 16, 2025
    'girls-jv-huddle-2025': { w: 1310, h: 916, team: 'JV girls', what: 'Time-out in Louisville', when: 'July 2025', where: 'Louisville, Kentucky', alt: 'JV girls in black around their coach, who has his back to the camera' }, // FB July 16, 2025
    'girls-5-huddle-2023': { w: 593, h: 800, team: '5th grade girls', what: 'In a huddle', when: '2023', said: '5th Grade Girls in Action!!!', alt: '5th grade girls in charcoal and argyle in a tight huddle on the court' }, // SITE
    'girls-tipoff-2023': { w: 600, h: 450, team: 'Girls', what: 'Tip-off', when: 'March 2023', alt: 'Two girls jump for the opening tip, seen from the side line' }, // SITE, album March 27, 2023
    'girls-8-sisk-2023': { w: 600, h: 450, team: '8th grade girls, Sisk', what: 'Bags packed', when: 'May 2023', alt: 'Eight 8th grade girls with their backpacks on and a man with a clipboard' } // SITE
  },

  /* Trophies page, newest first. Uniform colors are what the pictures show. Layout words: side, back (side, other way round), pair, tall, small. */
  years: [
    { year: '2026', wear: 'Royal or white, with PEACHTREE across the front.', rows: [
      ['side', 'girls-8-9-march-madness-2026'], ['back', 'girls-8-champions-2026'], ['pair', 'girls-7-champions-2026', 'boys-9-puma-rings-2026'],
      ['pair', 'boys-6-rings-2026', 'girls-5-6-second-2026'], ['side', 'girls-hs-border-wars-2026'], ['pair', 'girls-7-mothers-day-2026', 'girls-7-ballerz-2026'] ] },
    { year: '2025', wear: 'Light blue or black, with orange letters.', rows: [
      ['side', 'girls-7-check-2025'], ['back', 'boys-8-champions-2025'], ['tall', 'rings-2025'], ['small', 'boys-two-trophies-2025', 'girls-biting-medals-2025'] ] },
    { year: '2023', wear: 'Charcoal or white, and argyle down both sides.', rows: [
      ['tall', 'boys-hoist-2023'], ['small', 'girls-6-rings-2023', 'boys-10-cinco-2023', 'girls-7-porter-2023', 'girls-8-ship-2023', 'boys-7-runner-up-2023'] ],
      also: 'Also that March: the 8th grade girls, Grant, won a championship.' }                 // SITE caption
  ],

  // Photos page, in riding order.
  ride: ['tryouts-boys-2026', 'tryouts-girls-2026', 'tryouts-boys-pass-2026', 'girls-5-huddle-2023', 'girls-tipoff-2023', 'girls-8-sisk-2023'],

  // Photos page, the trip. Run 4 Roses Classic, Kentucky Expo Center: FB July 16, 2025.
  trip: ['girls-jv-game-2025', 'girls-jv-huddle-2025'],

  /* A 2027 team and what that grade did before. The pictures are from the grade below, a year earlier. */
  teams: {
    '6-girls':  { prizes: ['cup'],          before: 'Last spring the 5th and 6th grade girls played as one team and took second.', pics: ['girls-5-6-second-2026'] },
    '7-girls':  { prizes: ['cup'],          before: 'Last spring the 5th and 6th grade girls played as one team and took second.', pics: ['girls-5-6-second-2026'] },
    '7-boys':   { prizes: ['ring2'],        before: 'The 6th grade boys won rings last spring. They’re 7th graders now.',            pics: ['boys-6-rings-2026'] },
    '8-girls':  { prizes: ['tall', 'plaque', 'cup'], before: 'The 7th grade girls won one and took second twice last spring. They’re 8th graders now.', pics: ['girls-7-champions-2026', 'girls-7-mothers-day-2026', 'girls-7-ballerz-2026'] },
    '9-girls':  { prizes: ['ring', 'cup', 'check'],  before: 'The 8th grade girls had a big spring. They’re 9th graders now.', pics: ['girls-8-champions-2026', 'girls-8-9-march-madness-2026', 'girls-7-check-2025'],
                  note: 'In May they went 4 and 0 at the Prep Girls Hoops showcase in Marietta. “Still reigning supreme,” we posted.' }, // FB May 4, 2026
    '10-puma':  { prizes: ['ring', 'ring2'],         before: 'The 9th grade boys won rings last spring. The spring before that, the 8th grade boys did too.', pics: ['boys-9-puma-rings-2026', 'boys-8-champions-2025', 'rings-2025'] },
    'hs-girls': { prizes: ['small'],        before: 'Border Wars in April, and Kentucky the summer before.', pics: ['girls-hs-border-wars-2026', 'girls-jv-game-2025', 'girls-jv-huddle-2025'] }
  },

  /* How it started. FB March 29, 2026, the club's words. */
  start: { said: 'Four years ago, PTC Select started as a vision to create a home for the incredible basketball talent on the southside.', when: 'We posted this on March 29, 2026',
    teams: 'Seven teams played that weekend. Four won and one took second.' },
  // B&p=about, the club's words
  mission: ['cultivate a love for the game', 'teaching, coaching, and personal growth, rather than prioritizing winning at all costs'],
  // B&p=coaches
  people: [['Laforrest Leake', 'Director of Operations'], ['Kristen Leake', 'Administrator']],
  // B&p=sponsors and B&p=bboard, February 29, 2024
  sponsor: 'Peachtree Oral and Facial Surgery, Dental Implant and Imaging Center',

  /* Fall league. Rules: B&p=bboard, "Rules of play Fall Ball League", posted September 6, 2022. The 2026 season: FB August 14, 2026. The 2024 finish: B&p=schedule&viewseas=Fall_2024. */
  fall: {
    last: { when: 'Saturdays, September 12 to October 17, 2026', who: 'Girls and boys, 5th to 8th grade', where: 'Fayette County gyms', cost: '$225', got: 'Team jersey and certified officials. Open to every skill level.' },
    finish2024: 'The 2024 season ended with a tournament at Old Booth Middle School on October 6.'
  },

  menu: [
    ['Home', 'index.html'], ['Teams', 'teams.html'], ['Tryouts', 'tryouts.html'], ['Season and cost', 'season.html'],
    ['Trophies', 'trophies.html'], ['Photos', 'photos.html'], ['Fall league', 'fall-league.html'], ['About us', 'about.html'], ['Contact', 'contact.html']
  ]
};
