/* OC Premier Baseball sample site: content.
   Page content comes from the newest public copy of each club page. Dates are noted beside each block. */
window.OCP = {
  club: 'OC Premier Baseball',
  // ocpremierbaseball.com home page, live, Dec 24 2026
  phone: '714-473-9327', tel: '+17144739327', email: 'jasoncorapci@gmail.com',
  facebook: 'https://www.facebook.com/OCPremierBaseball/',
  town: 'Anaheim Hills, California',

  // ocpremierbaseball.com/travel-team-program/high-school-travel-program/ (copy of Jun 20 2024)
  hs: {
    uniform: 159, admin: 159,
    // "2022 Senior Class has (7) Division 1 Baseball Commits", same page
    class22: [['Max Lane', 'Harvard'], ['Austin Overn', 'USC'], ['Jack Burke', 'USC'], ['Chris Grothues', 'UCLA'], ['Riley Kelly', 'UC Irvine'], ['Jack Meek', 'Cal State Fullerton'], ['Brady Schrank', 'Hawaii']],
    events: [
      ['ev-invite', 'College invite games'], ['ev-usa', 'USA West Championships', '14U to 17U'],
      ['ev-fire', 'Firecracker', '15U, 16U, 17U'], ['ev-team1', 'Team One events', '15U, 17U'],
      ['ev-pbr', 'PBR tournaments', '14U to 17U'], ['ev-pg', 'Perfect Game events'],
      ['ev-college', 'College team camps'], ['ev-scrim', 'Scrimmages'],
      ['ev-lb', 'Long Beach Showcase', 'Underclass'], ['ev-aabc', 'AABC state tournaments']
    ]
  },
  // /youth-travel-program/ (copy of Jun 20 2024) and /12u/, /13u/, /14u/ (copies of Jun 20 and 21 2024)
  youth: { season: 915, gear: 159, events: ['AAU', 'Xtreme Diamond Sports', 'USSSA', 'USA Baseball', 'CCYB', 'Scrimmages'] },
  // camp: 2025 flyer on the club's Facebook page (Feb 27 2025) for price, ages, hours, places, ratio.
  // discounts and policies: /summer-camps/ (copy of Dec 5 2022).
  camp: {
    price: 250, ages: '5 to 12', hours: 'Monday to Friday, 8:30 AM to 1:00 PM', ratio: '7 to 1',
    weeks: [
      { id: 'camp-1', town: 'Anaheim Hills', place: 'Anaheim Hills Little League', at: 'Crescent Elementary', last: 'July 7 to 11, 2025' },
      { id: 'camp-2', town: 'Villa Park', place: 'Villa Park Little League', at: 'Cerro Villa Middle School', last: 'July 14 to 18, 2025' }
    ]
  },
  // /private-instruction/ (copy of Dec 5 2022)
  lessons: {
    packs: [{ id: 'les-6', n: 6, price: 249 }, { id: 'les-12', n: 12, price: 469 }],
    hit: ['Confidence at the plate', 'Stance and stride', 'Hand set up and grip', 'A short, direct swing path', 'Head placement', 'Getting to full power'],
    field: ['Footwork', 'Double play turns and pivots', 'Arm angles', 'Soft hands', 'First step and angles to ground balls', 'Using the lower half to throw']
  },

  // 13U level: /13u/ page. 12U: /12u/ page. Titles: Facebook posts Jan 7 2024 and Feb 2 2020, 13U page champion photos 2018, club post Mar 18 2014
  teams: [
    { id: 'hs', tag: '15U<br>to 18U', name: 'High school program', page: 'high-school.html', art: 'hs', photo: 'hs-2023-ballpark', when: 'Fall 2023',
      line: 'Regional showcases, tournaments and scrimmages for every type of player. No monthly fee.', go: 'How the program works' },
    { id: '2028', tag: '2028', name: 'Class of 2028', page: 'team.html', art: 'grove', nums: [2, 9, 17, 23, 42, 55, 7, 12, 24, 31, 44, 5, 16, 35, 66],
      line: 'High school juniors. Five Tool lists 26 players.', go: 'Roster and results' },
    { id: '14u', tag: '14U', name: '14U', age: '14U', art: 'youth', photo: '14u-ncs-2024', when: 'January 2024',
      line: '14U Gray won the NCS Ring in the New Year tournament in January 2024.', go: 'Titles, photos and prices', add: 'y-14',
      titles: [['NCS Ring in the New Year', 'January 2024', '4 wins, 0 losses', ['Won the final 4 to 3 over BPA Wallbangers', 'Allowed 6 runs all weekend']],
        ['Xtreme Diamond Sports', 'February 2020', 'Champions', ['The 2020 14U team, under the lights']]], photo2: '14u-xtreme-2020' },
    { id: '13u', tag: '13U', name: '13U', age: '13U', art: 'camp', photo: '13u-xtreme-oct-2018', when: 'October 2018',
      line: 'Major level and AA to AAA baseball.', go: 'Titles, photos and prices', add: 'y-13',
      titles: [['Xtreme Diamond Sports', 'Fall 2018', 'Champions 3 times', ['October 6 and 7', 'October 27 and 28', 'November 3 and 4']],
        ['Triple Crown, Arizona', 'March 2014', '6 wins, 0 losses', ['13U Gray beat the OC Smash 12 to 8 in the final']]], photo2: '13u-xtreme-nov-2018' },
    { id: '12u', tag: '12U', name: '12U', age: '12U', art: 'lessons', line: 'Local scrimmages, CCYB and a few tournaments.', go: 'Ask about a spot' }
  ],
  // events.fivetool.org, team page "OC Premier 2028", read Dec 24 2026
  summer: [
    ['OC Summer Bash', 'July 2026', '2 wins, 1 loss, 1 tie', ['Beat Dirt Dawgs 14 to 3', 'Beat ZT Coachella 11 to 6', 'Tied Canes Denver 2028 Gold 4 to 4']],
    ['OC Summer Classic', 'June 2026', '2 wins, 1 loss', ['Beat West Coast Prospects 10 to 2', 'Beat USA Prime San Diego 16U 4 to 3']]
  ],

  // events.fivetool.org team page "OC Premier 2028", read Dec 24 2026: number, name, class, position, second position, bats/throws
  roster: [
    [2, 'Logan Jonsef', 2028, 'RHP', '', 'R/R'], [3, 'Andrew Lai', 2028, 'C', '3B', 'R/R'], [5, 'Ruben Lopez Jr.', 2028, 'OF', 'RHP', 'R/R'],
    [6, 'Gavin Martinez', 2028, 'OF', 'RHP', 'R/R'], [7, 'Zach Villareal', 2028, 'LHP', '1B', 'R/L'], [8, 'Joe Suzuki', 2028, 'CF', 'OF', 'R/R'],
    [9, 'Cael Dodson', 2028, 'C', 'UT', 'R/R'], [11, 'Gianni Nino', 2028, 'OF', 'RHP', 'R/R'], [12, 'Bronson Acosta', 2028, 'C', '1B', 'R/R'],
    [13, 'Caleb Rogers', 2028, 'UT', 'RF', 'R/R'], [14, 'Daniel Elkins', 2028, 'C', 'OF', 'R/R'], [15, 'Leonardo Galvan', 2028, 'OF', '', 'R/R'],
    [16, 'James Fernandez', 2028, 'CF', 'RHP', 'R/R'], [17, 'Christopher Shen', 2028, '1B', 'OF', 'L/L'], [23, 'Lincoln Beck', 2028, 'MIF', 'OF', 'R/R'],
    [24, 'Lucas Hill', 2028, '3B', 'RHP', 'R/R'], [25, 'Wyatt Iachelli', 2028, 'OF', '2B', 'R/R'], [27, 'Nolan Clark', 2029, 'MIF', '3B', 'R/R'],
    [30, 'Matthew Nguyen', 2028, '1B', 'UT', 'R/R'], [31, 'Elijah Joung', 2028, '1B', 'LHP', 'L/L'], [32, 'Jason Saine Jr.', 2028, 'CF', 'LHP', 'R/L'],
    [35, 'Carson Pena', 2028, 'MIF', '', 'R/R'], [42, 'Roman Goluboff', 2028, 'SS', 'UT', 'R/R'], [44, 'Jackson Tipre', 2028, '2B', '3B', 'R/R'],
    [55, 'Mason Foran', 2028, '3B', 'RHP', 'R/R'], [66, 'Nolan Balingit', 2028, 'RHP', '3B', 'R/R']
  ],
  pos: { RHP: 'Right handed pitcher', LHP: 'Left handed pitcher', C: 'Catcher', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', MIF: 'Middle infield', OF: 'Outfield', CF: 'Center field', RF: 'Right field', UT: 'Utility' },

  // fields named on the 12U, 13U and 14U pages (Jun 2024) and the 2025 camp flyer
  places: ['Canyon High School', 'Yorba Regional Park', 'Anaheim Hills Little League', 'Villa Park Little League', 'Brea High School', 'Esperanza High School', 'A2D facility in Orange'],

  // The three big leaguers: class, high school, college and draft from the club's alumni page (copy of Dec 5 2022)
  // and its Kemp posts (Jan 26 2018 and Jul 25 2025). Debuts: en.wikipedia.org player pages. Melton extension: mlb.com, Nov 2026. Duran trade: mlb.com, Dec 1 2026.
  majors: [
    { id: 'duran', last: 'Duran', name: 'Jarren Duran', cls: 2015, hs: 'Cypress High School', col: 'Long Beach State', art: 'duran', dark: 1,
      sign: 'Seventh round pick, Boston, 2018', big: 'First big league game July 17, 2021', extra: 'MVP of the 2024 All-Star Game. Traded to San Diego in December 2026' },
    { id: 'melton', last: 'Melton', name: 'Troy Melton', cls: 2018, hs: 'Canyon High School', col: 'San Diego State', art: 'melton', dark: 1,
      sign: 'Fourth round pick, Detroit, 2022', big: 'First big league game July 23, 2025', extra: 'Signed a six year extension with Detroit in November 2026' },
    { id: 'kemp', last: 'Kemp', name: 'Otto Kemp', cls: 2018, hs: 'Troy High School', col: 'Point Loma Nazarene', art: 'kemp', dark: 0,
      sign: 'Signed by Philadelphia as a free agent, 2022', big: 'First big league game June 7, 2025', extra: 'Played his travel ball here in the high school off season' }
  ],
  // The others the club's alumni page lists as drafted or signed. Schales: mlb.com. Charpie: ysusports.com coach page
  pros: [
    ['Christian Ciuffetelli', 2018, 'Signed with Washington'], ['Jimmy Endersby', 2016, 'Signed with Houston, 2020'],
    ['Matt Hammonds', 2013, 'Drafted by Baltimore, 2017'], ['Trevor Charpie', 2012, 'Signed with Tampa Bay, 2017. Now head coach at Youngstown State'],
    ['Austin McGeorge', 2013, 'Seventh round, New York Mets, 2016'], ['Tyler Alamo', 2013, '24th round, Chicago Cubs'],
    ['Brian Schales', 2014, '107th pick overall, Miami, 2014']
  ],

  // class: [name, high school or '', where he went]
  // 2026: club home page, live. 2025 and 2024: club home page copies of Nov 18 2024, Apr 13 2024 and Oct 1 2023; Alvarez, Mellana and Nathan Hunter: events.fivetool.org team page "OC Premier 2024".
  // 2023: alumni page (Dec 5 2022) and home page copy of Jun 6 2023. 2022 and older: alumni page (Dec 5 2022); high schools for 2018 to 2022 from the club's commitment posts.
  alumni: {
    2026: [['Jaxon Foshay', 'Foothill', 'Coast Guard Academy'], ['Noah Hunter', '', 'Washington State'], ['Nico Viramontes', '', 'Adams State']],
    2025: [['Gabe Yoon', 'Beckman', 'Bethel'], ['Luke Gordon', 'Ocean View', 'Bethel'], ['J.T. Lewis', 'Ocean View', 'Grand Canyon'], ['Braedon Hobson', 'Edison', 'San Francisco'], ['Adam Ujiie', '', 'Army West Point']],
    2024: [['Garrett Davidson', '', 'UC San Diego'], ['Tyler Hawkins', 'Foothill', 'Bucknell'], ['Austin Duarte', 'Canyon', 'Cal Poly Pomona'], ['Alejandro Ducreux', 'St. John Bosco', 'Occidental'], ['Aiden Alvarez', '', 'UC Irvine'], ['PJ Mellana', '', 'Eastern'], ['Nathan Hunter', '', 'Concordia Irvine']],
    2023: [['Zach Brown', '', 'Ohio State'], ['Andrew Parker', '', 'Cal State Northridge'], ['Caiden Christianson', '', 'Cal State Bakersfield'], ['J.P. Sova', '', 'Concordia Irvine'], ['Matthew Kuromoto', 'Woodbridge', 'Chapman'], ['Ty Cowley', '', 'Biola'], ['Evyn Lewis', '', 'Lewis & Clark']],
    2022: [['Austin Overn', '', 'USC'], ['Max Lane', 'Corona del Mar', 'Harvard'], ['Chris Grothues', 'Servite', 'UCLA'], ['Riley Kelly', 'Tustin', 'UC Irvine'], ['Jack Meek', 'Sonora', 'Cal State Fullerton'], ['Brady Schrank', 'Foothill', 'Hawaii'], ['Jack Burke', 'Villa Park', 'Cypress College']],
    2021: [['Ben Miltko', 'Servite', 'Davidson, Cypress College'], ['Brady Childs', '', 'Drury'], ['Josh Castillo', '', 'Cal State Dominguez Hills'], ['Scott Kato', '', 'Cal State San Bernardino'], ['Caleb Hohman', '', 'Dallas'], ['Andrew Gaspar', 'Canyon', 'Dallas'], ['Zach Yates', '', 'Westmont'], ['Lucas Welch', '', 'Claremont McKenna'], ['J.B. Sebastiano', 'Yorba Linda', 'Methodist'], ['Brett Eskelson', 'Canyon', 'George Fox'], ['Ryan Eastham', '', 'Arizona Christian']],
    2020: [['Christian Rodriguez', 'Orange Lutheran', 'Cal State Fullerton'], ['Drake Frize', 'Orange Lutheran', 'San Diego'], ['Luca Martinez', '', 'Washington State'], ['Brandon Heidal', 'Orange Lutheran', 'Oakland'], ['Tristan Dupont', 'Beckman', 'Cal Lutheran']],
    2019: [['Caden Connor', 'Orange Lutheran', 'Cal State Fullerton'], ['Gavin Kennedy', 'Ocean View', 'Cal State Fullerton'], ['Connor Clift', '', 'Cal Baptist, USC'], ['Knolton Clark', '', 'Purdue, Santa Ana College, Kansas'], ['Jonathon Guzman', 'Orange Lutheran', 'San Diego State'], ['Aaron Casillas', '', 'Cal State Bakersfield, Cal Poly'], ['Kyle Ashworth', 'Foothill', 'Cal Poly, Santa Ana College, Long Beach State'], ['Max Snyder', '', 'Siena'], ['William St. Marseille', '', 'Cal Baptist'], ['Spencer Rasmussen', '', 'Azusa Pacific'], ['Derek Delgado', '', 'Concordia'], ['Grant Lockwood', '', 'Cal Poly Pomona'], ['Tommy Senne', '', 'Concordia Ann Arbor'], ['Cade Schaetzl', '', 'Cal State Monterey Bay'], ['Jeffrey Quezada', 'Woodbridge', 'San Francisco State'], ['Dean Morrison', '', 'Cal Lutheran'], ['Abel Plascencia', '', 'La Sierra'], ['Luke Tillitt', 'Orange Lutheran', 'Westmont'], ['Nolan Upchurch', '', 'Occidental']],
    2018: [['Troy Melton', 'Canyon', 'San Diego State'], ['Otto Kemp', 'Troy', 'Point Loma Nazarene'], ['Christian Ciuffetelli', '', 'Oregon'], ['Justin Simpson', '', 'Golden West College, Central Michigan'], ['Griffin Selby', '', 'Sacramento State, Santa Ana College, Wagner'], ['Jacob Ota', 'Canyon', 'Puget Sound'], ['Andrew Schultz', 'El Dorado', 'Hope International'], ['Andy Concialdi', '', 'Hope International'], ['Dean Watson', 'Villa Park', 'La Verne']],
    2017: [['Jake Lopez', 'Villa Park', 'Long Beach State'], ['Max Miller', 'Yorba Linda', 'Cal State Fullerton'], ['Cole Pofek', 'JW North', 'UC Riverside'], ['Trevor Lukkes', 'Foothill', 'Ohio'], ['Connor Montgomery', 'Canyon', 'Northern Illinois, Chapman'], ['Max Lyster', 'Troy', 'Occidental'], ['Nick Sova', 'Canyon', 'Santa Ana College, Hope International'], ['Hayden Prahl', 'Yorba Linda', 'Santa Ana College'], ['Trevor Worden', 'Foothill', 'Santa Ana College'], ['Beau Turner', 'Canyon', 'Irvine Valley College']],
    2016: [['Dillon Brown', 'Foothill', 'Cal State Fullerton'], ['Jimmy Endersby', 'Orange', 'Cal State Fullerton, Concordia'], ['Cole Spear', 'Orange Lutheran', 'UC Irvine'], ['Aaron Simpson', 'Servite', 'San Diego, Ball State'], ['Micah Pries', 'JSerra', 'Point Loma Nazarene'], ['Omar Myzel', 'La Mirada', 'Cal State San Bernardino'], ['Shawn Dumser', 'La Mirada', 'Hope International'], ['Austin Ruiz', 'Diamond Ranch', 'Azusa Pacific, Pasadena City College'], ['Andy Martinez', 'Cypress', 'Santa Ana College']],
    2015: [['Jarren Duran', 'Cypress', 'Long Beach State'], ['Dylan Doherty', 'Foothill', 'Cal Poly'], ['Andrew Mendonca', 'Santa Margarita', 'Chapman'], ['Brandon Vogel', 'Villa Park', 'La Verne'], ['Austin Reynolds', 'Canyon', 'Irvine Valley College, Concordia'], ['Sam Eggenburg', 'Yorba Linda', 'Orange Coast College'], ['Brandon Chambers', 'Canyon', 'Irvine Valley College'], ['Derek Reilly', 'El Dorado', 'Santa Ana College']],
    2014: [['Chris Prescott', 'Canyon', 'Cal State Fullerton'], ['Dillon Miyashiro', 'Santa Margarita', 'Azusa Pacific'], ['Tyler Place', 'Troy', 'Cal State San Marcos'], ['Andrew Ramos', 'Orange', 'Santa Ana College'], ['Brian Schales', '', 'Drafted by Miami']],
    2013: [['Trent Paddon', 'Yorba Linda', 'Oregon, Cal State Fullerton'], ['Austin McGeorge', 'Canyon', 'Long Beach State'], ['Dalton Frize', 'Orange Lutheran', "Saint Mary's"], ['John Montgomery', 'JSerra', 'Eastern Michigan'], ['Mario Losi', 'Canyon', 'Valparaiso'], ['Joe Van Marter', 'Canyon', 'Cypress College, Houston Baptist'], ['Brad Rinehart', 'Orange Lutheran', 'Cal Baptist'], ['Matt Hammonds', 'Orange Lutheran', 'Sonoma State'], ['Tyler Alamo', 'Cypress', 'Drafted by the Cubs']],
    2012: [['Tanner Bily', 'JSerra', 'UC Davis'], ['Trevor Charpie', 'JSerra', 'Nevada'], ['Troy Baird', 'Canyon', 'Santa Ana College, Azusa Pacific']],
    2011: [['Jonny Miller', 'Canyon', 'UC Davis, Cypress College, Youngstown State'], ['Parker Starr', 'Canyon', 'Cypress College, BYU']],
    2010: [['Pierce Bily', 'Orange Lutheran', 'UC Irvine, Cypress College, Tennessee']],
    2009: [['Alex Najera', 'Canyon', 'Pepperdine'], ['Joey Boney', 'Canyon', 'Cypress College, Loyola Marymount']]
  },

  // staff posts /dave-lewis/ (copy of Oct 23 2021), team pages (Jun 2024), alumni page
  staff: [
    ['Dave Lewis', '', 'Head coach at Cypress High School from 2000. Cypress finished 2005 with the CIF championship at Anaheim Stadium.', 'dave-lewis'],
    ['Rich Pohle', '', 'Head varsity coach at Brea Olinda High School.'],
    ['Peter Haluska', '', 'Coached the lower levels at Brea Olinda High School.'],
    ['Jimmy Endersby', '', 'Class of 2016, then Cal State Fullerton, Concordia and the Houston organization.']
  ],

  // results: Facebook post Jan 7 2024 (NCS); events.fivetool.org team pages 2024 and 2025; club posts Nov 24 2020, Mar 18 2014, Jan 6 2014, May 19 2013; 13U page champion photos 2018; Facebook Feb 2 2020
  titles: [
    ['May 2024', 'Class of 2025', 'Five Tool SoCal Summer Kickoff', 'Unbeaten', '3 and 0'],
    ['January 2024', '14U Gray', 'NCS Ring in the New Year', 'Champions', '4 and 0'],
    ['June 2022', 'Class of 2024', 'Five Tool Inland Empire Classic', 'Unbeaten', '5 and 0'],
    ['June 2022', 'Class of 2024', 'Five Tool SoCal Kickoff', 'Unbeaten', '4 and 0'],
    ['November 2020', '16U', 'Baseball Showcase Tournament, Arizona', 'Champions', '5 and 0'],
    ['February 2020', '14U', 'Xtreme Diamond Sports', 'Champions', ''],
    ['November 2018', '13U', 'Xtreme Diamond Sports', 'Champions', ''],
    ['October 2018', '13U', 'Xtreme Diamond Sports', 'Champions', 'twice'],
    ['March 2014', '13U Gray', 'Triple Crown, Arizona', 'Champions', '6 and 0'],
    ['March 2014', '10U', 'Triple Crown, Arizona', 'Champions', ''],
    ['January 2014', '10U', 'USSSA New Years', 'Champions', '4 and 0'],
    ['May 2013', '12U', 'CCYB Spring League', 'Champions', '11 and 0']
  ],

  // club home page: live Dec 24 2026, and copies of Nov 18 2024, Apr 13 2024, Oct 1 2023. Duran and Melton: mlb.com. Charpie: ysusports.com, Jun 28 2024
  // last field: a crate label for the three big leaguers on their own stories, otherwise the player's class
  news: [
    ['December 1, 2026', 'Jarren Duran is traded to San Diego', 'Cypress High School, class of 2015, and MVP of the 2024 All-Star Game.', 'duran'],
    ['November 2026', 'Troy Melton signs a six year extension with Detroit', 'Canyon High School, class of 2018. His first big league game was in July 2025.', 'melton'],
    ['March 29, 2026', 'Jaxon Foshay is going to the Coast Guard Academy', 'Jaxon played with the 2026 group all through high school and is a key part of the Foothill High School team.', '26'],
    ['July 25, 2025', 'Otto Kemp makes his big league debut', 'He debuted with Philadelphia on June 7. He was a standout at Troy High School in Fullerton from 2015 to 2018 and played his travel ball here in the off season.', 'kemp'],
    ['November 12, 2024', 'J.T. Lewis commits to Grand Canyon', 'A prominent arm in Orange County high school baseball, out of Ocean View High School.', '25'],
    ['November 12, 2024', 'Luke Gordon commits to Bethel', 'He helped build Ocean View into a strong program, and his defense has been a big part of it.', '25'],
    ['November 12, 2024', 'Gabe Yoon commits to Bethel', 'With us since his freshman year. He helped Beckman win a CIF title in 2024.', '25'],
    ['June 28, 2024', 'An alum takes over a college program', 'Trevor Charpie, class of 2012, pitched in the Tampa Bay organization, coached here for five years, and is now head coach at Youngstown State.', '12'],
    ['February 28, 2024', 'Braedon Hobson commits to San Francisco', 'A powerful arm out of Edison High School in Huntington Beach.', '25'],
    ['February 28, 2024', 'Adam Ujiie commits to Army West Point', 'A talented pitcher and student who will play baseball and serve.', '25'],
    ['February 28, 2024', 'Tyler Hawkins commits to Bucknell', 'Special on the mound and he can hit. A two sport player at Foothill High School.', '24'],
    ['February 28, 2024', 'Austin Duarte commits to Cal Poly Pomona', 'Two years with us and a big part of the 2023 championship team at Canyon High School.', '24'],
    ['February 28, 2024', 'Alejandro Ducreux commits to Occidental', 'He came over from St. John Bosco late in high school and worked through every practice and every game.', '24'],
    ['September 26, 2023', 'Garrett Davidson commits to UC San Diego', 'With us since he was 13. He pitches, plays the outfield and hits.', '24']
  ],

  photos: [
    ['hs-2023-outfield', 'High school team, fall 2023'], ['14u-ncs-2024', '14U Gray, NCS champions, January 2024'],
    ['camp-2023', 'Summer camp at Anaheim Hills Little League, July 2023'], ['hs-2023-ballpark', 'High school team, fall 2023'],
    ['hs-2022-sky', 'High school team, summer 2022'], ['youth-2024', 'Youth team with medals, January 2024'],
    ['14u-xtreme-2020', '14U, Xtreme Diamond champions, February 2020'], ['13u-xtreme-oct-2018', '13U, Xtreme Diamond champions, October 2018'],
    ['13u-xtreme-nov-2018', '13U, Xtreme Diamond champions, November 2018'], ['hs-line-2018', 'OC Premier team, posted 2018']
  ]
};
