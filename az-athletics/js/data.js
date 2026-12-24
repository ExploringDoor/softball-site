/* Arizona Athletics Baseball sample site: all content lives here.
   REAL = taken from azathleticsbaseball.com or the club's public Perfect Game pages (Dec 2026).
   Anything marked sample:true is made up to show a feature and is labelled Sample on the page. */
window.AZA = {
  club: {
    name: 'Arizona Athletics Baseball',
    short: 'AZ Athletics',
    plays: 'Marucci Athletics',
    city: 'Peoria, Arizona',
    ages: '9U to 18U',
    mission: 'The mission of the AZ Athletics is to utilize the knowledge of our high school varsity coaches to develop the skills of players and to expose their talents to college and professional scouts.',
    about: [
      'The Athletics Baseball Program (9U to 18U) has been designed to aggressively assemble the most dedicated and elite baseball players in Arizona. Our program\'s goal is to create opportunities for all players by way of quality instruction, local and national tournaments, developmental and college consultations and exposure to the college and professional ranks through showcases and recruiting profiles.',
      'The Arizona Athletics programs are much more than just baseball. It is about learning life lessons and creating a family outside the diamond. Family, best friends and brothers are all terms that our players use when they are involved in the Athletics program. Having talented players is not the only thing a team needs to win championships. Playing together and playing for each other are just as important.'
    ],
    standard: [
      'The AZ Athletics use sports specific training to achieve a broader impact on our athletes. This is achieved through a standard of excellence set by our coaches and roving instructors. That standard of excellence is the founding principle of the AZ Athletics Baseball Academy and it resonates throughout all of our age groups, guiding the continued growth of our athletes.',
      'But teaching baseball skills is not the only thing the A\'s do for their players. They teach that attitude, effort and the importance of preparation are what make great baseball players and, more importantly, great people. The lessons learned here go past the lines and into the real world.'
    ],
    coachStandard: 'Each one of the Athletics coaches is a teacher, leader and mentor with an extensive background in baseball. They each go through an interview process and must have high school coaching experience or college playing experience to be on the Athletics coaching staff. Each coach teaches his team with pride and passion and always has the players\' best interests in mind when practicing, playing and competing in tournaments.',
    youthModel: 'Our youth teams are separated into two teams at each age division: Black and Orange. Athletics Orange teams carry the players graded in the top 10 at that age group and typically play Majors level tournaments and showcases. Athletics Black teams carry the players graded 13 through 22 and typically play AA or AAA. Beginning at 9U and working all the way to 14U, the Athletics have a comprehensive program where players are developed to move to the next level each year.',
    values: ['Attitude','Team','Humility','Leadership','Effort','Trust','Intentional','Courage','Servant'],
    social: { x: 'https://x.com/AZ_Athletics', xHandle: '@AZ_Athletics', ig: 'https://instagram.com/azathelticsbaseball' },
    store: 'https://lockerroom.maruccisports.com/#/selectStore'
  },

  /* Real numbers. Source noted on the page. */
  facts: [
    { n: '40', l: 'Top 3 finishes at Perfect Game events', s: '13 titles, 14 runner-up, 13 third' },
    { n: '5', l: 'Alumni who reached the big leagues', s: 'Per the club\'s Perfect Game page' },
    { n: '27', l: 'Alumni selected in the MLB Draft', s: 'Per the club\'s Perfect Game page' },
    { n: '110', l: 'College commitments posted by the club', s: 'Classes of 2014 to 2023' }
  ],
  history: { season: '2013 to 2014', teams: 9, finals: 56, titles: 28, nationals: 5 },

  staff: [
    { name: 'Eric Gardner', role: 'Owner, President and CEO', phone: '602-694-4973', email: 'azathletics@gmail.com' },
    { name: 'Heidi Gardner', role: 'Director of Finance', email: 'heidigardner@cox.net' },
    { name: 'Mickee Tewers', role: 'Director of Team Operations, Player and Team Development', phone: '602-400-9493', email: 'mickeetewers@gmail.com' }
  ],

  /* 2026-27 teams exactly as listed on the club's Perfect Game organization page (2027 season). */
  teams: [
    { id: '2027-priestly', name: '2027 Priestly', age: '18U', cls: 2027, record: '8-1-1',
      badge: 'Champions, 2026 18U PG Wood Bat Fall Kick-off',
      notes: ['Regional rank No. 1 on Perfect Game (MoW region, 18U, fall 2026)', 'National ranking: Honorable Mention', 'Went 6-0 at the Fall Kick-off and won the final 10-1'],
      events: [
        { name: '2026 18U PG Wood Bat Fall Kick-off', when: 'Sep 5 to 7, 2026', where: 'Goodyear, AZ', finish: 'Champions', mvp: 'Drew Lindblom',
          all: ['Zharius McAllister','Drew Lindblom','Jared Jimenez','William Parker','Dylan Taylor'],
          games: [['Pool','W','7-1','SoCal Vipers National'],['Pool','W','5-4','PFA Blue Jays'],['Pool','W','10-6','Channy Ortiz Academy'],['Semifinal','W','3-2','SABA'],['Championship','W','10-1','PFA West \'27']] },
        { name: '2026 18U WWBA National Baseball Invitational', when: 'Sep 18 to 20, 2026', where: 'Mesa, AZ',
          all: ['Gavin Cram','Vincent Richard','Bryce Hallock','Max Gamboa','William Parker'] }
      ],
      roster: [[14,'Patrick Bromund',2027,'LHP'],[12,'Brady Carlin',2027,'OF'],[3,'Gavin Cram',2027,'SS'],[18,'Max Gamboa',2028,'SS'],[25,'Bryce Hallock',2029,'C'],[10,'Jared Jimenez',2028,'SS'],[11,'Jeremy Johnson',2027,'SS'],[1,'Drew Lindblom',2027,'2B'],[67,'Braden Maine',2027,'RHP','Cochise College'],[21,'Zharius McAllister',2027,'1B'],[24,'Noah Mendonca',2028,'RHP'],[23,'Zach Osborne',2027,'OF'],[2,'William Parker',2027,'OF','Central Arizona College'],[4,'Vincent Richard',2027,'C'],[45,'Ryder Rush',2027,'RHP'],['','Colton Shreeve',2027,'RHP'],[30,'Colten Stechnij',2028,'LHP'],[6,'Dylan Taylor',2027,'OF'],['','Holden Walker',2028,'OF'],[22,'Carter Watson',2027,'SS']] },
    { id: '2027-durkiewicz', name: '2027 Durkiewicz', age: '18U', cls: 2027, record: '4-4-2',
      notes: ['Opened the 18U PG Fall National Championship 2-0-1 in pool play'],
      events: [
        { name: '2026 18U PG Fall National Championship', when: 'Sep 11 to 14, 2026', where: 'Surprise, AZ',
          games: [['Pool','W','11-2','Slammers Hatcher'],['Pool','W','4-1','Swarm Red Elite National 2027'],['Pool','T','5-5','AZBC 2027 BD']] },
        { name: '2026 18U Best of the West Fall World Series', when: 'Oct 2 to 4, 2026', where: 'Goodyear, AZ',
          all: ['Carter Moreno','Justin Phillips','Jovanny Sanchez','Alex Lekousis'] },
        { name: '2026 18U Arizona Fall State', when: 'Oct 16 to 18, 2026', where: 'Goodyear, AZ',
          all: ['Reid Tworek','Jack Bunker','Patrick Bromund','Alex Lekousis','Niko Lekousis','Holden Walker'] }
      ],
      roster: [[27,'Carsen Barton',2029,'2B'],[5,'Trenton Brandau',2027,'2B'],[2,'Landon Brewer',2027,'OF'],[14,'Patrick Bromund',2027,'LHP'],[9,'Jack Bunker',2027,'2B'],[13,'Jordan Bunker',2027,'C'],[22,'Colton Campbell',2027,'C'],[33,'Ryan Davila',2027,'RHP'],[34,'Frank Dutchover-Whitson',2028,'2B'],['','Josiah Gonzales',2028,'RHP'],[17,'James Henry',2027,'1B'],[11,'Jeremy Johnson',2027,'SS'],[1,'Alex Lekousis',2029,'3B'],[99,'Niko Lekousis',2027,'RHP'],[3,'Carter Moreno',2028,'1B'],['','Justin Phillips',2028,'C'],[21,'Noah Rojas',2028,'SS'],['','Jovanny Sanchez',2027,'C'],[24,'Zachary Talley',2027,'OF'],['','Reid Tworek',2027,'RHP'],['','Holden Walker',2028,'OF']] },
    { id: '2028-grannis', name: '2028 Grannis', age: '18U', cls: 2028, record: '4-4-1',
      badge: 'Runner-up, 2026 17U PG Wood Bat Fall Kick-off',
      notes: ['Won all four pool games to reach the 17U Fall Kick-off final', 'A 2028 class team playing up at 18U'],
      events: [
        { name: '2026 17U PG Wood Bat Fall Kick-off', when: 'Sep 5 to 7, 2026', where: 'Goodyear, AZ', finish: 'Runner-up',
          all: ['Creighton Ogden','Graden Rush','Kason Crager','Gavin Roemersberger','Alex Lekousis','Cooper Daley','Cooper Frost'],
          games: [['Pool','W','5-4','Maverix'],['Pool','W','4-3','Billings Bandits'],['Pool','W','11-5','PFA West 2028'],['Pool','W','16-3','Scottsdale Select 2028']] },
        { name: '2026 18U PG Fall National Championship', when: 'Sep 11 to 14, 2026', where: 'Surprise, AZ',
          all: ['Tristan Talbert','Graden Rush','Evan Dianda'] }
      ],
      roster: [['','Jacob Arzaga',2028,'C'],['','Cale Baker',2027,'SS'],['','Ayden Banda',2029,'SS'],['','Evan Beckett',2027,'SS'],['','Billy Ceniceros',2028,'RHP'],['','Kason Crager',2028,'1B'],['','Cooper Daley',2028,'SS'],['','Evan Dianda',2028,'OF'],['','Cooper Frost',2027,'RHP'],['','Chase Gilmore',2027,'RHP','Loyola Marymount'],['','Memphis Hughes',2028,'2B'],['','Connor Hulsey',2027,'MIF'],['','Alex Lekousis',2029,'3B'],['','Creighton Ogden',2028,'C'],['','Reilly Rivera',2029,'OF'],['','Gavin Roemersberger',2028,'OF'],['','Graden Rush',2028,'2B'],['','Tristan Talbert',2027,'OF','Minot State University'],['','Reece Wilson',2028,'SS']] },
    { id: '2028-sting', name: '2028 Sting', age: '17U', cls: 2028, record: '4-3-0',
      notes: ['Three pool wins at the 17U Fall Kick-off, including a 12-0 shutout'],
      events: [
        { name: '2026 17U PG Wood Bat Fall Kick-off', when: 'Sep 5 to 7, 2026', where: 'Goodyear, AZ',
          all: ['Troy Tewers','McGuire Ryan','Troy Lydic','Jayston Marrufo'],
          games: [['Pool','W','10-9','Scottsdale Select 2028'],['Pool','W','13-5','Billings Bandits'],['Pool','W','12-0','Maverix']] },
        { name: '2026 18U Arizona Fall State', when: 'Oct 16 to 18, 2026', where: 'Goodyear, AZ',
          all: ['Jaxson Fleck','Diego Peral','Makhi Kirschner','Sean Simon','Troy Lydic'] }
      ],
      roster: [['','Jaxson Fleck',2029,'1B'],['','Daniel Grifford',2028,'OF'],['','Jonah Hargrave',2029,'SS'],['','Max Jaramillo',2027,'OF'],['','Makhi Kirschner',2028,'SS'],['','Andrei Krikliwy',2028,'C'],['','Troy Lydic',2030,'C'],['','Jayston Marrufo',2028,'LHP'],['','Jameson Mohler',2028,'C'],['','Nicolas Pacimeo',2029,'C'],['','Diego Peral',2028,'SS'],['','Casey Price',2030,'MIF'],['','Cage Puchta',2028,'RHP'],['','McGuire Ryan',2028,'OF'],['','Sean Simon',2029,'OF'],['','Breckin Smith',2028,'RHP'],['','Eli Stewart',2030,'SS'],[2,'Troy Tewers',2028,'3B','San Diego State'],['','Caden Wheeler',2028,'OF'],['','Wes Wolfley',2029,'RHP']] },
    { id: '2028-ponce', name: '2028 Ponce', age: '17U', cls: 2028,
      notes: ['Reached the quarterfinals of the 17U Best of the West Fall World Series'],
      events: [
        { name: '2026 17U Best of the West Fall World Series', when: 'Oct 9 to 11, 2026', where: 'Goodyear, AZ', finish: 'Quarterfinalist',
          all: ['Ayden Banda','Ronnie Bustamante','Nate Topete','Deagan Owens','Hunter Babe'],
          games: [['Pool','W','5-2','SW Futures']] },
        { name: '2026 18U Arizona Fall State', when: 'Oct 16 to 18, 2026', where: 'Goodyear, AZ',
          all: ['Ben Blair','Nick Topete','Bryce Hallock'] }
      ],
      roster: [[6,'Ayden Banda',2029,'SS'],[50,'Ben Blair',2028,'OF'],[11,'Grayson Bunte',2028,'3B'],[15,'Ronnie Bustamante',2028,'1B'],[14,'Karpenter Davis',2028,'C'],['','Jonah G.',2031,'SS'],[25,'Bryce Hallock',2029,'C'],[88,'Kadence Hedglin',2028,'1B'],[19,'Zach Klone',2028,'SS'],[3,'Ryan Nelson',2029,'RHP'],[41,'Deagan Owens',2029,'RHP'],[0,'Sayan Patel',2028,'RHP'],[7,'Joseph Russell',2030,'3B'],[5,'Nate Topete',2030,'SS'],[22,'Nick Topete',2028,'1B'],[28,'Ryan Turner',2029,'C'],[1,'Austin Whitley',2028,'C']] },
    { id: '2029-wilcoxson', name: '2029 Wilcoxson', age: '16U', cls: 2029,
      events: [
        { name: '2026 16U PG Fall National Championship', when: 'Sep 18 to 21, 2026', where: 'Surprise, AZ',
          all: ['Nate Topete'], games: [['Pool','W','7-4','Scottsdale Select 2029']] }
      ],
      roster: [[12,'Hunter Babe',2030,'C'],[22,'Callen Brown',2029,'OF'],[1,'Gunnar Bustamante',2030,'MIF'],[44,'Brady Cook',2030,'2B'],[3,'Hudson Gibbons',2030,'RHP'],[9,'Isaac Hyman',2030,'1B'],[19,'Tanner Kahl',2029,'OF'],[27,'Mason Lefevre',2030,'2B'],[10,'Ashton Means',2029,'OF'],[30,'Ryan Nelson',2029,'RHP'],['','Andrew Padfield',2030,'3B'],[7,'Joseph Russell',2030,'3B'],[15,'John David Staub',2030,'3B'],[5,'Nate Topete',2030,'SS'],[24,'Kaiden Wiler',2030,'C']] },
    { id: '2030-wilcoxson', name: '2030 Wilcoxson', age: '15U', cls: 2030, record: '3-3-0',
      events: [
        { name: '2026 15U Best of the West Fall World Series', when: 'Oct 2 to 4, 2026', where: 'Goodyear, AZ',
          all: ['Logan Gregory','Kingston Jones','Brady Cook','Isaac Hyman'], games: [['Pool','W','11-2','Catalyst Cardinals Putt']] },
        { name: '2026 15U Arizona Fall State', when: 'Oct 16 to 18, 2026', where: 'Mesa, AZ', all: ['Kaiden Wiler'] }
      ],
      roster: [[12,'Hunter Babe',2030,'C'],[1,'Gunnar Bustamante',2030,'MIF'],[22,'Brady Cook',2030,'2B'],[23,'Logan Gregory',2030,'C'],[9,'Isaac Hyman',2030,'1B'],[3,'Kingston Jones',2030,'SS'],['','Mason Kathol',2030,'MIF'],['','Mason Lefevre',2030,'2B'],[10,'Mason Lewis',2030,'RHP'],['','Dominic R.',2031,'MIF'],['','Felix Ramirez',2030,'MIF'],['','Miguel R.',2031,'OF'],['','Kaiden Wiler',2030,'C']] },
    { id: '2030-grannis', name: '2030 Grannis', age: '15U', cls: 2030, events: [], roster: [] },
    { id: '2032', name: '2032', age: '13U', cls: 2032, youth: true, coach: 'Erik McMahon',
      events: [
        { name: '2026 13U Arizona Fall Super Regional NIT', when: 'Sep 18 to 20, 2026', where: 'Mesa, AZ', all: ['Quinn K.'], games: [['Pool','W','14-1','Heat Baseball Club']] },
        { name: '2026 13U PG Fall National Championship', when: 'Oct 2 to 4, 2026', where: 'Mesa, AZ',
          all: ['Andre M.','Ethan M.','Ethan H.','Riley H.','Kasen Q.','Christian B.','Hanley R.','Quinn K.'] }
      ],
      roster: [[10,'Isaac B.',2032,'SS'],[16,'Christian B.',2032,'OF'],[20,'Frankie G.',2033,'C'],[9,'Ronin H.',2032,'LHP'],[12,'Riley H.',2031,'C'],[11,'Ethan H.',2031,'RHP'],[5,'Quinn K.',2032,'SS'],[23,'Ethan M.',2032,'1B'],[3,'Andre M.',2032,'OF'],[24,'Kasen Q.',2032,'C'],[13,'Hanley R.',2032,'3B']] }
  ],

  /* Pros, per the Marucci Athletics organization page on Perfect Game (Dec 2026). */
  mlb: [
    { n: 'Scott Kingery', y: 2012, pos: 'SS', debut: 'Philadelphia Phillies', date: 'March 30, 2018' },
    { n: 'Josh Rojas', y: 2013, pos: 'MIF', debut: 'Arizona Diamondbacks', date: 'August 12, 2019' },
    { n: 'Alejo Lopez', y: 2015, pos: 'SS', debut: 'Cincinnati Reds', date: 'June 28, 2021' },
    { n: 'Seth Martinez', y: 2013, pos: 'RHP', debut: 'Houston Astros', date: 'September 20, 2021' },
    { n: 'Beau Brieske', y: 2016, pos: 'RHP', debut: 'Detroit Tigers', date: 'April 23, 2022' }
  ],
  draft: [
    ['Cody Boshell', 2026, 'Diamondbacks', 11, 2026], ['Brandon Compton', 2022, 'Marlins', 2, 2025], ['Daniel Avitia', 2021, 'Cubs', 12, 2024],
    ['Channy Ortiz', 2017, 'Diamondbacks', 14, 2021], ['Kona Quiggle', 2016, 'Tigers', 16, 2019], ['Dallas Litscher', 2014, 'Orioles', 10, 2018],
    ['Tyler Frost', 2014, 'White Sox', 15, 2017], ['Scott Kingery', 2012, 'Phillies', 2, 2015], ['Austin Byler', 2011, 'Diamondbacks', 11, 2015]
  ],
  alumni: [
  ["Tyler Acton", 2023, "SS", "New Mexico State University"],
  ["Antonio Gianni", 2023, "OF", "University of Kansas"],
  ["Charles Heil", 2023, "RHP", "Army West Point"],
  ["Brandon Compton", 2022, "OF/LHP", "Arizona State University", "brandon-compton.webp"],
  ["Carson Gnetz", 2022, "OF", "Chandler-Gilbert CC"],
  ["Blake Hammond", 2022, "RHP", "Northwest Nazarene University"],
  ["Stephen Hernandez", 2022, "LHP", "Arizona State University"],
  ["Daniel Hutchinson", 2022, "RHP", "Chandler-Gilbert CC"],
  ["Eddie Montoya", 2022, "OF", "Regis University"],
  ["Seth Moore", 2022, "1B/OF", "Chandler-Gilbert CC"],
  ["Kellen Newsome", 2022, "SS", "Northwest Nazarene University"],
  ["Gavin Noreus", 2022, "SS", "Kankakee Community College"],
  ["Matthew Olson", 2022, "2B", "Evangel University"],
  ["Caiden Padget", 2022, "LHP", "Colorado State Pueblo"],
  ["Nick Pisano", 2022, "C", "Phoenix College"],
  ["Stryder Salas", 2022, "RHP", "Utah Valley University"],
  ["Ayden Sauerbrei", 2022, "RHP", "Minot State University"],
  ["Aiden Schumaker", 2022, "RHP", "Chandler-Gilbert CC"],
  ["Derek Smith", 2022, "C/3B", "Oklahoma State University"],
  ["Christian Storoschuck", 2022, "OF", "Glendale CC"],
  ["Karsen Waslefsky", 2022, "SS", "South Mountain CC"],
  ["Jimmy Williams", 2022, "OF", "Antelope Valley College"],
  ["Cody Albright", 2021, "RHP", "South Mountain CC"],
  ["Julian Alemany", 2021, "1B/RHP", "Scottsdale CC"],
  ["Bennett Allen", 2021, "1B/LHP", "University of Puget Sound"],
  ["Gavin Arbuckle", 2021, "2B/SS", "Ottawa University (AZ)"],
  ["Blake Avila", 2021, "1B/3B", "Central Arizona College"],
  ["Cole Caruso", 2021, "SS", "USC Upstate"],
  ["Brexton Clubb", 2021, "OF/UTL", "Northwest Nazarene University"],
  ["Austin Corbett", 2021, "OF", "Paradise Valley CC"],
  ["Tyler Davis", 2021, "RHP", "University of Arizona"],
  ["Jadin Grannis", 2021, "3B", "Ottawa University (AZ)"],
  ["Tyler Herges", 2021, "RHP", "Azusa Pacific University"],
  ["Patrick Herrera", 2021, "SS", "Northwestern University"],
  ["Spencer Horwath", 2021, "3B/OF", "Azusa Pacific University"],
  ["Brian Leon", 2021, "OF", "South Mountain CC"],
  ["Nick Lustig", 2021, "SS/RHP", "Ottawa University (AZ)"],
  ["Matthew Martinez", 2021, "RHP", "South Mountain CC"],
  ["Andy Moreno", 2021, "SS", "Paradise Valley CC"],
  ["Trey Tarver", 2021, "OF/LHP", "Arizona Christian University"],
  ["Austin Thomason", 2021, "C/1B", "Northwest Nazarene University"],
  ["Chase Valentine", 2021, "SS", "University of Tennessee"],
  ["Frank Wierman", 2021, "OF/LHP", "Colorado State Pueblo"],
  ["Bennett Beltramo", 2020, "SS/RHP", "Hardin Simmons University"],
  ["Tommy Bonetto", 2020, "RHP", "Westmont College"],
  ["Josh Combs", 2020, "LHP", "Point Loma Nazarene"],
  ["Ryan Ellis", 2020, "SS/2B", "Saint Mary's College"],
  ["Michael Keevins", 2020, "", "Grand Canyon University"],
  ["Garrett Moltz", 2020, "LHP", "Paradise Valley CC"],
  ["Jacob Stockton", 2020, "3B", "Paradise Valley CC"],
  ["Nathan Tarver", 2020, "3B", "Ottawa University (AZ)"],
  ["Tasker Tripi", 2020, "2B", "Lawrence Technological University"],
  ["Noah Burgarello", 2019, "", "University of Utah"],
  ["Tate Childers", 2019, "OF", "Harding University"],
  ["Jarret Kellerhals", 2019, "OF", "Paradise Valley CC"],
  ["Carter Krosky", 2019, "RHP", "Utah Valley University"],
  ["Cal Lambert", 2019, "", "Grand Canyon University"],
  ["David Norman", 2019, "RHP", "Glendale CC"],
  ["Mason Skaugrud", 2019, "1B", "Utah Valley University"],
  ["Ethan Snodgrass", 2019, "C", "Yavapai College"],
  ["Caleb Thomason", 2019, "3B/RHP", "Glendale CC"],
  ["Noah Thompson", 2019, "OF/1B", "Glendale CC"],
  ["Will Worthington", 2019, "", "University of San Diego"],
  ["Zane Arrendale", 2018, "", "Paradise Valley CC"],
  ["Troy Balko", 2018, "", "UNLV"],
  ["Mitchell DeCovich", 2018, "", "Central Arizona College"],
  ["James Gamble", 2018, "", "UNLV"],
  ["Cruz Hamilton", 2018, "", "Ventura College"],
  ["Alec Myers", 2018, "", "Vanguard University"],
  ["Andrew Pierce", 2018, "", "Paradise Valley CC"],
  ["Lester Acoba", 2017, "", "Ottawa University (AZ)"],
  ["Aaron Broderick", 2017, "", "Paradise Valley CC"],
  ["Nico Burgarello", 2017, "", "Grand Canyon University"],
  ["Aaron Forrest", 2017, "", "Paradise Valley CC"],
  ["Timothy Mendez II", 2017, "", "Paradise Valley CC"],
  ["Cameron Van Kilsdonk", 2017, "", "Paradise Valley CC"],
  ["Ryley Kohler", 2017, "", "Glendale CC"],
  ["Channy Ortiz", 2017, "", "Grand Canyon University"],
  ["Daniel Partida", 2017, "", "Paradise Valley CC"],
  ["J.T. Stanley", 2017, "", "Paradise Valley CC"],
  ["Dylan Sund", 2017, "", "Westmont College"],
  ["Daniel Abiles", 2016, "", "Glendale CC"],
  ["Tanner Baker", 2016, "", "South Mountain CC"],
  ["Nick Brauns", 2016, "", "Glendale CC"],
  ["Beau Brieske", 2016, "", "Glendale CC"],
  ["Dylan Cole", 2016, "", "Arizona State University"],
  ["Michael Herrera", 2016, "", "Abilene Christian University"],
  ["Trevor Horwath", 2016, "", "Elmhurst College"],
  ["Jacob Lagos", 2016, "", "Benedict College"],
  ["Hunter Lessard", 2016, "", "University of Texas Rio Grande Valley"],
  ["Colin Ludwig", 2016, "", "University of Colorado Colorado Springs"],
  ["Keegan McCarville", 2016, "", "South Mountain CC"],
  ["Chaz Montoya", 2016, "", "Arizona State University"],
  ["Alex Sevensky", 2016, "", "Oral Roberts University"],
  ["Lucas Wall", 2016, "", "Glendale CC"],
  ["Colby Wyatt", 2016, "", "Cornell University"],
  ["Paul Bryniarski", 2015, "", "South Mountain CC"],
  ["Austin Frey", 2015, "", "Ohio University"],
  ["Gabriel Hamilton", 2015, "", "McGill University"],
  ["Luis Mendoza III", 2015, "", "Northwestern Oklahoma State University"],
  ["Willy Thomas", 2015, "", "University of Pennsylvania"],
  ["Austin Thomason", 2015, "", "Angelo State University"],
  ["Wyatt Wilson", 2015, "", "United States Merchant Marine Academy"],
  ["Andrew Bryniarski", 2014, "", "Regis University"],
  ["Jayden Eggimann", 2014, "", "Valparaiso"],
  ["Tyler Frost", 2014, "", "Gonzaga University"],
  ["Dallas Litscher", 2014, "", "University of Antelope Valley"],
  ["Avery Sprague", 2014, "", "Glendale CC"],
  ["Peyton Squier", 2014, "", "UNLV"],
  ["Cody Wescott", 2014, "", "Arkansas Tech University"]
],

  /* Past events are real (Perfect Game). Upcoming rows are SAMPLE to show the schedule feature. */
  upcoming: [
    { when: 'Jan 16 to 18, 2027', name: 'MLK Weekend Tournament', where: 'West Valley, AZ', who: '13U to 18U', sample: true },
    { when: 'Mar 5 to 7, 2027', name: 'Spring Training Classic', where: 'Peoria, AZ', who: '13U to 15U', sample: true },
    { when: 'Jun 3 to 6, 2027', name: 'Summer Kickoff', where: 'Peoria, AZ', who: '16U to 18U', sample: true },
    { when: 'Jul 16 to 20, 2027', name: 'Summer World Series', where: 'Goodyear, AZ', who: '16U to 18U', sample: true }
  ],

  news: [
    { id: 'kickoff-title', date: 'September 7, 2026', tag: '18U', title: '2027 Priestly wins the PG Wood Bat Fall Kick-off',
      img: '', body: ['Marucci Athletics 2027 Priestly went 6-0 at the 2026 18U Perfect Game Wood Bat Fall Kick-off in Goodyear and won the championship game 10-1 over PFA West \'27.', 'Drew Lindblom was named Most Valuable Pitcher of the tournament. Zharius McAllister, Jared Jimenez, William Parker and Dylan Taylor joined him on the all tournament team.', 'The 2027s finished the fall 8-1-1 in Perfect Game play and hold the No. 1 regional ranking at 18U.'], src: 'Perfect Game event and team pages' },
    { id: 'grannis-final', date: 'September 7, 2026', tag: '17U', title: '2028 Grannis reaches the 17U Fall Kick-off final',
      body: ['The 2028 Grannis club won all four of its pool games at the 17U Wood Bat Fall Kick-off, including a 16-3 win, and finished as tournament runner-up.', 'Seven Athletics made the all tournament team: Creighton Ogden, Graden Rush, Kason Crager, Gavin Roemersberger, Alex Lekousis, Cooper Daley and Cooper Frost.'], src: 'Perfect Game event and team pages' },
    { id: 'fall-honors', date: 'October 18, 2026', tag: 'Club', title: 'Fall 2026: all tournament honors up and down the club',
      body: ['From 13U through 18U, Athletics players earned all tournament selections at a dozen Perfect Game events this fall, from the Fall National Championship in Surprise to Arizona Fall State in Goodyear and Mesa.', 'See each team page for the full list.'], src: 'Perfect Game team pages' },
    { id: 'commits-2027', date: 'Fall 2026', tag: 'Recruiting', title: 'Five current Athletics have made college commitments',
      body: ['Chase Gilmore (2027, RHP) to Loyola Marymount. Troy Tewers (2028, 3B) to San Diego State. Tristan Talbert (2027, OF) to Minot State. Braden Maine (2027, RHP) to Cochise College. William Parker (2027, OF) to Central Arizona College.', 'They join more than 100 Athletics alumni who have gone on to college baseball.'], src: 'Commitments as listed on Perfect Game rosters' },
    { id: 'compton-draft', date: 'July 2025', tag: 'Alumni', title: 'Brandon Compton goes in the second round of the MLB Draft',
      img: 'brandon-compton.webp', imgCap: 'Brandon Compton. Photo: Arizona State roster headshot.',
      body: ['Athletics alum Brandon Compton (class of 2022, Arizona State) was selected by the Miami Marlins in the second round of the 2025 MLB Draft.', 'At Arizona State he was the 2024 Pac-12 Freshman of the Year. His Sun Devil bio lists his travel ball club as the AZ Athletics.', 'He is one of 27 Athletics alumni to hear their name called on draft day.'], src: 'Perfect Game organization page and his Arizona State roster bio' }
  ],

  photos: [
    { f: 'fb/team-2026s-gray-jerseys.webp', cap: 'Athletics 2026s', yr: 'July 2022', wide: true },
    { f: 'fb/team-2026s-white-pinstripes.webp', cap: 'Athletics 2026s in pinstripes', yr: 'July 2022', c26: true },
    { f: 'fb/team-2026s-central-field.webp', cap: 'Athletics 2026s at the Central Wildcats field', yr: 'July 2022', c26: true },
    { f: 'hs-2018.webp', cap: 'Athletics high school team', yr: '2018', wide: true },
    { f: '14u-nextgen-2018.webp', cap: '14U, NextGen West National champions', yr: '2018' },
    { f: '14u-duel-2018.webp', cap: '14U, USSSA Duel in the Desert champions', yr: 'May 2018' },
    { f: '12u-winterblast-2018.webp', cap: '12U Black, USSSA Winter Blast 12U AAA champions', yr: 'December 2018' },
    { f: '13u-futures-2018.webp', cap: '13U, Futures Tournament champions', yr: '2018' },
    { f: '10u-bestwest-2018.webp', cap: '10U, USSSA Best of the West 10U AA champions', yr: 'May 2018' },
    { f: '13u-orange-2019.webp', cap: '13U Orange', yr: '2019' },
    { f: '10u-winterblast-2018.webp', cap: '10U Black at the USSSA Winter Blast', yr: 'December 2018' }
  ],

  sponsors: [
    ['Fairway Independent Mortgage, Santalucia Team','fairway'],['Pete King Construction','peteking'],['Progressive Roofing','progressive'],
    ['Universal Piping','universal'],['Arizona Verde Fire Protection','azverde'],['Sun Valley Masonry','sunvalley'],['CORE','core']
  ],

  /* SAMPLE: the club lists Private Instruction and Lessons but posts no details or prices. */
  lessons: {
    groups: ['9U to 12U','13U to 14U','High school'],
    items: [
      { id: 'hit', name: 'Hitting lesson', len: '30 minutes', price: 50 },
      { id: 'pitch', name: 'Pitching lesson', len: '30 minutes', price: 50 },
      { id: 'catch', name: 'Catching lesson', len: '30 minutes', price: 50 },
      { id: 'field', name: 'Infield and outfield defense', len: '30 minutes', price: 45 },
      { id: 'pack', name: 'Four lesson pack, any skill', len: '4 x 30 minutes', price: 180 },
      { id: 'camp', name: 'Winter skills camp, two mornings', len: 'Sat and Sun, 9 to 12', price: 120 }
    ]
  },
  fees: [ ['Youth teams, 9U to 14U','Sample: $1,800 per season'], ['High school teams, 15U to 18U','Sample: $2,200 summer and fall'] ],

  samplePlayer: {
    name: 'Sample Player', num: 7, cls: 2028, pos: 'SS / RHP', team: '2028 Sting', bt: 'R/R',
    measurables: [['60 yard','6.9'],['Exit velocity','91 mph'],['Infield velocity','84 mph'],['Fastball','85 to 87 mph'],['Pop time','n/a']],
    academics: 'Honor roll student. Intended major: undecided.',
    summary: 'This page shows what a recruiting profile looks like for an Athletics player. Every number and line on it is made up.',
    sched: [['Jun 3 to 6','Summer Kickoff','Peoria, AZ'],['Jul 16 to 20','Summer World Series','Goodyear, AZ']]
  }
};
