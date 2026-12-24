/* Creeks Baseball Club sample site content. Edit names, dates and text here. */
window.CBC = {};

CBC.club = {
  name: 'Creeks Baseball Club', nick: 'Riverhawks', phone: '904-588-6587', phoneWho: 'Joshua Barrs, Board President',
  phone2: '309-838-7180', phone2Who: 'Chris Frank, Board Vice President', email: 'cbc.rivertown@gmail.com',
  sponsorEmail: 'cbc2002.sponsorships@gmail.com', swagEmail: 'RiverhawksSwag@gmail.com',
  addr: '200 Swamp Oak Trail, Saint Johns, FL 32259', mail: 'P.O. Box 600258, Jacksonville, FL 32260',
  map: 'https://www.google.com/maps/search/?api=1&query=200+Swamp+Oak+Trail+Saint+Johns+FL+32259',
  fb: 'https://www.facebook.com/creeksbaseballclub', ig: 'https://www.instagram.com/CREEKS_BASEBALL_CLUB/',
  swag: 'https://cbcfanwear26.itemorder.com/shop/home/', ballTickets: 'https://onecau.se/hawkball2027'
};

/* Perfect Game records, .500 or better: coach key, season, team as listed, record */
CBC.records = [
  ['marabell', '2027 season', '13U', '12-4-0'], ['barrs', '2027 season', '12U', '10-3-0'], ['brindle', '2027 season', '12U', '6-4-1'], ['houck', '2027 season', '11U', '2-1-0'],
  ['fitzpatrick', '2026 season', '10U', '16-6-1'], ['barrs', '2026 season', '11U', '19-14-0'], ['brindle', '2026 season', '11U', '24-9-1'], ['cassalasr', '2026 season', '12U', '23-7-1']
];

/* Perfect Game event honors for players on the Spring 2027 rosters, worded as listed there */
CBC.honors = {
  '11u-fitzpatrick': [['Jaxson A.', 'MVPitcher', '2026 10U PG Sunshine State Championship'], ["Liam O.", 'MVPitcher', '2026 10U PG North Florida Super Regional NIT']],
  '11u-houck': [['Warrick H.', 'MVPitcher', '2026 10U PG East Spring Opener'], ['Warrick H.', 'MVPitcher', '2026 10U PG North Florida Kickoff Classic']],
  '12u-barrs': [['JB B.', 'MVPitcher', '2026 12U PG Fall Sunshine State Championship'], ['Easton B.', 'MVPitcher', '2026 11U PG East April Classic'], ['Grant M.', 'MVPitcher', '2026 11U PG Florida Winter Nationals'], ['Grant M.', 'MVP', '2025 11U PG Florida Fall Elite Championship']],
  '12u-brindle': [['Drew H.', 'MVP', '2026 11U PG North Florida Super Regional NIT'], ['Chase K.', 'MVPitcher', '2026 11U PG North Florida Super Regional NIT'], ['Chase K.', 'MVPitcher', '2026 11U PG North Florida Kickoff Classic'], ['Alden B.', 'MVP', '2025 11U PG Fall Florida Premier Championship']],
  '13u-cassala-sr': [['Gabe S.', 'MVP', '2025 12U PG Fall Florida Premier Championship']],
  '13u-marabell': [['Elliot H.', 'MVPitcher', '2026 13U PG East Labor Day Classic'], ['Hudson N.', 'MVP', '2026 12U PG Battle at the Beach']]
};

