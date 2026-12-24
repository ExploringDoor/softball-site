/* Folsom Basketball Club (FEBA) sample site content.
   Everything here was read from febabasketball.com on Dec 24, 2026 unless it is marked sample: true.
   PHOTOS: the club's own site has no photos. To add them later, drop .webp files in img/photos/ and list them in
   FEBA.gallery as [file id, width, height, caption]. Set club.hero to a file id to put a photo in the home page top. */
window.FEBA = {
  club: {
    name: 'Folsom Basketball Club',
    short: 'FEBA',
    long: 'Folsom Elite Basketball Academy',
    city: 'Folsom, CA 95630',
    founded: 2010,
    email: 'febabasketball@yahoo.com',
    todd: '916-221-0105',
    mike: '916-662-5530',
    hero: null,
    note: 'Happy Wednesday!!! We hope everyone has a good holiday break. Please make sure to practice!',
    about: 'FEBA, the premier AAU Basketball program in the Greater Sacramento Region! Founded in 2010 by Mike Wall and Todd Bragonier, FEBA fields Boys and Girls teams from 3rd to 8th grade. Many alumni have matriculated on to play at the High School Varsity, Division 1, 2 and 3 College, and professional level of basketball.',
    nonprofit: 'FEBA is a 501(c)(3) non-profit organization affiliated with the Amateur Athletic Union.'
  },

  /* Practice gyms and event gyms, named exactly as the club posts them. Addresses only where the club prints one. */
  gyms: [
    { id: 'lake-forest', name: 'Lake Forest Elementary', use: 'practice' },
    { id: 'broadstone', name: 'Broadstone', use: 'practice' },
    { id: 'golden-hills', name: 'Golden Hills School', use: 'practice' },
    { id: 'marina', name: 'Marina Middle School', use: 'practice' },
    { id: 'lake-view', name: 'Lake View Elementary', use: 'practice' },
    { id: 'folsom-hs', name: 'Folsom High School', use: 'event', addr: '1655 Iron Point Road, Folsom, CA 95630' },
    { id: 'sutter', name: 'Sutter Middle School', use: 'event' },
    { id: 'folsom-ms', name: 'Folsom Middle School', use: 'event' },
    { id: 'cordova', name: 'Cordova High School', use: 'event' },
    { id: 'destiny', name: 'Destiny Christian Academy', use: 'event', addr: '3401 Mayhew Rd., Sacramento, CA 95826' }
  ],

  /* Winter 2026 teams: side, grade, color, coach, practices [days, time, gym id], roster as posted. */
  teams: [
    { side: 'Boys', grade: 3, color: 'Blue', coach: 'Scott McDonald', practice: [['Tuesday and Thursday', '6:00 to 7:30 pm', 'lake-forest']],
      roster: ['Mathew Ayalde', 'Oliver Lenart', 'Maddox McDonald', 'CJ McSwain', 'Kai Miller', 'Charlie Mueller', 'Brody White', 'Dongjoon Kim'] },
    { side: 'Boys', grade: 3, color: 'White', coach: 'Yubi Dhillon', practice: [['Tuesday and Thursday', '6:00 to 7:30 pm', 'lake-forest']],
      roster: ['Devin Baylesss', 'Finn Cahill', 'Matteo Cantos', 'Jaxon Cardenas', 'Cayden Cunnigham', 'Isaiah Jiral', 'Tristen Martin', 'Nate Opulencia'] },
    { side: 'Boys', grade: 4, color: 'Blue', coach: 'Paul Doherty', practice: [['Tuesday and Thursday', '7:30 to 9:00 pm', 'lake-forest']],
      roster: ['Dylan Bhargava', 'Tyler Cagle', 'Gabe Camozzi', 'Liam Doherty', 'Eric Gerber', 'Maxwell Klein', 'Liam Murphy', 'Maksim Popoff', 'Bryce Quilao', 'Brennan Suharik'] },
    { side: 'Boys', grade: 4, color: 'White', coach: 'Reese Miller', practice: [['Tuesday and Thursday', '7:30 to 9:00 pm', 'lake-forest']],
      roster: ['Gavin Bhargava', 'Orion Brown', 'Henry Bunting', 'Lucas Cantos', 'Maddix Dorcich', 'Saavan Hundal', 'Neev Jardosh', 'Iris Opulencia', 'Cade Peters', 'Nash Pino'] },
    { side: 'Boys', grade: 5, color: 'Blue', coach: 'Carl Hood', practice: [['Monday and Thursday', '6:00 to 7:30 pm', 'broadstone']],
      roster: ['Sako Boynton', 'Mack Cairns', 'Nico Davis', 'Rocco Distefano', 'Hendrix Hill', 'Noah Johnson', 'Marios Lignos', 'Aaden Mejia', 'Jaan Singh', 'Camden Todd'] },
    { side: 'Boys', grade: 5, color: 'White', coach: 'Alex Neimann', practice: [['Monday and Thursday', '6:00 to 7:30 pm', 'broadstone']],
      roster: ['Nick Conde', 'Mason Elliott', 'Eli Guzman', 'Theodore Hiebert', 'Ezra Manaois', 'Brooks Richmond', 'Cruz Ross', 'Ben Shafer', 'Anay Vatsyayan', 'Axsal Ward'] },
    { side: 'Boys', grade: 6, color: 'Blue', coach: 'Jeff Mills', practice: [['Monday and Thursday', '7:30 to 9:00 pm', 'broadstone']],
      roster: ['Okan Basar', 'JP Camozzi', 'Drei Gowing', 'Mason Harlan', 'Drake Harris', 'Brennan Heringer', 'Ashton Ketchum', 'Georgs Lignos', 'Ben Mills', 'Landon Olamit'] },
    { side: 'Boys', grade: 6, color: 'White', coach: 'Kaiden Sadler', practice: [['Monday and Thursday', '7:30 to 9:00 pm', 'broadstone']],
      roster: ['Cameron Bhargava', 'Carter Bosley', 'Evan Buan', 'Ethan Ichien', 'Carter Kueng', 'Daniel Lawsin', 'Grant Merryman', 'Rishann Tanner', 'Ethan Thach'] },
    { side: 'Boys', grade: 7, color: 'Blue', coach: 'Todd Bragonier', practice: [['Monday to Wednesday', '6:00 to 7:30 pm', 'golden-hills']],
      roster: ['Keo Carlson', 'Brady Gill', 'Arjun Kesarwani', 'Coen Lockwood', 'Wyatt Lopez', 'Ricardo Mayorga', 'Suyog Pokharel', 'Jeremiah Sarcos', 'Max Williams'] },
    { side: 'Boys', grade: 7, color: 'White', coach: 'Todd Bragonier', practice: [['Monday to Wednesday', '6:00 to 7:30 pm', 'golden-hills']],
      roster: ['Arius Calacsan', 'Beckham Cruz', 'Cason Cruz', 'Vihaan Konatham', 'Broderick Sandbakken', 'Brayden Smith', 'Arvin Wachira'] },
    { side: 'Boys', grade: 8, color: 'Blue', coach: 'Dale Bryant', practice: [['Monday', '7:15 to 8:45 pm', 'marina'], ['Wednesday', '6:00 to 7:30 pm', 'lake-forest']],
      roster: ['Alex Armstead', 'Drew Buan', 'Rayansh Gupta', 'Nicolas Hermes', 'Kevin Milkes', 'Cole Shafer', 'Quinn Stock', 'Colin Turner', 'Avik Vatsyayan'] },
    { side: 'Boys', grade: 8, color: 'White', coach: 'Bryson Bryant', practice: [['Monday', '7:15 to 8:45 pm', 'marina'], ['Wednesday', '7:30 to 9:00 pm', 'lake-forest']],
      roster: ['Eliot Blanks', 'Jensen Deen', 'Logan Dizon', 'Broderick Merryman', 'Sridatta Reddy Mudelmela', 'Adam Reed', 'Chase Tilson', 'Terry Wei', 'Nate Williams'] },

    { side: 'Girls', grade: 4, color: '', coach: 'Reese Miller', practice: [['Tuesday, Wednesday and Thursday', '6:30 to 7:45 pm', 'lake-view']],
      roster: ['Emma Bailey', 'Kayla Behrooj', 'Ireland Boynton', 'Margaret Culbertson', 'Audrena Fox', 'Mia Ghilarducci', 'Reese Langarica', 'Nayella Suarez', 'Emmy Stephens', 'Sara Varerkar', 'Elham Woldegrebiel'] },
    { side: 'Girls', grade: 5, color: '', coach: 'Matt Liefer', practice: [['Tuesday', '7:45 to 9:00 pm', 'lake-view'], ['Wednesday', '7:45 to 9:00 pm', 'lake-view']],
      roster: ['Leah Boyce', 'Leneya Brown', 'Colbie Howe', 'Kaimi Jergo', 'Penny Klein', 'Sriya Kongara', 'Tatum Liefer', 'Elise Moulin', 'Aarohi Patel', 'Ivy Scheffel', 'Noel Zaragoza', 'Elizabeth Tretheway'] },
    { side: 'Girls', grade: 6, color: '', coach: 'Todd Bragonier', practice: [['Monday to Wednesday', '7:30 to 9:00 pm', 'golden-hills']],
      roster: ['Preet Khaira', 'Lena Kim', 'Nitara Mohapatra', 'Addison Oates', 'Jasvikha Reddy', 'Sienna Richmond', 'Isabella Skaf', 'Mikayla Suarez'] },
    { side: 'Girls', grade: 7, color: '', coach: 'Todd Bragonier', practice: [['Monday to Wednesday', '7:30 to 9:00 pm', 'golden-hills']],
      roster: ['Elyse Bowen', 'Kaya Distefano', 'Abbie Hughes', 'Chloe Jackson', 'Moriah Mabry', 'Ella Miller', 'Aashi Parikh', 'Sunhi Pokharel', 'Ruby Sparks', 'Kate White'] },
    { side: 'Girls', grade: 8, color: 'Blue', coach: 'Ty Mclure', practice: [['Wednesday', '6:30 to 7:45 pm', 'lake-view'], ['Friday', '7:15 to 8:45 pm', 'marina']],
      roster: ['Kali Klusty', 'Mia Homsombath', 'Carys Morelli', 'Nykia Freudenberg', 'Isabel Hulsey', 'Pranavi Tunugutla', 'Nikki Parsons', 'Harper Wills', 'Cassidy Coe'] },
    { side: 'Girls', grade: 8, color: 'White', coach: 'Ty Mclure', practice: [['Wednesday', '6:30 to 7:45 pm', 'lake-view'], ['Friday', '7:15 to 8:45 pm', 'marina']],
      roster: ['Avery Whitten', 'Emerson Merritt', 'Eva Weiler', 'Georgina Maxey', 'Anika Kamat', 'Lyla Wicks', 'Nalena Visman', 'Jayla Rae Seward', 'Iris Paddison', 'Maher Sathe'] }
  ],

  /* Winter tournament weekends, as posted on the two "Winter Tournaments 2026" pages. */
  tourneys: [
    { date: '2027-01-09', side: 'Boys', name: 'Hardwood' },
    { date: '2027-01-16', side: 'Girls', name: 'Jamboree' },
    { date: '2027-01-23', side: 'Boys', name: 'Jamboree' },
    { date: '2027-01-30', side: 'Girls', name: 'Hardwood' },
    { date: '2027-02-06', side: 'Boys', name: 'Yellow Jackets' },
    { date: '2027-02-13', side: 'Girls', name: 'Jamboree' },
    { date: '2027-02-20', side: 'Boys', name: 'NBBA', where: 'Bay Area', note: 'Saturday and Sunday' },
    { date: '2027-02-27', side: 'Girls', name: 'GSG Hoops', where: 'San Ramon' },
    { date: '2027-03-06', side: 'Boys', name: 'Jamboree' },
    { date: '2027-03-13', side: 'Girls', name: 'Jamboree' }
  ],

  /* One day AAU events FEBA hosts (FEBA AAU Youth Events page). */
  hosted: [
    { id: 'jams', date: '2027-01-16', side: 'Girls', name: 'January Jams', open: true },
    { id: 'classic', date: '2027-01-23', side: 'Boys', name: 'January Winter Classic', open: true },
    { id: 'superball', date: '2027-02-13', side: 'Girls', name: 'February Super Ball' },
    { id: 'madness', date: '2027-03-06', side: 'Boys', name: 'March Madness' },
    { id: 'more', date: '2027-03-13', side: 'Girls', name: 'More March Madness' }
  ],
  hostedFee: { 1: 175, 2: 150, 3: 125 },
  gate: [['Adults', '$15'], ['Senior citizens', '$10'], ['Students', '$5'], ['Kids 5 and under', 'Free']],

  hsEvents: [
    { name: 'FEBA "Unlimited" Fall Classic', when: 'October', season: 'Fall' },
    { name: 'FEBA "Spring Fling"', when: 'April', season: 'Spring' },
    { name: 'FEBA / Destiny Sac Summer Showcase', when: 'June', season: 'Summer' },
    { name: 'FEBA Future Stars Jamboree', when: 'June', season: 'Summer' }
  ],
  hsFee: { 1: 325, 2: 625, 3: 900 },

  clinic: {
    name: 'Sneak Peek Clinic', date: '2027-03-15',
    blurb: 'This is a great opportunity. Our FEBA coaches will show you a workout which will definitely help your chances of making one of our FEBA teams. It is limited to ONLY 30 spots per session.',
    sessions: [
      { id: 'a', grades: [3, 4, 5], label: 'Grades 3, 4 and 5', time: '6:00 to 7:15 pm' },
      { id: 'b', grades: [6, 7, 8], label: 'Grades 6, 7 and 8', time: '7:30 to 8:45 pm' }
    ],
    price: 25 /* SAMPLE: the club does not post a clinic price */
  },

  /* For Players pages: the club's own words. video = the drill video the club links to. */
  homework: [
    { id: 'dribbling', name: 'Dribbling', text: 'This might be the most important fundamental all players can learn. IF YOU CAN NOT DRIBBLE THEN YOU ARE IN TROUBLE. Players put in 20 minutes a day, 6 days a week. That is an additional 2 hours of ball handling.', video: 'https://www.youtube.com/watch?v=1psHBOtQ9zQ' },
    { id: 'passing', name: 'Passing', text: 'Most coaches like players who can pass. Basketball is still a team game and most players do not like a "player who does not pass." The best shooters have great passers passing to them so they can get shots.', video: 'https://www.youtube.com/watch?v=Cooy_j0BCqg' },
    { id: 'shooting', name: 'Shooting', text: 'Everyone loves a shooter. Here is a simple work out which guarantees you put the ball in the hoop. The jump stop is definitely under rated.', video: 'https://www.youtube.com/watch?v=KGoeebLaGls' },
    { id: 'rebounding', name: 'Rebounding', text: 'This is a hard concept for most players. The reality is the team who shoots the ball most usually wins. This is why players need to rebound. Unfortunately, it involves boxing out. Most players are afraid of contact but we want players to go find somebody.', video: 'https://www.youtube.com/watch?v=3sLB60PZmkk' },
    { id: 'defense', name: 'Defense', text: 'Everyone needs to play defense. The key here is to move your feet NOT your hands. Another key component is to be in an athletic stance ALL THE TIME!!!!', video: 'https://www.youtube.com/watch?v=xoMov-_xDB4' },
    { id: 'moves', name: '1 on 1 moves', text: 'Everyone has to have 1 on 1 moves. The players are always watching these clips on their favorite NBA or WNBA players. I say be the one in the videos and not the one watching the videos.', video: 'https://www.youtube.com/watch?v=lxr7rjeasZk' }
  ],

  /* News written from facts posted on the club's site. Dates are the event dates, not post dates. */
  news: [
    { id: 'winter-start', tag: 'Winter season', date: '2027-01-04', title: 'Winter practices start the week of January 4',
      body: ['Every team practices two times a week and each practice is an hour and a half. Gyms are in Folsom, El Dorado Hills and Rancho Cordova.', 'Tournaments begin in January and are played every other weekend. The season ends in early March.'], link: ['schedule.html', 'Practice times and tournament dates'] },
    { id: 'rosters', tag: 'Teams', date: '2027-01-04', title: 'Winter rosters and coaches are posted',
      body: ['Eighteen teams are set for winter: twelve boys teams, Blue and White in every grade from 3rd to 8th, and six girls teams from 4th to 8th grade.', 'Boys winter rosters are full.'], link: ['teams.html', 'See every team'] },
    { id: 'hosted', tag: 'FEBA events', date: '2027-01-16', title: 'January Jams and the January Winter Classic are open for teams',
      body: ['January Jams is Saturday, January 16 for girls teams and the January Winter Classic is Saturday, January 23 for boys teams, 3rd to 8th grade. Each team gets two games in one day. Games are in Folsom and Rancho Cordova.', 'Entry is $175 for one team, with a lower price per team when a club brings two or more.'], link: ['tournaments.html', 'Enter a team'] },
    { id: 'spring', tag: 'Tryouts', date: '2027-02-15', title: 'Spring registration opens February 15',
      body: ['Tryouts for the spring season will be in mid March. There is a one time $30 tryout fee that covers all tryout sessions.', 'The top 8 to 10 players from each grade level are invited to join a team.'], link: ['tryouts.html', 'Tryout details and sign up'] },
    { id: 'sneak', tag: 'Clinic', date: '2027-03-15', title: 'Sneak Peek clinic is Monday, March 15',
      body: ['FEBA coaches run a workout for players who want to be ready for spring tryouts. Grades 3, 4 and 5 go from 6:00 to 7:15 pm and grades 6, 7 and 8 from 7:30 to 8:45 pm.', 'It is limited to 30 spots per session.'], link: ['camps.html', 'Save a spot'] }
  ],

  refunds: [
    ['FEBA Girls Basketball', 'Refunds for tryouts are available 48 hours prior to the 1st session. After that, no refunds will be given.'],
    ['FEBA Youth Boys Basketball', 'There are no refunds once you are registered for tryouts.'],
    ['FEBA Camps and Clinics', 'Full refunds given up to 48 hours before the event. Club credit available if canceled within 48 hours. No show, no call. No refund.'],
    ['FEBA High School Tourneys', 'Refunds will be given to teams up until registration for the tournament closes.'],
    ['FEBA HS Hoops Program', 'Refunds will only be given in the eventuality of an injury that ends participation for the remainder of the Fall season. The refund will be prorated with a maximum of 50% of the registration price.']
  ],

  gallery: [['sample-game', 1400, 933, 'Sample photo: game day'], ['sample-practice', 1400, 933, 'Sample photo: girls practice'], ['sample-team', 1400, 933, 'Sample photo: team picture']]
};
