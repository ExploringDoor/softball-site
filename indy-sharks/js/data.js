/* Indy Sharks Baseball sample: club content.
   REAL = taken from indysharks.org on 2026-12-04 (home page, tryout, coach, contact and registration pages, posts, media library).
   SAMPLE = made up to show a feature and marked sample:true (the event schedule only). */
window.SHARKS = {
  club: {
    name: 'Indy Sharks Baseball',
    short: 'Indy Sharks',
    founded: 2014,
    town: 'Fortville, Indiana',
    address: '400 W Church Street, Fortville, IN',
    map: 'https://www.google.com/maps/search/?api=1&query=400+W+Church+Street+Fortville+IN',
    phone: '317-201-1146',
    email: 'jason@taulmanbaseball.com',
    contact: 'Jason Taulman',
    facebook: 'https://www.facebook.com/indysharksbaseball',
    instagram: 'https://www.instagram.com/indysharks/',
    x: 'https://twitter.com/IndySharksBSBL',
    uniforms: 'https://weararrowhead.com/2027-indy-sharks-uniforms/',
    gear: 'https://cmtsolutionsindy.com/collections/indy-sharks'
  },

  /* Home page of indysharks.org, "The Sharks' Way", word for word. */
  way: [
    'Jason Taulman founded the Indy Sharks travel baseball program in the fall of 2014 with a clear purpose: to develop players and help athletes and their families better understand the recruiting and scholarship process.',
    'The Sharks Baseball Club is built on the belief that physical and mental development should be the foundation of every player\'s experience. Our year-round approach combines offseason and in-season training with quality competition, giving players the instruction, repetition, and experience needed to improve.',
    'Led by Bobby Bell and Jason Taulman, the Sharks development program is carried out by a staff of experienced and highly regarded baseball coaches. Players learn proper mechanics, develop a deeper understanding of the game, and receive supervised repetitions, strength training, and conditioning designed to help them maximize their potential.',
    'Just as importantly, our team environment challenges players to grow as individuals, competitors, and teammates.'
  ],

  /* "Meet The Team" on the home page. Jason's bio is his post on indysharks.org. */
  staff: [
    { id: 'jason', name: 'Jason Taulman', role: 'Founder', photo: 'img/staff/jason.webp',
      line: 'Professional Baseball Coach, Pitching Instructor, Player Development Specialist',
      bio: [
        'Jason Taulman brings more than 30 years of experience in professional baseball, collegiate coaching, and player development to athletes throughout Central Indiana. A former professional pitcher and pitching coach at Butler University and Ball State University, Jason has dedicated his career to helping players develop the skills, strength, and confidence necessary to compete at higher levels of the game.',
        'Jason\'s coaching career includes three seasons in professional baseball with the Ohio Valley Redcoats of the Frontier League and the Lafayette Leopards of the Heartland League, along with six seasons at the collegiate level with Butler University, Ball State University, and Saint Joseph\'s College. He has also spent more than two decades providing specialized instruction through baseball academies, private lessons, group training, and developmental camps.',
        'Throughout his coaching career, Jason has helped dozens of athletes advance to collegiate baseball programs across NCAA Divisions I, II, and III, as well as NAIA and junior college programs. His experience also includes working with players who have progressed into professional baseball, including MLB Draft selections ranging from later rounds to the first round and athletes who ultimately reached Major League Baseball.',
        'Before beginning his coaching career, Jason established an accomplished playing career of his own. He pitched four seasons at Saint Joseph\'s College from 1992 to 1995, helping the Pumas capture the 1995 Great Lakes Valley Conference championship. Following college, he spent five seasons pitching professionally with the Sioux Falls Canaries and Lafayette Leopards, contributing to league championships in 1995 and 1996.',
        'His individual playing achievements include being named a Baseball America Postseason All-Star in 1995 and a Heartland League All-Star in 1997. In 1998, Jason made baseball history by throwing the first perfect game of independent professional baseball\'s modern era.',
        'Today, Jason continues his commitment to developing the next generation of baseball players through Taulman Baseball and the Indy Sharks organization. His instruction emphasizes sound pitching mechanics, velocity development, command, physical conditioning, and long-term athletic development. Working with athletes throughout Fishers, Carmel, Noblesville, and the greater Indianapolis area, Jason combines professional playing experience with decades of coaching knowledge to help players reach their potential.',
        'Jason holds a Master of Arts in Physical Education with a concentration in Coaching from Ball State University and a Bachelor of Science in Elementary Education from Saint Joseph\'s College.'
      ] },
    { id: 'bobby', name: 'Bobby Bell', role: 'Leads the Sharks development program with Jason Taulman', photo: 'img/staff/bobby.webp' },
    { id: 'jack', name: 'Jack Taulman', role: '', photo: 'img/staff/jack.webp' }
  ],

  /* Commitment graphics the club posted (Sharks Commits page, August 2020, and two posts from November 2024). */
  commits: [
    { name: 'Logan Crock', college: 'Butler University', year: '2024', note: 'Lawrence North H.S.', photo: 'img/commits/crock.webp' },
    { name: 'Brock Taulman', college: 'Frontier Community College', year: '2024', photo: 'img/commits/taulman.webp' },
    { name: 'Calvin Shepherd', college: 'University of Illinois', photo: 'img/commits/shepherd.webp' },
    { name: 'Caleb Olsen', college: 'Indiana Wesleyan University', photo: 'img/commits/olsen.webp' },
    { name: 'Cam Clark', college: 'Spalding University', photo: 'img/commits/clark.webp' },
    { name: 'Kyle Cortner', college: 'Lincoln Trail College', photo: 'img/commits/cortner.webp' },
    { name: 'Jared Crandall', college: 'Taylor University', photo: 'img/commits/crandall.webp' },
    { name: 'Dawson Gabe', college: 'Baldwin Wallace University', photo: 'img/commits/gabe.webp' },
    { name: 'Matt Lood', college: 'Indiana University South Bend', photo: 'img/commits/lood.webp' }
  ],

  /* Every item below is from the club's own pages; the date is the date the club posted or last updated it. */
  news: [
    { id: 'rosters-2027', date: '2026-09-16', title: '2027 rosters are posted', photo: 'img/photos/celebrate.webp', wide: true,
      text: ['The Sharks will field 23 teams for the 2027 season, from 8U through 17U. Twelve of them are 14U and older.', 'Pick a team to see its head coach, assistants and roster.'], link: ['teams.html', 'See all 23 teams'] },
    { id: 'private-tryouts', date: '2026-09-07', title: 'Private tryouts for summer 2027', photo: 'img/photos/leadoff.webp',
      text: ['Interested in becoming a Shark for the 2027 summer? Private tryouts are open for any age group, 8U to 17U.', 'Contact Jason Taulman at 317-201-1146 (call or text) or jason@taulmanbaseball.com.'], link: ['tryouts.html', 'Tryout sign-up'] },
    { id: 'player-pack', date: '2026-07-29', title: '2027 uniforms: the player pack', photo: 'img/photos/uniforms-2027.webp',
      text: ['The 2027 player pack is $225 per player and includes a hat, three jerseys, two pants, a practice shirt and a belt. Uniforms are ordered through Wear Arrowhead.', 'These designs cannot be swapped out or altered in any way.'] },
    { id: 'coach-a-team', date: '2026-09-07', title: 'Coach a Sharks team',
      text: ['We are looking for coaches who want to be a part of the Indy Sharks Baseball Club, manage a Sharks team, and train players in the Sharks\' Way. If you are interested, please contact Jason Taulman at 317-201-1146 or jason@taulmanbaseball.com.'], link: ['contact.html', 'Get in touch'] },
    { id: 'taulman-frontier', date: '2024-11-11', title: 'Brock Taulman commits to Frontier Community College', photo: 'img/commits/taulman.webp',
      text: ['Brock Taulman, class of 2024, is headed to Frontier Community College.'], link: ['commits.html', 'All Sharks commits'] },
    { id: 'crock-butler', date: '2024-11-10', title: 'Logan Crock signs with Butler', photo: 'img/commits/crock.webp',
      text: ['Logan Crock of Lawrence North, class of 2024, signed with Butler University.'], link: ['commits.html', 'All Sharks commits'] },
    { id: 'winter-training', date: '2022-11-01', title: 'Winter training: move better, play better', photo: 'img/photos/facility.webp', wide: true,
      text: ['The way you move in training will directly affect how you move in the batter\'s box and on the pitcher\'s mound. Train! Move and play better!', 'Want to find more barrels? Improve your precision. Train with different lengths, shapes, and weights of bats. Train with different weights and sizes of ball. Constrain and expand your timing windows. Change the tool, environment, and situation from swing to swing.'] }
  ],

  /* SAMPLE: the club has not posted any 2027 dates. These weekends are made up to show how a schedule reads. */
  events: [
    { id: 'e1', sample: true, start: '2027-06-04', end: '2027-06-06', name: 'Season Opener', place: 'Sample location', ages: [8, 12] },
    { id: 'e2', sample: true, start: '2027-06-10', end: '2027-06-13', name: 'June Wood Bat Weekend', place: 'Sample location', ages: [15, 17] },
    { id: 'e3', sample: true, start: '2027-06-11', end: '2027-06-13', name: 'Middle School Classic', place: 'Sample location', ages: [13, 14] },
    { id: 'e4', sample: true, start: '2027-06-17', end: '2027-06-20', name: 'College Coaches Weekend', place: 'Sample location', ages: [15, 17], note: 'College coaches expected' },
    { id: 'e5', sample: true, start: '2027-06-25', end: '2027-06-27', name: 'Hamilton County Showdown', place: 'Sample location', ages: [8, 14] },
    { id: 'e6', sample: true, start: '2027-07-08', end: '2027-07-11', name: 'Midsummer Invitational', place: 'Sample location', ages: [15, 17], note: 'College coaches expected' },
    { id: 'e7', sample: true, start: '2027-07-09', end: '2027-07-11', name: 'July Round Robin', place: 'Sample location', ages: [8, 14] },
    { id: 'e8', sample: true, start: '2027-07-15', end: '2027-07-18', name: 'State Championship Weekend', place: 'Sample location', ages: [8, 17] },
    { id: 'e9', sample: true, start: '2027-07-22', end: '2027-07-25', name: 'Season Finale', place: 'Sample location', ages: [13, 17] }
  ],

  photos: [
    { src: 'img/photos/celebrate.webp', cap: 'Sharks meet a teammate at the plate', w: 1600, h: 500 },
    { src: 'img/photos/leadoff.webp', cap: 'Taking a lead', w: 1400, h: 1400 },
    { src: 'img/photos/pitch.webp', cap: 'On the mound', w: 1130, h: 600 },
    { src: 'img/photos/ready.webp', cap: 'Ready on the bases', w: 740, h: 600 },
    { src: 'img/photos/four-up.webp', cap: 'Sharks in action', w: 1600, h: 500 },
    { src: 'img/photos/huddle.webp', cap: 'Join the Sharks', w: 450, h: 450 },
    { src: 'img/photos/est2014.webp', cap: 'Sharks, established 2014', w: 820, h: 360 },
    { src: 'img/photos/facility.webp', cap: 'Indoor work with the whole group', w: 1600, h: 353 },
    { src: 'img/photos/trophies.webp', cap: 'Trophy day', w: 576, h: 160 },
    { src: 'img/commits/crock.webp', cap: 'Logan Crock, Butler University', w: 800, h: 1000 },
    { src: 'img/commits/taulman.webp', cap: 'Brock Taulman, Frontier Community College', w: 750, h: 938 },
    { src: 'img/commits/shepherd.webp', cap: 'Calvin Shepherd, University of Illinois', w: 1000, h: 1000 },
    { src: 'img/commits/olsen.webp', cap: 'Caleb Olsen, Indiana Wesleyan University', w: 1000, h: 1000 },
    { src: 'img/commits/clark.webp', cap: 'Cam Clark, Spalding University', w: 1000, h: 1000 },
    { src: 'img/commits/cortner.webp', cap: 'Kyle Cortner, Lincoln Trail College', w: 1000, h: 1000 },
    { src: 'img/commits/crandall.webp', cap: 'Jared Crandall, Taylor University', w: 1000, h: 1000 },
    { src: 'img/commits/gabe.webp', cap: 'Dawson Gabe, Baldwin Wallace University', w: 1000, h: 1000 },
    { src: 'img/commits/lood.webp', cap: 'Matt Lood, Indiana University South Bend', w: 1000, h: 1000 },
    { src: 'img/photos/uniforms-2027.webp', cap: '2027 player pack', w: 1000, h: 1000 }
  ]
};