CBC.coaches = [
  { id: 'barrs', name: 'Josh Barrs', role: 'Board President, 12U head coach', team: '12u-barrs', played: ['University Christian, led the city in home runs', 'South Georgia College, All-State', 'Florida State College at Jacksonville', 'Brewton-Parker College, All-American'], phil: 'Approaches player development with the same care he would give his own children, building a family atmosphere through fairness, honesty and a strong work ethic.', fav: 'Atlanta Braves', mem: 'A tough loss in the 13U Perfect Game World Series that taught his nationally ranked team lessons that lasted. He calls that group one of the most successful he has coached, on and off the field.' },
  { id: 'cwestbrook', name: 'Cade Westbrook', role: '14U', team: '14u-c-westbrook', played: ['Creekside High School, four year varsity letterman, 2014 to 2017', 'Santa Fe State College, two years', 'University of North Florida, two years'], honors: ['2018 JUCO All American', '2018 Mid Florida Conference 1st Team', '2022 ASUN Conference Gold Glove', '2022 UNF record, reached base safely in 30 straight games'], phil: 'To create an atmosphere where kids can learn to be the best versions of themselves each day, working hard and being reliable.', fav: 'Boston Red Sox', mem: 'Going to back to back conference tournaments at both Santa Fe and UNF.' },
  { id: 'fitzpatrick', name: 'Ryan Fitzpatrick', role: '11U', team: '11u-fitzpatrick', played: ['Seminole State College', 'Wingate University'], coached: ['University of North Florida', 'Florida State College at Jacksonville', 'Creekside High School', 'Head coach, Bartram Trail High School, 2017 to 2026'], phil: 'Allow players to express themselves and develop their individual abilities.', fav: 'Miami Marlins', mem: 'Watching players put in the work and experience success on the field.' },
  { id: 'marabell', name: 'Connor Marabell', role: '13U, CBC alum', team: '13u-marabell', played: ['Bartram Trail High School, 2012', 'Seminole State College, 2013', 'Jacksonville University, 2014 to 2015', 'Cleveland Guardians organization, 2015 to 2021'], honors: ['25th round pick by Cleveland, 2015', 'Pro All-Star in 2016, 2018 and 2019', 'Championships at High A (2017) and AAA (2021)'], coached: ['CBC, 2020', 'FCA BlueClaws, 2022 to 2026'], phil: 'Developing young men first and baseball players second. Being a great teammate and someone others can count on, combined with strong baseball skills, can take you a long way.', mem: 'Selected for the AA All-Star Home Run Derby and having his dad throw to him.' },
  { id: 'cassalasr', name: 'Mike Cassala Sr', role: '13U', team: '13u-cassala-sr', played: ['Valdosta State University'], coached: ['20 years of coaching, about 1,400 games and 1,600 practices', 'At CBC since RiverTown opened'], phil: 'It is not what you say, but what you do. Teach the fundamentals, teach them to compete, and play winning baseball with the next level in mind.', fav: 'New York Yankees', mem: 'Helping players reach their goals of high school and college baseball, and watching his two sons compete in college. Both now coach at CBC.' },
  { id: 'cassalajr', name: 'Mike Cassala Jr', role: '10U, CBC alum', team: '10u-cassala-jr', played: ['Bartram Trail High School, 2012 to 2015', 'Jacksonville University, 2016 to 2021', 'Cape Cod Baseball League, 2017'], phil: 'Maximum effort and intensity, a challenging but enjoyable environment, and players who develop at more than one position.', fav: 'New York Yankees', mem: 'Winning the 2021 ASUN Conference Tournament with Jacksonville University.' },
  { id: 'brindle', name: 'Bryce Brindle', role: '12U', team: '12u-brindle', played: ['Creekside High School, four years on varsity, three as a starter', 'Lawson State Community College, two years'], phil: 'Execute the fundamentals and small details correctly, and the larger results follow.', fav: 'Tampa Bay Rays', mem: 'Winning back to back Panama City Beach World Series championships in 2024 and 2025.' },
  { id: 'williams', name: 'Pete Williams', role: '10U', team: '10u-williams', played: ['Charlotte High', 'South Florida State College'], coached: ['Santa Barbara Foresters', 'Cabrillo High School', 'Aiken High School', 'Current infield coach, Beachside High School'], phil: 'Practice is for developing the athlete. Games are supposed to be fun. Defense wins ball games.', fav: 'Atlanta Braves', mem: 'Watching his Aiken High seniors beat their rival in one of the only games they got to play that spring. Those boys were all in.' },
  { id: 'twestbrook', name: 'Taylor Westbrook', role: '14U, CBC alum', team: '14u-t-westbrook', played: ['Sumter State University, from the club\'s alumni list'], soon: true },
  { id: 'lester', name: 'Darren Lester', role: 'Coach', played: ['Englewood High School, class of 1987'], coached: ['Sans Souci AA, 2000 to 2012', 'Englewood HS varsity head coach, 2012 to 2013', 'Nease HS, 2014 to 2016', 'NF Storm, 2016 to 2017', 'Bishop Kenny HS, 2017 to 2019', 'Creekside HS JV head coach and varsity assistant, 2021 to present'], phil: 'Three jobs, in this order: make them better young men, better teammates, and better baseball players.', fav: 'New York Mets and Tampa Bay Rays', mem: 'Coaching an 18U team that won the inaugural Barrett-Fletcher World Series in 2004, with the final at Tropicana Field.' },
  { id: 'angelou', name: 'Chris Angelou', role: 'Coach', played: ['Sandalwood High School, third base, under Ron Shockley'], coached: ['St. John\'s Country Day middle school, two years', 'Creekside High School, assistant varsity coach'], phil: 'Travel baseball brought him back to the sport and reinvigorated his passion to give back to the game. He found a home with CBC five years ago.' },
  { id: 'frank', name: 'Chris Frank', role: 'Board Vice President, coach', played: ['Olympia High School (IL)', 'Illinois Central College', 'Illinois State University'], coached: ['Julington Creek Baseball recreation and Diamond Kings'], phil: 'To play a part in developing fine young men who represent their family, community and organization with class.', fav: 'New York Yankees', mem: 'Growing up with his father as his coach. The truck rides home from ball games are what he enjoyed the most.' }
];
CBC.board = [['Josh Barrs', 'President', 'barrs'], ['Chris Frank', 'Vice President', 'frank'], ['Sharon O\'Reilly', 'Treasurer', ''], ['Jade Brown', 'Member at large', '']];

/* Alumni with a photo: key, name, where they played, small line, image, position */
CBC.alumniCards = [
  ['Austin Martin', 'Vanderbilt', 'Then the Toronto Blue Jays', 'img/alumni/austin-martin.webp'],
  ['Connor Marabell', 'Jacksonville University', 'Then the Cleveland organization. Coaches 13U.', 'img/coaches/marabell.webp'],
  ['Brett Hanewich', 'Stanford', '', 'img/alumni/brett-hanewich.webp'],
  ['Colby Frieda', 'Kentucky', '', 'img/alumni/colby-frieda.webp'],
  ['Brogan Napier', 'UCF', '', 'img/alumni/brogan-napier.webp'],
  ['Cade Westbrook', 'Santa Fe, then North Florida', 'Coaches 14U', 'img/coaches/cwestbrook.webp'],
  ['Mike Cassala', 'Jacksonville University', 'Coaches 10U', 'img/coaches/cassalajr.webp'],
  ['Brooks Morgan', 'UCF', '', 'img/alumni/brooks-morgan.webp'],
  ['Taylor Westbrook', 'Sumter State', 'Coaches 14U', 'img/coaches/twestbrook.webp'],
  ['Dalton Duty', 'UCF', '', 'img/alumni/dalton-duty.webp']
];
CBC.pros = [['Austin Martin', 'Vanderbilt', 'Toronto Blue Jays'], ['Kyle Parker', 'Clemson', 'Colorado Rockies'], ['Hunter Scantling', 'Florida State', 'Detroit Tigers'], ['Connor Marabell', 'Jacksonville University', 'the Cleveland Guardians organization'], ['Avery Romero', '', 'Miami Marlins'], ['Blake Hennessy', '', 'Los Angeles Dodgers']];

