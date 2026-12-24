/* Georgia Jackets sample site content. Everything here is from the club's own pages unless a field says sample. */
window.GJ = {
  club: {
    name: 'Georgia Jackets', run: 'Auterson Baseball', town: 'Milton, Georgia',
    office: '678.297.0936', jeff: '951-515-0917',
    fb: 'https://www.facebook.com/AutersonBaseball', x: 'https://twitter.com/autersonbsbl', yt: 'https://www.youtube.com/user/AutersonBaseballTrng'
  },
  mission: ['Inspire performance and improvement on and off the field', 'Connect to each student on a personal level', 'Lead through personal baseball successes and failures', 'Educate our youth to be responsible with the talent given them'],
  promises: ['Exceed student and family expectations', 'Serve families with excellence and professionalism', 'Facilitate individual player development goals and objectives', 'Provide a safe and nurturing environment', 'Provide constructive assessment and analysis', 'Prepare students for the next level', 'Focus on fundamentals and improvement through training discipline', 'Use Biblical principles', 'Help students cope with failure', 'Provide a staff of instructors with high values and good moral character'],
  philosophy: ['As a staff we know that the fundamentals of the game are not the hard part in teaching a young athlete. It is being able to recognize what each individual lacks at that moment and then translate the adjustments that have to be made to help progress the youngster as a baseball player.', 'Every child is blessed in their own way and will hit, throw, and catch to the best of their own ability. It is all about learning the basic fundamentals, establishing confidence, and believing in their own skills to be successful. So as the child improves, the level of instruction will grow with him.'],

  locations: [
    { id: 'field', name: 'Jackets Field and The Barn', addr: '505 Batesville Road, Milton, GA 30004', phone: '678.297.0936', blurb: 'Two indoor training buildings and a 300 foot regulation baseball field. Home of Auterson Baseball and the tryout site for 8u through 15u.', hours: [['Monday to Friday', '3:00pm to 9:30pm'], ['Saturday', '9:00am to 5:00pm'], ['Sunday', '12:00pm to 5:00pm']], map: 'https://www.google.com/maps/search/?api=1&query=505+Batesville+Road+Milton+GA+30004' },
    { id: 'hive', name: 'The Hive', addr: '1865 Grassland Parkway, Alpharetta, GA 30004', phone: '678.297.0936', blurb: 'The Grasslands instruction facility. Batting cage rentals, memberships, Apex Velocity and lessons with the Grasslands instructors.', hours: [['Monday to Thursday', '2:00pm to 9:00pm'], ['Friday', '2:00pm to 8:00pm'], ['Saturday', '10:00am to 5:00pm'], ['Sunday', '11:00am to 5:00pm']], map: 'https://www.google.com/maps/search/?api=1&query=1865+Grassland+Parkway+Alpharetta+GA+30004' },
    { id: 'indoor', name: 'Auterson Indoor Facility', addr: '4945 Atlanta Highway, Alpharetta, GA 30004', note: 'Behind Ace Hardware', blurb: 'Home of the holiday break camps and the Catching Academy.', map: 'https://www.google.com/maps/search/?api=1&query=4945+Atlanta+Highway+Alpharetta+GA+30004' },
    { id: 'legion', name: 'Legion Field', addr: '201 Wills Road, Alpharetta, GA 30009', blurb: 'Tryout site for 16u and 17u.', map: 'https://www.google.com/maps/search/?api=1&query=201+Wills+Road+Alpharetta+GA+30009' }
  ],

  /* 2026-27 tryout page, proposed coaching assignments. [team name, coaches] */
  ages: [
    { age: '8u', try: '2026-06-20', time: '10:00am to 12:00pm', at: 'field', teams: [['Team 1', ['Rusty Green']], ['Team 2', ['Steven Covelo']], ['Team 3', ['CT Bulloch', 'Jacob Vargas']], ['Team 4', ['Drew Morgan']]] },
    { age: '9u', try: '2026-06-23', time: '5:00pm to 8:00pm', at: 'field', teams: [['Team 1', ['Brad Browning']], ['Team 2', ['Jim Komperda']], ['Team 3', ['Brad Pope']], ['Team 4', ['Kyle Palmer']]] },
    { age: '10u', try: '2026-06-17', time: '5:00pm to 7:00pm', at: 'field', teams: [['Team 1', ['Mitchell DeCouto']], ['Team 2', ['Brian Hall']], ['Team 3', ['David Angotti']], ['Team 4', ['Bryant Black']]] },
    { age: '11u', try: '2026-06-25', time: '5:00pm to 8:00pm', at: 'field', teams: [['Team 1', ['Dave Cramer']], ['Team 2', ['Joel Ramsey']], ['Team 3', ['JD Shea']], ['Team 4', ['Brad Weis']]] },
    { age: '12u', try: '2026-06-30', time: '5:00pm to 9:00pm', at: 'field', teams: [['Nationals', ['Danny Borrell']], ['American', ['Trevor Craport']], ['Gold', ['Isiah Gilliam']], ['Navy', ['Tim Norton']]] },
    { age: '13u', try: '2026-06-28', time: '10:00am to 2:00pm', at: 'field', teams: [['Nationals', ['Ryan Williams']], ['American', ['Brent Burgess']], ['Gold', ['Cody Rech']], ['Navy', ['Clark Adams']]] },
    { age: '14u', try: '2026-07-08', time: '5:00pm to 8:00pm', at: 'field', teams: [['Nationals', ['Brandon Bostick', 'Logan Borrell']], ['American', ['Trey Haygood', 'Matt Smith']]] },
    { age: '15u', try: '2026-07-12', time: '10:00am to 1:00pm', at: 'field', hs: 1, teams: [['Nationals', ['Matt Smith', 'Isiah Gilliam']], ['American', ['Trevor Craport', 'Tim Norton']], ['Gold', ['Cameron Agnew', 'Clark Adams']]] },
    { age: '16u', try: '2026-08-01', time: '9:00am to 12:00pm', at: 'legion', hs: 1, teams: [['Nationals', ['Ryan Williams', 'Trevor Craport']], ['American', ['Cody Rech', 'Shawn Oliver']], ['Gold', ['Brent Burgess', 'Brandon Bostick']], ['Navy', ['Jake Alba', 'Jake Walther']]] },
    { age: '17u', try: '2026-08-02', time: '9:00am to 12:00pm', at: 'legion', hs: 1, cancelled: 1, teams: [['Nationals', ['Danny Borrell', 'Jeff Auterson']]] }
  ],
  tryFees: [['Returning Jackets players', 50], ['Registration with online payment', 65], ['Walk up payment at tryouts', 75]],

  coaches: [
    { id: 'auterson', name: 'Jeff Auterson', title: 'Director of Baseball Instruction', photo: 1, tags: ['Senior instructor', 'Six years of pro ball'], bio: ['While playing professional baseball for six years, my career was full of successes and, the majority of the time, struggles. The mental part of the game is where I learned and benefited the most. Generally sports start with your heart and mind. First you have to believe that you can play this game. Without that, there is not going to be much progress.', 'Enabling a kid to find his skills is the first step in instructing him. Remember, this is a game of failure. When a child goes onto a baseball field it is the confident kid who looks to hit or catch that is successful.', 'Whatever the baseball fundamental you are attending to, you instruct them and teach them how to BELIEVE in their ability.'] },
    { id: 'edmondson', name: 'Brian Edmondson', title: 'Assistant Director of Baseball Instruction', photo: 1, tags: ['Senior instructor', 'Pitching'], bio: ['After nearly 25 years of competing as a baseball player, I have had many successes and many failures. I have always believed that if you have the courage to put on the uniform and compete, you also have what it takes to win.', 'Through practice, with attention to detail and a quality effort level, players can develop their skills to approach the game with confidence.'] },
    { id: 'king', name: 'Richard King', title: 'Auterson Baseball Instructor', photo: 1, tags: ['Senior instructor'], bio: ['The love of the game is shared by many while the eagerness to excel is held by few. Whether teaching the basics or high level situational execution I believe in engaging, connecting, and challenging to create a bond of trust and assurance.'] },
    { id: 'borrell', name: 'Danny Borrell', title: 'Auterson Baseball Instructor', tags: ['Grasslands instructor', 'Apex Velocity', 'Pitch Design'], facts: ['Two time All American as a two way player at Wake Forest. Two ACC titles in three years.', 'Drafted in the 2nd round by the New York Yankees as a pitcher in 2000. Yankees organization pitcher of the year in 2002.', 'Played 9 years professionally: 7 with the Yankees, 2 with the A\'s.', 'Yankees minor league pitching coach for 6 years, then Pitching Coordinator for 5. More than 40 pitchers made their Major League debut in that time.', 'Pitching Coach for Georgia Tech from 2020 to 2023. 5 draft picks in 3 years.'], bio: ['The smallest detail is the most important. How we do one thing is how we do everything.'] },
    { id: 'bootcheck', name: 'Chris Bootcheck', title: 'Auterson Baseball Instructor', tags: ['Grasslands instructor', 'Apex Pitching'], facts: ['Pitched in seven Major League seasons from 2003 to 2013, primarily with the Los Angeles Angels.', 'First round pick of the Angels in the 2000 MLB Draft out of Auburn.', 'All Southeastern Conference and All America honors at Auburn in 2000. Holds Auburn\'s single game strikeout record (16).', 'Also pitched for the Pirates, Rays, Tigers and Yankees. A 15 season professional career with stops in Japan and Korea.', 'Division 1 coaching experience at Georgia State and worked with the pitchers at Georgia Gwinnett College.'], bio: [] },
    { id: 'gilliam', name: 'Isiah Gilliam', title: 'Auterson Baseball Instructor', tags: ['Grasslands instructor'], facts: ['Parkview High School (GA). Perfect Game All American, 2015 grad class.', 'Drafted in the 20th round by the New York Yankees in 2015 out of Chipola College.', 'Reached Triple A. Two time minor league All Star and two minor league championships.', 'Seattle Mariners Organizational Player of the Year in 2023: 25 home runs and 25 stolen bases.', '140 career home runs, 120 career stolen bases, career .820 OPS.'], bio: [] },
    { id: 'norton', name: 'Tim Norton', title: 'Auterson Baseball Instructor', tags: ['Grasslands instructor', 'Apex Velocity'], facts: ['Professional pitcher in the New York Yankees system, 2006 to 2011, reaching Double A Trenton.', 'University of Connecticut pitcher, 2003 to 2006. Two time captain.', 'Experienced with Rapsodo, Yakkertech, TrackMan and Edgertronic cameras.'], bio: [] },
    { id: 'craport', name: 'Trevor Craport', title: 'Auterson Baseball Instructor', tags: ['Grasslands instructor', 'Catching Academy'], facts: ['Georgia Tech, 2015 to 2017.', 'Baltimore Orioles 11th round draft pick. In the Orioles system 2017 to 2020.', 'Florence Y\'alls, 2020 to 2021.'], bio: ['Baseball is a game of failure, so getting your body in the best position to attack and make the aggressive mistake is the way I played and want the kids I work with to play as well.'] },
    { id: 'rech', name: 'Cody Rech', title: 'Auterson Baseball Instructor', tags: ['Senior instructor', 'Jackets alumnus', 'Catching Academy'], bio: ['I was blessed to be able to play at the Division 1 level as a catcher at Western Carolina University. I spent my travel ball years growing up and playing in the Jackets organization, and am so blessed to give back to the program that gave me everything I ever dreamed of.', 'My coaching approach is laid back and encouraging while getting max effort out of every player.'] },
    { id: 'smith', name: 'Matt Smith', title: 'Auterson Baseball Instructor', tags: ['Senior instructor'], bio: ['I believe in instilling a sense of self confidence and belief in each player no matter the age or ability level. When a young man feels their coach believes in them and trusts them, that player will run through a wall for you.'] },
    { id: 'burgess', name: 'Brent Burgess', title: 'Auterson Baseball Instructor', tags: ['Senior instructor'], bio: [] },
    { id: 'williams', name: 'Ryan Williams', title: 'Auterson Baseball Instructor', bio: ['One of my primary objectives through individual lessons and the teams that I lead is to build a belief system, encouraging players to stay focused on their long term goals and not allowing minor imperfections on the field to get in the way.'] },
    { id: 'jeffrey', name: 'Brian Jeffrey', title: 'Auterson Baseball Instructor', tags: ['Catching Academy', '25+ years coaching catchers'], bio: ['In order for a baseball player to be successful, they must focus on having a positive attitude, relentless effort, and unmatched discipline. There is no such thing as selective excellence.'] },
    { id: 'oliver', name: 'Shawn Oliver', title: 'Auterson Baseball Instructor', bio: ['Practice should be harder than the competition, that is how we grow as athletes. My favorite thing is asking an athlete "WHY". If they can understand the why of a play, that tells me they are locked in.'] },
    { id: 'bostick', name: 'Brandon Bostick', title: 'Auterson Baseball Instructor', bio: ['As a coach I want to not only teach leadership, but I want to teach athletes to be humble, confident, and to be blessed to be able to play this amazing sport. No one is perfect when it comes to this sport. Setbacks happen. It is all about how you persevere and overcome.'] },
    { id: 'gilbreth', name: 'Dusty Gilbreth', title: 'Auterson Baseball Instructor', photo: 1, tags: ['Certified personal trainer'], bio: ['The parallels between the game of baseball and the game of life cannot be ignored. I enjoy getting the most out of my players on a mental and physical level.'] },
    { id: 'wildes', name: 'Alan Wildes', title: 'Auterson Baseball Instructor', photo: 1, bio: ['I coach baseball so I can share that passion and love with the boys who play. The game teaches you so much more than patience. It teaches discipline, self control and how to be a good teammate.'] },
    { id: 'haygood', name: 'Trey Haygood', title: 'Auterson Baseball Instructor', bio: [] },
    { id: 'adams', name: 'Clark Adams', title: 'Auterson Baseball Instructor', bio: [] },
    { id: 'hunter', name: 'Cedric Hunter', title: 'Auterson Baseball Instructor', bio: [] },
    { id: 'holbrook', name: 'Nick Holbrook', title: 'Auterson Baseball Instructor', bio: [] },
    { id: 'kristofak', name: 'Zac Kristofak', title: 'Auterson Baseball Instructor', bio: [] },
    { id: 'gleeson', name: 'Holly Gleeson', title: 'Auterson Baseball Instructor', tags: ['Lady Jackets softball'], bio: ['As a coach I hope to instill not only the love of the game, but also the knowledge, the skills to succeed, and the important life lessons.'] },
    { id: 'stefl', name: 'Olivia Stefl', title: 'Auterson Baseball Instructor', photo: 1, tags: ['Lady Jackets softball'], bio: ['Softball provided me an opportunity to play competitively throughout high school, travel, and four years of college. I was blessed to have many wonderful coaches pour knowledge, passion, and encouragement into me over the years, and I wish to do the same for my players.'] }
  ],

  /* Club post, Jan 23 2016 (commitments) and Jun 20 2017 (MLB draft). photo = club's own player photo on those posts. */
  alumni: [
    { name: 'DL Hall', draft: '1st round, No. 21 overall', org: 'Baltimore Orioles', year: 2017 },
    { name: 'Jacob Heatherly', college: 'Alabama', draft: '3rd round', org: 'Cincinnati Reds', year: 2017 },
    { name: 'Jason Rooks', photo: 'rooks', college: 'Georgia Tech', draft: '35th round', org: 'Atlanta Braves', year: 2017 },
    { name: 'Tanner Burns', photo: 'burns', college: 'Alabama', draft: '37th round', org: 'New York Yankees', year: 2017 },
    { name: 'Weston Bizzle', photo: 'bizzle', college: 'Vanderbilt' },
    { name: 'Austin Weiermiller', photo: 'weiermiller', college: 'Stanford' },
    { name: 'Kale Ledford', photo: 'ledford', college: 'Georgia Tech' },
    { name: 'Will Lumpkin', photo: 'lumpkin', college: 'Alabama' },
    { name: 'Blake James', photo: 'james', college: 'LaSalle' },
    { name: 'Erikson Lanning', college: 'Texas Tech' },
    { name: 'Owen Lovell', college: 'Alabama' },
    { name: 'Nick Spear', college: 'Mercer' },
    { name: 'Andrew Cash', college: 'South Alabama' },
    { name: 'Will Herman', college: 'Appalachian State' },
    { name: 'Brett Hawkins', college: 'USC Upstate' },
    { name: 'Johnathan Meuse', college: 'Chattahoochee Valley' }
  ],

  lessonPrices: {
    standard: { label: 'Instructor', '30': { 1: 47, 5: 218, 10: 415 }, '60': { 1: 83, 5: 394, 10: 745 } },
    senior: { label: 'Senior instructor', '30': { 1: 52, 5: 250, 10: 480 }, '60': { 1: 97, 5: 475, 10: 930 } },
    grass: { label: 'Grasslands instructor', '30': { 1: 62, 4: 220 }, '60': { 1: 103, 4: 380 } },
    pitch: { label: 'Pitch Design with Danny Borrell', '60': { 1: 125, 4: 460, 8: 840 } }
  },
  lessonStaff: {
    standard: ['First available', 'Brian Jeffrey', 'Dusty Gilbreth', 'Alan Wildes', 'Ryan Williams', 'Shawn Oliver', 'Trey Haygood', 'Clark Adams', 'Brandon Bostick', 'Cedric Hunter', 'Nick Holbrook', 'Zac Kristofak'],
    senior: ['First available', 'Jeff Auterson', 'Brian Edmondson', 'Richard King', 'Brent Burgess', 'Cody Rech', 'Matt Smith'],
    grass: ['First available', 'Chris Bootcheck', 'Danny Borrell', 'Trevor Craport', 'Kellin Deglin', 'Isiah Gilliam', 'Tim Norton'],
    pitch: ['Danny Borrell']
  },
  pitchDesign: {
    classes: ['Education on pitch metrics, gather data via Rapsodo in a bullpen session', 'Development plan to maximize your pitch package, bullpen session', 'Add or subtract pitches, bullpen session', 'Putting the new pitch package into play with a simulated bullpen session'],
    get: ['Personalized Rapsodo account to keep track of your development plan', 'Detailed handouts of the pitch movement profile for each pitch', 'Detailed development plan to maximize each pitch type', 'Delivery techniques to ensure proper pitch movement profiles', 'How your pitch package plays at the Major League level']
  },
  apex: { parts: ['Full body range of motion and mobility', 'Lower half strength and stability', 'Arm care, health and durability', 'Core and conditioning', 'Power, rotation, explosion', 'Throwing drills and progressions that tap into the kinematic sequence'] },

  campGroups: ['7u / 8u', '9u / 10u', '11u / 12u', '13u', '14u to 17u'],
  campPlans: [
    { id: 'ny', name: '2027 New Years Break 3 Day Camp', when: 'Mon to Wed, December 28, 29, 30, 2026', time: '9:00am to 1:00pm', where: 'Auterson Indoor Facility, 4945 Atlanta Highway, Alpharetta', price: 195, groups: [0, 1, 2, 3], only: '7u to 13u', note: 'Camp groups: 7u/8u, 9u/10u, 11u/13u' },
    { id: 'catch', name: 'Catching Academy, seven week program', when: 'Current academy runs November 3 to January 3', time: ['6:00pm to 7:30pm Tue or Thu, 11:00am to 12:30pm Sun (8u to 12u)', '6:00pm to 7:30pm Tue or Thu, 11:00am to 12:30pm Sun (8u to 12u)', '6:00pm to 7:30pm Tue or Thu, 11:00am to 12:30pm Sun (8u to 12u)', '7:30pm to 9:00pm Tue or Thu, 12:30pm to 2:00pm Sun (13u to 17u)', '7:30pm to 9:00pm Tue or Thu, 12:30pm to 2:00pm Sun (13u to 17u)'], where: 'Auterson Indoor Facility, 4945 Atlanta Highway, Alpharetta', price: 500, groups: [0, 1, 2, 3, 4], days: ['Tuesdays', 'Thursdays', 'Sundays'], led: 'Brian Jeffrey, Trevor Craport and Cody Rech', note: 'Holds your spot in the next academy at the fall 2026 price' },
    { id: 'apex', name: 'Apex Velocity Course', when: 'Began Monday, November 2, 2026', time: ['', 'Mon to Thu 6:00pm to 7:00pm, Sat 10:00am to 11:00am (9U to 12U)', 'Mon to Thu 6:00pm to 7:00pm, Sat 10:00am to 11:00am (9U to 12U)', 'Mon to Thu 8:00pm to 9:00pm, Sat 11:00am to 12:00pm (13U+)', 'Mon to Thu 8:00pm to 9:00pm, Sat 11:00am to 12:00pm (13U+)'], where: 'The Hive, 1865 Grassland Parkway, Alpharetta', price: 285, groups: [1, 2, 3, 4], only: '9U and up', led: 'Danny Borrell, Tim Norton and Isiah Gilliam' }
  ],
  campPast: [['2026 Christmas Break 3 Day Camp', 'December 21 to 23, 2026', 'Auterson Indoor Facility, Alpharetta', '$195'], ['2026 Thanksgiving Break 3 Day Camp', 'November 23 to 25, 2026', 'The Barn and Jackets Field, Milton', '$195']],
  campBring: ['Bring your own lunch. Drinks and fruit are provided.', 'Bring your bat, glove, baseball pants and warm clothes if needed.', 'Players at all skill levels are challenged each day with specific skill instruction and drill work during stations.', 'An experienced player may move up an age group.'],

  /* Real dated items from the club's pages. */
  calendar: [
    { d: '2026-11-02', t: 'Apex Velocity Course begins', w: 'The Hive, Alpharetta', k: 'Training', href: 'camps.html' },
    { d: '2026-11-03', t: 'Catching Academy begins (7 weeks)', w: 'Auterson Indoor Facility, Alpharetta', k: 'Training', href: 'camps.html' },
    { d: '2026-11-23', t: 'Thanksgiving Break 3 Day Camp', w: 'The Barn and Jackets Field, Milton', k: 'Camp', href: 'camps.html' },
    { d: '2026-12-21', t: 'Christmas Break 3 Day Camp', w: 'Auterson Indoor Facility, Alpharetta', k: 'Camp', href: 'camps.html' },
    { d: '2026-12-28', t: 'New Years Break 3 Day Camp', w: 'Auterson Indoor Facility, Alpharetta', k: 'Camp', href: 'camps.html' },
    { d: '2027-01-03', t: 'Catching Academy final session', w: 'Auterson Indoor Facility, Alpharetta', k: 'Training', href: 'camps.html' }
  ],
  sampleGames: [['2027-03-06', 'Opening weekend tournament', 'Jackets Field, Milton'], ['2027-03-20', 'Weekend tournament', 'Alpharetta'], ['2027-04-10', 'Weekend tournament', 'Cumming'], ['2027-04-24', 'Weekend tournament', 'Jackets Field, Milton']],

  news: [
    { d: '2026-11-28', t: '2027 New Years Break 3 Day Camp', s: 'December 28 to 30, 2026 at 4945 Atlanta Highway, Alpharetta. 9:00am to 1:00pm, ages 7u through 13u, $195.', img: 'img/flyers/camp_newyears.webp', href: 'camps.html', cta: 'Sign up' },
    { d: '2026-11-28', t: '2026 Christmas Break 3 Day Camp', s: 'December 21 to 23 at 4945 Atlanta Highway, Alpharetta.', img: 'img/flyers/camp_christmas.webp', href: 'camps.html', cta: 'Camps' },
    { d: '2026-05-04', t: '2026-27 Georgia Jackets tryouts for 8u through 17u', s: 'Dates, fields and proposed coaching assignments for every age group.', href: 'tryouts.html', cta: 'Tryouts' },
    { d: '2025-12-10', t: 'Sign up now for winter and spring lessons', s: 'Instruction for all levels: college, high school, travel, all star and recreational. Space is limited.', img: 'img/flyers/lessons.webp', href: 'lessons.html', cta: 'Lessons' },
    { d: '2021-10-08', t: 'Georgia Jackets: Changing the Game', s: 'Blast and Rapsodo technology is now part of how Jackets players train.', href: 'lessons.html', cta: 'Training' },
    { d: '2019-09-10', t: 'GA Jackets: Beyond Baseball', s: 'A TV documentary on the Georgia Jackets travel baseball program.', img: 'img/photos/v_gj2.webp' },
    { d: '2017-06-20', t: 'Georgia Jackets in the MLB First Year Player Draft', s: 'DL Hall, Jacob Heatherly, Jason Rooks and Tanner Burns were selected in the 2017 draft.', img: 'img/flyers/drafted.webp', href: 'alumni.html', cta: 'Alumni' },
    { d: '2016-11-10', t: 'Georgia Jackets visit the University of Mississippi', s: 'The Jackets visited the Ole Miss campus and worked out for the coaching staff.', img: 'img/photos/om_08.webp', href: 'photos.html', cta: 'Photos' },
    { d: '2016-10-17', t: 'Georgia Jackets visit Georgia Tech, Georgia Southern and UGA', s: 'The Jackets visited several college campuses and worked out for the college coaching staffs.', img: 'img/photos/gt_2915.webp', href: 'photos.html', cta: 'Photos' },
    { d: '2016-01-23', t: 'Georgia Jackets college commitments', s: 'Fifteen Jackets announced with college scholarships, from Vanderbilt and Stanford to Georgia Tech and Alabama.', img: 'img/flyers/commits.webp', href: 'alumni.html', cta: 'Alumni' }
  ],

  /* [file, w, h, caption] */
  gallery: {
    'College visit days, 2016': [['gt_2896', 800, 530, 'Jackets at Georgia Tech'], ['gt_2915', 800, 536, 'Georgia Tech, September 25, 2016'], ['om_08', 700, 463, 'The scoreboard at Ole Miss'], ['om_20', 700, 463, 'Ole Miss, November 2016'], ['gt_2893', 800, 456, 'Georgia Tech'], ['om_12', 700, 463, 'Ole Miss'], ['uga_6', 960, 720, 'University of Georgia, October 2, 2016'], ['gt_2874', 800, 530, 'In the dugout at Georgia Tech'], ['om_18', 700, 510, 'Ole Miss'], ['gt_2843', 800, 448, 'Georgia Tech indoor facility'], ['gs_1', 800, 600, 'Georgia Southern, October 1, 2016'], ['om_24', 700, 463, 'Ole Miss'], ['gt_2821', 800, 492, 'Georgia Tech indoor facility'], ['om_19', 700, 463, 'Ole Miss'], ['uga_1', 920, 690, 'University of Georgia'], ['gt_2914', 800, 530, 'Georgia Tech']],
    'Jackets Field': [['jf_0980', 912, 684, 'Welcome to Jackets Field'], ['jf_153', 803, 602, 'Jackets Field, Milton'], ['jf_142', 803, 602, 'Jackets Field'], ['jf_147', 803, 602, 'Jackets Field'], ['jf_150', 803, 602, 'Jackets Field'], ['v_flyover', 1385, 779, 'Jackets Field from above'], ['jf_138', 803, 602, 'Jackets Field'], ['jf_155', 803, 602, 'Jackets Field']],
    'The Barn': [['gb_0129', 819, 614, 'Green Barn'], ['gb_777', 912, 684, 'Green Barn cages'], ['gb_780', 912, 684, 'Green Barn'], ['rb_0065', 795, 596, 'Red Barn'], ['gb_786', 912, 684, 'Green Barn'], ['rb_1133', 795, 596, 'Red Barn'], ['gb_781', 912, 684, 'Green Barn lounge'], ['rb_0061', 795, 596, 'Red Barn']],
    'Around the program': [['v_gj2', 1180, 605, 'Georgia Jackets'], ['fb/catchers-camp-home-field', 982, 478, 'Catchers camp at the home field, December 2020'], ['fb/program-gathering-on-field', 490, 494, 'Players gathered on the infield, posted September 2022'], ['v_sojourn', 794, 444, 'Your Pitch Foundation Sojourn Adventure Day, February 2021'], ['v_indoor', 794, 444, 'Indoor practice'], ['cp_2010', 520, 358, 'Spring Break Camp, 2010']]
  }
};
