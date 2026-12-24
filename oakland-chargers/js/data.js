/* Oakland Chargers Baseball Club sample site. All content lives here.
   REAL = taken from oaklandchargersbaseball.com and its public LeagueApps rosters (Dec 24, 2026).
   Anything marked sample:true is made up to show a feature and is labelled Sample on the page. */
window.OC = {
  club: {
    name: 'Oakland Chargers Baseball Club',
    short: 'Oakland Chargers',
    tagline: 'Push Forward. Build Champions.',
    area: 'Lake Orion and Oakland County, Michigan',
    email: 'oaklandchargersbaseball@gmail.com',
    president: 'Jeff Davies',
    presidentEmail: 'jsdavies22@gmail.com',
    phone: '248-303-2453',
    mail: 'OCBC, P.O. Box 740, Lake Orion, MI 48361',
    facebook: 'https://www.facebook.com/orionchargersbaseball/',
    instagram: 'https://www.instagram.com/oaklandchargersbaseball/',
    x: 'https://twitter.com/OaklandChargers',
    merch: 'https://gbrandusa.chipply.com/chargersbaseball/store.html?eid=559795&action=viewall',
    ageDate: 'April 30, 2027'
  },

  difference: [
    ['24/7 facility access', 'Players train year-round, on their own schedule, at 2SP Waterford North.'],
    ['Professional instruction', 'Hitting, pitching, fielding and catching, taught by experienced coaches.'],
    ['2SP speed and agility', 'Strength and conditioning with 2SP, plus HitTrax in the cage.'],
    ['Equipment discounts', 'Club pricing on Marucci and Spiderz gear.'],
    ['All-inclusive non-profit', 'A 501(c)(3) that puts player development ahead of profit.']
  ],

  history: [
    ['2005', 'The Orion Chargers Baseball Club is formed to develop local players as young men and teach them to play and love the game.'],
    ['2005 to 2020', 'The Chargers grow from a couple of teams to 7 or 8 teams each season, from 8U to 14U.'],
    ['2021', 'The club rebrands as the Oakland Chargers, an all-inclusive Oakland County baseball program.'],
    ['Today', '13 to 17 teams each season from 7U to 18U, with players from all over Oakland County, and a home facility powered by 2SP.']
  ],

  board: [
    ['President', 'Jeff Davies'], ['Vice President', 'Matt Senko'], ['Treasurer', 'Kevin Senko'],
    ['Secretary', 'Jason Kluzak'], ['Social Media / Communications', 'Chad Umscheid']
  ],

  /* 2027 teams, exactly as listed on the club's Teams page and Board page. Rosters from the public LeagueApps roster each "View Team Roster" button opens.
     14U and under: first name and last initial only. */
  teams: [
    { id: '7u', age: '7U', name: '7U Carlson', coach: 'Matt Carlson', status: 'Team complete', note: 'Development team for 6U and 7U players.', lineage: [],
      roster: ['Ryan A.', 'Noah C.', 'Hunter C.', 'Luke C.', 'Patrick C.', 'Chase C.', 'Brooks D.', 'Martin G.', 'William G.', 'Logan H.', 'Kingstin L.', 'Jefferson M.', 'Beau T.', 'Lucas W.'] },
    { id: '8u', age: '8U', name: '8U Woodberg', coach: 'Mike Woodberg', status: 'Looking for 1 or 2 more players', open: true, note: 'First year of kid pitch.', lineage: [],
      roster: ['Tomas B.', 'Otto C.', 'Liam F.', 'Camden G.', 'Sawyer G.', 'Dakota H.', 'Weston N.', 'Finley W.'] },
    { id: '9u', age: '9U', name: '9U Senko', coach: 'Matt Senko', status: 'Team complete', lineage: ['26 8U'], up: '8U',
      roster: ['Knox C.', 'Griffin C.', 'Marshall D.', 'Rocco G.', 'Beeler H.', 'Colton H.', 'Jonah K.', 'Greyson L.', 'Clyde S.', 'Thomas S.', 'Ellis T.'] },
    { id: '10u-davies', age: '10U', name: '10U Davies', coach: 'Jeff Davies', status: 'Team complete', lineage: ['27 10U Davies', '26 9U Davies'], photo: 'champs/27-10u-davies-spooktober', rec: 'The 2026 9U Davies team finished 35-12, from the club\'s Facebook page.',
      roster: ['Kaden A.', 'Lincoln B.', 'Cade C.', 'Maverick C.', 'Griffen D.', 'Sawyer D.', 'Christian (Ian) D.', 'Beau H.', 'John H.', 'Nash L.', 'Alexander (AJ) M.'] },
    { id: '10u-tomei', age: '10U', name: '10U Tomei', coach: 'Justin Tomei', status: 'Team complete', lineage: [],
      roster: ['Conor B.', 'Arrow B.', 'Landon B.', 'Ryker C.', 'Colton E.', 'Dominic M.', 'Easton M.', 'Jackson R.', 'Christian T.', 'Kellin T.', 'Cal T.'] },
    { id: '11u-fodor', age: '11U', name: '11U Fodor', coach: 'Grant Fodor', status: 'Team complete', lineage: ['25 9U Fodor'],
      roster: ['Garrett A.', 'Lane B.', 'Gunnar B.', 'Miles B.', 'Owen F.', 'Bradley K.', 'Grayson M.', 'Max P.', 'Luke P.', 'Bryce S.', 'Jonah Z.'] },
    { id: '11u-hanthorn', age: '11U', name: '11U Hanthorn', coach: 'Kirby Hanthorn', status: 'Team complete', lineage: ['26 10U Hanthorn'],
      roster: ['Xavier A.', 'Vaughn B.', 'Mason B.', 'Beau D.', 'Beckett F.', 'Hudson H.', 'Nixon H.', 'Josiah M.', 'Carter M.', 'Cash S.', 'Beau T.', 'Kameron T.'] },
    { id: '12u-buss', age: '12U', name: '12U Buss', coach: 'Kevin Buss', status: 'Team complete', lineage: ['26 11U Buss', '25 10U Buss'],
      roster: ['Jonathan B.', 'Zander G.', 'Breven G.', 'Max J.', 'Emmett L.', 'Wyatt L.', 'Brennan M.', 'Gavin M.', 'Alexander M.', 'Lucas M.', 'Dominic S.', 'Elliott S.'] },
    { id: '12u-carlson', age: '12U', name: '12U Carlson', coach: 'Matt Carlson', status: 'Team complete', lineage: ['26 11U Carlson', '25 10U Carlson'],
      roster: ['Ethan A.', 'Michael C.', 'Hudson D.', 'Bennett D.', 'Graham G.', 'Bobby H.', 'Brayden N.', 'Luke S.', 'Gavin W.', 'Landon W.', 'Rhys W.'] },
    { id: '13u', age: '13U', name: '13U Cumberworth', coach: 'Jeff Cumberworth', status: 'Team complete', lineage: ['26 12U'], up: '12U', rec: 'That team finished 22-13-2, from the club\'s Facebook page.',
      roster: ['William B.', 'Nolan C.', 'Billy C.', 'Cameron D.', 'Jackson F.', 'Richard H.', 'Blake H.', 'Max M.', 'Cole S.', 'Campbell W.', 'Grayson W.'] },
    { id: '14u', age: '14U', name: '14U Kluzak', coach: 'Jason Kluzak', status: 'Team complete', lineage: ['26 13U'], up: '13U',
      roster: ['Nolan A.', 'Evan B.', 'Austin B.', 'Austin F.', 'Jackson K.', 'Matthew N.', 'Benson P.', 'Dominic P.', 'Rocco R.', 'Emmett S.', 'Andrew S.', 'Timmy S.', 'Zachary Z.'] },
    { id: '15u', age: '15U', name: '15U Senko', coach: 'Kevin Senko', status: 'Team complete', hs: true, lineage: [],
      roster: ['Levi Bastian', 'Grayson Filippis', 'Benjamin Goett', 'Caleb Laudan', 'Thomas Luther', 'Jack Parker', 'Isaiah Prybys', 'Kellen Senko', 'Jacob Suwalkowski', 'Zachary Templeton', 'Ben Whitehurst'] },
    { id: '16u', age: '16U', name: '16U Burgess', coach: 'Jeremy Burgess', status: 'Team complete', hs: true, lineage: [],
      roster: ['Josh Bansen', 'Jameson Buchholz', 'Brennan Chendes', 'Alex Covell', 'Lucas Everitt', 'Hayden Farr', 'Fisher Goosey', 'Samuel Knight', 'Carter Koivula', 'Wyatt Masen', 'Jack Reis', 'Joey Swanson'] },
    { id: '17u', age: '17U', name: '17U Braun', coach: 'Curtis Braun', status: 'Team complete', hs: true, lineage: [],
      roster: ['Brock Bailey', 'Jaiden Braun', 'Braden Brown', 'Braelyn Conley', 'Drew DeVries', 'Rome Fiorucci', 'Evan Prybys', 'Brennen Senko', 'Lincoln Smith', 'Lucas Wiegers'] },
    { id: '18u', age: '18U', name: '18U Umscheid', coach: 'Chad Umscheid and Eric Hart', status: 'Looking for 1 or 2 athletes, pitching preferred, or pitcher-onlys', open: true, hs: true, lineage: ['26 17U'], up: '17U',
      roster: ['Brady Cirka', 'Austin Clouse', 'Kaden Darden', 'Brady Griffin', 'Peyton Hart', 'Kaiden Henley', 'Tyler Kennaugh', 'Jayden Kremhelmer', 'Nate Marshall', 'Collin McDermott', 'Basho Muhlbauer', 'Benjamin Pearce', 'Connor Umscheid'] }
  ],

  /* Details the club itself publishes about current players (its Alumni page). Nothing else is known, so nothing else is shown. */
  playerFacts: {
    'Tyler Kennaugh': { grad: 2026, pos: 'SS', college: 'Grace Christian University' },
    'Jayden Kremhelmer': { grad: 2027, pos: 'OF', college: 'Jackson College' }
  },

  /* Champions Circle from the club's home page. [season, team label as the club wrote it, event, C = champions / R = runner-up, photo]. Newest first. */
  titles: [
    ['27', '10U Davies', 'Legacy Spooktober', 'C', '27-10u-davies-spooktober'],
    ['26', '17U', 'GFABSA Exposure at Mott CC', 'C', '26-17u-mott-exposure'],
    ['26', '11U Carlson', 'Muskegon Shootout at the Beach', 'C', '26-11u-carlson-muskegon'],
    ['26', '9U Davies', 'Muskegon Shootout at the Beach', 'C', '26-9u-davies-muskegon'],
    ['26', '12U', 'Curwood Colossal, Owosso', 'C', '26-12u-curwood'],
    ['26', '10U Hanthorn', 'Muskegon Father\'s Day', 'C', '26-10u-hanthorn-muskegon-fathers-day'],
    ['26', '11U Carlson', 'Bloomfield Bash', 'C', '26-11u-carlson-bloomfield'],
    ['26', '9U Davies', 'Bloomfield Bash', 'C', '26-9u-davies-bloomfield'],
    ['26', '10U Hanthorn', 'Frankenmuth', 'R', '26-10u-hanthorn-frankenmuth-ru'],
    ['26', '8U', 'Frankenmuth', 'C', '26-8u-frankenmuth'],
    ['26', '9U Davies', 'Frankenmuth', 'C', '26-9u-davies-frankenmuth'],
    ['26', '9U Davies', 'LCB Legends Memorial Classic', 'R', '26-9u-davies-lcb-ru'],
    ['26', '12U', 'Saginaw Middle of May Classic', 'R', '26-12u-saginaw-ru'],
    ['26', '8U', 'Hartland Blast', 'C', '26-8u-hartland-blast'],
    ['26', '10U Hanthorn', 'USSSA Bombs for Moms', 'C', '26-10u-hanthorn-bombs-for-moms'],
    ['26', '12U', 'GFBL KO Cancer', 'C', '26-12u-ko-cancer'],
    ['26', '11U Buss', 'FAAST Michigan Showdown', 'C', '26-11u-buss-michigan-showdown'],
    ['26', '8U', 'FAAST D\'Town May Bash', 'R', '26-8u-may-bash-ru'],
    ['26', '9U Davies', 'Homeruns for Autism', 'R', '26-9u-davies-autism-ru'],
    ['26', '11U Carlson', 'O-Town Icebreaker', 'C', '26-11u-carlson-icebreaker'],
    ['26', '13U', 'FAAST Spring Kick Off Classic', 'R', '26-13u-spring-kickoff-ru'],
    ['26', '9U Davies', 'GFABSA Pumpkin Smash', 'C', '26-9u-davies-pumpkin-smash'],
    ['26', '17U', 'GFABSA Fall Wood Bat League', 'C', '26-17u-fall-wood-bat'],
    ['25', '13U', 'Ortonville Summer Slam', 'R', '25-13u-ortonville-ru'],
    ['25', '11U', 'D-Town Tiger Town Showdown', 'R', '25-11u-tiger-town-ru'],
    ['25', '9U Fodor', 'D-Town Tiger Town Showdown', 'R', '25-9u-fodor-tiger-town-ru'],
    ['25', '9U Davies', 'Royal Oak Classic', 'C', '25-9u-davies-royal-oak'],
    ['25', '9U Davies', 'TCT Hitters Welcome', 'R', '25-9u-davies-tct-ru'],
    ['25', '11U', 'Bill Fleck Classic', 'C', '25-11u-bill-fleck'],
    ['25', '10U Carlson', 'Frankenmuth', 'R', '25-10u-carlson-frankenmuth-ru'],
    ['25', '10U Buss', 'USSSA June Jamboree', 'R', '25-10u-buss-june-jamboree-ru'],
    ['25', '9U Davies', 'Frankenmuth Classic', 'R', '25-9u-davies-frankenmuth-ru'],
    ['25', '8U', 'Frankenmuth Classic', 'C', '25-8u-frankenmuth'],
    ['25', '9U Davies', 'LCB Legends Memorial Classic', 'R', '25-9u-davies-lcb-ru'],
    ['25', '10U Carlson', 'Armada Under the Lights', 'C', '25-10u-carlson-armada'],
    ['25', '9U Davies', 'Armada Under the Lights', 'R', '25-9u-davies-armada-ru'],
    ['25', '13U', 'Get Your Motor Running', 'C', '25-13u-motor-running'],
    ['25', '9U Davies', 'FAAST Presidents Day Classic', 'R', '25-9u-davies-presidents-day-ru'],
    ['25', '10U Buss', 'FAAST Presidents Day Classic', 'C', '25-10u-buss-presidents-day']
  ],

  /* Alumni exactly as listed on the club's Alumni page ("Players with 2+ years as a Charger and 1+ year as teenager").
     photo: club = the club's own photo, college = official college roster headshot (name and school matched). */
  alumni: [
    { name: 'Nate Recknagel', grad: 2004, hs: 'Lake Orion', pos: 'C/1B', college: 'Oakland University / University of Michigan', draft: '19th round, 2008, Cleveland Indians', photo: 'nate-recknagel', src: 'club' },
    { name: 'Nick Deeg', grad: 2013, hs: 'Lake Orion', pos: 'P', college: 'Central Michigan University', draft: '37th round, 2013, Detroit Tigers. 30th round, 2016, San Francisco Giants' },
    { name: 'Andrew Nepjuk', grad: 2018, hs: 'Lake Orion', pos: 'C', college: 'Lawrence Tech University' },
    { name: 'Teddy Hirschfield', grad: 2020, hs: 'Lake Orion', pos: 'RHP', college: 'Albion College' },
    { name: 'Griffin Firestine', grad: 2021, hs: 'Lake Orion', pos: 'RHP', college: 'Adrian College' },
    { name: 'Connor McCartan', grad: 2023, hs: 'Lake Orion', pos: 'INF', college: 'Northwood University' },
    { name: 'Max Firestine', grad: 2023, hs: 'Lake Orion', pos: 'C', college: 'Adrian College' },
    { name: 'Cooper Villareal', grad: 2023, hs: 'Lake Orion', pos: 'P/1B', college: 'Bryant and Stratton', photo: 'cooper-villareal', src: 'club' },
    { name: 'Lawson Scavone', grad: 2023, hs: 'Lake Orion', pos: 'OF', college: 'Lake Michigan College' },
    { name: 'Colin Glenn', grad: 2023, hs: 'Troy', pos: 'RHP', college: 'Kansas Wesleyan / Bryant and Stratton / Transylvania University' },
    { name: 'Ryan McCartan', grad: 2024, hs: 'Lake Orion', pos: 'C', college: 'Saginaw Valley State University' },
    { name: 'Anthony Roncone', grad: 2024, hs: 'Lake Orion', pos: 'P/INF', college: 'Albion College' },
    { name: 'Korbin Smith', grad: 2024, hs: 'Lake Orion', pos: 'P/OF', college: 'Lansing Community College' },
    { name: 'Evan Dempsey', grad: 2024, hs: 'Lake Orion', pos: 'RHP', college: 'Siena Heights University' },
    { name: 'Jake Kropchak', grad: 2024, hs: 'Stoney Creek', pos: 'Football', college: 'University of Toledo' },
    { name: 'Kael Gahan', grad: 2024, hs: 'Lake Orion', pos: 'LHP', college: 'Duke University' },
    { name: 'Travis Acker', grad: 2025, hs: 'Lake Orion', pos: 'P/OF', college: 'Mott Community College' },
    { name: 'Sam Beamer', grad: 2025, hs: 'Lake Orion', pos: 'RHP', college: 'Michigan State University' },
    { name: 'Balen Retchko', grad: 2026, hs: 'Oxford', pos: 'RHP', college: 'Cleary University' },
    { name: 'Tyler Kennaugh', grad: 2026, hs: 'Troy Athens', pos: 'SS', college: 'Grace Christian University' },
    { name: 'River Smith', grad: 2026, hs: 'Lake Orion', pos: 'C', college: 'Delta College' },
    { name: 'Nick Oberdier', grad: 2026, hs: 'Lutheran Northwest', pos: 'RHP/1B', college: 'Schoolcraft College' },
    { name: 'Jayden Kremhelmer', grad: 2027, hs: 'Farmington', pos: 'OF', college: 'Jackson College' }
  ],

  /* Training staff and bios from the club's Org Development Training page. Photo only where the club's page ties the photo to the name. */
  staff: [
    { name: 'Drew Henig', role: 'Director of Baseball Operations', photo: 'henig', bio: ['A former college baseball player, Drew brings a competitive mindset, passion for the game and firsthand experience in player development. His specialties are infield development and hitting instruction, with a focus on strong fundamentals, confidence and a high baseball IQ.', 'His goal is a positive, disciplined and competitive environment that lets players grow on and off the field.'] },
    { name: 'Chris Rosnik', role: 'Hitting and Catching Coach', bio: ['Chris comes to the Chargers with an extensive background in coaching at both the travel and high school levels. He is also on the Midwest Catching Academy staff for catchers training throughout the year.'] },
    { name: 'Drew Fleming', role: 'Hitting Coach', photo: 'fleming', bio: ['Drew is the current Assistant Manager of the Eastside Diamond Hoppers of the USPBL and a former professional baseball player. He is a 2x NAIA All-American, 2x WHAC Player of the Year, NCCAA Player of the Year and a Concordia University Ann Arbor Hall of Famer.'] },
    { name: 'Aaron Loconsole', role: 'Fielding Coach', photo: 'loconsole', bio: ['Played college baseball at Bowling Green University and Wayne State University.'] },
    { name: 'Austin Frederick', role: 'Pitching Coach', photo: 'frederick', bio: ['Austin attended Chippewa Valley High School and pitched four years on the Adrian College staff, including the Bulldogs\' World Series run in 2021.', 'He has worked with athletes from youth to high school. The goal is simple: sound pitchers built on great mechanics and an understanding of the physical and mental skills.'] },
    { name: 'Tanner Kiest', role: 'Pitching Coach', bio: ['Tanner pitched 12 years professionally in the Phillies, Twins, Giants and Dodgers organizations, and in winter leagues in the Dominican Republic and Mexico.', 'Five years of coaching experience with individual lessons and teams from youth to college. Bachelor\'s degree in Sports Management from Wayne State University.'] },
    { name: 'Chris Schmees', role: 'Pitching Coach', photo: 'schmees', bio: ['Born and raised in Rochester, Michigan. Chris attended Stoney Creek High School, then pitched five seasons at Saginaw Valley State University: 113 strikeouts in 124 career innings and three GLIAC Pitcher of the Week honorable mentions.', 'He played three seasons of college summer baseball with the Royal Oak Leprechauns and was a 2022 GLCSL All Star. Two years of coaching 17U and 18U summer baseball.'] }
  ],

  development: [
    ['Speed and agility, strength and conditioning', 'Powered by 2SP'],
    ['Pitching', 'Professional development with OCBC staff'],
    ['Fielding', 'Professional development with OCBC staff'],
    ['Hitting', 'Professional development with OCBC staff'],
    ['Catching', 'Professional development with Midwest Catching Academy']
  ],

  facility: {
    name: 'The Dish',
    at: '2SP Waterford North',
    address: '2230 Mall Drive East, Waterford, MI',
    map: 'https://www.google.com/maps/search/?api=1&query=2SP+Sports+Performance+2230+Mall+Dr+E+Waterford+MI',
    facts: [['34,000', 'square feet'], ['7', 'batting cages'], ['1', 'pitching cage'], ['1', 'HitTrax cage'], ['105\' x 150\'', 'flex turf for fielding and indoor games'], ['3,500', 'square foot 2SP gym']],
    photos: ['facility/turf', 'facility/f1a', 'facility/f1b', 'facility/f2a', 'facility/f2b', 'facility/f3a', 'facility/f3b', 'facility/f4a', 'facility/f4b']
  },

  /* 2027 season tryouts as posted on the club's flyer (held summer 2026) and the status list on its Tryouts page today. */
  tryoutStatus: [
    ['7U', 'Team complete'], ['8U', 'Looking for 1 or 2 more players', 1], ['9U', 'Team complete'], ['10U', 'Team complete', 0, '2 teams'],
    ['11U', 'Team complete', 0, '2 teams'], ['12U', 'Team complete', 0, '2 teams'], ['13U', 'Team complete'], ['14U', 'Team complete'],
    ['15U', 'Team complete'], ['16U', 'Team complete'], ['17U', 'Team complete'], ['18U', 'Looking for 1 or 2 athletes, pitching preferred, or pitcher-onlys', 1]
  ],
  tryoutSites: [
    ['7U', 'Wed, June 24, 5:30 to 7 PM', '2SP Waterford North, 2230 Mall Dr. East, Waterford'],
    ['8U', 'Mon, June 29, 6 to 8 PM', '2SP Waterford North, Waterford'],
    ['9U', 'Mon, June 29, 6 to 8 PM', 'Waldon Middle School, Field 2'],
    ['10U', 'Tue, June 30 and Tue, July 7, 6 to 8 PM', 'Waldon Middle School, Field 2, then 1st Baptist Church, Clarkston'],
    ['11U', 'Tue, June 30 and Tue, July 7, 6 to 8 PM', 'St. Joe\'s Catholic Church, Lake Orion'],
    ['12U', 'Wed, June 24, 6 to 8 PM', 'Waldon Middle School, Field 2'],
    ['13U', 'Tue, July 7 and Tue, July 14, 6 to 7:30 PM', 'Waldon Middle School, Field 3'],
    ['15U', 'Tue, July 21 and Tue, July 28, 6 to 8 PM', 'Lake Orion High School'],
    ['14U, 16U, 17U, 18U', 'Private tryouts', 'Arranged with the club']
  ],

  camp: {
    name: 'Spring Fundamentals Camp',
    last: 'Sunday, June 7, 2026',
    price: 25,
    where: '2SP Waterford North, 2230 Mall Drive East, Waterford, MI',
    stations: ['Hitting', 'Pitching', 'Defense'],
    sessions: [
      { id: 'a', ages: 'Ages 7 to 9', teams: '7U to 9U', time: '10:00 to 11:30 AM' },
      { id: 'b', ages: 'Ages 10 to 12', teams: '10U to 12U', time: '12:30 to 2:00 PM' }
    ]
  },

  golf: {
    last: 'Sunday, August 30, 2026',
    course: 'Fountains Golf Course',
    address: '6060 Maybee Rd., Clarkston, MI 48346',
    map: 'https://www.google.com/maps/search/?api=1&query=Fountains+Golf+Course+6060+Maybee+Rd+Clarkston+MI',
    times: 'Registration 1:00 PM. Start 1:30 PM.',
    person: 125, team: 500,
    extras: ['Lunch and dinner included', '50/50 raffle', 'Closest to the pin', 'Longest drive', 'Raffle prizes'],
    sponsors: [['Dinner sponsor', 800], ['Cart sponsor', 500], ['Lunch sponsor', 400], ['Hole sponsor', 150]],
    photos: ['golf/carts', 'golf/g1', 'golf/g2', 'golf/g3', 'golf/g4', 'golf/g5', 'golf/thanks']
  },

  sponsors: [
    ['Field / Diamond Sponsor', [['True North Asphalt', 'true-north', 'http://www.truenorthasphalt.com/']]],
    ['Platinum Sponsors', [['G Brand', 'g-brand', 'https://www.gbrandusa.com/'], ['Old Detroit Bar and Grille', 'old-detroit', 'https://olddetroitburgerbar.com/'], ['Stay and Play Social Club', 'social-club', 'http://spscdetroit.com/']]],
    ['Silver Sponsors', [['Janower and Monkman Dentistry', 'janower', 'http://www.janowerandmonkmandentistry.com/'], ['Jay Enn Corporation', 'jay-enn', 'https://www.jayenn.com/']]],
    ['Sponsors', [['G\'s Pizzeria', 'gs-pizza', 'https://www.gspizzeria.com/lake-orion.html'], ['Kerner\'s Auto Service', 'kerners', 'http://kernersauto.com/'], ['Mans Lumber and Home', 'mans', 'http://manslumber.com/'], ['DeHaan Orthodontics', 'dehaan', 'https://dehaanortho.com/']]]
  ],
  partners: [['2SP Sports Performance', '2sp', 'https://www.2spsportsperformance.com/'], ['Midwest Catching Academy', 'mca', '']],

  /* From the two parent posts the club shows on its home page. Short quotes, no names. */
  voices: [
    ['The facilities are top notch.', 'Parent of a Chargers 10U player'],
    ['He is a totally different player and ready to attack 9U.', 'Parent of a Chargers 8U player']
  ],

  /* News written from facts on the club's own pages. No dates the club does not give. */
  news: [
    { id: 'miracle', tag: 'Community', when: 'August 2026', title: 'Chargers players volunteer at the Miracle League', img: 'photos/miracle-league',
      body: ['A group of older Chargers players volunteered at the Miracle League of North Oakland, an adaptive baseball field. From the club\'s Facebook page.'] },
    { id: 'spooktober', tag: 'Champions', when: 'Fall 2026', title: '10U Davies opens the 2027 season with a Spooktober title', img: 'champs/27-10u-davies-spooktober',
      body: ['The first banner of the 2027 season belongs to 10U Davies, champions of the Legacy Spooktober tournament.', 'It is the latest entry in the Champions Circle, which now lists 23 tournament and league titles and 16 runner-up finishes since the 2025 season.'] },
    { id: 'rosters', tag: 'Club', when: '2027 season', title: 'Fifteen teams set for 2027, with two spots still open', img: 'photos/banner-line',
      body: ['The Chargers will field 15 teams in 2027, from the 7U development team through 18U. Thirteen are complete.', '8U is looking for one or two more players. 18U is looking for one or two athletes, pitching preferred, or pitcher-onlys. Private tryouts can be arranged through the club.'] },
    { id: 'henig', tag: 'Staff', when: '2026', title: 'Drew Henig steps in as Director of Baseball Operations', img: 'staff/henig', portrait: true,
      body: ['Drew Henig, a former college player whose specialties are infield development and hitting instruction, is the club\'s Director of Baseball Operations.', 'He works alongside the coaches, players and families, with the goal of a positive, disciplined and competitive environment.'] },
    { id: 'mott', tag: 'Champions', when: 'Summer 2026', title: '17U wins the GFABSA Exposure at Mott CC', img: 'champs/26-17u-mott-exposure',
      body: ['The 17U Chargers added a summer title to the GFABSA Fall Wood Bat League championship they won earlier in the 2026 season.'] },
    { id: 'muskegon', tag: 'Champions', when: 'June 2026', title: 'Two Chargers teams win at the Muskegon Shootout at the Beach', img: 'champs/26-9u-davies-muskegon',
      body: ['9U Davies and 11U Carlson both came home from Muskegon as champions. Both teams had also won the Bloomfield Bash earlier in June.'] },
    { id: 'golf', tag: 'Community', when: 'August 2026', title: 'Second Chargers Golf Outing tees off at Fountains', img: 'golf/carts',
      body: ['After the inaugural outing in 2025, the Chargers Golf Scramble returned on Sunday, August 30, 2026 at Fountains Golf Course in Clarkston, with lunch, dinner, a 50/50 raffle and contests on the course.', 'The outing supports a non-profit club. Sponsorships ranged from hole sponsors to dinner sponsors.'] }
  ],

  /* SAMPLE ONLY. The club has not posted a 2027 calendar. These rows show how a schedule would look. */
  sampleSchedule: [
    ['2027-01-09', 'Winter training block begins', 'All teams', 'The Dish, Waterford'],
    ['2027-02-13', 'Presidents Day indoor tournament', '9U to 12U', 'Site to be posted'],
    ['2027-04-17', 'Spring opener weekend', '8U to 14U', 'Site to be posted'],
    ['2027-05-08', 'Mother\'s Day weekend tournament', '9U to 13U', 'Site to be posted'],
    ['2027-06-05', 'Frankenmuth weekend', '8U to 12U', 'Frankenmuth, MI'],
    ['2027-06-19', 'Father\'s Day weekend tournament', '10U to 14U', 'Muskegon, MI'],
    ['2027-06-24', 'High school summer league opens', '15U to 18U', 'Site to be posted'],
    ['2027-07-10', 'College exposure weekend', '16U to 18U', 'Site to be posted']
  ],

  /* SAMPLE ONLY. Shows what a full recruiting profile looks like once a family fills one in. */
  samplePlayer: {
    name: 'Sample Player', num: '00', grad: 2028, pos: 'SS / RHP', bt: 'R / R', team: '17U',
    measurables: [['60 yard', '7.05'], ['Exit velocity', '88 mph'], ['Infield velocity', '82 mph'], ['Fastball', '81 to 83 mph']],
    academics: 'Honor roll. Interested in engineering.',
    note: 'Steady glove at short with a quick first step. Competes on the mound and wants the ball in big spots.',
    events: [['June 2027', 'College exposure weekend'], ['July 2027', 'Summer wood bat league'], ['Fall 2027', 'Fall showcase schedule']]
  },

  photos: [
    ['photos/celebrate', 'Chargers celebrate'], ['photos/lineup-backs', 'Lined up along the baseline'], ['photos/banner-line', 'In front of the club banner'],
    ['photos/miracle-league', 'Chargers players volunteering at the Miracle League field, August 2026'], ['photos/dugout', 'Dugout crew'], ['photos/team-dusk', 'Team photo at dusk'], ['photos/older-team', 'Team photo'],
    ['photos/mound', 'Meeting between innings'], ['photos/coach-talk', 'Talk at the dugout']
  ]
};