CBC.kehoe = ['Cathy Parker', 'Dave Levy', 'George Vancore', 'Bert Watson', 'Keith Martin', 'Tom Reber', 'Chuck Forcier', 'Todd Holder', 'Buddy Stevens', 'Kendall Welsh', 'Milt Nuckols', 'Brian D\'Errico', 'Tom Calabro', 'Brian Golemo', 'Charlie Loftin', 'Josh Bouge', 'Andy Stone', 'Travis Hoffman'];

/* Spring 2027 tryout grid as the club posted it */
CBC.tryouts = [
  { d: '2026-11-16', t: '6:00 to 8:00 PM', f: [['7U', 3], ['9U', 2], ['11U', 1], ['13U', 4]] },
  { d: '2026-11-17', t: '5:15 to 6:45 PM', f: [['7U', 3], ['9U', 2], ['11U', 1], ['13U', 4]] },
  { d: '2026-11-17', t: '7:00 to 8:30 PM', f: [['8U', 3], ['10U', 2], ['14U', 4]] },
  { d: '2026-11-18', t: '6:00 to 8:00 PM', f: [['8U', 3], ['10U', 2], ['14U', 4]] }
];

CBC.events = [
  { d: '2027-01-29', title: 'Hawk Ball', time: '6:00 to 10:00 PM', where: 'The Clay Theatre, Green Cove Springs', text: 'The 6th annual Hawk Ball and the 25 year party. Adults only, 200 tickets.', link: 'hawkball.html', lt: 'Tickets and raffles', img: 'clay' },
  { d: '2026-12-19', title: 'CBC Showcase tryouts', time: '9:00 AM', where: 'Bolles High School', text: 'Classes of 2028, 2029 and 2030.', link: 'showcase.html', lt: 'About the showcase program' },
  { d: '2026-12-11', title: 'Christmas at CBC', time: '5:30 to 7:30 PM', where: 'RiverTown Fields', text: 'Home Run Derby, local vendors and a dugout full of toys for Toys for Tots.', link: 'news.html?p=christmas', lt: 'See how it went', img: 'tree' },
  { d: '2026-11-16', title: 'Spring 2027 tryouts', time: 'November 16 to 18', where: 'RiverTown Fields', text: '7U to 14U over three nights.', link: 'tryouts.html', lt: 'Tryout details' },
  { d: '2026-11-11', title: 'Military Appreciation Night', time: 'Games from 5:15 PM', where: 'RiverTown Fields', text: 'Seven games on four fields and a 6:45 PM ceremony on Field 1.', link: 'news.html?p=military', lt: 'See how it went', img: 'colorguard' }
];
CBC.nightGames = [['Field 1', '7:15 PM', '11U Fitzpatrick', '11U Houck'], ['Field 2', '5:15 PM', '7U Kachan', '7U Patrick'], ['Field 2', '7:15 PM', '10U Cassala Jr', '10U Williams'], ['Field 3', '5:15 PM', '8U Moon/Quintero', '8U Santiago'], ['Field 3', '7:15 PM', '9U Hein', '9U Winters'], ['Field 4', '5:15 PM', '13U Marabell', '13U Cassala Sr'], ['Field 4', '7:15 PM', '14U C. Westbrook', '14U T. Westbrook']];

CBC.upgrades = [['Laser graded fields', 'with warning tracks, windscreens and fence caps'], ['Two Junior Hack Attack pitching machines', 'bought for the 2026 season'], ['Four L-screens', 'plus stance pads, a new turtle and pitchers\' pockets'], ['Mound clay and Turface', 'applied all season to keep the dirt true'], ['A better concession stand', 'Blaze grill, hot dog roller and ice machine'], ['Starlink', 'so the park has internet on game days']];

CBC.faq = [
  ['We are new to the area. What can you tell us about CBC?', 'CBC has been playing travel baseball in Northeast Florida for more than twenty years. Many of our coaches also coach at area high schools, and many of our players move on to play in college and beyond. We are for players who love the game, are ready for travel baseball and want to get better on and off the field.'],
  ['Can my athlete play up?', 'We encourage athletes to stay in their age group. If a player is in his age group but not with his graduating class, we encourage playing up to catch up to that class. Anyone else who wants to play up must make the A team to be eligible. To try out for two age groups, you pay the registration fee for each one.'],
  ['When are tryouts for Cooperstown teams?', 'Always at our fall team tryouts. CBC has three Cooperstown tickets for three teams. The 12U Cooperstown teams are set in the fall and stay together through the spring, which gives them time to play and fundraise as a team. All other ages try out again in November for spring teams.'],
  ['My son plays football in the fall. What does the fall season look like?', 'We encourage multiple sports. Each coach runs his team a little differently, but expect a two month season, September and October, with two practices a week and a light schedule of two or three tournaments.'],
  ['Why should we consider CBC?', 'There is a place for every athlete. We have more than twenty years behind us and a coaching staff that includes many high school coaches. We believe in development, and in letting players learn more than one position.']
];

