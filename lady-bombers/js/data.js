/* Clearwater Lady Bombers sample site: content.
   REAL = taken from clearwaterladybombers.com (checked Dec 23, 2026) or an official college roster bio.
   Anything invented to show a feature carries sample:true and is labelled "Sample" on the page. */
window.LB = (function () {
  var club = {
    name: 'Clearwater Lady Bombers',
    short: 'Lady Bombers',
    city: 'Clearwater, Florida',
    founded: 1989,
    field: 'Eddie C. Moore Softball Complex',
    fieldDetail: 'Fields 8 and 9',
    president: 'Jerry King',
    phone: '727-612-1900',
    about: 'The Clearwater Lady Bombers, incorporated as a Florida non-profit corporation, are a premier Ladies Fastpitch Softball organization. Our home field is the beautiful Eddie C. Moore softball complex, Fields 8 and 9, located in Clearwater, FL. Our mission is to provide the finest teaching, opportunities, recognition, and competition required to attain college scholarships. The Lady Bombers also teach teamwork, self respect, initiative, and the dedication required in today\'s world to succeed.',
    history: [
      'Established in 1989, the Lady Bombers have won every major championship east of the Mississippi river. The Lady Bombers were the first non-Californian team to win an ASA 18U Gold Division bronze medal.',
      'The Lady Bombers have fielded teams in the categories of 8U, 10U, 12U, 14U, 16U and 18U and competed in tournaments all over the United States. They have played under many of the various softball organizations including PGF, USA, NSA, TCS, USSSA, AFA, PONY, and ISA.',
      'The 18U Lady Bombers are the only team east of the Mississippi to win the Colorado Fireworks 18U tournament. In 1998, the 18U Gold Lady Bombers became the first team from Florida to qualify for the ASA Nationals. The Lady Bombers have a long tradition of excellence by placing in the top 5 at the ASA / NSA / USSSA / TCS national tournaments from 1992 through 2020.',
      'Over 350 former Lady Bombers have played or are playing softball at the collegiate level. Eleven Lady Bombers have been selected NCAA D1 All Americans and there are 13 collegiate conference MVPs.'
    ],
    bylaws: 'https://clearwaterladybombers.com/wp-content/uploads/2022/08/bombersbylawsamended2022.pdf',
    orgs: ['PGF', 'USA', 'NSA', 'TCS', 'USSSA', 'AFA', 'PONY', 'ISA'],
    rule: 'Direct player contact without the manager\'s permission is strictly forbidden.'
  };

  var facts = [
    { n: '1989', l: 'Established' },
    { n: '350+', l: 'Lady Bombers who played college softball' },
    { n: '11', l: 'NCAA D1 All Americans' },
    { n: '13', l: 'College conference MVPs' }
  ];

  var principles = [
    { t: 'Teamwork', d: 'Putting the goals of the team ahead of your own.' },
    { t: 'Encourage', d: 'Understanding failure is just another opportunity to succeed in a different way.' },
    { t: 'Sportsmanship', d: 'Fair and generous treatment of all involved in defeat or success.' },
    { t: 'Hard Work', d: 'Great amount of effort to be better today than you were yesterday.' }
  ];

  var board = [
    { role: 'President', name: 'Jerry King', phone: '727-612-1900' },
    { role: 'Vice President', name: 'Melissa Medina' },
    { role: 'Treasurer', name: 'Cara Flynn' },
    { role: 'Secretary', name: 'Astrid Hunter' },
    { role: 'Member at Large', name: 'Tara Williams' },
    { role: 'Member at Large', name: 'Julie Cashman' }
  ];

  function P(num, name, slug, extra) { var o = { num: num, name: name, slug: slug }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  /* img:false means the club page shows no usable photo for that player (card shows the number instead). */
  var teams = [
    { id: '18u-gold', age: '18U', name: '18U Gold', mgr: 'Karl Mason', title: 'Manager / Head Coach', roster: [] },
    { id: '18u-santiago', age: '18U', name: '18U Santiago', mgr: 'Emilio Santiago', title: 'Manager / Head Coach', photo: '18u-santiago', ratio: '1600/848', sponsors: 3, sponsorKey: 'santiago', roster: [
      P('11', 'Valora Brewington', 'valora-brewington'), P('10', 'Paula Pumarejo', 'paula-pumarejo-s', { img: false }), P('19', 'Jordyn Morris', 'jordyn-morris', { img: false }),
      P('42', 'Alexcia Roman', 'alexcia-roman', { img: false }), P('22', 'Kristina Vega', 'kristina-vega', { img: false }), P('17', 'Reagan Cochran', 'reagan-cochran', { img: false }),
      P('20', 'Scarlett Eames', 'scarlett-eames', { img: false }), P('15', 'Isabella Lugo', 'isabella-lugo', { img: false }), P('14', 'Matti Patrick', 'matti-patrick', { img: false }), P('2', 'Olivia Urbina', 'olivia-urbina', { img: false }) ] },
    { id: '18u-bowling', age: '18U', name: '18U Bowling', mgr: 'Pat Bowling', title: 'Manager / Head Coach', photo: '18u-bowling', ratio: '3/2', roster: [
      P('21', 'Solenia Suarez', 'solenia-suarez'), P('27', 'Kylie Shea', 'kylie-shea'), P('1', 'Andi Gooch', 'andi-gooch'), P('7', 'Emily Bowling', 'emily-bowling'), P('5', 'Kali Manco', 'kali-manco'),
      P('2', 'Josslyn Barber', 'josslyn-barber'), P('33', 'Lindsey Bowling', 'lindsey-bowling'), P('42', 'Aubrey Reed', 'aubrey-reed'), P('30', 'Alanis Escalante', 'alanis-escalante') ] },
    { id: '18u-garcia', age: '18U', name: '18U Garcia', mgr: 'Abdiel Garcia', title: 'Manager / Head Coach', roster: [
      P('7', 'Alyssa Locicero', 'alyssa-locicero'), P('15', 'Gigi Martin', 'gigi-martin'), P('24', 'Lyla Griffey', 'lyla-griffey'), P('23', 'Ann Clare Penney', 'ann-clare-penney'), P('5', 'Kalyssa Austin', 'kalyssa-austin'),
      P('09', 'Maddie Behr', 'maddie-behr'), P('3', 'Bri Antonik', 'bri-antonik'), P('48', 'Kaydence Ratliff', 'kaydence-ratliff'), P('1', 'Paula Pumarejo', 'paula-pumarejo'), P('4', 'Lily Nielsen', 'lily-nielsen'), P('10', 'Shaira Garcia', 'shaira-garcia') ] },
    { id: '18u-delgado', age: '18U', name: '18U Delgado', mgr: 'Breanna Delgado', title: 'Manager', photo: '18u-delgado', ratio: '1600/850', sponsors: 6, sponsorKey: 'delgado', roster: [
      P('1', 'Hailey Kean', 'hailey-kean'), P('8', 'Ellie Williams', 'ellie-williams'), P('3', 'Jazzy Hill', 'jazzy-hill'), P('9', 'Ella Picard', 'ella-picard'), P('17', 'Aubrey Knierim', 'aubrey-knierim'),
      P('13', 'Alyssa Burkardt', 'alyssa-burkardt'), P('12', 'Elizabeth McConaghey', 'elizabeth-mcconaghey'), P('7', 'Victoria Delgado', 'victoria-delgado'), P('20', 'Taylor Hopstad', 'taylor-hopstad'), P('23', 'Tessa Nichols', 'tessa-nichols') ] },
    { id: '16u-king', age: '16U', name: '16U King', mgr: 'Jerry King', title: 'Manager / Head Coach', phone: '727-612-1900', photo: '16u-king', ratio: '3/2', sponsors: 8, sponsorKey: 'king',
      sponsorLinks: ['https://www.strengthandperformanceinstitute.com/', 'https://precisiontoolmoldinc.com/', 'https://sasquatchhatespests.com/', 'https://www.doradoconstruction.com/', 'https://abesplace.com/', 'https://cfypinellas.org/', 'https://mahoneydermatology.com/', 'https://hhrmgt.com/'],
      roster: [
      P('00', 'Piper Gill', 'piper-gill', { cls: 2030, pos: 'C / 1B', bt: 'R / R', ht: '5\'8"', h1: '3.15', hh: '14.2', pop: '1.85', ohv: '60.6', ev: '67.9', gpa: '4.0', major: 'Sports Psychology', awards: ['Most Outstanding Player 2024', 'Franchise Player 2025'] }),
      P('12', 'Ace Ellis', 'ace-ellis', { full: 'Anna Claire Ellis', cls: 2029, pos: 'RHP / 1B', bt: 'L / R', ht: '5\'4"', h1: '2.9', hh: '13.1', pitch: '56 to 58', ohv: '52', ev: '66.2', gpa: '3.88 / 4.25', major: 'Nursing', awards: ['Rookie of the Year 2026', 'PCAC Honorable Mention, Pitcher 2026', 'Academic All State 2026', 'Michele Smith Award 2026'] }),
      P('33', 'Kallie Marinello', 'kallie-marinello', { cls: 2030, pos: 'OF', bt: 'R / R', ht: '5\'3"', h1: '3.11', hh: '13.21', ohv: '56', ev: '56.1', gpa: '4.0', major: 'Engineering' }),
      P('99', 'Khloe Barrie', 'khloe-barrie', { img: false, cls: 2029, pos: 'OF', bt: 'L / L', ht: '5\'4"', h1: '2.7', hh: '11.89', ohv: '55.6', ev: '60.6', gpa: '3.1 / 3.4', major: 'Undecided', awards: ['PCAC 2nd Team, Outfield 2026', 'Honor Roll, Fall 2025'] }),
      P('11', 'Bella Morrison', 'bella-morrison', { cls: 2029, pos: 'SS / INF', bt: 'L / R', ht: '5\'6"', h1: '2.88', hh: '12.76', ohv: '61.2', ev: '68.1', gpa: '3.76 / 4.17', major: 'Nursing', awards: ['Rookie of the Year 2026', 'PCAC 2nd Team, Shortstop', 'Academic All State 2026', 'Honor Roll, Fall 2026'] }),
      P('88', 'Ella Swigart', 'ella-swigart', { cls: 2030, pos: 'RHP / OF', bt: 'R / R', ht: '5\'2"', h1: '3.3', hh: '13.26', pitch: '57 to 60', ohv: '56', ev: '63.5', gpa: '4.0', major: 'Education', awards: ['Rookie of the Year 2024', 'Jennie Finch Award 2025', 'Breakthrough Performer Award 2026', 'Academic All State 2024, 2025, 2026'] }),
      P('15', 'Gianna Calhoun', 'gianna-calhoun', { cls: 2030, pos: 'C / 3B', bt: 'R / R', ht: '5\'5"', h1: '2.98', hh: '12.58', pop: '1.90', ohv: '60', ev: '58.2', gpa: '3.7', major: 'Business' }),
      P('13', 'Natalie Jackson', 'natalie-jackson', { cls: 2029, pos: 'C / 3B', bt: 'R / R', ht: '5\'4"', h1: '2.98', hh: '12.58', pop: '1.70', ohv: '60.8', ev: '63.9', gpa: '3.1 / 3.4', major: 'Undecided', awards: ['Rookie of the Year 2026', 'Gold Glove 2026', 'Ranked 5th in the nation on MaxPreps for caught stealing percentage, 2026', 'Honor Roll, Fall and Spring 2026'] }),
      P('3', 'AJ Lofton', 'aj-lofton', { cls: 2029, pos: '1B / OF', bt: 'R / R', ht: '5\'2"', h1: '2.95', hh: '12.8', ohv: '56.1', gpa: '3.93', major: 'Nursing', awards: ['All American Scholar Athlete'] }),
      P('6', 'Aubrie Burns', 'aubrie-burns', { cls: 2030, pos: '3B / SS', bt: 'R / R', ht: '5\'6"', h1: '3.01', hh: '12.75', ohv: '59', ev: '65.8', gpa: '3.7', major: 'Undecided' }),
      P('48', 'Meadow Gehring', 'meadow-gehring', { cls: 2030, pos: 'OF', bt: 'L / R', ht: '5\'5"', h1: '2.67', hh: '11.8', ohv: '57.3', gpa: '3.97', major: 'Biology' }),
      P('8', 'Ava Dorman', 'ava-dorman', { cls: 2030, pos: 'RHP / UTIL', bt: 'R / R', ht: '5\'7"', h1: '2.9', hh: '12.33', pitch: '57 to 60', ohv: '53', ev: '61.6', gpa: '4.0' }),
      P('21', 'Ella Misenhelder', 'ella-misenhelder', { cls: 2029, pos: 'INF', bt: 'R / R', ht: '5\'4"', h1: '3.46', hh: '14.6', ohv: '54', ev: '56.7', gpa: '3.86', major: 'Neuroscience' }),
      P('14', 'Hanley Medina', 'hanley-medina', { cls: 2030, pos: 'UTIL / RHP', bt: 'R / R', ht: '5\'4"', h1: '2.8', hh: '12.75', pitch: '44 to 50', ohv: '56', ev: '57.4', gpa: '3.75', major: 'Undecided', awards: ['Academic All State 2026', 'Honor Roll, Spring and Fall 2025 to 2026'] }),
      P('10', 'Sarah DeWaay', 'sarah-dewaay', { cls: 2030, pos: '2B / OF', bt: 'R / R', ht: '5\'3"', h1: '3.0', hh: '12.88', ohv: '55.6', ev: '52.8', gpa: '4.0', major: 'Healthcare' }) ] },
    { id: '14u-bowe', age: '14U', name: '14U Bowe', mgr: 'Kelly Bowe', title: 'Manager / Head Coach', photo: '14u-bowe', ratio: '640/428', sponsors: 6, sponsorKey: 'bowe',
      sponsorLinks: ['https://www.davidweekleyhomes.com/', 'https://cryxcryotherapy.com/', 'http://www.myeasymortgage.com', 'http://www.aafttampa.com', 'https://homeownersfg.com/', ''],
      roster: [
      P('15', 'Zarah Claxton', 'zarah-claxton'), P('20', 'Farrah Futrell', 'farrah-futrell'), P('99', 'Zoe Lebron', 'zoe-lebron'), P('10', 'Violet Harrison', 'violet-harrison'), P('93', 'Hayden Milburn', 'hayden-milburn'),
      P('23', 'Emory McDougall', 'emory-mcdougall'), P('22', 'Ashley Berman', 'ashley-berman', { img: false }), P('3', 'Sophia Rosado', 'sophia-rosado'), P('12', 'Bree VanGuilder', 'bree-vanguilder'), P('33', 'Andi Bowe-Wootton', 'andi-bowe-wootton') ] },
    { id: '14u-grimes', age: '14U', name: '14U Grimes', mgr: 'Jacquie Grimes', title: 'Manager / Head Coach', photo: '14u-grimes', ratio: '1600/959', sponsors: 12, sponsorKey: 'grimes',
      sponsorLinks: ['https://www.suncoasttools.com/', 'https://ohbabystp.com/', 'https://millersalehouse.com/locations/st-pete/', 'https://www.cbcworldwide.com/professionals/lQ6Dns3/mousa-wakileh', 'https://starelectricservices.com/', 'https://www.publix.com/', 'https://www.aanddautocenter.com/', 'https://www.gtetitle.com/', 'https://jflynncpa.com/', 'https://www.twodaughtersbagels.com/', 'https://www.southsidefooty.com/', 'https://mcguiresoutdoors.com/'],
      roster: [
      P('24', 'Jayda Cortez', 'jayda-cortez'), P('25', 'Nayella Lowery', 'nayella-lowery'), P('8', 'Arabella Nicholson', 'arabella-nicholson'), P('13', 'Peyton Greenblatt', 'peyton-greenblatt'), P('4', 'Sofia Luzardo', 'sofia-luzardo'),
      P('41', 'Piper Flynn', 'piper-flynn'), P('19', 'Ali Stratton', 'ali-stratton'), P('11', 'Milani Fisher', 'milani-fisher'), P('1', 'Emelyn Miller', 'emelyn-miller'), P('22', 'Chloe Grimes', 'chloe-grimes') ] },
    { id: '14u-welch', age: '14U', name: '14U Welch', mgr: 'Herb Welch', title: 'Manager / Head Coach', roster: [] },
    { id: '14u-rivera', age: '14U', name: '14U Rivera', mgr: 'Ramon Rivera', title: 'Manager / Head Coach', roster: [] },
    { id: '12u-berrios', age: '12U', name: '12U Berrios', mgr: 'Jennifer Berrios', title: 'Manager / Head Coach', sponsors: 5, sponsorKey: 'berrios', roster: [
      P('2', 'Mia Santiago', 'mia-santiago'), P('11', 'Kenzie Berrios', 'kenzie-berrios'), P('21', 'Addie Bohling', 'addie-bohling'), P('32', 'Lauren Sidwell', 'lauren-sidwell'),
      P('16', 'Laila Jones', 'laila-jones'), P('22', 'Baylor Bussey', 'baylor-bussey'), P('7', 'Bellamy Gemmell', 'bellamy-gemmell'), P('24', 'Skylar Edwards', 'skylar-edwards') ] },
    { id: '12u-buchman', age: '12U', name: '12U Buchman', mgr: 'Steve Buchman', title: 'Manager / Head Coach', roster: [] },
    { id: '12u-fulton', age: '12U', name: '12U Fulton', mgr: 'Jordan Fulton', title: 'Manager / Head Coach', roster: [
      P('0', 'Londyn VanHorn', 'londyn-vanhorn', { img: false }), P('09', 'Zooie Fulton', 'zooie-fulton', { img: false }), P('24', 'Peyton Conklin', 'peyton-conklin', { img: false }), P('1', 'Mackenzie Antonik', 'mackenzie-antonik', { img: false }), P('19', 'Olivia Industrioso', 'olivia-industrioso', { img: false }),
      P('35', 'Jordan Bradley', 'jordan-bradley', { img: false }), P('56', 'Reagan Sams', 'reagan-sams', { img: false }), P('3', 'Cecelia Cottage', 'cecelia-cottage', { img: false }), P('23', 'Savana Dotter', 'savana-dotter', { img: false }), P('41', 'Sarah Otterness', 'sarah-otterness', { img: false }) ] },
    { id: '10u-graham', age: '10U', name: '10U Graham', mgr: 'Derrick Graham', title: 'Manager / Head Coach', roster: [] },
    { id: '10u-williams', age: '10U', name: '10U Williams', mgr: 'Brent Williams', title: 'Manager / Head Coach', photo: '10u-williams', ratio: '1600/967', roster: [
      P('00', 'Adelyn Watson', 'adelyn-watson'), P('7', 'Alexa Gargagliano', 'alexa-gargagliano'), P('20', 'Aubrey Walker', 'aubrey-walker'), P('9', 'Cora Gargagliano', 'cora-gargagliano'), P('12', 'Grace Webb', 'grace-webb'), P('5', 'Libby Brown', 'libby-brown'),
      P('22', 'Madison Beatty', 'madison-beatty'), P('89', 'Olivia Lipski', 'olivia-lipski'), P('25', 'Scarlett Payano', 'scarlett-payano'), P('6', 'Sienna Guracello', 'sienna-guracello'), P('10', 'Teddy Williams', 'teddy-williams') ] }
  ];

  /* REAL: the fall 2026 schedule printed on every 16U King player profile sheet. */
  var kingFall = [
    { d: 'Sept 5 to 6', e: 'PGF Super 48', w: 'Clearwater, FL', k: 'Tournament' },
    { d: 'Sept 13', e: 'USF Team Camp', w: 'Tampa, FL', k: 'College camp' },
    { d: 'Sept 19 to 20', e: 'PGF 99% Showcase', w: 'Longwood, FL', k: 'Showcase' },
    { d: 'Oct 3 to 4', e: 'PGF 99% Showcase', w: 'Leesburg, FL', k: 'Showcase' },
    { d: 'Oct 17 to 18', e: 'Diamond Classic Showcase', w: 'Duncan, SC', k: 'Showcase' },
    { d: 'Oct 24', e: 'University of Tampa Team Camp', w: 'Tampa, FL', k: 'College camp' },
    { d: 'Oct 27', e: 'St Leo University Team Camp', w: 'Dade City, FL', k: 'College camp' },
    { d: 'Nov 1', e: 'Florida Southern Team Camp', w: 'Lakeland, FL', k: 'College camp' },
    { d: 'Nov 14 to 15', e: 'PGF Nov Team Camp', w: 'Leesburg, FL', k: 'Team camp' },
    { d: 'Dec 4', e: 'Palm Beach Atlantic Team Camp', w: 'Palm Beach, FL', k: 'College camp' },
    { d: 'Dec 12 to 13', e: 'PGF Fall States', w: 'Newberry, FL', k: 'Tournament' }
  ];
  /* SAMPLE: shows how scores and upcoming dates would post. Not real games. */
  var sampleSchedule = [
    { d: 'Sat, Jan 16', team: '16U King', e: 'Sample winter tournament, pool game', w: 'Eddie C. Moore, Field 8', r: 'W 6-2' },
    { d: 'Sat, Jan 16', team: '14U Grimes', e: 'Sample winter tournament, pool game', w: 'Eddie C. Moore, Field 9', r: 'W 4-3' },
    { d: 'Sun, Jan 17', team: '18U Garcia', e: 'Sample winter tournament, bracket', w: 'Eddie C. Moore, Field 8', r: 'L 1-2' },
    { d: 'Sat, Feb 6', team: '12U Berrios', e: 'Sample spring opener', w: 'Eddie C. Moore, Field 9', r: '' },
    { d: 'Sat, Feb 20', team: '10U Williams', e: 'Sample spring opener', w: 'Eddie C. Moore, Field 9', r: '' }
  ];

  /* Alumni honors: club's About page (C) or the player's official college bio (B). */
  var legends = [
    { name: 'Kelly Kretschman', college: 'Alabama', years: '1998 to 2001', line: 'Selected for the U.S. Olympic team.', src: 'C' },
    { name: 'AJ Andrews', college: 'LSU', years: '2012 to 2015', line: 'The first female athlete to win the Rawlings Gold Glove award.', src: 'C' },
    { name: 'Dani Hofer', college: 'LSU', years: '2006 to 2009', line: '2005 Gatorade National Softball Player of the Year. 2007 SEC Tournament MVP.', src: 'C' },
    { name: 'Elizabeth Mason', college: 'Florida State', years: '2017 to 2021', line: 'Member of the 2018 National Champion Florida State Seminoles.', src: 'C' },
    { name: 'Kendra Falby', college: 'Florida', years: '2022 to 2025', line: '2025 NFCA Second Team All-American. Rawlings Gold Glove in 2024 and 2025.', src: 'B' },
    { name: 'Kellie Wilkerson', college: 'Mississippi State', years: '1999 to 2002', line: 'Played on the Jr. Olympic team. Florida High School Player of the Year, twice.', src: 'C' },
    { name: 'Jenny Gladding', college: 'Florida, Arizona', years: '', line: 'Florida High School Player of the Year.', src: 'C' },
    { name: 'Claire Sua', college: 'UCLA', years: '', line: 'Florida High School Player of the Year.', src: 'C' }
  ];
  var spotlight = ['Kendra Falby', 'Katelyn Oxley', 'Ella Dodge', 'Elizabeth Mason', 'AJ Andrews', 'Dani Hofer', 'Taryn Newton', 'Cassidy Patterson', 'Annie Potter', 'Giulia Desiderio', 'Carmen Muscolina', 'Jocelyn Wilkes'];

  /* News: every item is a fact from the club's pages or an official college bio. No invented stories. */
  var news = [
    { tag: 'Alumni', t: 'Three Lady Bombers start college careers in 2026', b: 'Taryn Newton (Liberty), Alexis Camilleri (North Florida) and Kacie Wilkes (South Florida) are all on 2026 college rosters. Newton and Camilleri both list Clearwater Lady Bombers Gold in their college bios.', img: 'alumni/taryn-newton', src: 'College roster bios' },
    { tag: '16U King', t: 'Eleven stops on the 16U King fall schedule', b: 'The fall 2026 schedule for Jerry King\'s 16U team lists PGF Super 48 at home in Clearwater, two PGF 99% Showcases, the Diamond Classic Showcase in South Carolina and PGF Fall States, with team camps at USF, Tampa, Saint Leo, Florida Southern and Palm Beach Atlantic in between.', img: 'photos/16u-king', wide: true, src: 'Team profile sheets' },
    { tag: 'Alumni', t: 'Kendra Falby closes her Florida career as an All-American', b: 'The outfielder from Odessa was a 2025 NFCA Second Team All-American, a two time Rawlings Gold Glove winner in center field and All-SEC First Team in 2024 and 2025.', img: 'alumni/kendra-falby', src: 'Florida roster bio' },
    { tag: 'Club', t: 'Every team, one photo', b: 'Players and coaches from across the organization lined up for one picture. It leads the club\'s home page.', img: 'photos/all-teams', wide: true, src: 'Club home page' },
    { tag: 'Alumni', t: 'Cassidy Patterson moves up to the SEC', b: 'After playing at Indian River State and Nova Southeastern, the outfielder from Tarpon Springs is on the 2026 roster at Ole Miss.', img: 'alumni/cassidy-patterson', src: 'Ole Miss roster bio' },
    { tag: 'Club', t: 'Clearwater For Youth backs the Lady Bombers', b: 'Clearwater For Youth is a locally founded 501C3 organization dedicated to ensuring that all children have access to youth sports in the community. Through grant funding it teams up with organizations like the Clearwater Lady Bombers.', src: 'Club About page' }
  ];

  var gallery = [
    { f: '16u-king', c: '16U King', r: '3/2' }, { f: 'all-teams', c: 'The whole organization', r: '1600/346' }, { f: 'org-field8', c: 'Lady Bombers at Eddie C. Moore, Field 8', r: '1600/565' },
    { f: '18u-santiago', c: '18U Santiago', r: '1600/848' }, { f: '14u-grimes', c: '14U Grimes', r: '1600/959' }, { f: '18u-delgado', c: '18U Delgado', r: '1600/850' },
    { f: '10u-williams', c: '10U Williams', r: '1600/967' }, { f: '18u-bowling', c: '18U Bowling at Eddie C. Moore', r: '3/2' }, { f: '14u-bowe', c: '14U Bowe', r: '640/428' },
    { f: 'alumni-game-2017', c: '2017 alumni game', r: '1296/539' },
    { f: 'alumni-night-4127', c: 'Alumni night', r: '4/3' }, { f: 'alumni-night-4134', c: 'Alumni night', r: '4/3' }, { f: 'alumni-night-4148', c: 'Alumni night', r: '3/2' }
  ];

  return { club: club, facts: facts, principles: principles, board: board, teams: teams, kingFall: kingFall, sampleSchedule: sampleSchedule, legends: legends, spotlight: spotlight, news: news, gallery: gallery };
})();
