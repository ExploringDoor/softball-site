/* BullDawgs Basketball Club sample site. All content. Real items come from dawgsclub.com as read on Dec 24, 2026. */
window.BDC = {
  club: {
    name: 'BullDawgs Basketball Club',
    short: 'BullDawgs',
    city: 'San Francisco, California',
    since: 1996,
    contact: 'Alfonso Joo',
    phone: '650-267-3678',
    email: 'alfonsojoo@yahoo.com',
    gear: 'https://shop.gearupwithus.com/bulldawgs-basketball-club',
    facebook: 'https://www.facebook.com/profile.php?id=100062979741588',
    aauCode: 'UQQ5GQGVU',
    aauFee: 24,
    home: { name: 'City College of San Francisco, Wellness Center', addr: '50 Frida Way, San Francisco, CA', note: 'Across from Lick-Wilmerding High School on Ocean Avenue' }
  },

  season: {
    name: 'Winter 2026.27',
    start: '2026-11-30', end: '2027-02-09',
    breakNote: 'Holiday break December 16 to January 3',
    seasons: [
      ['Spring / Summer', 'February through June, with July tournament travel'],
      ['Fall', 'Late August to mid November'],
      ['Winter', 'December through February']
    ]
  },

  programs: [
    { id: 'academy', name: 'BullDawgs Academy', who: 'Kindergarten to 3rd grade', text: 'Ball handling, shooting and passing, plus a positive attitude, work ethic and a feel for the game. Skill work with a first look at offensive and defensive sets. The goal is to spark an interest in basketball and have fun while staying competitive. Scrimmages and possible games inside the BullDawgs Tournament Series.' },
    { id: 'local', name: 'Local teams', who: '3rd to 8th grade', text: 'Stronger fundamentals and a first look at game strategy. Man to man principles, rotations and decision making through a Read and React system that gets players ready for school ball. Teams play 5 or more local BullDawgs tournaments at Level 1 or 2. Optional travel tournaments may be offered when rosters allow.' },
    { id: 'travel', name: 'Travel teams', who: '4th to 8th grade', text: 'For serious players ready for the next step. More commitment in practice, training and competition, against top level talent. Level 1 divisions in the BullDawgs Tournament Series plus select overnight trips: Southern California, Reno, Las Vegas, Chicago. The goal is clear: be ready for varsity by the time you reach high school.' },
    { id: 'national', name: 'High School Girls National', who: 'High school girls', text: 'An independent national circuit built for exposure. Games in front of college coaches, recruiting services and media, against national competition that mirrors the college game. Team camps, strength and conditioning, college visits and exposure camps are part of the plan.' }
  ],

  evaluate: ['Ball handling', 'Shooting', 'Passing', 'Game knowledge', 'Attitude', 'Work ethic', 'Academic performance'],

  practices: [
    { side: 'Girls', rows: [
      ['Monday', '3rd Grade', '6:00 to 7:30 pm', 'Courts 1 and 2'],
      ['Monday', '4th Grade', '6:00 to 7:30 pm', 'Courts 1 and 2'],
      ['Tuesday', '3rd Grade', '6:00 to 7:30 pm', ''],
      ['Tuesday', '4th Grade', '6:00 to 7:30 pm', ''],
      ['Tuesday', '5th Grade', '6:00 to 7:30 pm', ''],
      ['Tuesday', '6th / 7th Grade', '7:30 to 9:00 pm', 'Court 3'],
      ['Tuesday', '7th / 8th Grade', '7:30 to 9:00 pm', 'Court 2']
    ] },
    { side: 'Boys', rows: [
      ['Monday', '4th to 6th Grade', '6:00 to 7:30 pm', 'Court 3'],
      ['Monday', '7th / 8th Grade', '7:30 to 9:00 pm', 'Courts 1 and 2'],
      ['Tuesday', '7th / 8th Grade', '7:30 to 9:00 pm', 'Court 1']
    ] }
  ],

  /* Sunday of Holiday Hoops as posted on the club's Weekend Schedule page. */
  weekend: {
    title: 'Holiday Hoops, Sunday December 13, 2026',
    games: [
      ['Girls 5th', '8:55 am', 'City 2', 'Mt Carmel 6'],
      ['Girls 6th', '9:50 am', 'City 2', 'MRC'],
      ['Girls 4th White', '10:45 am', 'City 3', 'Mt Carmel 6'],
      ['Girls 6th', '11:40 am', 'City 1', 'PRO Norcal'],
      ['Girls 3rd / 4th Blue', '11:40 am', 'City 3', 'Shark City 5/6'],
      ['Girls 4th White', '12:35 pm', 'City 3', 'MRC 4/5'],
      ['Girls 7th / 8th', '1:30 pm', 'City 1', 'Team Kidd EB'],
      ['Girls 3rd / 4th Blue', '2:25 pm', 'City 3', 'MRC 4/5'],
      ['Girls 7th / 8th', '3:20 pm', 'City 1', 'MRC']
    ],
    marks: [['Girls 6th', '1 and 0'], ['Girls 3rd / 4th Blue', '1 and 0'], ['Girls 5th', '1 and 1']]
  },

  gyms: [
    { id: 'ccsf', name: 'City College of San Francisco', addr: '50 Frida Way, San Francisco, CA', note: 'Wellness Center. Home gym for practices, 3 courts. Enter off Ocean Avenue.', home: true },
    { id: 'si', name: 'St. Ignatius College Prep', addr: '2001 37th Avenue, San Francisco, CA 94116' },
    { id: 'jefferson', name: 'Jefferson High School', addr: '6996 Mission Street, Daly City, CA 94014' },
    { id: 'westmoor', name: 'Westmoor High School', addr: '131 Westmoor Avenue, Daly City, CA 94015' },
    { id: 'pollicita', name: 'Pollicita Middle School', addr: '550 E Market Street, Daly City, CA' },
    { id: 'rivera', name: 'Fernando Rivera Middle School', addr: '1255 Southgate Avenue, Daly City, CA' },
    { id: 'ssf', name: 'South San Francisco High School', addr: '400 B Street, South San Francisco, CA' },
    { id: 'oceana', name: 'Oceana High School', addr: '401 Paloma Avenue, Pacifica, CA 94044' },
    { id: 'terranova', name: 'Terra Nova High School', addr: '1450 Terra Nova Boulevard, Pacifica, CA' },
    { id: 'lacy', name: 'Ingrid B. Lacy Middle School', addr: '1427 Palmetto Avenue, Pacifica, CA 94044' },
    { id: 'goodshepherd', name: 'Good Shepherd School', addr: '909 Oceana Boulevard, Pacifica, CA' },
    { id: 'smhs', name: 'San Mateo High School', addr: '506 N Delaware Street, San Mateo, CA' },
    { id: 'csm', name: 'College of San Mateo', addr: '1700 W Hillsdale Boulevard, San Mateo, CA' },
    { id: 'sequoia', name: 'Sequoia High School', addr: '1201 Brewster Avenue, Redwood City, CA 94062' },
    { id: 'redwood', name: 'Redwood High School', addr: '1968 Old County Road, Redwood City, CA' },
    { id: 'arrillaga', name: 'Arrillaga Family Gymnasium', addr: '600 Alma Street, Menlo Park, CA 94025' },
    { id: 'menlo', name: 'Menlo College', addr: '1000 El Camino Real, Atherton, CA 94027' },
    { id: 'stfrancis', name: 'St. Francis High School', addr: '1885 Miramonte Avenue, Mountain View, CA' }
  ],

  /* 2026 BullDawgs Tournament Series, from the club's three season graphics and each event page. */
  series: {
    price: 325, multi: 275, multiFrom: 3,
    admission: 'Spectators: $15 adults per day, $5 youth.',
    doors: 'Gym doors open at 7:45 am.',
    includes: ['3 game guarantee', '4 to 8 team divisions', 'High school rules', 'Official referees', 'Score keepers', 'A gym manager at every site', '1st place team awards'],
    rules: [
      ['Game format', 'Four 9 minute quarters on a running clock. The clock stops in the last minute of the 2nd and 4th quarters. With a 15 point lead in the 4th it keeps running. Halftime is 2 minutes.'],
      ['Fouls', 'Bonus on the 5th team foul each quarter. Team fouls reset every quarter. A player is out on the 5th personal foul.'],
      ['Free throws', 'A standard shooting foul is 1 free throw worth 2 points. Final 2 minutes: all free throws are shot live.'],
      ['Overtime', 'One 1 minute stop time period. Double overtime is sudden death.'],
      ['Timeouts', 'Two per half. They do not carry over.'],
      ['Shot clock', 'High school divisions in the fall use a 30 second shot clock at certain gyms.'],
      ['Sportsmanship', 'Coaches, if you are up 25, do not press.'],
      ['Tie breakers', 'Head to head, then point differential (15 point cap per game), then total points allowed.'],
      ['Uniforms', 'Home team wears light, visitors wear dark.'],
      ['Eligibility', 'A player may play for one club in a tournament. Grade is the grade for the current school year.']
    ],
    events: [
      { id: 'dream-it', name: 'Dream It', part: 'Spring', start: '2026-01-10', end: '2026-01-11', div: 'Boys and girls, 4th to 8th grade, Level 1 or 2', sites: ['City College of San Francisco, 3 courts'], dir: 'Alfonso Joo', link: 'https://basketball.exposureevents.com/256238/dream-it-2026' },
      { id: 'triple-threat', name: 'Triple Threat', part: 'Spring', start: '2026-02-07', end: '2026-02-07', div: 'Boys and girls, 3rd to 8th grade, Level 1 or 2', sites: ['City College of San Francisco, Wellness Center'], dir: 'Alfonso Joo', note: 'Ran as a Saturday only shootout: 2 games for $200.', flat: 200 },
      { id: 'lets-get-it-started', name: 'Lets Get It Started', part: 'Spring', start: '2026-03-14', end: '2026-03-15', div: 'Boys and girls, 3rd to 8th grade, Level 1 or 2', sites: ['City College of San Francisco', 'Peninsula gyms'], dir: 'Alfonso Joo' },
      { id: 'spring-shootout-1', name: 'Spring Shoot-Out I', part: 'Spring', start: '2026-03-28', end: '2026-03-29', div: 'Boys and girls, 2nd grade to varsity, Levels 1 to 3', sites: ['City College of San Francisco, 3 courts', 'St. Ignatius, 3 courts', 'Daly City and Peninsula gyms'], dir: 'Alfonso Joo', note: 'Run with Peninsula Gold.' },
      { id: 'spring-shootout-2', name: 'Spring Shoot-Out II', part: 'Spring', start: '2026-04-11', end: '2026-04-12', div: 'Boys and girls, 3rd grade to varsity', sites: ['St. Ignatius College Prep, 3 courts', 'Sequoia High School, 4 courts'], dir: 'Alfonso Joo' },
      { id: 'bay-area-battle', name: 'Bay Area Battle', part: 'Spring', start: '2026-04-25', end: '2026-04-26', div: 'Boys and girls, 2nd grade to varsity', sites: ['City College of San Francisco', 'Surrounding Peninsula gyms'], dir: 'Stevie Joo' },
      { id: 'hirashima', name: 'Darrell Hirashima Classic', part: 'Summer', start: '2026-05-02', end: '2026-05-03', div: 'Boys and girls, 3rd grade to varsity', sites: ['Sequoia High School, 4 courts', 'Red Morton Center, Redwood City', 'Terra Nova High School', 'Oceana High School'], dir: 'Alfonso Joo' },
      { id: 'pacific-championships', name: 'Pacific Championships', part: 'Summer', start: '2026-05-16', end: '2026-05-17', div: 'Boys 3rd grade to varsity, girls 3rd / 4th grade to varsity', sites: ['St. Ignatius College Prep, 2 courts', 'Oceana High School', 'Terra Nova High School'], dir: 'Stevie Joo', note: 'Weekend spectator pass: $25.' },
      { id: 'thaddeus-tran', name: 'Thaddeus Tran Memorial', part: 'Summer', start: '2026-06-06', end: '2026-06-07', div: 'Boys and girls, 3rd grade to varsity', sites: ['Sequoia High School', 'Terra Nova High School', 'Oceana High School'], dir: 'Stevie Joo', note: 'Run each year with the Tran family. Proceeds go to cancer research. The club says it is back in 2027.' },
      { id: 'summer-in-the-city', name: 'Summer in the City', part: 'Summer', start: '2026-06-13', end: '2026-06-14', div: 'Boys and girls, 3rd grade to varsity', sites: ['St. Ignatius College Prep', 'Jefferson High School', 'Terra Nova High School', 'Oceana High School'], dir: 'Stevie Joo', note: 'Run with Peninsula Gold.', link: 'https://basketball.exposureevents.com/269988/bulldawgs-summer-in-the-city-2026/schedule' },
      { id: 'bring-it', name: 'Bring It', part: 'Summer', start: '2026-07-18', end: '2026-07-19', div: 'Boys and girls, 3rd grade to varsity', sites: ['City College of San Francisco, 3 courts'], dir: 'Stevie Joo' },
      { id: 'whos-got-next', noMulti: true, name: "Who's Got Next", part: 'Fall / Winter', start: '2026-09-12', end: '2026-09-13', div: 'Boys 2nd grade to varsity, girls 3rd grade to varsity', sites: ['City College of San Francisco', 'Terra Nova High School', 'Jefferson High School'], dir: 'Alfonso Joo' },
      { id: 'scared-straight', noMulti: true, name: 'Scared Straight', part: 'Fall / Winter', start: '2026-10-10', end: '2026-10-11', div: 'Boys 2nd grade to varsity, girls 3rd grade to varsity', sites: ['City College of San Francisco', 'Terra Nova High School', 'Oceana High School', 'Jefferson High School'], dir: 'Alfonso Joo', note: 'Shot clocks ran on Courts 1 and 2 at City College.' },
      { id: 'fall-classic', noMulti: true, priceNote: 'The club did not post a page for this weekend, so the series price is shown.', name: 'Fall Classic', part: 'Fall / Winter', start: '2026-10-17', end: '2026-10-18', div: 'Boys 3rd grade to varsity, girls 4th grade to varsity', sites: ['San Francisco, Peninsula and Redwood City gyms'], dir: '' },
      { id: 'dawgs-got-your-back', noMulti: true, name: 'Dawgs Got Your Back', part: 'Fall / Winter', start: '2026-11-14', end: '2026-11-15', div: 'Boys and girls, 3rd to 8th grade. Club Level 1 or 2, school division A / B', sites: ['City College of San Francisco', 'Terra Nova High School'], dir: 'Alfonso Joo' },
      { id: 'holiday-hoops', multiFrom: 4, name: 'Holiday Hoops', part: 'Fall / Winter', start: '2026-12-12', end: '2026-12-13', div: 'Boys and girls club teams, 3rd to 8th grade, Level 1 or 2. School teams (PPSL / CYO) welcome', sites: ['City College of San Francisco', 'Surrounding gyms'], dir: 'Stevie Joo', note: 'Official state qualifier: top teams in each division qualify for the 2027 NorCal Middle School Basketball Championship, February 19 to 21 in Roseville.', link: 'https://basketball.exposureevents.com/256963/bulldawgs-holiday-hoops-25' }
    ]
  },

  /* High school girls national team: the last season the club posted (2025). */
  national: {
    team: 'BullDawgs Black 17U, National',
    provides: ['Uniforms', 'Tournament fees', 'Coaches'],
    y2025: [
      ['March 11', 'Weekly practice starts'],
      ['March 16', 'Intro and team workout'],
      ['April 12 to 13', 'BullDawgs Series, local'],
      ['April 25 to 27', 'Elite is Earned, Roseville', 'NCAA viewing'],
      ['May 3 to 4', 'Hirashima Tournament, SF / Peninsula'],
      ['May 10', 'BullDawgs / Bay City "City Shoot Out"'],
      ['May 16 to 18', 'Roseville', 'NCAA viewing'],
      ['May 24 to 26', 'AAU Conference Championships, Bay Area'],
      ['June 7 to 8', 'BullDawgs Tournament'],
      ['July 4 to 6', 'Global Games, Oahu, Hawaii'],
      ['July 11 to 14', 'Nike TOC, Las Vegas', 'NCAA viewing'],
      ['July 18 to 21', 'Southern California', 'NCAA viewing']
    ],
    stops: ['Nike Tournament of Champions, Chicago', 'Tournament of Champions, Las Vegas', 'TOC Spring Classic, Phoenix', 'End of Trails, Oregon', 'Elite is Earned, Bay Area and Roseville', 'Pacific Rim Championship, Hawaii', 'Rocky Mountain Showcase, Salt Lake City', 'Memorial Day, Reno', 'Global Games, Oahu'],
    camps: ['UC Santa Barbara', 'UC San Diego', 'UC Santa Cruz', 'Cal Poly', 'Sonoma State', 'Menlo College', 'Chapman', 'Redlands', 'Puget Sound', 'Pomona-Pitzer', "Saint Mary's team camp"],
    tips: [
      ['Grades matter', 'A coach cannot use a player who is not eligible. Take care of the classroom first and more doors open.'],
      ['Attitude counts', 'Coaches watch how you treat teammates, officials and your own bench. They notice.'],
      ['Test early', 'If a school asks for the SAT or ACT, take it junior year so there is time to take it again.'],
      ['Send your information', 'Coaches cannot recruit a player they do not know exists. Send film and a short resume to the programs you like.'],
      ['Make the first call', 'You can call a coach or visit a campus whenever you want. Do not wait to be found.']
    ]
  },

  coaches: [
    { id: 'alfonso-joo', name: 'Alfonso Joo', role: 'Coach and Tournament Director', bio: ['The name on every BullDawgs page and the contact for the club and its Tournament Series. Players and staff call him Coach Fonz.'] },
    { id: 'stevie-joo', name: 'Stevie Joo', role: 'Coach and Tournament Director', bio: ['Coaches with the club and directs events across the Tournament Series, including Bay Area Battle, Pacific Championships, Bring It and Holiday Hoops in 2026.'] },
    { id: 'renee-robinson', name: 'Renee Robinson', role: 'Lead Trainer', bio: ['A former professional athlete and the CEO and Director of DroppinDimes, Inc., a nonprofit that works with young women through basketball. A Bay Area native, Renee led Sacred Heart Prep in Atherton to four straight California State Championships.', 'At the University of Virginia she earned All-ACC, ACC All-Defensive and ACC All-Freshman honors before the Indiana Fever selected her in the 2000 WNBA Draft.', 'She has trained Bay Area players for more than two decades and teaches individual skill mastery ahead of complicated plays. She is also a collegiate official and Coordinator of Officials for the AAU, and the officials assignor for BullDawgs tournaments.'], facts: ['2000 WNBA Draft, Indiana Fever', 'All-ACC at Virginia', '4 state titles at Sacred Heart Prep'] },
    { id: 'junior-paaga', name: 'Junior Paaga', role: 'Coach', bio: ['Coaching basketball since 2000, from the youth level through high school. Since 2010 he has trained and coached AAU players with one focus: disciplined, competitive athletes with a true Dawg Mentality.', 'Fundamentals, basketball IQ, defensive toughness, accountability and relentless effort come first. He also coaches at South San Francisco High School.'], facts: ['Coaching since 2000', 'South San Francisco High School'] },
    { id: 'zach-stevenson', name: 'Zach Stevenson', role: 'Coach', bio: ['A former high school coach who has developed players in AAU, international Asian leagues and The Basketball League (TBL). Since 2019 he has worked full time as a professional basketball trainer, taking athletes from first skills to the pro level in the U.S. and abroad.', 'Based in San Jose, he founded a training facility that puts skill work, athletic performance, strength and basketball intelligence under one roof.'], facts: ['Full time trainer since 2019', 'Founder of a San Jose training facility'] },
    { id: 'kimi-aoki', name: 'Kimi Aoki', role: 'Assistant Coach', bio: ['Played high school and AAU basketball for three former professional and Olympic gold medalist players and two California State High School Coaches of the Year.', 'Now she passes on what those coaches taught her. Her focus is smart, skilled players who keep a balance between sports and life, with sportsmanship, teamwork and character at the center.'] },
    { id: 'jaisa-gamble', name: 'Jaisa Gamble', role: 'Coach', bio: ['From San Bruno and Capuchino High School, where she was a captain on the 2020-21 team that won the school\'s first conference championship since 1979.', 'Her college road ran through UC San Diego, Laney College, Alaska Anchorage and a final graduate season of Division I basketball at Fresno State, where she was a team captain, a starter and an All-Defensive Team pick in the Mountain West.', 'She has known Coach Fonz since she was about 12 and came on board to give back to the kids in her own community.'], facts: ['Division I at Fresno State', 'Mountain West All-Defensive Team', 'Capuchino High School, San Bruno'] },
    { id: 'tiffany-mariano', name: 'Tiffany Mariano', role: 'Coach', bio: [] },
    { id: 'maddy-bader', name: 'Maddy Bader', role: 'Coach', bio: [] },
    { id: 'kiki-afeaki', name: 'KiKi Afeaki', role: 'Coach', bio: [] },
    { id: 'coach-sean', name: 'Coach Sean', role: 'Coach', bio: [] },
    { id: 'coach-alison', name: 'Coach Alison', role: 'Coach', bio: [] }
  ],

  supporters: [['Uni Pizzeria and Grill', 'https://www.unipizzeria.com/'], ['Fifty Hills Real Estate', 'https://fiftyhills.com/agents/stevie-joo']],

  news: [
    { id: 'winter', tag: 'Season', title: 'Winter season runs November 30 to February 9', text: 'Boys 4th to 8th grade and girls 3rd to 8th grade are on the floor Monday and Tuesday nights at the City College of San Francisco Wellness Center. Holiday break is December 16 to January 3.', link: ['schedule.html', 'Practice times'] },
    { id: 'series27', tag: 'Tournaments', title: 'The 2027 Tournament Series is coming', text: 'Sixteen weekends ran in 2026, from Dream It in January to Holiday Hoops in December. The club says the 2027 series is on the way.', link: ['tournaments.html', 'See the series'] },
    { id: 'qualifier', tag: 'Tournaments', title: 'Holiday Hoops was an official state qualifier', text: 'Top teams in each division at Holiday Hoops, December 12 and 13, qualify for the 2027 NorCal Middle School Basketball Championship, February 19 to 21 in Roseville.', link: ['tournament.html?id=holiday-hoops', 'Holiday Hoops'] },
    { id: 'thirty', tag: 'Club', title: 'Thirty years of Dawgs: 1996 to 2026', text: 'A Pacific AAU club since 1996. The club marked the year with a 30th anniversary crest.', link: ['about.html', 'About the club'] },
    { id: 'college', tag: 'Alumni', title: 'Six more Dawgs on the college list', text: 'The newest names on the club\'s college list: Nisha Zemlin (Claremont McKenna), Tae Wolford and Mae Wolford (Sierra College), Lauryn Lacap (Occidental), Kenedi Nomura (Puget Sound) and Kiana Chavez (Skyline College).', link: ['alumni.html', 'College players'] },
    { id: 'jaisa', tag: 'Coaches', title: 'Jaisa Gamble joins the staff', text: 'The San Bruno native finished her college career in Division I at Fresno State and is now coaching BullDawgs.', link: ['coaches.html#jaisa-gamble', 'Meet the coaches'] },
    { id: 'aau', tag: 'Families', title: 'AAU membership year: September 1, 2026 to August 31, 2027', text: 'Every BullDawgs player needs a current AAU membership before practices or games. It costs $24 for the year and uses the club code.', link: ['register.html#aau', 'How to join AAU'] }
  ],

  /* Shown only on player.html. Not a real person. */
  samplePlayer: { name: 'Sample Player', pos: 'Guard', klass: 'Class of 2028', team: 'High School Girls National' },

  teams: [
    {"id": "g3-blue", "side": "Girls", "name": "3rd Grade Blue", "grade": "3rd", "level": "Academy", "practice": ["Monday 6:00 to 7:30 pm", "Tuesday 6:00 to 7:30 pm"], "roster": ["Remi L.", "Jasmine S.", "Mila W.", "Solei B.", "Mila K.", "Morgan W.", "Sasha L.", "Emanilia M.", "Psalms M.", "Chloe T."]},
    {"id": "g3-black", "side": "Girls", "name": "3rd Grade Black", "grade": "3rd", "level": "Mid level", "practice": ["Monday 6:00 to 7:30 pm", "Tuesday 6:00 to 7:30 pm"], "roster": ["Audrey T.", "Vanessa D.", "Jamie C.", "Jaelyn I.", "Logan C.", "Reina T.", "Alexandra G.", "Jacky W.", "Noemi C.", "Harper P."]},
    {"id": "g4", "side": "Girls", "name": "4th Grade", "grade": "4th", "level": "", "practice": ["Monday 6:00 to 7:30 pm", "Tuesday 6:00 to 7:30 pm"], "roster": ["Analoa I.", "Jordan B.", "Kassidy D.", "Sophia L.", "Izzy T.", "Isabella L.", "Alison L.", "Zola D.", "Kasumi G.", "Eunice X.", "Baya H.", "Jaymee I.", "Helen N.", "Amelia N.", "Asa F.", "Anwesha H.", "Juliette L."]},
    {"id": "g5", "side": "Girls", "name": "5th Grade Attack", "grade": "5th", "level": "", "practice": ["Tuesday 6:00 to 7:30 pm"], "roster": ["Katie W.", "Karli W.", "Emma P.", "Nayeli C.", "Kiana X.", "Melina G.", "Aubrey W.", "Alfeilia O.", "Bella G."], "result": "1 and 1 on Sunday at Holiday Hoops, December 13"},
    {"id": "g6", "side": "Girls", "name": "6th Grade Attack", "grade": "6th", "level": "Competitive", "practice": ["Tuesday 7:30 to 9:00 pm, Court 3"], "roster": ["Faith C.", "Gabriella R.", "Lose' T.", "Madeline T.", "Kayla Y.", "Alexis W.", "Sabina W.", "Penelope K.", "Kiannah J."], "result": "Won its Holiday Hoops opener, December 13"},
    {"id": "g7", "side": "Girls", "name": "BullDawg 7th", "grade": "7th", "level": "", "practice": ["Tuesday 7:30 to 9:00 pm"], "roster": ["Presley N.", "Brooklyn M.", "Alexa R.", "Aryanna D.", "Kayleen P.", "Luna G.", "Audrey T."]},
    {"id": "g8", "side": "Girls", "name": "BullDawg 8th", "grade": "8th", "level": "", "practice": ["Tuesday 7:30 to 9:00 pm, Court 2"], "roster": ["Ehlani S.", "Hayley S.", "Jasmine J.", "Tehmia T.", "CeAnn H.", "Mia M.", "Morgan W.", "Emma K.", "Vanessa L."]},
    {"id": "b-k3", "side": "Boys", "name": "K to 3rd Grade", "grade": "K to 3rd", "level": "Academy", "note": "Two teams, as the club lists them.", "practice": [], "roster": ["Aiden M.", "Aiden O.", "Bear H.", "Brayden W.", "Cameron C.", "Cass I.", "Daechen L.", "Jackson F.", "Jacob J.", "Jaxon M.", "Josh G.", "Julian M.", "Kayson V.", "Myles A.", "Renzo C.", "Tayden C.", "Tyson G.", "Xavier S.", "Dillon T."]},
    {"id": "b45", "side": "Boys", "name": "4th and 5th Grade", "grade": "4th / 5th", "level": "Mid level", "practice": ["Monday 6:00 to 7:30 pm, Court 3"], "roster": ["Austin H.", "Carson C.", "Jonas B.", "Kellan V.", "Kyle Z.", "Kylo G.", "Liam I.", "Liam G.", "Quincy P.", "Tobey I.", "Brayden W."]},
    {"id": "b6", "side": "Boys", "name": "6th Grade Black", "grade": "6th", "level": "Mid level", "practice": ["Monday 6:00 to 7:30 pm, Court 3"], "roster": ["Brenden M.", "Joaquin C.", "Jordan I.", "Maxwell B.", "Noah J.", "Nikoli T.", "Parker S.", "Sebastian N.", "Shizuku O.", "Tobin F.", "Tristen C.", "Riyan T."]},
    {"id": "b7-blue", "side": "Boys", "name": "7th Grade Blue", "grade": "7th", "level": "Competitive", "practice": ["Monday 7:30 to 9:00 pm, Courts 1 and 2", "Tuesday 7:30 to 9:00 pm, Court 1"], "roster": ["Zeke L.", "Caleb C.", "Jalen G.", "Kale R.", "Callen C.", "Josh N.", "Cameron D.", "Brendan S.", "Valentino C.", "Sebastian C.", "Matteo A.", "Jackson R.", "Adrian D.", "Mason T.", "Jayden L."]},
    {"id": "b7-black", "side": "Boys", "name": "7th Grade Black", "grade": "7th", "level": "Competitive", "practice": ["Monday 7:30 to 9:00 pm, Courts 1 and 2", "Tuesday 7:30 to 9:00 pm, Court 1"], "roster": ["Tomas C.", "Sebatian S.", "Maddoc S.", "Jayce A.", "Lucas M.", "Luciano S.", "Owen W.", "Kayden W.", "Michael O.", "Aiden L."]},
    {"id": "b8", "side": "Boys", "name": "8th Grade", "grade": "8th", "level": "Mid level", "practice": ["Monday 7:30 to 9:00 pm, Courts 1 and 2", "Tuesday 7:30 to 9:00 pm, Court 1"], "roster": ["Tyler Y.", "Karston C.", "Kingston L.", "Aymen S.", "Caden L.", "Lincoln B.", "Aaron C.", "Giovanni A."]}
  ],

  /* The club's College Players list. y = year as the club prints it, o = original first all girls team, r = official 2026-27 college roster page where the name was found on Dec 24, 2026. */
  alumni: [
    {"n": "Nisha Zemlin", "r": "https://cmsathletics.org/sports/womens-basketball/roster", "c": "Claremont McKenna", "y": 2026, "o": 0},
    {"n": "Tae Wolford", "c": "Sierra College", "y": 2026, "o": 0},
    {"n": "Mae Wolford", "c": "Sierra College", "y": 2026, "o": 0},
    {"n": "Lauryn Lacap", "r": "https://oxyathletics.com/sports/womens-basketball/roster", "c": "Occidental College", "y": 2026, "o": 0},
    {"n": "Kenedi Nomura", "r": "https://loggerathletics.com/sports/womens-basketball/roster", "c": "University of Puget Sound", "y": 2026, "o": 0},
    {"n": "Kiana Chavez", "c": "Skyline College", "y": 2026, "o": 0},
    {"n": "Esabel Utsuji", "c": "Cal Lutheran", "y": 2025, "o": 0},
    {"n": "Ruiqi Liu", "r": "https://athletics.uchicago.edu/sports/womens-basketball/roster", "c": "University of Chicago", "y": 2025, "o": 0},
    {"n": "Cameryn Ngo", "c": "Pacific University (Oregon)", "y": 2025, "o": 0},
    {"n": "Isabella Lo", "r": "https://gocaltech.com/sports/womens-basketball/roster", "c": "Caltech", "y": 2025, "o": 0},
    {"n": "Lexi Carson", "c": "Skyline College", "y": 2025, "o": 0},
    {"n": "Madison Eade", "c": "Cal Poly", "y": 2025, "o": 0},
    {"n": "Aniyah Versosa", "r": "https://dominicanathletics.com/sports/womens-basketball/roster", "c": "Dominican University", "y": 2025, "o": 0},
    {"n": "Claire Galbo", "c": "UC Santa Cruz", "y": 2024, "o": 0},
    {"n": "Maddy Bader", "r": "https://menloathletics.com/sports/womens-basketball/roster", "c": "Menlo College", "y": 2024, "o": 0},
    {"n": "Jemma Lacap", "r": "https://chapmanathletics.com/sports/womens-basketball/roster", "c": "Chapman University", "y": 2024, "o": 0},
    {"n": "Elana Weisman", "c": "Bucknell University", "y": 2024, "o": 0},
    {"n": "Leilani Blecha", "c": "UC Merced", "y": 2023, "o": 0},
    {"n": "Tara Ushiro", "r": "https://athletics.georgefox.edu/sports/womens-basketball/roster", "c": "George Fox University", "y": 2023, "o": 0},
    {"n": "Malea Scobie", "c": "CCSF / SF State", "y": 2023, "o": 0},
    {"n": "Makena Nitao", "r": "https://chapmanathletics.com/sports/womens-basketball/roster", "c": "Chapman University", "y": 2023, "o": 0},
    {"n": "Ciara Lu", "r": "https://chapmanathletics.com/sports/womens-basketball/roster", "c": "Chapman University", "y": 2023, "o": 0},
    {"n": "Ava Uhrich", "c": "Southern Utah", "y": 2023, "o": 0},
    {"n": "Olivia Williams", "c": "UC Irvine / USF", "y": 2021, "o": 0},
    {"n": "Alex Salise", "c": "Dominican University", "y": 2021, "o": 0},
    {"n": "Emily Jones", "c": "Morgan State", "y": 2021, "o": 0},
    {"n": "Starla Murillo", "c": "University of Redlands", "y": 2020, "o": 0},
    {"n": "Rachel Harvey", "c": "Cal State Northridge", "y": 2020, "o": 0},
    {"n": "Kameron Codding", "c": "Dominican University", "y": 2020, "o": 0},
    {"n": "Hailey Stewart", "c": "Dominican University", "y": null, "o": 0},
    {"n": "Tiare' Paaga", "c": "College of San Mateo", "y": null, "o": 0},
    {"n": "Gabby Rones", "c": "University of Nevada, Reno", "y": null, "o": 0},
    {"n": "Kaysie Watanabe", "c": "Pacific Portland University", "y": null, "o": 0},
    {"n": "Kamryn You Mak", "c": "Middlebury College (basketball and soccer)", "y": null, "o": 0},
    {"n": "Maddie Ennis", "c": "University of the Pacific", "y": null, "o": 0},
    {"n": "Brittney Cedeno", "c": "Dominican University", "y": null, "o": 0},
    {"n": "Haley Jones", "c": "Stanford University", "y": 2019, "o": 0},
    {"n": "Alyssa Downs", "c": "University of Redlands", "y": 2018, "o": 0},
    {"n": "Emily Codding", "c": "Saint Mary's / Oregon State", "y": 2017, "o": 0},
    {"n": "Gabby Williams", "c": "UConn", "y": 2013, "o": 0},
    {"n": "Alayah Bell", "c": "Mission College", "y": null, "o": 0},
    {"n": "Maggie Burke", "c": "Marquette", "y": null, "o": 0},
    {"n": "Julia Guerrero", "c": "Coast Guard Academy", "y": null, "o": 0},
    {"n": "Julia Gibbs", "c": "West Point", "y": null, "o": 0},
    {"n": "Aleah Lauti", "c": "College of San Mateo", "y": null, "o": 0},
    {"n": "Emma Pastorino", "c": "Menlo College", "y": null, "o": 0},
    {"n": "Kimmey Tom", "c": "UC Santa Cruz", "y": null, "o": 0},
    {"n": "Jade Castro", "c": "Dominican University", "y": null, "o": 0},
    {"n": "Marinel Alcantara", "c": "Notre Dame de Namur", "y": null, "o": 0},
    {"n": "Samantha Rudd", "c": "Cal State Stanislaus", "y": null, "o": 0},
    {"n": "Stephanie Rudd", "c": "De Anza College", "y": null, "o": 0},
    {"n": "Jaime Martz", "c": "College of San Mateo", "y": null, "o": 0},
    {"n": "Kendall You Mak", "c": "Wellesley College", "y": null, "o": 0},
    {"n": "Sadie Irvine", "c": "Napa College", "y": null, "o": 0},
    {"n": "Kelly Wong", "c": "Cal Poly", "y": null, "o": 0},
    {"n": "Geeana Summers", "c": "University of the Pacific", "y": null, "o": 0},
    {"n": "Melissa Holland", "c": "Gonzaga", "y": null, "o": 0},
    {"n": "Devon Michaels", "c": "University of La Verne", "y": null, "o": 0},
    {"n": "Rayven Brooks", "c": "Texas Tech", "y": null, "o": 0},
    {"n": "Treyvonna Brooks", "c": "Tennessee Tech", "y": null, "o": 0},
    {"n": "Scarlett Kirk", "c": "Middlebury College (basketball and soccer)", "y": null, "o": 0},
    {"n": "Shelby Barthold", "c": "Claremont McKenna", "y": null, "o": 0},
    {"n": "Tara Baldini", "c": "Santa Rosa College", "y": null, "o": 0},
    {"n": "Tiffany Mariano", "c": "City College of SF / Long Beach State", "y": null, "o": 0},
    {"n": "Vanessa Castillo", "c": "College of San Mateo", "y": null, "o": 1},
    {"n": "Coleen Goeser", "c": "University of Redlands", "y": null, "o": 0},
    {"n": "India Pearce", "c": "Cornell College", "y": null, "o": 0},
    {"n": "Tiffany Pak", "c": "Holy Names", "y": null, "o": 0},
    {"n": "Jenna Yee", "c": "Menlo College", "y": null, "o": 0},
    {"n": "Madison Sowards", "c": "Santa Rosa College", "y": null, "o": 0},
    {"n": "Teylor McMiller", "c": "Humboldt", "y": null, "o": 0},
    {"n": "Corinne Hom", "c": "Hamilton College", "y": null, "o": 0},
    {"n": "Megan McNamara", "c": "UC San Diego (crew)", "y": null, "o": 0},
    {"n": "Kaitlyn Crawley", "c": "Washington University in St. Louis", "y": null, "o": 0},
    {"n": "Aaliyah Sowards", "c": "Menlo College", "y": null, "o": 0},
    {"n": "Dana Michaels", "c": "Sonoma State", "y": null, "o": 0},
    {"n": "Kendall Waters", "c": "Cal Berkeley", "y": null, "o": 0},
    {"n": "Nina Newman", "c": "University of Redlands", "y": null, "o": 0},
    {"n": "Erin Joo", "c": "UC Santa Cruz", "y": null, "o": 1},
    {"n": "Nicky McDonald", "c": "William Jessup University", "y": null, "o": 1},
    {"n": "Miranda Seto", "c": "UC San Diego", "y": null, "o": 1},
    {"n": "Terilyn Moe", "c": "University of Nevada", "y": null, "o": 1},
    {"n": "Artevia Lilomaiava", "c": "Santa Clara University", "y": null, "o": 1},
    {"n": "Cameron Ruby", "c": "Claremont McKenna", "y": null, "o": 1},
    {"n": "Candis Kertson", "c": "Clarke University", "y": null, "o": 1},
    {"n": "Chelsea Bendebel", "c": "Skyline College", "y": null, "o": 1}
  ]
};