CBC.ballFaq = [
  ['What is the Hawk Ball?', 'A party celebrating 25 years of Creeks Baseball Club, and the club\'s largest and only annual fundraiser. Dinner, drinks, a live DJ and raffle prizes.'],
  ['What does my ticket include?', 'Admission, a full dinner, a four hour open bar and live DJ entertainment.'],
  ['What should I wear?', 'Think CBC movie premiere. Walk the red carpet in your best red, black and white. Baseball inspired touches are encouraged.'],
  ['Are kids invited?', 'No, the Hawk Ball is for adults only.'],
  ['Do teams have to attend?', 'No. Each team is asked to sell at least 100 raffle tickets.'],
  ['Where does the money go?', 'Field and facility work at RiverTown, equipment for our teams, player development, and player scholarships.']
];

CBC.sponsors = [['bozard', 'Bozard Ford Lincoln'], ['weathertek', 'WeatherTek Building Products'], ['morton', 'Morton'], ['pinch', 'Pinch A Penny'], ['outback', 'Outback Crab Shack'], ['primrose', 'Primrose Schools'], ['herbiewiles', 'Herbie Wiles Insurance'], ['hadgis', 'Dr. Craig Hadgis Orthodontist'], ['kudzue', 'Kudzue 3 Trucking and Paving'], ['curiosity', 'Curiosity 2 Create'], ['boldcity', 'Bold City Orthotics and Prosthetics'], ['polevault', 'Florida Pole Vault Factory'], ['coolbeans', 'Cool Beans Coffee'], ['cuban1928', '1928 Cuban Bistro'], ['triplecrown', 'Triple Crown Fencing'], ['renaissance', 'Renaissance Digital Marketing'], ['dbl', 'DBL Drywall'], ['haney', 'Haney Signature Realty'], ['losnegros', 'Los Negros']];
CBC.sponsorsText = ['Chris Frank, State Farm', 'Amber Barrs, Bass Professional Realty', 'Rola DeLamielleure, Berkshire Hathaway HomeServices', 'Flush Your Tank', 'Baker\'s Sports'];

CBC.news = [
  { id: 'christmas', d: '2026-12-14', t: 'Christmas at CBC', s: 'Big swings, local vendors, a visit from the Grinch and a dugout stuffed with toys.', img: 'tree', pics: ['derby', 'toys', 'market'], b: ['Christmas at CBC brought our baseball community together for a night of holiday fun, friendly competition and giving back.', 'The biggest win of the night was not on the field. Families stuffed the dugout with toys for children in need, and local small businesses set up shop along the walkway.', 'There was baseball too, with a Home Run Derby under the lights, plus kickball, dodgeball and a surprise visit from the Grinch. Thank you to every family, volunteer, vendor and coach who made it happen.'] },
  { id: 'rosters', d: '2026-12-02', t: 'Spring 2027 rosters are posted', s: 'Sixteen teams from 7U to 14U. Every roster has its own page.', img: 'mound', pics: [], b: ['We are excited to announce our Spring 2027 team rosters. Thank you to every player and family who took part in tryouts.', 'To our returning Riverhawks, welcome back. To our newest CBC families, welcome to the club. Coaches will be in touch with team details, schedules and what comes next.'], link: ['teams.html', 'See all 16 teams'] },
  { id: 'showcase', d: '2026-12-01', t: 'Introducing CBC Showcase Baseball', s: 'A new high school program, through an affiliation with Coalition Baseball Club.', img: 'lights', pics: [], b: ['Creeks Baseball Club is launching CBC Showcase Baseball through its affiliation with Coalition Baseball Club.', 'The goal is a clear path from youth travel baseball to showcase and college baseball, with professional instruction, strong competition, recruiting guidance and exposure to college programs.'], link: ['showcase.html', 'About the showcase program'] },
  { id: 'military', d: '2026-11-12', t: 'A night of honor', s: 'Our 1st annual Military Appreciation Night filled all four fields at RiverTown.', img: 'colorguard', pics: ['flags', 'stadium', 'sign'], b: ['On Wednesday, November 11, CBC hosted its 1st annual Military Appreciation Night at RiverTown Fields to honor veterans, active duty service members and the military families in our own club.', 'Fourteen teams played, and everyone came together on Field 1 for a 6:45 PM ceremony with a color guard from the Fruit Cove Cadet Squadron of the Civil Air Patrol, the national anthem and ceremonial first pitches.', 'Several CBC coaches have served or are serving now. To them and to every family who has served: thank you.'] },
  { id: 'momentum', d: '2026-10-30', t: 'Mid-season momentum', s: 'More than $165,000 put back into the RiverTown experience since 2023.', img: 'stadium', pics: ['track'], b: ['Since 2023, sponsors and families have helped put more than $165,000 into RiverTown Fields and our coaching resources: laser graded fields, warning tracks, pitching machines and a better game day for families.', 'Next up is the Covered Cages project, a $250,000 investment in a year round, weather proof training space. The down payment is in and the club is working with the County on permits.'], link: ['rivertown.html', 'See what has changed at RiverTown'] },
  { id: 'teachers', d: '2026-10-30', t: 'Teacher Appreciation Night 2026', s: 'One of our favorite traditions, held May 27 at RiverTown.', img: 'club', pics: ['infield', 'opening'], b: ['On May 27, CBC families, players and coaches came together at RiverTown Fields to thank the teachers who invest in our players every day.', 'Veronica Fuata of Cunningham Creek Elementary sang the national anthem, and L\'Erin Standley, 2025 Teacher of the Year at Hickory Creek Elementary, threw out the ceremonial first pitch. Thank you to Curiosity 2 Create for sponsoring the night.'] }
];

