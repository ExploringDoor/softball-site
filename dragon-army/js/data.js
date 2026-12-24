/* Dragon Army Basketball sample site: all content lives here.
   REAL = taken from the club's own public pages (dragonarmynj.wixsite.com/website and @dragonarmybasketball on Instagram), read December 23, 2026.
   SAMPLE = made up to show a feature, and marked Sample on the page. */
window.DAB = {
  club: {
    name: 'Dragon Army Basketball', short: 'Dragon Army',
    line: 'North Jersey\'s premier program for player development',          /* REAL: home page banner */
    since: 2014,                                                              /* REAL: Who We Are */
    area: 'Summit, Livingston and Morristown, New Jersey',
    phone: '908-403-4611', email: 'david@dragonarmynj.com',
    ig: 'https://www.instagram.com/dragonarmybasketball/', igName: '@dragonarmybasketball',
    realSite: 'https://dragonarmynj.wixsite.com/website',
    shop: 'https://dragonarmynj.wixsite.com/website/category/all-products',
    about: [
      'Since 2014, Dragon Army has provided players of all ages the tools to quickly improve their basketball skills, IQ, and athleticism. The growth of our program and the success of our players (on and off the court!) is a testament to the dedication of all our coaches.',
      'Located in North Jersey around the Summit, Livingston and Morristown area, we offer AAU, Summer Camps, and Clinics and Training year round.',
      'As a program, we are determined to develop the complete basketball player. Learn the game, sharpen your skills, and have fun with the game every time you step on the court!'
    ],
    welcome: 'Dragon Army Basketball is a year round hoops program with offerings for players of all abilities. Our philosophy is to offer fun, challenging, and competitive training that translates directly to the game. We create a positive environment in which players can build confidence and have fun learning the game!',
    aau: [
      'Our Boys AAU program offers teams for all levels. We have multiple teams for 1st through 8th grade and a high level high school program.',
      'Our high school teams play Live Period events on the MadeHoops Circuit. Our middle school teams play on the NextGen circuit. We also have B level teams at each age group, playing in competitive tournaments across NJ.',
      'All teams practice at least 2x per week during the fall, winter, spring, and summer seasons. We place a major emphasis on individual skill development and learning advanced team concepts such as movement and spacing. All our teams play man to man defense, with players learning to communicate and think on their feet from a young age.'
    ]
  },

  /* REAL: winter practice grid posted on the club's Tryouts page (image dated October 28, 2026) */
  practices: [
    { day: 'Monday', rows: [['Kirby Gym, Newark Academy', '6:45 to 8:30 pm', '5th and 6th'], ['Kirby Gym, Newark Academy', '8:00 to 9:45 pm', '8th and 9th (practices only for 9th)'], ['Wrightson Gym, Newark Academy', '6:45 to 8:30 pm', '2nd']] },
    { day: 'Tuesday', rows: [['Kirby Gym, Newark Academy', '6:45 to 8:15 pm', '5th and 6th'], ['Kirby Gym, Newark Academy', '8:00 to 9:45 pm', '7th']] },
    { day: 'Wednesday', rows: [['Kirby Gym, Newark Academy', '6:45 to 8:30 pm', '3rd and 4th'], ['Kirby Gym, Newark Academy', '8:00 to 9:45 pm', '8th and 9th (practices only for 9th)'], ['Wrightson Gym, Newark Academy', '6:45 to 8:30 pm', '7th']] },
    { day: 'Thursday', rows: [['Kirby Gym, Newark Academy', '6:45 to 8:15 pm', '2nd, 3rd and 4th'], ['NA (as posted)', '8:00 to 9:30 pm', 'Extra Skills with Asante (5th to 8th)']] },
    { day: 'Sunday', rows: [['Gym not listed', '9:45 to 11:15 am', 'Extra Skills with Asante (5th to 8th)'], ['Ridgedale Middle School', '11:00 am to 12:30 pm', 'Novus Training for High School']] }
  ],

  /* REAL: grades named on the winter tryout flyer and the winter practice grid. Rosters for these grades are not public. */
  grades: [
    { id: 'g2', n: '2', name: '2nd Grade', prac: ['Monday, 6:45 to 8:30 pm, Wrightson Gym', 'Thursday, 6:45 to 8:15 pm, Kirby Gym'], tryout: 'Monday, November 23 and Tuesday, November 24' },
    { id: 'g3', n: '3', name: '3rd Grade', prac: ['Wednesday, 6:45 to 8:30 pm, Kirby Gym', 'Thursday, 6:45 to 8:15 pm, Kirby Gym'], tryout: 'Friday, November 20, Monday, November 23 and Tuesday, November 24' },
    { id: 'g4', n: '4', name: '4th Grade', prac: ['Wednesday, 6:45 to 8:30 pm, Kirby Gym', 'Thursday, 6:45 to 8:15 pm, Kirby Gym'], tryout: 'Friday, November 20 and Tuesday, November 24' },
    { id: 'g5', n: '5', name: '5th Grade', prac: ['Monday, 6:45 to 8:30 pm, Kirby Gym', 'Tuesday, 6:45 to 8:15 pm, Kirby Gym'], tryout: 'Friday, November 20, Monday, November 23 and Tuesday, November 24', extra: true },
    { id: 'g6', n: '6', name: '6th Grade', prac: ['Monday, 6:45 to 8:30 pm, Kirby Gym', 'Tuesday, 6:45 to 8:15 pm, Kirby Gym'], tryout: 'Friday, November 20, Monday, November 23 and Tuesday, November 24', extra: true },
    { id: 'g7', n: '7', name: '7th Grade', prac: ['Tuesday, 8:00 to 9:45 pm, Kirby Gym', 'Wednesday, 6:45 to 8:30 pm, Wrightson Gym'], tryout: 'Friday, November 20, Monday, November 23 and Tuesday, November 24', extra: true },
    { id: 'g8', n: '8', name: '8th Grade', prac: ['Monday, 8:00 to 9:45 pm, Kirby Gym', 'Wednesday, 8:00 to 9:45 pm, Kirby Gym'], tryout: 'Friday, November 20 and Monday, November 23', extra: true },
    { id: 'g9', n: '9', name: '9th Grade', prac: ['Monday, 8:00 to 9:45 pm, Kirby Gym', 'Wednesday, 8:00 to 9:45 pm, Kirby Gym'], note: 'Winter is practices only for 9th grade.' }
  ],

  /* REAL: spring 2026 high school rosters and game times, from the club's own MADE Hoops graphics on Instagram
     (April 10 and May 12, 2026). Numbers follow the May graphic where the two differ. [number, position, height, name, class] */
  hs: [
    { id: '17u-cc', name: '17U CC', photo: 'hs-team-a', roster: [
      ['12', 'PG', '6\'0"', 'Stageon King', 2027], ['4', 'F', '6\'3"', 'Johan Encarnacion', 2027], ['23', 'F', '6\'6"', 'Jake Ross', 2027], ['13', 'F', '6\'6"', 'Tayshon Brown', 2026],
      ['21', 'F', '6\'2"', 'Bryce Porter', 2027], ['5', 'G', '6\'2"', 'James Robinson', 2027], ['11', 'PG', '6\'0"', 'Sage Kornreich', 2027], ['3', 'PG', '6\'2"', 'Sean Sponheimer', 2027],
      ['22', 'G', '6\'3"', 'Siddhant Bhansali', 2027], ['1', 'G', '6\'2"', 'Yoni Finkelstein', 2027]],
      events: [
        { name: 'MADE Hoops East Mania', where: 'Spooky Nook', when: 'April 10 to 12, 2026', games: ['Friday 8:30 pm, Court 1', 'Saturday 4:40 pm, Court 13', 'Saturday 8:10 pm, Court 6', 'Sunday 3:00 pm, Court 11'] },
        { name: 'MADE Hoops Live Period', where: 'Baltimore Convention Center', when: 'May 15 to 17, 2026', games: ['Friday 2:15 pm, Court 16', 'Saturday 4:40 pm, Court 17', 'Saturday 8:10 pm, Court 17', 'Sunday 9:30 am, Court 18'] }] },
    { id: '17u-mha', name: '17U MHA', photo: 'hs-team-bw', roster: [
      ['1', 'G', '6\'2"', 'Smayan Sanjeev', 2027], ['3', 'PG', '6\'0"', 'Nate Ayediran', 2027], ['15', 'F', '6\'3"', 'Will McNichol', 2027], ['21', 'F', '6\'6"', 'Davion Canzater', 2028],
      ['10', 'C', '6\'4"', 'Asher Nachom', 2027], ['4', 'PG', '5\'10"', 'Matt McElvany', 2027], ['7', 'G', '6\'1"', 'Sean Cullen', 2027]],
      events: [
        { name: 'MADE Hoops East Mania', where: 'Spooky Nook', when: 'April 10 to 12, 2026', games: ['Friday 9:40 pm, Court 11', 'Saturday 5:50 pm, Court 12', 'Saturday 9:20 pm, Court 12', 'Sunday 4:10 pm, Court 7'] },
        { name: 'MADE Hoops Live Period', where: 'Baltimore Convention Center', when: 'May 15 to 17, 2026', games: ['Friday 7:00 pm, Court 7', 'Saturday 9:30 am, Court 20', 'Saturday 11:50 am, Court 20', 'Sunday 8:15 am, Court 10'] }] },
    { id: '16u-cc', name: '16U CC', photo: 'hs-team-fsa', roster: [
      ['3', 'PG', '5\'9"', 'Drew Blankenbaker', 2028], ['0', 'PG', '5\'11"', 'Jack Cleary', 2028], ['20', 'F', '6\'2"', 'James Evra', 2028], ['8', 'F', '6\'2"', 'Kalyan Holland', 2028],
      ['13', 'G', '6\'0"', 'Leo Szostak', 2028], ['2', 'F', '6\'5"', 'London Amsinger', 2028], ['1', 'G', '6\'0"', 'Michael Hill', 2028], ['12', 'F', '6\'2"', 'Zaire McConnell', 2028],
      ['9', 'PG', '5\'9"', 'Lior Rais', 2028], ['10', 'G', '6\'5"', 'Thomas Cookerly', 2029]],
      events: [{ name: 'MADE Hoops East Mania', where: 'Spooky Nook', when: 'April 10 to 12, 2026', games: ['Friday 7:20 pm, Court 18', 'Saturday 4:40 pm, Court 23', 'Saturday 9:20 pm, Court 13', 'Sunday 12:40 pm, Albright'] }] },
    { id: '15u-cc', name: '15U CC', photo: 'hoopgroup-hs', roster: [
      ['20', 'G', '6\'2"', 'Chad Watson', 2029], ['12', 'PG', '5\'10"', 'Max Atlas', 2029], ['15', 'G', '5\'10"', 'Eddie Albarella', 2029], ['22', 'F', '6\'2"', 'Hudson Hindelong', 2029],
      ['10', 'G', '6\'5"', 'Thomas Cookerly', 2029], ['3', 'PG', '5\'8"', 'Allen Matos', 2029], ['8', 'C', '6\'0"', 'Brent Xavier', 2029], ['5', 'PG', '6\'0"', 'Max Dorry', 2029], ['7', 'G', '6\'2"', 'Jay Jackson', 2030]],
      events: [{ name: 'MADE Hoops East Mania', where: 'Spooky Nook', when: 'April 10 to 12, 2026', games: ['Friday 5:00 pm, Court 25', 'Saturday 8:15 am, Court 30', 'Saturday 10:40 am, Court 28', 'Sunday 9:10 am, Court 25'] }] }
  ],
  hsCoaches: 'David Newton and Isaiah Lewis',   /* REAL: named as contact coaches on every roster graphic */

  /* SAMPLE: one made up player to show what a full player page can hold. Not a real person. */
  samplePlayer: {
    name: 'Sample Player', num: '00', pos: 'G', ht: '6\'2"', wt: '175', cls: 2028, team: '17U', school: 'Sample High School', gpa: '3.8',
    avg: [['Games', '24'], ['Points', '14.2'], ['Rebounds', '4.8'], ['Assists', '5.1'], ['Steals', '1.9'], ['3PT %', '38'], ['FT %', '81']],
    log: [['Spring tournament, game 1', '18', '5', '6'], ['Spring tournament, game 2', '11', '4', '7'], ['Spring tournament, game 3', '22', '6', '3'], ['Summer tournament, game 1', '9', '3', '8']],
    notes: 'Lead guard who plays both ends. Comfortable in ball screens, guards the other team\'s best perimeter player.'
  },

  /* REAL: 2026 summer camp lineup from the club's Summer Camps page. Camp prices are not posted there, so the prices below are SAMPLE. */
  camps: {
    intro: 'Dragon Army offers full camps and mini camps for boys and girls, grades 2 through 10. Each week focuses on the development of different skill sets, so each player can focus on their biggest areas of improvement. Our camps have the best mix of high intensity training, innovative games, and fun competitions... 5 straight sold out summers are the proof!',
    days: 'In addition, Dragon Army also offers single day camps for all age groups on days that schools are closed, such as Veterans Day, Presidents Day, MLK day, and more!',
    where: 'Ss. Nicholas, Constantine and Helen Greek Orthodox Church', addr: '80 Laurel Ave, Roseland, NJ',
    list: [
      { id: 'bp', kind: 'Mini camp', name: 'BreakPoint Shooting', when: 'June 23 to 25', hours: '9 am to 1 pm, 3 days', blurb: 'The best shooting camp you can find.', price: 225 },
      { id: 'bb', kind: 'Mini camp', name: 'BodyBlade Movement', when: 'July 6 to 8', hours: '9 am to 1 pm, 3 days', blurb: 'Learning how to move on the court like a top level athlete.', price: 225 },
      { id: 'ep1', kind: 'Mini camp', name: 'Euro Pro', when: 'July 21 to 23', hours: '9 am to 1 pm, 3 days', blurb: 'Well rounded training in the European model. Super unique camp and a huge success when we debuted it in 2025.', price: 225 },
      { id: 'sm', kind: 'Full week', name: 'Scoring Machine', when: 'July 27 to 31', hours: '9 am to 3 pm, Monday to Friday', blurb: 'Our most popular camp each summer.', price: 425 },
      { id: 'pg', kind: 'Full week', name: 'Point Guard Elite', when: 'August 17 to 21', hours: '9 am to 3 pm, Monday to Friday', blurb: 'The most detail oriented curriculum to learn the PG position.', price: 425 },
      { id: 'ep2', kind: 'Mini camp', name: 'Euro Pro', when: 'August 25 to 27', hours: '9 am to 1 pm, 3 days', blurb: 'Second session of the European model camp.', price: 225 }
    ],
    clinic: { id: 'clinic', name: 'Skills clinic', hours: '3 hours focused on a specific area of the game', where: 'Kushner Academy', price: 70 },   /* REAL price: Skills Training page */
    special: 'Special sessions include No School camps, Shooting clinics, Footwork and Movement clinics, and more.'
  },

  /* REAL: winter 2026 tryouts, from the club's flyer */
  tryouts: {
    title: 'Winter AAU Tryouts', where: 'Newark Academy', fee: '$20 cash fee (covers all tryout dates)',
    days: [
      { d: 'Friday, November 20', rows: [['Main Gym', '6:45 to 8:15 pm', '5th and 6th'], ['Main Gym', '8:00 to 9:45 pm', '7th and 8th'], ['Upper Gym', '6:45 to 8:15 pm', '3rd and 4th']] },
      { d: 'Monday, November 23', rows: [['Main Gym', '6:45 to 8:15 pm', '5th and 6th'], ['Main Gym', '8:00 to 9:45 pm', '7th and 8th'], ['Upper Gym', '6:45 to 8:15 pm', '2nd and 3rd']] },
      { d: 'Tuesday, November 24', rows: [['Main Gym', '6:45 to 8:15 pm', '2nd, 3rd and 4th'], ['Main Gym', '6:45 to 8:15 pm', '5th, 6th and 7th']] }
    ],
    info: ['Bring your own ball and a signed waiver to tryouts', '$20 cash fee (covers all tryout dates)', 'All teams practice 2x per week', 'Emphasis on skill development', 'Weekend tournaments'],
    spring: 'Last spring, boys tryouts ran February 23 to 26 at Newark Academy, with high school tryouts March 3 to 10. Spring 2027 dates are not posted yet.'
  },

  /* REAL: coaching staff page */
  staff: [
    { id: 'david', name: 'David Newton', role: 'Owner and Director', photo: 'img/coaches/hurley.webp', pos: '50% 22%', cap: 'David Newton (left) with Bob Hurley Sr.',
      bio: ['Coach David, a Summit native, has been coaching the game since he was just 16 years old. He coached with two local AAU programs during high school. During his college years at Wake Forest, David trained dozens of area players while home for summer and winter breaks. He also joined a prestigious group of trainers under Ganon Baker, a world renowned skills coach, and coached at camps in a number of different states.',
        'After graduating in 2014, David immediately launched the Dragon Army AAU program. Our 3 teams have grown to 26... and counting!',
        'David has continued to expand his basketball knowledge and to provide the best opportunities for his players, bringing in expert coaches and trainers to enhance the program.'] },
    { id: 'josh', name: 'Joshua Daniell', role: 'Boys Coach', photo: 'img/coaches/josh.webp', pos: '50% 12%',
      bio: ['Joshua Daniell played his high school ball for legendary St. Pat\'s, under Coach Kevin Boyle. Coach Josh then played D1 hoops at Wagner College and went on tour with the Harlem Globetrotters for seven years. As a coach with Marston Elite AAU, he has trained hundreds of players, from beginners to top high school prospects.'],
      acc: [['High School at St. Patrick', ['Multiple NJ State Champions', 'Played with Kyrie Irving and numerous other stars']], ['College at Wagner (D1)', ['Four year player']], ['Professional', ['Toured numerous countries and continents with the Globetrotters']]] },
    { id: 'isaiah', name: 'Isaiah Lewis', role: 'High School Coach', bio: ['Listed with David Newton as contact coach for the 15U, 16U and 17U teams on the MADE Hoops circuit.'] }
  ],
  friends: [
    { name: 'Bob Hurley Sr.', photo: 'img/coaches/hurley.webp', pos: '50% 25%' },
    { name: 'Pete Marston and Roman Hernandez', photo: 'img/coaches/friends.webp', pos: '50% 30%' },
    { name: 'Ganon Baker', photo: 'img/coaches/baker.webp', pos: '50% 10%' }
  ],

  /* REAL: the club's Alumni page, every row. [name, note, school, class] */
  alumni: [
    ['TJ Halloran', 'D3 Basketball', 'Rensselaer Polytechnic Institute', 2023], ['Ryan Leskauskas', 'D3 Basketball', 'Dickinson College', 2023], ['Greg Jones', 'D3 Basketball', 'Rutgers University, Newark', 2023],
    ['Nasir Wheeler', 'D3 Basketball', 'Rutgers University, Newark', 2023], ['Jon Nsenkyire', 'D3 Basketball', 'Stevens Institute of Technology', 2023], ['Logan Howland', 'D1 Football', 'University of Oklahoma', 2023],
    ['Sean Lyght', 'D1 Lacrosse', 'University of Notre Dame', 2023], ['Hunter Seubert', 'D1 Football', 'Rutgers University', 2023], ['Matt Nervi', 'Club Basketball', 'University of Michigan', 2023],
    ['Pete Meixner', '', 'Purdue University', 2023], ['Will Zhuang', '', 'New York University', 2023], ['Danny Morton', '', 'Virginia Tech', 2023], ['Zach Atlas', '', 'University of Virginia', 2023],
    ['Megan Gentile', 'D1 Women\'s Basketball', 'Eastern Michigan University', 2023], ['Meja Jaegerskog', 'D1 Women\'s Basketball', 'Saint Joseph\'s University', 2023],
    ['Zach MacFarland', 'D3 Basketball', 'Nazareth University', 2022], ['Bryan Moussaka', 'D3 Basketball', 'New York University', 2022], ['Sean Logan', 'D1 Basketball', 'Davidson College', 2022],
    ['Chase Clarke', 'D2 Basketball', 'Bentley University', 2022], ['Nahum Lewis', 'D2 Basketball', 'Bloomfield College', 2022], ['Steve Angeli', 'D1 Football', 'University of Notre Dame', 2022],
    ['Ryan Friedberg', 'D1 Soccer', 'Cornell University', 2022], ['Max Sponheimer', 'D3 Baseball', 'Moravian University', 2022], ['Vinny Rizzi', 'D3 Track', 'The College of New Jersey', 2022],
    ['Akeerie McFarlane', 'D3 Track', 'Monroe College', 2022], ['Surya Vasireddy', '', 'Santa Clara University', 2022], ['Zach Evenchick', '', 'University of Texas at Austin', 2022],
    ['Sean Leonard', '', 'Indiana University', 2022], ['Ian Mattison', '', 'William Paterson University', 2022], ['Julian Paulino', '', 'St. Joseph\'s University', 2022],
    ['Ethan Stoute', 'D3 Basketball', 'Susquehanna University', 2021], ['Christian Cevis', 'D1 and D2 Basketball', 'Fairfield University and Adelphi University', 2021], ['Jordan Thompson', 'D1 Football', 'Rutgers University', 2021],
    ['Reese Swittenberg', '', 'Syracuse University', 2021], ['Rohin Bobba', '', 'University of Michigan', 2021], ['Charlie Smith', '', 'Wake Forest University', 2021],
    ['Jack Leloia', '', 'The Pennsylvania State University', 2021], ['Benji Goldberg', '', 'The Pennsylvania State University', 2021], ['Brendan O\'Donnell', '', 'Florida State University', 2021],
    ['Jesse Hafemeister', '', 'Catholic University of America', 2020], ['Mikey Bressler', '1st Team All State in NJ', 'University of Maryland', 2020], ['Pat Stefurak', '', 'Indiana University', 2020],
    ['Jack Dwyer', '', 'Villanova University', 2020], ['Ryan Hillier', '', 'University of Richmond', 2020], ['Ray Fluet', '', 'University of Southern California', 2020],
    ['Joe Miller', '', 'Tulane University', 2020], ['Cam Burke', 'Club Basketball', 'University of South Carolina', 2020]
  ],

  /* REAL: official roster headshots from each player's college athletics site, used only where the name and school
     match the club's list exactly. Files are img/alumni/<name-slug>.webp. Held back (name spelled differently on the
     college roster, not shown): Jon Nsenkyire, Vinny Rizzi, Megan Gentile, Sean Lyght, Zach MacFarland, Meja Jaegerskog. */
  alumniPhotos: ['TJ Halloran', 'Ryan Leskauskas', 'Greg Jones', 'Nasir Wheeler', 'Logan Howland', 'Sean Logan', 'Chase Clarke', 'Steve Angeli', 'Ethan Stoute', 'Christian Cevis', 'Jordan Thompson', 'Jon Nsenkyire', 'Vinny Rizzi', 'Megan Gentile', 'Sean Lyght', 'Zach MacFarland'],

  /* REAL: the club's own Instagram posts, with its own words quoted */
  news: [
    { date: '2026-11-20', title: 'Winter tryouts start tonight', body: 'Tryouts opened at Newark Academy for 2nd through 8th grade. In the club\'s words: "2 practices per week, extra weekend clinics, more time in the gym to GET BETTER."', link: 'tryouts.html', cta: 'Tryout details', img: 'img/flyers/tryouts.webp', flyer: true },
    { date: '2026-10-21', title: 'Two teams per age group this winter', body: 'From the tryout announcement: "2 teams per age group, top teams playing Hoop Group NextGen circuit. 2 practices per week, skill development, extra clinics."', link: 'teams.html', cta: 'See the teams', img: 'img/photos/hoopgroup-youth.webp' },
    { date: '2026-09-30', title: 'Fun start to the 2026 school year', body: '"Getting better each week!" Game photos from the first weekends of fall are in the gallery.', link: 'photos.html', cta: 'Open the photos', img: 'img/photos/act5.webp' },
    { date: '2026-05-12', title: 'Live Period schedules for both 17U teams', body: 'Both 17U teams played the MADE Hoops Live Period at the Baltimore Convention Center, May 15 to 17. The club wrote: "Lots of high academic kids on winning teams."', link: 'players.html', cta: 'Players board', img: 'img/photos/hs-team-a.webp' },
    { date: '2026-04-10', title: 'Full rosters and schedule for MADE Hoops East Mania', body: 'Four Dragon Army teams, 15U through 17U, opened the spring at Spooky Nook, April 10 to 12. "Pumped for first weekend of the spring!!"', link: 'schedule.html', cta: 'Spring schedule', img: 'img/photos/hs-team-fsa.webp' },
    { date: '2026-04-07', title: 'Summer camps, year 12', body: '"Best and most innovative skills training you can get this summer! Year #12 coming up!" Six camps ran in Roseland from June to August.', link: 'camps.html', cta: 'Camps and clinics', img: 'img/photos/camp-b.webp' }
  ],

  /* Every photo is the club's own: its website or its Instagram. [file, width, height, caption] */
  gallery: [
    ['act5', 1364, 908, 'Huddle, fall 2026'], ['act2', 1364, 908, 'Fall 2026'], ['act4', 1364, 908, 'Fall 2026'], ['act6', 1365, 910, 'Fall 2026'], ['act1', 1364, 908, 'Fall 2026'], ['act7', 1364, 908, 'Fall 2026'], ['act3', 1364, 908, 'Fall 2026'],
    ['hs-team-a', 1600, 891, 'High school team'], ['hoopgroup-youth', 1440, 1080, 'Hoop Group'], ['youth-team', 1080, 810, 'Youth team'], ['hs-team-fsa', 1600, 1200, 'High school team'], ['hoopgroup-hs', 800, 600, 'Hoop Group'],
    ['hs-team-bw', 1600, 1200, 'High school team'], ['camp-a', 1600, 1200, 'Summer camp, Roseland'], ['camp-b', 1600, 1200, 'Summer camp, Roseland'], ['camp-bw', 1152, 1146, 'Camp'], ['camp-bw2', 1600, 1200, 'Summer camp, Roseland']
  ]
};
