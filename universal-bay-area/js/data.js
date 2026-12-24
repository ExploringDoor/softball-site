/* Universal Bay Area sample site: all content lives here.
   REAL = taken from universalbayarea.org (pages and the club's own roster / schedule graphics) on Dec 24, 2026,
   or from the club's public SportsRecruits page where marked sr:1. Anything marked sample:true is made up to show a feature. */
window.UBA = {
  club: {
    name: 'Universal Bay Area',
    short: 'UBA',
    where: 'Bay Area, California',
    founder: 'Jason Tatro',
    phone: '(510) 619-6617',
    facebook: 'https://www.facebook.com/18universalgold',
    instagram: 'https://www.instagram.com/universal_bayarea_tatro',
    x: 'https://www.x.com/universaltatro',
    about: 'Universal Bay Area was founded by Coach Jason Tatro. Coach Tatro has dedicated the last decade to helping athletes succeed and achieve their dreams of playing at the next level.',
    join: 'Interested in becoming part of the Universal Bay Area family? Contact Coach Tatro.',
    notAffiliated: 'Universal Bay Area is not affiliated with Universal Fastpitch.'
  },

  /* Team order and names exactly as the club's own menu lists them (12 team pages). */
  teams: [
    {
      id: '18u-gold', name: 'Tatro 18U Gold', age: '18U', hs: true, photo: '5019',
      rosterLabel: 'Spring / Summer 2027 roster', rosterSrc: 'the roster announcement on the club\'s home page',
      staff: [['Head Coach', 'Jason Tatro'], ['Assistant Coach', 'Matt Boykin'], ['Assistant Coach', 'Mindy Scott'], ['Assistant Coach', 'Gary Alemenia']],
      staffSrc: 'the club\'s 2026 fall roster graphic',
      cols: ['class', 'pos', 'school'],
      roster: [
        { n: '00', name: 'Kennedy Fane' },
        { n: '2', name: 'Liana Aguilar', cls: 2029, pos: 'CF / OF', sr: 1, face: 'aguilar' },
        { n: '3', name: 'Jaylah Thomas', cls: 2029, pos: 'P / UTL', sr: 1, face: 'thomas' },
        { n: '4', name: 'Nichaela West', cls: 2028, pos: 'INF / UTL', sr: 1 },
        { n: '6', name: 'Samantha Ruiz', cls: 2028, pos: 'INF / OF', sr: 1 },
        { n: '8', name: 'Evoleht Stuhr', cls: 2028, pos: 'OF / 2B', face: 'stuhr', note: 'Team Germany, Triple Crown International Challenge' },
        { n: '9', name: 'Madison Blurton', cls: 2029, pos: 'OF / SS / 2B', sr: 1 },
        { n: '11', name: 'Kennedy Spatz', cls: 2029, pos: '1B / 2B', sr: 1, face: 'spatz' },
        { n: '13', name: 'Viviana Moguel', cls: 2028, pos: 'C / UTL', school: 'College Park High School', face: 'moguel' },
        { n: '16', name: 'Ally Martinez', cls: 2029, pos: 'SS / 2B / OF', sr: 1, face: 'martinez' },
        { n: '17', name: 'Reese Vaulet', cls: 2028, pos: '3B / C', sr: 1 },
        { n: '22', name: 'Clementine Wyse', cls: 2029, pos: 'OF / 2B', sr: 1 },
        { n: '23', name: 'Rachael Cayabyab', cls: 2028, pos: '2B / OF / SS', sr: 1 },
        { n: '26', name: 'Alli Mangels', cls: 2028, pos: 'P', school: 'Casa Grande High School', face: 'mangels' },
        { n: '88', name: 'Alanna Williams', cls: 2028, pos: '2B / OF', sr: 1 },
        { n: '99', name: 'Dakota Gaball', cls: 2028, pos: 'P / Corners', school: 'Dixon High School', commit: 'University of the Pacific', face: 'gaball' }
      ],
      schedLabel: 'Fall 2026 schedule',
      sched: [
        ['Sept 11 to 13', 'PGF Org Challenge Invite', 'Salinas'],
        ['Sept 18 to 19', 'PGF Qualifier', 'NorCal'],
        ['Oct 10', 'UBA Org Day', 'Pinole'],
        ['Oct 16 to 18', 'Surf City October Showcase', 'Huntington Beach'],
        ['Oct 24 to 25', 'TC Sparkler NIT Showcase', 'Irvine'],
        ['Oct 30 to Nov 1', 'PGF Ultimate Challenge Invite', 'Salinas'],
        ['Nov 7 to 8', 'Westcoast Elite Fall Showcase', 'Hanford'],
        ['Nov 14 to 15', 'LTG/USA Fall Showcase Invite', 'NorCal'],
        ['Nov 21 to 22', 'TC Don Battles On', 'Chino Hills']
      ],
      gallery: ['4977', '5012', '9134', '8869', '8887', '8899', '4666', '4654', '8875', '4652', '4530', '8897']
    },
    {
      id: '16u-tatro-cook', name: '16U Tatro/Cook', age: '16U', hs: true,
      rosterLabel: '2026/27 roster', rosterSrc: 'the roster graphic on the club\'s 16U Tatro/Cook page',
      staff: [['Head Coach and College Liaison', 'Nicole Cook', 'coach-cook'], ['Assistant Coach', 'Cameron Cook'], ['Assistant Coach', 'Darrell Cash'], ['Assistant Coach', 'Ryan Morales']],
      staffSrc: 'the club\'s 16U Tatro/Cook roster graphics',
      cols: ['class', 'pos', 'bt'],
      roster: [
        { n: '1', name: 'Rachel Horwitz', cls: 2028, pos: 'OF', bt: 'L/R', face: 'horwitz' },
        { n: '4', name: 'Taylor Cook', cls: 2028, pos: 'RHP', face: 'cook' },
        { n: '5', name: 'Aijah Carruth', cls: 2029, pos: 'UT', bt: 'R/R', face: 'carruth' },
        { n: '10', name: 'Sammie Kennedy', cls: 2028, pos: 'LHP / OF', bt: 'L/L', face: 'kennedy' },
        { n: '11', name: 'IJ Hardaway', cls: 2029, pos: 'MIF / OF', bt: 'L/R', face: 'hardaway' },
        { n: '12', name: 'Aubrie Martin', cls: 2028, pos: 'OF', bt: 'R/R', face: 'martin' },
        { n: '21', name: 'Taylor Ford', cls: 2028, pos: 'OF / 2B', bt: 'R/R', face: 'ford' },
        { n: '22', name: 'Brylee Ronsheimer', cls: 2029, pos: 'C', bt: 'R/R', face: 'ronsheimer' },
        { n: '28', name: 'Kearney Opfergelt', cls: 2028, pos: '3B / RHP', bt: 'R/R', face: 'opfergelt' },
        { n: '47', name: 'Kelsey Erben', cls: 2028, pos: '3B / C', bt: 'R/R', face: 'erben' },
        { n: '92', name: 'Cambria Weerts', cls: 2028, pos: 'LHP / OF', bt: 'L/L', face: 'weerts' },
        { n: '95', name: 'Amelia Morrison', cls: 2028, pos: '2B / 3B', bt: 'R/R', face: 'morrison' },
        { n: '96', name: 'Jamaya Garrett', cls: 2029, pos: 'Corner', bt: 'R/R', face: 'garrett' },
        { n: '99', name: 'Layla Rollans', cls: 2029, pos: 'MIF / OF', bt: 'R/R', face: 'rollans' }
      ],
      schedLabel: 'Fall 2026 schedule',
      sched: [
        ['Sept 11 to 13', 'PGF Organizational Challenge (invite only)', 'Salinas'],
        ['Sept 26 to 27', 'Alliance Qualifier', 'Folsom'],
        ['Oct 10', 'UBA Org Day', 'Pinole'],
        ['Oct 30 to Nov 1', 'PGF Ultimate Challenge (invite only)', 'Salinas'],
        ['Nov 6 to 8', 'West Coast Elite Showcase', 'Hanford'],
        ['Nov 14 to 16', 'LTG/USA Fall Showcase (invite only)', 'Elk Grove'],
        ['Nov 20 to 22', 'TC Don Battles On', 'Chino Hills']
      ]
    },
    { id: '16u-cook-cordoza', name: '16U Cook/Cordoza', age: '16U', hs: true, soon: true },
    {
      id: '16u-tatro-martinez', name: '16U Tatro/Martinez', age: '16U', hs: true,
      rosterLabel: '2026 fall roster', rosterSrc: 'the roster graphic on the club\'s 16U Tatro/Martinez page',
      staff: [['Head Coach', 'Jose Martinez'], ['Assistant Coach', 'Joey Brennan'], ['Assistant Coach', 'Mark Greer']],
      staffSrc: 'the club\'s 2026 fall roster graphic',
      cols: ['class', 'pos'],
      roster: [
        { n: '3', name: 'Kamryn Labson', cls: 2028, pos: 'OF / 2B / P', sr: 1 },
        { n: '4', name: 'Bailey Gasolonga', cls: 2029, pos: 'P / UTL / 3B', sr: 1 },
        { n: '5', name: 'Alondra Barba', cls: 2029, sr: 1 },
        { n: '7', name: 'Malani Cortez', cls: 2029, pos: '3B / OF', sr: 1 },
        { n: '9', name: 'Evalina Rhodes', cls: 2030, sr: 1 },
        { n: '10', name: 'Camille Hoeke', cls: 2029, pos: 'SS / 2B', sr: 1 },
        { n: '13', name: 'Braylon Gasolonga', cls: 2029, pos: 'OF', sr: 1 },
        { n: '23', name: 'Mia Kaufman', cls: 2028, sr: 1 },
        { n: '24', name: 'Maia Louie', cls: 2028, pos: 'C / 2B / OF', sr: 1 },
        { n: '27', name: 'Rozaria Fontenot', cls: 2029, pos: '1B / 3B', sr: 1 },
        { n: '28', name: 'Kendal Schaefer', cls: 2029, sr: 1 },
        { n: '30', name: 'Alaina Montes de Oca', cls: 2029, pos: 'C / 1B', sr: 1 },
        { n: '33', name: 'Corina Giffone', cls: 2028, pos: 'CF / OF / UTL', sr: 1 },
        { n: '36', name: 'Julissa Ramirez', cls: 2029, pos: 'C / 2B / SS', sr: 1 },
        { n: '56', name: 'Alessandra Pacino', cls: 2029, pos: 'C / UTL', sr: 1 },
        { n: '88', name: 'Cali Zepherin', cls: 2028, pos: 'OF / P', sr: 1 },
        { n: '99', name: 'Isabella Herrera', cls: 2029, pos: 'INF / 2B / UTL', sr: 1 }
      ]
    },
    {
      id: '14u-cook-mccall', name: '14U Cook/McCall', age: '14U',
      rosterLabel: 'Spring 2027 roster', rosterSrc: 'the McCall 14U roster on the club\'s home page',
      staff: [['Head Coach', 'Jeff McCall'], ['Assistant Coach', 'Amanda Chambers'], ['Pitching Coach', 'Ciara McCall'], ['Assistant Coach', 'Sam Loudon']],
      staffSrc: 'the club\'s McCall 14U roster graphics',
      cols: [],
      roster: [
        { n: '6', name: 'Tara Loudon' }, { n: '10', name: 'Sam Hunter' }, { n: '11', name: 'Ella McCall' }, { n: '19', name: 'Elena Chambers' },
        { n: '20', name: 'Madeline Raudio' }, { n: '21', name: 'Zamara McBride' }, { n: '22', name: 'Cali Kelley' }, { n: '28', name: 'Lucy Kimball' },
        { n: '40', name: 'Genesis Marin Buenfil' }, { n: '70', name: 'Ryan Morris' }, { n: '96', name: 'Zoey Dolcini' }, { n: '99', name: 'Maya Carte' }
      ]
    },
    {
      id: '14u-garcia-2k11', name: '14U Garcia 2K11', age: '14U', photo: 'fullsizerend', alt: 'Tatro Garcia, Class of 2030',
      rosterLabel: 'Summer 2027 roster', rosterSrc: 'the Tatro Garcia roster on the club\'s home page',
      cols: [],
      roster: [
        { n: '00', name: 'Bree Kelly' }, { n: '02', name: 'Brennan Katz' }, { n: '05', name: 'Reagan Lee' }, { n: '09', name: 'Reese James' },
        { n: '12', name: 'Jade Katarzy' }, { n: '16', name: 'Eve Dement' }, { n: '19', name: 'Jolene Ingrassia' }, { n: '22', name: 'Keira Wong' },
        { n: '24', name: 'Sophia Garcia' }, { n: '27', name: 'Sidney Bittner' }, { n: '42', name: 'Michaela Brown' }, { n: '43', name: 'Jennah Akilan' },
        { n: '97', name: 'Kyla Alvarez' }, { n: '99', name: 'Coco Jacobson' }
      ],
      honors: ['2nd place and $750 at PGF Pretty in Pink Bash For Cash', 'PGF National Berth Winner, 2026'],
      gallery: ['5903', '1005', '6285', '2950', 'f9c15cf7', '9804']
    },
    {
      id: '14u-tatro-sample', name: '14U Tatro/Sample', age: '14U', photo: '6280',
      rosterLabel: 'Fall 2026 roster', rosterSrc: 'the roster graphic on the club\'s 14U Tatro/Sample page',
      cols: [],
      roster: [
        { n: '3', name: 'Ellie Ginilo' }, { n: '8', name: 'Jen Osborne' }, { n: '9', name: 'Tenley Owens' }, { n: '11', name: 'Avery Rofkahr' },
        { n: '17', name: 'Riley Perry' }, { n: '18', name: 'Alayna Erikson' }, { n: '20', name: 'Nayeli Sample' }, { n: '21', name: 'Emily Wade' },
        { n: '25', name: 'Brooklyn Williams' }, { n: '26', name: 'Sofia Moran' }, { n: '27', name: 'Reagan Stice' }, { n: '28', name: 'Karissa Kinder' },
        { n: '99', name: 'Sophia Funes' }
      ],
      gallery: ['5244']
    },
    {
      id: '14u-branich-soares', name: '14U Branich/Soares', age: '14U', alt: 'Shown as Branich-Herman 14U on the club\'s fall roster graphic',
      rosterLabel: '2026 fall roster', rosterSrc: 'the Branich-Herman 14U graphic on the club\'s team page', initials: true,
      cols: [],
      roster: [
        { n: '1', name: 'Ruby B.' }, { n: '2', name: 'Lexi M.' }, { n: '3', name: 'Maleah L.' }, { n: '7', name: 'Ava R.' }, { n: '8', name: 'Ava B.' },
        { n: '15', name: 'Cole B.' }, { n: '16', name: 'Kate M.' }, { n: '17', name: 'Bella H.' }, { n: '20', name: 'Hannah B.' }, { n: '25', name: 'Jayden S.' },
        { n: '27', name: 'Delaney H.' }, { n: '29', name: 'Bella C.' }, { n: '42', name: 'Denning J.' }, { n: '51', name: 'Violet H.' }, { n: '88', name: 'Mila D.' }
      ],
      schedLabel: 'Fall 2026 tournament schedule',
      sched: [
        ['Sept 12 to 13', 'PGF Back to School Tourney', 'Tracy'],
        ['Sept 19 to 20', 'PGF National Qualifier', 'Stockton'],
        ['Oct 3 to 4', 'PGF Pretty in Pink Bash for Cash Tourney', 'Tracy'],
        ['Oct 24 to 25', 'PGF Monster Mash for Cash', 'Stockton'],
        ['Nov 7 to 8', 'PGF Swing for the Rings Tourney', 'Modesto'],
        ['Nov 20 to 23', 'Triple Crown Don Battles On Tourney', 'SoCal']
      ]
    },
    { id: '12u-tatro-baca', name: '12U Tatro/Baca', age: '12U', soon: true },
    {
      id: '12u-tatro-stites', name: '12U Tatro/Stites', age: '12U',
      rosterLabel: '2027 Spring / Summer roster', rosterSrc: 'the 12U Tatro/Stites roster on the club\'s home page', initials: true,
      cols: [],
      roster: [
        { n: '6', name: 'Quinn H.' }, { n: '11', name: 'Sophia H.' }, { n: '14', name: 'Madison O.' }, { n: '16', name: 'Olivia S.' }, { n: '17', name: 'Ava Y.' },
        { n: '18', name: 'Vanessa L.' }, { n: '22', name: 'Aubrey O.' }, { n: '23', name: 'Jayla V.' }, { n: '24', name: 'Greenlee S.' }, { n: '28', name: 'Layla D.' },
        { n: '30', name: 'Tatum R.' }, { n: '33', name: 'Charlie A.' }, { n: '49', name: 'Harper P.' }, { n: '88', name: 'Cece J.' }
      ],
      schedLabel: 'Fall 2026 tournament schedule',
      sched: [
        ['Sept 12 to 13', 'PGF Back to School Tournament', 'Tracy'],
        ['Sept 26 to 27', 'PGF Phil Mumma Memorial', 'Stockton or Tracy'],
        ['Oct 10 to 11', 'PGF Qualifier Tournament', 'Tracy'],
        ['Oct 24 to 25', 'PGF Monster Mash for Cash', 'Stockton'],
        ['Nov 7 to 8', 'PGF South Bay Showdown', 'San Jose'],
        ['Nov 14 to 15', 'PGF Young Guns Tournament', 'Stockton']
      ]
    },
    { id: '10u-tatro-soares', name: '10U Tatro/Soares', age: '10U', soon: true },
    { id: '10u-tatro-kiss', name: '10U Tatro/Kiss', age: '10U', soon: true }
  ],

  /* Real: the "Tatro 10U" roster on the club's home page. The club has two 10U team pages and does not say which one this is,
     so it is shown under its own name on the 10U pages. First name and last initial only. */
  tenU: {
    label: 'Tatro 10U, Spring / Summer 2027',
    roster: [
      { n: '1', name: 'Peyton M.' }, { n: '2', name: 'Elena C.' }, { n: '5', name: 'Alijah C.' }, { n: '9', name: 'Aria B.' }, { n: '11', name: 'Chloe G.' },
      { n: '12', name: 'McKinley P.' }, { n: '16', name: 'Juliana M.' }, { n: '18', name: 'Maddie G.' }, { n: '19', name: 'Mela H.' }, { n: '24', name: 'Natalia S.' }, { n: '99', name: 'Amelia M.' }
    ]
  },

  /* "Coach Tatro's Committed Players", from the club's commits page. Names and colleges are read from the club's own graphics.
     f = our tight crop of the club's graphic (img/alumni), or a roster headshot. No f = initials. */
  commits: [
    { name: 'Dakota Gaball', college: 'University of the Pacific', cls: 2028, team: 'Tatro 18U Gold', f: 'gaball' },
    { name: 'Makenna Choi', college: 'Oregon State', team: 'Tatro 18U', f: 'choi' },
    { name: 'Sia Marsh', college: 'Cal Poly', team: 'Tatro/Choi 2027', f: 'marsh' },
    { name: 'Veronica Nunez-Miller', college: 'Cal State Monterey Bay', team: 'Tatro 18U', f: 'nunez-miller' },
    { name: 'Julia "JJ" Simon', college: 'UC Riverside', team: 'Tatro 18U', f: 'simon' },
    { name: 'Ayla Serrano', college: 'Sacred Heart University', team: 'Tatro 18U Gold', f: 'serrano' },
    { name: 'Jiyah Caban', college: 'San Francisco State', team: 'Tatro 18U', f: 'caban-j' },
    { name: 'Shay Caban', college: 'Cal State San Marcos', team: 'Tatro 18U', f: 'caban-s' },
    { name: 'Nicole DiMarco', college: 'Cal State San Marcos', team: 'Tatro 18U Gold', f: 'dimarco' },
    { name: 'Ashley Herman', college: 'Biola University', team: 'Tatro 18U', f: 'herman' },
    { name: 'Addison "Addy" Baxter', college: 'UCCS', team: 'Tatro 18U', f: 'baxter' },
    { name: 'Audrey Briant', college: 'Southern Oregon University', team: 'Tatro 18U Gold', f: 'briant' },
    { name: 'McKenzie Ortega', college: 'Sierra College', team: 'Tatro 18U Gold', f: 'ortega' },
    { name: 'Mia Brady', college: 'Chico State', team: 'Universal Tatro', f: 'brady' },
    { name: 'Daisy Pallares', college: 'St. Mary\'s University (San Antonio)', team: 'Tatro 18U Gold' },
    { name: 'Isabella "JJ" Pina', college: 'Cal Poly San Luis Obispo', f: 'pina' },
    { name: 'Sofia Coleman', college: 'Cal State Dominguez Hills' },
    { name: 'Mikayla Garrison', college: 'Utah Valley University', f: 'garrison' },
    { name: 'Mylia Perez', college: 'Stanford' },
    { name: 'Kayla Lee', college: 'North Carolina' },
    { name: 'Alyssa Villarde', college: 'Brown' },
    { name: 'Emerson Meggers', college: 'Utah State' },
    { name: 'Leila Jackson', college: 'University of Redlands' }
  ],
  unnamedSignings: ['Robert Morris', 'Chico State', 'UNLV', 'CSUN', 'CSUN', 'Idaho State'],

  /* Real, from the club's home page. The club posts these without dates. */
  news: [
    { id: 'champs', tag: 'Champions', title: '12U Tatro/Donahue win PGF Swing for the Rings', body: 'Congratulations to our 12U Tatro/Donahue. They went a perfect 6-0 at PGF\'s Swing for the Rings. Champions!', photo: '3074' },
    { id: 'pink', tag: 'Top finish', title: 'Tatro/Garcia 2K11 place 2nd at PGF Pretty in Pink Bash For Cash', body: 'Congratulations to our Universal Bay Area Tatro/Garcia 2K11 team for placing 2nd and earning $750 at PGF Pretty in Pink Bash For Cash!', photo: '6285' },
    { id: 'berth', tag: 'National berth', title: '2K11 team wins a PGF National Berth', body: 'The team holds a PGF National Berth Winner 2026 plaque in this photo from the 14U Garcia 2K11 gallery.', photo: '2950' },
    { id: 'pacific', tag: 'Commitment', title: 'Dakota Gaball commits to University of the Pacific', body: 'Tatro 18U Gold pitcher and corner infielder Dakota Gaball, Class of 2028 from Dixon High School, is committed to University of the Pacific.', face: 'alumni/gaball' },
    { id: 'germany', tag: 'Honor', title: 'Evoleht Stuhr on Team Germany', body: 'Congratulations ladies! Tatro 18U Gold outfielder and second baseman Evoleht Stuhr, Class of 2028, is on Team Germany for the Triple Crown International Challenge, June 25 to 27 in Denver, Colorado.', face: 'faces/stuhr' },
    { id: 'glove', tag: 'Gold Glove', title: 'Gold Glove for Trinity Ramos', body: 'Congratulations to Trinity Ramos on receiving a Gold Glove recognition for her amazing catch in the outfield.' },
    { id: 'rosters', tag: 'Rosters', title: '2027 rosters are out', body: 'Spring and summer 2027 rosters are posted for Tatro 18U, Tatro Garcia, McCall 14U, 12U Tatro/Stites and Tatro 10U. All of them are on the teams pages here.', link: ['teams.html', 'See the teams'] }
  ],

  /* Real: the one opening the club posts on its home page under "Current roster needs". */
  needs: [
    { team: 'Tatro 10U', text: 'We are looking to add one or two more players to this very talented group of young ladies.', more: 'Team is being overseen by the UBA 18U Gold staff and will be getting new coaches in the summer after they finish their senior season of college. Reach out to Coach Tatro if you would like a private workout.' }
  ],

  /* SAMPLE: made up to show how tryout dates and sign-up would look. The club posts no tryout dates. */
  tryouts: [
    { sample: true, date: '2027-07-31', title: '10U and 12U open tryout', time: '9:00 to 11:00 AM', where: 'Field to be announced' },
    { sample: true, date: '2027-07-31', title: '14U open tryout', time: '12:00 to 2:00 PM', where: 'Field to be announced' },
    { sample: true, date: '2027-08-01', title: '16U and 18U open tryout', time: '9:00 AM to 12:00 PM', where: 'Field to be announced' }
  ],

  /* SAMPLE: upcoming events, made up to show the schedule layout. */
  upcoming: [
    { sample: true, date: '2027-03-13', end: '2027-03-14', name: 'Sample spring opener', where: 'Tracy, CA', who: '12U and 14U teams' },
    { sample: true, date: '2027-04-10', end: '2027-04-11', name: 'Sample qualifier', where: 'Stockton, CA', who: '14U and 16U teams' },
    { sample: true, date: '2027-06-18', end: '2027-06-20', name: 'Sample summer showcase', where: 'Salinas, CA', who: '16U and 18U teams' }
  ],

  /* Real: the businesses on the club's "proudly supports" page, with the club's own descriptions. */
  partners: [
    { id: 'rep-it-out', name: 'Rep It Out', kind: 'Training facility, Vallejo', text: 'Bay Area, there is a brand new baseball and softball training facility for your use in Vallejo, California. Elite level to casual, all your needs will be met at Rep It Out through owner and trainer David Cruz. The west side of the building has 5 lanes, 14 by 52 feet, and the east side has 2 larger lanes, 16 by 64 feet.', url: 'https://book.runswiftapp.com/facilities/rep-it-out', cta: 'Visit Rep It Out' },
    { id: '008', name: '008 Training Facility', kind: 'Lessons, cages, strength', text: 'Private lessons in slapping, hitting, throwing and fielding, pitching and catching. Cage rentals (batting cages, bullpens and weight room). Personal training, strength and conditioning, swing analysis, clinics, practice and mentoring.', url: 'https://www.008training.com/', cta: 'Visit 008 Training' },
    { id: '1st-to-3rd', name: '1st to 3rd Fastpitch Softball Tournaments', kind: 'PGF sanctioned tournaments', text: 'Founded to provide affordable, PGF sanctioned youth fastpitch softball tournaments in Northern California and surrounding areas.', url: 'http://1stto3rd.com/', cta: 'Visit 1st to 3rd' },
    { id: 'rhoda', name: 'Recruiting With Rhoda', kind: 'College recruiting help', text: 'Helps prospective student athletes get the most out of their recruiting opportunities and broaden their exposure to college coaches.', url: 'http://www.recruitingwithrhoda.com/about-rhoda.html', cta: 'Visit Recruiting With Rhoda' },
    { id: 'rr-clinics', name: 'R&R Clinics', kind: 'Hitting and fielding clinics', text: 'Hitting and fielding clinics.', url: 'https://www.vagaro.com/rwr2r2m', cta: 'Book a clinic' },
    { id: 'milkman', name: 'Milkman Creations', kind: 'Custom team apparel, Benicia', text: 'A family-owned small business in Benicia, California. Screen printing, embroidery and heat transfers for teams, schools, groups and businesses.', url: 'https://www.milkmancreations.com/about', cta: 'Get custom gear' },
    { id: 'dbat-oakley', name: 'D-BAT Oakley', kind: 'Shown on the club\'s home page' },
    { id: 'bayse-hitz', name: 'Bayse Hitz Athletic Wear', kind: 'Shown on the club\'s home page' }
  ],

  /* Club photos used across the site: [id, width, height, alt]. All from universalbayarea.org. */
  gallery: [
    ['9259', 1280, 853, 'Universal Bay Area team photo in black uniforms'], ['5012', 1280, 960, 'Team lined up with bats in white pinstripes'],
    ['0199', 1280, 720, 'The whole Universal Bay Area organization on one field'], ['5019', 1280, 960, 'Team photo at sunset'],
    ['8869', 1280, 882, 'Pitcher in her delivery under the lights'], ['4977', 1280, 870, 'Team lined up with gloves'],
    ['9134', 1280, 898, 'Team photo on the grass'], ['4666', 1280, 876, 'Diving play in the infield'],
    ['9146', 1280, 902, 'Team photo in white pinstripes'], ['8887', 1280, 909, 'Pitcher mid delivery'],
    ['0200', 1280, 720, 'Org day warm ups'], ['4956', 1280, 838, 'Team lined up along the fence'],
    ['8899', 1280, 793, 'Pitcher follows through'], ['9174', 1280, 960, 'Team photo by the backstop'],
    ['4654', 1280, 854, 'Two outfielders go up for a ball'], ['5651', 1280, 1112, 'Team points at the camera'],
    ['2123', 1280, 417, 'Universal Bay Area, fall 2025 organization photo'], ['8875', 1280, 877, 'Infielder set at second base'],
    ['4970', 1280, 960, 'Team photo under the trees'], ['4652', 1280, 842, 'Glove tap between innings'],
    ['9159', 1280, 960, 'Teams circle up at the pitching circle'], ['8897', 1280, 812, 'Infielder ready'],
    ['5903', 1280, 960, 'Team photo in white pinstripes'], ['4530', 1280, 854, 'Three outfielders'],
    ['8294', 1280, 960, 'Two teams together'], ['8898', 1280, 841, 'Catcher frames a pitch'],
    ['9804', 1280, 843, 'Team photo in black'], ['4664', 1280, 854, 'Pitcher delivers'],
    ['0479', 1280, 1062, 'Team photo by the track'], ['8871', 1280, 816, 'Pitcher fields her position'],
    ['5652', 1080, 810, 'Team throws up the U'], ['4661', 1280, 946, 'High five at the circle'],
    ['9805', 1280, 960, 'Team photo with a PGF National Berth Winner 2026 plaque'], ['4649', 1280, 811, 'Catcher blocks the plate'],
    ['0487', 1280, 862, 'Team photo at home plate'], ['4655', 1280, 854, 'Four teammates from behind'],
    ['6584', 1280, 960, 'Two teams together on the grass'], ['4531', 1280, 854, 'At bat'],
    ['8020', 1280, 960, 'Team photo with medals'], ['8872', 1280, 806, 'Catcher set up'],
    ['0491', 1280, 893, 'Team in the dugout'], ['4436', 1280, 794, 'Catcher in her stance'],
    ['8503', 1280, 977, 'Team huddle photo'], ['4437', 1280, 813, 'Pitcher sets'],
    ['5244', 1280, 960, 'Team photo in pink'], ['4435', 1280, 802, 'Fielding a ground ball'],
    ['6280', 1280, 946, 'Team photo in black'], ['0475', 1280, 942, 'Team photo with pink socks'],
    ['2755', 1280, 960, 'Teams together at home plate'], ['0539', 1280, 960, 'Team photo in black tees'],
    ['1005', 1280, 904, 'Team photo with tournament shirts'], ['fullsizerend', 1280, 1149, 'Team photo in black tees'],
    ['2758', 1280, 960, 'Team lined up on the baseline'], ['0478', 1280, 848, 'Team photo at sunset'],
    ['8390', 1280, 902, 'Team photo with bats'], ['0614', 1280, 960, 'Team photo in maroon'],
    ['3074', 1280, 960, '12U Tatro/Donahue, PGF Swing for the Rings champions'], ['6285', 1280, 809, 'Tatro/Garcia 2K11 with their second place check'],
    ['f9c15cf7', 1280, 1280, 'Universal Bay Area 2K11 team photo'], ['2950', 960, 1280, '2K11 team with a PGF National Berth Winner 2026 plaque and the bracket'],
    ['4936', 1280, 1280, 'Team photo in white'], ['8222', 960, 1280, 'Team photo in white pinstripes'],
    ['2007', 960, 1280, 'Team photo in light blue'], ['9001', 1280, 960, 'Team photo at the 2025 National Championships']
  ]
};
