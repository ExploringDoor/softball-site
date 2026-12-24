/* Midwest Aftershock Softball sample site. All content lives here.
   REAL = taken from the club's own pages (midwestaftershock.teamsnapsites.com), read Dec 24, 2026.
   SAMPLE = made up to show a feature, and labelled Sample on the page. */
window.MWA = {
  club: {
    name: 'Midwest Aftershock Softball',
    short: 'Midwest Aftershock',
    area: 'Belvidere, Cherry Valley and Rockford, Illinois',
    mail: ['Midwest Aftershock Softball', 'PO Box 93', 'Cherry Valley, IL 61016'],
    email: 'MidwestAftershockBoard@gmail.com',
    facebook: 'https://facebook.com/midwestaftershocksoftball',
    x: 'https://twitter.com/midwestaftersh1',
    youtube: 'https://www.youtube.com/channel/UCsE8wareUbxFTJP02iyj8Cg/',
    official: 'https://midwestaftershock.com',
    lead: 'Over 120 female athletes call Midwest Aftershock Softball home.',
    pride: 'We pride ourselves on developing young ladies that do great things on and off the diamonds.',
    mission: 'We aim to teach our young female athletes life skills through the game of softball. We will challenge them to do better and help them up when they fall. Through the game of softball we try to instill a work ethic that will aid them throughout life. While not every one of our athletes will go on to play high school, college or beyond we will empower them with skills in teamwork, overcoming adversity, a work ethic, accountability, grace under pressure, and how to cope with loss. We hope that each young lady enjoys their time as a contributing member of the Midwest Aftershock Family.',
    apart: [
      ['Training for players and coaches', 'Commitment to providing training to all of the athletes and the coaches. We have multiple NFCA registered coaches.'],
      ['Year round', 'Commitment to each young lady year round.'],
      ['More than one circuit', 'Our teams compete in multiple different tournament affiliations and leagues.']
    ],
    offField: ['National Honor Society members', 'Student Council members', '4-H participants', 'FFA participants', 'Honor Roll']
  },

  /* REAL: organisations shown on the club's home page */
  circuits: ['USSSA', 'NAFA', 'Premier Girls Fastpitch (PGF)', 'GameDay USA', 'Seminole Sports', 'Roy Gayle', 'Stateline Sports Group'],

  /* REAL: sponsor logos shown on the club's home page */
  sponsors: ["Andy's Professional Landscaping", 'Halo Cupcake', 'Midwest Packaging and Container', 'SIA', 'Wheels by R.T.', 'RPM Contracting', 'Gough Heating & Air Conditioning', 'MFS Insurance Services Inc.', 'Machinery Source LLC'],

  /* REAL: the 12 teams in the club's Teams menu. hs = high school age (players board).
     hold: true = the club's page has a portrait for most of these players, but every one carries a photographer's
     watermark (Amanda Cortese Photography), so none is shown. The third roster value is kept as the file name to use
     (img/players/<name>.webp and <name>-full.webp) if the club or photographer clears them; then remove hold. */
  teams: [
    {
      id: 'es-yakey', name: 'ES National Yakey', age: '18U', hs: true, hold: true,
      coaches: [['Jason Yakey', 'Head Coach', 'jason-yakey'], ['JoAnn Yakey', 'Assistant Coach', 'joann-yakey'], ['Duke Mitchell', 'Assistant Coach', 'duke-mitchell'], ['Mike Shere', 'Assistant Coach', '']],
      roster: [
        ['00', 'Rylie Adams', 'rylie-adams', 'Milwaukee Area Technical College'],
        ['6', 'Sydney Musial', 'sydney-musial'],
        ['7', 'Elizabeth Davis', '', 'Augustana College'],
        ['8', 'MacKenzi Shere', 'mackenzi-shere'],
        ['10', 'Arielle Rich', 'arielle-rich'],
        ['15', 'Natalie Aurit', 'natalie-aurit'],
        ['20', 'Eliza Tatro', 'eliza-tatro', 'Judson University'],
        ['22', 'Janae Burke', 'janae-burke'],
        ['24', 'Hallie Inman', 'hallie-inman'],
        ['33', 'Chloe Schadle', 'chloe-schadle'],
        ['44', 'Brie Kloc', 'brie-kloc'],
        ['48', 'Jenna Warren', 'jenna-warren', 'Milwaukee Area Technical College'],
        ['80', 'Adrianne Baker', 'adrianne-baker', 'Judson University']
      ]
    },
    {
      id: '18u-girten', name: '18U Girten', age: '18U', hs: true, hold: true,
      coaches: [['Mike Girten', 'Head Coach', 'mike-girten'], ['Ryan Ostergard', 'Assistant Coach', ''], ['Mike Winters', 'Assistant Coach', 'mike-winters']],
      roster: [
        ['2', 'Emmie Ostergard', 'emmie-ostergard'],
        ['4', 'MacKenna Barshinger', 'mackenna-barshinger'],
        ['5', 'Alaynna Johnson', 'alaynna-johnson'],
        ['6', 'McKenna Winters', 'mckenna-winters'],
        ['10', 'Mackenzie Lotz', 'mackenzie-lotz'],
        ['10', 'Jasi Ortiz', 'jasi-ortiz'],
        ['13', 'Arissa Witt-Mendoza', ''],
        ['19', 'Elizabeth Mroz', 'elizabeth-mroz'],
        ['20', 'Maylee Baker', 'maylee-baker'],
        ['34', 'Hailey Grimm', 'hailey-grimm'],
        ['40', 'Natalee Vannattar', 'natalee-vannattar'],
        ['44', 'Mia Girten', 'mia-girten']
      ]
    },
    {
      id: '18u-bolen', name: '18U Bolen', age: '18U', hs: true, hold: true,
      coaches: [['Jon Bolen', 'Head Coach', '']],
      roster: [
        ['3', 'Alexi Czochara', 'alexi-czochara'],
        ['6', 'Madey Diedrich', ''],
        ['11', 'Mylee Glaser', 'mylee-glaser'],
        ['12', 'Hayleigh Heuerman', 'hayleigh-heuerman'],
        ['17', 'Lydia Phillips', ''],
        ['20', 'Arianna Rodriguez', '', 'William Penn'],
        ['21', 'Madyson Geordt', ''],
        ['22', 'Samantha Abate', 'samantha-abate', 'Highland Community College'],
        ['25', 'Ellie Bolen', 'ellie-bolen'],
        ['32', 'Naomi Quinones', 'naomi-quinones']
      ]
    },
    {
      id: '16u-trevino', name: '16U Trevino', age: '16U', hs: true,
      motto: 'Never take a play off. 100% effort. 100% of the time.',
      coaches: [['Bryce Trevino', 'Head Coach', 'bryce-trevino'], ['Paul Martinez', 'Assistant Coach', 'paul-martinez'], ['Dave Berg', 'Assistant Coach', 'dave-berg']],
      roster: [
        ['2', 'Addison Gosnell', 'addison-gosnell'],
        ['4', 'Mya Martinez', 'mya-martinez'],
        ['11', 'Isabelle Berg', 'isabelle-berg'],
        ['13', 'Phelisity Lopez', 'phelisity-lopez'],
        ['17', 'Cadence Trevino', 'cadence-trevino'],
        ['20', 'Kaylee Bacher', 'kaylee-bacher'],
        ['23', 'Jackie Lira', 'jackie-lira'],
        ['24', 'Emma Bottcher', 'emma-bottcher'],
        ['50', 'Addison Whipple', 'addison-whipple'],
        ['88', 'Kylin Gibbs', 'kylin-gibbs']
      ]
    },
    { id: '16u-delmore', name: '16U Delmore', age: '16U', hs: true },
    { id: '15u-sanders', name: '15U Sanders', age: '15U', hs: true },
    { id: '14u-thompson', name: '14U Thompson', age: '14U' },
    { id: '13u-podraza', name: '13U Podraza', age: '13U', teamPhoto: ['podraza-11u', 1280, 960, 'Podraza 11U. Posted by the club in October 2023.'] },
    { id: '12u-fedie', name: '12U Fedie', age: '12U' },
    { id: '11u-klemett', name: '11U Klemett', age: '11U' },
    { id: '10u-morrill', name: '10U Morrill', age: '10U' },
    { id: '8u-grimm', name: '8U Grimm', age: '8U' }
  ],

  /* REAL: Board of Directors page */
  board: [
    ['Jason Yakey', 'President', '', 'jason-yakey'],
    ['Anthony Podraza', 'Vice President', '', 'anthony-podraza'],
    ['JoAnn Yakey', 'Treasurer', 'Term ends 2027', 'joann-yakey'],
    ['Jodi Girten', 'Secretary', 'Term ends 2026', ''],
    ['Ryan Ostergard', 'Director', 'Term ends 2028', ''],
    ['Stephanie Grimm', 'Director', 'Term ends 2028', ''],
    ['Eric Fedie', 'Director', 'Term ends 2027', 'eric-fedie'],
    ['Ashley Klemett', 'Director', 'Term ends 2027', 'ashley-klemett']
  ],

  /* REAL: "Success on and off the Field" list on the club's About Us page. [year, event, finish, team tag as the club wrote it] */
  honors: [
    [2025, 'NAFA 10U Open Nationals', 'National Champions', '10U AK'],
    [2025, 'PGF State 18U Open', 'Champions', '18U CR'],
    [2025, 'PGF State 18U Open', 'Runner Up', '18U Pride'],
    [2025, 'NAFA Spring State 12U', 'Champions', '12 AP'],
    [2025, 'NAFA Spring Swing', 'Champions', '12 AP'],
    [2025, 'USSSA Summer Spectacular', '1st Place', '12 AP'],
    [2025, 'Cyclone Clash', 'Champions', '12U AP'],
    [2025, 'Great Lakes Firecracker', 'Top 3 Finish', '18U Pride'],
    [2024, 'Wisconsin PGF/GTS', 'Champions', '18U ES'],
    [2024, 'DeMarini Showcase 18U', 'Champions', '16U Pride'],
    [2023, 'IL/IA USSSA 18B State', 'State Champions', '16U Pride'],
    [2023, 'NAFA 18U Open State', 'State Champions', '18U ES'],
    [2022, 'IL/IA USSSA 10U C State', 'State Champions', '9U AP'],
    [2022, 'IL/IA USSSA 10U B State', 'State Champions', '10U MH'],
    [2022, 'Spring Swing', 'Champions', '9U AP'],
    [2022, 'USSSA Roselle Spectacular', 'Runner Up', 'Aftershock Pride TC'],
    [2022, 'CTW Spring Fever', 'Runner Up', '9U AP'],
    [2022, 'Rockford GameDay Silver Series 14U B', 'Runner Up', '08 MW'],
    [2022, 'Elgin GameDay Silver Series 14U B', 'Runner Up', '08 MW'],
    [2021, 'IL/IA USSSA 12U C State', 'State Champions', '08 MW'],
    [2021, 'IL/IA USSSA 12U C State', 'State Runner Up', '12U SD'],
    [2021, 'USSSA Baby Got Bat', 'Champions', 'Aftershock Pride TC'],
    [2021, 'USSSA QC May Madness', 'Champions', '13U TC'],
    [2021, 'BYB Summer Slam 12U C', 'Champions', '08 MW'],
    [2021, 'BYB Summer Slam 12U C', 'Runner Up', '12U SD'],
    [2021, "USSSA Mother's Day Challenge", 'Champions', '13U TC'],
    [2021, 'Scarecrow Slam', 'Runner Up', '9U AP'],
    [2021, 'Rockford GameDay Silver Series 14U B', 'Runner Up', '08 MW'],
    [2020, 'IL/IA USSSA 12U C State', 'State Champions', '12U TC'],
    [2020, 'USSSA Softballpalooza', 'Runner Up', '12U TC']
  ],

  /* REAL: Registration page, "2026/2027 Season Tryout Dates and Locations" */
  tryouts: [
    ['2026-07-15', '6:00 to 8:00 PM', 'bnhs', '13U to 18U'],
    ['2026-07-19', '4:00 to 6:00 PM', 'bnhs', '8U to 14U'],
    ['2026-07-20', '6:00 to 8:00 PM', 'dj', '8U to 18U'],
    ['2026-07-27', '6:00 to 8:00 PM', 'river', '8U to 18U']
  ],
  tryoutNote: 'Private tryouts may be available for each team and age. Please indicate this request on the registration form and a representative will be in contact with you.',
  fields: [
    { id: 'bnhs', name: 'Belvidere North High School', sub: 'JV Field', addr: '9393 Beloit Rd', city: 'Belvidere, IL 61008' },
    { id: 'dj', name: 'Davis Junction Softball Fields', sub: '', addr: '101 Lincoln Avenue', city: 'Davis Junction, IL 61020' },
    { id: 'river', name: 'Riverdahl School Fields', sub: '', addr: '3520 Kishwaukee Street', city: 'Rockford, IL 61109' }
  ],

  /* SAMPLE: the club posts no schedule. These rows only show how a schedule page works. */
  sampleSchedule: [
    ['2027-04-17', '2027-04-18', 'Spring opener', 'Rockford, IL', '10U to 14U'],
    ['2027-05-08', '2027-05-09', 'May weekend tournament', 'Belvidere, IL', '8U to 12U'],
    ['2027-05-22', '2027-05-23', 'Memorial weekend tournament', 'Elgin, IL', '14U to 18U'],
    ['2027-06-11', '2027-06-13', 'June showcase', 'Madison, WI', '16U and 18U'],
    ['2027-06-25', '2027-06-27', 'State tournament weekend', 'Peoria, IL', 'All ages'],
    ['2027-07-09', '2027-07-11', 'Summer finale', 'Rockford, IL', 'All ages']
  ],

  /* SAMPLE player: every value here is made up to show what a full recruiting page can hold. */
  samplePlayer: {
    name: 'Sample Player', num: '27', team: '18U sample team', grad: '2028', pos: 'SS / 2B', bt: 'R / R',
    measurables: [['Home to first', '2.95 sec'], ['Overhand velocity', '61 mph'], ['Exit velocity', '68 mph'], ['Pop time', 'Not a catcher']],
    academics: 'Academic details only when the family chooses to share them.',
    schedule: [['Jun 11 to 13', 'June showcase', 'Madison, WI'], ['Jun 25 to 27', 'State tournament weekend', 'Peoria, IL'], ['Jul 9 to 11', 'Summer finale', 'Rockford, IL']],
    about: 'Three or four plain sentences from the player go here: what she plays, what she is working on, and what she wants to study.'
  },

  /* News: written for this sample from facts on the club's own pages. No dates invented. */
  news: [
    { id: 'national-title', tag: 'Titles', title: '10U brings home a NAFA national title', body: ['The club lists the 2025 NAFA 10U Open National Championship among its honors, won by the team it tags 10U AK.', 'It sits at the top of a 2025 list that also has a PGF 18U Open state title, a NAFA Spring State 12U title and wins at the NAFA Spring Swing, the USSSA Summer Spectacular and the Cyclone Clash.'], link: ['about.html#honors', 'See every title'] },
    { id: 'college', tag: 'College', title: 'Seven 18U players with a college next to their name', body: ['The 18U rosters list a college beside seven players: Milwaukee Area Technical College (two), Judson University (two), Augustana College, William Penn and Highland Community College.'], link: ['commits.html', 'See the players'] },
    { id: 'tryouts', tag: 'Tryouts', title: '2026/2027 tryouts ran at three fields', body: ['Four tryout nights in July covered 8U through 18U at Belvidere North High School, the Davis Junction Softball Fields and the Riverdahl School Fields.', 'The club says private tryouts may be available for each team and age.'], link: ['tryouts.html', 'Ask about a private tryout'] },
    { id: 'pgf', tag: 'Titles', title: 'Champion and runner up at the same PGF state tournament', body: ['Two Aftershock 18U teams are listed first and second at the 2025 PGF State 18U Open: 18U CR as champions and 18U Pride as runner up.'], link: ['about.html#honors', 'See every title'] }
  ],

  /* Photo gallery: [file, w, h, caption]. All from the club's own site. */
  gallery: [
    ['lineup-2024', 1600, 670, '16U Winters, October 2024. Club photo.'],
    ['podraza-11u', 1280, 960, 'Podraza 11U. Posted by the club in October 2023.']
  ]
};
