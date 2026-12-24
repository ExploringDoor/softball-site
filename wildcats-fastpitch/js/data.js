/* Wildcats Fastpitch sample site. Hand-written content.
   Everything here is taken from the club's public pages on wildcatfastpitch.com (checked Dec 24, 2026)
   unless it is marked sample: true. Rosters, alumni and staff lists live in roster.js. */
window.WCF = {
  club: {
    name: 'Wildcats Fastpitch',
    place: 'Los Alamitos, California',
    region: 'Orange County, Southern California',
    since: 2021,
    phone: '(714) 468-2361',
    email: 'coachweil@wildcatfastpitch.com',
    field: 'Los Alamitos High School',
    addr: '3591 W Cerritos Ave, Los Alamitos, CA 90720',
    map: 'https://www.google.com/maps/search/?api=1&query=Los+Alamitos+High+School+3591+W+Cerritos+Ave+Los+Alamitos+CA+90720',
    shop: 'https://www.pgfsportinggoods.com/collections/wildcats',
    facebook: 'https://facebook.com/wildcatsfastpitchclub',
    instagram: 'https://www.instagram.com/wildcatfastpitch/',
    x: 'https://twitter.com/WildcatFPClub',
    quote: 'Wildcat Fastpitch is a college prep program, continually seeking top-talented players nationwide who are ready to commit and go the extra mile to play at a college level.'
  },

  divisions: [
    { id: '18U', note: 'College exposure teams' },
    { id: '16U', note: 'High school age' },
    { id: '14U', note: 'Pre high school' },
    { id: '12U', note: '' },
    { id: '10U', note: '' }
  ],

  /* Rob Weil: from his staff page on the club site. */
  weil: {
    intro: 'Rob Weil is the head of the Wildcats organization and head coach of the 18U Premier team. He has coached high school and travel softball in Orange County for more than three decades, including sixteen seasons as head coach at Los Alamitos High School.',
    numbers: [
      ['5', 'Premier national championships', '18 Gold: 2010, 2011, 2012, 2013, 2016'],
      ['6', 'CIF championships', 'Five at Pacifica, one at Los Alamitos (2017, Division 1)'],
      ['7', 'Travel ball state championships', '12U to 18U'],
      ['13', 'Top 10 finishes at nationals', 'Travel ball, 1997 to 2024']
    ],
    resume: [
      { where: 'Pacifica High School, Garden Grove', when: '1989 to 2005', role: 'Head coach, varsity softball', lines: ['1 national NFCA ranked championship, 2 national runner up rankings', '5 CIF Division III championships, 1 runner up', '3 California state championships', '15 Garden Grove League championships'] },
      { where: 'Mater Dei High School, Santa Ana', when: '2006 to 2007', role: 'Assistant coach, varsity softball', lines: [] },
      { where: 'Los Alamitos High School', when: '2009 to 2024', role: 'Head coach, varsity softball', lines: ['9 Sunset League championships, 4 time Sunset League Coach of the Year', '2017 CIF Division 1 championship', '2017 NFCA national champions', '2022 CIF Division 1 finalist'] },
      { where: 'Travel ball, Southern California', when: '1997 to 2024', role: 'Coach', lines: ['7 state championships, 12U to 18U', '2006 ASA national championship, 16U', 'Premier national championships at 18 Gold in 2010, 2011, 2012, 2013 and 2016', '13 top 10 finishes at nationals'] }
    ],
    honors: ['2013 inducted into the Orange County Softball Hall of Fame', '2012 and 2017 NFCA Coaching Staff of the Year', '5 time NFCA Western Region Coach of the Year', '5 time State Coach of the Year', '6 time CIF Coach of the Year', '4 time Register Coach of the Year', '2 time LA Times Coach of the Year', '8 time Garden Grove Coach of the Year']
  },

  bios: {
    'stan-brown': 'Stan Brown is a Long Beach native who played high school and college baseball as a catcher. He teaches young athletes the skills to reach the elite level: perfecting swings, advancing defense and building mentally tough players. He is also an assistant coach for the Los Alamitos High School softball program.',
    'aaron-kimura': 'Aaron Kimura started coaching in 2009 and moved into travel ball in 2015, the same year he joined the Los Alamitos High School softball staff. His teams took 3rd at the TCS World Series at 16U, 3rd and then 1st (2018) at the Colorado Sparkler at 18U, and 2nd at USA Preps Nationals in 2019. He prides himself on teaching the fundamentals at every age.',
    'shawn-nugent': 'Shawn has coached fastpitch softball for more than 16 years, the last three in the Wildcats program after coaching with the Lakewood Hustlers. He has helped develop multiple Division 1 athletes, including Big 12, Big West and SEC players.'
  },

  /* Real results the club has posted. Highlights only. */
  results: [
    { date: 'June 14, 2026', team: '16U Laukat', what: 'Elite 16 Invitational', place: 'Champions', src: 'Club news', photo: 'elite16', news: 'elite-16' },
    { date: 'February 2, 2025', team: 'Holcomb/Knight 14U Premier', what: 'Mike Smith\'s 18th Annual Pre High School Event', place: 'Champions', src: 'Club news', photo: 'mikesmith', news: 'mike-smith' },
    { date: '', team: 'Holcomb/Knight 16U', what: 'PGF Shootout', place: '3rd place', src: 'Club gallery' }
  ],

  /* Sample calendar. The club does not post a schedule, so these rows only show how the page works. */
  schedule: [
    { date: '2027-01-16', end: '2027-01-17', name: 'Winter tournament weekend', where: 'Southern California', who: '14U, 16U, 18U', sample: true },
    { date: '2027-02-06', end: '2027-02-07', name: 'Pre high school tournament', where: 'Orange County', who: '10U, 12U, 14U', sample: true },
    { date: '2027-03-13', end: '2027-03-14', name: 'Spring friendly weekend', where: 'Los Alamitos', who: '10U, 12U', sample: true },
    { date: '2027-06-11', end: '2027-06-13', name: 'June college exposure tournament', where: 'Southern California', who: '16U, 18U', sample: true },
    { date: '2027-07-24', end: '2027-07-31', name: 'Summer nationals', where: 'Southern California', who: 'All ages', sample: true }
  ],

  camp: {
    name: 'Ultimate Winter Softball Camp',
    dates: 'December 27 and 28',
    datesNote: 'Dates, times and price are as the club last posted them. Its post carries no year and its flyer lists 9:00 AM to 12:00 PM, so confirm with Coach Weil before you plan around them.',
    time: '9:00 AM to 1:00 PM',
    ages: 'Ages 6 to 13',
    cap: 'First 60 campers',
    price: 140,
    blurb: 'Two mornings on the varsity field at Los Alamitos High School with top high school and travel coaches, plus current and former Division 1 college players as instructors. Day one is all defense. Day two is hitting and baserunning.',
    points: [
      'College players from Tennessee, Washington, San Diego State, Boise State and Long Beach State instruct',
      'Olympic gold medalist and UCLA All American Amanda Freed works with pitchers and catchers',
      'Coach Rob Weil is there both days',
      'Players are split into groups by age and skill level'
    ],
    motto: 'It\'s just a game so just have fun.',
    groups: ['Ages 6 to 8', 'Ages 9 to 10', 'Ages 11 to 13'],
    sessions: [
      { id: 'd1', day: 'Day 1', date: 'December 27', focus: 'Defense: fielding, throwing, pitchers and catchers' },
      { id: 'd2', day: 'Day 2', date: 'December 28', focus: 'Hitting and baserunning' }
    ],
    single: 75
  },

  tryouts: {
    status: 'Summer tryouts for the 2026 to 2027 season were held at Los Alamitos High School on August 7, 8 and 15 and are complete. Teams still take players during the year: fill in the form and the right coach will reach out.',
    cutoff: 'Age groups use a September 1 cutoff. Your age on August 31 decides the division you play in for the whole year.',
    faq: [
      ['Where are tryouts held?', 'Los Alamitos High School, 3591 W Cerritos Ave, Los Alamitos, CA 90720.'],
      ['What shoes do I need?', 'The field is natural grass, so normal cleats.'],
      ['Will water be available?', 'Please bring your own drinks.'],
      ['When will I know if I made a team?', 'You will be notified the day of the tryout, or very soon after.'],
      ['If there are several teams in my division, can I choose one?', 'No. Rosters are balanced as evenly as possible.'],
      ['What if I cannot make a tryout date?', 'Email Coach Weil at coachweil@wildcatfastpitch.com.'],
      ['We have a full team that wants to join the Wildcats. Who do we call?', 'Rob Weil at (714) 468-2361.']
    ]
  },

  news: [
    { id: 'winter-camp', date: 'Winter camp', title: 'Ultimate Winter Softball Camp, December 27 and 28', photo: 'stretch',
      body: ['This year\'s Ultimate Winter Softball Camp is December 27 and 28 from 9 to 1 at Los Alamitos High School, on the varsity field.', 'Top high school and travel coaches teach alongside current and former Division 1 college players from Tennessee, Washington, San Diego State, Boise State and Long Beach State. Day one is all defensive drills and day two is hitting and baserunning. Olympic gold medalist and UCLA All American Amanda Freed works with pitchers and catchers.', 'Coach Rob Weil is there both days. His motto for the kids: "It\'s just a game so just have fun." Only the first 60 kids to sign up get a spot.'], link: ['camps.html', 'Camp details and sign up'] },
    { id: 'elite-16', date: 'June 14, 2026', title: '16U Laukat wins the Elite 16 Invitational', photo: 'elite16', body: ['Wildcats 16U Laukat are Elite 16 Invitational champions.'], link: ['schedule.html', 'More results'] },
    { id: 'mike-smith', date: 'February 2, 2025', title: 'Holcomb/Knight win Mike Smith\'s 18th Annual Pre High School Event', photo: 'mikesmith', flyer: true, body: ['Wildcats Holcomb/Knight 14U Premier took the title at Mike Smith\'s 18th Annual Pre High School Event.'], link: ['schedule.html', 'More results'] },
    { id: 'hard-coaching', date: 'August 18, 2024', title: 'Hard coaching = love', photo: 'dust',
      body: ['When a coach takes it easy on you, they are setting you up for a hard life ahead.', 'Don\'t take for granted the coach who is constantly holding you accountable. They might seem annoying in the moment, until one day you are annoyed with the life you have.', 'Most coaches are not out to "get you". They are out to get you to where you want to be one day.', 'There is a reason your coach is on you about being early, staying late, studying, doing extra, taking care of your body and being a good person. It is because your coach loves you and sees what you could be one day.'] }
  ],

  gallery: [
    ['highfive', 'Wildcats infielders after an out'], ['line', 'High fives down the line'], ['walk', 'Coming off the field'], ['runner', 'Running out a ground ball'],
    ['catcher', 'Blocking a ball in the dirt'], ['dust', 'Dust at the plate'], ['pitcher', 'New ball'], ['helmet', 'On deck'],
    ['stretch', 'Warming up'], ['huddle', 'Between innings'], ['elite16', '16U Laukat, Elite 16 Invitational champions'], ['champs', 'Tournament champions']
  ],

  /* Sample Player: made up to show what a full recruiting page can hold. */
  samplePlayer: {
    n: 'Sample Player', no: '27', c: '2028', pos: 'SS/2B', b: 'L', t: 'R', team: 'weil-18u',
    video: true, gpa: 'Academics on request',
    m: [['Speed - Home to 1st', '2.85'], ['Throwing - Velocity', '62'], ['Swing - Exit Velocity', '68'], ['Swing - Bat Speed', '63'], ['Speed - 20 Yard Split', '3.01']]
  }
};