CBC.teams = [
  {"id": "7u-kachan", "age": "7U", "name": "Kachan", "roster": ["Carson H.", "Jax J.", "Roman K.", "Graham L.", "Grayson L.", "Mason M.", "Lincoln M.", "Wesley P.", "Landon S.", "William S.", "Ryker S."], "coach": null, "hc": null},
  {"id": "7u-patrick", "age": "7U", "name": "Patrick", "roster": ["Gabriel B.", "Oliver D.", "Rekker F.", "Sullivan P.", "Zach P.", "Hampton P.", "Coen P.", "Myles R.", "Nick T.", "Cade S.", "Easton S.", "Ripken W."], "coach": null, "hc": null},
  {"id": "8u-santiago", "age": "8U", "name": "Santiago", "roster": ["Beckham B.", "Maxwell C.", "Caleb C.", "John H.", "David J.", "Declan M.", "Brooks P.", "Jaxton R.", "Nolan S.", "Trip S.", "Knox T."], "coach": null, "hc": "John Santiago"},
  {"id": "8u-moon-quintero", "age": "8U", "name": "Moon/Quintero", "roster": ["Hudson B.", "Beckett F.", "Brody F.", "Ryan G.", "Kason H.", "Noah H.", "Kamron M.", "Logan M.", "Kai Q.", "Luke R.", "Lucas S.", "Brady W."], "coach": null, "hc": null},
  {"id": "9u-hein", "age": "9U", "name": "Hein", "roster": ["Hudson A.", "David B.", "Weston B.", "Landon D.", "Brady G.", "Michael J.", "Declan M.", "Davis O.", "Pendleton S.", "Caleb V."], "coach": null, "hc": null},
  {"id": "9u-winters", "age": "9U", "name": "Winters", "roster": ["Carter F.", "Henry L.", "Finley M.", "Marciano N.", "Jaxson O.", "Kash R.", "Laken R.", "Brantley S.", "Tucker S.", "Cole W.", "Chase W."], "coach": null, "hc": "Mark Winters"},
  {"id": "10u-cassala-jr", "age": "10U", "name": "Cassala Jr", "roster": ["Colyer A.", "Brayden A.", "Declan D.", "Brock D.", "Teddy F.", "Easton H.", "Louie J.", "DJ M.", "Brecken P.", "Hector S.", "Mason S.", "Owen T."], "coach": "cassalajr", "hc": null},
  {"id": "10u-williams", "age": "10U", "name": "Williams", "roster": ["Jonathan A.", "Colton C.", "Tucker D.", "Parker F.", "Brayden F.", "Nolan G.", "Carson H.", "Kamden L.", "Brayden M.", "Campbell O.", "Brody R.", "Jayse W."], "coach": "williams", "hc": null},
  {"id": "11u-fitzpatrick", "age": "11U", "name": "Fitzpatrick", "roster": ["Bryce A.", "Jaxson A.", "Tanner D.", "Easton F.", "Clayton F.", "Jordan G.", "Liam G.", "Wyatt H.", "Aiden O.", "Liam O.", "Luke T.", "Mason W."], "coach": "fitzpatrick", "hc": null},
  {"id": "11u-houck", "age": "11U", "name": "Houck", "roster": ["Brody B.", "Matthew D.", "Bryce E.", "Warrick H.", "Caleb H.", "Jaxon H.", "Henry H.", "Koa N.", "Harrison R.", "Spencer S.", "Wyatt S.", "Silas V."], "coach": null, "hc": "Zac Houck"},
  {"id": "12u-barrs", "age": "12U", "name": "Barrs", "roster": ["Mak A.", "Easton B.", "JB B.", "Nolan B.", "Ethan B.", "Reed C.", "Jackson F.", "Grant M.", "Cam S.", "Jett S.", "Mikey S.", "Brycen W."], "coach": "barrs", "hc": null},
  {"id": "12u-brindle", "age": "12U", "name": "Brindle", "roster": ["Alden B.", "Mac B.", "Bennett H.", "Drew H.", "Kyler H.", "Grayson K.", "Chase K.", "Aedan L.", "Sean S.", "Cooper W.", "Chase W.", "Jayce Z."], "coach": "brindle", "hc": null},
  {"id": "13u-cassala-sr", "age": "13U", "name": "Cassala Sr", "roster": ["Caleb B.", "Luke B.", "Noah D.", "Cooper H.", "Cam H.", "Dalton H.", "Colton K.", "Grayson R.", "Jackson S.", "Tripp S.", "Gabe S.", "Caleb S.", "Brody Z."], "coach": "cassalasr", "hc": null},
  {"id": "13u-marabell", "age": "13U", "name": "Marabell", "roster": ["Elias C.", "Tripp C.", "Elliot H.", "Spencer H.", "Jamison H.", "Mason L.", "Camden M.", "Carter M.", "Caden M.", "Hudson N.", "Ryan S.", "Jamison T."], "coach": "marabell", "hc": null},
  {"id": "14u-c-westbrook", "age": "14U", "name": "C. Westbrook", "roster": ["Noah B.", "Jackson G.", "Luke H.", "Easton L.", "Tyler M.", "Dominic N.", "Teague O.", "Levi O.", "Ben P.", "Easton P.", "Alex V.", "Jake W."], "coach": "cwestbrook", "hc": null},
  {"id": "14u-t-westbrook", "age": "14U", "name": "T. Westbrook", "roster": ["Chase A.", "Ledger B.", "Drew F.", "Blaine G.", "Hunter H.", "Jack J.", "Garrett N.", "William O.", "AJ S.", "Jackson S.", "Greyson S.", "Bradley W.", "Brantley W."], "coach": "twestbrook", "hc": null}
];

