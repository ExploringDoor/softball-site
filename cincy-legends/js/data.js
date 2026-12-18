/* Cincy Legends Baseball sample site: every club fact lives in this one file.
   Where each fact came from is listed in SOURCES.md. Nothing here is invented. */
window.LEGENDS = {
  club: {
    name: 'Cincy Legends Baseball',
    short: 'Legends',
    city: 'Cincinnati, Ohio',
    season: 2027,
    motto: 'Legends exist to last forever; but only by integrity, hustle, dedication, education and selflessness.',
    values: ['Integrity', 'Hustle', 'Dedication', 'Education', 'Selflessness'],
    email: 'kyle@cincylegendsbaseball.com',
    facebook: 'https://www.facebook.com/Cincy-Legends-Baseball-104967552319314',
    gear: 'https://sideline.bsnsports.com/schools/ohio/cincinnati/legends-baseball'
  },

  leaders: [
    { name: 'Kyle Chapman', role: 'President', email: 'kyle@cincylegendsbaseball.com', also: 'Head coach, 15U Chapman' },
    { name: 'Wes Milburn', role: 'Director of Player Development', email: 'smokepmp@yahoo.com', phone: '513-441-6889', also: 'Coach, 17U Haberthier' },
    { name: 'Danny Bell', role: 'Vice President' },
    { name: 'Jessica Buringrud', role: 'Treasurer' }
  ],

  trainers: { names: 'Ben and Julie', place: 'West Chester Fitness Club', url: 'https://www.westchesterfitnessclub.com/personal-training.html' },

  sponsors: ['State Farm', 'Akadema', 'Clean Eatz West Chester', 'Weisbrot Family Dentistry', 'Ulland Insurance', 'First In Last Out CPR'],

  /* The 12 teams on the club menu for 2027. "src" says where the roster came from. */
  teams: [
    { id: '9u-brisben', age: 9, name: '9U Brisben', level: 'Open',
      staff: [{ name: 'Matt Brisben', role: 'Head Coach' }],
      src: '', rosterNote: 'Roster posts here.' },
    { id: '10u-johnson', age: 10, name: '10U Johnson', level: 'Open',
      staff: [{ name: 'Rusty Johnson', role: 'Head Coach' }, { name: 'Aaron Tiplady', role: 'Assistant Coach' }, { name: 'Jeffrey Benhase', role: 'Assistant Coach' }],
      contact: { name: 'Coach Tiplady', email: 'tiplady.aaron@gmail.com' },
      src: 'K Sports 2027 team profile' },
    { id: '12u-kruthaupt', age: 12, name: '12U Kruthaupt', level: '',
      staff: [{ name: 'Coach Kruthaupt', role: 'Head Coach' }],
      src: '', rosterNote: 'Roster posts here.' },
    { id: '12u-franke', age: 12, name: '12U Franke', level: 'AA',
      staff: [{ name: 'Jon Franke', role: 'Head Coach' }, { name: 'Greg Sulesky', role: 'Assistant Coach' }],
      contact: { name: 'Coach Jon Franke', email: 'jfranke34@yahoo.com', phone: '513-702-3047' },
      src: 'K Sports 2027 team profile' },
    { id: '13u-kattelman', age: 13, name: '13U Kattelman', level: '',
      staff: [{ name: 'Jon Kattelman', role: 'Head Coach' }],
      contact: { name: 'Jon Kattelman', phone: '513-519-5633' },
      src: 'Club team page', partial: true, rosterNote: 'Three players are listed so far. The rest of the roster posts here.' },
    { id: '13u-blinn', age: 13, name: '13U Blinn', level: 'Open',
      staff: [{ name: 'Brian Blinn', role: 'Head Coach' }],
      src: 'Club team page', partial: true, rosterNote: 'Three players are listed so far. The rest of the roster posts here.' },
    { id: '14u-maus', age: 14, name: '14U Maus', level: '',
      staff: [{ name: 'Coach Maus', role: 'Head Coach' }],
      src: '', rosterNote: 'Roster posts here.' },
    { id: '14u-price', age: 14, name: '14U Price', level: 'AAA',
      staff: [{ name: 'Jay Price', role: 'Head Coach' }],
      src: '', rosterNote: 'Roster posts here.' },
    { id: '15u-chapman', age: 15, name: '15U Chapman', level: '',
      staff: [{ name: 'Kyle Chapman', role: 'Head Coach' }, { name: 'Josh Beason', role: 'Coach' }, { name: 'Charlie May', role: 'Coach' }],
      contact: { name: 'Kyle Chapman', email: 'kyle@cincylegendsbaseball.com' },
      src: 'Club team page' },
    { id: '15u-weisbrot', age: 15, name: '15U Weisbrot', level: '',
      staff: [{ name: 'Coach Weisbrot', role: 'Head Coach' }],
      contact: { name: 'Coach Weisbrot', email: 'JLWEISBROT@gmail.com' },
      src: 'Club team page' },
    { id: '16u-milburn-ortiz', age: 16, name: '16U Milburn/Ortiz', level: '',
      staff: [{ name: 'Coach Milburn', role: 'Coach' }, { name: 'Coach Ortiz', role: 'Coach' }],
      src: '', rosterNote: 'Roster posts here.' },
    { id: '17u-haberthier', age: 17, name: '17U Haberthier', level: '',
      staff: [{ name: 'Nate Haberthier', role: 'Coach' }, { name: 'Wes Milburn', role: 'Coach' }],
      contact: { name: 'Wes Milburn', email: 'smokepmp@yahoo.com', phone: '513-441-6889' },
      src: 'Club team page' }
  ],

  /* [team, number, name, positions, grad year or 0, has club photo 1/0] */
  players: [
    ['10u-johnson', '1', 'Jayce Kerr', 'OF', 2035, 0],
    ['10u-johnson', '2', 'Landon Vieira', 'RF', 2034, 0],
    ['10u-johnson', '3', 'Mason Hogan', 'RHP', 2035, 0],
    ['10u-johnson', '4', 'Eli Kramer', '1B', 2034, 0],
    ['10u-johnson', '5', 'Tanner Benhase', 'C', 2035, 0],
    ['10u-johnson', '7', 'Liam Hennessey', '3B', 2035, 0],
    ['10u-johnson', '9', 'Hayden Juncker', 'SS', 2035, 0],
    ['10u-johnson', '10', 'Elliot Tiplady', '1B', 2035, 0],
    ['10u-johnson', '11', 'Carson Gates', 'RHP', 2035, 0],
    ['10u-johnson', '12', 'Roman Johnson', '3B', 2035, 0],
    ['10u-johnson', '22', 'Cooper Johnson', '2B', 2035, 0],
    ['10u-johnson', '44', 'Luca Bentley', '1B', 2035, 0],

    ['12u-franke', '0', 'Shaughn Baker', 'LHP', 2032, 0],
    ['12u-franke', '1', 'Nix Humphrey', '', 0, 0],
    ['12u-franke', '4', 'Reid Howey', '2B', 2033, 0],
    ['12u-franke', '7', 'Isaiah Wyatt', '', 2033, 0],
    ['12u-franke', '9', 'Karter Smith', '2B', 2033, 0],
    ['12u-franke', '11', 'Connor Berry', 'LF', 2034, 0],
    ['12u-franke', '12', 'Dominic Saunders', 'C', 2034, 0],
    ['12u-franke', '15', 'Jack Weber', 'SS', 2034, 0],
    ['12u-franke', '17', 'Walker Geeding', 'C', 2033, 0],
    ['12u-franke', '18', 'Tyler Sulesky', 'LF', 0, 0],
    ['12u-franke', '19', 'Nathan Sulesky', 'C', 0, 0],
    ['12u-franke', '23', 'Carter Bell', 'C', 0, 0],
    ['12u-franke', '34', 'Luke Franke', '1B', 2033, 0],
    ['12u-franke', '77', 'Landon Liagre', '1B', 2033, 0],

    ['13u-kattelman', '3', 'Joey Hartman', '', 0, 1],
    ['13u-kattelman', '4', 'Eli Gabbard', '', 0, 1],
    ['13u-kattelman', '9', 'Carter Drost', '', 0, 1],

    ['13u-blinn', '1', 'Sawyer Lassen', '', 0, 1],
    ['13u-blinn', '3', 'Cooper Wood', '', 0, 1],
    ['13u-blinn', '5', 'Kellen Wietmarschen', '', 0, 1],

    ['15u-chapman', '1', 'Cameron Middleton', 'CF/SS', 0, 1],
    ['15u-chapman', '2', 'Kenny Davillier III', '', 0, 1],
    ['15u-chapman', '5', 'Gabe McDermitt', '', 0, 1],
    ['15u-chapman', '6', 'Drew Fallat', '', 0, 1],
    ['15u-chapman', '7', 'Drew Long', 'SS/OF/RHP', 0, 1],
    ['15u-chapman', '9', 'Nick Ostholthoff', '', 0, 1],
    ['15u-chapman', '10', 'Glenn Wilson', '', 0, 1],
    ['15u-chapman', '11', 'Zach Beason', '', 0, 0],
    ['15u-chapman', '19', 'Camdem Sprow', '', 0, 1],
    ['15u-chapman', '22', 'Ian Bakhit', '', 0, 1],
    ['15u-chapman', '44', 'Christian Sander', '', 0, 1],
    ['15u-chapman', '54', 'Easton Chapman', '', 0, 1],
    ['15u-chapman', '77', 'Luke Thompson', '', 0, 1],

    ['15u-weisbrot', '3', 'Maddox Haire', '2B/3B', 0, 1],
    ['15u-weisbrot', '5', 'Evan Weisbrot', 'OF/INF/P', 0, 1],
    ['15u-weisbrot', '6', 'Colten Bartley', 'P/C/INF/OF', 0, 1],
    ['15u-weisbrot', '7', 'Brayden Schindler', '1B/OF/P', 0, 1],
    ['15u-weisbrot', '8', 'John Wolf', 'P/OF/3B', 0, 1],
    ['15u-weisbrot', '10', 'Matt Andolina', 'OF/2B/P', 0, 1],
    ['15u-weisbrot', '11', 'Evan McCaslin', 'INF/P', 0, 1],
    ['15u-weisbrot', '12', 'Kyler Flowers', 'C/INF/OF', 0, 1],
    ['15u-weisbrot', '16', 'Wyatt McMahon', 'C/OF', 0, 1],
    ['15u-weisbrot', '21', 'Benny Webb', 'OF/INF/P', 0, 1],
    ['15u-weisbrot', '25', 'Andrew Turner', 'SS/P/OF', 0, 1],
    ['15u-weisbrot', '43', 'Cade Tekulve', '1B/P/3B', 0, 1],

    ['17u-haberthier', '1', 'Isaac Bohman', 'OF', 2028, 1],
    ['17u-haberthier', '2', 'Corwin Wang', 'P/3B/OF', 0, 1],
    ['17u-haberthier', '3', 'Rylan Osterberger', '1B/LHP', 2028, 0],
    ['17u-haberthier', '6', 'Drew Baumann', 'P/INF', 0, 1],
    ['17u-haberthier', '7', 'Landon Scott', 'IF/P/C', 0, 1],
    ['17u-haberthier', '9', 'Connor Phillips', 'P/IF', 2028, 1],
    ['17u-haberthier', '10', 'Brody Jeffries', 'OF/2B', 2028, 1],
    ['17u-haberthier', '13', 'Jake Ryan', 'C/OF', 2028, 1],
    ['17u-haberthier', '14', 'Wyatt Lassen', 'C/OF/P/3B', 2028, 0],
    ['17u-haberthier', '15', 'Logan Kenner', 'RHP/3B/OF', 0, 1],
    ['17u-haberthier', '17', 'William Albrecht', 'P', 0, 0],
    ['17u-haberthier', '19', 'Chace Blanton', 'OF/P', 2028, 1],
    ['17u-haberthier', '23', 'Bryce Grubenhoff', 'RHP', 2028, 0],
    ['17u-haberthier', '27', 'Owen Hoch', 'IF/P/C', 2028, 1],
    ['17u-haberthier', '28', 'Alex Ward', '1B/P', 0, 1]
  ],

  /* 2027 events these teams are entered in, read from the public K Sports team lists. */
  events: [
    { name: 'Turfmania 2, All Turf', start: '2027-04-02', end: '2027-04-04', where: 'K Sports, Mason, OH', teams: ['9u-brisben', '10u-johnson', '12u-franke', '14u-price'] },
    { name: 'K Sports Spring League', start: '2027-04-05', end: '2027-06-30', where: 'Warren County Sports Park and Armco Park', note: 'League games on Tuesdays and Wednesdays, then a post season tournament.', teams: ['9u-brisben', '10u-johnson', '12u-franke', '13u-blinn'] },
    { name: 'USSSA Kings Spring Slugfest', start: '2027-04-09', end: '2027-04-11', where: 'K Sports, Mason, OH', teams: ['12u-franke'] },
    { name: 'Great American Championship', start: '2027-04-16', end: '2027-04-18', where: 'K Sports, Mason, OH', teams: ['10u-johnson'] },
    { name: 'Kings May Slugfest', start: '2027-04-30', end: '2027-05-02', where: 'K Sports, Mason, OH', teams: ['10u-johnson'] },
    { name: 'Kings Summer Slugfest, All Turf', start: '2027-06-04', end: '2027-06-06', where: 'K Sports, Mason, OH', teams: ['9u-brisben'] },
    { name: 'Kings Island Invitational', start: '2027-06-24', end: '2027-06-27', where: 'K Sports, Mason, OH', teams: ['9u-brisben', '10u-johnson'] }
  ],

  /* Last season, as the club posted it. This group played 2026 as a 14U team. */
  past: {
    '15u-chapman': { label: '2026 season, as the club posted it (played as 14U)', list: [
      ['April 10 to 12', 'PG Ohio Valley Spring Open', 'Heroes Sports Park, Cincinnati, OH'],
      ['April 17 to 19', 'PBR Ohio Showdown', 'Jennings Park, Columbus, OH'],
      ['April 24 to 26', 'PBR Southwest Ohio Open', 'Reds Youth Academy, Cincinnati, OH'],
      ['May 8 to 10', 'TBR Mothers Day Classic', 'Kendrick Family Ballpark, West Virginia University'],
      ['May 29 to 31', 'Hits for Heroes', 'Warren County Sports Park'],
      ['June 4 to 7', 'PG All Prospects World Series', 'University of Cincinnati'],
      ['June 19 to 23', 'Midwest Prospect League', 'Grand Park, Westfield, IN'],
      ['July 2 to 8', 'PBR National Championship', 'Emerson, GA'],
      ['July 8 to 12', 'TBR Elite World Series', 'Action Sports Center, Dayton, OH']
    ] }
  },

  /* How tryouts ran for the 2027 teams, from the club tryouts page. All of these dates have passed. */
  tryouts: {
    held: [
      { group: '10U', when: ['Monday, June 22, 2026, 6:00 pm', 'Wednesday, June 24, 2026, 6:00 pm'], where: ['Field 1, Kemper Sports Park, Sharonville', 'Field 2, Kemper Sports Park, Sharonville'], contact: 'Coach Tiplady', email: 'tiplady.aaron@gmail.com', extra: 'Private tryout on request.' },
      { group: '12U', when: ['Tuesday, June 30, 2026, 6:30 pm', 'Thursday, July 2, 2026, 6:00 pm'], where: ['Field 3, Kemper Sports Park, Sharonville', 'Field 2, Bechtold Park'], contact: 'Coach Jon Franke', email: 'jfranke34@yahoo.com', phone: '513-702-3047', extra: 'Be at the field 15 minutes early. Private workouts encouraged.' },
      { group: '15U Weisbrot', when: ['Wednesday, June 17, 2026, 6:00 to 8:00 pm', 'Thursday, June 25, 2026, 6:00 to 8:00 pm'], where: ['Kemper Sports Park, E. Kemper Rd., Sharonville, OH 45241', 'Triple Creek Park, 2700 Buell Rd., Cincinnati, OH 45251'], contact: 'Coach Weisbrot', email: 'JLWEISBROT@gmail.com' }
    ],
    priv: [
      { group: '13U Kattelman', text: 'Private workouts by request.', contact: 'Jon Kattelman', phone: '513-519-5633' },
      { group: '14U National', text: 'Private tryouts for the 2027 season.', phone: '513-225-3060' }
    ]
  },

  /* College commitments as the club lists them (name, class year, college). */
  commits: [
    ['Vince Laugle', 2026, 'Earlham College'], ['Payton Plizga', 2026, 'University of Dubuque'], ['Luke Heckert', 2026, 'Arizona Western CC'],
    ['Tyler Groff', 2026, 'Capital University'], ['Dax Redman', 2026, 'Arizona Western CC'], ['Jack Ujvagi', 2026, 'Capital University'],
    ['Jim Liebel', 2026, 'University of Chicago'], ['Jack Phillabaum', 2026, 'Rose-Hulman'], ['Elliot Davis', 2026, 'Thomas More University'],
    ['Zach Wiener', 2026, 'Wittenberg University'], ['Aidan Henger', 2026, 'Spalding University'], ['Carson Sergent', 2026, 'Wittenberg University'],
    ['Carson Niehaus', 2026, 'Mount Union University'], ['Gavin Miller', 2026, 'Wittenberg University'], ['Kane Stephey', 2026, 'Walters State CC'],
    ['Conner Cuozzo', 2026, 'Kent State'], ['Aaron Thomas', 2026, 'Morehead State'], ['Shawn Sullivan', 2026, 'University of Tennessee'],
    ['Aidan Sullivan', 2026, 'University of Charleston'], ['Landon Thiel', 2026, 'Ohio State University'], ['Matthew Mansbery', 2026, 'University of Michigan'],
    ['Manny Camacho', 2026, 'Kent State'], ['Nathan Bryant', 2026, 'Ohio State University'], ['Ben Hanley', 2026, 'Kent State'],
    ['Chandler Taylor', 2026, 'University of Alabama'], ['Carson Lowe', 2026, 'Ohio Northern University'], ['Griffin Mueller', 2026, 'Mount St. Joseph University'],
    ['Isaac Vargo', 2026, 'Wittenberg University'], ['Josh Colaizzi', 2026, 'McHenry County College'], ['Liam Sander', 2026, 'Lincoln Trail College'],
    ['Sam Davies', 2026, 'Lincoln Trail College'], ['Brody Gilligan', 2026, 'Frontier Community College'], ['Brooks Treadway', 2026, 'Marietta College'],
    ['Josh Davis', 2026, 'Southwest Tennessee CC'], ['Owen Mikin', 2026, 'Eastern Michigan'], ['Mason Springs', 2026, 'Mineral Area College'],
    ['Beau Chaney', 2026, 'Wabash Valley College'], ['Zaden Ranson', 2026, 'Emory University'],
    ['Brody Hoke', 2027, 'Ball State'], ['Carlos Desantos', 2027, 'University of Toledo'], ['Jackson Schilling', 2027, 'Ohio State University'],
    ['Noah Milburn', 2027, 'Ohio State University'], ['Koby Dues', 2027, 'Ohio State University'], ['Landon Vennetelli', 2027, 'Central Michigan'],
    ['Liam McGeady', 2027, 'Mercer University'], ['Joey Albert', 2027, 'Lincoln Memorial University'], ['Ricky Maschinot', 2027, 'Lincoln Trail College'],
    ['Liam Nolte', 2027, 'Thomas More University'], ['Wade Riggs', 2027, 'Lincoln Memorial University'], ['Ty Loveless', 2027, 'Wittenberg University'],
    ['Dylan Hyams', 2027, 'Lincoln Trail College'], ['Jud Layman', 2027, 'Thomas More University']
  ],

  showcases: [
    { event: 'PBR Future Games', year: '2025', players: [['Noah Milburn', 2027, 'Ohio State'], ['Koby Dues', 2027, 'Ohio State'], ['Jackson Schilling', 2027, 'Ohio State'], ['Liam McGeady', 2027, 'Mercer']] },
    { event: 'PBR Future Games', year: '2024', players: [['Conner Cuozzo', 2026, 'Kent State'], ['Mason Springs', 2026, 'Mineral Area College'], ['Owen Mikin', 2026, 'Eastern Michigan'], ['Matt Mansbery', 2026, 'Michigan'], ['Landon Thiel', 2026, 'Ohio State'], ['Chandler Taylor', 2026, 'Alabama']] },
    { event: 'PG National Showcase', year: '', players: [['Shawn Sullivan', 0, 'University of Tennessee'], ['Noah Milburn', 2027, 'Ohio State'], ['Jackson Schilling', 2027, 'Ohio State']] }
  ],

  /* Circuits that appear on the schedules the club has posted. */
  circuits: ['Perfect Game', 'Prep Baseball Report', 'USSSA', 'TBR', 'K Sports', 'Midwest Prospect League'],

  camp: {
    name: 'Winter Camp',
    last: 'Saturday, December 12, 2026, noon to 4:00 pm',
    facts: ['Noon to 4:00 pm, one afternoon', '$100 per camper in 2026', 'Limited to 40 campers', 'Youth ages only, no high school players', 'A parent or guardian completes a waiver before camp'],
    next: 'The next camp date posts here.'
  },

  photos: [
    { src: 'img/photos/team-9u-2025.jpg', cap: 'Legends 9U team photo, spring 2025', w: 1400, h: 1050 },
    { src: 'img/photos/camp-2022-group.jpg', cap: '2022 Legends Baseball Youth Camp', w: 1400, h: 1050 },
    { src: 'img/photos/camp-2022-drills.jpg', cap: '2022 Legends Baseball Youth Camp', w: 1050, h: 1400 },
    { src: 'img/photos/camp-2022-turf.jpg', cap: '2022 Legends Baseball Youth Camp', w: 1050, h: 1400 },
    { src: 'img/photos/camp-2022-cage.jpg', cap: '2022 Legends Baseball Youth Camp', w: 1050, h: 1400 },
    { src: 'img/photos/redsfest-2022-1.jpg', cap: 'Redsfest 2022, Duke Energy Convention Center', w: 640, h: 480 },
    { src: 'img/photos/redsfest-2022-2.jpg', cap: 'Redsfest 2022, Duke Energy Convention Center', w: 480, h: 640 },
    { src: 'img/photos/redsfest-2022-3.jpg', cap: 'Redsfest 2022, Duke Energy Convention Center', w: 480, h: 640 }
  ]
};
