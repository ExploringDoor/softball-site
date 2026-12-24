/* NJ Magic / Morris Magic Basketball sample site. All club content lives here.
   Everything is taken from njmagicbasketball.com unless it is marked sample: true. */
window.NJM = {
  club: {
    name: 'NJ Magic Basketball',
    full: 'New Jersey Magic / Morris Magic Basketball',
    motto: 'Learn to play the right way',
    quote: 'First we teach you how to play, then we teach you the plays.',
    director: 'Brian Monaghan',
    role: 'Coach and Director',
    phone: '201-400-8483',
    email: 'bmonaghan44@hotmail.com',
    mail: ['NJ / Morris Magic Basketball', 'P.O. Box 24', 'East Hanover, NJ 07936'],
    instagram: 'https://www.instagram.com/NJ_MagicBasketball/',
    instagramHandle: '@NJ_MagicBasketball',
    store: 'https://bsnteamsports.com/shop/mE3csVpqdf',
    venmo: 'NJMAGIC',
    lessonsPhone: '973-618-6015'
  },

  /* Real dates posted on the club home page and camp post, December 2026 */
  dates: [
    { d: '2027-01-15', t: 'Online registration opens', s: 'Spring skill clinic and the All Girls Summer Camp', href: 'camps.html' },
    { d: '2027-02-26', t: 'Spring 2027 tryouts', s: 'Boys 5th grade to high school, girls 3rd grade to high school. FDU, Ferguson Rec Center', href: 'tryouts.html' },
    { d: '2027-03-15', t: 'Spring skill clinic starts', s: 'Mondays 5:45 to 6:45, Ridgedale Middle School, Florham Park', href: 'camps.html' },
    { d: '2027-08-02', t: 'All Girls Summer Camp, week 1', s: 'August 2 to 6 at Fairleigh Dickinson University', href: 'camps.html' },
    { d: '2027-08-09', t: 'All Girls Summer Camp, week 2', s: 'August 9 to 13 at Fairleigh Dickinson University', href: 'camps.html' }
  ],

  /* Team list exactly as the Fall 2026 tryout post lists it: girls 2 teams per grade 4 to 8 plus high school,
     boys 1 team per grade 4 to 7 plus 2 high school teams. */
  teams: [
    { id: 'g4', side: 'Girls', grade: '4th Grade', short: '4th', count: 2, photo: 'mini-magic-wide', pos: '50% 30%' },
    { id: 'g5', side: 'Girls', grade: '5th Grade', short: '5th', count: 2, photo: 'girls-5th-2018', pos: '50% 20%' },
    { id: 'g6', side: 'Girls', grade: '6th Grade', short: '6th', count: 2, photo: 'girls-6th-green', pos: '50% 20%' },
    { id: 'g7', side: 'Girls', grade: '7th Grade', short: '7th', count: 2, photo: 'girls-7th-belles', pos: '50% 30%', coaches: ['maddy-selvaggi'] },
    { id: 'g8', side: 'Girls', grade: '8th Grade', short: '8th', count: 2, photo: 'girls-8th-black-ac-wide', pos: '50% 20%', coaches: ['maddy-selvaggi'] },
    { id: 'ghs', side: 'Girls', grade: 'High School', short: 'HS', count: 2, photo: 'girls-bballshootout-champs', pos: '50% 15%', coaches: ['maddy-selvaggi'], hs: true },
    { id: 'b4', side: 'Boys', grade: '4th Grade', short: '4th', count: 1, photo: 'boys-4th-grade-wide', pos: '50% 25%' },
    { id: 'b5', side: 'Boys', grade: '5th Grade', short: '5th', count: 1, photo: 'boys-5th-green', pos: '50% 25%' },
    { id: 'b6', side: 'Boys', grade: '6th Grade', short: '6th', count: 1, photo: 'boys-6th-grade', pos: '50% 20%' },
    { id: 'b7', side: 'Boys', grade: '7th Grade', short: '7th', count: 1, photo: 'boys-bballshootout-champs', pos: '50% 20%' },
    { id: 'bhs', side: 'Boys', grade: 'High School', short: 'HS', count: 2, photo: 'boys-champs-orange', pos: '50% 15%', coaches: ['steven-russell'], hs: true }
  ],
  teamFacts: [
    ['Defense', 'Man to man on every team'],
    ['Practice', '2 or more a week, with a 3rd option if needed'],
    ['Games', '10 to 14 tournament games in the fall'],
    ['Fall season', 'September to early November'],
    ['Fall 2026 season fee', '$875, new uniform add $75']
  ],

  /* Results the club has posted on its own gallery and alumni pages */
  results: [
    { big: '5-0', t: 'Atlantic City Showcase', s: 'Lady Magic 8th Grade Black', photo: 'girls-8th-black-ac-wide' },
    { big: 'Champs', t: 'BBallShootout', s: 'Boys and girls teams', photo: 'girls-bballshootout-champs' },
    { big: 'Title', t: 'Hoop Heaven league', s: 'Lady Magic', photo: 'girls-hoop-heaven' },
    { big: '2nd', t: 'Blue Chip USA Invitational, 2015', s: 'Spooky Nook, Pennsylvania', photo: 'girls-nook' },
    { big: '4-2', t: 'AAU Nationals, Orlando', s: 'Magic 8th grade boys at ESPN Wide World of Sports', photo: 'boys-espn' },
    { big: 'Title', t: 'League championship', s: 'Magic 5th Grade Green', photo: 'boys-5th-green' }
  ],
  events: ['Nike Tournament of Champions, Chicago', 'US Junior Nationals', 'AAU Nationals at ESPN Wide World of Sports', 'Hoop Group', 'BBallShootout', 'Atlantic City Showcase', 'NJ Belles Shootout', 'Suburban Philly Comets Tournament', 'Spooky Nook, Blue Chip USA Invitational'],

  tryout: {
    season: 'Spring 2027',
    date: '2027-02-26',
    place: 'ferguson',
    who: 'Boys 5th grade to high school. Girls 3rd grade to high school.',
    fee: 25,
    girlsGrades: ['3rd', '4th', '5th', '6th', '7th', '8th', 'High School'],
    boysGrades: ['5th', '6th', '7th', '8th', 'High School'],
    /* Fall 2026 posting, shown as the most recent full tryout schedule */
    fall: {
      dates: ['Wednesday, September 2, 2026 (main tryout)', 'Wednesday, September 9, 2026 (make up tryout)'],
      slots: [['5 to 6 pm', 'Girls 4th, 5th, 6th'], ['6 to 7 pm', 'Girls 7th, 8th, High School'], ['7 to 8 pm', 'Boys 5th, 6th, 7th, High School']],
      fee: 'Season fee $875. New uniform please add $75. Fall fee must be paid by 1st practice.'
    },
    get: ['Professional coaches', 'Individual skill development', 'Team concepts', '2 or more practices a week, 3rd option if needed', 'Flexible with other conflicts', '10 to 14 tournament games', 'Great facilities', 'Safe and positive environment', 'A truly proven player development program']
  },

  camps: {
    girlsCamp: {
      name: '2027 All Girls Summer Camp',
      where: 'ferguson',
      blurb: 'A real basketball camp in a safe environment with experienced high level coaches. A mix of individual skill development and learning how to play on a team.',
      grades: 'Girls entering 3rd through 10th grade (as listed for the 2026 camp)',
      hours: '2027 hours not posted yet. The 2025 camp ran 9 am to 3 pm.',
      weeks: [{ id: 'w1', label: 'Week 1', dates: 'August 2 to 6, 2027', price: 395 }, { id: 'w2', label: 'Week 2', dates: 'August 9 to 13, 2027', price: 395 }],
      both: 715, sib1: 350, sib2: 690,
      skills: ['Ball handling', 'Shooting', 'Passing', 'Mid range', 'Finishing at the basket', 'Moving without the ball', 'Spacing', 'Using screens', 'Playing off 2 feet', 'Man to man defense', 'Half court and full court games'],
      lunch: 'Lunch: order with us or bring your own.'
    },
    clinic: {
      name: 'Spring 2027 Monday Skill Clinic',
      where: 'ridgedale',
      when: 'Starts March 15, 2027. Mondays 5:45 to 6:45 pm.',
      grades: 'Boys and girls 3rd through 7th grade (as listed for the fall 2026 clinic)',
      price: 295, priceSample: true,
      priceNote: 'Spring price not posted yet. $295 was the fall 2026 clinic (8 Mondays).',
      skills: ['Shooting', 'Ball handling', 'Passing', 'Using screens', 'Rebounding']
    },
    lessons: {
      name: 'Small group and 1 on 1 lessons',
      blurb: 'Form your own group or let the coaches place you in one by age and ability. Brian Monaghan Jr. runs 1 on 1 and small group lessons.',
      contact: 'For lessons text Brian Jr. at 973-618-6015.'
    },
    coed: {
      name: 'Boys and Girls Summer Camp',
      note: '2027 dates not posted yet. In 2025 it ran August 18 to 22, 9 am to 3 pm, at East Hanover Middle School for boys and girls entering 3rd to 7th grade ($350).'
    },
    today: 'Mail a check and the paper form to P.O. Box 24, or Venmo NJMAGIC and email the form as an attachment.'
  },

  gyms: [
    { id: 'ferguson', name: 'Ferguson Recreation Center', at: 'Fairleigh Dickinson University', addr: '285 Madison Ave, Madison, NJ', use: 'Tryouts and the All Girls Summer Camp', photo: 'girls-camp-fdu', pos: '50% 50%', cap: 'All Girls Camp on the floor at Fairleigh Dickinson University' },
    { id: 'ridgedale', name: 'Ridgedale Middle School', at: 'Florham Park', addr: '71 Ridgedale Avenue, Florham Park, NJ 07932', use: 'Monday skill clinics', photo: null },
    { id: 'ehms', name: 'East Hanover Middle School', at: 'East Hanover', addr: '477 Ridgedale Ave, East Hanover, NJ', use: 'Boys and Girls Summer Camp (2025)', photo: null }
  ],

  coaches: [
    { id: 'brian-monaghan', name: 'Brian Monaghan', role: 'Coach and Director', img: true, tags: ['Trenton State College', 'Jefferson HS'],
      bio: ['Four year varsity player at Jefferson High School and the starting point guard for three years: 970 points, and led the team in assists and steals each year. Played college ball at Trenton State College (The College of New Jersey).', 'Returned to Jefferson as assistant varsity coach for 3 years under Coach Joe Cleary. He has coached and trained many of the top high school players in the area and helped develop dozens of 1,000 point scorers and hundreds of varsity starters, from New Providence to Sparta and from Bridgewater to Florham Park.'],
      quote: 'I love following all the boys and girls that grew up in our program as they thrive on their high school and college teams.' },
    { id: 'brian-chapman', name: 'Brian Chapman', role: 'Coach, boys and girls', img: true, tags: ['Head coach, William Paterson University'],
      bio: ['Became the head men\'s coach at William Paterson University in 2015 after 20 years as the first assistant, helping build the Pioneers into a nationally known program.', 'Started his coaching career as head coach at Hudson Vocational/Technical HS in Jersey City and has more than 20 years of youth and AAU coaching experience.'] },
    { id: 'maddy-selvaggi', name: 'Maddy Selvaggi', role: 'Coach, 7th, 8th and HS girls', img: true, tags: ['Fairleigh Dickinson, D1', '2 time NEC champion'],
      bio: ['Team captain at West Morris Central and one of the best point guards in New Jersey: 1,300 points, 3rd most in school history, and 3 time first team All Morris County.', 'Played 5 years of D1 ball at Fairleigh Dickinson University. A 3 year starter and 3 year captain, the team\'s 2022-2023 defensive player of the year, on a team that won 2 NEC championships and made 2 WNIT appearances. Joined the Magic staff in 2023.'] },
    { id: 'brian-monaghan-jr', name: 'Brian Monaghan Jr.', role: 'Coach and skills trainer', img: true, tags: ['University of Scranton', 'William Paterson'],
      bio: ['3 year varsity starter at Morristown Beard: 1,450 points, first team All County and first team All Prep. His senior team went 25-3, won the league title and the State Prep Tournament and was undefeated at home.', 'Captain and starting point guard at the University of Scranton on a team that reached the conference championship game, then a grad year at William Paterson where he started every game. Runs 1 on 1 and small group lessons.'] },
    { id: 'bridget-monaghan', name: 'Bridget Monaghan', role: 'Coach', img: true, tags: ['3 time All American, Scranton', 'Saint Joseph\'s, D1'],
      bio: ['Morristown Beard\'s all time leading scorer with over 1,700 points. All conference 4 times, all county 3 times, county player of the year and MVP of the Morris County Tournament as a senior.', 'At the University of Scranton: captain for 3 years, 4 conference championships, an NCAA Sweet 16 and a combined 86-9 record. 3 time All American, 2 time conference player of the year, led the nation in 3 point shooting at 48.7% (2021-22). Played her grad year in D1 at Saint Joseph\'s.'] },
    { id: 'spencer-weisz', name: 'Spencer Weisz', role: 'Coach', img: true, tags: ['Ivy League Player of the Year, Princeton', '6 years pro in Europe'],
      bio: ['Player of the Year in the Ivy League at Princeton, then 6 years as a professional player in Europe. One of the young coaches the club features on its home page.'] },
    { id: 'meg-olenowski', name: 'Meg Olenowski', role: 'Coach, girls teams', img: false, tags: ['Ithaca College', '10 years college coaching'],
      bio: ['Standout at Morris Catholic: 2 year captain, 2 time All County and Morris County Tournament MVP. Her teams won 3 county championships and 1 state title, and she led the state of New Jersey in assists.', 'Played at Ithaca College, where her team won the Empire Eight championship. 10 years of college coaching as an assistant at Drew University.'] },
    { id: 'steven-russell', name: 'Steven Russell', role: 'Coach, boys high school teams', img: true, tags: ['Head varsity coach, Bayonne 2017 to 2021'],
      bio: ['Team captain at Wall HS. Started coaching in 2008 at Jackson Memorial, moved to Bayonne HS in 2013 and served as head varsity coach from 2017 to 2021.', 'Coached 4 years with the Shore Shots out of Hoop Group and directed the Bayonne Bees youth program for 7 years. Coaches the boys high school teams and helps run the skill clinics.'] },
    { id: 'kelly-lopinto', name: 'Kelly LoPinto', role: 'Coach', img: true, tags: ['Fairfield University, D1'],
      bio: ['Four year varsity player at Staples HS in Westport, CT: two time First Team All Conference and honorable mention All State.', 'Played at Fairfield University from 2007 to 2011 and was a tri captain as a senior, then joined the Fairfield staff as Director of Operations from 2011 to 2013.'] },
    { id: 'armand-milanesi', name: 'Armand Milanesi', role: 'Coach', img: true, tags: ['Providence College', 'Delbarton'],
      bio: ['Three sport varsity athlete at Delbarton School. Graduated from Providence College in 1991 and earned a masters in sports management at Springfield College in 1995.', 'Spent 4 years as boys assistant varsity coach at Parsippany Christian High School before taking over as head coach in 2014.'] },
    { id: 'liana-ilutzi', name: 'Liana Ilutzi', role: 'Coach', img: true, tags: ['MIT', 'Hanover Park'],
      bio: ['Four year starting point guard and two year captain at Hanover Park, leading the team to a state sectional championship in 2011.', 'Played 4 years at MIT as a two year captain and 3 year starter, one of only two players in program history to break 400 assists.'] }
  ],

  /* Alumni exactly as the club posts them. "then" marks notes written when the player was still in school. */
  alumniNow: [
    { name: 'Bridget Monaghan', where: 'Saint Joseph\'s', note: '3 time All American at Scranton, grad year in D1', img: 'bridget-monaghan' },
    { name: 'Ally Sweeney', where: 'Richmond', note: 'Long time Magic player', img: 'ally-sweeney' },
    { name: 'Brynn McCurry', where: 'Villanova', note: 'Long time Magic player', img: 'brynn-mccurry' },
    { name: 'Austin Williams', where: 'Rutgers', note: 'Starting guard in the Big Ten', img: 'austin-williams' },
    { name: 'Mike Sasso', where: 'Rutgers', note: 'On the Rutgers men\'s staff', img: 'mike-sasso' },
    { name: 'Chloe Milanesi', where: 'Messiah', note: 'Starter, played her whole AAU career at Magic', img: 'chloe-milanesi' },
    { name: 'Charlotte Milanesi', where: 'Messiah', note: 'Starter, played her whole AAU career at Magic', img: 'charlotte-milanesi' },
    { name: 'Brian Monaghan Jr.', where: 'Scranton, William Paterson', note: 'Captain and starting point guard', img: 'brian-monaghan-jr' },
    { name: 'Alex Mitola', where: 'George Washington', note: 'D1. One of the original Morris Magic players', img: 'alex-mitola' },
    { name: 'Taylor Langan', where: 'Delaware', note: 'D1 scholarship. All Morris County at Jefferson', img: 'taylor-langan' },
    { name: 'Ryan Toohers', where: 'Villanova', note: 'D1 baseball. Seton Hall Prep two sport athlete', img: 'ryan-toohers' },
    { name: 'Zach Ravitz', where: 'Franklin and Marshall', note: '3 year starter at Millburn', img: 'zach-ravitz' },
    { name: 'CC Courter', where: 'Saint Francis University', note: 'Lacrosse. 3 year starter at Verona HS', img: 'cc-courter' }
  ],
  alumniHS: [
    { name: 'Amir Allen', note: 'Morris County Player of the Year, 2015/2016. 1,000 point scorer.', img: 'amir-allen' },
    { name: 'John Crown', note: '4 years with the Magic. 1,000 point scorer.', img: 'john-crown' },
    { name: 'Justin Rodriguez', note: 'Three year starter at Morristown Beard.', img: 'justin-rodriguez' },
    { name: 'Christina Richson', note: 'One of the original Lady Magic players. 3 year varsity starter at Summit HS.', img: 'christina-richson' },
    { name: 'Chloe Blanc', note: 'Starting point guard for one of the best programs in North Jersey.', img: 'chloe-blanc' },
    { name: 'Danielle Mills', note: 'Member of the national level team. 2 year starter in high school.', img: 'danielle-mills' },
    { name: 'Emily Schum', note: 'Starting point guard, team leader in assists.', img: 'emily-schum' },
    { name: 'Veronica Kelly', note: 'Chatham HS class of 2018. Leading scorer and rebounder, D1 recruit.', img: 'veronica-kelly' },
    { name: 'Christi Conroy', note: 'Anchor of the national team. 2 year varsity starter.', img: 'christi-conroy' },
    { name: 'Jayne Marie Muoio', note: 'Saint Elizabeth HS class of 2018. Standout since her freshman season.', img: 'jayne-marie-muoio' },
    { name: 'Ross Gang', note: '2 year starter at Millburn. MVP at the Hoop Group Academic Elite Camp.', img: 'ross-gang' },
    { name: 'Ben Kapinos', note: 'Three sport standout and 2 year starter at Randolph.', img: 'ben-kapinos' },
    { name: 'Josh Szott', note: 'Played at the AAU Nationals in Orlando. 2 year varsity starter.', img: 'josh-szott' },
    { name: 'Donny Datollo', note: 'Most improved player in program history. 3 year starter at Hanover Park.', img: 'donny-datollo' },
    { name: 'Mark Basista', note: '5 year Magic player. 4 year varsity player at Whippany Park.' },
    { name: 'Michael Boechel', note: '2 year starter at Hanover Park.' },
    { name: 'Robbie Madison', note: '2 year varsity starter.' },
    { name: 'Zach Dorflaufer', note: '3 year varsity player.' }
  ],

  news: [
    { id: 'girls-camp-2027', d: '2026-12-14', t: 'NJ Magic 2027 All Girls Summer Camp', tag: 'Camp', photo: 'girls-camp-fdu',
      body: ['Two weeks at Fairleigh Dickinson University, Ferguson Recreation Center, 285 Madison Ave, Madison.', 'Week 1 is August 2 to 6, 2027 ($395). Week 2 is August 9 to 13, 2027 ($395). Both weeks are $715. Sibling discount: 1 week $350 each, 2 weeks $690 each.', 'A mix of individual skill development and learning how to play on a team: ball handling, shooting, passing, mid range, finishing at the basket, moving without the ball, spacing, using screens, playing off 2 feet, man to man defense, and half court and full court games.', 'Online registration starts January 15, 2027.'], href: 'camps.html', cta: 'See the camp page' },
    { id: 'spring-2027', d: '2026-12-14', t: 'Spring 2027 tryouts and skill clinic', tag: 'Teams', photo: 'girls-bballshootout-champs',
      body: ['Spring 2027 tryouts are February 26, 2027 at Fairleigh Dickinson University, Ferguson Rec Center, 285 Madison Ave, Madison. Boys 5th grade to high school, girls 3rd grade to high school.', 'The Spring 2027 Skill Clinic starts March 15, 2027, Mondays 5:45 to 6:45 at Ridgedale Middle School in Florham Park. Online registration starts January 15, 2027.'], href: 'tryouts.html', cta: 'Tryout sign up' },
    { id: 'monday-clinic-2026', d: '2026-02-01', t: 'NJ Magic 2026 Monday Skill Clinic', tag: 'Clinic', photo: 'summer-camp-2023',
      body: ['Boys and girls 3rd to 7th grade at Ridgedale Middle School, 71 Ridgedale Avenue, Florham Park.', 'Mondays 5:45 to 6:45 pm: September 14, 21, 28, October 5, 12, 19, 26 and November 2. Shooting, ball handling, passing, using screens and rebounding. Cost: $295.'], href: 'camps.html', cta: 'Camps and clinics' },
    { id: 'girls-camp-2026', d: '2026-01-29', t: 'NJ Magic All Girls Camp 2026', tag: 'Camp', photo: 'girls-camp-rwb-day',
      body: ['A very popular camp for girls entering 3rd through 10th grade, August 3 to 7, 2026 at Fairleigh Dickinson University.', 'Camp coaches are all college players and high school and college coaches, and most important, great role models for the campers. Cost $375, sibling discount 10% off the total.'] },
    { id: 'fall-tryouts-2026', d: '2026-01-18', t: 'NJ Magic Fall 2026 Tryouts', tag: 'Teams', photo: 'boys-bballshootout-champs',
      body: ['On the girls side, 2 teams for grades 4, 5, 6, 7, 8 and high school. On the boys side, 1 team for grades 4, 5, 6, 7 and 2 high school teams. The top teams are very competitive and play in some bigger tournaments. The second level teams play in local tournaments only.', 'Main tryout Wednesday, September 2, 2026 and make up tryout Wednesday, September 9, 2026 at Fairleigh Dickinson University, Ferguson Recreation Center. Season fee $875, new uniform add $75. The fall season goes from September to early November.'], href: 'teams.html', cta: 'See the teams' },
    { id: 'summer-camps-2025', d: '2025-02-13', t: 'Magic 2025 Summer Camps', tag: 'Camp', photo: 'girls-camp-q-and-a',
      body: ['All Girls Camp, August 4 to 8, 2025, 9 am to 3 pm at Fairleigh Dickinson University, for girls entering 3rd through 10th grade.', 'Boys and Girls Camp, August 18 to 22, 2025, 9 am to 3 pm at East Hanover Middle School, for boys and girls entering 3rd to 7th grade. Each camp $350.'] },
    { id: 'happenings-2024', d: '2024-02-02', t: 'Magic Happenings in 2024', tag: 'Alumni', photo: 'alumni-st-joes',
      body: ['Three NJ Magic legends meet up at St. Joe\'s in Philly: Bridget Monaghan of Saint Joseph\'s, Ally Sweeney of Richmond and Brynn McCurry of Villanova.', 'NJ Magic greats reunite at Rutgers University: starting guard Austin Williams and Coach Mike Sasso.', 'Very proud of our Magic sisters Chloe and Charlotte Milanesi, both starters at Messiah.'], href: 'alumni.html', cta: 'See the alumni' }
  ],

  /* slug, width, height, caption, group */
  gallery: [
    ['girls-bballshootout-champs', 1280, 520, 'Lady Magic, BBallShootout champs', 'Girls'],
    ['girls-camp-fdu', 1280, 520, 'All Girls Camp at Fairleigh Dickinson University', 'Camp'],
    ['boys-bballshootout-champs', 1280, 520, 'Magic boys, BBallShootout champs', 'Boys'],
    ['girls-8th-black-ac-wide', 1280, 520, 'Lady Magic 8th Grade Black, 5-0 at the Atlantic City Showcase', 'Tournaments'],
    ['nike-toc-chicago', 900, 600, 'Lady Magic at the Nike Tournament of Champions, Chicago', 'Tournaments'],
    ['boys-espn', 900, 600, 'Magic boys at ESPN Wide World of Sports for the AAU Nationals', 'Tournaments'],
    ['alumni-st-joes', 680, 460, 'Bridget Monaghan (Saint Joseph\'s), Ally Sweeney (Richmond) and Brynn McCurry (Villanova)', 'Alumni'],
    ['boys-champs-orange', 1280, 520, 'Magic boys with the champs shirts', 'Boys'],
    ['summer-camp-2023', 1280, 520, 'Magic Summer Camp', 'Camp'],
    ['girls-us-jr-nationals', 960, 640, 'Lady Magic 7th grade at US Junior Nationals', 'Tournaments'],
    ['girls-hoop-heaven', 900, 600, 'Lady Magic win the Hoop Heaven league title', 'Tournaments'],
    ['boys-chappys-boys', 640, 480, 'Coach Chapman\'s boys at BBallShootout', 'Boys'],
    ['girls-camp-rwb-day', 1280, 520, 'Red, white and blue day at the All Girls Camp', 'Camp'],
    ['girls-hs', 900, 600, 'Lady Magic high school', 'Girls'],
    ['boys-4th-grade-wide', 1280, 520, 'Magic 4th grade boys', 'Boys'],
    ['alumni-rutgers', 462, 683, 'Coach Mike Sasso and Austin Williams at Rutgers', 'Alumni'],
    ['girls-nook', 960, 640, 'Lady Magic are all business at The Nook', 'Tournaments'],
    ['girls-camp-q-and-a', 1280, 520, 'Q and A with the coaches at camp', 'Camp'],
    ['boys-5th-green', 960, 640, 'Magic 5th Grade Green, league championship', 'Boys'],
    ['girls-7th-belles', 960, 640, 'Lady Magic 7th grade at the NJ Belles Shootout', 'Tournaments'],
    ['mini-magic', 640, 900, 'NJ Mini Magic, first season', 'Girls'],
    ['boys-6th-grade', 900, 600, 'Magic 6th grade boys at BBallShootout', 'Boys'],
    ['girls-comets', 900, 600, 'Lady Magic at the Suburban Philly Comets Tournament', 'Tournaments'],
    ['girls-camp-banner', 680, 380, 'All Girls Camp with the Magic banner', 'Camp'],
    ['girls-camp-coaches', 680, 380, 'Camp coaches at the All Girls Camp', 'Camp'],
    ['alumni-messiah', 680, 460, 'Chloe and Charlotte Milanesi at Messiah', 'Alumni'],
    ['girls-all-county', 960, 640, 'Lady Magic alumni receive All County honors', 'Alumni'],
    ['coach-monaghan-huddle', 900, 600, 'Coach Monaghan with the team', 'Boys'],
    ['girls-6th-green', 900, 600, 'Lady Magic 6th Grade Green', 'Girls'],
    ['girls-8th-black-ac', 640, 900, 'Lady Magic 8th Grade Black at the Atlantic City Showcase', 'Tournaments'],
    ['boys-aau-nationals', 900, 600, 'Magic boys on the road', 'Boys'],
    ['girls-all-time', 900, 600, 'A Lady Magic all time great team', 'Girls'],
    ['boys-4th-grade', 640, 900, 'Magic 4th grade: another great tournament', 'Boys'],
    ['girls-hoop-group', 640, 900, 'Lady Magic at a Hoop Group tournament', 'Tournaments'],
    ['hs-girls-spring-workout-wide', 1030, 370, 'Lady Magic high school spring workout', 'Girls'],
    ['boys-bballshootout-2020', 480, 640, 'Magic boys at the BBallShootout tournament', 'Boys'],
    ['girls-spooky-nook-2nd', 900, 600, 'Lady Magic with the hardware', 'Girls'],
    ['boys-5th-champions', 900, 600, 'Magic boys with the trophies', 'Boys'],
    ['girls-villanova', 900, 600, 'Magic girls already thinking college ball', 'Girls'],
    ['camp-speaker-addison', 900, 600, 'Camp speaker Rafael Addison', 'Camp'],
    ['camp-group-2', 900, 600, 'Magic Basketball Camp', 'Camp'],
    ['boys-team-2020', 480, 640, 'NJ Magic boys team', 'Boys'],
    ['girls-5th-2018', 1030, 370, 'Lady Magic 5th grade', 'Girls'],
    ['boys-original', 900, 600, 'One of the original strong Magic teams', 'Boys'],
    ['lady-magic-comets-2', 640, 480, 'Lady Magic at the Suburban Philly Comets Tournament', 'Tournaments'],
    ['boys-11u-champions', 800, 600, 'Magic boys in the champions shirts', 'Boys'],
    ['girls-6th-champs-2017', 1030, 370, 'Lady Magic 6th grade', 'Girls'],
    ['camp-drill', 900, 600, 'Magic camp training drill', 'Camp'],
    ['boys-outdoor-2020', 472, 600, 'Magic boys at an outdoor tournament', 'Boys'],
    ['girls-6th-black', 640, 900, 'Lady Magic Black', 'Girls'],
    ['camp-girls-serious', 900, 600, 'Magic camp: the girls get serious', 'Camp'],
    ['lady-magic-gym', 640, 480, 'Lady Magic', 'Girls'],
    ['boys-5th', 640, 900, 'Magic boys team', 'Boys'],
    ['camp-with-coaches', 900, 600, 'Campers with the coaches', 'Camp'],
    ['girls-training', 900, 600, 'Magic girls in training', 'Girls'],
    ['mini-magic-wide', 1030, 370, 'NJ Mini Magic, first season', 'Girls'],
    ['camp-group-1', 900, 600, 'Magic Basketball Camp', 'Camp'],
    ['lady-magic-chicago-dinner', 640, 480, 'Lady Magic team dinner in Chicago', 'Girls'],
    ['camp-boys-girls', 900, 600, 'Magic Basketball Camp', 'Camp'],
    ['camp-staff', 640, 900, 'Magic coaches and camp staff', 'Camp'],
    ['boys-4th-grade-shootout', 1030, 370, 'Magic 4th grade boys at BBallShootout', 'Boys'],
    ['camp-group-3', 900, 600, 'Magic Basketball Camp', 'Camp']
  ],

  /* SAMPLE ONLY. Made up to show how a schedule and a player page would look. */
  sample: {
    week: [['Tuesday', '6:00 to 7:30 pm', 'Practice'], ['Thursday', '6:00 to 7:30 pm', 'Practice'], ['Sunday', '5:00 to 6:30 pm', 'Third option practice']],
    weekends: [
      { d: '2027-04-10', t: 'Local tournament', where: 'North Jersey', games: '3 games' },
      { d: '2027-04-24', t: 'Local tournament', where: 'Morris County', games: '3 games' },
      { d: '2027-05-08', t: 'Tournament weekend', where: 'Central Jersey', games: '3 to 4 games' },
      { d: '2027-05-22', t: 'Tournament weekend', where: 'Pennsylvania', games: '3 to 4 games' },
      { d: '2027-06-05', t: 'Season finale tournament', where: 'North Jersey', games: '3 games' }
    ],
    player: {
      name: 'Sample Player', initials: 'SP', number: '00', grade: '10th Grade', gradYear: 2029, pos: 'Guard', height: '5\'8"', team: 'High School',
      line: [['GP', '12'], ['PPG', '11.4'], ['RPG', '3.8'], ['APG', '4.1'], ['SPG', '2.2'], ['3PT', '36%'], ['FT', '78%']],
      log: [['Local tournament, game 1', '14', '4', '5'], ['Local tournament, game 2', '9', '3', '6'], ['Local tournament, final', '17', '5', '3']]
    }
  }
};