/* 44 first place finishes on Perfect Game: year, event, team name as listed, coach */
CBC.titles = [
  [2026, "13U 60/90 PG Fall Sunshine State Championship", "CBC Riverhawks Marabell", "marabell"],
  [2026, "12U PG Fall Sunshine State Championship", "CBC Riverhawks 12U Barrs", "barrs"],
  [2026, "13U PG East Labor Day Classic", "CBC Riverhawks Marabell", "marabell"],
  [2026, "10U PG Sunshine State Championship", "CBC Riverhawks 10U Fitzpatrick", "fitzpatrick"],
  [2026, "12U PG Battle at the Beach", "CBC Riverhawks 12U Cassala Sr.", "cassalasr"],
  [2026, "11U PG North Florida Super Regional NIT", "CBC Riverhawks 11U Brindle", "brindle"],
  [2026, "10U PG North Florida Super Regional NIT", "CBC Riverhawks 10U Fitzpatrick", "fitzpatrick"],
  [2026, "10U PG North Florida Kickoff Classic", "CBC Riverhawks 10U Fitzpatrick", "fitzpatrick"],
  [2026, "11U PG Florida Winter Nationals", "CBC Riverhawks 11U Barrs", "barrs"],
  [2025, "12U PG Fall Florida Premier Championship", "CBC Riverhawks 12U Cassala Sr.", "cassalasr"],
  [2025, "12U PG Battle at the Beach", "CBC Riverhawks 12U Cassala", ""],
  [2025, "9U PG North Florida Super Regional NIT", "CBC Riverhawks 9U Fitzpatrick", "fitzpatrick"],
  [2025, "10U PG North Florida Super Regional NIT", "CBC Riverhawks 10U Barrs", "barrs"],
  [2025, "12U PG North Florida Kickoff Classic", "CBC Riverhawks 12U Cassala", ""],
  [2025, "10U PG North Florida Kickoff Classic", "CBC Riverhawks 10U Barrs", "barrs"],
  [2024, "12U PG Sunshine State Fall Championship", "CBC Westbrook", ""],
  [2024, "10U PG Sunshine State Championship", "Creeks Baseball Club: Cassala, Sr.", "cassalasr"],
  [2024, "11U PG Battle at the Beach", "CBC Westbrook", ""],
  [2024, "9U PG Battle at the Beach", "CBC Riverhawks 9U Barrs", "barrs"],
  [2024, "PG 11U World Series Qualifier", "CBC Riverhawks 11U Cassala", ""],
  [2024, "7U PGBA Southeastern Championships CP", "CBC Williams 7U", "williams"],
  [2024, "11U PG Bold City Super Regional NIT", "CBC Cassala", ""],
  [2024, "PG 9U East April Classic", "CBC Riverhawks 9U Barrs", "barrs"],
  [2024, "9U PG North Florida Kickoff Classic", "CBC Riverhawks 9U Barrs", "barrs"],
  [2023, "11U PG Fall Florida Premier Championship", "CBC Cassala", ""],
  [2023, "9U PG Fall Florida Premier Championship", "CBC Riverhawks Barrs", "barrs"],
  [2023, "11U PG Fall Sunshine State Championship", "CBC Westbrook", ""],
  [2023, "10U PG North Florida Super Regional NIT", "CBC Westbrook 10U", ""],
  [2023, "8U CP PG Georgia/Florida Showdown #1", "CBC Riverhawks Barrs", "barrs"],
  [2023, "14U PG North Florida Kickoff Classic", "CBC Riverhawks 14U Mazzeo", ""],
  [2022, "13U PG Fall Sunshine State Championship", "CBC Melcolm", ""],
  [2022, "12U PG Sunshine State Championships", "CBC Riverhawks 12U Cassala", ""],
  [2022, "10U PG Sunshine State Championships", "CBC Riverhawks 10U Smith", ""],
  [2021, "12U PG Battle at the Beach", "CBC Riverhawks Kincaid", ""],
  [2021, "PG 14U Florida Elite Championship", "CBC Riverhawks 14U Fitzpatrick", "fitzpatrick"],
  [2019, "PG 9U/10U Sunshine State Championships", "9U CBC Riverhawks Glebus", ""],
  [2019, "PG 9U Battle at the Beach", "CBC 9U Berger", ""],
  [2019, "PG 11U Battle at the Beach", "CBC 11U Henson", ""],
  [2019, "PG 9U Battle at the Beach", "9U CBC Riverhawks Glebus", ""],
  [2019, "PG 11U Journey to the Stars (Major)", "CBC 11U Melcolm", ""],
  [2019, "PG 12U North FL Kick Off Classic", "CBC 12U Melcolm", ""],
  [2019, "PG 14U North FL Kick Off Classic", "CBC 14U Fitzpatrick", "fitzpatrick"],
  [2017, "PG Super25 12U North Florida Super Qualifier", "CBC 12U Riverhawks Grey", ""],
  [2017, "PGBA 12U Winter Classic", "CBC Riverhawks Red", ""]
];

