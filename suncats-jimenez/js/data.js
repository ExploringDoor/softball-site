/* Suncats Jimenez sample site content. Everything here came from the club's own pages unless it is marked sample. */
window.SJ = {
  club: {
    name: 'Suncats Jimenez',
    full: 'Suncats Jimenez Softball',
    est: 2015,
    home: 'San Jose, California',
    owner: 'James Jimenez',
    ownerRole: 'Owner / Director',
    phone: '408.500.5104',
    email: 'suncats.est2015@gmail.com',
    recruit2: { name: 'Chris Montiel', phone: '209.603.4407' },
    instagram: 'https://www.instagram.com/suncatsjimenez/',
    pillars: ['Mental toughness', 'Academics', 'Competition', 'Character'],
    about: [
      'Founded in 2015, Suncats Softball is committed to the development of young female athletes both on and off the field. Our program focuses on building strong fundamentals, elite softball IQ, and the character needed to succeed at the next level.',
      'At Suncats, we don\'t just train athletes. We build confident, disciplined, and college-ready players. With a proven track record of player development and recruitment success, we\'re proud to help shape the next generation of leaders through the game we love.'
    ],
    special: ['College recruiting support', 'Athletic training and conditioning', 'Advanced hitting, pitching and catching instruction'],
    model: 'The Suncats model stands as a testament to the leadership of our coaching staff and the dedication to development of our players. Our commitment to hard work is fueled by our coaching staff, current players and alumni. This has built a strong foundation for excellence in this sport.',
    join: 'Suncats Softball is seeking motivated coaches, teams, and athletes who are committed, ready to work, and focused on taking their softball journey to the next level.'
  },

  regions: [
    { id: 'national', name: 'Suncats National', where: 'San Jose', line: '18U, 16U and 14U national teams based out of San Jose.' },
    { id: 'bay', name: 'Bay Area', where: 'Gilroy and Morgan Hill', line: '12U teams based out of Gilroy and Morgan Hill.' },
    { id: 'ncv', name: 'Northern Central Valley', where: 'Roseville, Lodi, Manteca, Modesto and Turlock', line: 'Teams from 8U to 16U, Roseville down to Turlock.' },
    { id: 'cc', name: 'Central Coast', where: 'Watsonville and Salinas', line: 'Teams from 10U to 18U based out of Watsonville and Salinas.' },
    { id: 'scv', name: 'Southern Central Valley', where: 'Clovis and Fresno', line: '14U in Clovis, 12U and 10U in Fresno.' },
    { id: 'scc', name: 'Southern Central Coast', where: 'Santa Maria', line: '14U, 12U and 10U teams based out of Santa Maria.' }
  ],
  /* north to south, for the route line on the home page */
  cities: [
    ['Roseville', 'ncv'], ['Lodi', 'ncv'], ['Manteca', 'ncv'], ['Modesto', 'ncv'], ['Turlock', 'ncv'],
    ['San Jose', 'national'], ['Morgan Hill', 'bay'], ['Gilroy', 'bay'], ['Watsonville', 'cc'], ['Salinas', 'cc'],
    ['Clovis', 'scv'], ['Fresno', 'scv'], ['Santa Maria', 'scc']
  ],

  staff: [
    { id: 'james', name: 'James Jimenez', role: 'Owner / Director', pos: '50% 18%', bio: 'James founded the California Suncats in 2015 and to date he has helped over 75 athletes realize their goal of playing college softball: 50 of those athletes to D1 college programs. Prior to establishing California Suncats, James has coached and directed softball organizations since 2003. He has multiple top ten finishes at elite tournaments across the country including a 16U TC National Championship in 2022.' },
    { id: 'dave', name: 'David Gutierrez', role: '16U Gutierrez National', pos: '50% 15%', bio: 'David has over 14 years coaching experience across all age groups. He has earned two CCS titles as co associate head coach of Gilroy High School and multiple high-level finishes at elite travel ball tournaments. David also brings his recruiting experience and defensive instruction to the program.' },
    { id: 'george', name: 'George Plascencia', role: '16U Plascencia National', pos: '50% 15%', bio: 'With 17+ years of coaching experience George brings a high level of energy and experience to the program. He has multiple top ten finishes and appearances at PGF nationals. He also specializes in defense and fundamental clinics.' },
    { id: 'alohilani', name: 'Alohilani Apalla', role: '14U Jimenez Apalla', pos: '50% 10%', bio: 'Suncats alum. Class of 2019, one of the original Suncats whose numbers were retired, and a Weber State commit.' },
    { id: 'jeff', name: 'Jeff Cougoule', role: 'Coach', pos: '50% 18%' },
    { id: 'matt-h', name: 'Matt Hernandez', role: 'Coach', pos: '50% 18%' },
    { id: 'sunil', name: 'Sunil Smith', role: 'Central Coast, 12U and 10U', pos: '50% 18%' },
    { id: 'matt-w', name: 'Matt Walker', role: 'Coach', pos: '50% 18%' },
    { id: '', name: 'Lecee Mayo', role: 'Coach' }
  ],

  locations: [
    { name: 'Arcadia Ballpark', addr: '2208 Quimby Rd', city: 'San Jose, CA 95122' },
    { name: 'West Valley College', addr: '14000 Fruitvale Ave', city: 'Saratoga, CA 95070' },
    { name: 'CSUMB Softball Field', addr: '4113 2nd Ave', city: 'Seaside, CA 93955', note: 'Turf field. Home of the Holiday Camp. CSUMB charges for parking seven days a week.' },
    { name: 'Pioneer High School', addr: '1290 Blossom Hill Rd', city: 'San Jose, CA 95118' }
  ],

  camp: {
    name: '2nd Annual Holiday Camp',
    date: '2026-12-22', time: '5:00 to 8:00 PM', checkin: '4:30 PM',
    where: 'CSUMB Softball Field', addr: '4111 Second Ave, Seaside, CA 93955',
    price: 125,
    status: 'Sold out',
    soldout: 'We are officially sold out. A huge thank you to everyone who registered and supported our camp.',
    dayOf: [
      'Check-in begins at 4:30 PM. No athletes on the field until they are checked in.',
      'Camp begins at 5 PM sharp and ends at 8 PM.',
      'Bring all personal equipment: glove, bat, helmet and water.',
      'CSUMB is turf, but molded and metal cleats are allowed.',
      'The softball fields are off Second Ave, between Light Fighter Dr and Divarty St.',
      'CSUMB charges for parking seven days a week. Stop by a kiosk on the way in and buy a parking pass.',
      'Rain before camp does not affect a turf field. Any change gets posted on the site.'
    ],
    /* names and schools exactly as printed on the club's camp flyer */
    instructors: [
      ['Kaitlyn Terry', 'Texas Tech University', 'Featured athlete'],
      ['Addison Amaral', 'University of Oregon'],
      ['Andrea Alvarez', 'Saint Mary\'s College'],
      ['Randi Roelling', 'University of Georgia'],
      ['Danika Wilson', 'University of Utah'],
      ['Mia Rodriguez', 'San Diego State University'],
      ['Mia Phillips', 'UCLA']
    ]
  },

  workouts: {
    title: 'Hitting, pitching and catching workouts',
    price: 50,
    line: 'Building athletes physically and mentally. One hour, small groups, run by Suncats coaches. Every session is $50.',
    days: [
      { d: 'Monday', coach: 'James Jimenez', what: 'Hitting', times: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'] },
      { d: 'Tuesday', coach: 'George Plascencia and Mike Moser', what: '16U groups', times: ['5:00 PM', '6:00 PM'] },
      { d: 'Wednesday', coach: 'James Jimenez, Dave Gutierrez and Alohi Apalla', what: 'Hitting and defense', times: ['5:00 PM', '7:00 PM'] },
      { d: 'Thursday', coach: 'James Jimenez', what: 'Thursday Throwdowns: catchers and pitchers hitting, pitcher and catcher bullpen', times: ['5:00 PM', '6:00 PM'] }
    ]
  },

  tryout: {
    head: '2027 spring and summer tryouts',
    line: 'Suncats National team openings: for a private workout please contact James Jimenez at 408.500.5104 and/or fill out our tryout form.',
    ages: ['18U Jimenez', '16U Jimenez', '14U Jimenez', '12U Jimenez', '10U Jimenez', '8U Jimenez'],
    grads: ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035'],
    positions: ['RHP', 'LHP', 'Catcher', '1B', '2B', 'SS', '3B', 'OF'],
    shirts: ['Youth Med', 'Youth Large', 'Adult X-Small', 'Adult Small', 'Adult Medium', 'Adult Large', 'Adult X-Large', 'Adult XX-Large'],
    release: 'By sending this form you agree to release Suncats Jimenez coaches, staff and its affiliates of liability, claims or causes of action of any kind arising out of participation in or attending any and all Suncats Jimenez events.'
  },

  /* region coach contacts, exactly as the club lists them on its home page */
  contacts: [
    ['bay', '18U / 16U / 14U Suncats teams based out of San Jose', 'James Jimenez', '408.500.5104'],
    ['bay', '12U Suncats team based out of Gilroy', 'Leroy Martinez', '408.722.4920'],
    ['bay', '12U Suncats team based out of Morgan Hill', 'Brianna Martinez', '408.767.9355'],
    ['cc', '12U and 10U Suncats teams based out of Salinas', 'Sunil Smith', '831.776.2923'],
    ['cc', '18U / 16U / 14U / 12U / 10U Suncats teams based out of Watsonville', 'Patrick Rodriguez', '831.223.7905'],
    ['cc', '16U / 12U / 10U Suncats teams based out of Salinas', 'Tony Munoz', '831.596.8292'],
    ['ncv', '16U Suncats team based out of Turlock', 'Fernando Vasquez', '209.695.8708'],
    ['ncv', '14U Suncats team based out of Manteca', 'Sonny Diaz', '209.665.6994'],
    ['ncv', '14U Suncats team based out of Lodi', 'Josh Green', '209.210.7975'],
    ['ncv', '12U Suncats team based out of Roseville', 'Lisa Cordell', '916.660.6224'],
    ['ncv', '8U Suncats team based out of Modesto', 'Sergio Calvo', '209.549.6565'],
    ['scv', '14U Suncats team based out of Clovis', 'Mark Macias', '559.718.1053'],
    ['scv', '12U and 10U Suncats teams based out of Fresno', 'Joel Vasquez', '559.300.6225'],
    ['scc', '14U / 12U / 10U Suncats teams based out of Santa Maria', 'Jason Contreras', '805.260.8212']
  ],

  /* real dates the club has posted */
  dates: [
    { date: '2026-12-13', title: '12U Morgan Hill tryout', where: 'Gunderson High School', time: 'Pitchers and catchers 10:00 to 11:00, all positions 11:00 to 12:00', kind: 'Tryout' },
    { date: '2026-12-22', title: '2nd Annual Holiday Camp', where: 'CSUMB Softball Field, Seaside', time: '5:00 to 8:00 PM, check-in 4:30 PM', kind: 'Camp', link: 'camps.html' }
  ],
  /* SAMPLE: made up to show how a schedule reads on the page */
  sampleDates: [
    { date: '2027-01-16', title: 'Winter workouts start', where: 'Arcadia Ballpark, San Jose', time: 'By team', kind: 'Practice' },
    { date: '2027-02-06', title: 'Sample Winter Showcase', where: 'Sample complex, Northern California', time: 'Sat and Sun, pool play then bracket', kind: 'Tournament' },
    { date: '2027-03-13', title: 'Sample Spring Qualifier', where: 'Sample complex, Central Valley', time: 'Sat and Sun', kind: 'Tournament' },
    { date: '2027-04-10', title: 'Sample College Exposure Weekend', where: 'Sample complex, Southern California', time: 'Fri to Sun', kind: 'Showcase' }
  ],

  news: [
    { tag: 'Camp', title: 'Holiday Camp sold out', body: 'The 2nd Annual Holiday Camp at CSUMB is officially sold out. A huge thank you to everyone who registered and supported our camp. Seven college players are on the flyer as instructors, led by featured athlete Kaitlyn Terry of Texas Tech.', link: ['camps.html', 'Camp details'], img: 'img/flyers/holiday-camp.webp' },
    { tag: 'Rosters', title: '2027 National rosters are out', body: 'Rosters are posted for 18U Jimenez National, 16U Gutierrez, 16U Plascencia, 16U Premier, 14U Jimenez National and 14U Apalla, along with the 12U and 10U Smith teams on the Central Coast.', link: ['teams.html', 'See every roster'] },
    { tag: 'Commits', title: 'Four from the class of 2028 are committed', body: 'Sophia Galindo to Tennessee, Maria Hall to Iowa State, MJ Fikes to Utah State and Makayla Mase to Sacramento State. All four are on the 2027 18U National roster.', link: ['commits.html', 'All commits'] },
    { tag: 'New team', title: 'New 12U team in Morgan Hill', body: 'Suncats added a 12U team based out of Morgan Hill. The first tryout was December 13 at Gunderson High School. Contact Brianna Martinez to get a look.', link: ['team.html?id=12u-martinez-morgan-hill', 'Team page'], img: 'img/flyers/mh-tryout.webp' },
    { tag: 'Tryouts', title: 'National team openings for spring and summer 2027', body: 'For a private workout contact James Jimenez, or fill out the tryout form.', link: ['tryouts.html', 'Tryout form'] },
    { tag: 'Join us', title: 'Coaches and teams wanted', body: 'Suncats Softball is seeking motivated coaches, teams, and athletes who are committed, ready to work, and focused on taking their softball journey to the next level. The club is adding teams at 10U, 12U, 14U, 16U and 18U.', link: ['contact.html', 'Get in touch'] }
  ],

  /* real photos from the club's own site */
  gallery: [
    ['2024', 1003, 566, 'Class of 2024 on signing night'],
    ['2026', 977, 551, 'Class of 2026 signing table'],
    ['2025', 843, 477, 'Class of 2025 signing party'],
    ['2023', 965, 724, 'Class of 2023 signing party'],
    ['2022', 962, 723, 'Class of 2022 signing party'],
    ['2021', 1064, 799, 'Class of 2021 signing party'],
    ['2020', 925, 695, 'Class of 2020 signing party'],
    ['2019', 896, 674, 'Class of 2019 signing party'],
    ['retired', 1067, 800, 'Class of 2019 with their retired jerseys'],
    ['2018', 764, 576, 'Class of 2018 signing day']
  ],

  retired: {
    head: 'Honoring the class of 2019',
    body: [
      'The class of 2019 athletes were gifted the rare honor of having their jersey numbers retired, a tribute to their commitment, sacrifice, and relentless grind in getting the California Suncats program off the ground.',
      'These athletes were part of the original team that laid the foundation for what the Suncats have become today. They not only helped launch the program but also chose to finish out their travel ball careers wearing their Suncats jersey.',
      'Their legacy is one of leadership, grit, and heart, and it will live on in every player who follows in their footsteps.'
    ]
  },

  /* SAMPLE player, made up to show a filled-in recruiting page */
  samplePlayer: {
    id: 'sample', n: 'Sample Player', g: '2028', num: '00', pos: 'SS, 2B', team: '18U Jimenez National',
    meas: [['Home to first', '2.85 s'], ['Overhand velocity', '62 mph'], ['Exit velocity', '68 mph'], ['Pop time', 'n/a']],
    school: [['GPA', '3.9'], ['Intended major', 'Kinesiology'], ['High school', 'Sample High School']],
    events: ['Sample Winter Showcase, Feb 6 to 7', 'Sample Spring Qualifier, Mar 13 to 14', 'Sample College Exposure Weekend, Apr 9 to 11'],
    blurb: 'Left-handed slapper who can also drive the ball. Four-year varsity starter at short. This paragraph is written by the player and her coach.'
  }
};
