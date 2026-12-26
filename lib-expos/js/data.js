/* LIB Expos: every fact on the site. Read December 25, 2026.
   SITE = https://libexpos.sites.playmetrics.com   DN = Diamond Nation's own news stories (addresses kept out, some carry a boy's name)
   FB = the club's Facebook page */
window.LIB = {
  // SITE footer (club email and phone). Building: SITE home, under the winter schedule.
  club: { name: 'LIB Expos', full: 'Locked In Baseball', phone: '973 267 0311', tel: '+19732670311',
    email: 'libexpos@gmail.com', street: '8 East Frederick Place', town: 'Cedar Knolls, NJ' },

  /* What the pump can show. Three buttons: Teams, Pitch (two ages, two halves of one button), Catch.
     Teams: SITE home, "2027 SPRING/SUMMER TEAM", eleven teams. Tryouts were October 20, 24 and 25, 2026: SITE/tryouts.
     Pitching: club flyer posted on its Facebook page December 23, 2026 (ages, days, prices) and SITE/tournament-a ($100 evaluation).
       The flyer says 13U to 18U on Wednesday and Saturday, times not set. The older web page says 15U to 18U on Wednesday and Sunday.
       So: newest ages, and no weekend day or hour is named.
     Catching: club flyer of December 22, 2026 ($320, 8U to 12U at 12:30, 13U to 18U at 1:30). Dates also on SITE/tournament-b.
     hours = printed weeks x printed times a week x one hour each. */
  classes: {
    teams: { name: 'Teams', grade: 'teams', school: 'LIB Expos', top: 'Teams', topDrums: '\u00a0\u00a011', left: 'Ages', hours: '10', right: '', month: 'TO', day: '17',
      when: 'Spring and summer 2027.', time: 'Missed October tryouts?', ask: 'Ask', big: 'Find his team', button: 'All eleven and when they practice', href: 'teams.html',
      say: 'Eleven teams for spring and summer 2027, 10U to 17U. October tryouts are done, but you can ask about a spot.' },
    young: { name: 'Pitching, 8U to 14U', grade: 'pitch', school: 'Gas Academy pitching', top: 'Price', topDrums: '$450', hours: '08', month: 'JAN', day: '06',
      when: 'Once a week, Wednesday nights.', time: 'One hour, two pitchers at a time.', button: 'Sign up for Gas Academy', href: 'gas-academy.html?class=young',
      say: 'Gas Academy pitching, 8U to 14U. 450 dollars. Once a week, Wednesday nights, for 8 weeks, one hour, two pitchers at a time. Starts January 6.' },
    older: { name: 'Pitching, 13U to 18U', grade: 'pitch', school: 'Gas Academy pitching', top: 'Price', topDrums: '$650', hours: '16', month: 'JAN', day: '06',
      when: 'Twice a week: Wed + weekend.', time: '15U+, no Phase 1? Add $100.', button: 'Sign up for Gas Academy', href: 'gas-academy.html?class=older',
      say: 'Gas Academy pitching, 13U to 18U. 650 dollars. Twice a week, Wednesday plus a weekend day, for 8 weeks, one hour each time, 16 hours. Starts January 6. Anybody 15U or older who was not in Phase 1 adds a 100 dollar evaluation.' },
    catching: { name: 'Catching', grade: 'catching', school: 'Catching class', top: 'Price', topDrums: '$320', hours: '08', month: 'JAN', day: '09',
      when: '8 Saturdays. 8U to 12U at 12:30.', time: '13U to 18U at 1:30.', button: 'Sign up for catching class', href: 'catching.html',
      say: 'Catching class. 320 dollars. 8 Saturdays starting January 9, one hour. 8U to 12U at 12:30, 13U to 18U at 1:30.' }
  },

  /* Expos Futures, 7U to 9U: club Facebook post, November 24, 2026. New for spring 2027, tryouts December 3 and 5 are done,
     winter training starts in February. Not one of the eleven teams. */

  /* 2027 teams: SITE home, "2027 SPRING/SUMMER TEAM".
     Hours, December to February: SITE home, weekly schedule. All pm. No end times are printed.
     p = practice, s = speed, agility and arm care. He has to be here at the earlier one (arrive() in js/site.js).
     fall = SITE fall 2026 tournament pages, Saturdays (10/7 is a Wednesday). u USABL, d Diamond Nation, p Perfect Game, c CPBA.
     15U was one list for both teams. None is printed for 10U or 16U. */
  teams: [
    { id: '10u', age: '10U', mon: '4:00', monS: '5:00', day: 'Tue', also: '5:00', alsoS: '4:00', page: '10u.html', photo: '10u-2026-fathers-day', photoH: 600, cap: 'Last season’s 10U, 2026. Father’s Day Classic, silver bracket champions.' },
    { id: '11u', age: '11U', mon: '5:00', monS: '4:00', day: 'Tue', also: '6:00', alsoS: '5:00', fall: 'u9/12 u9/19 u9/26 d10/3 u10/10' },
    { id: '12u', age: '12U', mon: '5:00', monS: '4:00', day: 'Thu', also: '5:00', alsoS: '4:00', fall: 'u9/5 u9/12 d9/19 d9/26 d10/3 u10/10' },
    { id: '13u-blue', age: '13U', side: 'Blue', mon: '6:00', monS: '7:00', day: 'Thu', also: '6:00', alsoS: '5:00', fall: 'd9/12 d9/19 u9/26 d10/3 d10/17 d10/23', page: '13u-blue.html', photo: '13u-blue-2026-spring-swing', photoH: 600, cap: 'Last season’s 13U Blue, 2026. The first of three titles.' },
    { id: '13u-black', age: '13U', side: 'Black', mon: '6:00', monS: '7:00', day: 'Tue', also: '7:00', alsoS: '6:00', fall: 'u9/5 d9/12 d9/19 u9/26 d10/3 u10/17', page: '13u-black.html', photo: '13u-black-2026-hat-toss', photoH: 569, cap: 'Last season’s 13U Black, 2026. Triple Crown Classic champions.' },
    { id: '14u-blue', age: '14U', side: 'Blue', mon: '7:00', monS: '6:00', day: 'Thu', also: '7:00', alsoS: '6:00', fall: 'd9/12 u9/19 p9/26 d10/3 d10/17' },
    { id: '14u-black', age: '14U', side: 'Black', mon: '7:00', monS: '6:00', day: 'Tue', also: '8:00', alsoS: '7:00', fall: 'u9/5 d9/12 u9/19 u9/26 u10/3 d10/17 d10/24' },
    { id: '15u-blue', age: '15U', side: 'Blue', mon: '8:00', day: 'Thu', also: '8:00', fall: 'd9/12 d9/19 p9/26 u10/3 d10/17' },
    { id: '15u-black', age: '15U', side: 'Black', mon: '8:00', day: 'Tue', also: '9:00', fall: 'd9/12 d9/19 p9/26 u10/3 d10/17' },
    { id: '16u', age: '16U', mon: '9:00', day: 'Thu', also: '9:00' },
    { id: '17u', age: '17U', mon: '9:00', day: 'Thu', also: '9:00', fall: 'p9/12 d9/19 d9/26 c10/3 d10/10' }
  ],

  /* Gas Academy: prices, ages, days: FB flyer December 23, 2026. The hour (15, 30, 15), end dates and the $100 evaluation: SITE/tournament-a.
     Catching: FB flyer December 22, 2026. Topics and dates: SITE/tournament-b. */
  gas: { once: 450, twice: 650, evaluation: 100, catching: 320 },
  catching: {
    young: { ages: '8U to 12U', time: '12:30', title: 'The Big 3', note: 'Ages 8U to 12U. Three things, over and over, for an hour.', list: ['Receiving', 'Blocking', 'Throwing'] },
    older: { ages: '13U to 18U', time: '1:30', title: 'Ten point check', note: 'Ages 13U to 18U. Fast drills for the serious catcher, with numbers and video.', list: ['Set up', 'Signaling', 'Receiving', 'Framing', 'Blocking', 'Throwing to bases', 'Bunt plays', 'Tag and force plays', 'Pitch calling and sequencing', 'Game management'] }
  },

  /* The club's own list: SITE/training-camps ("EXPOS IN COLLEGE/PRO BASEBALL") and the commits on SITE home.
     No years and no "played" or "committed" on that page, so the site says "on our list". School spelling tidied. Made by _work/make_data.py */
  colleges: /*COLLEGES*/[
    ["Adelphi", ["Carlos Acosta"]],
    ["Arcadia", ["Danny Castaneda"]],
    ["Arizona", ["Quinn O’Rourke"]],
    ["Babson", ["Gerry Defillipo"]],
    ["Bard", ["Sam Slackman"]],
    ["Binghamton", ["Alex Barratta"]],
    ["Bloomfield", ["Curtis Battle", "Malachi Jones"]],
    ["Boston College", ["Sean Budis", "Chris Markovich"]],
    ["Brandeis", ["Joe Fava"]],
    ["Bridgeport", ["Christian Ortiz"]],
    ["Brown", ["Marc Sredojevic"]],
    ["Bryant", ["Tyler Tornberg"]],
    ["Bucknell", ["Brendan Lowery"]],
    ["Caltech", ["Ryan Ruscansky"]],
    ["Carleton", ["Tom Wolf"]],
    ["Centenary", ["Nick Santcross"]],
    ["Chesapeake College", ["Aaron Wolderich"]],
    ["Clark", ["Casey Gorczyca"]],
    ["Coast Guard", ["Luke Sniatkowski"]],
    ["Coastal Carolina", ["Storm Parish"]],
    ["Colby", ["Drew Speace"]],
    ["College of Charleston", ["Carter Chase"]],
    ["College of Staten Island", ["Dom Castiglione"]],
    ["Cornell", ["Tom Clancy"]],
    ["Delaware State", ["Curtis Battle"]],
    ["Dickinson", ["Ian Beumee", "Chris DelSandro"]],
    ["Drew", ["Ryan Fitzpatrick", "Elijah Frix", "Connor Ruscansky", "Connor Stokoe", "Nick Yaccarino"]],
    ["Duke", ["Mark Hindy"]],
    ["East Tennessee State", ["Blake Tyburczy"]],
    ["Elon", ["Justin Casella"]],
    ["FDU", ["Sam Bromage", "Nick DeAngelis", "Vin DeSantis", "Chris Kubas", "Matt Nodoro", "Lucas Reidda", "AJ Yurista"]],
    ["Felician", ["Gerard Defillipo"]],
    ["Fordham", ["Pete DeMaria"]],
    ["Franklin & Marshall", ["Dax Bush", "Matt Devlin", "Keith Harrison", "Greg Nieskens", "Chris Vincent"]],
    ["Gettysburg", ["Sam Blanchard", "Luc Bush", "Emory Carlson", "Dan Comtois", "Mike Giammarino", "Jack Hadzima"]],
    ["Grinnell", ["Drew Aromando"]],
    ["Hamilton", ["Callum Slater"]],
    ["Hobart", ["Andrew Summa"]],
    ["Hofstra", ["Jake Fallon"]],
    ["Hood", ["Ryan McCreedy"]],
    ["Iona", ["Kieran Callanan", "Brendan Callanan", "Ryan Casey"]],
    ["Ithaca", ["Devin Aiken", "Ryan Nieskens"]],
    ["Kean", ["Santino Czarecki", "Joe Kealy", "Billy Wingren"]],
    ["La Salle", ["Nick Hammer"]],
    ["Lafayette", ["Justin Johnson", "Wes Maksimow", "Ethan O’Connor", "Joe Skapinetz", "Chris Vaughan", "Justin Weiss"]],
    ["Lebanon Valley", ["Will Duffy"]],
    ["Lehigh", ["Tommy Lamar", "Shane O’Neill", "Lucas Rich", "Matt Stamford", "Owen Walewander"]],
    ["Lenoir-Rhyne", ["Will O’Rourke"]],
    ["LIU", ["Jack Cartaina"]],
    ["Lynchburg", ["Tanner Fulton"]],
    ["Mansfield", ["Jake Manke"]],
    ["Maryland", ["Chase Bagley", "Devin Russell"]],
    ["Marymount", ["Matt Santacross"]],
    ["Marywood", ["Joe Hunt"]],
    ["Michigan", ["Ryan O’Rourke"]],
    ["Misericordia", ["Scott Carton", "Jeff Policarpio", "James Wickenheiser"]],
    ["Mississippi State", ["Justin Weiss"]],
    ["Monmouth", ["David Horvath", "Aidan Watson"]],
    ["Montclair State", ["Brandan Lopez", "Mike Manfra", "Max Oswald", "Nick Scimone", "Chris Walker"]],
    ["Morehead State", ["Matt Bettio"]],
    ["Muhlenberg", ["Aiden Nugent"]],
    ["NJCU", ["John Casella"]],
    ["NJIT", ["Pat O’Hare"]],
    ["Northeastern", ["Matt Devlin", "Tommy Githens"]],
    ["Notre Dame", ["Jared Zimbardo"]],
    ["NYU", ["Julian Henry"]],
    ["Oregon", ["Justin Casella"]],
    ["Pace", ["Dom Castiglione"]],
    ["Penn", ["Matt O’Neill", "Nick Pedalino"]],
    ["Pitt-Bradford", ["Tyler Hoops"]],
    ["Post", ["Miguel De Los Santo"]],
    ["Quincy", ["Jon Cocchio"]],
    ["Quinnipiac", ["Jared Zimbardo"]],
    ["Ramapo", ["Casey Kucerka", "James Pazdera"]],
    ["Rhode Island", ["Tyler Brosius", "Mark Silvestri"]],
    ["Rider", ["Jake Barbiere", "Nick Shuhet"]],
    ["RIT", ["Jake Sempervive"]],
    ["Rochester", ["Jack Donlon", "Evan Janifer"]],
    ["Roger Williams", ["Dylan Schoefeld"]],
    ["Rowan", ["Karson Harcourt", "John Tyler Jacobs", "Zach Leach", "Justin Provost", "Mike Roma", "Pat Sudnikovich"]],
    ["Rutgers", ["Ben Gorski", "Tyler Tornberg"]],
    ["Rutgers-Newark", ["Jonathan Moore", "Chris Suleski"]],
    ["Sacred Heart", ["Kyle Oliver", "Tom Pinto"]],
    ["Saint Anselm", ["Shaine Carpenter"]],
    ["Saint Elizabeth", ["Chris Fritz"]],
    ["Saint Peter’s", ["Brennan Rowe"]],
    ["Salisbury", ["Bryan Sherman"]],
    ["Salve Regina", ["Jason Arrigo", "James Grizzetti", "Alex Holberton", "Bradley Horan"]],
    ["Scranton", ["Dom Correale", "Mike Fox", "Ryan Lavin"]],
    ["Seton Hall", ["Nick Bisaccia", "Connor Byrne", "David Haberman", "Brennan O’Neill"]],
    ["Siena", ["Connor Byrne"]],
    ["Skidmore", ["Kyle Bowes", "Sam Browning", "Joe Morrissey"]],
    ["Springfield College", ["Sam Bastardo", "Javier Bonfante"]],
    ["St. John Fisher", ["Dom Pisciotto"]],
    ["Stanford", ["Tommy O’Rourke"]],
    ["Stevens Institute", ["Mike Kaspar"]],
    ["Susquehanna", ["Caden Breault"]],
    ["TCNJ", ["Max Guidice", "Tom Kelly"]],
    ["Towson", ["Jay Sanford"]],
    ["Tufts", ["Pete DeMaria", "Ian Kinney", "Matt Lee"]],
    ["Tulane", ["Rob Price"]],
    ["UMass", ["Greg Nieskens"]],
    ["UMBC", ["Joe Pucek"]],
    ["Vanderbilt", ["Tommy O’Rourke"]],
    ["VCU", ["Braedin Hunt"]],
    ["Villanova", ["Andrew Blazoski", "Luke Jacobson", "Pat Montfort"]],
    ["Virginia", ["Billy Price", "Justin Weiss"]],
    ["Wagner", ["John Castiglione", "Tyler Sanfilippo"]],
    ["Wake Forest", ["Justin Johnson"]],
    ["Washington University in St. Louis", ["Brandon Deger"]],
    ["West Liberty", ["Connor Clarke"]],
    ["West Virginia", ["Nick DeNicola"]],
    ["Westfield State", ["Artie Conover"]],
    ["Wheaton", ["George Mulcahey"]],
    ["William & Mary", ["Mark Hindy"]],
    ["William Paterson", ["Danny Castaneda", "Nick Durso"]],
    ["Williams", ["Sean Hager"]],
    ["WPI", ["Tom Burns"]]
  ]/*END*/,

  /* The four who got to pro ball. The club's list (SITE/training-camps) prints the pro team beside each name.
     Tommy O'Rourke: vucommodores.com/sports/baseball/roster/player/tommy-orourke. Matt O'Neill: pennathletics.com/news/2019/6/5/baseball-mets-select-matt-o-neill-in-2019-mlb-draft
     Justin Johnson: godeacs.com/sports/baseball/roster/justin-johnson/7157
     Travis Perry: round 28, pick 826, right handed pitcher, Indian River State: calltothepen.com/2018/06/11/2018-mlb-draft-review-every-team/2/ (opened December 25, 2026) */
  pros: [
    ["Yankees", ["Tommy O’Rourke"]],
    ["Mets", ["Matt O’Neill"]],
    ["Royals", ["Justin Johnson"]],
    ["Giants", ["Travis Perry"]]
  ],
  // what people type for the schools the club prints as letters
  also: { 'FDU': 'Fairleigh Dickinson', 'LIU': 'Long Island University', 'TCNJ': 'The College of New Jersey', 'NJIT': 'New Jersey Institute of Technology', 'NJCU': 'New Jersey City University',
    'UMBC': 'Maryland Baltimore County', 'VCU': 'Virginia Commonwealth', 'NYU': 'New York University', 'WPI': 'Worcester Polytechnic', 'RIT': 'Rochester Institute of Technology', 'UMass': 'Massachusetts',
    'Penn': 'University of Pennsylvania UPenn', 'Saint Peter’s': 'St Peters', 'Saint Anselm': 'St Anselm', 'Saint Elizabeth': 'St Elizabeth', 'St. John Fisher': 'Saint John Fisher', 'Coast Guard': 'United States Coast Guard Academy' },

  /* Coaches page. Names, roles, phones: SITE/staff.
     Todd Leathers as coach: DN stories of September 16, 2025 (17/18U Fall Fury), June 14, 2026 (16U Blue, Super 16) and June 11, 2024 (16U, the ten pitch at bat).
     Chris Bagley: DN June 22, 2026 and shupirates.com/news/2009/3/25/Baseball_Hires_Chris_Bagley_As_Assistant_Coach
     Ethan O'Connor: goleopards.com/sports/baseball/roster/2022
     Game page opponents: Wladyka Continental (DN June 11, 2024), Sportika Baseball 16U Blue (DN October 15, 2023).
     Chase Bagley, Maryland: umterps.com class list of January 27, 2026. */

  // The menu. Order is what parents look for first.
  pages: [
    ['Teams', 'teams.html', '10U to 17U, and what time to be here'],
    ['Tryouts', 'tryouts.html', 'Ask about a spot'],
    ['Gas Academy', 'gas-academy.html', 'Pitching, from January 6'],
    ['Catching', 'catching.html', 'Saturdays, from January 9'],
    ['Winter hours', 'schedule.html', 'Who is in the building'],
    ['Titles', 'titles.html', 'The banners, newest year first'],
    ['Great games', 'games.html', 'We kept the receipts'],
    ['College list', 'colleges.html', 'Look up a school'],
    ['Coaches', 'coaches.html', 'Three owners, three coaches'],
    ['Photos', 'photos.html', 'Postcards'],
    ['Contact', 'contact.html', '973 267 0311']
  ]
};
