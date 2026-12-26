/* Philadelphia Prime Baseball: every real fact on this site. Read Dec 25, 2026.
   Rule: each block carries the page it came from. _work/build.py reads this file too, so change facts here only.
   SITE = https://www.philadelphiaprimebaseball.com */
window.PRIME = {
  // SITE/ (footer of every page) and SITE/staff
  contact: { name: 'Mike Rinaldi', role: 'GM', phone: '610-888-7422', email: 'mar@philadelphiaprimebaseball.com' },
  // SITE/programs, "PITCHING, to learn more"
  pitching: { name: 'Matt Rowley', phone: '610-858-3954' },
  // SITE/ ("from 8U to 17U")
  ages: '8U to 17U',
  // SITE/tryouts and SITE/programs. Somebody else's building: say "at", never "our".
  // The About page still names an older place. The tryout and program pages are newer, so they win.
  place: { name: 'Diamond Baseball', street: '102 Queens Dr. A', town: 'King of Prussia, PA' },
  // SITE/ (social links and menu)
  social: { instagram: 'https://www.instagram.com/philaprimebaseball', x: 'https://twitter.com/phillyprime8' },
  store: 'https://www.431sports.com/club/#/2004804889/fanwear?category=Shirts',

  menu: [
    ['teams.html', 'Teams'], ['tryouts.html', '2027 tryouts'], ['winter.html', 'Winter sessions'],
    ['coaches.html', 'Coaches'], ['commitments.html', 'Commitments'], ['promise.html', 'The promise'],
    ['story.html', 'How it started'], ['photos.html', 'Photos'], ['contact.html', 'Contact']
  ],

  // What the ring says. The splits are arithmetic: 13 in 2s, 3s, 4s or 6s always leaves one.
  // Last line: club promise, "no player or family is larger than the team or the game" (SITE/teamforms), in our words.
  splits: {
    2: ['Six pairs.', 'And one kid', 'with nobody', 'to throw to.'],
    3: ['Four threes.', 'And one kid', 'just standing', 'there.'],
    4: ['Three fours.', 'And one kid', 'still holding', 'his glove.'],
    6: ['Six on six.', 'And one kid', 'asking which', 'side he’s on.']
  },
  back: ['Thirteen', 'is prime.', 'It doesn’t split.', 'Neither', 'do we.'],

  // Heads in img/ring-2020.webp, counted by hand Dec 25, 2026: 11 players, 2 coaches.
  // x and y in percent of the picture, for the star over each head, going around the ring.
  // Picture: SITE/ (file name says Prime Team 2020)
  heads: [[12.4,39],[20.8,36.8],[24.6,35.2],[28.6,36.2],[39.4,35.6],[55.2,37.9],[60.2,39.8],[70,37.4],[72.9,40],[75.6,36],[78.5,39.8],[84.1,42.2],[46.5,50.6]],

  // SITE/tryouts, "Age Based on Birth Date as of 4/30/27". Number: the year his May starts. 12U is May 1, 2014 to April 30, 2015.
  chart: { 8: 2018, 9: 2017, 10: 2016, 11: 2015, 12: 2014, 13: 2013, 14: 2012, 15: 2011, 16: 2010, 17: 2009 },
  // SITE/team-info (no date on it), their ten labels in their order. "Teams" there means more than one. No coaches, rosters or
  // schedules are printed. SITE/tryouts is newer: teams from 8U to 14U for 2027, then PRIME Prospects for 2027 to 2030 grads.
  teams: ['Futures Team', '2027 Scout Team', '15U Team', '14U Teams', '13U Teams', '12U Team', '11U Teams', '10U Teams', '9U Teams', '8U Team'],
  // Scout Team coaches, summer 2025, when it was 16U:
  // https://www.philadelphiabaseballreview.com/2025/06/philly-prime-baseball-rinalidi.html
  scout: { coaches: ['Mike Rinaldi', 'Ben Ludwig'], when: 'summer of 2025', was: '16U' },
  // SITE/teamforms, "Year-Round Development", and SITE/tryouts (months and the 95%)
  seasons: [
    ['Fall', 'September and October', 2, 'Kept light on purpose, so he can play something else too.'],
    ['Winter', 'November to March', 5, 'The real training. Speed, agility, strength and skill work.'],
    ['Spring and summer', 'April to August', 5, 'The main season.']
  ],
  yearRound: '95%',

  // SITE/programs, November 2026 to March 2027. The page says times may vary.
  // day (0 is Sunday), start and end in hours, what, note
  winter: [
    { d: 1, day: 'Monday', a: 18, z: 19, t: '6 to 7 PM', what: 'Pitching', who: 'pitching' },
    { d: 2, day: 'Tuesday', a: 18, z: 19, t: '6 to 7 PM', what: 'Pitching', who: 'pitching' },
    { d: 2, day: 'Tuesday', a: 20, z: 21, t: '8 to 9 PM', what: 'Fitness and skill work', who: 'contact', tbd: 1 }, // "TBD" on their page
    { d: 3, day: 'Wednesday', a: 19, z: 20, t: '7 to 8 PM', what: 'Hitting', who: 'contact' },
    { d: 4, day: 'Thursday', a: 17.5, z: 18.5, t: '5:30 to 6:30 PM', what: 'Pitching', who: 'pitching' },
    { d: 4, day: 'Thursday', a: 20, z: 21, t: '8 to 9 PM', what: 'Fitness and skill work', who: 'contact' },
    { d: 6, day: 'Saturday', a: 8, z: 9, t: '8 to 9 AM', what: 'Fielding and training', who: 'contact' },
    { d: 6, day: 'Saturday', a: 11, z: 12, t: '11 to noon', what: 'Pitching and hitting', who: 'contact' },
    { d: 6, day: 'Saturday', a: 12, z: 13, t: 'Noon to 1 PM', what: 'Hitting and fielding', who: 'contact' }
  ],
  // Same page. The only winter prices with a date behind them. SITE/winter-workouts has others but no year, so they are not used.
  fitness: { 4: 180, 8: 340 },

  // SITE/staff, all seventeen, in their order. ours = played for Prime: five are marked PRIME players there,
  // Michael Rinaldi is on Prime's own commitments list (SITE/alunni).
  // MIKE RINALDI IS THE GM. MICHAEL AND MATTHEW ARE HIS SONS (Philadelphia Baseball Review, June 28, 2025). Never mix them up.
  // Sam Wright: the staff page says Upstate South Carolina, and the school's 2027 roster agrees (RHP, last school Quinnipiac):
  // https://upstatespartans.com/sports/baseball/roster/2027
  // Not on the staff page, coaching here in the summer of 2025: Ben and Austin Ludwig (same story as above).
  // Chuck Norton: Haverford roster page, Centennial Conference Golden Glove of the Year 2024.
  coaches: [
    { n: 'Matt Rowley', t: 'Here since 2012, back with the original Cobras and Pumas teams. He works with every player on every team. He was also a strength and conditioning coach in the minors for the Dodgers and the Rangers. Two degrees in exercise science from West Chester, where he played ball and ran track. Certified by Driveline in pitching and hitting, and in Mental Performance Mastery.' },
    { n: 'Bob Wright', t: 'More than 40 years of playing and coaching. Three sports. West Chester.' },
    { n: 'Adam Quaranta', t: 'A standout in high school in New Jersey, then Franklin and Marshall.' },
    { n: 'Carter Cranmer', t: 'Played at Eastern University.' },
    { n: 'Michael Rinaldi', t: 'Harriton, class of 2021. Played at Greensboro College.', ours: 1 },
    { n: 'Drew Avellino', t: 'Has coached at several levels for more than ten years.' },
    { n: 'Garrett Friend', t: 'Played at Eastern too.' },
    { n: 'Jamie Yannacone', t: 'A standout in high school right here in Pennsylvania.' },
    { n: 'Sam Wright', t: 'Lower Merion and Hun, class of 2024. Pitches at USC Upstate, after Quinnipiac.', ours: 1 },
    { n: 'Gus Wright', t: 'Lower Merion, class of 2025. Plays at Catholic University.', ours: 1 },
    { n: 'Will Gallagher', t: 'Harriton, class of 2025. Plays at Penn State Brandywine.', ours: 1 },
    { n: 'Tom Roman' }, { n: 'McKay Lewis' }, { n: 'Max Troy' },
    { n: 'Matthew Rinaldi', t: 'Lower Merion, class of 2023. Plays at Russell Sage.', ours: 1 },
    { n: 'Chuck Norton', t: 'Springside Chestnut Hill, class of 2022. Played at Haverford and won the Centennial Conference Golden Glove of the Year in 2024.', ours: 1 },
    { n: 'Mike Rinaldi', t: 'The GM, and Matthew and Michael’s dad. Played basketball and baseball in high school. Has coached every level of youth baseball for more than 15 years.' }
  ],

  // SITE/alunni (their address, their list: 19 names, classes 2021 to 2025). Where each one committed.
  // Fixes: Susquehanna is a university; Cornell's roster says Episcopal Academy.
  // name, college, class, high school, one more true thing (college roster pages and SITE/staff, see _work/facts.md 7 and 8)
  commitments: [
    ['Jayce Tharnish', 'St. Bonaventure University', 2022, 'Conestoga High School', 'Then Kentucky.'],
    ['Mike Storti', 'Chestnut Hill College', 2022, 'St. Joseph’s Prep'],
    ['Chuck Norton', 'Haverford College', 2022, 'Springside Chestnut Hill Academy', 'Golden Glove of the Year in his conference, 2024. He coaches here too.'],
    ['Matthew Rinaldi', 'Fairfield University', 2023, 'Lower Merion High School', 'He coaches here too.'],
    ['Jack Stead', 'New Jersey Institute of Technology', 2023, 'Malvern Prep'],
    ['Ian Campbell', 'King’s College', 2023, 'Conestoga High School'],
    ['Jon Quici', 'Randolph-Macon College', 2023, 'Conestoga High School'],
    ['Dylan Colvin', 'Whitman College', 2023, 'The Shipley School'],
    ['Jack Balcer', 'Widener University', 2023, 'Tilton School'],
    ['Tyler Beaulieu', 'Cornell University', 2024, 'The Episcopal Academy', 'Outfield. Started 28 games as a sophomore in 2026.'],
    ['Sam Wright', 'Quinnipiac University', 2024, 'Lower Merion High School, The Hun School', 'He coaches here too.'],
    ['Gus Wright', 'Catholic University', 2025, 'Lower Merion High School', 'On their 2027 roster. He coaches here too.'],
    ['James Quici', 'Penn State Harrisburg', 2025, 'Conestoga High School'],
    ['Will Gallagher', 'Penn State Brandywine', 2025, 'Harriton High School', 'He coaches here too.'],
    ['Kyle Avellino', 'Washington College', 2021, 'Harriton High School'],
    ['AJ Dicus', 'Bucks County Community College', 2021, 'Upper Darby High School'],
    ['Will Lautenbach', 'Carleton College', 2021, 'Harriton High School'],
    ['Ryan Redmond', 'Susquehanna University', 2021, 'Haverford High School'],
    ['Michael Rinaldi', 'University of Tampa', 2021, 'Harriton High School', 'He coaches here too.']
  ],
  // Counted from the list above
  schools: [['Conestoga', 'Four'], ['Harriton', 'Four'], ['Lower Merion', 'Three']],

  // https://ukathletics.com/news/2026/07/12/jayce-tharnish-announces-return-to-kentucky/
  // The colleges do not mention Prime. The link is Prime's own list, SITE/alunni.
  tharnish: { avg: '.351', starts: 56, hits: 84, runs: 64, steals: 32, tries: 34, careerHits: 200, careerSteals: 68, careerTries: 71 },

  // SITE/teamforms, "Team Player Agreement", effective July 2026. Exact words, all five.
  promise: ['I will be a great teammate.', 'I will give my best effort.', 'I will accept responsibility for my actions.',
    'I will respect my opponent, the umpires, my coaches, and my teammates.', 'I will be punctual and prepared.'],
  // Same page, "Parent Commitment", all five, retold
  parents: [['The coaches pick the lineup.', 'And make every other call about the team.'], ['Be good to have around.', 'For your player and everybody else’s.'],
    ['Respect the umpires.', 'The other team too, even when it’s hard.'], ['Stay in the stands.', 'Out of the dugout for the whole game.'], ['Make Prime look good.', 'Wherever the team goes.']],
  // Same page, "Coaches' Commitment", and SITE/s/Prime-Coaches-Code.pdf, retold
  staffPromise: [['Every player gets his chance to get better.', 'On his own and with the team.'], ['Bring us a problem and we’ll listen.', 'Ideas too.'],
    ['No arguing with the umpires.', 'We’re asking your kid for self control, so we go first.'], ['We clean the dugout after every tournament game.', '“Leave it cleaner than we found it.”']],

  // SITE/testimonials: one parent's six years of tournaments, plus "all over the local area (Reading/Lancaster)"
  tour: ['Florida', 'Long Island', 'Cooperstown', 'Myrtle Beach', 'Pittsburgh', 'Delaware', 'New Jersey'],
  // Another parent on the same page, word for word. The first part is set small, the second part big.
  parentLine: ['The positivity you hear from PRIME in the field and from the bench is', 'all too rare these days'],

  // SITE pictures. A date only where there is one: ring-2020 from the club's file name, trophy-2020 from the club's link
  // to that day's album, phila-2022 from the flyer it sits in (file made October 12, 2022). The other six only have the day
  // they were put on the site (October 2020 or January 2021), so they can be older and carry no year here.
  // The ring on the sleeves has TWELVE stars, the logo has thirteen. Never print a number, or "same ring", next to a jersey.
  photos: [
    { f: 'ring-2020.webp', w: 1600, h: 899, n: 13, t: 'Down on one knee.', d: '2020', a: 'Eleven Prime players and two coaches down on one knee in a ring on the grass at night' },
    { f: 'trophy-2020.webp', w: 1400, h: 774, n: 13, t: 'Thirteen again.', d: 'June 14, 2020', a: 'Eleven Prime players and two coaches with medals and a tall trophy' },
    { f: 'phila-2022.webp', w: 1400, h: 1050, n: 14, t: 'Arms around everybody.', d: '2022', a: 'Fourteen players at night with their arms around each other, most of them in Phila shirts' },
    { f: 'hands-in.webp', w: 1400, h: 934, t: 'Hands in.', a: 'Prime players and coaches with their hands together on the infield of an empty ballpark' },
    { f: 'limeport.webp', w: 1400, h: 1050, t: 'On the line at Limeport Stadium.', a: 'Prime players in white lined up on the baseline in front of the old grandstand at Limeport Stadium' },
    { f: 'fists-up.webp', w: 1400, h: 934, t: 'Fists up.', a: 'Prime players in white jerseys in a huddle with their fists up' },
    { f: 'hill.webp', w: 1400, h: 1050, t: 'Waiting for the next one.', a: 'Prime players sitting on the grass with their bags between games' },
    { f: 'cage-wide.webp', w: 1400, h: 984, t: 'Cage work.', a: 'Three Prime hitters taking swings in an indoor batting cage' },
    { f: 'sleeve-wide.webp', w: 1600, h: 900, t: 'Watching from the bench.', a: 'Prime players by the dugout, a ring of white stars on a black sleeve' }
  ]
};
