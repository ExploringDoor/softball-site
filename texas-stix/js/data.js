// Texas Stix Baseball Club: every fact the site uses. Read December 25, 2026.
(function (g) {
  var S = {};

  // Name, place, year. Source: https://texasstix.com/about-us/ and https://texasstix.com/about-us/contact-us/
  S.club = { name: 'Stix Baseball Club', town: 'Southlake, Texas', since: 2005, email: 'info@texasstix.com' };

  // Towns. Source: the club's 2027 Spring/Summer tryout form, https://form.jotform.com/262226028584155
  // It prints: Stix DFW (Mid-Cities), North (Argyle / Denton), Northeast (Frisco / McKinney), South (Cleburne),
  // Southeast (Mansfield), West (Boyd), Northwest (Decatur).
  // Wichita Falls: the club's newer fall 2026 tryout graphics on facebook.com/StixBaseballTX print West as Wichita Falls.
  // Cedar Hill: https://texasstix.com/tryouts/ prints two Southeast stops, Mansfield and Cedar Hill.
  // Mid-Cities belongs to the DFW heading only. Scout and High School teams with no place in the name have no town printed.
  S.towns = {
    DFW: 'Mid-Cities', North: 'Argyle and Denton', Northeast: 'Frisco and McKinney', South: 'Cleburne',
    Southeast: 'Mansfield', West: 'Boyd and Wichita Falls', Northwest: 'Decatur'
  };

  // The year his class graduates, and the age it plays at. Source: https://texasstix.com/texas-stix-teams/
  S.ages = { 2028: '17U', 2029: '16U', 2030: '15U', 2031: '14U', 2032: '13U', 2033: '12U', 2034: '11U', 2035: '10U', 2036: '9U', 2037: '8U', 2038: '7U' };

  // All 78 teams, in the order and under the headings the club prints.
  // Source: https://texasstix.com/texas-stix-teams/ (edited Dec 18, 2026).
  // Each row is: heading | place | class | team names. A star means the club prints a player list for that team.
  var rows = [
    'Scout||2028|Scout', 'Scout||2029|Scout', 'Scout||2030|Scout*',
    'High School||2028|Premier,Prospects', 'High School||2029|Prospects Black', 'High School|North|2029|Prospects',
    'High School||2029|Premier,Black*,Grey*', 'High School||2030|Prospects,Premier', 'High School|North|2030|Prospects',
    'High School|Northwest|2030|Prospects', 'High School|South|2030|Prospects',
    'High School||2030|Black*,Grey*,Red*,Silver,White', 'High School|North|2030|Black*',
    'DFW||2031|Prospects,Black*,Grey,Red*,White*', 'DFW||2032|Black*,Grey,Red*', 'DFW||2033|Prospects,Black,Red',
    'DFW||2034|Black*,Red*,White', 'DFW||2035|Black,PDP Black,PDP Red', 'DFW||2036|Black',
    'Northeast|Northeast|2031|Black', 'Northeast|Northeast|2032|Black,Red', 'Northeast|Northeast|2033|Black',
    'Northeast|Northeast|2034|Black', 'Northeast|Northeast|2035|Black', 'Northeast|Northeast|2036|Black',
    'South|South|2031|Black*', 'South|South|2032|Black*,Red', 'South|South|2035|Black,Red',
    'Southeast|Southeast|2031|Black,Grey', 'Southeast|Southeast|2032|Black,Grey,Red', 'Southeast|Southeast|2033|Black,Grey',
    'Southeast|Southeast|2034|Grey,Red,White', 'Southeast|Southeast|2035|Black,Grey,Red', 'Southeast|Southeast|2036|Black,Grey',
    'Southeast|Southeast|2037|Black',
    'West|West|2031|Prospects', 'West|West|2032|Black,Gray', 'West|West|2033|Black*,Red*', 'West|West|2034|Black',
    'West|West|2035|Black', 'West|West|2037|Black', 'West|West|2038|Black',
    'College||College|Black*,Grey*'
  ];
  var paint = { Black: 'k', Red: 'r', Grey: 'g', Gray: 'g', White: 'w', Silver: 's' };
  S.teams = [];
  rows.forEach(function (row) {
    var p = row.split('|');
    p[3].split(',').forEach(function (n) {
      var list = n.slice(-1) === '*'; if (list) n = n.slice(0, -1);
      var college = p[2] === 'College';
      S.teams.push({
        group: p[0], place: p[1], short: (p[1] ? p[1] + ' ' : '') + p[2] + ' ' + n, cls: college ? null : +p[2], team: n, list: list,
        name: 'Stix ' + (p[1] ? p[1] + ' ' : '') + p[2] + ' ' + n,
        age: college ? 'College' : S.ages[p[2]], town: S.towns[p[1] || p[0]] || '',
        // what the paper tag says under the name
        line: college ? 'College team' : S.ages[p[2]] + ', ' + (S.towns[p[1] || p[0]] || p[0]),
        // color teams are painted that color; Scout, Premier, Prospects and PDP are bare wood with bands
        stick: paint[n] || { Sc: 'sc', Pre: 'pm', Pro: 'pr', PDP: 'pd' }[/^(Sc|Pre|Pro|PDP)/.exec(n)[1]],
        slug: ((p[1] ? p[1] + '-' : '') + p[2] + '-' + n).toLowerCase().replace(/ /g, '-')
      });
    });
  });

  // The season in one breath. Source: the club's "2026 Wrapped" posts, facebook.com/StixBaseballTX, Dec 5, 2026.
  S.wrapped = { year: 2026, wins: '921', runs: '11,965', shutouts: '116', commitments: '44', drafted: '5' };

  // Stix v Stix, May 22 to 25, 2026, class of 2030 (14U that spring). Source: https://texasstix.com/sitx-14u-world-series/ and its two flyers.
  // Saturday: seven teams in red, six in pinstripes. On Sunday the two groups swapped. No winner is printed anywhere, so none is shown.
  S.vs = {
    teams: 13, red: 7, pin: 6,
    sat: {
      r: ['2030 Grey', '2030 Premier', '2030 White', 'Northwest 2030 Black', 'Northwest 2030 Prospects', 'South 2030 Black', 'Southeast 2030 Black'],
      p: ['2030 Black', '2030 Prospects', '2030 Red', 'North 2030 Prospects', 'North 2030 Black', 'West 2030 Black']
    },
    // Home team first, the way the flyer prints it.
    games: [
      ['Southlake Carroll', '8:00', '2030 Premier', 'North 2030 Prospects'], ['Southlake Carroll', '10:00', 'North 2030 Black', '2030 Premier'],
      ['Southlake Carroll', '12:00', 'North 2030 Prospects', '2030 Grey'], ['Southlake Carroll', '2:00', '2030 White', 'North 2030 Black'],
      ['Southlake Carroll', '4:00', '2030 Grey', 'West 2030 Black'], ['Southlake Carroll', '6:00', 'West 2030 Black', '2030 White'],
      ['Trinity', '8:00', 'Southeast 2030 Black', '2030 Black'], ['Trinity', '10:00', '2030 Black', 'South 2030 Black'],
      ['Trinity', '12:00', 'South 2030 Black', 'Southeast 2030 Black'], ['Trinity', '2:00', 'Northwest 2030 Black', '2030 Red'],
      ['Trinity', '4:00', '2030 Red', 'Northwest 2030 Prospects'], ['Trinity', '6:00', '2030 Prospects', 'Northwest 2030 Black'],
      ['Trinity', '8:00 at night', 'Northwest 2030 Prospects', '2030 Prospects']
    ]
  };

  // Who runs what. Names, titles and emails: https://texasstix.com/about-us/contact-us/ (edited Dec 15, 2026) and https://texasstix.com/tryouts/ (edited Nov 18, 2026).
  // The two phones: https://texasstix.com/about-us/coaches/ . No other phone is printed. Nobody's personal address is used.
  // 2030: the club's newest page, https://texasstix.com/texas-stix-teams/stix-scout/stix-2030-scout-6test9/ (edited Dec 17, 2026), says "Email Frank Morphis, director for the class of 2030".
  // North: the club's Facebook named Alan Jordan Stix North Director in fall 2026. The Coaches page still prints Hunter Lockwood as director of the North high school teams.
  // Southeast: the Tryouts page prints Shane Davenport for Mansfield and Justin Neef for Cedar Hill.
  // West: the Contact page prints Bobby McIntire and no club address for him, so West goes to the club's own email.
  S.people = {
    lockwood: { name: 'Hunter Lockwood', role: 'Owner', mail: 'hlockwood@texasstix.com', tel: '817-692-5989' },
    davenport: { name: 'Shane Davenport', role: 'Owner', mail: 'sdavenport@texasstix.com' },
    phillips: { name: 'Nate Phillips', role: 'Stix South Director', mail: 'nphillips@texasstix.com', tel: '817-948-6257' },
    capps: { name: 'Brian Capps', role: 'director for 8U to 12U', mail: 'bcapps@texasstix.com' },
    beasley: { name: 'Josh Beasley', role: 'director for 13U and 14U', mail: 'jbeasley@texasstix.com' },
    morphis: { name: 'Frank Morphis', role: '2030 Director', mail: 'fmorphis@texasstix.com' },
    cramer: { name: 'Cody Cramer', role: '2029 Director', mail: 'ccramer@texasstix.com' },
    turner: { name: 'Omar Turner', role: '2028 Director', mail: 'ot@texasstix.com' },
    mistich: { name: 'Evan Mistich', role: '18U Director', mail: 'emistich@texasstix.com' },
    jordan: { name: 'Alan Jordan', role: 'Stix North Director', mail: 'ajordan@texasstix.com' },
    berry: { name: 'Connor Berry', role: 'Stix Northwest', mail: 'cberry@texasstix.com' },
    neef: { name: 'Justin Neef', role: 'Stix Southeast, Cedar Hill', mail: 'jneef@texasstix.com' },
    mcintire: { name: 'Bobby McIntire', role: 'Stix West Director', mail: 'info@texasstix.com', box: true },
    office: { name: 'the club', role: '', mail: 'info@texasstix.com' }
  };

  // The eight places, as the club's tryout form lists them: https://form.jotform.com/262226028584155
  S.places = [
    { id: 'dfw', name: 'DFW', town: 'Mid-Cities' }, { id: 'north', name: 'North', town: 'Argyle or Denton', who: 'jordan' },
    { id: 'northeast', name: 'Northeast', town: 'Frisco or McKinney', who: 'jordan' }, { id: 'northwest', name: 'Northwest', town: 'Decatur', who: 'berry' },
    { id: 'south', name: 'South', town: 'Cleburne', who: 'phillips' }, { id: 'southeast', name: 'Southeast', town: 'Mansfield', who: 'davenport', also: ['Cedar Hill', 'neef'] },
    { id: 'west', name: 'West', town: 'Boyd or Wichita Falls', who: 'mcintire' }, { id: 'west-texas', name: 'West Texas', town: 'Midland', who: 'office' }
  ];
  S.place = function (id) { return S.places.filter(function (p) { return p.id === id; })[0]; };
  S.placeOf = function (t) { return t.place ? t.place.toLowerCase() : t.group === 'DFW' ? 'dfw' : ''; };
  // Who to talk to about a boy this old in this place. n is a number, 7 to 18.
  S.who = function (n, place) {
    var P = S.people, by = { 15: 'morphis', 16: 'cramer', 17: 'turner', 18: 'mistich' };
    if (!n) return P.office;
    if (n >= 15) return P[place === 'south' ? 'phillips' : place === 'north' ? 'lockwood' : by[n]];
    if (place === 'dfw') return P[n >= 13 ? 'beasley' : n >= 8 ? 'capps' : 'office'];
    return P[(S.place(place) || {}).who || 'office'];
  };
  S.whoFor = function (t) { return S.who(parseInt(t.age, 10), S.placeOf(t)); };

  // Player lists. Source: the team pages under https://texasstix.com/texas-stix-teams/ , read December 25, 2026.
  // One boy on 2030 Black is still in 8th grade (y), so it is first name and last initial for him and nothing else.
  // High school: number | name | positions | bats/throws | school | class. Weights and heights are left out on purpose.
  S.rosters = {
    '2030-scout': [
      '1|Liam Giles|3B/OF/RHP|R/R|Southlake|2030',
      '1|Jacob Steffek|1B/OF/LHP|L/L|Colleyville Heritage|2030',
      '2|Connor Smallwood|MIF/OF/RHP|R/R|Fort Worth Christian|2030',
      '7|Brogan Hulett|C/3B/RHP|R/R|Colleyville Heritage|2030',
      '7|Noah Weeldreyer|MIF/OF/RHP|L/R|Ovila Christian|2030',
      '11|Hayes McLeod|3B/OF/RHP|R/R|Colleyville Heritage|2030',
      '15|Mac Russell|MIF/3B/RHP|R/R|Coppell|2030',
      '21|Jack Kinsler|SS/3B/RHP|R/R|Jesuit|2030',
      '24|Chase Merrick|C/3B/RHP|R/R|Highland Park|2030',
      '29|Drew Stewart|C/1B/RHP|R/R|Grapevine|2030',
      '40|Pierce Ferrell|C/3B/RHP|S/R|Arlington Martin HS|2030',
      '44|Hudson Bradenberger|MIF/3B/RHP|L/R|Jesuit|2030',
      '55|Hayes Inlow|1B/OF/LHP|L/L|Celina|2030',
      '75|Carter King|3B/OF/RHP|R/R|Liberty Christian School|2030',
      '|Keegan Kirchenbauer|RHP|R/R|Colleyville Heritage|2030'
    ],
    '2029-black': [
      '1|Luke Odette|OF/3B/RHP|L/R|Southlake|2029',
      '2|Patrick Norris|OF/MIF/RHP|R/R|Argyle|2029',
      '4|Wyatt Smith|C/3B/RHP|R/R|Southlake|2029',
      '5|Connor Maxfield|MIF/RHP|R/R|Grapevine|2029',
      '7|Asher McDaniel|C/MIF/RHP|R/R|Colleyville Heritage|2029',
      '11|Magnus Clem|1B/RHP|R/R|Southlake|2029',
      '12|Myles McCarty|SS/OF/RHP|L/R|Abilene Wylie|2029',
      '13|Brayden McQuay|OF/SS/RHP|R/R|Prosper|2029',
      '14|Jacob Barnes|2B/RHP|R/R|Colleyville Heritage|2029',
      '22|Maddox Alaniz|OF/1B/LHP|R/L|Southlake|2029',
      '23|Druz Harig|1B/RHP|R/R|Grapevine|2030',
      '27|Antonyo Garcia|MIF/RHP|R/R|Lake Ridge|2028',
      '29|Keagan Stark|OF/MIF/RHP|L/R|Grapevine|2029',
      '35|Jaden Murillo|3B/1B/RHP|R/R|Guyer|2029'
    ],
    '2029-grey': [
      '1|Zeke Martin|2B/C/RHP|R/R|Argyle|2029',
      '3|Bennett Davis|1B/LHP|L/L|Grapevine|2029',
      '4|Philip Kelton|SS/OF/RHP|R/R|Jesuit|2029',
      '5|Landon Decker|SS/3B/RHP|R/R|Argyle|2029',
      '13|Mason Ensley|1B/3B/RHP|L/R|Keller|2029',
      '15|Landry Phillips|OF/3B/RHP|R/R|Colleyville Heritage|2029',
      '17|Archer Crowder|3B/1B/RHP|R/R|Grapevine|2029',
      '21|Grant Mitchell|1B/OF/RHP|R/R|Grapevine|2029',
      '22|Maddox VanderRoest|C/2B/RHP|R/R|Sanger|2029',
      '25|Conner Pham|C/3B/RHP|R/R|Coppell|2029',
      '40|John Kingsley Fisher|C/OF/RHP|R/R|Southlake|2029'
    ],
    '2030-black': [
      '2|Ahmir Elliott|MIF/RHP|R/R|Eagle Mountain|2030',
      '|Early D.||||y',
      '7|Paul Peluso|MIF/RHP|R/R|Southlake|2030',
      '9|Grant Carpenter|OF/1B/LHP|L/L|Southlake|2030',
      '10|Drew Cate|C/2B/RHP|R/R|Southlake|2030',
      '15|Cooper Neumann|SS/2B/RHP|R/R|Southlake|2030',
      '44|Lucas Hoefler|OF/1B/LHP|L/L|Flower Mound|2030',
      '84|Hunter Bromberek|OF/1B/RHP|R/R|Aledo|2030'
    ],
    '2030-grey': [
      '0|Van Ismert|MIF/OF/RHP|R/R|Colleyville Heritage|2030',
      '5|Attie Buitendacht|MIF/RHP|R/R|Southlake|2030',
      '16|Agent Henderson|OF/2B/RHP|R/R|Prestonwood Christian|2030',
      '19|Cooper Black|1B/OF/RHP|L/R|Grapevine Faith|2030',
      '25|Westyn Robertson|OF/MIF/RHP|S/R|Argyle|2030',
      '35|David Lowe|3B/C/RHP|L/R|Colleyville Heritage|2030'
    ],
    '2030-red': [
      '2|Preston Chandler|2B/3B/RHP|R/R|Keller|2030',
      '5|Carson Stacy|C/3B/RHP|R/R|Southlake|2030',
      '7|River Evans||R/R|Aledo|2030',
      '10|Aiden Steinke|1B/OF/RHP|R/R|Keller|2030',
      '11|George Copeland|1B/C/RHP|L/R|Argyle|2030',
      '12|Sam Klepcyk|C/2B|R/R|Grapevine|2030',
      '13|Jason Murray|C/3B/RHP|R/R|Keller|2030',
      '15|Evan Battle|OF/2B/RHP|R/R|Walnut Grove|2030',
      '17|Calin Greene|MIF/OF/RHP|R/R|Keller|2030',
      '19|Jackson Kelley|OF/RHP|R/R|Grapevine|2030',
      '21|Grady Vogel|2B/OF/RHP|R/R|Southlake|2030'
    ],
    'north-2030-black': [
      '2|Easton Whittington|OF/LHP|L/L|Birdville HS|2030',
      '3|Carter Ehmer|OF/LHP|L/L|Lake Dallas HS|2030',
      '6|Eddie Morrison|MIF/RHP|R/R|Lake Dallas HS|2030',
      '7|Cade Schindel|MIF/RHP|R/R|Liberty Christian School|2030',
      '9|Cash Francisco||R/R|Liberty Christian School|2030',
      '10|Andy Tate|2B/3B/RHP|R/R|Southlake Carroll HS|2030',
      '11|Miles Wilmore|OF/LHP|L/L|Coppell HS|2030',
      '12|Colby Sorenson|C/MIF/RHP|R/R|Liberty Christian School|2030',
      '15|Brooks Roberson|1B/RHP|R/R|Southlake Carroll HS|2030',
      '31|Kash Duvall|MIF/OF/RHP|R/R|Boyd HS|2030',
      '50|Jack Millington|MIF/RHP||Southlake Carroll HS|2030',
      '73|Thomas Lebon|OF/RHP|R/R|Southlake Carroll HS|2027',
      '99|James Williamson|SS/3B/RHP|S/R|Covenant Christian Academy|2030'
    ]
  };
  // 14U and younger: first name and last initial, nothing else. Same source.
  S.young = {
    '2031-black': 'Nolan R., Caison C., Henry B., Brayden L., Mason Q., Coy F., Carter L., Mason W., Eli S., Tashaun G., Brock E.',
    '2031-red': 'Tre W., David L., Parker T., Reed G., Lex C., Tysen B., Don C., Griffin S., Aaron P., Jaden G., Daniel W., Tanner G.',
    '2031-white': 'Cohen B., Reid P., Carsten B., Will H., Maddox K., Davis J., Levi G., Jax B., Joshua M.',
    '2032-black': 'Max R., Lincoln M., Weston C., Cooper R., Hudson P., Case C., Jaxon L., Reece H., Adrien B., Preston C., Eli S.',
    '2032-red': 'James M., Urijah S., Wyatt J., Aiden W., Jayse S., Chandler S., Connor C., Sterling S., Lucas L., Caleb M., Landon F.',
    '2034-black': 'William V., Luke H., Duke J., Tate D., Cam B., Abel G., Cade I., Henry H., Delson C., Cason C., Leland P.',
    '2034-red': 'Matthew K., Rocco C., Camden P., Kelan P., Benjamin B., Creyton D., Grayson G., Eli H., Remy M., Hayes N.',
    'south-2031-black': 'Gunner M., Ayden J., Rylan B., Kane H., Hudson D., Davis H., Grayson S., Jaykob C., Brecken J., Alonzo R., Brier B., Wyatt S.',
    'south-2032-black': 'Corbin K., Karson E., Kaleb E., Reagan C., Oakley H., Cam P., Colsten H., Marshall D., Jace P.',
    'west-2033-black': 'Gabriel V., Mason T., Hayden H., Johnathan M., Noah D., Connor P., Diego D., Keaton P., Elliot H., Quinn G., Diego V., Travis S.',
    'west-2033-red': 'Mason V., Kasen M., Brooks S., Rhett L., Taeson P., Bodie G., Easton E., Jase E., Alexander H., Ethan F.'
  };
  // Champions, fall 2026. Photos, team names and events: the captions on facebook.com/StixBaseballTX. 12U Black's second win: the same page.
  // 2030: the caption says Grey and the club's own graphic says Prospects, so the site says 2030 and stops there.
  S.champs = [
    { img: 'champs-11u-black', w: 1290, h: 792, team: 'Stix 11U Black', won: 'PG Texas Youth Octoberfest', slug: '2034-black', alt: 'Stix 11U Black in white jerseys behind a champions banner and a trophy, two coaches in red behind them' },
    { img: 'champs-12u-black', w: 1256, h: 766, team: 'Stix 12U Black', won: 'Elite 9 Big Stick Battle', more: 'They won Elite 9 Diamond Wars too.', slug: '2033-black', alt: 'Stix 12U Black in black shirts holding out their rings behind a champion banner' },
    { img: 'champs-10u-black', w: 1245, h: 952, team: 'Stix 10U Black', won: 'An Elite 9 tournament', slug: '2035-black', alt: 'Stix 10U Black in red shirts showing their rings, three coaches behind them' },
    { img: 'champs-2030', w: 1208, h: 686, team: 'Stix 2030', won: 'Five Tool DFW Fall Show', slug: '', alt: 'A Stix 2030 team with a Five Tool Baseball champions banner on the field' },
    { img: 'champs-11u-white', w: 1256, h: 868, team: 'Stix 11U White', won: 'PG Pink Diamond Classic', slug: '2034-white', alt: 'Stix 11U White in black shirts with a champions banner and a trophy, four coaches behind them' },
    { img: 'champs-2031-prospects', w: 1272, h: 588, team: 'Stix 2031 Prospects', won: 'PG Texas Octoberfest', slug: '2031-prospects', alt: 'Stix 2031 Prospects in black shirts with a champions banner, two coaches at the ends' },
    { img: 'champs-southeast-9u', w: 1254, h: 862, team: 'Stix Southeast 9U', won: 'Gold Crown DFW Winter Championship', slug: '', alt: 'Stix Southeast 9U around a champions banner, three coaches behind them' }
  ];
  // Most wins in 2026, in order. Source: the "2026 Wrapped" posts, facebook.com/StixBaseballTX, Dec 5, 2026.
  S.mostWins = ['10U Black', '2030 Prospects', '11U Black', '2030 Premier', 'Northwest 12U Black'];

  // Older titles, word for word. Source: https://texasstix.com/about-us/team-accomplishments/ (nothing newer than 2018 is on it).
  S.titles = [
    ['2018', [['14U', ['ASE Pre-Season Opener Champions (Black)']], ['13U', ['ASE Pre-Season Opener Champions', 'Travel Sports St. Patty’s Smash Champions', 'NTX Slugfest Champions']], ['12U', ['Travel Sports Spring Championship Champions', 'Travel Sports Slugfest Champions (Black)']]]],
    ['2017', [['18U', ['AABC Connie Mack World Series (Black)', 'V-Tool Connie Mack World Series Qualifier Champions (Black)', 'AABC South Plains Regional (Red)', 'AABC Texas State Champions (Red)', 'NTX Southwest Finale Champions (South)']], ['17U', ['BCS USA Baseball Runner-Up (Red)', 'Joplin, MO Premier World Series Runner-Up (South)']], ['16U', ['AABC Mickey Mantle Regional Champions (Black)', 'Perfect Game WWBA Top 32 (Black)']], ['15U', ['Perfect Game Super 25 Regional Champions (Black)']], ['14U', ['Perfect Game World Series Runner-Up (Black)', 'Texas Premier State Champions (Black)', 'Travel Sports Turn 2 Classic Champions (West)', 'Cowboy Classic Champions (Red)']], ['13U', ['Travel Sports Turn 2 Classic Champions (South)', 'NYBC Regional Champions (West)', 'ASE March Madness Champions (South)']], ['11U', ['NYBC Regional Champions (Black)', 'USSSA March Madness NIT Champions (Black)', 'Triple Crown Season Opener Champions (Black)']], ['9U', ['Travel Sports Texas Champions (Black)', 'USSSA Oakley Shootout Champions (Black)']], ['8U', ['Texas Sporting Events April Mash Champions (Black)', 'Travel Sports St. Patty’s Day Smash Champions (Black)']]]],
    ['2016', [['18U', ['AABC South Plains Regional (Black)', 'AABC South Plains Regional Runner-Up (Red)']], ['17U', ['Perfect Game Super 25 Regional Champions (Black)']], ['16U', ['Lubbock, TX Premier World Series Semifinals (South)']], ['14U', ['Texas vs The World Champions (Black)']], ['13U', ['Play the Turf Champions (Red)', 'Tara Sawyer Champions (Black)']], ['12U', ['Weekend Showdown Champions (Black)']]]],
    ['2015', [['18U', ['AABC South Plains Regional Runner-Up (Black)', 'AABC South Plains Regional (Red)']]]],
    ['2014', [['18U', ['AABC South Plains Regional (Black)']], ['17U', ['Perfect Game WWBA 5th Place (Black)']], ['16U', ['Perfect Game WWBA 5th Place (Black)']], ['13U', ['Mother’s Day Tournament Champions (Black)']], ['10U', ['Pony Elite Tournament Champions (Black)']]]],
    ['2013', [['18U', ['AABC Connie Mack World Series (Black)', 'AABC South Plains Regional Champions (Black)', 'AABC Texas State Champions (Black)']], ['13U', ['Nation’s Baseball Championship Champions (Black)']], ['12U', ['NTX USSSA Spring Classic Runner-Up (Black)', 'Triple Crown Lone Star Classic Runner-Up (Black)']]]],
    ['2012', [['18U', ['AABC South Plains Regional Champions (Black)', 'AABC Texas State Champions (Black)']], ['17U', ['North Texas Premier State Champions (Black)']], ['14U', ['USSSA State Champions (Black)']], ['12U', ['USSSA Santa Cop Champions (Black)', 'Super Series State Champions (Red)', 'Triple Crown Fall State Champions (Red)', 'Travel Sports Champions (Black)']], ['11U', ['USSSA Memorial Day Champions (Red)', 'USSSA NIT Champions (Red)', 'TCR Summer Slam Champions (Black)']]]]
  ];
  // Drafted and signed. Source: https://texasstix.com/alumni/pro-player-archive/ and https://texasstix.com/stix-drafted/
  // Noah Syndergaard: the archive page says Mets, the club's awards page says No. 38 to Toronto. The awards page is right.
  // name | team | round (FA = signed as a free agent) | note
  S.pros = [
    ['2026', ['Jaxon Willits|Angels|5th', 'Ryne Rodriguez|Dodgers|14th', 'Rylan Alaniz|Diamondbacks|17th', 'Jack Byers|Tigers|17th', 'Lane Haworth|Phillies|18th', 'Drew Detlefsen|Padres|FA']],
    ['2025', ['Eli Willits|Nationals|No. 1', 'Owen Proksch|Rangers|9th', 'Matthew Boughton|White Sox|11th', 'Dylan Crooks|Rockies|15th', 'Damian Bravo|Giants|15th']],
    ['2024', ['Dasan Hill|Twins|2nd', 'Hudson White|Red Sox|9th', 'Zach Cawyer|Royals|11th', 'Miguel Santos|White Sox|FA']],
    ['2023', ['Homer Bush Jr|Padres|4th', 'Trennor O’Donnell|Red Sox|8th', 'Paul Bonzagni|Rangers|12th', 'Will Johnston|A’s|13th', 'Elijah Nunez|Nationals|14th', 'Dylan Schlaegel|Red Sox|17th', 'Jacob Gholston|Brewers|17th', 'Kade Bragg|Twins|17th']],
    ['2022', ['Jimmy Crooks|Cardinals|4th', 'Kohl Drake|Rangers|11th', 'Matt Hickey|Cardinals|15th', 'Brett Squires|Royals|FA']],
    ['2021', ['AJ Smith-Shawver|Braves|7th|Played his first big league game in 2023.', 'Dylan Neuse|Twins|17th', 'Phillip Sikes|Red Sox|18th']],
    ['2020', ['Bryce Elder|Braves|5th|An All-Star in 2023.']],
    ['2019', ['Matt Canterino|Twins|2nd', 'Jordan Cannon|Orioles|10th', 'Hunter Markwardt|Phillies|13th', 'Bodi Rascon|Padres|14th', 'Jack Cushing|A’s|22nd']],
    ['2017', ['Tyler Coolbaugh|Orioles|36th', 'Nolan Brown|White Sox|FA']],
    ['2016', ['Ulysses Cantu|Indians|6th', 'Ty Damron|A’s|15th|Picked in 2013 too, by the Dodgers.', 'Holden Cammack|Cubs|16th', 'Dimas Ojeda|Mariners|17th', 'Dalton Brown|Brewers|30th', 'Trevor Simms|Diamondbacks|32nd', 'Michael Chambers|Mets|40th', 'Enrique Oquendo|Angels|FA']],
    ['2015', ['Taylor Hearn|Nationals|5th|Picked four times: 2012, 2013, 2014 and 2015.']],
    ['2014', ['Tejay Antone|Reds|5th|Picked in 2012 too, by the Mets.', 'Connor Buchmann|Yankees|11th']],
    ['2013', ['Hunter Lockwood|Rays|11th|Picked in 2011 too, by the Angels. He is one of the owners now.', 'Duncan McAlpine|Tigers|16th', 'Paul Hendrix|Indians|18th|Picked in 2012 too, by the Indians.']],
    ['2012', ['Caleb Hamrick|Indians|8th']],
    ['2011', ['Ryan Turner|Rays|32nd|Picked in 2010 too, by the Braves.']],
    ['2010', ['Noah Syndergaard|Blue Jays|No. 38']]
  ];

  // Coaches by age. Source: https://texasstix.com/about-us/coaches/ (edited Dec 15, 2026). The club prints them by age, never by team color.
  S.coaches = [
    { id: 'dfw', name: 'DFW', run: 'High school: Shane Davenport and Nick Heitz. 14U: Shane Davenport and Josh Beasley. 13U: Josh Beasley. 12U and down: Brian Capps.', ages: [['18U', 'Casey Johnson, Evan Mistich'], ['17U', 'Travis Summerlin, Luke Risenhoover, Terrance Green'], ['16U', 'Cody Cramer, Mike Smith, Kegan Branum'], ['15U', 'Ryan Fuentes, Billy Jordan'], ['14U', 'Omar Turner, Noah Mahoney, Dalton Algiene, Colby Kroutil'], ['13U', 'Derek Stallworth'], ['12U', 'Brandon Place, David House, Hunter Lockwood, Cal Smallwood'], ['11U', 'John Badylak, Elvis Gallegos, Josh Beasley'], ['10U', 'Brian Capps'], ['9U', 'Elvis Gallegos, Jeremy Northcutt']] },
    { id: 'north', name: 'North', run: 'Director: Alan Jordan. High school teams: Hunter Lockwood.', ages: [['17U', 'Matt Decker'], ['16U', 'Michael Snapp, Jarrett Sandridge'], ['15U', 'Hunter Lockwood, Dennis Cook, Josh Wheeler'], ['11U', 'Rick Kervin, Will Sorenson']] },
    { id: 'south', name: 'South', run: 'Directors: Nate Phillips and Hunter Lockwood.', ages: [['18U', 'Brian Donley'], ['17U', 'Alex Thornton'], ['16U', 'Roger Ibarra'], ['15U', 'Nate Phillips'], ['13U', 'Roger Ibarra'], ['12U', 'Nate Phillips, Brian Donley'], ['10U', 'Alex Thornton'], ['9U', 'Nate Phillips, Brian Donley']] }
  ];
  // On the coaches page and on the college list too. Name matches between two of the club's own pages, nothing more is claimed.
  S.both = [['Roger Ibarra', '2008', 'Northwood University'], ['Matt Decker', '2010', 'Northern Oklahoma'], ['Alex Thornton', '2010', 'University of Dallas'], ['Hunter Lockwood', '2011', 'Oklahoma'], ['Dalton Algiene', '2013', 'Northeast Texas'], ['Luke Risenhoover', '2017', 'North Lake College']];

  // The November 2026 tryouts for the 2027 season. Source: https://texasstix.com/tryouts/ (edited Nov 18, 2026). All past.
  // day | field | town | sessions: [from, to, time] | who | which places it was for (hs is the high school program)
  S.november = [
    { d: '4', at: 'Godley High School', town: 'Godley', s: [[10, 14, '6:00', 'south'], [15, 18, '7:30', 'hs south']], who: 'Nate Phillips' },
    { d: '5', at: 'Legacy Park', town: 'Decatur', s: [[7, 10, '6:00', 'northwest'], [11, 14, '7:15', 'northwest']], who: 'Connor Berry' },
    { d: '7', at: 'Frisco', town: '', s: [[9, 10, '10:00', 'northeast'], [11, 12, '11:30', 'northeast'], [13, 14, '1:00', 'northeast']], who: 'Alan Jordan' },
    { d: '8', at: 'Denton Guyer High School', town: 'Denton', s: [[10, 14, '10:00', 'north'], [15, 18, 'noon', 'hs north']], who: 'Hunter Lockwood' },
    { d: '8, 15', at: 'Legacy Park', town: 'Decatur', s: [[7, 10, '3:00', 'northwest'], [11, 14, '4:30', 'northwest']], who: 'Connor Berry' },
    { d: '9', at: 'Oak Grove Park', town: 'Grapevine', s: [[9, 10, '6:00', 'dfw'], [11, 12, '7:30', 'dfw']], who: 'Brian Capps' },
    { d: '10', at: 'Oak Grove Park', town: 'Grapevine', s: [[13, 14, '6:00', 'dfw'], [15, 15, '7:30', 'hs']], who: 'Josh Beasley' },
    { d: '11', at: 'Oak Grove Park', town: 'Grapevine', s: [[15, 18, '6:30', 'hs']], who: '' },
    { d: '12', at: 'Station 63', town: 'Mansfield', s: [[8, 11, '6:00', 'southeast', 'field 4'], [12, 14, '6:30', 'southeast', 'field 4']], who: 'Shane Davenport' },
    { d: '17', at: 'Valley Ridge Park', town: 'Cedar Hill', s: [[9, 11, '6:00', 'southeast', 'field 3'], [12, 14, '7:30', 'southeast', 'Porter Field']], who: 'Justin Neef' }
  ];
  S.span = function (x) { return x[0] === x[1] ? x[0] + 'U' : x[0] + 'U' + (x[1] - x[0] === 1 ? ' and ' : ' to ') + x[1] + 'U'; };

  // The pages this club should have (rulebook section 6). The menu and footer read this list.
  S.pages = [
    ['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['stix-v-stix.html', 'Stix v Stix'], ['champions.html', 'Champions'],
    ['college.html', 'College list'], ['pros.html', 'Drafted'], ['players.html', 'For college coaches'],
    ['coaches.html', 'Coaches'], ['photos.html', 'Photos'], ['about.html', 'About the club'], ['contact.html', 'Contact']
  ];
  g.STIX = S;
})(typeof window !== 'undefined' ? window : globalThis);
