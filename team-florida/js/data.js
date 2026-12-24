/* Team Florida Baseball sample. Content only. Players 14U and under: first name and last initial. */
window.TF = (function () {
  var D = {};
  D.club = { name: 'Team Florida Baseball', phone: '(321) 262-9156', tel: '+13212629156', email: 'info@teamfloridabaseball.org', director: 'Matt Morales',
    ig: 'https://www.instagram.com/team.florida.baseball', ig2: 'https://www.instagram.com/team_fl_elite', fb: 'https://www.facebook.com/teamfloridaruffryders',
    towns: ['Orlando', 'Sanford', 'Altamonte Springs', 'Winter Springs', 'Oviedo', 'Lake Mary', 'Longwood', 'Casselberry', 'Apopka'] };

  /* rows: name | position | bats/throws | grad | number */
  function R(s) { return s.trim().split('\n').map(function (l) { var p = l.trim().split('|'); return { n: p[0], pos: p[1] || '', bt: p[2] || '', gr: p[3] || '', no: p[4] || '' }; }); }

  D.teams = [
    { id: '9u-select', age: '9U', name: 'Select', coach: 'Jeremy Lawrence', level: 'AAA', area: 'Seminole County / UCF', jersey: 'select-turquoise-jersey',
      rec: '8-3-1', recBy: 'USSSA', line: 'Won the Santa Slam 4 and 0 on December 13.', allT: 4, src: 'Perfect Game',
      fin: [['1st', 'CFL USSSA Santa Slam', 'Dec 12 to 13', '4-0'], ['2nd', 'CFL USSSA Battle of the Belts', 'Sep 26 to 27', '2-2'], ['2nd', 'CFL USSSA Never Forget NIT', 'Sep 12 to 13', '2-1-1']],
      games: [['Dec 13', 'W', 'Ironclad 9U', '10-1'], ['Dec 13', 'W', 'Team JSM Elite 9U Select', '9-5'], ['Dec 12', 'W', 'CFUnited Mainiacs', '13-12'], ['Dec 12', 'W', 'Ironclad 9U', '11-5']],
      roster: R('Jeremaih B.|OF|R/R|2035|12\nJayce D.|LHP|L/L|2035|27\nZander D.|OF|R/R|2036|33\nPhoenix H.|RHP|R/R|2036|21\nEnrik J.|C|R/R|2036|6\nLevi K.|SS|R/R|2037|3\nJude L.|1B|R/R|2035|40\nKyan L.|OF|R/R|2036|31\nWilliam M.|C|R/R|2036|19\nEthan M.|3B|R/R|2035|20\nHezekiah M.|SS|R/R|2036|5\nOwen V.|2B|R/R|2036|4') },
    { id: '10u-elite', age: '10U', name: 'Elite', coach: 'Bryan Bennett', level: 'AAA / Majors', area: 'Seminole County', jersey: 'team-florida-black-jersey',
      rec: '13-12', recBy: 'USSSA', line: 'Runner up at the East Coast Florida State Championship.', src: 'USSSA', rank: 'No. 7 in Florida and No. 32 in the country in USSSA points for 10U AAA',
      fin: [['2nd', 'East Coast Florida State Championship', 'Nov 14 to 15', '3-2'], ['3rd', 'Superman Slam 2', 'Oct 10 to 11', '2-2'], ['3rd', 'Bats-A-Palooza', 'Sep 18 to 20', '2-1']],
      games: [['Nov 22', 'W', 'Wesley Chapel Storm (Majors)', '7-1'], ['Nov 21', 'W', 'SF Storm 10u (Majors)', '10-7']],
      roster: R('Jacob B.||L/R\nGavin B.\nLuke C.||R/R\nCaden H.\nBrantley J.||R/R\nNoah L.||R/R\nJaxon M.\nConrad O.||L/L\nLuca R.\nLukas R.|SS, 2B|L/R\nOliver S.\nMatthew T.|3B, 1B|R/R') },
    { id: '10u-nationals', age: '10U', name: 'Nationals', coach: 'Patrick Sirmeyer', level: 'AAA', area: 'Seminole County', jersey: 'team-florida-turquoise-jersey',
      line: 'Building for spring 2027. First tournament on the calendar is February 27.', roster: [] },
    { id: '12u-bolts', age: '12U', name: 'Bolts', coach: 'Dido Damyanov', level: 'AA / AAA', area: 'Seminole County', jersey: 'bolts-grey-jersey',
      rec: '14-8', recBy: 'USSSA', line: 'Five top four finishes since August.', src: 'USSSA', rank: 'No. 11 in Florida and No. 50 in the country in USSSA points for 12U AA',
      fin: [['2nd', 'CFL USSSA Never Forget NIT', 'Sep 12 to 13', '3-2'], ['3rd', 'Thanksgiving Super NIT', 'Nov 27 to 29', '2-1'], ['3rd', 'CFL USSSA Kings of the Diamond', 'Nov 14 to 15', '3-1'], ['3rd', 'CFL USSSA Mr. October NIT', 'Oct 3 to 4', '3-1'], ['3rd', 'King of the Diamond', 'Aug 22 to 23', '2-1']],
      games: [['Dec 5', 'W', 'Scorpions (AAA)', '3-0']],
      roster: R('Camden A.\nCorbin B.\nColton C.\nCaleb K.\nMichael M.||R/R\nSebastian M.||L/L\nWeston M.\nCorbin R.\nLuca S.|2B, P|R/R\nAustin V.|3B, CF|R/R') },
    { id: '12u-phoenix', age: '12U', name: 'Phoenix', coach: 'Amanda Burger', level: 'AA', area: 'Seminole County', jersey: 'team-florida-turquoise-jersey',
      line: 'Four tournaments already on the spring calendar.', roster: [] },
    { id: '12u-select', age: '12U', name: 'Select', coach: 'Kevin', level: 'AAA', area: 'Seminole County', jersey: 'select-black-jersey',
      rec: '6-6-1', recBy: 'USSSA', line: 'Beat the DeLand Suns 4 to 3 on December 5.', src: 'USSSA', fin: [],
      games: [['Dec 5', 'W', 'DeLand Suns 12U', '4-3'], ['Nov 1', 'W', 'Ocala Bulldogs 12U Red', '7-6'], ['Nov 1', 'W', 'BUCS 787 12U', '8-3']],
      roster: R('Bolden B.\nAlec B.\nGavin B.|C, 2B|R/R\nJaxson C.|P, 3B|R/R\nGianni G.|RF, UT|R/R\nJack G.|MIF, C|L/R\nRhett H.|SS, C|R/R\nSebastian K.||R/R\nGavin N.\nJaxson R.\nXavier R.|SS, 2B|R/R\nMason S.||R/R') },
    { id: '13u-hustlers', age: '13U', name: 'Hustlers', coach: 'Hector Henriquez', level: 'AA / AAA', area: 'Seminole County', jersey: 'hustlers-turquoise-jersey', src: 'USSSA',
      line: 'Five tournaments on the spring and summer calendar.',
      roster: R('Marcos A.||R/R\nJackson B.\nLuke B.||R/R||21\nAnthony D.|P, 1B|L/L||11\nAiden D.|OF, 1B|L/L\nJace D.||R/R\nDawson G.\nAdrian H.|SS, 2B|R/R\nConnor M.|2B, UT|R/R||7\nBrayan M.||R/R||19\nPhoenix S.|OF, C|L/L||00\nJayden T.|P|L/L') },
    { id: '13u-prime', age: '13U', name: 'Prime', coach: 'Jesus DeJesus', level: 'AA / AAA', area: 'Seminole County / Apopka', jersey: 'team-florida-black-jersey',
      rec: '14-2-1', recBy: 'USSSA', rec2: '4-2-1 in Perfect Game', line: 'Three USSSA titles since November.', allT: 11, src: 'Perfect Game', rank: 'No. 4 in Florida and No. 8 in the country in USSSA points for 13U AAA',
      fin: [['1st', 'CFL USSSA Santa Slam', 'Dec 12 to 13', '4-0'], ['1st', 'CFL USSSA Winter Classic NIT', 'Dec 5 to 6', '4-1'], ['1st', "CFL USSSA Veteran's Day Classic NIT", 'Nov 7 to 8', '3-0-1'], ['2nd', 'CFL USSSA Mr. October NIT', 'Oct 3 to 4', '3-1']],
      games: [['Dec 13', 'W', 'Wolfpack Black', '4-2'], ['Dec 13', 'W', 'YC Academy Blue', '11-0'], ['Dec 12', 'W', 'YC Academy Blue', '8-1'], ['Dec 6', 'W', 'Spartans Baseball 13u', '6-3']],
      roster: R('Brady B.|RHP|R/R|2031|99\nAaron D.|3B|R/R|2032\nGavin G.|C|R/R|2032|10\nJonah G.|2B|R/R|2032|22\nXavier L.|2B|R/R|2031|40\nChristopher M.|SS|S/R|2032|35\nRaylan M.|SS|R/R|2032|11\nRoman M.|3B|R/R|2032|13\nJoel N.|1B|L/L|2031\nJackson T.|OF|R/R|2031|24\nTyson W.|1B|R/R|2032|50') },
    { id: '14u-ag', age: '14U', name: 'AG', coach: 'Aaron Gonzalez', level: 'Majors', area: 'Seminole County', jersey: 'team-florida-turquoise-jersey',
      rec: '16-9', recBy: 'Perfect Game', line: 'Semifinals at the PG Youth World Championships on December 13.', allT: 35, src: 'Perfect Game',
      fin: [['Final', '14U Fall World Series, Gold bracket', 'Sep 18 to 21', '3-2'], ['Semi', '14U PG Youth World Championships', 'Dec 11 to 13', '3-2'], ['Semi', '14U PG East Winter Classic', 'Dec 4 to 6', '4-1'], ['Semi', '14U PG Oktoberfest', 'Oct 23 to 25', '2-1'], ['Semi', '14U PG East Labor Day Classic', 'Sep 4 to 6', '2-2']],
      games: [['Dec 13', 'W', "Ghost National '31", '8-4'], ['Dec 13', 'W', 'Duskwolves', '13-3'], ['Dec 12', 'W', '5 Star Tampa Black', '5-1'], ['Dec 6', 'W', 'Blue Collar Red Dawgs', '4-2'], ['Dec 6', 'W', 'Team Orlando 14u', '6-5'], ['Dec 5', 'W', 'Mid Atlantic Rage', '17-1'], ['Dec 4', 'W', 'Oviedo Venom', '14-5'], ['Nov 7', 'W', 'Viper National', '11-0'], ['Nov 7', 'W', 'Boynton Purple Cobras', '4-1']],
      roster: R("Andre A.|SS|R/R|2031\nAdrian A.|1B|R/R|2031\nRaul B.|C|R/R|2031\nMaximus B.|OF|R/R|2031\nJacob B.|3B|R/R|2031\nGavin C.|SS|R/R|2031\nRodrigo D.|2B|R/R|2030\nNolan D.|C|R/R|2030\nArmani F.|SS|L/R|2032\nEzra G.|SS|S/R|2031\nJosiah G.|OF|S/R|2030\nBrady J.|SS|L/R|2031\nAnel K.|C|R/R|2031\nBraylon L.|SS|L/R|2031\nVincent L.|C|R/R|2030\nElijah M.|3B|R/R|2031\nLiam R.|OF|L/R|2031\nGabriel S.|SS|R/R|2030\nDavid W.|1B|L/L|2031\nDominic W.|LHP|L/L|2031\nMarques W.|SS|R/R|2030") },
    { id: '14u-grit', age: '14U', name: 'Grit', coach: 'Freddie Rivera', level: 'AAA', area: 'Seminole County', jersey: 'team-florida-black-jersey',
      rec: '8-4-1', recBy: 'USSSA', line: 'Went 4 and 1 to reach the Never Forget NIT final.', allT: 8, src: 'Perfect Game',
      fin: [['2nd', 'CFL USSSA Never Forget NIT', 'Sep 12 to 13', '4-1'], ['3rd', 'CFL USSSA Kings of the Diamond', 'Nov 14 to 15', '2-1-1']],
      games: [['Nov 15', 'W', 'Blue Collar Dawgs Navy 14U', '4-3'], ['Nov 14', 'W', 'Oviedo Venom 14U', '12-0']],
      roster: R('Adrian A.|1B|R/R|2031\nJacob B.|3B|R/R|2031\nGeorge C.|OF|R/R|2030\nBennett F.|C|R/R|2031\nBryson G.|3B|R/R|2031\nAndrew H.|C|R/R|2030|11\nRoiniel H.|SS|R/R|2031\nLanden K.|OF|R/R|2031\nOwen L.|SS|R/R|2031\nJosiah M.|SS|R/R|2031\nElijah M.|OF|R/R|2031\nJayden O.|C|S/R|2030\nSam P.|OF|R/L|2031\nXander P.|SS|R/R|2031\nNolan R.|C|R/R|2030\nAnthony S.|RHP|R/R|2031\nNoah S.|OF|L/L|2031\nJionni S.|1B|R/R|2031\nBrayden T.|2B|R/R|2031\nJuan V.|C|R/R|2030\nJose V.|C|R/R|2030\nAsher W.|SS|R/R|2031\nDante W.|RHP|R/R|2031') },
    { id: '14u-los-ninos', age: '14U', name: 'Los Niños', coach: 'Marbel Rodriguez', level: 'AA / AAA', area: 'Seminole County', jersey: 'los-ninos-light-blue-jersey', photo: ['los-ninos-champs', 800, 600, 'Los Niños with the Total Domination NIT champions banner and their rings'],
      line: 'Two finals and two third place finishes since October.', allT: 8, src: 'Perfect Game', rank: 'No. 4 in Florida and No. 17 in the country in USSSA points for 14U AA',
      fin: [['2nd', 'CFL USSSA Santa Slam', 'Dec 12 to 13', '2-2'], ['2nd', "CFL USSSA Veteran's Day Classic NIT", 'Nov 7 to 8', ''], ['3rd', 'CFL USSSA Kings of the Diamond', 'Nov 14 to 15', '3-1'], ['3rd', 'CFL USSSA Monster Smash NIT', 'Oct 24 to 25', '']],
      games: [['Dec 13', 'W', 'Future of Baseball 14U', '8-1'], ['Dec 12', 'W', 'Future of Baseball 14U', '6-4']],
      roster: R('Zavier B.|3B|R/R|2030\nMaxwell B.|C|R/R|2031\nDarien C.|RHP|R/R|2030\nLevi D.|3B|R/R|2031\nBenjamin H.|OF|R/R|2031\nMaxwell K.|OF|R/R|2031\nJacob N.|OF|L/R|2030\nConnor N.|3B|R/R|2031\nLiam O.|OF|R/R|2031\nNathan O.|1B|R/R|2031\nBrayden T.|2B|R/R|2031\nWilliam T.|3B|R/R|2031\nAustin T.|1B|R/R|2031\nNolan W.|MIF|R/R|2031|17') },
    { id: '15u', age: '15U', name: 'Team Florida', coach: 'Red and Buddi', level: '', area: 'Seminole County', jersey: 'team-florida-turquoise-jersey', hs: true, allT: 13, src: 'Perfect Game',
      line: 'Thirteen Perfect Game All Tournament picks this fall.', note: 'This age group does not play a summer season. Register interest and the coach contacts you about evaluations and the next season.' },
    { id: '16u', age: '16U', name: 'Team Florida', coach: 'Mike Lomonaco', level: '', area: '', jersey: 'team-florida-black-jersey', hs: true, allT: 9, src: 'Perfect Game',
      line: 'Nine Perfect Game All Tournament picks this fall.', note: 'This age group does not play a summer season. Register interest and the coach contacts you about evaluations and the next season.' }
  ];

  /* High school age. Honors copied as labelled by Perfect Game. */
  function P(s, t) { return s.trim().split('\n').map(function (l) { var p = l.trim().split('|'); return { n: p[0], pos: p[1], bt: p[2], gr: p[3], no: p[4] || '', team: t }; }); }
  D.players = P('Mario Arce|C|R/R|2030\nBeckett Bjerke|RHP|L/R|2030\nRoman Bohunis|C|R/R|2030|20\nJackson Brady|MIF|R/R|2030\nEvan Burzee|OF|R/R|2030\nJakob Corrao|2B|R/R|2030\nRicky Dearth|C|R/R|2030|24\nCanyon Givens|RHP|R/R|2030\nGreyson Kopytko|2B|R/R|2030\nRyan Kwasny|OF|R/R|2030\nParker Leslie|1B|L/L|2030\nJoseph Matos|C|R/R|2030\nJaxson Seeman|C|R/R|2030\nDevin Shah|3B|R/R|2030\nRanveer Shinde|2B|L/R|2030', '15U')
    .concat(P('Kevin Bailey|OF|R/R|2029\nJack Bennett|C|S/R|2029\nColt Biaggi|3B|R/R|2030\nColeson Birchbauer|C|R/R|2030\nTJ Cianciolo|1B|R/R|2029\nSergio Duran Jr|RHP|R/R|2028\nDaevian Figueroa|OF|R/R|2029\nStefano Giresi|C|R/R|2029\nParker Housel|2B|R/R|2030\nJaylan Laureano|LHP|L/L|2030\nDominic Lomonaco|C|R/R|2029\nVincent Lomonaco|C|R/R|2030\nEthan Martin|OF|L/R|2029\nJoseph Matos|C|R/R|2030\nBrayden McCoy|1B|R/R|2028\nAyden McCracken|C|R/R|2029\nIsaiah Melendez|MIF|R/R|2029\nPatrick Monette|OF|R/R|2030\nMatthew Morales Jr|OF|R/R|2029\nAndrew Needham|1B|R/R|2030\nMatthew Orama|MIF|R/R|2029\nJacob Perez|MIF|R/R|2028\nEthan Rodriguez|C|R/R|2029\nIsaac Roman|SS|R/R|2030\nHiram Runner|OF|L/L|2029\nJustin Sadler|OF|L/R|2029\nJayden Sandoval|3B|R/R|2028\nMichael Sanz|3B|R/R|2029\nDavid Snyder IV|RHP|R/R|2029\nWyatt Tesauro|C|R/R|2030\nJonathan Victoriano|C|R/R|2029\nGavin Vitecka|3B|R/R|2030', '16U'));
  var F15 = '2026 15U PG East Fall Championships', E15 = '2026 15U PG Florida Fall Elite Championship', L15 = '2026 15U PG East Labor Day Classic', K16 = '2026 16U PG Polk County Classic (OPEN)', W16 = '2026 16U PG East Winter Classic', A = 'All Tournament';
  D.honors = {
    'Canyon Givens': [[A, F15], [A, E15]], 'Beckett Bjerke': [[A, F15], [A, L15]], 'Ranveer Shinde': [[A, F15]], 'Parker Leslie': [[A, F15], [A, E15]], 'Ricky Dearth': [[A, F15], [A, L15]], 'Greyson Kopytko': [[A, E15]], 'Ryan Kwasny': [[A, E15]], 'Jackson Brady': [[A, L15]], 'Joseph Matos': [[A, L15]],
    'Ayden McCracken': [[A, K16]], 'Michael Sanz': [[A, K16], [A, '2025 15U PG East Winter Classic'], [A, '2025 15U PG Season Opener']], 'Jack Bennett': [[A, K16]], 'Sergio Duran Jr': [[A, K16]], 'Ethan Martin': [[A, W16]], 'Matthew Orama': [[A, W16]], 'Hiram Runner': [[A, W16]], 'David Snyder IV': [[A, W16]], 'Patrick Monette': [[A, W16]],
    'Vincent Lomonaco': [[A, '2026 14U PG East Winter Classic (OPEN)']],
    'Kevin Bailey': [[A, '2026 15U PG End of Summer Classic'], [A, '2026 PG 15U World Series - American'], [A, '2026 15U PG Battle at BOOMBAH'], [A, '2025 15U PG Florida Fall Elite Championship'], [A, '2025 15U PG Season Opener']],
    'Matthew Morales Jr': [[A, '2026 PG 15U World Series - American'], [A, '2026 15U PG Battle at BOOMBAH'], [A, '2025 15U PG East Winter Classic'], [A, '2020 PG 9U Sunshine State Championships']],
    'Jacob Perez': [['MVP', '2023 12U PG East Winter Championships (OPEN)'], ['MVP', '2022 12U Youth World Championships'], ['MVPitcher', '2022 12U PG East Labor Day Classic']]
  };
  D.posName = { C: 'Catcher', RHP: 'Right handed pitcher', LHP: 'Left handed pitcher', MIF: 'Middle infield', OF: 'Outfield', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop' };

  /* Alumni: every name below was found on a Team Florida roster page and on the club's commitment list at Perfect Game */
  D.alumni = [
    ['Aiden Kearney', 'Vanderbilt', 2028, 'SS', 'D1', '11U in 2019 to 2020', '#CFAE70'], ['Jonathan Marzullo', 'Florida', 2028, 'C', 'D1', '11U in 2021', '#FA4616'], ['Evan Snyder', 'Virginia Tech', 2028, 'OF', 'D1', '11U in 2021', '#861F41'], ['Jackson Miller', 'Brown', 2028, 'SS', 'D1', '11U in 2021', '#4E3629'],
    ['Chance Baisden', 'College of Charleston', 2028, '1B', 'D1', '9U, 12U and 13U Ruff Ryders', '#800000'], ['Hayden Ramos', 'Air Force', 2028, 'SS', 'D1', '10U in 2019 to 2020', '#003087'], ['Ethan Jackson', 'Stetson', 2028, 'SS', 'D1', '11U in 2021', '#006747'], ['Jose Daniel Concepcion', 'Delaware State', 2028, 'SS', 'D1', '10U and 11U Ruff Ryders', '#EE3124'],
    ['Kaleb Stockwell', 'South Florida', 2027, 'RHP', 'D1', '11U in 2021', '#006747'], ['Antony Viera', 'Montevallo', 2027, 'RHP', 'D2', '11U in 2019 to 2020', '#5B2C82'], ['Nicholaus Sande', 'Embry-Riddle', 2027, 'OF', 'D2', '11U in 2019 to 2020', '#003C80'],
    ['Nolan Edwards', 'East Georgia College', 2026, 'C', 'Juco', '11U in 2019 to 2020', '#006341'], ['Jaxson Turner', 'Montreat College', 2026, 'MIF', 'NAIA', '11U in 2019 to 2020', '#1D3C7A']
  ];
  D.alumHonor = { 'Chance Baisden': 'MVP, 2020 PG 9U Sunshine State Championships', 'Jackson Miller': 'MVP, 2021 PG 11U End of Summer Classic', 'Aiden Kearney': 'All Tournament, 2019 PG 11U Fall World Series', 'Jaxson Turner': 'All Tournament, 2019 PG 11U Fall World Series' };

  D.titles = [
    ['2023', '13U PG East Labor Day Classic', 'Ruff Ryders'], ['2023', '12U PG World Series Qualifier', 'Ruff Ryders'], ['2023', '10U PG Florida State Championship', 'Pirates'], ['2023', '12U PG Florida Elite Championship', 'Ruff Ryders'], ['2023', '12U PG Florida March Mayhem', 'Ruff Ryders'], ['2023', '12U PG Florida Select Championship', 'Ruff Ryders'], ['2023', '10U PG Florida Select Championship', 'Pirates'], ['2023', '12U PG East Winter Championships', 'Ruff Ryders'],
    ['2022', '12U Youth World Championships', 'Ruff Ryders'], ['2022', '12U PG East Labor Day Classic', 'Ruff Ryders'], ['2022', '11U PG North Florida Super Regional NIT', 'Ruff Ryders'], ['2022', '11U PG East Spring Opener', 'Ruff Ryders'], ['2022', '9U PG Florida Winter Nationals', 'Pirates'], ['2022', '9U PG East Winter Championships', 'Pirates'],
    ['2021', '9U PG Fall World Series', 'Pirates'], ['2021', '10U East Labor Day Classic', 'Pirates'], ['2021', '11U East Labor Day Classic', 'Ruff Ryders'], ['2021', '11U End of Summer Classic', 'Elite'], ['2021', '8U KP Invitational National Championship', 'Pirates'], ['2021', '10U Florida State Championship', 'Ruff Ryders'], ['2021', '9U East Winter Championships', 'Pirates'],
    ['2020', '9U Sunshine State Championships', 'Ruff Ryders']
  ];

  /* Upcoming: read from each team's public USSSA page on December 24, 2026 */
  D.events = [
    ['2027-01-23', 'Jan 23 to 24', 'CFL USSSA Winter Classic', 'New Smyrna / Ocoee', ['12u-bolts', '12u-select']],
    ['2027-01-30', 'Jan 30 to 31', 'Marucci Rckless Series #1', 'Boombah Sports Complex, Sanford', ['10u-elite', '13u-prime', '14u-ag']],
    ['2027-01-30', 'Jan 30 to 31', 'CFL USSSA Gold Glove', 'Apopka / Ocoee', ['12u-bolts']],
    ['2027-02-06', 'Feb 6 to 7', 'CFL USSSA Beast Mode NIT', 'Apopka / New Smyrna', ['12u-bolts', '12u-select', '13u-hustlers', '14u-grit']],
    ['2027-02-06', 'Feb 6 to 7', 'Winter Nationals', 'Boombah Sports Complex', ['13u-prime']],
    ['2027-02-13', 'Feb 13 to 14', "CFL USSSA President's Day Challenge", 'Ormond / Ocoee', ['12u-bolts']],
    ['2027-02-20', 'Feb 20 to 21', 'CFL USSSA Slugfest', 'Sorrento / Umatilla / Ocoee', ['14u-grit', '14u-los-ninos']],
    ['2027-02-27', 'Feb 27 to 28', 'CFL USSSA Showdown', 'New Smyrna / Ocoee', ['10u-elite', '10u-nationals', '12u-phoenix']],
    ['2027-02-27', 'Feb 27 to 28', 'Boombah Golden Glove Championship', 'Boombah Sports Complex', ['13u-prime']],
    ['2027-03-06', 'Mar 6 to 7', 'CFL USSSA March Explosion NIT', 'New Smyrna / Ormond / Apopka', ['12u-phoenix', '13u-hustlers', '14u-grit', '14u-los-ninos']],
    ['2027-03-13', 'Mar 13 to 14', "CFL USSSA St. Patrick's Day Bash", 'Sorrento / Umatilla / Ocoee', ['12u-bolts']],
    ['2027-03-20', 'Mar 20 to 21', 'CFL USSSA Spring Day Classic', 'New Smyrna / Ocoee', ['13u-hustlers', '13u-prime', '14u-grit', '14u-los-ninos']],
    ['2027-03-27', 'Mar 27', 'CFL USSSA Easter Turbo, Saturday only', 'Apopka', ['10u-elite']],
    ['2027-04-03', 'Apr 3 to 4', 'CFL USSSA Baseball Stars', 'Apopka / Ocoee', ['14u-grit', '14u-los-ninos']],
    ['2027-04-10', 'Apr 10 to 11', 'Hype Tour Sprowls', 'Sprowls Horizon Park', ['10u-elite']],
    ['2027-04-17', 'Apr 17 to 18', 'CFL USSSA April Havoc', 'Sorrento / Umatilla', ['12u-select', '14u-grit', '14u-los-ninos']],
    ['2027-04-24', 'Apr 24 to 25', 'CFL USSSA Main Event', 'Apopka / New Smyrna', ['12u-bolts', '12u-select']],
    ['2027-05-01', 'May 1 to 2', 'CFL USSSA May Mayhem', 'Sorrento / Umatilla', ['10u-elite', '10u-nationals', '14u-grit', '14u-los-ninos']],
    ['2027-05-08', 'May 8 to 9', "CFL USSSA Mother's Day Bash", 'Apopka / Ocoee', ['12u-bolts']],
    ['2027-05-15', 'May 15 to 16', 'CFL USSSA Beach Bash NIT', 'New Smyrna / Ormond', ['12u-phoenix']],
    ['2027-05-22', 'May 22 to 23', 'Space Coast Global States', 'Space Coast Complex, Viera', ['10u-elite', '14u-ag']],
    ['2027-05-22', 'May 22 to 23', 'CFL USSSA Memorial Day Classic', 'Apopka / Ocoee', ['13u-prime', '14u-grit', '14u-los-ninos']],
    ['2027-05-29', 'May 29 to 30', 'CFL USSSA Final Resolution', 'New Smyrna / Ocoee', ['12u-bolts', '12u-phoenix', '13u-hustlers']],
    ['2027-06-12', 'Jun 12 to 13', 'CFL USSSA Summer Breakout', 'New Smyrna / Apopka', ['13u-hustlers']]
  ];

  D.news = [
    { d: 'Dec 13, 2026', t: 'Two titles and a final in one weekend', p: '9U Select and 13U Prime both went 4 and 0 to win their divisions at the CFL USSSA Santa Slam. 14U Los Niños played for the 14U AA title the same weekend.', img: 'jersey/select-turquoise-jersey', l: ['team.html?t=13u-prime', 'See 13U Prime'] },
    { d: 'Dec 13, 2026', t: 'AG reaches the Youth World Championships semifinals', p: '14U AG won 5 to 1, 13 to 3 and 8 to 4 at the PG 14U Youth World Championships at Boombah Sports Complex before going out in the Major semifinals.', img: 'jersey/team-florida-turquoise-jersey', l: ['team.html?t=14u-ag', 'See 14U AG'] },
    { d: 'Dec 6, 2026', t: 'Prime wins the Winter Classic NIT', p: '13U Prime went 4 and 1 for its second title in a month. It had already won the Veteran\'s Day Classic NIT in November.', img: 'jersey/team-florida-black-jersey', l: ['schedule.html#results', 'All results'] },
    { d: 'Nov 15, 2026', t: '10U Elite plays for a state championship', p: 'Coach Bennett\'s 10U Elite finished second at the East Coast Florida State Championship at the Space Coast Complex in Viera.', img: 'jersey/team-florida-black-jersey', l: ['team.html?t=10u-elite', 'See 10U Elite'] },
    { d: 'Fall 2026', t: 'Fall gear is in', p: 'Hustlers and Los Niños fall jerseys, batting gloves, arm sleeves, and hoodie and shorts sets. Order online and pick up from the team.', img: 'jersey/los-ninos-light-blue-jersey', l: ['gear.html', 'Shop gear'] },
    { d: 'Sep 20, 2026', t: 'AG plays for gold at the Fall World Series', p: 'After an 11 to 0 semifinal win, 14U AG lost the Gold bracket final by one run, 5 to 4.', img: 'jersey/team-florida-turquoise-jersey', l: ['team.html?t=14u-ag', 'See 14U AG'] }
  ];

  D.photos = [['state-champs-full', 1600, 900, 'Champions, Fall 2025 GSA State Championship, Plant City'], ['los-ninos-champs', 800, 600, 'Los Niños, Total Domination NIT champions'], ['beach-finalist', 800, 600, 'Finalists, CFL USSSA Beach Strike Out'], ['trophy-line', 800, 600, 'On the line with the trophy'], ['winter-classic-2023', 806, 600, '12U PG East Winter Classic champions, 2023'], ['super-nit-2022', 800, 600, 'USSSA Super NIT champions, 2022'], ['sunset', 800, 600, 'Rings on, end of the day']];

  D.faq = [
    ['How much does it cost?', 'Team costs vary by age group, team, season, tournament schedule and coaching expenses. Families receive the exact fees and payment schedule before accepting a roster position.'],
    ['How many tournaments do teams play?', 'Schedules vary by team. Most teams play about two tournaments per month during their active season.'],
    ['Does Team Florida travel?', 'Most events are in Central Florida. Some teams attend events outside the area depending on age group, competition level and schedule. Families receive the tournament schedule before committing.'],
    ['Where do teams practice?', 'Throughout Seminole County and nearby Central Florida areas. The facility and schedule vary by team and season.'],
    ['How are players placed on teams?', 'By age, skill level, positions, team needs and roster availability. Sending interest does not guarantee a roster position.'],
    ['Are private evaluations available?', 'Yes. When no public tryout is scheduled, families can request a private evaluation.'],
    ['What do Majors, AAA and AA mean?', 'It is the tournament division a team plays in. Majors is the most competitive, then AAA, then AA. A team listed as AA / AAA plays in both.']
  ];

  /* Gear: names and prices from the club's fan gear page */
  D.gearCats = [['jersey', 'Jerseys'], ['hoodie', 'Hoodies'], ['set', 'Hoodie and shorts sets'], ['tee', 'Tees'], ['sleeve', 'Sleeve stripe and V-neck'], ['hat', 'Hats'], ['acc', 'Gloves and sleeves']];
  D.gear = [['team-florida-turquoise-jersey', 'Team Florida Turquoise Jersey', 'jersey', 30], ['team-florida-black-jersey', 'Team Florida Black Jersey', 'jersey', 30], ['los-ninos-light-blue-jersey', 'Los Niños Light Blue Jersey', 'jersey', 30], ['los-ninos-black-jersey', 'Los Niños Black Jersey', 'jersey', 30], ['hustlers-turquoise-jersey', 'Hustlers Turquoise Jersey', 'jersey', 30], ['hustlers-black-jersey', 'Hustlers Black Jersey', 'jersey', 30], ['select-turquoise-jersey', 'Select Turquoise Jersey', 'jersey', 30], ['select-black-jersey', 'Select Black Jersey', 'jersey', 30], ['bolts-grey-jersey', 'Bolts Grey Jersey', 'jersey', 30], ['bolts-black-jersey', 'Bolts Black Jersey', 'jersey', 30], ['bolts-black-turquoise-jersey', 'Bolts Black/Turquoise Jersey', 'jersey', 30], ['bolts-grey-orange-jersey', 'Bolts Grey/Orange Jersey', 'jersey', 30],
    ['jersey-hustlers', 'Hustlers 2026 Fall Jersey', 'jersey', 30, 1], ['jersey-losninos', 'Los Niños 2026 Fall Jersey', 'jersey', 30, 1],
    ['turquoise-hoodie', 'Turquoise Hoodie', 'hoodie', 40], ['turquoise-and-pink-hoodie', 'Turquoise & Pink Hoodie', 'hoodie', 40], ['black-and-turquoise-hoodie', 'Black & Turquoise Hoodie', 'hoodie', 40], ['black-and-white-hoodie', 'Black & White Hoodie', 'hoodie', 40], ['light-blue-hoodie', 'Light Blue Hoodie', 'hoodie', 40], ['grey-hoodie', 'Grey Hoodie', 'hoodie', 40], ['olive-hoodie', 'Olive Hoodie', 'hoodie', 40],
    ['set-plate-turq', 'Home Plate Set, Turquoise', 'set', 60, 1], ['set-plate-blk-teal', 'Home Plate Set, Black / Teal', 'set', 60, 1], ['set-plate-white-teal', 'Home Plate Set, White / Teal', 'set', 60, 1], ['set-std-blk-teal', 'Standard Set, Black / Teal', 'set', 60, 1], ['set-std-blk-teal-pink', 'Standard Set, Black / Teal / Pink', 'set', 60, 1], ['set-std-turq-blk', 'Standard Set, Turquoise / Black', 'set', 60, 1], ['set-std-cbl-gold-wht', 'Standard Set, Columbia Blue / Gold', 'set', 60, 1],
    ['turquoise-t-shirt', 'Turquoise T-Shirt', 'tee', 30], ['black-turquoise-shirt', 'Black Turquoise Shirt', 'tee', 30], ['black-and-white-shirt', 'Black & White Shirt', 'tee', 30], ['light-blue-shirt', 'Light Blue Shirt', 'tee', 30], ['grey-t-shirt', 'Grey T-Shirt', 'tee', 30], ['olive-t-shirt', 'Olive T-Shirt', 'tee', 30],
    ['turquoise-black-sleeve', 'Turquoise Black Sleeve', 'sleeve', 30], ['turquoise-pink-outline', 'Turquoise Pink Outline', 'sleeve', 30], ['white-pink-outline', 'White Pink Outline', 'sleeve', 30], ['black-and-white-turquoise-sleeve', 'Black & White Turquoise Sleeve', 'sleeve', 30], ['black-pink-thin-sleeve', 'Black Pink Thin Sleeve', 'sleeve', 30], ['black-v-neck-turquoise-sleeve', 'Black V-Neck Turquoise Sleeve', 'sleeve', 30], ['black-v-neck-alt', 'Black V-Neck Alt', 'sleeve', 30], ['grey-v-neck-turquoise-sleeve', 'Grey V-Neck Turquoise Sleeve', 'sleeve', 30],
    ['the-game-black-hat', 'The Game Black Hat', 'hat', 30], ['the-game-black-lt-blue-f', 'The Game Black/Lt Blue F', 'hat', 30], ['the-game-light-blue', 'The Game Light Blue', 'hat', 30], ['decky-snapback-black-and-teal', 'Decky Snapback Black & Teal', 'hat', 30], ['decky-snapback-grey-and-teal', 'Decky Snapback Grey & Teal', 'hat', 30],
    ['glove-blk-teal', 'Batting Gloves, Black / Teal', 'acc', 30, 1], ['glove-blk-pink', 'Batting Gloves, Black / Pink', 'acc', 30, 1], ['glove-lightblue', 'Batting Gloves, Light Blue / Gold', 'acc', 30, 1], ['sleeve-blk-teal', 'Arm Sleeves, Black / Teal', 'acc', 20, 1], ['sleeve-teal-wht', 'Arm Sleeves, Teal / White', 'acc', 20, 1], ['sleeve-wht-teal-pink', 'Arm Sleeves, White / Teal / Pink', 'acc', 20, 1], ['sleeve-wht-cbl-gold', 'Arm Sleeves, White / Columbia Blue / Gold', 'acc', 20, 1]];
  D.sizes = ['YS', 'YM', 'YL', 'YXL', 'AS', 'AM', 'AL', 'AXL', 'A2XL', 'A3XL'];

  D.coaches = [['Matt Morales', 'Organization Director', '', 1]].concat(D.teams.map(function (t) { return [t.coach, t.age + ' ' + (t.hs ? 'Team Florida' : t.name), t.id]; }));
  return D;
})();
