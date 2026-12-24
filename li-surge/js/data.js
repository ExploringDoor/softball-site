/* LI Surge Fastpitch sample site: all content lives here.
   REAL = taken from lisurge.com or the public Fastpitch Nation (playfpn.com) team pages, read Dec 24, 2026.
   SAMPLE = made up to show a feature, and labelled Sample on the page. */
window.SURGE = {
  club: {
    name: 'LI Surge Fastpitch',
    longName: 'Long Island Surge Fastpitch',
    town: 'Farmingdale, New York',
    founded: 2012,
    tagline: ['Dream big.', 'Commit strong.', 'Stay inspired.'],
    motto: 'Champions don\'t wait for chances. They take them.',
    email: 'epennino@lisurge.com',
    instagram: 'https://www.instagram.com/lisurgefastpitch/',
    instagramHandle: '@lisurgefastpitch',
    x: 'https://twitter.com/LongIslandSurge',
    xHandle: '@LongIslandSurge',
    facebook: 'https://www.facebook.com/Long-Island-Surge-Fastpitch-1421156098122366/',
    officialSite: 'https://www.lisurge.com'
  },

  /* PHOTO SLOTS. The club's pictures sit on an image host whose robots file blocks all automated
     downloads, so every slot starts empty. Drop a file in img/ and put its path here; the page
     picks it up and lays it out. Empty slots draw nothing. */
  logo: '',                 // e.g. 'img/logo.png' (wide logo, transparent background)
  photos: {
    hero: 'img/hero-18u.webp',
    heroAlt: 'LI Surge 18U with a 2026 Island Fastpitch champion banner',
    about: 'img/team-16u.webp',
    aboutAlt: 'LI Surge 16U, tournament finalists',
    ages: { '18u': { src: 'img/hero-18u.webp', alt: 'LI Surge 18U, 2026 Island Fastpitch champions' }, '16u': { src: 'img/team-16u.webp', alt: 'LI Surge 16U, tournament finalists' } },
    gallery: [
      { src: 'img/hero-18u.webp', alt: 'LI Surge 18U, 2026 Island Fastpitch champions', w: 874, h: 836 },
      { src: 'img/team-16u.webp', alt: 'LI Surge 16U, tournament finalists', w: 1232, h: 826 },
      { src: 'img/team-rings.webp', alt: 'LI Surge team showing off championship rings', w: 922, h: 836 }
    ]
  },

  mission: [
    'Knowing the lifelong impact youth sports has on children, it is our goal to not only enhance the skill level of our athletes but, more importantly, enhance their life skills.',
    'Our greatest contribution is in teaching our athletes the lifelong values of competition: commitment, goal setting, perseverance, discipline, integrity and sacrifice.',
    'These are the core values of the Long Island Surge, and they are also the foundations for a healthy adolescence and a successful team. They give our players the tools they need to become confident, responsible, motivated and successful, on and off the field.'
  ],
  values: ['Commitment', 'Goal setting', 'Perseverance', 'Discipline', 'Integrity', 'Sacrifice'],

  staff: [
    {
      id: 'pennino', name: 'Elizabeth Pennino', short: 'Liz Pennino', initials: 'EP', photo: '',
      role: 'Owner, Coach, Trainer',
      phone: '(516) 852-5347', tel: '5168525347', email: 'epennino@lisurge.com',
      facts: ['Founded LI Surge in 2012', 'Head softball coach, Farmingdale State College', 'Skyline Conference Coach of the Year 2021, 2024, 2025', 'Four year starting pitcher, Manhattan College (Division I)'],
      bio: [
        'Pennino brings a wealth of high level playing and coaching experience. She is the founder and President of LI Surge Fastpitch, a girls softball organization with a strong footprint in the Long Island community.',
        'Prior to founding LI Surge in 2012, Pennino was an integral part of the Bay Shore High School softball program in 2010. She was an assistant for the varsity team that reached the New York State Championship.',
        'Pennino is the head softball coach at Farmingdale State College. She had been an assistant coach with the program since 2012, and is the Department of Athletics\' Travel Coordinator and an adjunct professor in the Sport Management department at the College. A three time Skyline Conference Coach of the Year (2021, 2024, 2025), Pennino has a career record of 133-50 (.727) and has led the Rams to Skyline Conference titles and NCAA Division III Championship appearances in 2021, 2022 and 2025.',
        'Pennino led FSC to a historic 2022 season, setting single season records for highest winning percentage (.853, at 29-5), highest team batting average (.374) and highest on base percentage (.445). Farmingdale State also had the third most shutouts in program history with 14 as they earned the Skyline Conference title and their spot in the NCAA tournament.',
        'In 2008, Pennino graduated with her Bachelor\'s Degree in Elementary Education from Manhattan College. She was on scholarship for the Division I softball program and was a four year starting pitcher and letter winner.',
        'In high school, Pennino was named All League and was three times named All Division. She was also team captain, Team MVP, All State, All County and Suffolk County Pitcher of the Year runner up during her senior season.'
      ]
    },
    {
      id: 'stanya', name: 'Derek Stanya', short: 'Derek Stanya', initials: 'DS', photo: '',
      role: 'General Manager, Showcase Teams Director, Coach, Trainer',
      phone: '(631) 786-5364', tel: '6317865364', email: '',
      facts: ['13 years as a travel softball manager and coach', 'Seven years with the LI Surge organization', 'Assistant coach, Farmingdale State College, since 2019-20', 'Played first base and pitched at Mercy College (Division II)'],
      bio: [
        'Derek Stanya has served as a manager and coach in travel softball for the last 13 years, including the last seven in the Long Island Surge organization.',
        'Stanya has also been a member of the Farmingdale State College softball coaching staff since the 2019-20 academic year. A longtime veteran in the travel softball ranks and a former collegiate student athlete, his primary focuses with the Rams include recruiting and the team\'s defense.',
        'Stanya coached his daughter Allie at FSC during her Skyline Conference Player of the Year and All Region career in the pitcher\'s circle. After a three time All County baseball career at Hewlett High School, he played first base and pitched collegiately at Division II Mercy College (now Mercy University).'
      ]
    }
  ],
  quote: [
    'How can a game have such effect on an individual\'s soul? The way I see it, how can it not. You don\'t choose the game, it chooses you, and when it does, life and the game forever will be connected.',
    'I have incredible passion, respect and love for the girls that I have coached over the years. I want my athletes to view me as a role model and someone who unconditionally supports them.',
    'Life is about choices. You can choose to embrace your dreams and go after them or let them slip away. The control that you have over your choices, your focus and your destiny is real and powerful.'
  ],
  quoteSign: 'Never stop dreaming, life is a journey. Stay inspired!',

  /* The five age groups are the ones the club lists on its 2026-27 tryout interest form.
     Squads under each one are the teams entered under the Surge name on public Fastpitch Nation
     (playfpn.com) event pages. 14U and under: first name and last initial only. */
  ages: [
    {
      id: '10u', label: '10U', tile: 'Tryouts open', blurb: 'Where it starts. The club takes 10U players on its 2026-27 tryout interest form.',
      squads: []
    },
    {
      id: '12u', label: '12U', tile: '3rd place, Thin Blue Line 2026', blurb: 'Third place at The Thin Blue Line in May 2026.',
      squads: [
        {
          id: '12u-munafo', name: 'Long Island Surge 12U', reg: 'Long Island Surge', home: 'Bethpage, NY', asOf: 'Spring 2026',
          coaches: ['Stephen Munafo', 'Kristen D\'Orazio'],
          finishes: [{ date: 'May 30, 2026', event: 'The Thin Blue Line', place: '3rd place', record: '4-2' }],
          roster: [['10', 'Gianna S.'], ['14', 'Alivia D.'], ['34', 'Maria M.'], ['2', 'Mia C.'], ['23', 'Emily M.'], ['4', 'Alivia A.'], ['18', 'Avery R.'], ['17', 'Ava S.'], ['6', 'Ashley L.'], ['12', 'Brianna B.'], ['10', 'Lennon V.'], ['32', 'Lilly R.'], ['9', 'Milla S.']]
        },
        {
          id: '12u-miller', name: 'LI Surge 12U', reg: 'LI Surge 12U', home: 'West Babylon, NY', asOf: 'Fall 2025',
          coaches: ['Keith Miller', 'Natalie McMichael'],
          finishes: [],
          roster: [['5', 'Chloe L.'], ['17', 'Aviana A.'], ['24', 'Kennedy P.'], ['7', 'Savannah C.'], ['20', 'Violet G.'], ['1', 'Emma M.'], ['4', 'Sienna R.'], ['11', 'Isabella P.'], ['84', 'Kendall K.'], ['18', 'Giuliana B.'], ['2', 'Alyssa E.']]
        }
      ]
    },
    {
      id: '14u', label: '14U', tile: 'Unbeaten champions, fall 2024', blurb: 'Unbeaten champions at Halloween Spooktacular II in October 2024.',
      squads: [
        {
          id: '14u-dodick', name: 'Long Island Surge 14U', reg: 'Long Island Surge 14U (entered as LI Surge Blue-MD in June 2026)', home: 'Massapequa Park, NY', asOf: 'Fall 2026',
          coaches: ['Michael Dodick', 'Alexandra Pole'],
          finishes: [
            { date: 'Oct 10, 2026', event: 'Women Rule the Field', place: '5th place', record: '3-2' },
            { date: 'Jun 6, 2026', event: 'Bring on the Heat', place: '5th place', record: '3-1' }
          ],
          roster: [['3', 'Ella W.'], ['6', 'Aviella L.'], ['14', 'Maggie R.'], ['15', 'Lucia M.'], ['11', 'Tahlia R.'], ['13', 'Abigail H.'], ['21', 'Autumn G.'], ['7', 'Micaela S.'], ['17', 'Kendall D.'], ['31', 'Ashley G.'], ['2', 'Olivia M.'], ['18', 'Caitlyn D.'], ['12', 'Jolie P.']]
        },
        {
          id: '14u-white', name: 'LI Surge White 14U', reg: 'LI Surge White 14u', home: 'Levittown, NY', asOf: 'Fall 2025',
          coaches: ['CJ Romero'],
          finishes: [],
          roster: [['28', 'Hannah Z.'], ['3', 'Jessica B.'], ['9', 'Milla S.'], ['8', 'Olivia D.'], ['10', 'Charlotte S.'], ['13', 'Alina S.'], ['94', 'Emily M.'], ['9', 'Saraphina B.'], ['18', 'Charlotte G.'], ['17', 'Lyla P.'], ['14', 'Alexandra A.'], ['21', 'Isabelle M.'], ['2', 'Kelly M.'], ['7', 'Shea D.']]
        }
      ],
      past: [
        { season: '2024-25', name: 'LI Surge Fastpitch 14U', coach: 'Derek Stanya', line: 'Champions, Halloween Spooktacular II (7-0)' },
        { season: '2024-25', name: 'LI Surge 14U White', coach: 'Keith Miller', line: '5th place, Fastpitch Nation Cup (5-4) and 5th place, Halloween Spooktacular I (3-2)' },
        { season: '2024-25', name: 'Long Island Surge Blue 14U', coach: 'Anthony Ciuffo', line: '5th place, Fall\'s Last Blast (3-2)' }
      ]
    },
    {
      id: '16u', label: '16U', tile: 'Prospects and Futures', showcase: true, blurb: 'Second place at Halloween Spooktacular I in October 2025. Showcase track available.',
      squads: [
        {
          id: '16u-prospects', name: 'LI Surge Prospects 16U', reg: 'LI Surge Prospects 16U', home: 'Seaford, NY', asOf: 'Fall 2026',
          coaches: ['Christopher Roth'], board: true,
          finishes: [{ date: 'Oct 11, 2025', event: 'Halloween Spooktacular I', place: '2nd place', record: '2-2-1' }],
          roster: [['33', 'Hailey Karol'], ['25', 'McKaela Genna'], ['5', 'Lilly Duet'], ['12', 'Hazel Miller'], ['6', 'Juliet Roth'], ['10', 'Abigail Wyatt'], ['16', 'Leah Schreiner'], ['38', 'Grace Kanellopoulos'], ['24', 'Isabella Bykov'], ['32', 'Madison Pette'], ['77', 'Rylie Betz'], ['30', 'Gianna Garcia']]
        },
        {
          id: '16u-futures', name: 'LI Surge Futures 16U', reg: 'LI Surge Futures 16U', home: 'North Bellmore, NY', asOf: '2025-26',
          coaches: ['Anthony Ciuffo', 'Joseph Tesoriere', 'Robert Fink'], board: true,
          finishes: [],
          roster: [['46', 'Keira Duffy'], ['10', 'Kaylee Sandurs'], ['99', 'Alexa Mormando'], ['26', 'Emma Kearney'], ['3', 'Ava Fink'], ['11', 'Jenna DeGregori'], ['14', 'Eden Tesoriere'], ['4', 'Sophia Gebbie'], ['30', 'Karina Rodriguez'], ['11', 'Sophia Krempa'], ['22', 'Rayya Malik'], ['7', 'Kaitlin Ciuffo'], ['4', 'Hailey Larmann']]
        }
      ]
    },
    {
      id: '18u', label: '18U', tile: 'Gold and Elite', showcase: true, blurb: 'Showcase softball in front of college coaches. Eight seniors committed in the class of 2026.',
      squads: [
        {
          id: '18u-gold', name: 'Long Island Surge Gold 18U', reg: 'Long Island Surge Gold', home: 'Merrick, NY', asOf: 'Summer 2025',
          coaches: ['Kirk Haniff', 'William Brown'], board: true,
          finishes: [{ date: 'Jul 18, 2025', event: 'Fastpitch Nation 14th Annual Summer College Showcase', place: 'Showcase', record: '3-3' }],
          roster: [['10', 'Analyse Brown'], ['14', 'Lilah Eten'], ['22', 'Emily Butera'], ['9', 'Alexandra Dodick'], ['25', 'Kaitlyn Ganly'], ['21', 'Emily Ingersoll'], ['24', 'Gianna Spaventa'], ['58', 'Kayla Denino'], ['48', 'Kathryn Stender'], ['28', 'Lucy Olore'], ['28', 'Kim Dorane'], ['29', 'Nicolette Athanasiou'], ['4', 'Rianna Krempa']]
        },
        {
          id: '18u-elite', name: 'Long Island Surge Elite 18U', reg: 'Long Island Surge Elite', home: 'Merrick, NY', asOf: 'Summer 2025',
          coaches: ['Kirk Haniff', 'Lauren Varagnolo'], board: true,
          finishes: [],
          roster: [['54', 'Abby O\'Brien'], ['3', 'Penelope Knoop'], ['2', 'Marissa Scognamiglio'], ['6', 'Kate Welsh'], ['12', 'Kyra Maddock'], ['8', 'Julia Mennella'], ['2', 'Devin Shah'], ['29', 'Daniella Palmeri'], ['1', 'Danielle Carrino'], ['57', 'Alba Dolengewicz'], ['4', 'Rose Dubrow'], ['7', 'Calla McGarvey']]
        }
      ]
    }
  ],

  /* Real results from public Fastpitch Nation team pages. Highlights only: titles, top finishes
     and .500 or better weekends. */
  results: [
    { date: 'Oct 10, 2026', sort: '2026-10-10', age: '14u', team: 'Long Island Surge 14U', event: 'Women Rule the Field', place: '5th place', record: '3-2' },
    { date: 'Jun 6, 2026', sort: '2026-06-06', age: '14u', team: 'LI Surge Blue 14U', event: 'Bring on the Heat', place: '5th place', record: '3-1' },
    { date: 'May 30, 2026', sort: '2026-05-30', age: '12u', team: 'Long Island Surge 12U', event: 'The Thin Blue Line', place: '3rd place', record: '4-2', top: true },
    { date: 'Oct 11, 2025', sort: '2025-10-11', age: '16u', team: 'LI Surge Prospects 16U', event: 'Halloween Spooktacular I', place: '2nd place', record: '2-2-1', top: true },
    { date: 'Jul 18, 2025', sort: '2025-07-18', age: '18u', team: 'Long Island Surge Gold 18U', event: 'Fastpitch Nation 14th Annual Summer College Showcase', place: 'Showcase', record: '3-3' },
    { date: 'Jun 20, 2025', sort: '2025-06-20', age: '14u', team: 'LI Surge 14U White', event: 'Fastpitch Nation Cup', place: '5th place', record: '5-4' },
    { date: 'Nov 2, 2024', sort: '2024-11-02', age: '14u', team: 'Long Island Surge Blue 14U', event: 'Fall\'s Last Blast', place: '5th place', record: '3-2' },
    {
      date: 'Oct 19, 2024', sort: '2024-10-19', age: '14u', team: 'LI Surge Fastpitch 14U', event: 'Halloween Spooktacular II', place: 'Champions', record: '7-0', champ: true, top: true, runs: '69 runs scored, 12 allowed',
      games: [['W', '12-0', 'CT Wildcats 2011'], ['W', '10-0', 'CT Charmers 14U Ramada'], ['W', '12-1', 'CT Fury 13U'], ['W', '5-4', 'Rhode Island Thunder Gold 14U'], ['W', '12-0', 'Bristol Gators 14U Orange'], ['W', '5-0', 'Halfmoon Aftershock'], ['W', '13-7', 'Northeast Hurricanes 14U Cutuli/King']]
    },
    { date: 'Oct 12, 2024', sort: '2024-10-12', age: '14u', team: 'LI Surge 14U White', event: 'Halloween Spooktacular I', place: '5th place', record: '3-2' }
  ],

  /* SAMPLE: shows how a schedule would look. Not real dates. */
  sampleSchedule: [
    { date: 'Sat, Mar 13', what: 'Spring opener, 12U and 14U', where: 'Long Island' },
    { date: 'Sat, Apr 10', what: 'Weekend tournament, all ages', where: 'Long Island' },
    { date: 'Fri, Jun 18', what: 'College showcase, 16U and 18U', where: 'Northeast' }
  ],

  /* College commitments exactly as the club lists them on lisurge.com (obvious typos corrected). */
  commits: [
    { year: 2026, list: [['Kaitlyn Ganly', 'Roger Williams University'], ['Emily Ingersoll', 'University of Mount St. Vincent'], ['Rianna Krempa', 'Long Island University'], ['Alexa LaBarbara', 'Felician University'], ['Sophia Sanchez', 'Queens College'], ['Marissa Scognamiglio', 'Molloy University'], ['Ruth Small', 'SUNY Oneonta'], ['Gianna Spaventa', 'Barry University']] },
    { year: 2025, list: [['Erin McDaid', 'College of Charleston'], ['Emily Butera', 'Molloy University'], ['Kayla Denino', 'Queens College'], ['Kim Dorane', 'SUNY Fredonia'], ['Juli Murillo', 'Stonehill College'], ['Devin Shah', 'TCNJ']] },
    { year: 2024, list: [['Alexandra Pole', 'North Dakota State University'], ['Gianna Haniff', 'University of New Haven'], ['Megan Wegel', 'Molloy University'], ['Casey Kissinger', 'Molloy University'], ['Lauren McSweeney', 'Mercy University'], ['Kiera Jantz', 'Mercy University'], ['Natalie McMichael', 'SUNY Cortland'], ['Gabriella Facciponti', 'Ithaca College'], ['Nicole Stueckenschneider', 'Catholic University of America'], ['Madison DeMaio', 'Farmingdale State College'], ['Hailey Cannon', 'Farmingdale State College'], ['Meghan McGurk', 'Post University'], ['Isabella Thumbhart', 'Hunter College']] },
    { year: 2023, list: [['Alexa Hospodar', 'Stonehill College'], ['Rachel Krogman', 'University of New Haven'], ['McKenzie Morgan', 'University of Bridgeport'], ['Kalliope Stefanidis', 'Southern Connecticut'], ['Taylor Brunn', 'Ithaca College'], ['Anna Rahner', 'Farmingdale State College'], ['Madison Anderson', 'SUNY New Paltz'], ['Christina Palmeri', 'Catholic University of America'], ['Brigid Hood', 'Ave Maria University']] },
    { year: 2019, list: [['Summer Bartnick', 'Albertus Magnus'], ['Julia Cuttone', 'Baruch College'], ['Rosanna Cuttone', 'York College (PA)'], ['Gianna Dilillo', 'Farmingdale State College'], ['Gianna Galanoudis', 'Farmingdale State College'], ['Melanie Koster', 'Catholic University'], ['Melanie McClinchey', 'Mt. St. Mary\'s'], ['Jenna Valentin', 'Farmingdale State College']] },
    { year: 2018, list: [['Jessica Clark', 'Farmingdale State College'], ['Brianna Lomonaco', 'Oswego State University'], ['Mirren O\'Mahony', 'Farmingdale State College'], ['Kayla Pilotti', 'Hunter College'], ['Julianna Prescia', 'Farmingdale State College'], ['Elisse Prete', 'Hofstra University (club team)'], ['Priscilla Rivera', 'Farmingdale State College'], ['Andreya Weaver', 'Sacred Heart (club team)']] },
    { year: 2017, list: [['Cailin Cleary', 'Endicott College'], ['Lexie Collard', 'Farmingdale State College'], ['Dani D\'Angelo', 'Queens College'], ['Katie Loffman', 'SUNY Oneonta'], ['Kelly McKenna', 'Maryland University'], ['Sabrina Seeger', 'St. Joseph\'s Brooklyn'], ['Erin Ferro', 'Scranton University'], ['Ally Bricker', 'Hunter College'], ['Kayla Castellano', 'Westfield College'], ['Kayla Nunez', 'Farmingdale State College'], ['Erin Pfister', 'Farmingdale State College'], ['Julia Palopoli', 'SUNY Brockport'], ['Sara Stransky', 'SUNY Utica'], ['Shannon Durham', 'Farmingdale State College'], ['Gabby Gusmano', 'Farmingdale State College'], ['Kelly Agostini', 'SUNY Purchase'], ['Nicole LaScala', 'SUNY Oswego']] },
    { year: 2016, list: [['Amanda Cox', 'Farmingdale State College'], ['Grace Bandini', 'Salisbury University'], ['Lauryn Butler', 'Marywood University'], ['Natalie Rodgers', 'Farmingdale State College'], ['Lexi Romano', 'Roger Williams University']] }
  ],
  /* Alumni headshots: 'First Last' -> path in img/alumni/. Only exact name and school matches. */
  alumniPhotos: {},

  /* The club's real 2026-27 tryout interest form (a Google Form on lisurge.com), field for field. */
  tryoutAges: ['10u', '12u', '14u', '16u', '18u'],
  positions: ['Pitcher', 'Catcher', '1B', '2B', '3B', 'SS', 'LF', 'CF', 'RF'],
  showcaseNote: 'College Showcase teams travel extensively to the top tournaments and elite showcases throughout the Northeast and East Coast.',

  news: [
    { tag: 'Tryouts', date: '2026-27 season', title: 'Tryout interest form is open for 10U through 18U', body: 'The 2026-27 tryout interest form is open for 10U, 12U, 14U, 16U and 18U. Players in 16U and 18U can ask to be considered for a College Showcase team.', link: 'tryouts.html', cta: 'Fill out the form' },
    { tag: 'College', date: 'Class of 2026', title: 'Eight seniors commit in the class of 2026', body: 'Kaitlyn Ganly (Roger Williams), Emily Ingersoll (Mount St. Vincent), Rianna Krempa (LIU), Alexa LaBarbara (Felician), Sophia Sanchez (Queens College), Marissa Scognamiglio (Molloy), Ruth Small (SUNY Oneonta) and Gianna Spaventa (Barry).', link: 'commits.html', cta: 'All commitments' },
    { tag: 'Results', date: 'Oct 10, 2026', title: '14U goes 3-2 at Women Rule the Field', body: 'Long Island Surge 14U finished fifth with three wins, two of them by a single run.', link: 'schedule.html', cta: 'Results' },
    { tag: 'Results', date: 'May 30, 2026', title: '12U takes third at The Thin Blue Line', body: 'Long Island Surge 12U went 4-2 on the weekend, with a 13-0 win and an 8-1 win along the way.', link: 'schedule.html', cta: 'Results' },
    { tag: 'Coaches', date: '2025', title: 'Coach Pennino named Skyline Coach of the Year for the third time', body: 'Surge founder Liz Pennino, head coach at Farmingdale State College, earned Skyline Conference Coach of the Year honors in 2021, 2024 and 2025 and led the Rams to the 2025 conference title and an NCAA Division III Championship appearance.', link: 'coaches.html', cta: 'Meet the staff' },
    { tag: 'Results', date: 'Oct 19, 2024', title: '14U wins Halloween Spooktacular II unbeaten', body: 'LI Surge Fastpitch 14U went 7-0 to win Halloween Spooktacular II, scoring 69 runs and allowing 12.', link: 'schedule.html', cta: 'Game by game' }
  ],

  /* SAMPLE recruiting profile: shows what a filled in player page looks like. Not a real person. */
  samplePlayer: {
    name: 'Sample Player', num: '00', team: 'LI Surge 16U', grad: '2029', pos: 'SS / 2B', bats: 'L', throws: 'R',
    about: 'This is a sample profile. A real one is filled in by the player and her family and approved by her coach before it goes live.',
    measurables: [['Home to first', '2.9 sec'], ['Overhand velocity', '58 mph'], ['Exit velocity', '64 mph']],
    season: [['Games', '31'], ['Average', '.412'], ['On base', '.489'], ['Stolen bases', '17']],
    schedule: ['Summer showcase, June', 'Fall showcase, October']
  }
};