CBC.alumni = [
  ["Ty Smith", "Valdosta State University"],
  ["Drew Woods", "Valdosta State University"],
  ["Hunter Scantling", "Florida State University / Detroit Tigers"],
  ["Kyle Parker", "Clemson University / Colorado Rockies"],
  ["Clay Wright", "Tallahassee Community College"],
  ["Zack Keen", "Newberry College"],
  ["Derek Bradley", "Florida Community College of Jacksonville"],
  ["Avery Romero", "Miami Marlins"],
  ["Blake Hennessy", "Los Angeles Dodgers"],
  ["Michael Simmons", "Montevallo University"],
  ["Kyle Bird", "Florida State University"],
  ["Connor Marabell", "Jacksonville University"],
  ["Drew Weeks", "University of North Florida"],
  ["Derrick Sosa", "Brewton-Parker College"],
  ["Brandon Fleming", "Tallahassee Community College"],
  ["James Abbatinozzi", "University of North Florida"],
  ["Tyler Allen", "Armstrong Atlantic State University"],
  ["Luke Johnson", "St. Johns River Community College"],
  ["Kyle Kennington", "Thomas College"],
  ["Reed Melcolm", "South Georgia State College"],
  ["Sean Doyle", "South Georgia State College"],
  ["Jared Watson", "Samford University"],
  ["Hunter Wides", "University of Central Florida"],
  ["Jay Nesster", "University of Kansas"],
  ["Jackson Johnson", "Tulane University"],
  ["Christian Hicks", "University of Florida"],
  ["David Boyle", "Jacksonville University"],
  ["KK Daniel", "Florida Gulf Coast University"],
  ["Matt Deegan", "College of Charleston"],
  ["Jake Hart", "South Georgia State College"],
  ["Kirby Sneed", "University of Florida"],
  ["Phillip Hart", "South Georgia State College"],
  ["Bryce Baker", "Jacksonville University"],
  ["Byron Yelverton", "Georgia Southern"],
  ["Camero Paley", "Cowley Community College"],
  ["Kris Moter", "Jacksonville University"],
  ["Justin Smith", "University of Miami"],
  ["Jay Stadius", "University of North Florida"],
  ["Ryan Teifer", "South Georgia State College"],
  ["Michael Gray", "Mercer University"],
  ["Chris Teiter", "Florida State College of Jacksonville"],
  ["Jake Jacob", "Flagler College"],
  ["Ross Garrett", "Snead State"],
  ["Brett Hanewich", "Stanford University"],
  ["Brooks Calvo", "South Georgia State College"],
  ["DJ Stewart", "Florida State University"],
  ["Kenny Burkhead", "Florida State University"],
  ["Taylor Mathis", "Flagler College"],
  ["Travis Debee", "Central Florida Community College"],
  ["Tyler McKendre", "Flagler College"],
  ["Beau Rosette", "South Georgia State College"],
  ["Christian Dicks", "University of Florida"],
  ["Dalton Duty", "University of Central Florida"],
  ["Josh Pagliei", "Flagler College"],
  ["Brooks Morgan", "University of Central Florida"],
  ["Dalton Southerland", "St. Johns River College"],
  ["Hunter Hanks", "Lipscomb University"],
  ["Justin Jaroszeki", "Flagler College"],
  ["Nick Koslowski", "Tallahassee Community College"],
  ["Nick Bisplingoff", "Wake Forest University"],
  ["Brendon Depoy", "Rhodes College"],
  ["JJ Shimko", "University of South Carolina Upstate"],
  ["Austin Martin", "Vanderbilt University / Toronto Blue Jays"],
  ["Dalton Whittaker", "St. Johns River College"],
  ["Mickey Dugan", "Gardner Webb University"],
  ["Cooper Wallace", "College of Central Florida"],
  ["Taylor Westbrook", "Sumter State University"],
  ["Matt Allen", "Santa Fe State College"],
  ["Matt Weidenbach", "Sumter State University"],
  ["Dillon Reid", "Santa Fe State College"],
  ["Mike Cassala", "Jacksonville University"],
  ["John Cassala", "College of Central Florida"],
  ["Tanner Murphy", "University of North Florida"],
  ["Blake Marabell", "College of Central Florida"],
  ["Mitch Campion", "Santa Fe State College"],
  ["Conner Miller", "Florida State College of Jacksonville"],
  ["Blake Boden", "Saint Leo University"],
  ["Alex Kennell", "Santa Fe State College"],
  ["Conner Fitzpatrick", "Florida State College of Jacksonville"],
  ["Wyatt Meisterhans", "Santa Fe State College"],
  ["Cade Westbrook", "Santa Fe State College / Jacksonville University"],
  ["Nikko Calabro", "Drury University"],
  ["Eric Linder", "University of Central Florida / University of Tampa"],
  ["Nick Tripp", "Chipola College / University of South Carolina Aiken"],
  ["Troy Britts", "Liberty University"],
  ["Mikey Rosario", "St. Johns River College"],
  ["Ty Angevine", "University of West Florida"],
  ["Dylan Summons", "Florida State University"],
  ["Dante Visconti", "Florida Atlantic University"],
  ["Daniel Cantu", "University of South Florida"],
  ["Ander Hollis", "Eastern Florida State College"],
  ["Jake Bennett", "Eastern Florida State College"],
  ["Anthony Calabro", "South Georgia State University"],
  ["Mark Castle", "Young Harris College"],
  ["Bryan Scribner", "Pensacola State College"],
  ["Brett Dingess", "Calhoun Community College"],
  ["Tucker Talbott", "University of Florida"],
  ["Evan Wickeri", "Florida State College of Jacksonville"],
  ["Fletcher Cline", "Dayton State University"],
  ["Zack Mercer", "Pensacola State University"],
  ["Hunter Barco", "University of Florida"],
  ["Blake DeLamielleure", "Jacksonville University"],
  ["Blake Falor", "Andrew College"],
  ["Reece Woody", "Fayetteville Tech Community College / George Mason University"],
  ["Ben Shaffer", "Keiser University"],
  ["Josh Frisbee", "Jacksonville University"],
  ["Connor Hults", "Jacksonville University"],
  ["Reily Raimondo", "Keystone College"],
  ["Antonio Colon", "The Citadel"],
  ["Gavin Johnson", "Daytona State"],
  ["Dakota Davis", "South Georgia State College"],
  ["Jack Hodges", "Flagler College"],
  ["Finn Howell", "University of North Florida"],
  ["Jude Howell", "Rollins College"],
  ["Brad Hodges", "University of Virginia"],
  ["Max Williams", "University of Alabama"],
  ["Brogan Napier", "University of Central Florida"],
  ["Ethan Golemo", "Keystone"],
  ["Justin Mann", "Keystone"],
  ["Caleb Simmons", "FSCJ"],
  ["Justin Nadeau", "Jacksonville University"],
  ["CJ Crawford", "FSCJ"],
  ["Brandon Dahlman", "Queens University"],
  ["Gavin Grant", "Thomas University"],
  ["Hayden Perry", "Samford"],
  ["Hayden Henry", "Daytona State"],
  ["Colby Frieda", "University of Kentucky"],
  ["Hunter Russell", "Notre Dame"],
  ["Brody DeLamielleure", "Florida State University"],
  ["Kellen Brown", "Embry-Riddle Aeronautical University"],
  ["Jonah Shields", "Cal State Bakersfield"],
  ["Alex Calabro", "University of West Virginia"],
  ["Cannon Stuckey", "Drury University"],
  ["Jake Larson", "Lander University"],
  ["Jack Newman", "University of North Florida"],
  ["Isaac Frank", "Elms College"],
  ["Zach Foland", "Montreat College"],
  ["Elijah Roberts", "Flagler"],
  ["Jake Paczkowski", "Delta San Juaquin"],
  ["Jessie Murrell", "Middle Georgia"],
  ["Logan Hartman", "Jacksonville University"]
];

