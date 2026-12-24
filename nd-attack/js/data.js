/* ND Attack sample site: all content lives here. Real items come from ndattack.com (pages and roster PDFs),
   the club's public Facebook page and Prep Hoops Dakotas articles. Anything invented is marked sample:true. */
window.NDA = {
  club: {
    name: 'ND Attack', full: 'North Dakota Attack Basketball', founded: 'Fall 2017',
    address: '35C Country Road, Rugby, ND 58368', phone: '701-208-1341', email: 'ndattack@gmail.com',
    facebook: 'https://www.facebook.com/NDAttack/', instagram: 'https://www.instagram.com/ndattackbasketball/', x: 'https://twitter.com/ndattack',
    season: '2026', nextSeason: '2027'
  },

  directors: [
    { id: 'greg', name: 'Greg Foster', role: 'Program Director', phone: '701-208-1341', email: 'gregfoster.fbi@gmail.com', photo: 'img/staff/greg-foster.webp', pos: '50% 22%',
      bio: ['More than 25 years coaching at the elementary, middle school and high school level, including head boys basketball jobs at Egan, SD, Gettysburg, SD and Rugby, ND.',
        'Founder of Foster Basketball Instruction and North Dakota Director of Warwick Workouts, an offensive skill development program. Started ND Attack in the fall of 2017.'] },
    { id: 'jill', name: 'Jill Vote', role: 'Girls Program Director', phone: '701-208-0575', email: 'jill.vote@k12.nd.us', photo: 'img/staff/jill-vote.webp', pos: '50% 18%',
      bio: ['Rugby High School 2003, North Dakota State 2007, Master of Education from Valley City State 2015. Teaches 6th grade at North Star.',
        'Head girls coach at North Star for 8 years: 3rd at state in 2016, state runner-up in 2017, State Coach of the Year in 2017 and more than 150 career wins. Has coached with ND Attack since its first season.'] },
    { id: 'bob', name: 'Bob Beaudrie', role: 'Boys Program Director', phone: '701-263-7012', email: 'bob.beaudrie@k12.nd.us', photo: 'img/staff/bob-beaudrie.webp', pos: '50% 20%',
      bio: ['Cavalier native with degrees from Mayville State and the University of North Dakota. More than 25 years on the bench at Drake-Anamoose and Westhope-Newburg.',
        'A Class B state appearance in 2003, a District 11 title in 2007, more than 230 wins, and District 11 and Region 6 Coach of the Year on both the boys side (2006-07) and the girls side (2021-22). Has coached with ND Attack since its first season.'] }
  ],

  /* 2026 staff as listed on ndattack.com. bio = condensed from the club's coach pages; no bio posted = '' */
  coaches: [
    { name: 'Hart Andes', g: 'b', team: 'b17', bio: 'First year with ND Attack. Head varsity girls coach at Our Redeemer\'s in Minot for five seasons, with a State B appearance and District 11 and Region 6 Coach of the Year honors. Played two years at Bismarck State.' },
    { name: 'Jamin Kramer', g: 'b', team: 'b16', bio: 'From Watertown, SD. Second year with ND Attack and a former Mayville State player. Known for the energy he brings to a gym.' },
    { name: 'Trever Jassek', g: 'b', team: 'b15', bio: 'First year with ND Attack. Dickinson Trinity graduate who played at Dickinson State, now teaching social studies and coaching junior high basketball at Trinity.' },
    { name: 'Alan Olsen', g: 'b', team: 'b14', also: 'g13', bio: 'Fifth year coaching ND Attack boys and girls teams. Prep Hoops scout and writer. Ten years as an assistant at Edgeley-Kulm-Montpelier, including a state runner-up finish in 2021.' },
    { name: 'Randy Rice', g: 'b', team: 'b13', bio: '' },
    { name: 'Bob Beaudrie', g: 'b', team: 'b12', also: 'b11', photo: 'img/staff/bob-beaudrie.webp', bio: 'Boys Program Director. See the directors above.' },
    { name: 'Rocklin Beaudrie', g: 'b', team: 'b11', photo: 'img/alumni/rocklin-beaudrie.webp', bio: 'First year coaching after seven years as an ND Attack player. Part of Westhope-Newburg\'s 2024 Class B state championship team and the 2025 runner-up. Continuing his career at Mayville State.' },
    { name: 'Bryan Kenner', g: 'g', team: 'g17', bio: '' },
    { name: 'Justin Lauf', g: 'g', team: 'g16', photo: 'img/staff/justin-lauf.webp', bio: 'Head girls coach at South Prairie near Minot after five years at Sawyer. New Salem and Bismarck State graduate with a math education degree from Minot State and a master\'s from Minnesota State Moorhead.' },
    { name: 'Nate Simpson', g: 'g', team: 'g15', bio: 'Head coach at Dakota College at Bottineau, per the club\'s collegiate list.' },
    { name: 'Kyley Weerts', g: 'g', team: 'g14', bio: '' },
    { name: 'Jill Vote', g: 'g', team: 'g12', photo: 'img/staff/jill-vote.webp', bio: 'Girls Program Director. See the directors above.' },
    { name: 'Aubrey Kenner', g: 'g', team: 'g12', photo: 'img/alumni/aubrey-kenner.webp', bio: 'ND Attack alum from Maddock, now a guard at the University of Mary. Helped coach the girls teams in summer 2026.' }
  ],

  /* 2026 tournaments exactly as posted on each team's schedule PDF */
  events: {
    cs: ['MN Comets Shootout', '2026-04-11', '2026-04-12', 'St. Cloud, MN'],
    sj: ['Sanford Spring Jam', '2026-04-25', '2026-04-26', 'Sioux Falls, SD'],
    md: ['May Day Tournament', '2026-05-02', '2026-05-03', 'Watertown, SD'],
    dn: ['Dakota Niners', '2026-05-02', '2026-05-03', 'Watertown, SD'],
    sg: ['PH Stomping Grounds', '2026-05-16', '2026-05-17', 'Sioux Falls, SD'],
    kc: ['MN Stars Kickoff Classic', '2026-05-29', '2026-05-31', 'Bloomington, MN'],
    hw: ['Hardwood Classic', '2026-06-05', '2026-06-06', 'Sioux Falls, SD'],
    hc: ['Hardwood Challenge', '2026-06-06', '2026-06-07', 'Sioux Falls, SD'],
    bf: ['Ballin in the Falls', '2026-06-13', '2026-06-14', 'Impact Center, Sioux Falls, SD'],
    sx: ['Summer Xplosion', '2026-06-13', '2026-06-14', 'Minnetonka, MN'],
    ga: ['Great Plains Alliance', '2026-06-26', '2026-06-27', 'St. Cloud, MN'],
    ca: ['MN Comet Alliance', '2026-06-26', '2026-06-27', 'St. Cloud, MN'],
    jm: ['Summer Jam', '2026-06-26', '2026-06-28', 'Bloomington, MN'],
    sc: ['Sioux City Classic', '2026-07-11', '2026-07-12', 'Sioux City, IA'],
    sl: ['Summer Slam', '2026-07-11', '2026-07-12', 'Sioux Falls, SD'],
    fn: ['Summer Finale', '2026-07-24', '2026-07-26', 'West Des Moines, IA'],
    su: ['Sanford Summer Classic', '2026-07-25', '2026-07-26', 'Sioux Falls, SD']
  },

  /* roster rows: [number, name, height, school, grad year, tag]. Straight from the club's 2026 roster PDFs. */
  teams: [
    { id: 'b17', g: 'b', age: '17U', grade: '11th Grade', coach: 'Hart Andes', sched: ['sj', 'md', 'sg', 'bf', 'ga', 'sc', 'su'], results: {},
      roster: [['0', 'Easton Peltier', '6\'0', 'Belcourt', 2027], ['1', 'Brady Hauff', '5\'10', 'Drake/Anamoose', 2027], ['2', 'Trace Spickler', '6\'0', 'Midkota', 2027], ['10', 'Lakin Ronningen', '5\'10', 'Midkota', 2027], ['11', 'Jack Gunderson', '6\'1', 'Cavalier', 2027], ['12', 'Izaya Dockter', '6\'1', 'Bismarck High', 2027], ['14', 'Tayden Longie', '5\'10', 'St. John', 2027], ['23', 'Cayden Sather', '5\'11', 'Bismarck High', 2027], ['50', 'Kason Nass', '6\'1', 'New Rockford', 2027]] },
    { id: 'b16', g: 'b', age: '16U', grade: '10th Grade', coach: 'Jamin Kramer', sched: ['cs', 'sj', 'dn', 'sg', 'ga', 'sc', 'su'], results: {},
      roster: [['3', 'Taven Huso', '5\'10', 'Nelson County', 2028], ['5', 'Colt Beaudrie', '5\'6', 'Newburg', 2028], ['10', 'David Eberle', '5\'10', 'South Prairie', 2028], ['11', 'Colyn Longie', '5\'9', 'St. John', 2028], ['13', 'Cade Undlin', '5\'9', 'MLS', 2028], ['24', 'Zane Anderson', '6\'2', 'Nelson County', 2028], ['33', 'Chase Peltier', '6\'0', 'Belcourt', 2028], ['42', 'Jayd Larson', '6\'0', 'MPCG', 2029], ['52', 'Noah Christensen', '6\'1', 'Northern Cass', 2028], ['', 'Kasen Halvorsen', '6\'5', 'Rugby', 2028, 'Alt.']] },
    { id: 'b15', g: 'b', age: '15U', grade: '9th Grade', coach: 'Trever Jassek', sched: ['cs', 'sj', 'dn', 'sg', 'ca', 'sc', 'su'], results: {},
      roster: [['0', 'William Krush', '6\'0', 'Wilton', 2029], ['11', 'Easton Zimmer', '6\'0', 'Newburg', 2029], ['14', 'Isaiah Gagner', '6\'1', 'Cavalier', 2029], ['20', 'Ryder Undlin', '5\'8', 'Mohall', 2029], ['21', 'Sutton Howell', '5\'10', 'WF Sheyenne', 2029], ['23', 'Brody Swigart', '6\'1', 'Sidney, MT', 2029], ['24', 'Toby Abraham', '6\'0', 'Griggs-Midkota', 2029], ['31', 'Owen Kemnitz', '5\'3', 'Cavalier', 2029], ['51', 'Tank Davis', '6\'1', 'Dunseith', 2029]] },
    { id: 'b14', g: 'b', age: '14U', grade: '8th Grade', coach: 'Alan Olsen', sched: ['cs', 'sj', 'dn', 'sg', 'hw'], results: {},
      roster: [['1', 'Kasen Beaudrie', '5\'1', 'Newburg', 2030], ['5', 'Kasyn Brown', '5\'4', 'North Border', 2030], ['20', 'Parker Artz', '5\'3', 'Westhope', 2030], ['22', 'Kelton Schulz', '5\'7', 'Edgeley', 2031], ['24', 'Easton Gruenberg', '5\'6', 'North Border', 2030], ['30', 'Jayce Kollman', '6\'2', 'Carrington', 2030], ['34', 'Oakley Hallaway', '5\'10', 'North Star', 2030], ['40', 'Hudson Myhre', '6\'2', 'New Rockford', 2030], ['', 'Liam Becker', '', 'MLS', 2030, 'Alt.']] },
    { id: 'b13', g: 'b', age: '13U', grade: '7th Grade', coach: 'Randy Rice', sched: [], results: {},
      note: 'The club posted that 13U boys could not field a squad for 2026. This page is ready for the 2027 roster the day it is set.', roster: [] },
    { id: 'b12', g: 'b', age: '12U', grade: '6th Grade', coach: 'Bob Beaudrie', sched: ['sj', 'dn', 'sg', 'hw', 'bf'], photo: 'b12-champs',
      results: { bf: ['Champions', '', 1] },
      roster: [['2', 'Grayson Monson', '5\'3', 'WF Liberty', 2032], ['3', 'Owen Parvey', '4\'10', 'Central Cass', 2032], ['4', 'Johnny Arends', '5\'5', 'WF Liberty', 2032], ['11', 'Jalen Biby', '4\'9', 'Leeds', 2032], ['12', 'Oakley Koons', '5\'8', 'Langdon', 2032], ['14', 'Cain Furstenau', '5\'10', 'Cavalier', 2032], ['31', 'Camden Carpenter', '5\'0', 'Cavalier', 2032], ['33', 'Gabriel Ermer', '5\'0', 'Cavalier', 2032], ['', 'Bridger Tergesen', '', 'Bismarck', 2032, 'Alt.']] },
    { id: 'b11', g: 'b', age: '11U', grade: '5th Grade', coach: 'Rocklin Beaudrie and Bob Beaudrie', sched: ['sj', 'dn', 'sg', 'hw', 'bf'], photo: 'b11-champs',
      results: { bf: ['Champions', '', 1] },
      roster: [['2', 'Pierce Beaudrie', '4\'7', 'Newburg', 2033], ['11', 'Kelby Vandal', '4\'5', 'Bottineau', 2034], ['13', 'Cooper Moen', '5\'0', 'Fordville', 2033], ['21', 'Lincoln Skytland', '4\'8', 'Kindred', 2034], ['32', 'Kayden Thacker', '5\'5', 'Cavalier', 2033], ['41', 'Reggie Safranski', '4\'8', 'Cavalier', 2033], ['42', 'Houston Zimmer', '5\'3', 'Newburg', 2033], ['44', 'Jaxtin Overby', '5\'1', 'Langdon', 2034], ['45', 'Stockton Elfman', '5\'3', 'Devils Lake', 2033], ['', 'Blake Fettig', '5\'4', 'Legacy', 2033, 'Alt.']] },

    { id: 'g17', g: 'g', age: '17U', grade: '11th Grade', coach: 'Bryan Kenner', sched: ['hc', 'sx', 'jm', 'sl', 'fn'], photo: 'g17-slam-champs', more: ['g17-finale-champs', 'g17-summerjam', 'g17-hardwood'],
      results: { hc: ['2-2', ''], jm: ['2-2', ''], sl: ['Champions', '4-0', 1], fn: ['Champions', '5-0', 1] },
      roster: [['2', 'Emily Dutke', '', 'Dickinson', 2027], ['3', 'Kaitlyn Maddock', '', 'Benson County (Maddock)', 2027], ['11', 'Hadley Talkington', '', 'Belfield', 2027], ['12', 'Maysa Murphy', '', 'Glendive, MT', 2027], ['13', 'Abby Praus', '', 'Dickinson', 2027], ['14', 'Marah Johnson', '', 'Carrington', 2028], ['21', 'Izzie O\'Donnell', '', 'Lemmon, SD', 2027], ['25', 'Betsy Huber', '', 'Edgeley', 2027], ['30', 'Hannah Attleson', '', 'Jamestown', 2027], ['32', 'Madison Dauwen', '', 'Lemmon, SD', 2027], ['', 'Jordyn Kohn', '', 'Lemmon, SD', 2027]] },
    { id: 'g16', g: 'g', age: '16U', grade: '10th Grade', coach: 'Justin Lauf', sched: ['hc', 'sx', 'jm', 'sl', 'fn'], photo: 'g16-hardwood', more: ['g16-xplosion', 'g16-slam', 'g16-finale'],
      results: { hc: ['2-0 on Sunday', ''], sx: ['2nd place', ''], sl: ['2nd place', '3-1'], fn: ['Reached the title game', ''] },
      roster: [['0', 'Jaeda Jensen', '', 'Hettinger', 2028], ['1', 'Addisyn Faul', '', 'Benson County (Maddock)', 2028], ['4', 'Kenley Blasey', '', 'Nelson County', 2028], ['10', 'Jenna Groven', '', 'Northwood', 2028], ['12', 'Alyssa Brummund', '', 'Edgeley', 2028], ['22', 'Layla Thompson', '', 'Shiloh Christian', 2028], ['23', 'Jordyn Honeyman', '', 'Bowman', 2028], ['24', 'Mariah Frieze', '', 'Valley City', 2028], ['25', 'Sophia Krush', '', 'Wilton', 2028]] },
    { id: 'g15', g: 'g', age: '15U', grade: '9th Grade', coach: 'Nate Simpson', sched: ['hc', 'sx', 'jm', 'sl', 'fn'], photo: 'g15-summerjam-champs',
      results: { jm: ['Division champions', '', 1] },
      roster: [['2', 'Macey Simpson', '', 'Bottineau', 2029], ['3', 'Jaycee Maddock', '', 'Benson County (Maddock)', 2029], ['4', 'Tenley Triepke', '', 'Devils Lake', 2029], ['5', 'Tymber Benson', '', 'Lemmon, SD', 2029], ['10', 'Chloe Koons', '', 'Langdon', 2030], ['24', 'Maya Sundby', '', 'Oakes', 2029], ['25', 'Sophia Tagestad', '', 'Bottineau', 2029], ['33', 'Millicent Maus', '', 'Jamestown', 2029], ['34', 'Sienna Peterson', '', 'Lemmon, SD', 2029, 'Alt.'], ['', 'Olivia O\'Donnell', '', 'Lemmon, SD', 2029]] },
    { id: 'g14', g: 'g', age: '14U', grade: '8th Grade', coach: 'Kyley Weerts', sched: ['sx', 'jm', 'sl', 'fn'], photo: 'g14-summerjam', more: ['g14-xplosion', 'g14-finale'], results: {},
      roster: [['0', 'Adriana Johnson', '', 'Griggs County', 2030], ['1', 'Brooklyn Wold', '', 'Northwood', 2030], ['2', 'Briella Carlson', '', 'Mayport', 2030], ['3', 'Maizie Robinson', '', 'New Salem', 2030], ['10', 'Isabel Meade', '', 'Surrey', 2030], ['11', 'Cynthia Schulz', '', 'Drayton Valley Edinburg', 2030], ['13', 'Sophie Elizondo', '', 'Surrey', 2030], ['20', 'Layla Naastad', '', 'Northwood', 2030], ['23', 'Presley Vaagene', '', 'Northwood', 2030], ['32', 'Ashtyn Mertens', '', 'Devils Lake', 2030]] },
    { id: 'g13', g: 'g', age: '13U', grade: '7th Grade', coach: 'Alan Olsen', sched: ['kc', 'sx', 'jm', 'sl'], photo: 'g13-summerjam', more: ['g13-xplosion', 'g13-slam'],
      results: { sx: ['2-1', ''], jm: ['2nd place', '3-1'], sl: ['3rd place', '3-1'] },
      roster: [['1', 'Marcella Maus', '', 'Jamestown', 2031], ['12', 'Adley Gion', '', 'Dickinson Trinity', 2031], ['15', 'Harper Koehmstad', '', 'Grafton', 2031], ['21', 'Brynn Huber', '', 'Linton', 2031], ['30', 'Kinsley Vandal', '', 'Bottineau', 2032], ['31', 'Manyiah Walker', '', 'Parshall', 2031], ['32', 'Emma Lefor', '', 'Dickinson Trinity', 2031], ['35', 'Shyley Elfman', '', 'Devils Lake', 2031], ['40', 'Aubrie Nehring', '', 'Bottineau', 2031], ['41', 'Codi Staffenecker', '', 'Cavalier', 2031]] },
    { id: 'g12', g: 'g', age: '12U', grade: '6th Grade', coach: 'Jill Vote and Aubrey Kenner', sched: ['kc', 'sx', 'jm', 'sl'], photo: 'g12-slam', more: ['g12-xplosion', 'g12-summerjam'],
      results: { sx: ['Played for 3rd place', ''], sl: ['Consolation champions', '3-2'] },
      roster: [['0', 'LaVelle Stegman', '', 'Cavalier', 2033], ['1', 'Ruby Beckler', '', 'Bismarck', 2032], ['2', 'Emma Williams', '', 'Rugby', 2032], ['4', 'Nora Schmaltz', '', 'Rugby', 2032], ['5', 'Kaylen Williams', '', 'Rugby', 2032], ['11', 'Hadlie Deplazes', '', 'Rugby', 2032], ['12', 'Remi Benson', '', 'Lemmon, SD', 2032], ['13', 'Cora Lundquist', '', 'Devils Lake', 2032], ['22', 'Hailey Bakke', '', 'Oakes', 2032]] }
  ],

  /* The club's "Collegiate ND Attack Players" list, posted on Facebook Oct 29, 2026. short = chip text, c = college color */
  colleges: [
    { name: 'UNLV', level: 'NCAA Division I', short: 'UNLV', c: '#b10202', who: ['Bergan Kinnebrew'] },
    { name: 'University of Wyoming', level: 'NCAA Division I', short: 'WYO', c: '#492f24', who: ['Jersey Berg'] },
    { name: 'University of North Dakota', level: 'NCAA Division I', short: 'UND', c: '#009a44', who: ['Lauren Reardon'] },
    { name: 'University of Mary', level: 'NCAA Division II', short: 'MARY', c: '#002f6c', who: ['Allison Undlin', 'Haidyn Crockett', 'Aubrey Kenner', 'Tegan Konold'] },
    { name: 'Minot State', level: 'NCAA Division II', short: 'MSU', c: '#c8102e', who: ['Kyra Beckman', 'Karew Lamoureaux'] },
    { name: 'Texas A&M Kingsville', level: 'NCAA Division II', short: 'TAMUK', c: '#00205b', who: ['Bailee Pierce (assistant coach)'] },
    { name: 'University of Jamestown', level: 'College', short: 'UJ', c: '#e35205', who: ['Mataeya Mathern', 'Jenna Rosinski'] },
    { name: 'Dickinson State', level: 'College', short: 'DSU', c: '#0a2240', who: ['Allie Kohn', 'Annabel Scheeler'] },
    { name: 'Mayville State', level: 'College', short: 'MAY', c: '#1f4fbf', who: ['Laela Jensen', 'Nevaeh Tormaschy'] },
    { name: 'Valley City State', level: 'College', short: 'VCSU', c: '#9d2235', who: ['Ellie Braaten', 'Dacota Potratz'] },
    { name: 'Concordia College', level: 'College', short: 'CORD', c: '#7a0019', who: ['Cabryn Fritel'] },
    { name: 'Dakota Wesleyan', level: 'College', short: 'DWU', c: '#0b3d91', who: ['Tesa Olson', 'Whitnie Veit'] },
    { name: 'Montana State Northern', level: 'College', short: 'MSUN', c: '#7b2d26', who: ['Jersey Vogel'] },
    { name: 'St. Catherine University', level: 'College', short: 'ST. KATE', c: '#4f2d7f', who: ['Laney Will'] },
    { name: 'Bismarck State', level: 'Junior college', short: 'BSC', c: '#0b6b3a', who: ['Raegen Honeyman', 'Avery Lunde', 'Maciah Heckaman', 'Mickellyn Walker'] },
    { name: 'Dakota College at Bottineau', level: 'Junior college', short: 'DCB', c: '#14532d', who: ['Kylie Simpson', 'Elise Fahnestock', 'Nate Simpson (head coach)'] },
    { name: 'Lake Region State', level: 'Junior college', short: 'LRSC', c: '#1d4ed8', who: ['Torri Fee'] }
  ],

  /* Named in the club's own posts and pages */
  alumniNotes: [
    { name: 'Allison Undlin', where: 'University of Mary', line: 'Senior guard from Mohall. Named NSIC North Preseason Player of the Year for 2026-27.', src: 'Club Facebook, Oct 27, 2026' },
    { name: 'Logyn Simpson', where: 'Dakota College at Bottineau', line: 'Bottineau High School. Signed in October 2026 to keep playing at Dakota College at Bottineau.', src: 'Club Facebook, Oct 25, 2026' },
    { name: 'Aubrey Kenner', where: 'University of Mary', line: 'Guard from Maddock. Came back in summer 2026 to help coach the ND Attack girls.', src: 'Club Facebook, June 14 and Oct 25, 2026' },
    { name: 'Laela Jensen', where: 'Mayville State', line: 'Hettinger/Scranton. Sophomore guard for the Comets in 2026-27.', src: 'Club Facebook, Nov 5, 2026' },
    { name: 'Mataeya Mathern', where: 'University of Jamestown', line: 'Plays for the Jimmies and helped coach the ND Attack girls in summer 2026.', src: 'Club Facebook, June 14, 2026' },
    { name: 'Rocklin Beaudrie', where: 'Mayville State', line: 'Seven years in the program. Class B state champion with Westhope-Newburg in 2024, now coaching the 11U boys.', src: 'ndattack.com coaches page' },
    { name: 'Mackenzie Hughes', where: 'Mayville State', line: 'Thompson High School 2021, North Dakota Gatorade Player of the Year. Three seasons with ND Attack, then basketball and softball at Mayville State.', src: 'ndattack.com coaches page' },
    { name: 'Madelyn Schmidt', where: 'University of Jamestown', line: 'Kidder County 2021. School record holder for points, assists, steals and threes. Two seasons with ND Attack, then a freshman starter at Jamestown.', src: 'ndattack.com coaches page' }
  ],

  /* Face photos saved in img/alumni/<slug>.webp. roster = official college roster headshot, club = the club's own photo. */
  alumniPhotos: { roster: ['Bergan Kinnebrew','Jersey Berg','Lauren Reardon','Allison Undlin','Haidyn Crockett','Aubrey Kenner','Tegan Konold','Kyra Beckman','Mataeya Mathern','Jenna Rosinski','Annabel Scheeler','Laela Jensen','Nevaeh Tormaschy','Ellie Braaten','Dacota Potratz','Jersey Vogel','Laney Will','Raegen Honeyman','Avery Lunde','Maciah Heckaman','Mickellyn Walker'], club: ['Karew Lamoureaux','Logyn Simpson','Rocklin Beaudrie','Mackenzie Hughes','Madelyn Schmidt'] },

  history: [
    ['2017', 'Greg Foster starts ND Attack in the fall with 14 teams: 8 boys and 6 girls.', 'Prep Hoops Dakotas interview, July 2021'],
    ['2018', 'The program nearly doubles to 26 teams in its second year.', 'Prep Hoops Dakotas interview, July 2021'],
    ['2021', 'About 200 players. 15U boys win 20 games in a summer.', 'Prep Hoops Dakotas, 2021'],
    ['2022', '17U boys go 27-6 with four tournament titles. 15U boys go 25-10 and win the Grand AM in Grand Forks and the Dakota Niners. 16U Green wins 22 games and a title at the Sanford Pentagon.', 'Prep Hoops Dakotas, Aug 2022'],
    ['2023', '15U West boys finish 19-13 with division titles at the Sanford Spring Jam, Great Plains Alliance and Sioux City Classic.', 'Prep Hoops Dakotas, July 2023'],
    ['2026', '17U girls win back to back titles to close the summer, going 9-0 across the Summer Slam and Summer Finale. 15U girls, 11U boys and 12U boys also win tournaments.', 'Club Facebook and ndattack.com, 2026']
  ],

  news: [
    { d: '2026-12-16', t: 'Avery Santjer named KFYR Athlete of the Week', b: 'ND Attack athlete Avery Santjer of Rugby was named the SERVPRO Athlete of the Week by KFYR-TV.', tag: 'Players' },
    { d: '2026-12-13', t: 'Katie Maddock opens the season as tournament MVP', b: 'Katie Maddock of Benson County started her high school season with a team championship, tournament MVP, the free throw title and an all-tournament pick.', tag: 'Players', photo: 'news-maddock', pos: '50% 22%' },
    { d: '2026-12-04', t: 'Hadley Talkington passes 1,000 career points', b: 'ND Attack 17U guard Hadley Talkington of Belfield scored her 1,000th career point.', tag: 'Players', photo: 'news-talkington', pos: '50% 30%' },
    { d: '2026-11-22', t: '2027 tryouts wrap up in Jamestown', b: 'Girls tried out November 15 and boys November 22 at Harold Newman Arena on the University of Jamestown campus. Offers go out by email by Christmas.', tag: 'Tryouts', photo: 'tryouts-newman', pos: '50% 60%' },
    { d: '2026-11-08', t: 'Former teammates meet again on a college floor', b: 'Lauren Reardon of UND and Minot State\'s Kyra Beckman and Karew Lamoureaux, all ND Attack alumni, played each other this weekend.', tag: 'Alumni', photo: 'alumni-und-minot', pos: '50% 25%' },
    { d: '2026-10-29', t: 'Collegiate list grows to 17 colleges', b: 'The updated list of ND Attack players and coaches in college basketball now covers 17 schools, from UNLV and Wyoming to Lake Region State.', tag: 'Alumni' },
    { d: '2026-10-27', t: 'Allison Undlin is the NSIC North preseason pick', b: 'University of Mary senior guard Allison Undlin of Mohall, an ND Attack alum, was named NSIC North Preseason Player of the Year.', tag: 'Alumni' },
    { d: '2026-10-25', t: 'Logyn Simpson signs with Dakota College at Bottineau', b: 'Former ND Attack player Logyn Simpson of Bottineau will continue her basketball career and education at Dakota College at Bottineau.', tag: 'Alumni' },
    { d: '2026-07-26', t: '17U girls go 5-0 and win the Summer Finale', b: 'The 17U girls closed the summer with a second straight championship, this one in West Des Moines. The 16U girls also played for a title.', tag: 'Results', photo: 'g17-finale-champs', pos: '50% 40%' },
    { d: '2026-07-12', t: 'A big weekend at the Summer Slam', b: '17U girls went 4-0 for the championship. 16U finished second at 3-1, 13U took third at 3-1, and 12U went 3-2 to win the consolation bracket.', tag: 'Results', photo: 'g17-slam-champs', pos: '50% 35%' },
    { d: '2026-06-28', t: '15U girls win their division at the Summer Jam', b: 'The 15U girls took the championship in Bloomington, and the 13U girls went 3-1 for second place.', tag: 'Results', photo: 'g15-summerjam-champs', pos: '50% 40%' },
    { d: '2026-06-14', t: '11U and 12U boys win Ballin in the Falls', b: 'Both of the youngest boys teams came home from the Impact Center in Sioux Falls as tournament champions.', tag: 'Results', photo: 'b11-champs', pos: '50% 45%' }
  ],

  /* Photos page. [file, width, height, caption, group] */
  gallery: [
    ['g17-slam-champs', 1536, 1332, '17U girls, Summer Slam champions, Sioux Falls, July 2026', 'Girls'],
    ['g17-finale-champs', 1536, 819, '17U girls, Summer Finale champions, West Des Moines, July 2026', 'Girls'],
    ['g16-hardwood', 1290, 1107, '16U girls, Hardwood Challenge, Sioux Falls, June 2026', 'Girls'],
    ['b11-champs', 1280, 1056, '11U boys, Ballin in the Falls champions, June 2026', 'Boys'],
    ['b12-champs', 1280, 960, '12U boys, Ballin in the Falls champions, June 2026', 'Boys'],
    ['g15-summerjam-champs', 1542, 942, '15U girls, Summer Jam division champions, June 2026', 'Girls'],
    ['g16-xplosion', 1536, 1536, '16U girls, 2nd place at the Summer Xplosion, June 2026', 'Girls'],
    ['g13-summerjam', 1600, 1200, '13U girls, 2nd place at the Summer Jam, June 2026', 'Girls'],
    ['g12-slam', 1600, 1200, '12U girls, Summer Slam consolation champions, July 2026', 'Girls'],
    ['g14-summerjam', 1600, 1255, '14U girls at the Summer Jam, June 2026', 'Girls'],
    ['g17-summerjam', 1512, 1290, '17U girls at the Summer Jam, Bloomington, June 2026', 'Girls'],
    ['g16-slam', 1119, 628, '16U girls, 2nd place at the Summer Slam, July 2026', 'Girls'],
    ['g13-slam', 1320, 754, '13U girls, 3rd place at the Summer Slam, July 2026', 'Girls'],
    ['g14-finale', 1600, 1172, '14U girls at the Summer Finale, July 2026', 'Girls'],
    ['g17-hardwood', 1536, 1147, '17U girls, Hardwood Challenge, Sioux Falls, June 2026', 'Girls'],
    ['g12-xplosion', 1600, 1200, '12U girls at the Summer Xplosion, June 2026', 'Girls'],
    ['g13-xplosion', 1024, 768, '13U girls at the Summer Xplosion, June 2026', 'Girls'],
    ['g14-xplosion', 1600, 1172, '14U girls at the Summer Xplosion, June 2026', 'Girls'],
    ['g12-summerjam', 1600, 1200, '12U girls at the Summer Jam, June 2026', 'Girls'],
    ['g16-finale', 1119, 628, '16U girls at the Summer Finale, July 2026', 'Girls'],
    ['girls-july-b', 1600, 1418, 'ND Attack girls, July 2026', 'Girls'],
    ['girls-july-a', 960, 720, 'ND Attack girls, July 2026', 'Girls'],
    ['girls-medals', 1440, 1440, 'ND Attack girls with tournament medals', 'Girls'],
    ['girls-warmup', 1049, 1295, 'Between games', 'Girls'],
    ['tryouts-newman', 1600, 1200, '2027 tryouts, Harold Newman Arena, Jamestown, November 2026', 'Program'],
    ['alumni-coaches', 1536, 1393, 'Alumni Mataeya Mathern and Aubrey Kenner back to coach, June 2026', 'Alumni'],
    ['alumni-und-minot', 1536, 1516, 'Alumni Lauren Reardon (UND), Kyra Beckman and Karew Lamoureaux (Minot State), November 2026', 'Alumni'],
    ['alumni-umary-dsu', 1536, 1454, 'Former ND Attack teammates after a college game, November 2026', 'Alumni'],
    ['alumni-uj-bsc', 944, 1600, 'Former ND Attack teammates after a college game, November 2026', 'Alumni'],
  ],

  /* From the club's FAQ PDF. Prices are the 2024 season figures the club still has posted. */
  fees: [
    { g: 'g', ages: ['11U', '12U', '13U', '14U'], label: 'Girls 11U to 14U', price: 800, inc: 'Practices and 4 tournaments' },
    { g: 'g', ages: ['15U', '16U', '17U'], label: 'Girls 15U to 17U', price: 1000, inc: 'Practices and 5 tournaments' },
    { g: 'b', ages: ['11U', '12U', '13U', '14U'], label: 'Boys 11U to 14U', price: 1000, inc: 'Practices and 5 tournaments' },
    { g: 'b', ages: ['15U', '16U', '17U'], label: 'Boys 15U to 17U', price: 1300, inc: 'Practices and 7 tournaments' }
  ],

  /* November 2026 tryout sessions as the club posted them (boys on ndattack.com, girls on Facebook) */
  tryouts: {
    fee: 20, place: 'Harold Newman Arena', campus: 'University of Jamestown, Jamestown, ND',
    g: { date: 'Sunday, November 15, 2026', sessions: [['11U', '12U', '13U', 'Noon to 1:30'], ['14U', '15U', '2:00 to 3:30'], ['16U', '17U', '4:00 to 5:30']] },
    b: { date: 'Sunday, November 22, 2026', sessions: [['11U', '12U', '13U', 'Noon to 1:30'], ['14U', '15U', '16U', '2:00 to 3:30']] }
  },

  faq: [
    ['What does the program cost?', 'Prices can change each year with tournament fees. The figures posted are from the 2024 season: girls 11U to 14U $800 (practices and 4 tournaments), girls 15U to 17U $1,000 (practices and 5 tournaments), boys 11U to 14U $1,000 (practices and 5 tournaments), boys 15U to 17U $1,300 (practices and 7 tournaments).'],
    ['When does the season start?', 'Boys play in the spring and summer. Practices start after the high school season and state tournaments, usually late March or early April. Girls play their tournaments in the summer, with practices starting in late April or early May.'],
    ['Where are practices?', 'Players come from across North Dakota, part of South Dakota and Montana, so each coach picks a central spot for that team. Jamestown, Bismarck and Minot are the usual ones. Practices are mostly on Sundays to leave room for spring sports, with 3 to 5 practices before the first tournament. Teams sometimes practice in the tournament city the night before.'],
    ['How are teams picked?', 'There is one tryout for boys and one for girls each November. At 11U to 14U geography is part of the decision, to keep travel fair for families. At 15U to 17U teams are picked on skill and positional need. A spot from last year does not carry over, so every player needs to attend the tryout.'],
    ['How many players are on a team?', 'About 9, so playing time is real. Sometimes 10 if the group is strong and availability calls for it.'],
    ['When do we find out?', 'Evaluators go through every sheet from the November tryouts and email offers and no offers by Christmas. If you have not heard by January 1, email ndattack@gmail.com, bob.beaudrie@k12.nd.us or jill.vote@k12.nd.us.'],
    ['Where is the team schedule?', 'Tournament schedules are built in late winter and early spring once events release their dates. Most tournaments are in Minnesota, South Dakota and Iowa. Older teams may travel farther now and then.'],
    ['How does travel work?', 'Families arrange their own travel and hotels. Teams like to stay together, so ask your coach where the staff is staying once the schedule is out.']
  ],

  philosophy: [
    'It is the belief of the North Dakota Attack basketball program that better basketball players are developed through the reinforcement of fundamentals and the teaching of advanced individual skills and team concepts, on a repetitive basis. This philosophy, we believe, will maximize each athlete\'s potential to excel as individuals and also develop as a valuable team member.',
    'We will always strive to build character and instill discipline in each of our athletes, teach life lessons and prepare our young men and women for challenges both on and off the court. We will expose our athletes to an elevated level of competition and to college recruiters, when and where the opportunities exist.'
  ],
  beliefs: [
    'Players will develop individual and team basketball skills.',
    'Players will learn to compete in a challenging basketball environment.',
    'Local players get experience in highly competitive tournaments throughout the Midwest.',
    'Area players get to show what they can do in front of recruiting analysts, college scouts and coaches.',
    'Student athletes build relationships and life skills through North Dakota Attack Basketball.'
  ],

  /* Everything in this block is invented to show the feature. Shown on the page with a Sample label. */
  samplePlayer: {
    name: 'Sample Player', num: '24', pos: 'Guard', ht: '6\'1', wt: '170', grad: 2028, school: 'Your High School', town: 'Your Town, ND', team: 'g16',
    gpa: '3.8', hand: 'Right',
    avgs: [['Summer 2026, ND Attack 16U', 21, 14.2, 4.1, 3.6, 1.9, '38%', '81%'], ['2025-26 high school', 24, 17.8, 5.0, 4.2, 2.4, '36%', '79%']],
    log: [['Summer Slam', 'Sioux Falls, SD', 4, 15.5], ['Summer Jam', 'Bloomington, MN', 4, 13.0], ['Summer Xplosion', 'Minnetonka, MN', 3, 14.7]],
    honors: ['All-Region', 'Academic All-State', 'Team captain']
  }
};
