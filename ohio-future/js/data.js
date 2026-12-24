/* Ohio Future Basketball sample: club content.
   REAL = taken on 2026-12-23 from ohiofuturebasketball.com (contact, coach bio, forms, interest form, alumni and team pages)
   and from the club's own public posts on X, Facebook and Instagram (@OhioFuture, @OhioFutureBoys).
   SAMPLE = made up to show a feature, always marked sample:true and labelled "Sample" on the page. */
window.OF = {
  club: {
    name: 'Ohio Future Basketball', short: 'Ohio Future', slogan: 'Experience the Difference',
    town: 'Newark, Ohio', site: 'https://www.ohiofuturebasketball.com',
    /* Their Instagram and X bios, word for word. */
    line: 'Comprehensive boys and girls youth basketball program based in central Ohio.',
    boysLine: 'Comprehensive boys basketball program grades 3-12.',
    store: 'https://sideline.bsnsports.com/schools/ohio/dresden/ohio-future-basketball',
    social: [
      { k: 'X', label: '@OhioFuture', url: 'https://x.com/OhioFuture' },
      { k: 'X', label: '@OhioFutureBoys', url: 'https://x.com/OhioFutureBoys' },
      { k: 'Instagram', label: '@ohiofuture', url: 'https://www.instagram.com/ohiofuture/' },
      { k: 'Instagram', label: '@ohiofutureboys', url: 'https://www.instagram.com/ohiofutureboys/' },
      { k: 'Facebook', label: 'Ohio Future Basketball', url: 'https://www.facebook.com/OhioFutureBasketball/' },
      { k: 'Facebook', label: 'Ohio Future Boys', url: 'https://www.facebook.com/ohiofutureboys' }
    ]
  },

  /* Contact page of ohiofuturebasketball.com, as posted. */
  directors: [
    { name: 'Jason Trout', role: 'Co-Owner', div: 'Boys Division', email: 'jasondtrout@gmail.com', phone: '740-819-7893', bio: 'trout' },
    { name: 'Andy Crabtree', role: 'Co-Owner', div: 'Boys Division', email: 'andy.crabtree44@gmail.com', phone: '740-819-6536', bio: 'crabtree' },
    { name: 'Chad Miller', role: 'Co-Owner', div: 'Girls Division', email: 'miller.ohiofuture@gmail.com', phone: '740-319-0149' },
    { name: 'Kellon Thomas', role: 'Girls Division', div: 'Girls Division', email: 'kellonthomas05@gmail.com', phone: '317-525-3773', bio: 'thomas' }
  ],
  admins: [
    { name: 'Dani Trout', email: 'dani_trout@icloud.com', text: '740-381-8190' },
    { name: 'Katie Crabtree', email: 'kcrabtree.ohiofuture@gmail.com', text: '740-252-2258' },
    { name: 'Keeley Miller', email: 'miller.ohiofuture@gmail.com' }
  ],

  /* Coach Bios pages, word for word (dashes swapped for commas). */
  coaches: [
    { id: 'trout', name: 'Jason Trout', role: 'Co-Owner, Director of Boys Basketball', photo: 'img/staff/trout.webp', pos: '50% 12%',
      bio: ['Jason is the Director of Boys Basketball for Ohio Future. He graduated from Philo High School and played college basketball at Ashland University and Muskingum University. He spent 5 years as the head coach at River View High School and is now the Head Boys Basketball Coach at Philo High School.'] },
    { id: 'crabtree', name: 'Andy Crabtree', role: 'Co-Owner, Director', photo: 'img/staff/crabtree.webp', pos: '50% 20%', wide: true,
      bio: ['Coach Andy Crabtree is a dedicated basketball coach and mentor with a passion for developing student-athletes both on and off the court. With years of experience coaching both girls and boys at the youth and school levels, he has built a reputation for emphasizing fundamentals, accountability, and team-first culture.',
        'Coach Crabtree graduated from Philo High School and currently serves as their freshman boys basketball coach, where he focuses on preparing players for the next level by building strong foundational skills, basketball IQ, and confidence. His coaching philosophy centers on effort, discipline, and competing the right way, while helping athletes grow into leaders in their programs and communities.',
        'In addition to his school coaching role, Coach Crabtree is a Director with Ohio Future, where he has helped develop competitive teams and guide players through the AAU process. He takes pride in creating opportunities for athletes to improve, gain exposure, and reach their full potential.',
        'Known for his commitment, communication, and passion for the game, Coach Crabtree strives to make a lasting impact on every player he coaches, both as athletes and as young men and women.'] },
    { id: 'thomas', name: 'Kellon Thomas', role: 'Girls Division, skills trainer', photo: 'img/staff/thomas.webp', pos: '50% 20%', more: ['img/staff/thomas-2.webp'],
      bio: ['Kellon played basketball for Kent State University from 2012 to 2016. He then played at IUPUI from 2016 to 2017. Following his college career, he played professionally in Germany for three years.',
        'He is currently the assistant varsity coach at Granville for the last three years and has been coaching with Ohio Future for two years. He also has been an individual skills trainer for five years as well.'] },
    { id: 'buchanan', name: 'Charles Buchanan', role: 'Coach, 2028 and 2033 boys', photo: 'img/staff/buchanan.webp', pos: '50% 20%',
      bio: ['Charles Buchanan is in his 3rd season coaching for Ohio Future. He is an author and clinical professor at The Ohio State University\'s Fisher College of Business (FCOB). He teaches leadership and teamwork to graduate and undergraduate students. He earned his Master of Business Administrative degree through the FCOB Executive MBA program. He also has a Bachelor of Science degrees in Psychology and Health and Physical Education from Heidelberg University. He is the author of Winning with Character: Leadership Development for Athletes.',
        'Prior to working at FCOB he served 15 years in the military. While in the military he deployed three times, once each to Afghanistan, Iraq, and Kosovo. He also completed the U.S. Army\'s Ranger School, Command and General Staff College, and various other career courses. He specialized in training and operations where he managed complex training and leadership development programs. He continues to serve as a Colonel in the Ohio Army National Guard.'] },
    { id: 'gibson', name: 'Luke Gibson', role: 'Coach, 2029 boys', photo: 'img/staff/gibson.webp', pos: '60% 15%',
      bio: ['As a high school player, Coach Gibson played PG for two seasons on a nationally ranked team at Tabor Academy in Marion, MA, where he won the NEPSAC Class B Championship during his senior year and a runner-up finish as a junior.',
        'He played PG at NCAA D2 Glenville State University in Glenville, WV and NCAA D3 Lesley University in Cambridge, MA.',
        'He has been an Assistant Coach for Women\'s Basketball at Muskingum University. The Head Boys Varsity Basketball Coach at both Middletown Christian High School and Licking Valley High School. He currently serves as the Assistant Boys Varsity Basketball Coach at Granville High School. He has trained players throughout his coaching career in the offseason from youth to professionals.'] },
    { id: 'mcclain', name: 'Ryan McClain', role: 'Coach, 2027 NE2K and 2030 girls', photo: 'img/staff/mcclain.webp', pos: '50% 20%', more: ['img/staff/mcclain-2.webp'],
      bio: ['Ryan is a dedicated coach and graduate of Muskingum University, where he earned recognition as a four-year letter winner for the college football team.',
        'Currently serving as the girls\' coach at Marietta High School, he led his team to an impressive 20-4 record and secured a sectional title in the previous year. Before joining Marietta, Ryan was the head girls\' coach for the Ben Logan Lady Raiders, where he made a significant impact in just one year. Under his guidance, the team improved from a 3-18 record to an impressive 15-8, earning him the honor of District 9 Division Two Coach of the Year.',
        'Ryan\'s coaching journey also includes successful stints as a boys\' assistant coach at Jonathan Alder and Fairbanks.',
        'Beyond the sports arena, he cherishes spending quality time with his wife and two daughters, with family trips to Disney World and Steelers games being some of his favorite pastimes.'] },
    { id: 'cmiller', name: 'Celeste Miller', role: 'Coach, 2032 and 2033 girls', photo: 'img/staff/miller.webp', pos: '50% 15%', more: ['img/staff/miller-2.webp'],
      bio: ['Varsity Assistant Girls Basketball Coach at Olentangy Berlin High School, 5 years.', 'Went to Muskingum University for undergrad and played basketball at Muskingum as well, 2016 to 2020.', 'Played at Olentangy High School, 2012 to 2016.'] },
    { id: 'waymon', name: 'Tra\' Waymon', role: 'Coach, 2029 and 2033 boys', photo: 'img/staff/waymon.webp', pos: '70% 15%',
      bio: ['My name is Tra\' Waymon, Coach T. I am currently the JV coach on the Fisher Catholic girls\' basketball team staff. 3rd year with them. 4th year coaching basketball overall. 3 year letterman at Groveport Madison. Class of 2009. This is my first year with Ohio Future. The goal is to win games, with that I am also here for player development. Day by day we will compete, we will learn, and get better.',
        'In my free time you\'ll find me with my family. My wife Chelsea Waymon and I have 5 kids, 1 daughter and 4 sons. Whether it is their sporting events or my own, we are always at a field or gym. We have 3 dogs. That helps keep us busy.',
        'P.O.P. Power of Positivity. Coach T'] }
  ],
  /* Which bio goes with which coach name on a team page. */
  coachBio: { 'Jason Trout': 'trout', 'Andy Crabtree': 'crabtree', 'Kellon Thomas': 'thomas', 'Charles Buchanan': 'buchanan', 'Luke Gibson': 'gibson', 'Ryan McClain': 'mcclain', 'Celeste Miller': 'cmiller', 'Tra\' Waymon': 'waymon' },

  /* Real results the club posted. */
  teamNotes: {
    'b-2029-gibson': { title: 'E40 champions', text: 'The 2029 boys won their E40 Championship in fall 2026, coached by Luke Gibson and Luke Samples.', src: 'https://x.com/OhioFutureBoys/status/2117371495827603737', srcLabel: '@OhioFutureBoys, Nov 2, 2026' },
    'g-2029-trout-e40': { title: 'Elite 40 Final Four', text: 'Reached the Final Four of the 2029 Elite 40 Championship at Run 4 Roses in Louisville, July 13, 2026.', src: 'https://www.facebook.com/OhioFutureBasketball/photos', srcLabel: 'Ohio Future on Facebook, July 2026',
      photos: [{ src: 'img/hero-e40-2029.webp', ratio: '1/1', cap: 'Pointing to their line on the Elite 40 Championship bracket, Louisville, July 2026' }, { src: 'img/e40-board.webp', ratio: '4/3', cap: 'In front of the Elite 40 Championship board, Kentucky Exposition Center' }] }
  },

  /* College commitments and offers the club has announced for current players (its X, Facebook and Instagram posts, fall 2026). */
  recruiting: {
    'g-2027-mcclain-ne2k-madi-pidcock': { commit: 'University of Dayton', date: 'Dec 20, 2026', offers: ['Dayton', 'Wittenberg'], img: 'img/news/madi-dayton.webp', src: 'https://x.com/OhioFuture/status/2134678561651122181' },
    'g-2027-thomas-e40-lakeyah-butcher': { commit: 'University of Rio Grande', date: 'Dec 4, 2026', offers: ['Rio Grande', 'Muskingum', 'Chatham'], img: 'img/news/lakeyah-rio.webp', src: 'https://x.com/OhioFuture/status/2129000997079196100' },
    'g-2027-thomas-e40-madison-ragland': { offers: ['Capital', 'Chatham'] },
    'g-2027-mcclain-ne2k-maddy-jones': { offers: ['Otterbein', 'Webster'] },
    'g-2027-mcclain-ne2k-amelia-bonito': { offers: ['Wooster'] },
    'b-2027-trout-frankie-annarino': { offers: ['Ohio Wesleyan', 'Baldwin Wallace'] },
    'b-2027-trout-rusty-trout': { offers: ['Muskingum'], img: 'img/news/rusty-offer.webp', src: 'https://x.com/OhioFutureBoys/status/2110848598024052943' },
    'b-2027-trout-tybron-brooks': { offers: ['Mount St. Joseph'], img: 'img/news/tybron-offer.webp', src: 'https://x.com/OhioFutureBoys/status/2113099972715454683' },
    'b-2027-trout-lucca-wood': { note: '44 points for Zanesville on Dec 19, 2026 (14 of 23 FG, 6 of 11 from three, 12 of 12 FT), a new school record.' },
    'g-2030-hilty-aubrey-cooperrider': { note: 'Ranked No. 23 in Ohio\'s 2030 class by Prep Girls Hoops (Nov 2026).' }
  },

  /* News: the club's own posts, rewritten short. Dates are the post dates. */
  news: [
    { d: '2026-12-20', tag: 'Commit', title: 'Madi Pidcock commits to Dayton', text: 'The 2027 guard from Nelsonville-York, No. 4 on the 2027 McClain NE2K team, picked the University of Dayton and the Atlantic 10.', img: 'img/news/madi-dayton.webp', src: 'https://x.com/OhioFuture/status/2134678561651122181', who: '@OhioFuture', team: 'g-2027-mcclain-ne2k' },
    { d: '2026-12-19', tag: 'Alumni', title: 'Jamisyn Stinson is third all time at North Florida in made threes', text: 'The 2024 Ohio Future grad from Sheridan reached 153 career three pointers, third in UNF\'s Division I history.', src: 'https://x.com/OhioFuture/status/2134394191409246387', who: '@OhioFuture' },
    { d: '2026-12-19', tag: 'High school', title: 'Lucca Wood scores 44 and breaks the Zanesville record', text: '14 of 23 from the field, 6 of 11 from three and 12 of 12 at the line. The old school record of 41 had stood since the 1980-81 season.', img: 'img/news/lucca-wood-44.webp', src: 'https://www.instagram.com/ohiofutureboys/p/DhJ5dl-RHQL/', who: '@ohiofutureboys', team: 'b-2027-trout' },
    { d: '2026-12-04', tag: 'Commit', title: 'LaKeyah Butcher commits to Rio Grande', text: 'The Zanesville senior, No. 12 on the 2027 Thomas E40 team, will play at the University of Rio Grande.', img: 'img/news/lakeyah-rio.webp', src: 'https://x.com/OhioFuture/status/2129000997079196100', who: '@OhioFuture', team: 'g-2027-thomas-e40' },
    { d: '2026-11-30', tag: 'Rankings', title: 'Aubrey Cooperrider named one to know in the 2030 class', text: 'Prep Girls Hoops lists the Big Walnut freshman guard at No. 23 in Ohio and calls her a sharp shooter with deep range.', img: 'img/news/cooperrider-pgh.webp', src: 'https://x.com/OhioFuture/status/2127500602066235720', who: '@OhioFuture', team: 'g-2030-hilty' },
    { d: '2026-11-02', tag: 'Title', title: '2029 boys win the E40 Championship', text: 'Coached by Luke Gibson and Luke Samples. The club called it an extremely talented group that got better from beginning to end.', src: 'https://x.com/OhioFutureBoys/status/2117371495827603737', who: '@OhioFutureBoys', team: 'b-2029-gibson' },
    { d: '2026-10-21', tag: 'Offer', title: 'Tybron Brooks offered by Mount St. Joseph', text: 'The Newark guard, No. 1 on the 2027 Trout team, picked up the offer in October.', img: 'img/news/tybron-offer.webp', src: 'https://x.com/OhioFutureBoys/status/2113099972715454683', who: '@OhioFutureBoys', team: 'b-2027-trout' },
    { d: '2026-10-15', tag: 'Offer', title: 'Rusty Trout offered by Muskingum', text: 'The Philo guard, No. 34 on the 2027 Trout team, added an offer from Muskingum University.', img: 'img/news/rusty-offer.webp', src: 'https://x.com/OhioFutureBoys/status/2110848598024052943', who: '@OhioFutureBoys', team: 'b-2027-trout' },
    { d: '2026-07-13', tag: 'Tournament', title: '2029 girls reach the Elite 40 Final Four', text: 'The 2029 Trout E40 team played into the Final Four of the Elite 40 Championship at Run 4 Roses in Louisville.', img: 'img/news/e40-final-four.webp', photo: 'img/e40-board.webp', src: 'https://www.facebook.com/OhioFutureBasketball/photos', who: 'Ohio Future on Facebook', team: 'g-2029-trout-e40' }
  ],

  /* Tryouts: the fall 2026 flyers the club posted. Spring 2027 dates are not posted anywhere yet. */
  tryouts: {
    status: 'The club\'s Forms page currently reads "Tryout Dates: Closed". Spring 2027 dates have not been posted.',
    past: [
      { name: 'Fall Evaluations', date: 'Saturday, September 5, 2026', place: 'Granville High School', fee: '$10', slots: ['Grades 3 to 6: 10:00 to 11:30 AM', 'Grades 7 to 11: 12:00 to 1:30 PM'], flyer: 'img/news/eval-flyer.webp' },
      { name: 'Fall Tryout', date: 'Sunday, October 18, 2026', place: 'Newark High School, 314 Granville St., Newark, OH 43055', fee: '$10', slots: ['Grades 3 to 6: 4:00 to 5:30 PM', 'Grades 7 to 11: 5:30 to 7:00 PM'], flyer: 'img/news/tryout-flyer.webp' }
    ],
    expect: ['Skill work and drills', 'Live competition', 'Player evaluations and feedback', 'Coached by experienced high school and college coaches'],
    pay: 'Cash, Venmo or Zelle'
  },

  /* Training: the Fall Workout Series flyer the club posted (fall 2026). Everything here is from that flyer. */
  training: {
    name: 'Fall Workout Series', lead: 'Kellon Thomas', place: 'Newark High School', grades: 'Boys and girls, grades 3 to 11', price: 20,
    dates: ['2026-08-30', '2026-09-06', '2026-09-13', '2026-09-20', '2026-09-27', '2026-10-04', '2026-10-11', '2026-10-18'],
    slots: [{ id: 's1', label: '1st session', time: '8:00 to 9:30 AM' }, { id: 's2', label: '2nd session', time: '9:30 to 11:00 AM' }],
    expect: ['Skill work and drills', 'Live competition', 'Player evaluation and feedback', 'Specific individual instruction'],
    pay: 'Cash, Zelle or Venmo', flyer: 'img/news/workout-flyer.webp'
  },

  /* Practice gyms named on the club's team pages. */
  gyms: [
    { name: 'Newark High School', addr: '314 Granville St., Newark, OH 43055', note: 'Take Brennan St. to the back of the building' },
    { name: 'Wilson Middle School', addr: '805 W. Church St., Newark, OH 43055', note: 'Enter from Green Wave Drive' },
    { name: 'Granville High School', addr: 'Granville, OH', note: 'Site of the fall 2026 evaluations' }
  ],

  /* Real photos only: the club's Facebook and its coach bio pages. */
  photos: [
    { src: 'img/hero-e40-2029.webp', cap: '2029 girls at the Elite 40 Championship bracket, Louisville, July 2026', pos: '50% 30%' },
    { src: 'img/r4r-team.webp', cap: 'At the Run 4 Roses Classic, Louisville, July 2026', pos: '50% 30%' },
    { src: 'img/e40-board.webp', cap: '2029 girls in front of the Elite 40 Championship board', pos: '50% 40%' },
    { src: 'img/staff/thomas.webp', cap: 'Coach Kellon Thomas at Kent State', pos: '50% 20%' },
    { src: 'img/staff/crabtree.webp', cap: 'Coach Andy Crabtree at Philo', pos: '50% 20%' },
    { src: 'img/staff/mcclain-2.webp', cap: 'Coach Ryan McClain in the huddle', pos: '50% 30%' },
    { src: 'img/staff/mcclain.webp', cap: 'Coach Ryan McClain with his players', pos: '50% 20%' },
    { src: 'img/news/buckeye8.webp', cap: 'Buckeye 8 Challenge, December 2026', pos: '50% 20%' },
    { src: 'img/staff/waymon.webp', cap: 'Coach Tra\' Waymon on the sideline', pos: '50% 20%' },
    { src: 'img/staff/miller-2.webp', cap: 'Coach Celeste Miller on senior day at Muskingum', pos: '50% 30%' },
    { src: 'img/staff/thomas-2.webp', cap: 'Coach Kellon Thomas at IUPUI', pos: '50% 20%' },
    { src: 'img/staff/gibson.webp', cap: 'Coach Luke Gibson on the bench', pos: '50% 15%' }
  ],

  /* SAMPLE: the one made-up recruiting profile, to show what a full player page looks like. */
  samplePlayer: { sample: true, id: 'sample', name: 'Sample Player', num: '23', ht: '6\'2"', pos: 'Guard', grad: 2028, school: 'Sample High School', gpa: '3.8',
    stats: [['Points', '16.4'], ['Rebounds', '5.1'], ['Assists', '4.3'], ['Steals', '1.9'], ['FG %', '47'], ['3PT %', '38'], ['FT %', '81']],
    log: [['Midwest Invitational', '3', '18.0', '4.7', '5.0'], ['Mid Ohio Classic', '4', '14.5', '6.0', '3.8'], ['Ohio Future Classic', '4', '17.3', '4.5', '4.5']],
    notes: 'Two way guard who pushes pace and guards the other team\'s best perimeter player. This paragraph is written by the coach.' },

  /* SAMPLE: season fee. The club does not post fees. */
  register: { sample: true, fee: 450, deposit: 100, sizes: ['YM', 'YL', 'S', 'M', 'L', 'XL', 'XXL'] }
};