/* photos: file name, width, height, description */
CBC.gallery = [
  ["homeplate", 1153, 1440, "Riverhawks mob a teammate at home plate"],
  ["dugout", 1440, 778, "Riverhawks on the dugout bench, arms over shoulders"],
  ["mound", 1500, 1125, "The whole club gathered around the mound at RiverTown Fields"],
  ["pg-champs", 1080, 1350, "Riverhawks with Perfect Game medals and trophy"],
  ["elite8", 1440, 960, "USSSA champions banner, Marucci Elite 8"],
  ["northfl", 1500, 1125, "USSSA champions banner, North Florida Super NIT"],
  ["infield", 1500, 1000, "Riverhawks teams on the Stadium Field infield"],
  ["stadium", 1500, 1125, "The Stadium Field at RiverTown under the lights"],
  ["kneel", 640, 486, "Riverhawks take a knee in front of the dugout"],
  ["circle", 1500, 1491, "Riverhawks huddle, seen from the ground"],
  ["gate", 1500, 1125, "A coach talks with Riverhawks at the field gate"],
  ["opening", 1500, 1000, "Riverhawks teams on the field at RiverTown"],
  ["talk", 1500, 1000, "Teams seated on the outfield grass"],
  ["sunset", 1500, 1125, "Teams on the infield at sunset"],
  ["colorguard", 1500, 1125, "Color guard at Military Appreciation Night"],
  ["flags", 1500, 1125, "Teams line the infield for the anthem"],
  ["club", 1500, 694, "CBC families at Teacher Appreciation Night"],
  ["base", 1500, 843, "A base with the Creeks logo at RiverTown"],
  ["slide", 1227, 1500, "A Hawks player slides in"],
  ["track", 1125, 1500, "The warning track at RiverTown Fields"],
  ["sign", 1500, 1125, "RiverTown Fields sign with bunting"],
  ["lights", 1500, 1125, "Night games at RiverTown Fields"],
  ["signal", 1500, 730, "A CBC coach gives directions to a player"],
  ["alumni-day", 1500, 1028, "CBC alumni introduced on the field"],
  ["fl-champs", 700, 545, "An earlier Riverhawks team with a Florida championship plaque"],
  ["trophy", 700, 700, "An earlier Riverhawks team with medals and trophy"],
  ["field-one", 700, 700, "Riverhawks with medals under the Field One scoreboard"],
  ["opening-crowd", 700, 700, "Riverhawks in the opening ceremony crowd"],
  ["purple", 1224, 1224, "An earlier CBC team with a tournament trophy"],
  ["truist", 700, 700, "CBC alumni outside Truist Park"],
  ["friends", 700, 700, "CBC alumni in their college and school gear"],
  ["tree", 1500, 1125, "Christmas at CBC"],
  ["derby", 1500, 1125, "Home Run Derby at Christmas at CBC"],
  ["toys", 1125, 1500, "Toys for Tots boxes in the dugout"],
  ["market", 1500, 1125, "Vendor row at Christmas at CBC"],
  ["letters", 1500, 1000, "CBC letters at Hawk Ball"],
  ["dance", 1500, 1000, "Dancing at Hawk Ball"],
  ["booth", 1500, 1000, "Photo booth at Hawk Ball"],
  ["clay", 1500, 1000, "The Clay Theatre in Green Cove Springs"]
];
