/* Mass Drifters Softball sample site. All content lives here.
   REAL = taken from massdrifters.com on Dec 24, 2026. Anything made up to show a feature has sample:true and is labelled Sample on the page.
   PHOTOS: the club's own site has no photographs. To add one, drop a web sized file in img/ and fill the slots in "photos" below. Empty slots draw nothing. */
window.MD = {
  club: {
    name: 'Mass Drifters Softball',
    short: 'Mass Drifters',
    town: 'Raynham, Massachusetts',
    season: '2026 to 2027',
    address: ['50 Ryan Drive', 'Raynham, MA 02767'],
    facebook: 'https://www.facebook.com/mass.drifters.7',
    instagram: 'https://www.instagram.com/Massdrifterssoftball',
    x: 'https://twitter.com/@driftersmass',
    official: 'https://www.massdrifters.com',
    tags: ['#DRIFTERNATION', '#DRIFTERSTOGETHER'],
    mission: 'The Mass Drifters mission is to educate, encourage and promote the growth of girls softball while preserving the integrity of the game. We focus on total player development, building a tradition for the future of our girls, to improve their tactical and technical softball training, and most of all, team participation and camaraderie.',
    history: [
      'For over 50 years, the Mass Drifters have stood as one of the most competitive and respected championship softball programs in New England.',
      'The Drifters have produced generations of athletes who played with skill, heart, and an unshakable will to win, both on and off the field.',
      'Our program is led by a high-energy, championship-level coaching staff committed to carrying that tradition of excellence forward.',
      'The Drifters are more than a travel club team. They are a tradition of championship softball built on grit and determination.'
    ],
    /* One line, from the club's own welcome post. Remove this field to drop it from the About page. */
    founder: 'The Drifters were founded by Coach Carol Savino, and the club carries her words forward: "Keep the program strong. Play the game with passion, and never stop striving for excellence."',
    pitch: 'The Mass Drifters have a rich 50+ year history training 1000\'s of female athletes to compete at their highest level. Our passion is teaching the game of softball.'
  },

  /* Photo slots. Leave null or empty and nothing is drawn. Each photo: { src:'img/x.webp', w:1600, h:1067, alt:'', pos:'50% 30%' } */
  photos: { hero: null, about: { src: 'img/photos/orange.webp', w: 1232, h: 826, alt: 'Mass Drifters team in orange after a tournament win' }, facility: null, teams: {}, gallery: [
    { src: 'img/photos/trophies-1.webp', w: 1230, h: 825, alt: 'Mass Drifters team holding up tournament trophies' },
    { src: 'img/photos/trophies-2.webp', w: 922, h: 836, alt: 'Mass Drifters team with trophies under the trees' },
    { src: 'img/photos/orange.webp', w: 1232, h: 826, alt: 'Mass Drifters team in orange after a tournament win' }
  ] },

  board: [
    { name: 'Casey Butler', role: 'President' },
    { name: 'Sara St. Don', role: 'Vice President of Operations' },
    { name: 'Michael Cuscia', role: 'Treasurer' }
  ],

  /* Teams exactly as the club lists them under Teams, in its order. color: navy, orange or gold (from the team's own name). */
  teams: [
    { id: '10u', age: '10U', name: '', full: '10U', color: 'orange', prog: 'u10', label: '2026 to 2027 10U Registration',
      staff: [['Amanda Quigley', 'Head Coach'], ['Darren Noisette', 'Assistant Coach']],
      roster: ['Kinsley B.', 'Mia B.', 'Maite C.', 'Raelynn C.', 'Gianna E.', 'Fiona G.', 'Peyton M.', 'Grace M.', 'Elsa N.', 'Mayah N.', 'Ayah P.', 'Kaley R.'] },
    { id: '12u-navy', age: '12U', name: 'Navy', full: '12U Navy', color: 'navy', prog: 'u12', label: '2026 to 2027 12U Registration',
      staff: [['Christina Berardi', 'Head Coach']],
      roster: ['Emilee C.', 'Abigail D.', 'Ellasandra G.', 'Savannah H.', 'Aaliyah J.', 'Lilly M.', 'Zoe M.', 'Mariska N.', 'Zoiey N.', 'Avery P.'] },
    { id: '12u-orange', age: '12U', name: 'Orange', full: '12U Orange', color: 'orange', prog: 'u12', label: '2026 to 2027 12U Registration',
      staff: [['Kyleigh McGreevy', 'Head Coach'], ['Leah Barnes', 'Assistant Coach']],
      roster: ['Isla C.', 'Harper C.', 'Tamia C.', 'Noell Adena D.', 'Mia F.', 'Kendal J.', 'Anabella K.', 'Caroline L.', 'Emma M.', 'Olivia M.', 'Madelyn M.', 'Ella P.', 'Kayla S.', 'Isabella Z.'] },
    { id: '14u-gold', age: '14U', name: 'Gold', full: '14U Gold', color: 'gold', prog: 'u14', label: '2026 to 2027 14U Season',
      staff: [['Julianna Butler', 'Assistant Coach']],
      roster: ['Callie C.', 'Norah F.', 'Caroline G.', 'Kaitlyn H.', 'Emma L.', 'Vivian P.', 'Harper P.', 'Emma R.', 'Caelyn S.'] },
    { id: '14u-navy', age: '14U', name: 'Navy', full: '14U Navy', color: 'navy', prog: 'u14', label: '2026 to 2027 14U Season',
      staff: [['Caity MacMillan', 'Head Coach'], ['Tayla LaPlante', 'Assistant Coach']],
      roster: ['Keltie A.', 'Kaleigh D.', 'Lucy F.', 'Devine J.', 'Joielynn L.', 'Sophia M.', 'Elliana P.', 'Graycee S.', 'Kaylee T.', 'Lily W.'] },
    { id: '14u-orange', age: '14U', name: 'Orange', full: '14U Orange', color: 'orange', prog: 'u14', label: '2026 to 2027 14U Season',
      staff: [['Lexi Doyle', 'Head Coach'], ['Vickie Woodward', 'Assistant Coach']],
      roster: ['Tyshawnna B.', 'Annabelle D.', 'Violet H.', 'Emmy K.', 'Cassie L.', 'Rosemari M.', 'Ava N.', 'Cora P.', 'Patricia S.', 'Kylee T.', 'Erin T.', 'Katelyn T.', 'Ada Y.'] },
    { id: '16u-gold', age: '16U', name: 'Gold', full: '16U Gold', color: 'gold', prog: 'u16', hs: true, label: '2026 to 2027 16U Season',
      staff: [['Caroline Green', 'Head Coach']],
      roster: ['Audrey Antonellis', 'Charlotte Brenk', 'Sophie Farrington', 'Addison Foster', 'Lylah Gussis', 'Ava Lagasse', 'Susan Lizotte', 'Milena Maloof', 'Piper McGuire', 'Mackenzie Morelli', 'Alexis Rapoza', 'Audrey Walthers'] },
    { id: '18u-navy', age: '18U', name: 'Navy', full: '18U Navy', color: 'navy', prog: 'u18', hs: true, label: '2026 to 2027 18U Season',
      staff: [['Patty Griffin', 'Head Coach']],
      roster: ['Celia Bodurtha', 'Olivia Fontana', 'Sydney Furtado', 'Hayden Gomes', 'Angelica Goodwin', 'Jocelyn Hillery', 'Olivia Lint', 'Cienna Maldonado', 'Addyson McRae', 'Madison Morelli', 'Abby Purtell', 'Emily Salisbury', 'Ava Scotti', 'Mackenzie Terry'] },
    { id: '18u-showcase-gold', age: '18U', name: 'Showcase Gold', full: '18U Showcase Gold', color: 'gold', prog: 'showcase', hs: true, label: '2026 to 2027 18U Showcase Season',
      staff: [['Karlie Pontes', 'Head Coach'], ['Michael Slavin', 'Assistant Coach'], ['Bill Graves', 'Assistant Coach']],
      roster: ['Kennedy Burke', 'Gabriella DeCotis', 'Alivia Furtado', 'Jasmine Goodine', 'Katherine Granata', 'Julia Graves', 'Erin Gunn', 'Zoey Harris', 'Rylie Patterson', 'Morgan Seaman', 'Michaela Slavin'] },
    { id: '18u-showcase-gold-national', age: '18U', name: 'Showcase Gold National', full: '18U Showcase Gold National', color: 'gold', prog: 'showcase', hs: true, label: '2026 to 2027 18U Showcase Season',
      staff: [['Danielle O\u2019Neil', 'Head Coach'], ['Sara St. Don', 'Assistant Coach']],
      /* [name, number, position] where the club's roster page shows them */
      roster: ['Brynn Boucher', 'Sophie Carroll', ['Raegan Costello', '17', 'OF'], 'Kate Fosco', 'Shaelynn Fredey', 'Kinsey Lister', 'Kyleigh Machado', ['Abby Masterson', '', '3B'], ['Madyson Moore', '', 'OF'], ['Kendall ONeil', '', '1B'], 'Michaela Slavin', 'Chloe Stasinos', 'Brooke Wilson'] }
  ],

  /* Program details, word for word from the club's registration pages. */
  programs: {
    u10: { title: '10U', ages: 'For softball athletes that are 10 years of age or younger by August 31st of the current playing season.',
      when: 'The season generally runs from September 1 until August 1.',
      where: 'As weather permits, we practice outside at 154 West Elm Street, Raynham, MA or 17 Narrows Road, Assonet, MA. Should it rain or when we hit inclement weather, we move indoors to our clubhouse at 10 Ryan Drive (off of Rte. 138), Unit 6, Raynham, MA.',
      practices: 'Our 10U team practices once a week on a set evening during the week. Times and day of the week are TBD.',
      tournaments: 'Teams are typically entered into 5 local tournaments, and scrimmages are lined up with other local teams as well.',
      included: ['Two sets of uniforms', 'Helmet', 'Socks', 'Practice t-shirt', 'Bat bag', '5 tournaments and multiple scrimmages'],
      extra: ['Should the team register for a tournament requiring an overnight stay, accommodation costs are the responsibility of the athlete.', 'Winter leagues (exploring options and demand) and scrimmages may require an additional cost to cover field use and umpires.'] },
    u12: { title: '12U', ages: 'For softball athletes that are 12 years of age or younger by August 31st of the current playing season.',
      when: 'The season generally runs from September 1 through mid August.',
      where: 'As weather permits, we practice outside at 154 West Elm Street, Raynham, MA. Should it rain or when we hit inclement weather we move indoors to our clubhouse at 10 Ryan Drive (off of Rte 138), Unit 6, Raynham, MA.',
      practices: 'Each team practices at least once a week on a set evening during the week. Times and day of the week are TBD.',
      tournaments: 'Teams are typically entered into 6 to 7 summer tournaments and 2 fall tournaments.',
      included: ['Two sets of uniforms', 'Helmet', 'Socks', 'Practice t-shirt', 'Bat bag', '6 to 7 summer tournaments and, if possible, 2 fall tournaments'],
      extra: ['Should the team register for a tournament requiring overnight stay, accommodation costs are the responsibility of the athlete.', 'Winter Dome League softball at the Bridgewater Sports Complex (additional fee applies).'] },
    u14: { title: '14U', ages: 'For softball athletes that are 14 years of age or younger by August 31st of the current playing season.',
      when: 'The season generally runs from September 1st through mid August.',
      where: 'As weather permits, we practice outside at 154 West Elm Street, Raynham, MA. Should it rain or when we hit inclement weather we move indoors to our clubhouse at 10 Ryan Drive (off of Rte 138), Unit 6, Raynham, MA.',
      practices: 'Each team practices at least once a week on a set evening during the week. Times and day of the week are TBD.',
      tournaments: 'Teams are typically entered in 6 to 8 tournaments per season, which may include fall tournaments as they become available.',
      included: ['Two sets of uniforms', 'Helmet', 'Socks', 'Practice t-shirt', 'Bat bag', '6 to 7 summer tournaments and, if possible, 2 fall tournaments'],
      extra: ['Should the team register for a tournament requiring overnight stay, accommodation costs are the responsibility of the athlete.', 'Winter Dome League softball in the Bridgewater Sports Complex (additional fee applies).'] },
    u16: { title: '16U', ages: 'For softball athletes that are 16 years of age or younger by August 31st of the current playing season.',
      when: 'The season generally runs from September 1st through mid August.',
      where: 'As weather permits, we practice outside at 154 West Elm Street, Raynham, MA. Should it rain or when we hit inclement weather we move indoors to our clubhouse at 10 Ryan Drive (off of Rte 138), Unit 6, Raynham, MA.',
      practices: 'Each team practices at least once a week on a set evening during the week. Times and day of the week are TBD.',
      tournaments: 'Teams are typically entered in 6 to 7 summer tournaments and 2 fall tournaments.',
      included: ['Two sets of uniforms', 'Helmet', 'Socks', 'Practice t-shirt', 'Bat bag', '6 to 7 summer tournaments and 2 fall tournaments'],
      extra: ['Should the team register for a tournament requiring overnight stay, accommodation costs are the responsibility of the athlete.', 'Winter Dome League softball at the Bridgewater Sports Complex (additional fee applies).'] },
    u18: { title: '18U', ages: 'For softball athletes that are 18 years of age or younger by August 31st of the current playing season.',
      when: 'The season generally runs from September 1st through early August.',
      where: 'As weather permits, we practice outside at 154 West Elm Street, Raynham, MA. Should it rain or when we hit inclement weather we move indoors to our clubhouse at 10 Ryan Drive (off of Rte 138), Unit 6, Raynham, MA.',
      practices: 'Each team practices at least once a week. The day of the week is TBD.',
      tournaments: 'Teams are typically entered in 6 to 7 tournaments, which typically includes 1 fall showcase tournament for any uncommitted players.',
      included: ['Two sets of uniforms', 'Helmet', 'Socks', 'Practice t-shirt', 'Bat bag', '5 to 6 summer tournaments and 1 to 2 fall tournaments'],
      extra: ['Travel: should the team register for a tournament requiring overnight stay, accommodation costs are the responsibility of the athlete.', 'Dome play: we participate in two 10 week sessions indoors at the Bridgewater dome. Costs of team entry are shared between the number of players.'] },
    showcase: { title: 'College Showcase', ages: 'For softball athletes that are 18 years of age or younger by August 31st of the current playing season.',
      when: 'The season generally runs from September 1st through mid August.',
      where: 'As weather permits, we practice outside at 154 West Elm Street, Raynham, MA. Should it rain or when we hit inclement weather we move indoors to our clubhouse at 10 Ryan Drive (off of Rte 138), Unit 6, Raynham, MA.',
      practices: 'Each team practices at least once a week, typically on Saturday mornings.',
      tournaments: 'Teams are typically entered in 6 to 7 summer tournaments and 2 fall tournaments.',
      included: ['Two sets of uniforms (3 jerseys)', 'Helmet', 'Socks', 'Practice t-shirt', 'Belts', 'Bat bag', '6 to 7 summer tournaments and 2 fall tournaments'],
      extra: ['Travel: when the team registers for a tournament requiring overnight stay, accommodation costs are the responsibility of the athlete.', 'Dome play: we participate in two 10 week sessions indoors at the Bridgewater dome. Costs of team entry are shared between the number of players.'] }
  },
  progOrder: ['u10', 'u12', 'u14', 'u16', 'u18', 'showcase'],

  /* Where the Drifters play. x,y place the pin on the state drawing (Raynham is 185.8,100). */
  places: [
    { id: 'clubhouse', name: 'Drifters Clubhouse', kind: 'Indoor training', addr: '10 Ryan Drive, Unit 6, Raynham, MA', note: 'Off of Rte. 138. Where every team moves when it rains or the weather turns.', map: 'https://www.google.com/maps/search/?api=1&query=10+Ryan+Drive+Raynham+MA' },
    { id: 'elm', name: 'West Elm Street fields', kind: 'Outdoor practice', addr: '154 West Elm Street, Raynham, MA', note: 'Outdoor practice home for every age group, as weather permits.', map: 'https://www.google.com/maps/search/?api=1&query=154+West+Elm+Street+Raynham+MA' },
    { id: 'assonet', name: 'Narrows Road field', kind: 'Outdoor practice, 10U', addr: '17 Narrows Road, Assonet, MA', note: 'Second outdoor practice site listed for the 10U team.', map: 'https://www.google.com/maps/search/?api=1&query=17+Narrows+Road+Assonet+MA' },
    { id: 'dome', name: 'Bridgewater Sports Complex', kind: 'Winter dome league', addr: 'Bridgewater, MA', note: 'Winter Dome League softball. 18U and Showcase teams play two 10 week sessions indoors.', map: 'https://www.google.com/maps/search/?api=1&query=Bridgewater+Sports+Complex+Bridgewater+MA' }
  ],

  /* The shape of a Drifters year, from the club's program pages. */
  year: [
    { when: 'September 1', what: 'Season opens', text: 'Every team starts its year on September 1. Weekly practice begins outdoors at West Elm Street.' },
    { when: 'Fall', what: 'Fall tournaments', text: 'Up to 2 fall tournaments. 18U teams typically play 1 fall showcase tournament for any uncommitted players.' },
    { when: 'Winter', what: 'Dome and clubhouse', text: 'Winter Dome League softball at the Bridgewater Sports Complex, and indoor work at the clubhouse on Ryan Drive.' },
    { when: 'Summer', what: 'Tournament season', text: 'Most teams enter 6 to 7 summer tournaments. The 10U team plays 5 local tournaments plus scrimmages.' },
    { when: 'August', what: 'Season closes', text: 'Seasons run through early to mid August, depending on the age group.' }
  ],

  /* SAMPLE schedule rows: the club's team schedule pages are empty today. */
  schedule: [
    { date: '2027-01-09', team: '18u-showcase-gold-national', title: 'Winter Dome League, session 2, week 1', place: 'Bridgewater Sports Complex', sample: true },
    { date: '2027-01-09', team: '18u-showcase-gold', title: 'Winter Dome League, session 2, week 1', place: 'Bridgewater Sports Complex', sample: true },
    { date: '2027-01-12', team: '12u-navy', title: 'Indoor practice', place: 'Drifters Clubhouse, 10 Ryan Drive', sample: true },
    { date: '2027-01-13', team: '14u-orange', title: 'Indoor practice', place: 'Drifters Clubhouse, 10 Ryan Drive', sample: true },
    { date: '2027-01-14', team: '10u', title: 'Indoor practice', place: 'Drifters Clubhouse, 10 Ryan Drive', sample: true },
    { date: '2027-01-16', team: '16u-gold', title: 'Winter Dome League', place: 'Bridgewater Sports Complex', sample: true },
    { date: '2027-01-16', team: '18u-navy', title: 'Winter Dome League', place: 'Bridgewater Sports Complex', sample: true },
    { date: '2027-04-10', team: '14u-gold', title: 'First outdoor practice', place: '154 West Elm Street, Raynham', sample: true },
    { date: '2027-06-12', team: '12u-orange', title: 'Summer tournament 1', place: 'Site to be announced', sample: true },
    { date: '2027-06-19', team: '14u-navy', title: 'Summer tournament 1', place: 'Site to be announced', sample: true }
  ],

  news: [
    { id: 'welcome', date: '2026-11-26', title: 'Welcome to the Mass Drifters website', body: ['For over 50 years, the Mass Drifters have stood as one of the most competitive and respected championship softball programs in New England.', 'Our program is led by a high-energy, championship-level coaching staff committed to carrying the Drifters tradition of excellence forward.', 'Thank you to every family who has trusted the Drifters over the years. We are committed to helping this program continue to flourish, on a foundation built to last.', 'Drifters Together!'], src: 'From the club\'s welcome post, shortened.' },
    { id: 'tryouts', date: '', title: 'Tryouts for 2026 to 2027', body: ['Information on Drifters tryouts is posted by the club each season. Add your player to the tryout list and you will hear the moment dates go up.'], link: ['tryouts.html', 'Tryout list'], src: 'From the notice on the club\'s home page.' },
    { id: 'dome', date: '2027-01-04', title: 'Winter Dome League session 2 schedule', body: ['A post like this would carry the week by week dome schedule for each team, with a link straight to the team page.'], sample: true },
    { id: 'gear', date: '2026-12-15', title: 'Uniform and gear pickup night at the clubhouse', body: ['A post like this would tell families when to stop by 10 Ryan Drive for uniforms, helmets and bat bags.'], sample: true }
  ],

  /* The club publishes no commit or alumni list. One sample card shows the layout. */
  alumni: [
    { name: 'Sample Player', college: 'College name', cls: 'Class of 2027', pos: 'Position', sample: true }
  ],

  samplePlayer: {
    name: 'Sample Player', number: '00', team: '18U Showcase Gold National', cls: '2028', pos: 'SS / 2B', bats: 'R / R',
    about: 'This is what a Drifters recruiting page looks like when it is filled in. A college coach lands here from one link and sees everything in one screen: who she is, who coaches her, where to watch her next, and how to reach the club.',
    measurables: [['Home to first', '2.9 sec'], ['Overhand velocity', '62 mph'], ['Exit velocity', '68 mph']],
    academics: [['Graduation year', '2028'], ['Intended major', 'Undecided']],
    events: [['Jun 12', 'Summer tournament 1'], ['Jun 26', 'Summer tournament 2'], ['Jul 10', 'Showcase event']]
  },

  faq: [
    ['How is my daughter\'s age group set?', 'By her age on August 31st of the current playing season. A player who is 12 or younger on that date plays 12U, and so on up through 18U.'],
    ['When does the season run?', 'Seasons generally start September 1 and run through early to mid August.'],
    ['What comes with registration?', 'Two sets of uniforms, helmet, socks, practice t-shirt and bat bag (unless you are a returning Drifter with gear in good shape), plus the team\'s tournament entries.'],
    ['What costs extra?', 'Overnight travel for tournaments is on each family. Winter Dome League play at the Bridgewater Sports Complex carries an additional fee.']
  ]
};
