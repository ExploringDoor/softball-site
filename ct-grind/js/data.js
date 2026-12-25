/* CT Grind sample site: all content. Read from the club's own pages on Dec 24, 2026. The source sits beside each block. */
window.GRIND = {

  /* https://www.ctgrind.com/ (footer), /facility, /contact-us, /lessons, /rentals */
  club: {
    name: 'CT Grind Baseball',
    street: '401 Boston Post Road',
    town: 'Orange, CT 06477',
    phone: '203-553-9188',
    email: 'info@ctgrind.com',
    pitchEmail: 'armbarnpitching@ctgrind.com',
    fb: 'https://www.facebook.com/thegrindtraining',
    ig: 'https://www.instagram.com/grindbaseballct/',
    map: 'https://www.google.com/maps/search/?api=1&query=401+Boston+Post+Road+Orange+CT+06477'
  },

  /* Winter 2026/27 programs.
     jrhit, elhit, field, catch: https://www.ctgrind.com/grind-athlete-program
     sathit, satfield:           https://www.ctgrind.com/grind-foundations
     jrarmw, jrarms, elarm:      the club's Arm Barn page
     adv:                        https://www.ctgrind.com/advanced-pitching-development
     Days: 1 = Monday ... 6 = Saturday, 0 = no fixed day. price null = the club posts no price on its site. */
  programs: [
    { id: 'jrhit', name: 'Junior Hitting Lab', type: 'Hitting', min: 8, max: 10, ages: '8U to 10U', days: [1, 3], time: '6:00', end: '7:00 PM', price: null, per: 'session',
      sessions: [['2026-11-30', '2026-12-23'], ['2027-01-04', '2027-01-27'], ['2027-02-01', '2027-02-24']],
      text: 'Swing efficiency, pitch recognition and power through better movement. Small groups, more reps, more coaches per player.', grind: true },
    { id: 'elhit', name: 'Elite Hitting Lab', type: 'Hitting', min: 11, max: 13, ages: '11U to 13U', days: [2, 4], time: '6:00', end: '7:00 PM', price: null, per: 'session',
      sessions: [['2026-12-01', '2026-12-24'], ['2027-01-05', '2027-01-28'], ['2027-02-02', '2027-02-25']],
      text: 'The same lab for older hitters: swing efficiency, pitch recognition and power through proper movement patterns, in a small group.', grind: true },
    { id: 'field', name: 'Fielding Clinic with John Ascenzia', short: 'Fielding Clinic', type: 'Fielding', min: 8, max: 18, ages: 'Ask us about ages and price', days: [3], time: '5:00', end: '6:00 PM', price: null, per: 'session',
      sessions: [['2026-12-02', '2026-12-23'], ['2027-01-06', '2027-01-27'], ['2027-02-03', '2027-02-24']],
      text: 'Footwork, glove work, throwing accuracy and where to stand, taught by a college Gold Glove shortstop.', coach: 'ascenzia', grind: true },
    { id: 'catch', name: 'Catching Academy with Patrick Winkel', short: 'Catching Academy', type: 'Catching', min: 8, max: 18, ages: 'Ask us about ages and price', days: [2], time: '7:00', end: '8:00 PM', price: null, per: 'session',
      sessions: [['2026-12-01', '2026-12-22'], ['2027-01-05', '2027-01-26'], ['2027-02-02', '2027-02-23']],
      text: 'Blocking, receiving and footwork in a small group, led by a catcher the Twins drafted in 2021.', coach: 'winkel', grind: true },
    { id: 'sathit', name: 'Saturday Hitting Clinic', type: 'Hitting', min: 6, max: 12, ages: '6U to 12U', days: [6], time: '12:00', end: '1:00 PM', price: 240, per: 'session',
      sessions: [['2026-11-21', '2027-01-09'], ['2027-01-16', '2027-03-06']],
      text: 'Stance, swing mechanics and steady contact. Rhythm, balance and confidence at the plate. Built for Little League and younger players.', open: true },
    { id: 'satfield', name: 'Saturday Fielding Clinic', type: 'Fielding', min: 6, max: 12, ages: '6U to 12U', days: [6], time: '1:00', end: '2:00 PM', price: 240, per: 'session',
      sessions: [['2026-11-21', '2027-01-09'], ['2027-01-16', '2027-03-06']],
      text: 'Footwork, glove work, throwing accuracy and knowing where the play is before the ball gets there.', open: true },
    { id: 'jrarmw', name: 'Junior Arm Barn', type: 'Pitching', min: 11, max: 12, ages: '11U and 12U', days: [3], time: '6:00', end: '7:00 PM', price: 225, per: '4 weeks', next: 'Session 3 dates to be posted',
      sessions: [['2026-12-09', '2027-01-02']],
      text: 'Arm strength, accuracy, mechanics and arm care for young throwers, at a pace that fits their age.' },
    { id: 'jrarms', name: 'Junior Arm Barn', type: 'Pitching', min: 8, max: 10, ages: '8U to 10U', days: [6], time: '1:00', end: '2:00 PM', price: 225, per: '4 weeks', next: 'Session 3 dates to be posted',
      sessions: [['2026-12-09', '2027-01-02']],
      text: 'Arm strength, accuracy, mechanics and arm care for young throwers, at a pace that fits their age.' },
    { id: 'elarm', name: 'Elite Arm Barn', type: 'Pitching', min: 13, max: 18, ages: '13 and up', days: [0], when: '1, 2 or 3 days a week', price: null, per: '16 weeks',
      sessions: [['2026-11-16', '2027-03-07']],
      text: 'A 16 week pitching and throwing program in a small group: mechanics, command, grips, velocity, arm care and a TrackMan analysis.' },
    { id: 'adv', name: 'Advanced Pitching Development', short: 'Advanced Pitching', type: 'Pitching', min: 14, max: 18, ages: 'High school and college', days: [0], when: 'November to February', price: null, per: 'program', join: 'Email Jimmy about joining',
      sessions: [], text: 'A 16 week winter program: one pitcher, one coach. Starts with a full TrackMan and Edgertronic slow motion analysis, then a plan built for that arm.', coach: 'robbins' }
  ],

  /* https://www.ctgrind.com/lessons */
  lessons: [
    { id: 'solo30', name: 'One player', len: '30 minutes', price: 75, n: 1 },
    { id: 'solo55', name: 'One player', len: '55 minutes', price: 120, n: 1 },
    { id: 'two', name: 'Two players', len: '55 minutes', price: 150, n: 2 },
    { id: 'three', name: 'Three players', len: '55 minutes', price: 170, n: 3 },
    { id: 'four', name: 'Four players', len: '55 minutes', price: 180, n: 4 },
    { id: 'pack5', name: 'Package of 5', len: 'Private lessons', price: 550, pack: 5 },
    { id: 'pack10', name: 'Package of 10', len: 'Private lessons', price: 1000, pack: 10 }
  ],
  /* https://www.ctgrind.com/lesson-policies */
  policies: [
    ['Changing your mind', 'Cancel at least 12 hours before the lesson. Inside 12 hours the lesson is charged to your card or package.'],
    ['Paying', 'Lessons, packages and training sessions are paid in full when you book. Payments are not refunded.'],
    ['Using a package', 'Use every lesson within one year of buying it. Unused lessons expire.'],
    ['Who it is for', 'A lesson belongs to the player who booked it. It cannot be passed to a teammate, a sibling or a friend, or traded for another service.']
  ],
  /* https://www.ctgrind.com/rentals */
  cage: { half: 50, hour: 75 },

  /* https://www.ctgrind.com/instructors, except where noted */
  staff: [
    { id: 'moras', name: 'Michael Moras', role: 'Owner and Head Instructor', img: 'moras', head: true, teach: [], pro: 'New York Mets, 20th round, 2008',
      line: 'Drafted by the Mets, five seasons in pro ball. Born and raised in Orange.',
      bio: ['Michael owns and runs the Grind. The New York Mets took him in the 20th round of the 2008 draft and he played professionally for five seasons.', 'He was the four year starting catcher at the University of New Haven, All Conference and All Region all four years and an All American as a junior. He once hit three home runs in a game, two of them grand slams, to tie a Division II record, and he drove in 70 runs in 46 games to break the school season record.', 'He grew up in Orange, played in Orange Little League and was an all state player as a senior at Amity Regional High School.'] },
    { id: 'ascenzia', name: 'John Ascenzia', role: 'Director of Baseball Operations', img: 'ascenzia', teach: ['Hitting', 'Fielding'], pro: 'Frontier League, 2 seasons',
      line: 'Rawlings/ABCA Gold Glove shortstop at the University of Bridgeport.',
      bio: ['John is from West Haven and was a three year All SCC starter at West Haven High School, leading the Blue Devils to the 2009 CIAC Class LL championship.', 'At the University of Bridgeport he started for four years and was captain for three. He won the Rawlings/ABCA Gold Glove as the best defensive shortstop in college baseball, and made All Region and All Conference twice.', 'He turned pro in 2016 and played two seasons in the Frontier League with the River City Rascals and the Florence Freedom. At the Grind he specializes in fielding and hitting.'] },
    { id: 'antonini', name: 'Mike Antonini', role: 'Director of Pitching and Head Instructor', img: 'antonini', teach: ['Pitching'], pro: 'Mets, Dodgers and Angels organizations',
      line: 'Runs the Arm Barn. Drafted twice, national champion in college.',
      bio: ['Mike is from Delaware County, Pennsylvania. He leads the development of our pitchers and oversees the Arm Barn.', 'He won a national championship at Gloucester County College, went on to Georgia College, and was drafted twice, by the Phillies in 2006 and the Mets in 2007. He spent four years in the Mets system, was called up by the Dodgers in 2012 and signed with the Angels in 2015. He also played in Mexico, Puerto Rico, the Dominican Republic and Venezuela.', 'He has coached at Notre Dame West Haven and North Haven High School.'] },
    { id: 'robbins', name: 'Jimmy Robbins', role: 'Director of Pitching Technology and Data', img: 'robbins', teach: ['Pitching'], pro: 'Blue Jays and Rangers organizations',
      line: 'Six years pitching in pro ball. Runs Advanced Pitching Development.',
      bio: ['Jimmy pitched for six years in the Toronto Blue Jays and Texas Rangers organizations, and has trained college and professional athletes at a baseball development facility in Atlanta, Georgia.', 'He is fluent in TrackMan and Edgertronic cameras, and turns what they show into clear instructions a pitcher can use.'] },
    /* PJ Higgins: the club's Facebook post, Nov 5, 2026 */
    { id: 'higgins', name: 'PJ Higgins', role: 'Hitting and catching lessons', card: ['CUBS', '2021', 'MLB DEBUT'], teach: ['Hitting', 'Catching'], pro: 'Chicago Cubs, MLB debut 2021', days: ['Tuesday', 'Wednesday', 'Thursday'],
      line: 'Big league catcher, here for the offseason. Tuesday, Wednesday and Thursday.',
      bio: ['PJ joined the Grind for the offseason in November 2026. He is from Lyman Hall High School in Wallingford and played at Old Dominion.', 'The Cubs drafted him in the 12th round in 2015. He made his major league debut with the Cubs in 2021 and also played for the Reds.', 'He gives private hitting and catching lessons on Tuesdays, Wednesdays and Thursdays. Email info@ctgrind.com with the player\'s name, age, and whether it is hitting, catching or both.'] },
    /* Patrick Winkel: https://www.ctgrind.com/grind-athlete-program and the club's Facebook post, Aug 27, 2026 */
    { id: 'winkel', name: 'Patrick Winkel', role: 'Leads the Catching Academy', card: ['TWINS', '2021', '9TH ROUND'], teach: ['Hitting', 'Catching'], pro: 'Minnesota Twins, 9th round, 2021',
      line: 'From Orange, by way of Amity and UConn. Reached Triple A.',
      bio: ['Patrick is from Orange and went to Amity Regional High School. After UConn the Minnesota Twins drafted him in the 9th round in 2021, and he reached Triple A.', 'He leads the Tuesday night Catching Academy and gives private hitting and catching lessons this fall and winter.'] },
    { id: 'fitton', name: 'Matt Fitton', role: 'Head Instructor', img: 'fitton', head: true, teach: [], pro: 'Newark Bears, 2 seasons',
      line: 'Left handed pitcher, Division I at Sacred Heart, two pro seasons.',
      bio: ['Matt is from Lebanon and started for four years at Lyman Memorial High School, where he was All State as a junior and a senior.', 'He played four years of Division I baseball at Sacred Heart. In his senior year they won the Northeast Conference and played in the NCAA regional at Clemson.', 'He pitched two professional seasons, 2011 and 2012, with the Newark Bears of the Can-Am League.'] },
    { id: 'walker', name: 'Garrett Walker', role: 'Instructor, baseball and softball', img: 'walker', teach: ['Hitting'],
      line: 'Head coach at Foran High School. Hitting, baseball and softball.',
      bio: ['Garrett is from Milford and is the head coach at Foran High School. He played college baseball at CCSU.', 'He works with college and high school softball players as well as high level baseball prospects, and he specializes in hitting.'] },
    { id: 'babuschak', name: 'Jake Babuschak', role: 'Pitching Coach', img: 'babuschak', teach: ['Pitching'],
      line: 'Four years pitching at Sacred Heart, and team captain.',
      bio: ['Jake pitched for four years at Sacred Heart University, was team captain and helped win a conference championship before graduating in 2024. He is from Jobstown, New Jersey, and also played in the field at Northern Burlington High School.', 'After playing he went back to Sacred Heart as an assistant coach, and started at the Grind in 2024.'] },
    { id: 'gordon', name: 'Nick Gordon', role: 'Catching Instructor and Head Coach', img: 'gordon', teach: ['Catching', 'Fielding', 'Hitting'],
      line: 'Over ten years coaching youth and high school players.',
      bio: ['Nick is from Stratford and graduated from Bunnell High School in 2013. He played three years at Loyola University Maryland, was on the Greyhounds team that won the 2016 NCBA District II title, and has a degree in mechanical engineering.', 'He has coached youth and high school players for more than ten years, and works on catching, infield and hitting.'] }
  ],

  /* The club's Facebook post, Dec 16, 2026: "Congrats to our guys that signed" */
  signed: [
    ['Ryan Leonzi', 'University of Rhode Island'], ['Cole Landgraf', 'George Washington University'], ['Daniel DeLibro', 'Fordham University'], ['John Michael Johnson', 'Bryant University'],
    ['Jason Hockenberry', 'Springfield College'], ['Joey Duguay', 'Springfield College'], ['Ty Kingston', 'UConn Avery Point'], ['Gabe Steiner', 'UConn Avery Point'],
    ['Henry Keil', 'Western New England University'], ['Anthony Moura', 'Endicott College'], ['Ethan Villacis', 'Union College'], ['Jack Henry Palazzo', 'Salve Regina University'],
    ['Logan Michaels', 'University of Saint Joseph'], ['Colin Murray', 'University of Massachusetts Boston'], ['Matthew Suchy', 'Trinity College'], ['Evan Frosolone', 'Mitchell College'], ['Charlie Napoleone', 'Nichols College']
  ],
  /* School colors for the signing cards, from each school's Wikipedia entry (Saint Joseph and UMass Boston from teamcolorcodes.com, UConn from brand.uconn.edu) */
  schools: {
    'University of Rhode Island': ['#75B2DD', '#002147'], 'George Washington University': ['#033C5A', '#AA9868'], 'Fordham University': ['#900028', '#FFFFFF'], 'Bryant University': ['#B09863', '#231F20'],
    'Springfield College': ['#862633', '#FFFFFF'], 'UConn Avery Point': ['#000E2F', '#FFFFFF'], 'Western New England University': ['#003082', '#E6B012'], 'Endicott College': ['#00325D', '#007C57'],
    'Union College': ['#762334', '#636569'], 'Salve Regina University': ['#002855', '#FFFFFF'], 'University of Saint Joseph': ['#0E2B58', '#FCD006'], 'University of Massachusetts Boston': ['#516FBF', '#231F20'],
    'Trinity College': ['#1E388C', '#FFC424'], 'Mitchell College': ['#ED1C24', '#231F20'], 'Nichols College': ['#006E5C', '#231F20']
  },
  /* The Arm Barn's 90 MPH Club, as the club lists it. College and pro names only. */
  velo: [
    [96, 'Ricky DeVito', 'Rangers organization, 2024'], [93, 'Thomas Galusha', 'UConn'], [93, 'Gianni Gambardella', 'UMaine'], [93, 'Shaun Flannery', 'UConn'],
    [92, 'Ty Davis', 'Bryant'], [92, 'Trey Deitelbaum', 'Bryant'], [91, 'Connor Johnston', 'Rhode Island'], [91, 'Cole Landgraf', 'George Washington'],
    [90, 'Nick Hunkele', 'Merrimack'], [90, 'Meyer Stransky', 'Gettysburg'], [90, 'Nicolas Scillia', 'Rhode Island'], [90, 'Cole O\'Connell', 'Southern Connecticut'], [90, 'JM Johnson', 'Bryant']
  ],
  /* https://www.ctgrind.com/about-grind, "over the past 5 years our CT Grind players have committed to the following schools" (wordmarks and file names) */
  colleges: ['Bates', 'Boston College', 'Bryant', 'Central Connecticut', 'East Carolina', 'Endicott', 'Fairfield', 'Fordham', 'Rhode Island', 'St. John\'s', 'UConn', 'UMass'],
  /* https://www.ctgrind.com/grindsocial (AJ Soldra caption) and his MiLB.com player page */
  pros: [
    ['AJ Soldra', 'Dodgers organization', 'Grew up in the Grind program, played at Seton Hall, and was drafted by the Dodgers.']
  ],

  /* https://www.ctgrind.com/advanced-pitching-development, slide "16-Week Roadmap" */
  roadmap: [
    ['Assess and Build', 'Baseline and mechanics', 'Low to moderate', 2], ['Mechanics', 'Mechanical changes', 'Moderate', 3], ['Mechanics', 'Mechanics and velocity foundation', 'Moderate to high', 4],
    ['Thanksgiving Deload', 'Recovery and movement', 'Low', 1], ['Velocity', 'Velocity development', 'High', 5], ['Velocity', 'Velocity and fastball development', 'High', 5],
    ['Pitch Design', 'Arsenal development', 'Moderate to high', 4], ['Christmas Deload', 'Recovery and feel', 'Low', 1], ['Pitch Design', 'Arsenal optimization', 'High', 5],
    ['Execution', 'Command and pitch usage', 'High', 5], ['Competition', 'Game like execution', 'High', 5], ['Performance', 'Game readiness and reassessment', 'Game intensity', 6],
    ['Volume Build I', 'More pitches, more mound work', 'High, more volume', 6], ['Volume Build II', 'Build workload, keep stuff and execution', 'High, more volume', 6],
    ['Tryout Prep', 'Game like volume, recovery between ups', 'Tryout volume', 6], ['Tryout Readiness', 'Preseason workload, command, recovery', 'Tryout ready', 6]
  ],
  /* same page, slides "Weeks 13-16" */
  bullpens: [['Weeks 13 and 14', '30 to 40 pitch bullpens with the full mix'], ['Week 15', '45 pitches in two ups: 25, then 20'], ['Week 16', '50 pitches in two ups: 25 and 25']],

  /* https://grindathleteperformance.com/ (home, youth-athletes, middle-school-athletes, elite-performance, about) */
  perf: {
    phone: '475-241-7946', email: 'info@grindathleteperformance.com', url: 'https://grindathleteperformance.com/',
    levels: [
      { ages: '8 to 11', name: 'Youth', text: 'Speed, coordination and confidence. Technique and movement come first, and it is not heavy lifting for kids.', how: 'Every session is coached. First one is free.' },
      { ages: '12 to 14', name: 'Middle school', text: 'Sprint mechanics, change of direction, total body strength and conditioning, for every sport.', how: '60 minutes, two or three times a week. First one is free.' },
      { ages: 'High school and up', name: 'High school, college and pro', text: 'Off season development, return to play and getting ready for tryouts.', how: '60 minutes, Monday to Saturday, two to five times a week. Starts with a free assessment.' }
    ],
    staff: [
      ['connor', 'Connor David', 'Founder and Head Performance Coach', 'Four years of baseball at UConn, then the Bridgeport Bluefish and the Southern Maryland Blue Crabs. Started Grind Athlete Performance in 2017.'],
      ['daniel', 'Daniel Rosa', 'Head Athlete Coach', 'Exercise Science at Montclair State, Certified Strength and Conditioning Specialist.'],
      ['abby', 'Abby Befford', 'Athlete Coach', 'Health Science at the University of Bridgeport, NASM Certified Personal Trainer.'],
      ['dean', 'Dean Ross', 'Athlete Coach', 'From Milford. Exercise Science at Sacred Heart, and a high school assistant football and baseball coach.'],
      ['josh', 'Josh Doering', 'Performance Coach', 'Graduate assistant strength coach at the University of New Haven, and was with Yale strength and conditioning in 2024.']
    ]
  },

  /* The club's 2027 Spring/Summer Tryouts form, linked from https://www.ctgrind.com/2027tryouts: 8u to 16u, then 17/18u */
  ages: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],

  /* The club's Facebook page: Oct 21, 2026 post for 18U, and fall 2026 champion graphics for the other teams */
  fall: { 17: '18U closed out fall 2026 as champions at the Big Finale.', 14: '14U won a championship in fall 2026.', 10: '10U Carolina and 10U Navy both won championships in fall 2026.' },

  /* The club's Facebook page unless noted */
  news: [
    { id: 'signings', date: '2026-12-16', title: 'Seventeen Grind players sign to play in college', img: 'signing.webp', w: 1194, h: 742, alt: 'The signing night table on the turf under the Grind Baseball wall, with college cards and balloons', body: ['The whole list went up on December 16, from the University of Rhode Island and George Washington to Fordham, Bryant and Trinity.', 'Signing night was set up on our own turf, one long table under the big wall letters with a school card for every player.'], link: ['signed.html', 'See all 17'] },
    { id: 'armbarn', date: '2026-11-16', title: 'The Elite Arm Barn is open for the winter', img: 'armbarn.webp', w: 1400, h: 933, alt: 'The Arm Barn wall lettering over the turf', body: ['The 16 week program for pitchers 13 and up started on November 16 and runs to Sunday, March 7. Pitchers come one, two or three days a week.', 'It opens with a movement and force assessment, and every pitcher gets a TrackMan analysis.'], link: ['pitching.html', 'How the Arm Barn works'] },
    { id: 'higgins', date: '2026-11-05', title: 'PJ Higgins is giving lessons here this offseason', body: ['PJ is a Wallingford guy, Lyman Hall and then Old Dominion. The Cubs drafted him in 2015 and he made his major league debut with them in 2021. He has also played for the Reds.', 'He gives private hitting and catching lessons on Tuesdays, Wednesdays and Thursdays.'], link: ['lessons.html?coach=higgins', 'Ask for a lesson with PJ'] },
    { id: 'finale', date: '2026-10-21', title: '18U wins the Big Finale', img: 'outofbox.webp', w: 698, h: 892, alt: 'A Grind hitter leaving the box with teammates watching from the dugout rail', body: ['18U closed out the fall as champions at the Big Finale. 10U Carolina, 10U Navy and 14U won championships this fall too.'], link: ['teams.html', 'Teams from 8U to 18U'], cap: 'Summer 2026' },
    { id: 'winkel', date: '2026-08-27', title: 'Patrick Winkel comes home to coach', body: ['Patrick is from Orange. He went from Amity to UConn, and the Twins drafted him in the 9th round in 2021. He reached Triple A.', 'He is here for the fall and winter with private hitting and catching lessons, and he runs the Catching Academy on Tuesday nights.'], link: ['training.html#catch', 'See the Catching Academy'] }
  ],

  photos: [
    ['trophy-team.webp', 940, 680, 'A Grind team with the trophy.'],
    ['motion.webp', 780, 892, 'One pitcher, four stages of the same pitch. Boston, July 2026.'],
    ['trophy.webp', 1179, 1266, 'Trophy up, under the lights.'],
    ['crew.webp', 894, 742, 'Coach has the floor, November 2026.'],
    ['legkick.webp', 698, 892, 'On the mound, summer 2026.'],
    ['outofbox.webp', 698, 892, 'Out of the box, summer 2026.'],
    ['signing.webp', 1194, 742, 'Signing night, December 2026.'],
    ['throw.webp', 1100, 1100, 'Carolina blue on the hill.'],
    ['ready.webp', 1000, 1337, 'Waiting on one.'],
    ['palms.webp', 1400, 933, 'Palm trees past the fence.'],
    ['atbat.webp', 1100, 1650, 'Loaded up.'],
    ['set.webp', 1000, 1424, 'Coming set.'],
    ['cages.webp', 1400, 933, 'Hitting tunnels at 401 Boston Post Road.'],
    ['armbarn.webp', 1400, 933, 'The Arm Barn wall.'],
    ['neon.webp', 1000, 1333, 'Last one out gets the lights.'],
    ['mounds.webp', 1200, 800, 'Pitching tunnels and turf mounds.'],
    ['racks.webp', 670, 892, 'Racks in the weight room.'],
    ['front.webp', 877, 877, 'The front of the building.'],
    ['desk.webp', 1400, 933, 'The front desk.'],
    ['gym.webp', 1400, 933, 'The weight room.']
  ],

  menu: [
    ['training.html', 'Winter training'], ['lessons.html', 'Book a lesson'], ['cages.html', 'Rent a cage'], ['pitching.html', 'Arm Barn'],
    ['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['schedule.html', 'Schedule'], ['staff.html', 'Staff'],
    ['signed.html', 'Signed'], ['players.html', 'College coaches'], ['facility.html', 'The building'], ['strength.html', 'Weight room'],
    ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About'], ['contact.html', 'Contact']
  ]
};
