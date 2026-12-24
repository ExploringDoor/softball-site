/* Wolves Baseball sample site: content.
   REAL = taken from wolvesbaseball.org, the club's own flyers, or public Perfect Game team pages (read Dec 24, 2026).
   SAMPLE = made up to show a feature, and labelled "Sample" on the page. */
window.WOLVES = (function () {
  var D = {};

  D.club = {
    name: 'Wolves Baseball',
    full: 'Wolves Baseball Organization',
    city: 'Louisville, Kentucky',
    founded: 2012,
    phone: '(818) 635-5572',
    phoneHref: 'tel:+18186355572',
    email: 'Info@wolvesbaseball.org',
    address1: '352 Production Ct.',
    address2: 'Louisville, KY 40299',
    map: 'https://www.google.com/maps/search/?api=1&query=352+Production+Ct+Louisville+KY+40299',
    facebook: 'https://www.facebook.com/wolvesbaseballteams/',
    site: 'https://wolvesbaseball.org'
  };

  D.nav = [
    ['Teams', 'teams.html'], ['Tryouts', 'tryouts.html'], ['Camps', 'camps.html'], ['College', 'commits.html'],
    ['Players', 'players.html'], ['Schedule', 'schedule.html'], ['Coaches', 'coaches.html'], ['Community', 'community.html'],
    ['Facility', 'facility.html'], ['Photos', 'photos.html'], ['News', 'news.html'], ['Register', 'register.html'], ['Contact', 'contact.html']
  ];

  /* REAL: wording from the club's home and About pages */
  D.about = [
    'The Wolves Baseball Organization started in 2012 with a mission to provide baseball players of all ages with a memorable and educational baseball experience. Our first and main priority is to prepare our young men to succeed in life.',
    'The Wolves coaching staff includes former college and professional players and coaches, including instructors that specialize in all parts of the game. On the field, our goals are to teach our players how to play the right way. This includes being a great teammate, working hard, and always hustling.',
    'Although we are conveniently located in Louisville, the Wolves include players from Metro Louisville, as well as athletes from all over Kentucky and Southern Indiana.',
    'Players also receive 5 to 7 months of off-season practices and training. We encourage players to participate in other sports, as well as your local little league and school teams. Great athletes make great baseball players.',
    'The long-term goal of our program is to assist our players through the college baseball recruitment process and help them get into college and graduate.'
  ];

  /* ---------- Rosters: REAL, public Perfect Game team pages, 2026 summer season ---------- */
  function R(rows, team) {
    return rows.map(function (r) { return { no: r[0], name: r[1], pos: r[2], bt: r[3], grad: r[4], team: team }; });
  }
  var r18 = R([
    ['13', 'James Benningfield', 'RHP', 'R/R', 2026], ['27', 'Stephan Bernstein', 'RHP', 'R/R', 2027], ['10', 'Caleb Collins', 'RHP', 'R/R', 2027],
    ['11', 'Aiden Dasilva', 'OF', 'R/R', 2027], ['7', 'Jalen Del Valle', 'OF', 'R/R', 2027], ['18', 'Craft Johnson', 'MIF', 'R/R', 2026],
    ['5', 'Nate Ribble', 'OF', 'R/R', 2027], ['23', 'Brody Roys', 'RHP', 'R/R', 2026], ['2', 'Lucas Singleton', 'MIF', 'R/R', 2027],
    ['4', 'Riley Taylor', 'C', 'R/R', 2027], ['86', 'Travis Wolfe', '1B', 'R/L', 2027]
  ], '18U');
  var r16 = R([
    ['33', 'Trey Bennett', 'OF', 'R/R', 2028], ['1', 'Jack Bleemel', '2B', 'R/R', 2027], ['', 'Wyatt Borne', 'SS', 'R/R', 2028],
    ['', 'Jaxon Breckenridge', 'C', 'R/R', 2029], ['', 'Jake Elder', 'OF', 'R/R', 2028], ['', 'Amari Forrest', 'OF', 'L/L', 2028],
    ['', 'Ivan Gadient', 'RHP', 'R/R', 2028], ['14', 'Tyler Helmerich', 'LHP', 'L/L', 2028], ['6', 'Will McKiernan', '1B', 'R/R', 2028],
    ['', 'Colton McMahel', 'SS', 'R/R', 2028], ['9', 'Teddy Morgan', 'RHP', 'R/R', 2028], ['15', 'Ben Robards', '2B', 'L/R', 2028],
    ['24', 'John Vititoe', 'C', 'R/R', 2028]
  ], '16U');
  var r15g = R([
    ['4', 'Seth Austin', 'C', 'L/R', 2029], ['57', 'Noah Beckley', 'RHP', 'R/R', 2029], ['13', 'Shaun Bunch', 'C', 'R/R', 2028],
    ['0', 'Malachi Cox', 'OF', 'L/R', 2029], ['3', 'Ethan Eckerle', 'C', 'R/R', 2028], ['1', 'Rylee Embry', '2B', 'R/R', 2028],
    ['2', 'Carson Kaufman', 'SS', 'R/R', 2028], ['7', 'Carter Marlette', 'SS', 'R/R', 2029], ['14', 'Jaykeb McCoun', '2B', 'R/R', 2028],
    ['27', 'Kaiden Middleton', '1B', 'L/L', 2029], ['6', "Michael O'Dwyer", 'MIF', 'R/R', 2029], ['29', 'Keagan Smith', '1B', 'L/L', 2029],
    ['13', 'Will Spurgeon', '1B', 'R/R', 2028], ['9', 'Koltyn Wells', 'SS', 'R/R', 2029]
  ], '15U Gold');
  var r15n = R([
    ['4', 'Seth Austin', 'C', 'L/R', 2029], ['57', 'Noah Beckley', 'RHP', 'R/R', 2029], ['25', 'Sean Berkery', 'RHP', 'R/R', 2028],
    ['13', 'Shaun Bunch', 'C', 'R/R', 2028], ['0', 'Malachi Cox', 'OF', 'L/R', 2029], ['3', 'Ethan Eckerle', 'C', 'R/R', 2028],
    ['15', 'Frankie Fulcher', 'OF', 'R/R', 2029], ['2', 'Cannon Graves', 'OF', 'R/R', 2029], ['2', 'Carson Kaufman', 'SS', 'R/R', 2028],
    ['5', 'Issac Kiesewetter', 'RHP', 'R/R', 2029], ['7', 'Carter Marlette', 'SS', 'R/R', 2029], ['8', 'Logan McDonald', '1B', 'R/R', 2029],
    ['27', 'Kaiden Middleton', '1B', 'L/L', 2029], ['21', 'Landyn North', '2B', 'R/R', 2028], ['4', 'Joshua Ruffin', 'SS', 'L/R', 2029]
  ], '15U Navy');

  /* REAL: honors exactly as Perfect Game labels them ("All Tournament Players") */
  D.honors = {
    'Malachi Cox': ['All Tournament Team, 2026 15U PG Tournament of Champions', 'All Tournament Team, 2025 14U PG Ohio Valley BCS Championship'],
    'Koltyn Wells': ['All Tournament Team, 2026 15U PG Tournament of Champions'],
    'Kaiden Middleton': ['All Tournament Team, 2026 15U PG Tournament of Champions', 'All Tournament Team, 2025 14U PG Ohio Valley BCS Championship'],
    'Ethan Eckerle': ['All Tournament Team, 2025 14U PG Ohio Valley BCS Championship'],
    'Keagan Smith': ['All Tournament Team, 2025 14U PG Ohio Valley BCS Championship'],
    'Jaykeb McCoun': ['All Tournament Team, 2025 14U PG Ohio Valley BCS Championship']
  };
  D.commitOf = { 'Brody Roys': 'Kentucky State University', 'James Benningfield': 'Edison College' };

  var PG = 'Roster as listed on the team\'s public Perfect Game page, 2026 summer season.';

  /* ---------- Teams: age groups are the 11 the club lists on its tryout form ---------- */
  D.teams = [
    { id: '18u', age: '17/18U', photo: 'trophy', pos: '50% 38%',
      blurb: 'The oldest Wolves. Showcase baseball in front of college coaches, with the staff helping every family through the recruiting process.',
      squads: [{ name: 'Wolves 18U', season: '2026', coach: 'Zev Bernard', roster: r18, note: PG }],
      staffNote: 'The club\'s staff page lists Zev Bernard as head coach of the 18U team.' },
    { id: '16u', age: '16U', photo: 'dugout-pair', pos: '50% 22%',
      blurb: 'High school players getting ready for showcase summers.',
      upcoming: 'For the 2027 season, Wolves Gold 16U is registered with Perfect Game under head coach Jared Baker. The roster is not posted yet.',
      squads: [{ name: 'Wolves 16U', season: '2026', coach: 'Zev Bernard', roster: r16, note: PG }],
      staffNote: 'The club\'s staff page (2025 season) lists Bryant Jones with 16U Navy and Trey Benz with 16U Black.' },
    { id: '15u', age: '15U', photo: 'patterson', pos: '50% 60%',
      blurb: 'The first summer on the big field against high school competition.',
      upcoming: 'For the 2027 season, Wolves 15U is registered with Perfect Game under head coach Zev Bernard. The roster is not posted yet.',
      squads: [
        { name: 'Wolves Gold 15U', season: '2026', coach: 'Jared Baker', record: '8-5', roster: r15g, note: PG,
          finish: 'Quarterfinals, 2026 15U PG Tournament of Champions',
          honors: ['Malachi Cox', 'Koltyn Wells', 'Kaiden Middleton'], honorsEvent: '2026 15U PG Tournament of Champions' },
        { name: 'Wolves Navy 15U', season: '2026', coach: 'Jared Baker', roster: r15n, note: PG }
      ] },
    { id: '14u', age: '14U', photo: 'trophy-2021', pos: '50% 30%',
      blurb: 'Middle school players moving toward the high school game.',
      upcoming: 'For the 2027 season, Wolves 14U (AAA) is registered with Perfect Game under head coach Bryant Jones.',
      squads: [
        { name: 'Wolves Gold 14U', season: '2025', coach: 'Jared Baker', record: '4-1', finish: 'Semifinals, 2025 14U PG Ohio Valley BCS Championship',
          honorsCount: 5, honorsEvent: '2025 14U PG Ohio Valley BCS Championship' },
        { name: 'Wolves Grey 14U', season: '2026', coach: 'Jon Berkery' }
      ],
      staffNote: 'The club\'s staff page (2025 season) lists Jared Baker with 14U Gold and 14U Navy.' },
    { id: '13u', age: '13U', photo: 'game-balls', pos: '50% 30%',
      blurb: 'The jump to the bigger diamond.',
      squads: [{ name: 'Wolves Navy 13U', season: '2026', coach: 'Zev Bernard' }] },
    { id: '12u', age: '12U', photo: 'four-teammates', pos: '50% 25%',
      blurb: 'Tournament baseball with a full off-season of practice behind it.',
      staffNote: 'The club\'s staff page (2025 season) lists Bryant Jones as head coach of the 12U team.' },
    { id: '11u', age: '11U', photo: 'toy-year', pos: '50% 40%', contain: true,
      blurb: 'Fundamentals, baseball IQ and a lot of games.',
      note: 'The club\'s own graphic names the 2021 Wolves the USSSA 11U Team of the Year.' },
    { id: '10u', age: '10U', photo: 'five-teammates', pos: '50% 30%',
      blurb: 'Learning to play the right way: be a great teammate, work hard, always hustle.',
      staffNote: 'The club\'s staff page lists Zev Bernard and Justin Penland as 10U head coaches.' },
    { id: '9u', age: '9U', photo: 'kids-crowd', pos: '50% 40%',
      blurb: 'Early travel ball with patient, positive coaching.' },
    { id: '8u', age: '8U', photo: 'ballpark-kids', pos: '50% 28%',
      blurb: 'A first taste of the Wolves way.' },
    { id: '7u', age: '7U', photo: 'kickball', pos: '50% 40%',
      blurb: 'The youngest Wolves.',
      staffNote: 'The club\'s staff page lists Justin Penland as head coach of the 7U team.' }
  ];

  /* ---------- Results: REAL, from public Perfect Game team pages. Highlights only. ---------- */
  D.results = [
    { team: 'Wolves Gold 15U', season: '2026', record: '8-5', coach: 'Jared Baker', events: [
      { name: '2026 15U PG Tournament of Champions', when: 'Jul 29 to Aug 2, 2026', where: 'Cincinnati, OH', finish: 'Reached the quarterfinals',
        games: [['W', '14-2', 'XPRESS Ghost 15U'], ['W', '3-2', 'Ghost Squad']] },
      { name: 'Pastime University of Louisville: The Prospect Select', when: 'Jun 18 to 21, 2026', where: 'Louisville, KY',
        games: [['W', '9-3', 'Ironmen Prime American'], ['W', '10-5', 'Kentuckiana Blue Sox 15U'], ['W', '16-4', 'Illinois Hawks-Red 15U']] },
      { name: 'Pastime University of Notre Dame: The Irish Elite', when: 'Jun 4 to 7, 2026', where: 'South Bend, IN',
        games: [['W', '12-2', 'Marucci Prospects Northern Ind 15U Carpenter'], ['W', '15-0', 'Hit Dogs Illinois 2029 Meek'], ['W', '12-3', 'Home Field 15u']] }
    ] },
    { team: 'Wolves Gold 14U', season: '2025', record: '4-1', coach: 'Jared Baker', events: [
      { name: '2025 14U PG Ohio Valley BCS Championship', when: 'Jun 26 to 29, 2025', where: 'Cincinnati, OH', finish: 'Reached the semifinals',
        games: [['W', '11-3', 'Cincy Flames Black'], ['W', '13-0', 'Ontario Rockies'], ['W', '11-2', 'Canes Great Lakes 14U Gold'], ['W', '5-2', 'Five Star Indiana Gold', 'Quarterfinal']] }
    ] }
  ];

  /* SAMPLE: shown only to demonstrate the schedule layout */
  D.sampleSchedule = [
    ['Mar 20 to 21', 'Season opener weekend', 'Louisville, KY', '9U to 14U'],
    ['Apr 17 to 18', 'Spring tournament', 'Elizabethtown, KY', '8U to 12U'],
    ['Jun 3 to 6', 'College campus showcase', 'South Bend, IN', '15U to 18U'],
    ['Jun 17 to 20', 'Home showcase weekend', 'Louisville, KY', '15U to 18U'],
    ['Jul 8 to 11', 'Midsummer tournament', 'Cincinnati, OH', '13U to 18U']
  ];

  /* ---------- College commitments: REAL, the club's College Commitments page ---------- */
  var C = {
    '2026': [['Brody Roys', 'Kentucky State University', 'Division 2'], ['Braylon Kovas', 'Indiana University Columbus', 'NAIA'], ['Will Beshear', 'Swarthmore College', 'Division 3'], ['James Benningfield', 'Edison College', 'NJCAA']],
    '2025': [['Xander Collins', 'Wabash Valley College', 'NJCAA'], ['Matthew Tungate', 'Chatham University', 'Division 3'], ['Clay Lambert', 'Spalding University', 'Division 3'], ['Cole Lambert', 'Spalding University', 'Division 3'], ['Bailey Hawkins', 'Kentucky State University', 'Division 2'], ['Juju Bates', 'Kentucky Christian University', 'Division 3'], ['Peyton Helmerich', 'Spalding University', 'Division 3']],
    '2024': [['Gray Colvin', 'Lindsey Wilson College', 'NAIA'], ['Jaylen Roberts', 'Georgetown College', 'NAIA'], ['Cole Kovas', 'Bryant & Stratton College', 'NJCAA'], ['Jordan Harris', 'Georgetown College', 'NAIA'], ['Jonas Hammond', 'Hanover College', 'Division 3'], ['Tyler Ransdell', 'Brescia University', 'NAIA'], ['Levi Wade', 'Lindsey Wilson College', 'NAIA'], ['Jake Hicks', 'Spalding University', 'Division 3']],
    '2023': [['Bladin Malone', 'Edison State Community College', 'NJCAA'], ['Lincoln Parish', 'Marian University', 'NJCAA'], ['Aidan Niemi', 'Franklin College', 'Division 3'], ['Sam Senes', 'Dean College', 'Division 3'], ['Chandler Morrow', 'Philander Smith College', 'NAIA'], ['Macade Marshall', 'Midway University', 'NAIA'], ['Jake Figa', 'Brescia University', 'NAIA'], ['Hunter Flowers', 'Georgetown College', 'NAIA'], ['Logan Edwards', 'Vincennes University', 'NJCAA']],
    '2021 / 2022': [['Isaac Beasley', 'Midway University', 'NAIA'], ['Gavyn Heiner', 'Hanover College', 'Division 3'], ['Josh Simpson', 'South Georgia State College', 'NJCAA'], ['Trent Rutledge', 'University of the Cumberlands', 'NAIA'], ['Bradley Williams', 'Midway University', 'NAIA'], ['Bryce DeWitt', 'Transylvania University', 'Division 3'], ['Logan Parker', 'University of Charleston', 'Division 2'], ['Nick Wilder', 'Midway University', 'NAIA'], ['Trent Floden', 'Lindsey Wilson College', 'NAIA'], ['Jarrett Willoughby', 'Goshen College', 'NAIA'], ['Mathias Conner', 'University of the Cumberlands', 'NAIA'], ['Ryan Vogt', 'Kentucky Christian University', 'NAIA']],
    '2020': [['Trevor Amburgey', 'University of Louisville', 'Division 1'], ['Trent Swomley', 'Kentucky Wesleyan University', 'Division 2'], ['Kaeveon Mitchell', 'Kentucky Wesleyan University', 'Division 2'], ['Abdiel Santana Jr.', 'Piedmont International University', 'NCCAA Division 1'], ['Marshall Cuzick', 'Georgetown College', 'NAIA'], ['Cameron Siegle', 'Lindsey Wilson College', 'NAIA'], ['Landon Snelling', 'Midway University', 'NAIA'], ['Trey Benz', 'Midway University', 'NAIA'], ['Trevor Goodwin', 'Indiana University Southeast', 'NAIA'], ['Ben Banks', 'Lindsey Wilson College', 'NAIA'], ['Issac Dockery', 'Kentucky Christian University', 'NAIA'], ['Gabe Gowens', 'Hanover College', 'Division 3']],
    '2019': [['John Higdon', 'Kentucky State University', 'Division 2'], ['Cole Tabor', 'Kentucky State University', 'Division 2']],
    '2018': [['Tristan Garcia', 'Alcorn State University', 'Division 1'], ['Cameron McKune', 'Spalding University', 'Division 3'], ['Trent Thomas', 'Cincinnati Christian University', 'NAIA'], ['Brendan Grider', 'Berea College', 'Division 3'], ['Isaac Peters', 'Berea College', 'Division 3']],
    '2017': [['Will Brian', 'Eastern Kentucky University', 'Division 1'], ['Conner Holden', 'Murray State University', 'Division 1'], ['Dom Lawson', 'Kentucky State University', 'Division 2'], ['Lucas Tackett', 'Kentucky State University', 'Division 2'], ['Brady Higdon', 'Berea College', 'Division 3'], ['Gabe Sherman', 'College of Wooster', 'Division 3'], ['Zack Noe', 'Frontier College', 'NJCAA'], ['Dylan Klietz', 'Spalding University', 'Division 3'], ['Drew Spurlock', 'Spalding University', 'Division 3']],
    '2015': [['TJ Satterly', 'Morehead State University', 'Division 1'], ['Kurt Hall', 'United States Coast Guard Academy', 'Division 3'], ['Joe Kehrwald', 'Walsh University', 'Division 2'], ['Wyatt Cherry', 'Indiana University Southeast', 'NAIA'], ['Colton Hutzelman', 'Lindsey Wilson College', 'NAIA'], ['Timmy Tungate', 'Lindsey Wilson College', 'NAIA'], ['Joey Collins', 'Hanover College', 'Division 3'], ['Tanner Goller', 'Hanover College', 'Division 3'], ['Walter Baker', 'Southeastern Illinois College, then Rio Grande University', 'NJCAA / NAIA']]
  };
  D.classOrder = ['2026', '2025', '2024', '2023', '2021 / 2022', '2020', '2019', '2018', '2017', '2015'];
  D.commits = [];
  D.classOrder.forEach(function (k) { C[k].forEach(function (c) { D.commits.push({ name: c[0], school: c[1], level: c[2], cls: k }); }); });

  /* ---------- Coaches: REAL, the club's Coaching Staff page. Photos only where the club's own flyer captions the face. ---------- */
  D.coaches = [
    { name: 'Zev Bernard', role: 'Owner and founder', photo: 'zev-bernard', teams: 'Head coach, 10U and 18U',
      bio: ['Coach Bernard is the owner and founder of the Wolves. He is from Los Angeles, California. He founded the Wolves in 2012 with a passion to coach, mentor and help baseball players of all ages.',
        'In 2003, at the age of 16, he started a small business in Los Angeles giving baseball lessons in parks and on school playgrounds. At Montclair Prep he was a first team All-Olympic League catcher and team captain in 2003 and 2004, and a member of the Atlanta Braves scout team.',
        'He played at Glendale Community College, where he won the leadership award and led the team in batting average, then finished at Spalding University in Louisville as the starting catcher for two seasons, starting 78 of 80 games.',
        'After his playing career Zev became an assistant coach at Spalding for three years, working with catchers and hitters and assisting with recruiting. He was part of the 2012 team that won the USCAA National Championship. He also worked at Champions\' Baseball Academy as a hitting and fielding instructor, camp director and facility manager, and earned a Masters Degree in Business Communication.'] },
    { name: 'Bryant Jones', role: 'Vice President', photo: 'bryant-jones', teams: 'Head coach, 16U Navy and 12U (2025 season)',
      bio: ['Coach Jones plays a large role in running our camps and clinics, as well as assisting in facility management and the overall direction and vision of the Wolves. He is also a varsity baseball coach at Collins High School in Shelbyville, KY.',
        'Bryant was born in Waddy, KY and played at Shelby County High School, earning All-State honors as a senior. He signed with Division 1 University of Tennessee at Martin, where he is the program\'s only Division 1 All-American in baseball (2004).',
        'As a senior in 2004 he hit .425, ninth in the nation and the highest ever for a UT Martin player, with 96 hits, 55 runs and 18 stolen bases, earning All-Ohio Valley Conference first team honors. He set career records for games played (191), at-bats (651) and hits (218), and was inducted into the UT Martin Hall of Fame in 2017.',
        'He went on to play professionally in the Cincinnati Reds organization in 2004 and 2005.'] },
    { name: 'Justin Penland', role: 'Pitching instructor', teams: 'Head coach, 7U and 10U',
      bio: ['Coach Penland joined the Wolves coaching staff in 2014. From 2014 to 2018 he led a very talented showcase team through our program, where almost every player on the team went on to play college baseball. He has served as director of baseball operations and as a roving pitching instructor, and he helps with our pitching and catching camps and clinics.',
        'Justin is from Louisville and was a four-year starting pitcher and team captain at Butler High School. He pitched at Spalding University from 2006 to 2009, earning All-Conference honors in 2006 and 2009 and Academic All-American honors in 2009, then coached at DeSales High School and Butler High School.'] },
    { name: 'Jared Baker', role: 'Head coach', teams: 'Head coach, 14U Gold and 14U Navy (2025 season)',
      bio: ['Coach Baker is in his ninth season on the Wolves staff. Jared is the Athletic Director at Ballard High School, and held the same role at Western High School.',
        'Before that he was the varsity head baseball coach at Atherton, Western and Moore high schools. At Atherton the team won its first district championship in over 25 years and Baker was named 7th Region Coach of the Year (2013). At Moore he led the Mustangs to their first Regional Tournament appearance in over 30 years.',
        'He holds a Bachelor\'s Degree in Sports Administration from the University of Louisville and a Master\'s Degree in Special Education from Georgetown College.'] },
    { name: 'Trey Benz', role: 'Head coach', teams: 'Head coach, 16U Black (2025 season)',
      bio: ['Coach Benz played two years with the Wolves, consistently ranking in the top two in ERA, wins and overall pitching performance. At Butler Traditional High School (Class of 2020) he threw two career no-hitters, then played at Midway University as a pitcher and outfielder.',
        'He serves as the Head JV Coach at Bullitt Central High School and teaches 4th and 5th grade math at Crums Lane Elementary.'] },
    { name: 'Walter Baker III', role: 'Hitting, Wolf Pups Camps', teams: 'Works with Wolves hitters',
      bio: ['Coach Baker is the first former Wolves player to join our coaching staff. He was part of the very first class of Wolves players in 2012. He works with Wolves hitters and runs our Wolf Pups Camps.',
        'Walter played varsity baseball all four seasons at Fern Creek High School, then played in junior college and at Rio Grande University, graduating in 2020 with a Bachelor\'s Degree in Communications. In 2024 he completed his Masters Degree in Education at the University of Louisville. He gives weekly hitting lessons and coaches the freshman team at Louisville Male High School.'] },
    { name: 'Jim Gross', role: 'Roving pitching instructor', photo: 'jim-gross', teams: 'Works with pitchers across the organization',
      bio: ['Coach Gross, or "the coach that always wears purple", works with teams across the organization on pitching mentality and pitching mechanics.',
        'Jim was born and raised in Fern Creek, KY. He was part of the first recruiting class of the Spalding University baseball program, a four-year letterman from 1999 to 2003, and played in the NAIA College World Series.',
        'He was an assistant at Waggener and Fern Creek high schools, led Fern Creek as head coach from 2013 to 2017, and became head coach at Southern High School in 2018, where more than 30 of his players have received college baseball offers.'] },
    { name: 'Quinton Wilkins' }, { name: 'Dariel Echevarria Vargas' }, { name: 'Todd Stice' }, { name: 'Corey Kissinger' },
    { name: 'Ty Foree' }, { name: 'Jon Berkery' }, { name: 'Michael Collins' }, { name: 'Johnny Patterson' }
  ];

  /* ---------- Camps and clinics. Formats and prices are REAL, from the club's own past flyers. Dates are SAMPLE. ---------- */
  D.campAges = ['9U and under', '10U to 12U', '13U to 16U'];
  D.camps = [
    { id: 'hit5', name: '5 Week Hitting Clinic', price: 225, src: 'Format and $225 price from the club\'s 2021 flyer',
      text: 'Five Tuesday nights of professional hitting instruction. Limited to 10 players per age group.',
      sessions: [{ id: 'hit5a', ages: [1], label: 'Tuesdays, Jan 12 to Feb 9', time: '6:30 to 7:30 pm' }, { id: 'hit5b', ages: [2], label: 'Tuesdays, Jan 12 to Feb 9', time: '7:30 to 8:30 pm' }] },
    { id: 'pit5', name: '5 Week Pitching Clinic', price: 180, src: 'Format and $180 price from the club\'s 2021 flyer',
      text: 'Five Wednesday nights on mechanics and pitching mentality. Limited to 10 players per age group.',
      sessions: [{ id: 'pit5a', ages: [1], label: 'Wednesdays, Jan 13 to Feb 10', time: '6:30 to 7:30 pm' }, { id: 'pit5b', ages: [2], label: 'Wednesdays, Jan 13 to Feb 10', time: '7:30 to 8:30 pm' }] },
    { id: 'def5', name: '5 Week Defensive Clinic', price: 200, src: 'Format and $200 price from the club\'s 2020 flyer (ages 8 to 13)',
      text: 'Five Friday nights of glove work, footwork and throwing for ages 8 to 13.',
      sessions: [{ id: 'def5a', ages: [0, 1], label: 'Fridays, Feb 12 to Mar 12', time: '7:00 to 8:00 pm' }] },
    { id: 'skills', name: 'All Around Skills Camp', price: 65, src: 'Format and $65 price from the club\'s June 2019 flyer',
      text: 'A three hour summer morning covering hitting, throwing, fielding and baserunning.',
      sessions: [{ id: 'sk1', ages: [0, 1, 2], label: 'Tuesday, Jun 15', time: '10:00 am to 1:00 pm' }, { id: 'sk2', ages: [0, 1, 2], label: 'Tuesday, Jun 22', time: '10:00 am to 1:00 pm' }] },
    { id: 'single', name: 'Single Session Clinics', price: 40, src: 'Format and $40 price from the club\'s June 2019 flyer',
      text: 'Ninety minutes on one part of the game. Pick the ones you need.',
      sessions: [{ id: 's1', ages: [0, 1, 2], label: 'Hitting: Tuesday, Jun 8', time: '11:00 am to 12:30 pm' }, { id: 's2', ages: [0, 1, 2], label: 'Pitching: Tuesday, Jun 8', time: '7:00 to 8:30 pm' }, { id: 's3', ages: [0, 1, 2], label: 'Defense: Tuesday, Jun 15', time: '3:00 to 4:30 pm' }] },
    { id: 'pups', name: 'Wolf Pups Camp', price: 40, samplePrice: true, src: 'The club names its Wolf Pups Camps on the staff page. No price is posted, so this one is a sample',
      text: 'For the youngest players. Run by Coach Walter Baker III, the first former Wolves player to join the staff.',
      sessions: [{ id: 'p1', ages: [0], label: 'Saturday, Feb 6', time: '10:00 to 11:30 am' }, { id: 'p2', ages: [0], label: 'Saturday, Mar 6', time: '10:00 to 11:30 am' }] }
  ];

  /* ---------- Tryouts ---------- */
  D.tryoutAges = ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17/18U'];
  D.positions = ['Pitcher', 'Catcher', 'First Base', 'Second Base', 'Third Base', 'Shortstop', 'Outfield', 'Other'];
  /* SAMPLE dates: the club's tryout page shows a form and no dates */
  D.tryoutDates = [
    { ages: '7U to 10U', day: 'Saturday, June 12', time: '9:00 to 10:30 am' },
    { ages: '11U to 14U', day: 'Saturday, June 12', time: '11:00 am to 1:00 pm' },
    { ages: '7U to 14U (second day)', day: 'Wednesday, June 16', time: '6:00 to 8:00 pm' },
    { ages: '15U to 17/18U', day: 'Sunday, July 11', time: '2:00 to 4:30 pm' }
  ];

  /* ---------- Community: REAL, the club's Philanthropy and Beyond the Field pages ---------- */
  D.community = [
    { title: 'Toy Drive for Bellewood & Brooklawn', photo: 'toy-drive-haul', flyer: 'toy-drive',
      text: 'Each year, the Wolves partner with Bellewood & Brooklawn, a local Louisville family and foster care center, to brighten the holidays for children and families in need. By collecting toys, games, stuffed animals and sports equipment, we bring joy and hope to children and their families who need it the most.' },
    { title: 'Baseball equipment for academies and leagues around the world', photo: 'gear-bags',
      text: 'Baseball knows no borders. We support young athletes and teams all over the world by donating baseball gear and equipment. From West Louisville Sports to the Dominican Republic, the Wolves have made an impact on the global baseball community.' },
    { title: 'Shoe drive and coat drive for Foster Traditional Academy', flyer: 'coat-drive',
      text: 'We believe every child deserves the basics to succeed. We organized a shoe drive and a coat drive to benefit Foster Traditional Academy, collecting footwear and jackets for children in Louisville who needed a little extra support.' },
    { title: 'Alternative Baseball Organization',
      text: 'Wolves Baseball proudly partnered with the Alternative Baseball Organization, which provides a true baseball experience for teens and adults with autism and other special needs. In 2025 the Wolves sponsored the ABO once again by forming the Louisville Wolves to play other local ABO teams.' }
  ];

  /* ---------- Photos: all from the club's own website media library ---------- */
  D.photos = [
    ['trophy', 'Hardware'], ['four-teammates', 'Teammates'], ['belts', 'Tournament champions'], ['champs-banner', 'Tournament champions'],
    ['patterson', 'On the field at Louisville'], ['slide-home', 'Safe at home'], ['lineup-cards', 'Lined up for the anthem'], ['huddle-backs', 'Pregame'],
    ['five-teammates', 'Friends first'], ['slide-dust', 'Hustle'], ['pickoff', 'Back to the bag'], ['medals', 'Medal day'],
    ['mascot', 'A night at the ballpark'], ['arena', 'Team outing'], ['little-wolves', 'The youngest Wolves'], ['trophy-2021', 'Trophy presentation'],
    ['night-lineup', 'Under the lights'], ['game-balls', 'Game balls'], ['kids-crowd', 'Wolves'], ['team-2020', 'Team photo'],
    ['camp-outdoor', 'Outdoor camp'], ['clinic-hitting', 'Hitting clinic'], ['clinic-pitching', 'Pitching clinic'], ['cardinal-stadium', 'Louisville Baseball'],
    ['scoreboard', 'Wolves 15'], ['huddle-50', 'Huddle'], ['kickball', 'Beyond the field'], ['ballpark-kids', 'Beyond the field']
  ];

  D.sizes = {'abo-danes': [1600, 1200], 'arena': [1600, 1200], 'ballpark-kids': [1200, 1600], 'belts': [1599, 1204], 'camp-outdoor': [960, 960], 'cardinal-stadium': [1200, 1600], 'champs-banner': [1451, 866], 'clinic-hitting': [960, 720], 'clinic-pitching': [960, 960], 'coach-talk': [1080, 720], 'dugout-pair': [1440, 1440], 'field-huddle': [1024, 768], 'five-teammates': [1280, 960], 'four-teammates': [1600, 1193], 'game-balls': [1200, 1200], 'gear-bags': [1200, 1600], 'huddle-50': [778, 778], 'huddle-backs': [1400, 650], 'huddle-coach': [1400, 650], 'infield-talk': [1066, 1066], 'kickball': [1024, 685], 'kids-crowd': [1400, 650], 'lineup-cards': [1400, 650], 'little-wolves': [1200, 1600], 'mascot': [1600, 1143], 'medals': [1400, 650], 'mound-visit': [947, 639], 'night-lineup': [1400, 650], 'patterson': [1418, 1055], 'pickoff': [1080, 720], 'pitcher-14': [1400, 650], 'scoreboard': [1080, 720], 'slide-dust': [1400, 650], 'slide-home': [1600, 695], 'team-2018': [1600, 1071], 'team-2020': [960, 720], 'third-base': [1080, 721], 'toy-drive-haul': [1080, 1080], 'toy-year': [1436, 631], 'trophy-2021': [1344, 1600], 'trophy': [853, 1280]};

  /* ---------- News: every fact is from the club's pages or public Perfect Game pages ---------- */
  D.news = [
    { id: 'class-2026', date: 'Class of 2026', title: 'Four Wolves from the class of 2026 are headed to college baseball', photo: 'trophy', pos: '50% 35%',
      body: ['Brody Roys (Kentucky State University), Braylon Kovas (Indiana University Columbus), Will Beshear (Swarthmore College) and James Benningfield (Edison College) are the first names on the 2026 list, and the club says more announcements are on the way.',
        'The Wolves started in 2012 with two 16U showcase teams and have sent players to every level of college baseball.'], link: ['See every commitment', 'commits.html'] },
    { id: 'toc-2026', date: 'Jul 29 to Aug 2, 2026', title: '15U Gold reaches the quarterfinals at the PG Tournament of Champions', photo: 'patterson', pos: '50% 60%',
      body: ['Wolves Gold 15U beat XPRESS Ghost 15U 14-2 and Ghost Squad 3-2 in pool play in Cincinnati to reach the quarterfinals of the 2026 15U PG Tournament of Champions.',
        'Malachi Cox, Koltyn Wells and Kaiden Middleton were named to the All Tournament Team by Perfect Game.'], link: ['Results', 'schedule.html'] },
    { id: 'bcs-2025', date: 'Jun 26 to 29, 2025', title: '14U Gold makes a semifinal run at the PG Ohio Valley BCS Championship', photo: 'pickoff', pos: '50% 50%',
      body: ['Wolves Gold 14U won its first four games in Cincinnati, including a 5-2 quarterfinal win, before falling in the semifinals. Five Wolves were named to the All Tournament Team.'], link: ['Results', 'schedule.html'] },
    { id: 'abo', date: '2025', title: 'The Louisville Wolves take the field with the Alternative Baseball Organization', photo: 'huddle-backs', pos: '50% 45%',
      body: ['The Wolves sponsored the Alternative Baseball Organization again in 2025 by forming the Louisville Wolves, a team for teens and adults with autism and other special needs that plays other local ABO teams.'], link: ['Community', 'community.html'] },
    { id: 'coats', date: 'Community', title: 'Coat drive for Foster Traditional Academy', photo: 'toy-drive-haul', pos: '50% 50%',
      body: ['Wolves families collected new and gently used coats for children ages 5 to 12 at Foster Traditional Academy in Louisville.'], link: ['Community', 'community.html'] }
  ];

  /* All unique high school age players for the board (classes 2027 to 2029) */
  D.board = (function () {
    var seen = {}, out = [];
    [r18, r16, r15g, r15n].forEach(function (list) {
      list.forEach(function (p) {
        if (p.grad < 2027) return;
        if (seen[p.name]) { if (seen[p.name].team.indexOf(p.team) < 0 && p.team.indexOf('15U') === 0) seen[p.name].team = '15U Gold / Navy'; return; }
        var q = { no: p.no, name: p.name, pos: p.pos, bt: p.bt, grad: p.grad, team: p.team };
        seen[p.name] = q; out.push(q);
      });
    });
    return out;
  })();
  D.slug = function (n) { return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };

  return D;
})();
