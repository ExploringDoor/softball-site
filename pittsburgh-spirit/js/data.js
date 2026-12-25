/* Pittsburgh Spirit Fastpitch: everything the site shows, with the page it came from.
   Read on Dec 24, 2026. 14U and under: first name and last initial only. */
(function (root) {
  var S = {};

  /* https://www.pittsburghspirit.org/ (contact block on every page) */
  S.club = {
    name: 'Pittsburgh Spirit Fastpitch',
    president: 'Rich LeViere',
    email: 'levierepghspirit@yahoo.com',
    phone: '412-477-4955',
    facebook: 'https://www.facebook.com/PittsburghSpiritFastpitchSoftball'
  };

  /* Team list, coaches, phones, emails: https://www.pittsburghspirit.org/why-spirit
     Assistants, rosters: each team's own page, address beside it.
     fee: https://www.pittsburghspirit.org/_files/ugd/2414b4_1ea6d7bd04884ab584c4b7167102318d.pdf */
  S.teams = [
    {
      id: '9u-haslett', age: '9U', cells: ['9', 'U'], coach: 'Karissa Haslett', girder: 'K. HASLETT', ages: [9], fee: 1550,
      phone: '412-496-6621', email: 'kdeckhas15@gmail.com', assistants: [],
      tryout: 'June 29, 2026', photo: { src: 'p/bench-2025.webp', w: 1158, h: 436, cap: 'A Spirit team in bunny ears, April 2025' },
      note: 'The youngest Spirit team. Girls who were 9 or younger on August 31.'
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-9u-k-haslett */
      id: '10u-sherbo', age: '10U', cells: ['10', 'U'], coach: 'Rob Sherbo', girder: 'SHERBO', ages: [10], fee: 1550,
      phone: '412-583-8978', email: 'sherbovending@gmail.com', assistants: ['Tracy Sherbo', 'Randy Meckler', 'Chris Meyer'],
      tryout: 'June 29, 2026', note: 'Eleven girls on the roster, and five of them pitch.',
      roster: [
        ['2', 'Trini A.', 'UTL', 2034], ['3', 'Violet M.', 'C, IF, OF', 2034], ['7', 'Sammi F.', 'P, SS', 2034],
        ['8', 'Ellie W.', '2B, OF, P', 2034], ['11', 'Addyson M.', 'P', 2034], ['13', 'Violet S.', 'P, 3B, C', 2035],
        ['16', 'Lily J.', 'C, 1B, OF', 2034], ['21', 'Alex S.', 'C', 2034], ['22', 'Hazel M.', '2B, OF', 2034],
        ['25', 'Mia R.', '2B, OF, P', 2034], ['33', 'Sofia S.', 'C, 2B, OF', 2035]
      ]
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-11u-moore */
      id: '11u-haslett', age: '11U', cells: ['11', 'U'], coach: 'Dave Haslett', girder: 'D. HASLETT', ages: [11], fee: null,
      phone: '412-760-3499', email: 'dhaslettjr@gmail.com', assistants: ['Alex Moran', 'Mike Fitzpatrick'],
      tryout: 'July 20, 2026', cut: { src: 'cut-11u', w: 1100, h: 606, line: true },
      photo: { src: 'p/11u-huddle-2025.webp', w: 1500, h: 1000, cap: 'Talking it over at the mound, October 2025' },
      photo2: { src: 'p/11u-night.webp', w: 1500, h: 1000, cap: 'Coach Haslett\'s team under the lights' },
      note: 'Eleven girls on the roster, every one of them in the Class of 2033.',
      roster: [
        ['0', 'Aubrey H.', 'C, 1B, OF', 2033], ['1', 'Mara Kate M.', 'C, P, OF', 2033], ['3', 'Layla F.', 'P, OF', 2033],
        ['4', 'Kylie M.', 'P, OF', 2033], ['7', 'Mak F.', 'IF, P, OF', 2033], ['8', 'Haley R.', '2B, OF', 2033],
        ['11', 'Evelyn K.', 'P, OF', 2033], ['20', 'Maeley B.', '2B, OF, P', 2033], ['21', 'Grace B.', 'C, OF', 2033],
        ['23', 'Brinley H.', '2B, P, OF', 2033], ['33', 'Carly C.', 'P, 1B', 2033]
      ]
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-11u-moore-1
         The club prints two ages for this team: 12U in its menu and on the tryouts page, 11U on the team page and in the October 2026 post */
      id: '12u-barber', age: '12U', cells: ['12', 'U'], coach: 'Donald Barber', girder: 'BARBER', ages: [12], fee: 1650,
      phone: '412-354-9836', email: 'flynn531@verizon.net', assistants: [], tryout: 'July 20, 2026',
      photo: { src: 'p/12u-moore-batter-up-2026.webp', w: 938, h: 628, cap: 'Last season\'s 12U team, with Coach Moore, June 2026' },
      note: 'Runners-up at the Clover Classic this October.'
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-10u-waskiewicz */
      id: '13u-moore', age: '13U', cells: ['13', 'U'], coach: 'Rob Moore', girder: 'MOORE', ages: [13], fee: null,
      phone: '412-400-1132', email: 'robertmoore814@yahoo.com', assistants: ['Ryan Olson', 'Mike Reese', 'Brian Shirey'],
      tryout: 'June 8, 2026', cut: { src: 'team-13u', w: 1352, h: 844, tuck: true },
      photo: { src: 'p/12u-moore-batter-up-2026.webp', w: 938, h: 628, cap: 'Coach Moore\'s 12U team in June 2026, champions at Batter Up for Autism' },
      note: 'Won the Ghouls Softball Smash in Youngstown this October and came home with rings.',
      roster: [
        ['1', 'Abby M.', 'P, SS', 2031], ['3', 'Brooklyn R.', '2B, SS', 2032], ['10', 'Kaylee S.', 'P, 1B, 3B, OF', 2031],
        ['13', 'Macee J.', 'P', 2031], ['14', 'Chloe L.', '2B, 3B, OF', 2031], ['18', 'Lilly R.', 'P, UTL', 2032],
        ['19', 'Madi O.', 'C, 3B', 2031], ['22', 'Hayden E.', 'C, CF, 1B', 2031], ['32', 'McKinley L.', '1B, 3B, OF', 2031],
        ['55', 'Layla B.', 'C, 3B, SS', 2031], ['67', 'Kennedy M.', 'C, OF, 1B', 2033]
      ]
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-12u-moore */
      id: '14u-george', age: '14U', cells: ['14', 'U'], coach: 'Jeff George', girder: 'GEORGE', ages: [14], fee: 1650,
      phone: '412-867-7735', email: 'jeffgeorge146@gmail.com', assistants: [], tryout: 'June 8, 2026',
      photo: { src: 'p/14u-russell-2026.webp', w: 846, h: 623, cap: 'Last season\'s 14U team, with Coach Russell, June 2026' },
      last: ['Where 14U played last summer', 'That was Coach Russell\'s team. Ask Coach George for this season\'s dates.', 'summer'],
      note: 'For girls who were 14 on August 31. Jeff George coaches this team, and private tryouts are available on request.'
    },
    {
      /* https://www.pittsburghspirit.org/14u-russell */
      id: '15u-russell', age: '15U', cells: ['15', 'U'], coach: 'Luke Russell', girder: 'RUSSELL', ages: [15], fee: 1750,
      phone: '412-417-0199', email: 'luke1914russell@gmail.com', assistants: [], tryout: 'July 13, 2026',
      cut: { src: 'team-15u', w: 1400, h: 888 },
      photo: { src: 'p/15u-russell.webp', w: 1179, h: 708, cap: 'The Russell team off the field' },
      note: 'Semifinalists at the ACS Diamond Klassic in June, after nine games in one weekend.',
      hs: true,
      roster: [
        ['2', 'Cora Hughes', 'OF, 2B, P', 2029, 'Montour HS', 'R', 'R'], ['3', 'Leah Schwartzmiller', 'P, 1B', 2030, 'Moon Area HS', 'L', 'L'],
        ['9', 'Addy Gray', 'P, UTL', 2029, 'Eden Christian Academy', 'R', 'R'], ['11', 'Isabella Dinardo', 'C, UTL', 2029, 'Penn Trafford HS', 'R', 'R'],
        ['12', 'Isla Lanyon', 'UTL, OF', 2029, 'North Hills HS', 'R', 'R'], ['13', 'Ava McElory', 'OF, UTL', 2029, 'Moon Area HS', 'R', 'R'],
        ['14', 'Joey Adams', '3B, 1B, OF', 2029, 'Deer Lakes HS', 'L', 'R'], ['17', 'Lauren Golebiewski', 'UTL, OF', 2029, 'North Catholic HS', 'R', 'R'],
        ['21', 'Delaney Scott', 'UTL, OF', 2030, 'Moon Area HS', 'R', 'R'], ['22', 'Hadley Schreyer', 'UTL', 2030, 'Trinity HS', 'R', 'R'],
        ['24', 'Alexa Higgins', 'P, OF, 1B', 2030, 'Hempfield Area HS', 'L', 'L'], ['41', 'Kate S.', 'C, UTL', 2031, '', 'R', 'R']
      ]
    },
    {
      /* https://www.pittsburghspirit.org/why-spirit
         Pitcher search: club Facebook post, Sept 17, 2026 */
      id: '16u-jarvis', age: '16U', cells: ['16', 'U'], coach: 'Zack Jarvis', girder: 'JARVIS', ages: [16], fee: 1750,
      phone: '', email: 'synasoftball22@gmail.com', assistants: [], tryout: 'July 13, 2026',
      photo: { src: 'p/diamond-klassic-2026.webp', w: 650, h: 650, cap: 'Older Spirit players, Diamond Klassic champions, June 2026' },
      last: ['Where 16U played last summer', 'That was Coach Kristin Baumgardner\'s team. Ask Coach Jarvis for this season\'s dates.', 'summer16'],
      note: 'In September this team was looking for one more pitcher to finish its 2026-27 roster.'
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-12u-futures-leviere */
      id: '18u-baumgardner', age: '16U/18U', cells: ['16', '18', 'U'], coach: 'Nate Baumgardner', girder: 'BAUMGARDNER', ages: [17, 18], fee: 1750,
      phone: '412-952-6998', email: 'natebaumgardner79@gmail.com', assistants: ['Scott Ruperto', 'Dave Maxwell'],
      tryout: 'July 6 and July 13, 2026',
      cut: { src: 'cut-18u', w: 1200, h: 516, line: true },
      photo: { src: 'p/spring-swing-2023.webp', w: 1125, h: 1500, cap: 'First place, Spring Swing Tournament, 2023' },
      photo2: { src: 'p/baumgardner-2023.webp', w: 1500, h: 1125, cap: 'Baumgardner team, May 2023' },
      note: 'The oldest of the high school teams. Spring Swing champions in 2023.',
      hs: true,
      roster: [
        ['1', 'Marissa Munchinski', '3B, 1B'], ['3', 'Noelle Hall Loedding', 'P, OF'], ['5', 'Macy Baumgardner', 'P, 2B'],
        ['10', 'Autumn Cischke', 'CF, IF'], ['11', 'Lucy Cripe', 'P, 3B, RF'], ['14', 'Hailey Herbst', 'C, SS, OF'],
        ['18', 'Irena Santoro', 'P, SS, OF'], ['20', 'Olivia Ruperto', 'C, 1B'], ['26', 'Jordan Dardes', 'C, SS, 2B, OF'],
        ['27', 'Aubrey Maxwell', 'OF, SS, 3B, 1B']
      ]
    },
    {
      /* https://www.pittsburghspirit.org/copy-of-12u-gold : names, numbers, positions, schools, classes and the portraits */
      id: '23u-westwood', age: '23U', cells: ['23', 'U'], coach: 'Jim Westwood', girder: 'WESTWOOD', ages: [19, 20, 21, 22, 23], fee: null,
      phone: '412-657-0051', email: 'westwood211@verizon.net', assistants: [], tryout: '', cut: { src: 'cut-23u', w: 1200, h: 459, line: true },
      note: 'College-age players. Six of the eleven are on the club\'s college list.',
      hs: true, portraits: true,
      roster: [
        ['2', 'Jordan Mason', '1B, UTL', 2025, 'North Allegheny HS', '', '', 'mason'], ['5', 'Jillian Hurbanek', 'C, IF, UTL', 2026, 'South Fayette HS', '', '', 'hurbanek'],
        ['8', 'Madison Renda', 'CF', 2025, 'Peters Township HS', '', '', 'renda'], ['12', 'Samantha Robb', 'SS, 2B', 2024, 'Knoch HS'],
        ['13', 'Abby Robinson', 'OF, 2B', 2025, 'Mars HS', '', '', 'robinson'], ['16', 'Raegan Lynn', '1B, OF', 2024, 'Shenango HS', '', '', 'lynn'],
        ['23', 'Hanna Stedman', 'C, SS, UTL', 2024, 'Trinity HS', '', '', 'stedman'], ['24', 'Rylee Rohbeck', 'OF, 3B, P', 2024, 'South Fayette HS', '', '', 'rohbeck'],
        ['30', 'Victoria Mann', 'C, UTL', 2025, 'Hopewell HS', '', '', 'mann'], ['55', 'Jamie Noonan', 'P, 1B', 2024, 'St. Joseph\'s HS', '', '', 'noonan'],
        ['56', 'Mya Parish', 'P', 2024, 'Hopewell HS', '', '', 'parish']
      ]
    }
  ];

  /* Highlights only. Club Facebook page, posts of the dates shown; 2023 lines from the team pages.
     as = the age that team played that day. Left off for Coach Barber: the club calls that team both 11U and 12U */
  S.results = [
    { d: '2026-10-12', t: 'Coach Moore', as: '13U', r: 'Champions', e: 'Ghouls Softball Smash, Youngstown, Ohio', id: '13u-moore' },
    { d: '2026-10-12', t: 'Coach Barber', as: '', r: 'Runners-up', e: 'Clover Classic', id: '12u-barber' },
    { d: '2026-06-21', t: 'Coach Moore', as: '12U', r: 'Runners-up', e: 'Weekend of June 20', id: '13u-moore' },
    { d: '2026-06-15', t: 'Coach Russell', as: '14U', r: 'Semifinals', e: 'ACS Diamond Klassic, nine games in the weekend', id: '15u-russell' },
    { d: '2026-06-14', t: 'Pittsburgh Spirit', as: '', r: 'Champions', e: 'ACS Diamond Klassic' },
    { d: '2026-06-08', t: 'Coach Moore', as: '12U', r: 'Champions, 6 and 0', e: 'Batter Up for Autism, 12U Gold Bracket', id: '13u-moore' },
    { d: '2025-10-26', t: 'Coach Russell', as: '14U', r: 'Runners-up', e: 'Western PA Showcase Smash', id: '15u-russell' },
    { d: '2025-06-15', t: 'Coach Moore', as: '11U', r: 'Champions', e: 'Last tournament of the season', id: '13u-moore' },
    { d: '2023-05-07', t: 'Coach Baumgardner', as: '', r: 'Champions', e: 'Spring Swing Tournament', id: '18u-baumgardner' }
  ];

  /* https://www.pittsburghspirit.org/copy-of-10u-waskiewicz (13U Moore 2026/2027 winter schedule graphic) */
  S.winter = [
    { d: '2026-12-05', e: 'Raw Athletics Indoor Round Robin' },
    { d: '2027-01-09', e: 'Mowtown Showdown' },
    { d: '2027-02-13', e: 'Snowball Showdown' },
    { d: '2027-03-12', e: 'Team PA March Softball Madness' }
  ];
  /* https://www.pittsburghspirit.org/14u-russell */
  S.summer = [
    { d: 'Jun 13-14', e: 'ACS Diamond Klassic', p: 'Monroeville, PA' },
    { d: 'Jun 19-21', e: 'Father\'s Day Blast', p: 'New Middletown, OH' },
    { d: 'Jul 3-5', e: 'Battle of the Burgh', p: 'Pittsburgh, PA' },
    { d: 'Jul 10-12', e: 'Cedar Point Round Tripper', p: 'Sandusky, OH' },
    { d: 'Jul 17-19', e: '50 Legs Charity', p: 'Youngstown, OH' }
  ];
  S.fall25 = [
    { d: 'Oct 11-12', e: 'GAMA Showcase', p: 'Plum, PA' },
    { d: 'Oct 26-27', e: 'Western PA Pumpkin Smash', p: 'Tarentum, PA' },
    { d: 'Dec 13-14', e: 'Seasons Beatings', p: 'Morgantown, WV' }
  ];
  /* https://www.pittsburghspirit.org/copy-of-12u-premier (16U, Coach Kristin Baumgardner, 2026 summer schedule) */
  S.summer16 = [
    { d: 'Jun 12-14', e: 'ACS Diamond Klassic', p: 'Monroeville, PA' },
    { d: 'Jun 19-21', e: 'Buckeye Scout', p: 'Akron, OH' },
    { d: 'Jun 27-28', e: 'ACS Buckeye Challenge', p: 'New Waterford, OH' },
    { d: 'Jul 10-12', e: 'ACS Backyard Brawl', p: 'Morgantown, WV' },
    { d: 'Jul 17-19', e: 'North American All Sanctioned World Series', p: 'Columbus, OH' }
  ];

  /* https://www.pittsburghspirit.org/why-spirit */
  S.tryouts = {
    place: 'Northgate High School Softball Field', addr: '589 Union Ave, Pittsburgh, PA 15202', time: '6:30 to 9:30 PM',
    dates: [
      ['June 8', '13U and 14U'], ['June 29', '9U and 10U'], ['July 6', '16U/18U'], ['July 13', '15U, 16U and 18U'], ['July 20', '11U and 12U']
    ]
  };

  /* https://www.pittsburghspirit.org/_files/ugd/2414b4_1ea6d7bd04884ab584c4b7167102318d.pdf (2026/2027 player application) */
  S.fees = {
    deposit: 350, months: 6,
    groups: [['9U and 10U', 1550], ['12U and 14U', 1650], ['15U to 18U', 1750]],
    covers: ['Tournament fees', 'Full sets of uniforms and a personalized helmet', 'Indoor and outdoor practice space all year', 'Hitting, fielding, pitching and catching instruction', 'Updated equipment', 'Insurance', 'Online payments, accounting, website and supplies'],
    extra: ['Meals, transportation and hotels for your own family', 'Taking part in team fundraisers'],
    rules: [
      ['About 8 tournaments', 'Some in the fall, most from early May through July, plus any national, regional or showcase events the team qualifies for.'],
      ['Spirit comes first April 1 to July 31', 'Over other sports. High school softball is the exception.'],
      ['Winter practice counts', 'The club asks that you miss as few as you can.'],
      ['Playing time is earned', 'Equal playing time is not guaranteed.']
    ]
  };

  /* https://www.pittsburghspirit.org/softball-clinic (last camp listed: March 29, 2020) */
  S.camp = {
    date: 'March 29, 2020', solo: 65, group: 55, ages: '8 to 14', time: '3:30 to 6:30 PM', where: 'RMU Island Sports Dome',
    skills: ['Throwing', 'Fielding', 'Position play', 'Baserunning', 'Hitting', 'Bunting']
  };

  /* College list. "u" = https://www.pittsburghspirit.org/team-4 (the College Commits page), college named by the logo file on each card
     Older cards and colleges in words: https://www.pittsburghspirit.org/college-commits
     Hartzell, Riggle (Seanna): club Facebook posts, Nov 14, 2025. Kelly: https://www.pittsburghspirit.org/copy-of-18u-leviere-3 */
  S.college = {
    'California University of Pennsylvania': ['Alyson Johnson', 'Breanna Morris', 'Makayla Munchinski', 'Katie Natter', 'Colleen Spurney', 'Britney Wilson', 'Brooke Wilson', 'Hannah Clunk'],
    'Robert Morris University': ['Ashley Gerhart', 'Marta Gualazzi', 'Lauren Hackett', 'Katie Isenberg', 'Erica Riggle', 'Samantha Santillo', 'Alexis Schwartzmiller'],
    'Carlow University': ['Brooke Bagnell', 'Alex Bupp', 'Alysa Fairman', 'Hannah Gallagher', 'Clara Niglio', 'Megan Pollinger', 'Emily Pritts'],
    'Washington & Jefferson College': ['April LeViere', 'Lynn LeViere', 'Dana Parker', 'Dana Pecanis', 'Seanna Riggle', 'Jaimie Smith'],
    'Pitt Johnstown': ['Lauren Ackerman', 'Kelsey Feeney', 'Sydney Flinn', 'Carly Santillo', 'Lindsay Wittig'],
    'Bethany College': ['Kallie Kretzler', 'Dana LeViere', 'Mya Parish', 'Amy Schafer', 'Rachael Schafer'],
    'Indiana University of Pennsylvania': ['Laura Cotter', 'Brooklyn Kotula', 'Megan Little', 'Taylor Mercurio', 'Isabella Rubbe'],
    'Youngstown State University': ['Dani Dadig', 'Kayla Haslett', 'Adrianna Jarvis', 'Jordan Macey'],
    'Mercyhurst University': ['Casey Farkasovsky', 'Morgan Hilty', 'Emily Quinn'],
    'Saint Vincent College': ['Ashley Brady', 'Emily Duerr', 'Monica Gourley'],
    'Seton Hill University': ['Hope Perhson', 'Chelsea Rohan', 'Danielle Terpack'],
    'Allegheny College': ['Mackenzie Kerber', 'Abby Robinson', 'Paige Ziggas'],
    'Waynesburg University': ['Alaura McHenry', 'Jamie Noonan', 'Rylee Rohbeck'],
    'Wheeling Jesuit University': ['Dana Achille', 'Taylor DiPerna', 'Molly Welsh'],
    'University of Pittsburgh': ['Alexa Larkin', 'Laura LeViere'],
    'Pitt Greensburg': ['Amanda Leschak', 'Jaimie Schleicher'],
    'Pitt Bradford': ['Miranda Groll', 'Anna McNickle'],
    'Slippery Rock University': ['Sarah Brown', 'Sydney Brown'],
    'Mount Aloysius College': ['Raegan Lynn', 'Hanna Stedman'],
    'Gannon University': ['Isabella Atherton', 'Stephanie Kaiser'],
    'Westminster College': ['Ruth Hartzell', 'Darcy Sutton'],
    'CCAC': ['Becca Bachman', 'Chrystal Cook'],
    'Ohio State University': ['Jacki Ross'], 'University of Michigan': ['Kelly Christner'], 'University of Wisconsin': ['Katie Christner'],
    'Cornell University': ['Allison Intihar'], 'University of Pennsylvania': ['Emma Nedley'], 'Kent State University': ['Maddie Grimm'],
    'University of Akron': ['Becky Santo'], 'Ohio University': ['Christiana Skrabek'], 'Drexel University': ['Stephanie Ross'],
    'George Mason University': ['Taylor Dadig'], 'Niagara University': ['Sydney Smyers'], 'Middlebury College': ['Kati Daczkowski'],
    'Swarthmore College': ['Kate Hart'], 'Haverford College': ['Jess Koshinski'], 'Oberlin College': ['Anna Slebonick'],
    'Case Western Reserve University': ['Lindsay Robinson'], 'Denison University': ['Bibi Al-Ebrahim'], 'DePauw University': ['Mina Shaw'],
    'College of Wooster': ['Addie Tagg'], 'Marietta College': ['Kacey Larson'], 'Otterbein University': ['Hannah Dobrinick'],
    'Capital University': ['Samantha Kennedy'], 'Hiram College': ['Megan Marasti'], 'Juniata College': ['Cheyenne Silvis'],
    'Kutztown University': ['Taylor Johnson'], 'Shippensburg University': ['Nicole Smith'], 'Shenandoah University': ['Brenna Westwood'],
    'Fairmont State University': ['Andie Baughman'], 'West Virginia Wesleyan College': ['Lauren Niglio'], 'Alderson Broaddus University': ['Kamaria Kelly'],
    'Mercyhurst North East': ['Heather Mueller']
  };

  /* Marco Stoovelaar, Grand Slam Stats & News, Jan 18, 2023:
     https://catcher.home.xs4all.nl/sb23-1801-neptunus-wins-indoor-cup-softball-eva-voortman-throws-three-perfect-games.htm
     "President and Head Instructor ... since 1998", 23rd Indoor Cup, all 21 editions in Schiedam, two players to the Akron Racers (NPF) */
  S.cup = { since: 1998, cups: 23, schiedam: 21, pro: 2 };

  /* Club Facebook page, posts of the dates shown */
  S.news = [
    { d: '2026-12-05', h: '12 Days of Christmas workout', p: 'Spirit teams got through it again. It is a December tradition for the club.' },
    { d: '2026-10-23', h: 'Coach Rich in the Dominican Republic', p: 'Rich LeViere went on a mission trip to the Dominican Republic in October and brought donated gear with him.' },
    { d: '2026-10-12', h: '13U Moore wins the Ghouls Softball Smash', p: 'The 13U girls won it in Youngstown, Ohio, playing in pink. They came home with rings and a very tall trophy.', img: 'p/13u-moore-ghouls-2026.webp', w: 1160, ht: 710, link: 'team-13u-moore.html' },
    { d: '2026-10-12', h: 'Runners-up at the Clover Classic', p: 'Coach Barber\'s team finished second the same weekend.', link: 'team-12u-barber.html' },
    { d: '2026-09-17', h: '16U Jarvis looking for a pitcher', p: 'Coach Jarvis posted that his 2026-27 roster was one pitcher short. If that is you, send him a note.', link: 'team-16u-jarvis.html' },
    { d: '2026-06-15', h: 'Nine games in a weekend', p: '14U Russell went to the semifinals of the ACS Diamond Klassic and lost by one run to the team that won it.', img: 'p/14u-russell-2026.webp', w: 846, ht: 623, link: 'team-15u-russell.html' },
    { d: '2026-06-14', h: 'Diamond Klassic champions', p: 'One of the older Spirit teams took home the Diamond Klassic banner in Pittsburgh.', img: 'p/diamond-klassic-2026.webp', w: 650, ht: 650 },
    { d: '2026-06-08', h: '12U Moore goes 6 and 0', p: 'Six games, six wins, and the 12U Gold Bracket banner at the Batter Up for Autism tournament.', img: 'p/12u-moore-batter-up-2026.webp', w: 938, ht: 628, link: 'team-13u-moore.html' },
    { d: '2025-11-14', h: 'Two more headed to college', p: 'Ruth Hartzell chose Westminster College and Seanna Riggle chose Washington & Jefferson. Both played 18U for Coach Rich.', link: 'college.html' }
  ];

  /* Photos: club Facebook page (2023, 2025, 2026) and https://www.pittsburghspirit.org gallery and team pages.
     Years from the post or the camera date. Each inner list is one row on a phone */
  S.photos = [
    ['2026', [
      [['p/13u-moore-ghouls-2026.webp', 1160, 710, '13U Moore, Ghouls Softball Smash champions, October 2026']],
      [['p/14u-russell-2026.webp', 846, 623, '14U Russell, June 2026'], ['p/12u-moore-batter-up-2026.webp', 938, 628, '12U Moore, Batter Up for Autism champions, June 2026']],
      [['p/diamond-klassic-2026.webp', 650, 650, 'Diamond Klassic champions, June 2026']]
    ]],
    ['2023 to 2025', [
      [['p/dugout-2023.webp', 772, 774, 'A Spirit dugout, May 2023']],
      [['p/11u-huddle-2025.webp', 1500, 1000, 'Mound visit, October 2025'], ['p/acs-runner-up-2023.webp', 1500, 1125, 'ACS runners-up, May 2023']],
      [['p/bench-2025.webp', 1158, 436, 'Bunny ears indoors, April 2025']],
      [['p/baumgardner-2023.webp', 1500, 1125, 'Baumgardner team, May 2023'], ['p/spring-swing-2023.webp', 1125, 1500, 'Spring Swing champions, 2023']]
    ]],
    ['2021 and before', [
      [['p/18u-leviere-2021.webp', 1500, 1125, '18U LeViere, 2021']],
      [['p/mooney-2020.webp', 1400, 933, 'Mooney team, June 2020'], ['p/clinic-group-2018.webp', 960, 720, 'All Skills Clinic, spring 2018']],
      [['p/2016-bags.webp', 792, 488, 'Unloading the bags, 2016'], ['p/2015-row.webp', 792, 594, 'Black tops, May 2015']],
      [['p/2015-pyramid.webp', 792, 594, 'Pyramid, September 2015'], ['p/2015-playground.webp', 445, 594, 'Playground stop, October 2015']]
    ]],
    ['No date on these', [
      [['p/acs-champs.webp', 1242, 984, 'AC Sports champions']],
      [['p/15u-russell.webp', 1179, 708, 'The Russell team off the field'], ['p/11u-night.webp', 1500, 1000, 'Coach Haslett\'s team under the lights']],
      [['p/pink-medals.webp', 1400, 1202, 'Medals in pink'], ['p/team-2023.webp', 1400, 949, 'Everybody in gold']],
      [['p/gold-tops.webp', 786, 594, 'Gold tops'], ['p/boat.webp', 480, 360, 'Ponchos on the boat']],
      [['p/dugout-spirit.webp', 640, 428, 'Dugout']]
    ]]
  ];

  root.SPIRIT = S;
})(typeof window !== 'undefined' ? window : globalThis);
