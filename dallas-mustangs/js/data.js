// Dallas Mustangs Baseball Club, sample site content.
// Every block names the public page it was read from on December 24, 2026.
// Players 14U and under: first name and last initial only (none are listed here). No schools, sizes, home towns or contact details.
window.DM = {
  // dallasmustangsbaseball.com/contact-us/ and /tryouts/ and /teams/ and /coaches/
  club: {
    name: 'Dallas Mustangs', full: 'Dallas Mustangs Baseball Club', since: 1986,
    sam: { name: 'Sam Carpenter', phone: '(214) 707-3680', tel: '+12147073680', email: 'samc1942@swbell.net' },
    barry: { name: 'Barry Hoffpauir', phone: '(214) 500-3830', tel: '+12145003830', email: 'barry972@sbcglobal.net' },
    yard: { name: 'The Yard', street: '13615 Welch Rd, Suite #104', city: 'Dallas, TX 75244' },
    map: 'https://www.google.com/maps/search/?api=1&query=13615+Welch+Rd+Suite+104+Dallas+TX+75244',
    fb: 'https://www.facebook.com/dallasmustangsbaseball/'
  },

  // Tryouts. Change the dates here and every board, team page and note on the site follows.
  // While a date is still ahead the group session leads the board. Once they have all passed, "By appointment, call Sam" leads.
  // Dates and Saturday times: the club's Facebook post of November 24, 2026. Tuesday nights, who runs them and ages: dallasmustangsbaseball.com/tryouts/.
  tryouts: {
    dates: ['2026-12-05', '2026-12-12'],
    groups: [{ from: 9, to: 13, t: '10:00 AM', h: 10, m: 0 }, { from: 14, to: 18, t: '11:30 AM', h: 11, m: 30 }]
  },

  // Teams: dallasmustangsbaseball.com/teams/ (from: 'list') and the club's own registration page,
  // dallasmustangsbaseball.leagueapps.com/clubteams/4832541-2026-youth-teams (from: 'reg', with the last day of that season).
  // Coach names: /coaches/ lists Sam Carpenter for 18U and Barry Hoffpauir. Casey Fenscke is head coach of the Fenscke team on
  // perfectgame.org (orgid=1745, 2026 season). The others are the names on the club's team list.
  // Phone numbers: /teams/ prints Barry's beside 16U and 11U Hoffpauir only, so every other coach's team goes to Sam.
  teams: [
    { id: '18u-carpenter', age: '18U', name: 'Carpenter', ages: [17, 18], coach: 'Sam Carpenter', call: 'sam', from: 'list' },
    { id: '18u-gilbreath', age: '18U', name: 'Gilbreath', ages: [17, 18], coach: 'Coach Gilbreath', call: 'sam', from: 'reg', ends: '2026-08-31' },
    { id: '16u-hoffpauir', age: '16U', name: 'Hoffpauir', ages: [16], coach: 'Barry Hoffpauir', call: 'barry', from: 'list', roster: true },
    { id: '15u-reyes', age: '15U', name: 'Reyes', ages: [15], coach: 'Coach Reyes', call: 'sam', from: 'reg', ends: '2026-08-31' },
    { id: '14u-cordova', age: '14U', name: 'Cordova', grad: 2029, ages: [14], coach: 'Coach Cordova', call: 'sam', from: 'list' },
    { id: '13u-sanchez', age: '13U', name: 'Sanchez', grad: 2030, ages: [13], coach: 'Coach Sanchez', call: 'sam', from: 'list' },
    { id: '13u-fenscke', age: '13U', name: 'Fenscke', ages: [13], coach: 'Casey Fenscke', call: 'sam', from: 'reg', ends: '2026-12-31' },
    { id: '12u-hoffpauir', age: '12U', name: 'Hoffpauir', grad: 2031, ages: [12], coach: 'Barry Hoffpauir', call: 'barry', from: 'list' },
    { id: '12u-burke', age: '12U', name: 'Burke', ages: [12], coach: 'Coach Burke', call: 'sam', from: 'reg', ends: '2026-12-31' },
    { id: '11u-hoffpauir', age: '11U', name: 'Hoffpauir', grad: 2032, ages: [11], coach: 'Barry Hoffpauir', call: 'barry', from: 'list' },
    { id: '11u-fuentes', age: '11U', name: 'Fuentes', grad: 2032, ages: [11], coach: 'Coach Fuentes', call: 'sam', from: 'reg', ends: '2026-12-31' },
    { id: '10u-sanchez', age: '10U', name: 'Sanchez', grad: 2033, ages: [10], coach: 'Coach Sanchez', call: 'sam', from: 'list' },
    { id: '9u-cordova', age: '9U', name: 'Cordova', grad: 2034, ages: [9], coach: 'Coach Cordova', call: 'sam', from: 'list' },
    { id: '9u-bell', age: '8U/9U', name: 'Bell', grad: 2034, ages: [8, 9], coach: 'Coach Bell', call: 'sam', from: 'list' }
  ],

  // All 13 entries on the same registration page, in its order (each "+ transaction fee").
  // It prints "Payment Plans Available" on every one except the two $300 entries.
  fees: [
    ['Gilbreath 18U', 'January 1 to August 31, 2026', 2750], ['Reyes 15U', 'January 1 to August 31, 2026', 2750],
    ["Mustangs Fuentes '32", 'June 15 to December 31, 2026', 300], ['Burke 12U', 'June 15 to December 31, 2026', 300],
    ['9U/10U Fall', 'July 29 to December 31, 2026', 1400], ['11U/12U Fall', 'July 29 to December 31, 2026', 1400],
    ['Fenscke 13U Fall', 'July 29 to December 31, 2026', 1400], ['Fenscke 12U', 'January 1 to August 31, 2026', 2175],
    ['Hoffpauir 12U', 'January 1 to August 31, 2026', 200], ['Hoffpauir 13U', 'January 1 to August 31, 2026', 200],
    ['Hoffpauir 14U', 'January 1 to August 31, 2026', 200], ['Hoffpauir 15U', 'January 1 to August 31, 2026', 200],
    ['Hoffpauir 16U', 'January 1 to August 31, 2026', 200]
  ],

  // Roster, record and honors: perfectgame.org, team page "Dallas Mustangs Hoffpauir 16", 2026 season (orgteamid=284785, Year=2026).
  // Honors are all 37 rows of its All Tournament list plus its MVP and MVPitcher rows; the 2023 rows are from the club page (orgid=1745).
  // Left blank on purpose, because the Five Tool page for the same team and summer (events.fivetool.org, team c6a82062) prints something else:
  // the numbers of Davies, Hernandez, La Montagne and Mamminga, and the class of Harber. Ask Barry, then fill them in.
  record16: '24-9-1',
  events16: { MO: '16U DFW Metroplex Opener', NT: '16U North Texas Championship at TCU, UTA and DBU', LU: '16U NTX Lumber at DBU', DS: '16U DFW Select Championship at UTA', NI: '16U NTX Invitational at UTA', TC: '16U Texas Championship at DBU', OP: '16U Open at TCU' },
  // name, number, position, bats/throws, class, All Tournament events in 2026, other honors as Perfect Game labels them
  roster: [
    ['Cooper Ayres', '2', 'RHP', 'R/R', 2028, '', [['MVPitcher', '2026 16U DFW Metroplex Opener']]],
    ['Henry Balo', '8', '1B', 'R/R', 2028, 'MO OP', []],
    ['Dylan Barnes', '22', 'LHP', 'R/L', 2028, '', [['MVPitcher', '2023 14U NTX Fall League']]],
    ['Ashton Davies', '', 'LHP', 'L/L', 2029, 'DS', []],
    ['Zachary Fish', '17', 'C', 'R/R', 2028, 'MO TC', []],
    ['Judah Harber', '2', 'SS', 'R/R', '', 'LU', []],
    ['Anthony Hernandez', '', '1B', 'R/R', 2028, '', []],
    ['Daniel Hoffpauir', '1', 'OF', 'R/R', 2028, 'MO LU DS NI TC OP', []],
    ['Harlan Jimenez', '29', 'C', 'R/R', 2028, 'MO NT DS NI', [['MVP', '2026 16U DFW Metroplex Opener']]],
    ['Noah Joseph', '6', 'LHP', 'L/L', 2028, 'MO NT DS NI TC OP', []],
    ['Blake Kruse', '4', 'OF', 'L/L', 2028, 'DS TC', [['MVP', '2023 14U NTX Fall League']]],
    ['Macpherson La Montagne', '', '3B', 'R/R', 2028, 'NT OP', []],
    ['Jack Lattanzio', '', 'LHP', 'L/L', 2028, 'OP', []],
    ['Michael Mamminga', '', 'SS', 'R/R', 2029, '', []],
    ['Peter McGough', '34', 'OF', 'L/R', 2029, 'NI TC', []],
    ['Kingston Parsons', '17', 'RHP', 'R/R', 2029, 'TC', []],
    ['Nathan Pruitt', '10', 'OF', 'R/R', 2028, 'MO NT DS NI', []],
    ['Cy Schneider', '', 'C', 'R/R', 2029, '', []],
    ['Cooper Stockton', '94', '1B', 'R/R', 2028, 'NI TC OP', []],
    ['Andrew Weaver', '3', '3B', 'R/R', 2029, '', []]
  ],

  // Same Perfect Game team page: 2026 16U DFW Metroplex Opener, Haltom City, May 29 to 31, 2026.
  titleRun: [
    ['Cooperstown Cobras 2028', 'Pool play', 10, 6], ['Diablos 2028 Prep', 'Pool play', 8, 5],
    ['Ft. Worth Cats', 'Semifinal', 11, 3], ['TCR Bobcats 2029', 'Championship', 8, 6]
  ],
  // Event names, dates, cities and how far they got: the game list on the same page (the seven events add up to 24-9-1).
  // The Pudge Rodriguez World Classic line is from events.fivetool.org (event 06/16/2026 to 06/21/2026, team page c6a82062, 4-1-0).
  summer16: [
    ['May 29 to 31', '16U DFW Metroplex Opener', 'Haltom City', 'Champions, 4-0'],
    ['June 4 to 7', '16U North Texas Championship at TCU, UTA and DBU', 'Fort Worth', ''],
    ['June 11 to 14', '16U NTX Lumber at DBU', 'Dallas', 'Semifinals'],
    ['June 16 to 21', 'Pudge Rodriguez World Classic', 'Melissa', '4-1'],
    ['June 25 to 28', '16U DFW Select Championship at UTA', 'Arlington', 'Semifinals, 4-1'],
    ['July 9 to 12', '16U NTX Invitational at UTA', 'Arlington', 'Runner up, 5-1'],
    ['July 16 to 20', '16U Texas Championship at DBU', 'Dallas', 'Semifinals'],
    ['July 23 to 26', '16U Open at TCU', 'Fort Worth', 'Runner up, 4-2']
  ],
  // Perfect Game rows: perfectgame.org club page, "Champion (7)". Other rows: the club's Facebook posts and the banners in its own photos.
  titles: [
    [2026, '16U DFW Metroplex Opener', 'Hoffpauir 16U', 'Perfect Game'],
    [2025, 'Premier Prospects champions', 'Hoffpauir', 'Club post, June 2025'],
    [2023, 'Perfect Game Season Opener, undefeated', 'Wilson 12U', 'Club post, September 2023'],
    [2023, '17/18U PGBA Open at DBU', 'Gilbreath 17U', 'Perfect Game'],
    [2023, 'Texas Premier Challenge, 18U division', 'Gilbreath 17U', 'Club post, June 2023'],
    [2023, '16U DFW Select Championship', 'Martin 16U', 'Perfect Game'],
    [2022, '13U DFW PG Fall Super NIT (AAA)', '13 Blue', 'Perfect Game'],
    [2022, '17/18U Texas Championship', 'Green', 'Perfect Game'],
    [2022, '17/18U PGBA Open at DBU and TCU', 'Green', 'Perfect Game'],
    [2022, '16U NTX Premier Championship', 'Hoffpauir 16U', 'Perfect Game']
  ],
  // Perfect Game rows: same club page, "Runner - up (5)", the four since 2022. Other rows: club Facebook posts.
  finals: [
    [2026, 'Five Tool Youth finalist', 'Club post, November 2'],
    [2026, '16U Open at TCU', 'Hoffpauir 16U, July 23 to 26. Perfect Game'],
    [2026, '16U NTX Invitational at UTA, 5-1', 'Hoffpauir 16U, July 9 to 12. Lost the final 5-4. Perfect Game'],
    [2026, 'NCS finalist', 'Hoffpauir. Club post, May 4'],
    [2025, 'NCS finalist', 'Calhoun. Club post, March 23'],
    [2022, '13U BN Fall Championship (AAA)', '13 Blue. Perfect Game'],
    [2022, '17U/18U North Texas Championship at TCU', 'Sharp 17U. Perfect Game']
  ],
  // Older Mustangs teams of the same age, for the team pages: photo id, line for the painted sign, small line.
  // From the title list above, the banners in the club's own photos and the captions on dallasmustangsbaseball.com/about/.
  before: {
    15: ['15u-sharp-2020', 'New Balance Championship banner', '2020, the Sharp team'],
    14: ['14u-hoffpauir-2025', 'The moms coached this one', '14U Hoffpauir, Mother\'s Day weekend, May 2025'],
    13: ['13u-2018', 'Father\'s Day weekend champions', '2018, a 13U team'],
    12: ['12u-wilson-2023', 'Undefeated at the PG Season Opener', '2023, the Wilson team'],
    11: ['ledesma-hurst', '17 to 2 on the board', 'The Ledesma team, in Hurst'],
    10: ['10u-2016', 'Open World Series champions', '2016, Travel Sports Baseball'],
    9: ['9u-shaw-2019', 'Fight for a Cure champions', 'The Shaw team, 9U']
  },

  // Club Facebook posts, facts only (dates are the posting dates).
  news: [
    { d: 'November 24, 2026', t: 'December tryouts at The Yard', b: 'Two Saturdays, December 5 and 12. Ages 9 to 13 at 10:00 AM, ages 14 to 18 at 11:30 AM, no fee. Those two are done. Sam still sets up individual tryouts by phone, text or email.', to: 'tryouts.html', l: 'Set up a tryout' },
    { d: 'November 2, 2026', t: 'Five Tool Youth finalists', b: 'The boys came home from the Five Tool Youth event with the finalist banner and a ring each.', img: 'five-tool-finalist-2026', w: 1212, h: 810, alt: 'Ten young Mustangs in red Dallas jerseys on home plate, holding out their rings behind a Five Tool Youth Finalist banner' },
    { d: 'July 28, 2026', t: 'Hoffpauir closes the summer at 28-10', b: 'Barry Hoffpauir\'s team finished its summer schedule with 28 wins and 10 losses.', to: 'team.html?t=16u-hoffpauir', l: 'See the 16U team' },
    { d: 'July 13, 2026', t: '16U Hoffpauir second at the NTX Invitational', b: 'Five straight wins at the 16U NTX Invitational at UTA, then a 5-4 loss in the final, played at Lupton Stadium at TCU.', to: 'results.html', l: 'See the whole summer' },
    { d: 'June 1, 2026', t: '16U goes 4-0 and wins it', b: 'Four games, four wins, and a Perfect Game title in Haltom City. Harlan Jimenez was MVP and Cooper Ayres was MVPitcher.', to: 'results.html', l: 'See the scores' },
    { d: 'May 4, 2026', t: 'NCS finalists', b: 'Mustangs Hoffpauir reached the final of an NCS tournament.' }
  ],

  // perfectgame.org club page: "MLB Debuted Players"
  mlb: [
    ['Jimmy Crooks', 'Cardinals', 'August 31, 2025', 'C', 2019], ['Jacob Palisch', 'White Sox', 'June 21, 2025', 'LHP', 2017],
    ['Steele Walker', 'Rangers', 'June 5, 2022', 'OF', 2015], ['Antonio Santillan', 'Reds', 'June 13, 2021', 'RHP', 2015]
  ],
  // Same page: "29 Drafted Players", the first 20 of its 29 rows by round. The other nine include one free agent signing. name, round, club, draft year, position
  draft: [
    ['Jett Williams', 1, 'Mets', 2022, 'SS'], ['Kyler Murray', 1, 'Athletics', 2018, 'SS'], ['Peyton Graham', 2, 'Tigers', 2022, 'SS'],
    ['Steele Walker', 2, 'White Sox', 2018, 'OF'], ['Antonio Santillan', 2, 'Reds', 2015, 'RHP'], ['Jimmy Crooks', 4, 'Cardinals', 2022, 'C'],
    ['Eric Cole', 4, 'Royals', 2018, 'OF'], ['Griffin Herring', 6, 'Yankees', 2024, 'LHP'], ['Kyle Johnston', 6, 'Nationals', 2017, 'RHP'],
    ['Creed Willems', 8, 'Orioles', 2021, 'C'], ['Conner McGinnis', 10, 'Yankees', 2025, 'SS'], ['Jordan Cannon', 10, 'Orioles', 2019, 'C'],
    ['Zane Petty', 13, 'Brewers', 2022, 'RHP'], ['Brendan Venter', 13, 'Braves', 2018, '1B'], ['Nic Motley', 14, 'Rockies', 2017, 'C'],
    ['Dylan Crooks', 15, 'Rockies', 2025, 'C'], ['Dylan Schlaegel', 17, 'Red Sox', 2023, 'OF'], ['Caleb Scires', 17, 'Angels', 2017, 'OF'],
    ['Zane Petty', 18, 'Guardians', 2025, 'RHP'], ['Nate Rombach', 18, 'Nationals', 2023, 'C']
  ],
  // perfectgame.org Commitments.aspx?orgid=1745, every class from 2014 to 2028. 241 rows, 223 different players, which matches Perfect Game's own count.
  // name | college | level | class | position
  commits: `Braylon Hubbard|Oklahoma State|D1|2028|SS;Aaden Cargile|Paris Junior College|Juco|2027|RHP;Robbie Ruiz|Hendrix College|D3|2027|SS;Grady Cothrum|Emory|D3|2027|RHP;Jake Settle|William & Mary|D1|2027|SS;Cole Clendaniel|Howard Payne University|D3|2026|3B;Karson Beck|Tyler Junior College|Juco|2026|C;Isaac Hutchinson|Murray State|D1|2026|SS;Adam Alvarez|Galveston College|Juco|2026|SS;Reeves Hardt|Oklahoma Baptist|D2|2026|RHP;Jacob Martinez|Trinity University (Texas)|D3|2026|RHP;Jett Wright|Arizona State|D1|2025|RHP;Lance Martin II|Oklahoma City University|NAIA|2025|RHP;Thomas Mulkern|Lamar|D1|2024|RHP;Jordan Yearby|Arkansas State University Mid-South|Juco|2024|OF;Charlie Schneider|High Point|D1|2024|SS;Camden Harris|Louisiana Tech|D1|2024|OF;Jordan Stribling|Oklahoma|D1|2024|LHP;Joseph Allen|St. Edward's|D2|2024|LHP;Karsen Davis|Tarleton State University|D1|2024|LHP;Tanner Trout|Blinn College|Juco|2024|OF;Thomas Mulkern|Navarro College|Juco|2024|RHP;Jackson Harms|Rose-Hulman Institute of Technology|D3|2024|OF;Patrick Beck Sullivan|New Mexico|D1|2024|RHP;Ben McLean|College of Wooster|D3|2024|C;Samuel Jenkins|Baylor|D1|2024|OF;Robert Hamman|Kansas State|D1|2024|RHP;Kyzer Harrington|Abilene Christian University|D1|2023|SS;Kyzer Harrington|Weatherford College|Juco|2023|SS;Joshua Liu|Wheaton College|D3|2023|SS;Garrett Hartman|North Arkansas College|Juco|2023|C;Tristan Menchaca|Clarendon College|Juco|2023|SS;Owen Stevenson|Southwestern University|D3|2023|1B;Jared White|Tyler Junior College|Juco|2023|RHP;Jonathan Lang|Emory|D3|2023|OF;Dylan Steele|Amarillo College|Juco|2023|C;Wesley Scott|Ouachita Baptist|D2|2023|SS;Jacob Hamilton|Southeastern Illinois College|Juco|2023|SS;Arthur Ruff|University of Texas at Dallas|D2|2023|RHP;Jackson Murcer|Cisco Junior College|Juco|2023|1B;Walker Freeman|McLennan CC|Juco|2023|OF;Aiden Hatton|LeTourneau University|D3|2023|3B;Benjamin Schroeder|College of Southern Nevada|Juco|2023|RHP;Bosten Dwinell|Grayson County College|Juco|2023|LHP;Brooks Dwinell|Grayson County College|Juco|2023|C;Tyler White|Texas A&M|D1|2023|RHP;Dylan Schlaegel|Dallas Baptist|D1|2023|OF;Jackson Rooker|Tennessee Tech|D1|2023|3B;Logan Myers|University of Texas at Arlington|D1|2023|OF;Blake Julius|Oklahoma State|D1|2023|RHP;Cooper Schneider|Stephen F. Austin|D1|2022|OF;Dante Cano|University of Texas at Arlington|D1|2022|LHP;Jonathan Lowe|Tyler Junior College|Juco|2022|3B;Erick Roberts|Mary Hardin-Baylor|D3|2022|RHP;Nicholas Gilbreath|Centenary|D3|2022|1B;Thomas Hakimian|Loyola University (Louisiana)|NAIA|2022|LHP;Cameron Saleh|Amarillo College|Juco|2022|3B;Corbyn Torti|Arlington Baptist|NAIA|2022|C;Jake Dempsey|University of the Ozarks|D3|2022|C;Zane Petty|Texas Tech|D1|2022|RHP;Cayden Snelgrove|Austin College|D3|2022|RHP;Dorian Reyes|Midway University|NAIA|2022|LHP;Drake Dowd|Navarro College|Juco|2022|LHP;Austin Page|Amarillo College|Juco|2022|C;Cooper Schneider|Dodge City CC|Juco|2022|OF;Caleb Perry|Northwestern State|D1|2022|RHP;Jett Williams|Mississippi State|D1|2022|SS;Hunter Holt|Angelo State|D2|2022|OF;Peyton Shaffer|Navarro College|Juco|2022|1B;Andrew Tellia|Weatherford College|Juco|2022|SS;Cash Riley III|LSU - Eunice|Juco|2022|OF;Braedyn Cunningham|University of Houston|D1|2022|RHP;Davis Baker|Pennsylvania|D1|2022|SS;Zach Erdman|Texas Tech|D1|2022|LHP;Griffin Herring|Louisiana State|D1|2022|LHP;Robert Fortenberry|Mississippi State|D1|2021|LHP;Robert Fortenberry|Weatherford College|Juco|2021|LHP;Conner McGinnis|University of Houston|D1|2021|SS;Conner McGinnis|Blinn College|Juco|2021|SS;Trenton Bush|Prairie View A&M|D1|2021|3B;Trenton Bush|Grayson County College|Juco|2021|3B;Max Galvin|Oklahoma State|D1|2021|OF;Kevin Duran|Weatherford College|Juco|2021|SS;Colton Warren|Texas Rio Grande Valley|D1|2021|3B;Lucas Terilli|East Central CC|Juco|2021|OF;Caden Greanead|Navarro College|Juco|2021|SS;Trevor Packan|East Central CC|Juco|2021|OF;Ty Johnson|Dallas|D3|2021|3B;Aiken Owens|East Texas Baptist University|D3|2021|1B;Jaxon James|Northern Oklahoma College-ENID|Juco|2021|LHP;Jake Carvajal|Northern Colorado|D1|2021|RHP;Jake Jennings|University of Texas at Dallas|D2|2021|RHP;Zachary Kennedy|Grinnell|D3|2021|RHP;Jackson McDonald|Lyon College|NAIA|2021|3B;Trevor Stegman|Texas A&M|D1|2021|1B;Cooper Hrbacek|McLennan CC|Juco|2021|RHP;Jaylon Lee|Cisco Junior College|Juco|2021|LHP;Jackson Hall|Maryville College (Tennessee)|D3|2021|C;Todd Baffa|Seward County CC|Juco|2021|SS;Shun Mizuno|Macalester|D3|2021|RHP;Max Galvin|Miami-Dade College|Juco|2021|OF;Caden Fiveash|Northern Oklahoma College-Tonkawa|Juco|2021|SS;Jj Luna|West Texas A&M|D2|2021|LHP;Dylan Crooks|Paris Junior College|Juco|2021|C;Blake McEwan|Grayson County College|Juco|2021|RHP;Trent McCown|Odessa College|Juco|2021|1B;Raef Wright|Northeast Texas CC|Juco|2021|OF;Colton Warren|Northeast Texas CC|Juco|2021|3B;Kaston Mason|University of Texas at Tyler|D2|2021|1B;Adam Byrd|Abilene Christian University|D1|2021|OF;Chayton Krauss|Grayson County College|Juco|2021|1B;Preston Havenor|Air Force|D1|2021|C;Creed Willems|TCU|D1|2021|C;Sterling Sutcliffe|Incarnate Word|D1|2020|SS;Sterling Sutcliffe|Hutchinson CC|Juco|2020|SS;Noah Boughton|Dallas Baptist|D1|2020|C;Noah Boughton|Weatherford College|Juco|2020|C;Jake Blaede|Dallas College Richland Campus|Juco|2020|LHP;Trent Warstler|Howard College|Juco|2020|OF;Jeremy Kennard|Western Texas College|Juco|2020|OF;Josh Eichstadt|Seward County CC|Juco|2020|3B;Caleb Robbins|Ouachita Baptist|D2|2020|LHP;Garett Boone|Oklahoma Christian|D2|2020|RHP;Hudson Hefner|Sewanee: University of the South|D3|2020|3B;Harrison Durow|Trinity University (Texas)|D3|2020|RHP;Ben Rodgers|Ottawa University|NAIA|2020|1B;Tyson Pointer|Odessa College|Juco|2020|C;Jack Walton|Colorado School of Mines|D2|2020|SS;Cole Kracmer|Paris Junior College|Juco|2020|1B;Jack Hardgrove|Angelina College|Juco|2020|OF;Aaron Tesei|University of Central Arkansas|D1|2020|OF;AJ Mendolia|University of Central Arkansas|D1|2020|C;Josh Stephan|Stephen F. Austin|D1|2020|RHP;Joshua Hernandez|Texas State|D1|2020|OF;Campbell Sullivan|Dallas Baptist|D1|2020|OF;Cade Sumbler|Oklahoma State|D1|2020|C;Nate Rombach|Dallas Baptist|D1|2019|C;Mason Greer|Baylor|D1|2019|2B;Mason Greer|McLennan CC|Juco|2019|2B;Jakob Berger|Southeastern Oklahoma State|D2|2019|LHP;Jakob Berger|Navarro College|Juco|2019|LHP;Kellan Landstad|Newman|D2|2019|OF;Jimmy Crooks|Oklahoma|D1|2019|C;Rece Stapp|Ohio|D1|2019|SS;Talon Simmons|North Lake College|Juco|2019|SS;Austin Glaze|Abilene Christian University|D1|2019|RHP;Zachary Bowerman|Eastern Oklahoma State College|Juco|2019|LHP;Colin Gierula|Cornell College|D3|2019|2B;Ethan Carroll|Western Texas College|Juco|2019|SS;Cade McCollum|Oklahoma Wesleyan University|NAIA|2019|RHP;Jordan Rozenblum|North Arkansas College|Juco|2019|3B;Cade Johnson|Galveston College|Juco|2019|OF;Austin Parks|Weatherford College|Juco|2019|RHP;Cw Schrader|Ouachita Baptist|D2|2019|MIF;Jimmy Crooks|McLennan CC|Juco|2019|C;Tallon Heine|Navarro College|Juco|2019|OF;Blake Marsh|Wichita State|D1|2019|1B;Michael Ozymy|Columbia|D1|2019|RHP;Peyton Graham|Oklahoma|D1|2019|SS;Mason Ornelas|Texas A&M|D1|2019|RHP;Jorge Trevino|Odessa College|Juco|2018|2B;Kade Brewer|Hill College|Juco|2018|C;Clayton Rejebian|Middle Tennessee State|D1|2018|RHP;Drew Kennedy|Colorado Christian|D2|2018|OF;Jake Walsh|Baylor|D1|2018|C;Nate Santiago|Seminole State College|Juco|2018|OF;Zach Landry|Haverford College|D3|2018|SS;Reece Rabin|Princeton|D1|2018|LHP;Bryson Hudgens|Angelo State|D2|2018|RHP;Grant Georges|Pepperdine|D1|2018|LHP;Mitchell Dickson|Pepperdine|D1|2018|C;Adrian Stover|East Texas Baptist University|D3|2018|RHP;Caleb Burgess|Rice|D1|2018|P;Wyatt Stapp|University of Cincinnati|D1|2017|SS;Jackson Kennemore|Northeast Texas CC|Juco|2017|OF;James Holden|Southwestern Assemblies of God University|NAIA|2017|C;Grayson Jones|James Madison|D1|2017|RHP;Jake Tidwell|Austin College|D3|2017|2B;Dylan Antonelli|Tarleton State University|D1|2017|SS;Justin Miller|Luna CC|Juco|2017|OF;Jean Ortiz|New Mexico Junior College|Juco|2017|SS;Esteban Cardoza|TCU|D1|2017|SS;Jacob Palisch|Stanford|D1|2017|LHP;Parker Scott|Oklahoma State|D1|2016|LHP;Nathan Hawkins|Grayson County College|Juco|2016|LHP;Nathan Hawkins|Abilene Christian University|D1|2016|LHP;Jacob Salim|Howard College|Juco|2016|3B;Jacob Salim|Oral Roberts|D1|2016|3B;Carter Camp|West Virginia|D1|2016|RHP;Michael Saul|University of Texas at Dallas|D2|2016|C;Alan Lara|Mountain View College|Juco|2016|1B;Zachary Eggers|Old Dominion|D1|2016|LHP;Zach Lunn|University of Texas at Dallas|D2|2016|MIF;Joshua Salim|Ouachita Baptist|D2|2016|SS;Caleb Scires|Navarro College|Juco|2016|OF;Josh Aguilar|Louisiana-Lafayette|D1|2016|C;Bryce Verplank|Texas|D1|2015|OF;Paul Dickens|Navarro College|Juco|2015|LHP;Paul Dickens|Baylor|D1|2015|LHP;Ryne Randle|Abilene Christian University|D1|2015|2B;Brendan Venter|McLennan CC|Juco|2015|1B;Brendan Venter|Auburn|D1|2015|1B;Zachary Wiegand|Missouri University of Science and Technology|D2|2015|OF;Jon Skidmore|Dallas Baptist|D1|2015|SS;Corbin Craft|Abilene Christian University|D1|2015|RHP;Hill Alexander|Midland College|Juco|2015|OF;Garrett Hudson|Paris Junior College|Juco|2015|RHP;Nic Motley|McLennan CC|Juco|2015|C;Jason Reitmeier|Baylor|D1|2015|OF;Austin Sheahan|Cisco Junior College|Juco|2015|1B;Joseph Goetze, Jr.|Abilene Christian University|D1|2015|LHP;Jeremy Fernando|College of Wooster|D3|2015|2B;Stephen Billington|Illinois Wesleyan|D3|2015|SS;Michael Billington|Illinois Wesleyan|D3|2015|LHP;Preston Betz|Johns Hopkins University|D3|2015|RHP;Luke Morton|North Central Texas College|Juco|2015|1B;Grant Gardner|Westmont College|D2|2015|RHP;Noah Clark|Georgetown|D1|2015|RHP;Peyton Grassanovits|Kansas|D1|2015|OF;Grant Reuben|Cisco Junior College|Juco|2015|OF;Steele Walker|Oklahoma|D1|2015|OF;Dalton Brown|TCU|D1|2015|RHP;Ryne Randle|Grayson County College|Juco|2015|2B;Layne Looney|Richmond|D1|2015|RHP;Nicholas Ready|Air Force|D1|2015|3B;Daniel Jones|Air Force|D1|2015|OF;Jack Cushing|Georgetown|D1|2015|RHP;Jordan Cannon|Sam Houston State|D1|2015|C;Chris Scherff|Arizona State|D1|2015|1B;Antonio Santillan|Texas Tech|D1|2015|RHP;Kyler Murray|Texas A&M|D1|2015|SS;William Hollis|Dallas Baptist|D1|2015|OF;Austin Blakeley|Texas A&M-Corpus Christi|D1|2015|RHP;Eric Cole|Arkansas|D1|2015|OF;Reed Sherman|New Mexico|D1|2014|OF;Zach Postema|Oklahoma Christian|D2|2014|RHP;Trevor Westmoreland|Arkansas-Little Rock|D1|2014|C;Ryan Ramsey|Incarnate Word|D1|2014|OF;Kyle Johnston|Texas|D1|2014|RHP;Ben Brookover|Texas San Antonio|D1|2014|1B;Isaiah Snyder|University of Texas at Arlington|D1|2014|OF`,

  // Prices: the club's own product pages on dallasmustangsbaseball.leagueapps.com (each "+ transaction fee").
  gear: [
    { id: 'cap', n: 'Mustangs cap', p: 40, s: ['Small 7 1/8', 'Medium 7 1/4', 'Large 7 3/8'] },
    { id: 'jersey', n: 'Practice jersey', p: 35, c: ['Blue', 'Red', 'White'], s: ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Small', 'Medium', 'Large', 'X-Large'] },
    { id: 'hoodie', n: 'Red hoodie', p: 35, s: ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'] },
    { id: 'helmet', n: 'Rawlings helmet', p: 87.5, note: 'Pick up at The Yard.', s: ['Junior 6 1/8 to 7 1/8', 'Senior 6 7/8 to 7 5/8'] },
    { id: 'socks', n: 'Mustangs socks', p: 15, s: [] },
    { id: 'decal', n: 'Helmet decal', p: 5, s: [] }
  ],

  // Captions: the club's Facebook posts, the captions on dallasmustangsbaseball.com/about/, file names on the club's site, and the banners in the photos.
  photos: [ // id, width, height, caption. Files: img/p/ (full) and img/p/s/ (800 pixels, for the lists)
    ['five-tool-finalist-2026', 1212, 810, 'Five Tool Youth finalists, November 2026'],
    ['17u-gilbreath-2023', 1400, 784, '17U Gilbreath, winners of the 18U division at the Texas Premier Challenge, June 2023'],
    ['15u-sharp-2020', 1400, 952, '15U Sharp with the 2020 New Balance Championship banner'],
    ['14u-hoffpauir-2025', 1226, 680, '14U Hoffpauir on the day the moms coached the game, May 2025'],
    ['16u-holt-2020', 1400, 1050, '16U Holt, 2020'],
    ['12u-wilson-2023', 1400, 784, '12U Wilson, undefeated at the Perfect Game Season Opener, September 2023'],
    ['17u-sharp-2020', 767, 608, '17U Sharp, GAPT champions at The Depot, 2020'],
    ['calhoun-2025', 663, 410, 'Mustangs Calhoun, NCS finalists, March 2025'],
    ['13u-2018', 1024, 795, '13U champions on Father\'s Day weekend, 2018'],
    ['13u-hoffpauir-2018', 1024, 768, 'Mustangs Blue 13, Triple Crown Season Opener Silver Bracket champions'],
    ['9u-shaw-2019', 1024, 768, 'Mustangs Shaw 9U, Fight for a Cure champions'],
    ['holt-usssa', 1024, 683, 'Mustangs Holt, USSSA champions'],
    ['ledesma-hurst', 957, 1024, 'Mustangs Ledesma under a 17 to 2 scoreboard in Hurst'],
    ['scoreboard-3-2', 768, 1024, 'A 3 to 2 night game, seventh inning'],
    ['10u-2016', 1024, 493, '10U, champions of the 2016 Travel Sports Baseball Open World Series'],
    ['sam-huddle', 769, 1024, 'A Mustangs team with its coaches at the dugout gate'],
    ['the-yard', 659, 510, 'Hitting at The Yard on a tryout night, November 2026'],
    ['field-2019', 600, 338, 'Mustangs in their stars and stripes numbers']
  ]
};
