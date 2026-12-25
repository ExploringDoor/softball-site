/* Johnson Creek Yellow Jackets sample. Every block notes the page it was read from on Dec 24, 2026.
   CLUB = https://sites.google.com/view/yellowjacketfastpitch  FB = https://www.facebook.com/profile.php?id=100063637357232 */
window.YJ = {
  club: {
    name: 'Johnson Creek Yellow Jackets',
    email: 'JCYellowJackets2015@gmail.com',              // CLUB/home banner
    phone: '920-988-8401',                               // CLUB/contact-us, beside Brian Statz, President
    facebook: 'https://www.facebook.com/profile.php?id=100063637357232', // CLUB/home social links
    athletes: 147                                        // CLUB/home and CLUB/about-us
  },

  /* Team list and coaches: CLUB/2026-teams (twelve softball teams), CLUB/2026-teams/11u-gabower-baseball (baseball).
     CLUB/25-26-yellow-jacket-teams lists the same thirteen (it has Jordan Winkleman and Nora Statz with 18U that year; the 2026 page is used here). */
  teams: [
    { id: '8u-tonies', age: '8U', name: 'Tonies', sport: 'softball', coaches: ['Andy Tonies', 'Craig Miller'], photo: '8u-tonies',
      cap: '8U Tonies with their medals after second place at the Cyclone Clash, June 2026.' },
    { id: '8u-fredrick', age: '8U', name: 'Fredrick', sport: 'softball', coaches: ['Nick Fredrick', 'Paul Kleinsteiber'], photo: '8u-fredrick', cap: '8U Fredrick team poster, 2026.' },
    { id: '10u-delmore', age: '10U', name: 'Delmore', sport: 'softball', coaches: ['David Delmore', 'Koi Lathrop', 'Michelle Cook'], photo: '10u-delmore', cap: '10U Delmore team poster, 2026.' },
    { id: '11u-gabower', age: '11U', name: 'Gabower', sport: 'baseball', coaches: ['Nathan Gabower', 'Owen Schmidt', 'Jason Fry'], photo: '11u-gabower', photo2: '11u-gabower-2',
      cap: 'Our first baseball team, spring 2026.', cap2: '11U in the gold pinstripes, with their coaches.' },
    { id: '12u-guerra', age: '12U', name: 'Guerra', sport: 'softball', coaches: ['Jason Guerra', 'Melissa Lathrop'], photo: '12u-guerra', cap: '12U Guerra team poster, 2026.',
      blurb: 'Eleven players from across Jefferson County and nearby towns. Coach Guerra builds the team on strong fielding, consistent pitching and confident hitting.' }, // CLUB/2026-teams/12u-guerra
    { id: '12u-jaeger', age: '12U', name: 'Jaeger', sport: 'softball', coaches: ['Brady Jaeger', 'Jason Stamper', 'Kevin Dunneisen'], photo: '12u-jaeger', cap: 'Jaeger 12U at Bluetop Field, June 2026.' },
    { id: '14u-krumpen', age: '14U', name: 'Krumpen', sport: 'softball', coaches: ['Tom Krumpen', 'Ryan Kuhl'], photo: '14u-krumpen', photo2: '14u-krumpen-2', cap: '14U Krumpen, 2025 to 2026 season.', cap2: '14U Krumpen team poster, 2026.' },
    { id: '14u-tolfa', age: '14U', name: 'Tolfa', sport: 'softball', coaches: ['Jodi Tolfa', 'Curtis Loontjer', 'Luke Burnaman'], place: ['photos/yard-wide', 'The turf at The Yard, our indoor place in Helenville.'] },
    { id: '16u-ryan', age: '16U', name: 'Ryan', sport: 'softball', coaches: ['Kevin Ryan', 'Mickayla Armatoski'], photo: '16u-ryan', cap: '16U Ryan team poster.' },
    { id: '16u-statz', age: '16U', name: 'Statz', sport: 'softball', coaches: ['Brian Statz', 'Nora Statz', 'Chad Gauerke'], photo: '16u-statz', cap: 'From the 16U Statz archive: medals in Peoria at the Ball Drop Bash, December 2023.' },
    { id: '16u-schumacher', age: '16U', name: 'Schumacher', sport: 'softball', coaches: ['Dan Schumacher', 'Rob Harms'], place: ['photos/concord', 'Concord Field, our home field since 2015.'] },
    { id: '16u-killebrew', age: '16U', name: 'Killebrew', sport: 'softball', coaches: ['Shawn Killebrew', 'Jake Nicholson', 'Dave Blakley'], place: ['photos/yard-cage', 'One of the two hitting tunnels at The Yard in Helenville.'] },
    { id: '18u-statz', age: '18U', name: 'Statz', sport: 'softball', coaches: ['Brian Statz', 'Nora Statz'], rnote: 'Our 18U Winkleman roster, 2025 to 2026.' }
  ],

  /* Rosters, 8U to 14U: first name and last initial only. Read from each team's own page under CLUB/2026-teams/ */
  young: {
    '8u-fredrick': [['Olivia', 1], ['Maisie', 5], ['Elliotte', 6], ['Jackie', 9], ['Riley', 11], ['Ainsley', 16], ['Brynn', 18], ['Raegan', 19], ['Emery', 21], ['Jade', 23], ['Avery', 26], ['Audrey', 42]],
    '10u-delmore': [['Katelyn', 7, 'SS, OF'], ['Lorelai', 11, 'P, 1B'], ['Reese', 12, 'P, 1B'], ['McKayla', 13, 'OF'], ['Sasha', 16, 'OF'], ['Addison', 17, 'C, 3B'], ['Josie', 19, 'C, 3B'], ['Aspen', 22, '2B'], ['Olivia', 99, 'OF, 2B']],
    '11u-gabower': [['Zeb R.', '00', 'SS, P, LF'], ['Nolan W.', '06', '1B, P, OF'], ['Leo L.', 11, 'LF, 2B, CF'], ['Dawson N.', 13, '3B, 2B, OF'], ['Jaxson G.', 14, '1B, P, 3B'], ['Hugh F.', 22, 'OF, C, P'], ['Hudson G.', 23, 'P, SS, C'], ['Silas G.', 29, '2B, P, OF'], ['Joey S.', 42, 'RF, 2B, LF'], ['Jack S.', 78, '3B, P, OF'], ['Leland S.', 99, 'C, P, OF']],
    '12u-guerra': [['Emma C.', '00', '2B'], ['Aubree C.', 4, 'OF, 2B, P'], ['Kenzie J.', 5, '3B, 1B, P'], ['Hadley L.', 6, 'P, CF, IF'], ['Aubree B.', 7, 'OF'], ['Brinley K.', 9, 'C, OF, 1B'], ['Emmie K.', 13, 'SS'], ['Tyrah B.', 14, 'C, 1B, OF'], ['Arianna H.', 21, 'OF'], ['Liliana M.', 45, '3B'], ['Elena D.', 88, 'OF']],
    '14u-krumpen': [['Keira S.', 1, '3B, C, SS'], ['Dezi K.', 2, 'SS, 2B, P'], ['Evie H.', 4, 'P, 1B, OF'], ['Morgan W.', 6, 'OF, 3B'], ['Braelyn G.', 10, 'P, SS'], ['Hadley P.', 12, '2B, SS'], ['Elaina K.', 13, '1B, P'], ['Saranda W.', 18, 'C, 3B'], ['Ellorie H.', 29, 'OF'], ['Lexi T.', 32, 'OF, 2B'], ['Brynlee S.', 33, 'OF, SS'], ['Aurora M.', 34, 'P, 1B, OF'], ['Bella H.', 42, '3B, 1B']]
  },

  /* High school rosters, names as the club prints them: CLUB/2026-teams/16u-ryan, /16u-statz, /18u-winkleman.
     Photo only where the number on the uniform matches the number printed beside that player. */
  players: [
    { id: 'kaylee-stortz', n: '00', name: 'Kaylee Stortz', pos: 'P, 1B, 3B', y: 2027, town: 'Jefferson', hs: 'Jefferson', t: ['16u-ryan'], img: 'ryan-00' },
    { id: 'ava-ryan', n: '1', name: 'Ava Ryan', pos: 'C, 2B, OF', y: 2027, town: 'Johnson Creek', hs: 'Johnson Creek', t: ['16u-ryan'], img: 'ryan-1' },
    { id: 'jenna-keller', n: '7', name: 'Jenna Keller', pos: 'P, 1B, OF', y: 2027, town: 'Waukesha', hs: 'Kettle Moraine', t: ['16u-ryan'], img: 'ryan-7' },
    { id: 'hazel-woods', n: '8', name: 'Hazel Woods', pos: 'P, SS, OF', y: 2027, town: 'Oconomowoc', hs: 'Verona', t: ['16u-ryan'], img: 'ryan-8' },
    { id: 'sarah-johns', n: '11', name: 'Sarah Johns', pos: '2B, OF', y: 2027, town: 'Watertown', hs: 'Watertown', t: ['16u-ryan'], img: 'ryan-11' },
    { id: 'lauren-nadboralski', n: '13', name: 'Lauren Nadboralski', pos: '2B, OF', y: 2027, town: 'Johnson Creek', hs: 'Johnson Creek', t: ['16u-ryan'], img: 'ryan-13' },
    { id: 'kylie-grebe', n: '14', name: 'Kylie Grebe', pos: 'OF, 3B, SS', y: 2027, town: 'Oconomowoc', hs: 'Oconomowoc', t: ['16u-ryan'], img: 'ryan-14' },
    { id: 'brianna-neubert', n: '77', name: 'Brianna Neubert', pos: 'P, 2B, OF', y: 2027, town: 'Oconomowoc', hs: 'Oconomowoc', t: ['16u-ryan'], img: 'ryan-77' },
    { id: 'kimmy-roidt', n: '10', name: 'Kimmy Roidt', pos: 'C, 1B, 3B', y: 2027, town: 'Cambridge', hs: 'Cambridge', t: ['18u-statz'] },
    { id: 'evelyn-van-den-einde', n: '24', name: 'Evelyn Van Den Einde', pos: 'C, SS, OF', y: 2028, town: 'Cambridge', hs: 'Cambridge', t: ['16u-ryan'], img: 'ryan-24' },
    { id: 'macy-carrico', n: '00', name: 'Macy Carrico', pos: 'OF', y: 2028, town: 'Oconomowoc', hs: 'Oconomowoc', t: ['16u-statz'], img: 'statz-00' },
    { id: 'sophie-morris', n: '1', name: 'Sophie Morris', pos: 'OF', y: 2028, town: 'Johnson Creek', hs: 'Johnson Creek', t: ['16u-statz'], img: 'statz-1' },
    { id: 'charlee-gauerke', n: '3', name: 'Charlee Gauerke', pos: '2B, 3B, OF', y: 2028, town: 'Waunakee', hs: 'Waunakee', t: ['16u-statz', '18u-statz'], img: 'statz-3' },
    { id: 'kaitlyn-yingling', n: '8', name: 'Kaitlyn Yingling', pos: 'P, SS, UTL', y: 2028, town: 'Cross Plains', hs: 'Middleton', t: ['16u-statz', '18u-statz'], img: 'statz-8' },
    { id: 'amelia-roehl', n: '10', name: 'Amelia Roehl', pos: 'IF, C', y: 2028, town: 'Jefferson', hs: 'Fort Atkinson', t: ['16u-statz'], img: 'statz-10' },
    { id: 'elly-mitchell', n: '11', name: 'Elly Mitchell', pos: 'OF, UTL', y: 2028, town: 'Oconomowoc', hs: 'Oconomowoc', t: ['16u-statz', '18u-statz'], img: 'statz-11' },
    { id: 'sariah-witterholt', n: '18', name: 'Sariah Witterholt', pos: 'OF, 3B', y: 2028, town: 'Johnson Creek', hs: 'Johnson Creek', t: ['16u-statz', '18u-statz'], img: 'statz-18' },
    { id: 'taylor-nack', n: '23', name: 'Taylor Nack', pos: '3B, C', y: 2028, town: 'Fall River', hs: 'Columbus', t: ['16u-statz', '18u-statz'], img: 'statz-23' },
    { id: 'abigial-tanner', n: '24', name: 'Abigial Tanner', pos: '1B, 3B, C', y: 2028, town: 'Whitewater', hs: 'Milton', t: ['16u-statz', '18u-statz'], img: 'statz-24' },
    { id: 'natalie-kelleher', n: '30', name: 'Natalie Kelleher', pos: '1B, 3B, C', y: 2028, town: 'Whitewater', hs: 'Fort Atkinson', t: ['16u-statz', '18u-statz'], img: 'statz-30' },
    { id: 'liz-lapp', n: '33', name: 'Liz Lapp', pos: 'OF, 2B, P', y: 2028, town: 'Johnson Creek', hs: 'Johnson Creek', t: ['16u-statz'], img: 'statz-33' },
    { id: 'ella-baber', n: '65', name: 'Ella Baber', pos: 'P, 1B', y: 2028, town: 'Mount Horeb', hs: 'Mount Horeb', t: ['16u-statz', '18u-statz'], img: 'statz-65' },
    { id: 'attigun-benz', n: '4', name: 'Attigun Benz', pos: 'C, 1B, 3B', y: 2029, town: 'Watertown', hs: 'Johnson Creek', t: ['16u-statz'] },
    { id: 'adalyn-statz', n: '5', name: 'Adalyn Statz', pos: 'P, IF', y: 2029, town: 'Helenville', hs: 'Lakeside Lutheran', t: ['16u-statz'], img: 'statz-5' },
    { id: 'grace-timmerman', n: '12', name: 'Grace Timmerman', pos: 'P, OF, 2B', y: 2029, town: 'Verona', hs: 'Verona', t: ['16u-statz'], img: 'statz-12' },
    { id: 'habor-brietzman', n: '96', name: 'Habor Brietzman', pos: '1B, 3B', y: 2029, town: 'Oconomowoc', t: ['16u-statz'], img: 'statz-96', hold: 1 }, // the club page prints class of 2029 beside a middle school, so she is on the team roster but not on the college coaches board
    /* Class of 2026: on the 2025 to 2026 rosters, not on the recruiting board */
    { id: 'maggie-pyka', n: '3', name: 'Maggie Pyka', pos: 'C, 2B, OF', y: 2026, town: 'Watertown', hs: 'Oconomowoc', t: ['16u-ryan'], img: 'ryan-3', grad: 1 },
    { id: 'chayse-pennekamp', n: '9', name: 'Chayse Pennekamp', pos: '3B, P, OF', y: 2026, town: 'Deerfield', hs: 'Marshall', t: ['16u-ryan'], img: 'ryan-9', grad: 1 },
    { id: 'ellie-hellpap', n: '33', name: 'Ellie Hellpap', pos: 'P, 3B, 1B', y: 2026, town: 'Marshall', hs: 'Columbus', t: ['16u-ryan'], img: 'ryan-33', grad: 1 },
    { id: 'sophia-rocha', n: '03', name: 'Sophia Rocha', pos: 'IF, OF, UTL', y: 2026, town: 'Madison', hs: 'Madison Memorial', t: ['18u-statz'], grad: 1 },
    { id: 'emily-kleinheinz', n: '13', name: 'Emily Kleinheinz', pos: '1B, 3B', y: 2026, town: 'Janesville', hs: 'Janesville Craig', t: ['18u-statz'], grad: 1 }
  ],

  /* Wisconsin home towns printed on the club's eight posted rosters, counted once per player. One 10U player is listed from outside Wisconsin and is not on the map.
     [name, lat, lon, {team id: count}]. Coordinates: US Census Gazetteer 2023, place centers. Minors under 16U are only ever a count here. */
  towns: [
    ['Cambridge', 43.0066, -89.0214, { '16u-ryan': 1, '18u-statz': 1 }],
    ['Cottage Grove', 43.0922, -89.2053, { '14u-krumpen': 2 }],
    ['Cross Plains', 43.115, -89.6471, { '16u-statz': 1 }],
    ['Deerfield', 43.0492, -89.0762, { '12u-guerra': 1, '14u-krumpen': 1, '16u-ryan': 1 }],
    ['DeForest', 43.2273, -89.3457, { '14u-krumpen': 1 }],
    ['Dousman', 43.0094, -88.4756, { '11u-gabower': 1 }],
    ['Edgerton', 42.8389, -89.0696, { '8u-fredrick': 1, '12u-guerra': 1 }],
    ['Fall River', 43.3859, -89.0455, { '16u-statz': 1 }],
    ['Fort Atkinson', 42.924, -88.8455, { '8u-fredrick': 2, '10u-delmore': 1, '11u-gabower': 1 }],
    ['Hebron', 42.9188, -88.6895, { '12u-guerra': 1 }],
    ['Helenville', 43.0165, -88.6999, { '16u-statz': 1 }],
    ['Ixonia', 43.1372, -88.5963, { '11u-gabower': 4 }],
    ['Janesville', 42.6847, -89.0132, { '18u-statz': 1 }],
    ['Jefferson', 43.004, -88.8085, { '8u-fredrick': 2, '10u-delmore': 1, '11u-gabower': 1, '12u-guerra': 3, '14u-krumpen': 1, '16u-ryan': 1, '16u-statz': 1 }],
    ['Johnson Creek', 43.0791, -88.7711, { '8u-fredrick': 1, '10u-delmore': 2, '12u-guerra': 1, '14u-krumpen': 2, '16u-ryan': 2, '16u-statz': 3 }],
    ['Lake Mills', 43.0776, -88.9064, { '8u-fredrick': 4, '10u-delmore': 1, '12u-guerra': 1, '14u-krumpen': 2 }],
    ['Lodi', 43.3155, -89.5399, { '10u-delmore': 1, '14u-krumpen': 1 }],
    ['Madison', 43.0878, -89.4299, { '18u-statz': 1 }],
    ['Marshall', 43.1705, -89.0626, { '16u-ryan': 1 }],
    ['Milton', 42.7747, -88.94, { '8u-fredrick': 1, '14u-krumpen': 1 }],
    ['Mount Horeb', 43.006, -89.7315, { '16u-statz': 1 }],
    ['Nashotah', 43.0888, -88.408, { '11u-gabower': 1 }],
    ['Oconomowoc', 43.1004, -88.4927, { '10u-delmore': 1, '11u-gabower': 2, '16u-ryan': 3, '16u-statz': 3 }],
    ['Sun Prairie', 43.1826, -89.2378, { '14u-krumpen': 1 }],
    ['Verona', 42.9901, -89.5389, { '16u-statz': 1 }],
    ['Watertown', 43.1894, -88.7289, { '10u-delmore': 1, '11u-gabower': 1, '12u-guerra': 2, '16u-ryan': 2, '16u-statz': 1 }],
    ['Waukesha', 43.0091, -88.2451, { '16u-ryan': 1 }],
    ['Waunakee', 43.1829, -89.4453, { '16u-statz': 1 }],
    ['Whitewater', 42.8374, -88.7343, { '16u-statz': 2 }],
    ['Windsor', 43.2457, -89.2815, { '12u-guerra': 1, '14u-krumpen': 1 }]
  ],
  places: { // where the club practices and plays: CLUB/facilities, FB Spring Sting posts
    creek: { label: 'Centennial Park', town: 'Johnson Creek', at: [43.0791, -88.7711] },
    yard: { label: 'The Yard', town: 'Helenville', at: [43.0165, -88.6999] },
    concord: { label: 'Concord Field', town: 'Concord', at: [43.0694, -88.5986] }
  },

  /* Tournament stops as each team posted them. Miles are straight line from Johnson Creek (Census place centers). */
  trips: {
    '8u-fredrick': [ // CLUB/2026-teams/8u-fredrick schedule graphic
      ['May 15 to 17', 'Spring Sting', 'Johnson Creek', 0], ['May 29 to 31', 'Swing Into Summer', 'East Troy', 28], ['June 12 to 14', 'Cyclone Clash', 'Janesville', 30], ['June 19 to 21', 'Bring On the Magic', 'New Berlin', 33],
      ['June 25 to 28', 'State Tournament', 'Plover', 103], ['July 11 to 12', 'End of Summer Blast', 'West Allis', 38], ['July 20', 'Nightmares game', 'Madison', 33], ['July 31 to Aug 2', 'Windmill EOY', 'Watertown', 8]],
    '10u-delmore': [ // CLUB/2026-teams/10u-delmore schedule graphic
      ['April 19', 'JCYJ 10U Round Robin', 'Johnson Creek', 0], ['April 24 to 26', 'Verona Spring Swing', 'Verona', 39], ['May 2 to 3', "Uncle Charlie's Softball Wars", 'Slinger', 31], ['May 15 to 17', 'Spring Sting', 'Johnson Creek', 0], ['May 22 to 24', "School's Out For Summer", 'Roscoe, IL', 47],
      ['May 29 to 31', 'Swing Into Summer', 'East Troy', 28], ['June 12 to 14', 'Dingers for Dads', 'Campbellsport', 43], ['June 19 to 21', 'Diamond in the Bluff Classic', 'Baraboo', 56], ['June 25 to 28', 'NAFA Wisconsin State', 'Plover', 103], ['July 16 to 19', "Uncle Charlie's Northern Championship", 'Green Bay', 107]],
    '11u-gabower': [ // CLUB/2026-teams/11u-gabower-baseball schedule graphic
      ['April 11 to 12', 'WSC Spring Classic', 'Slinger', 31], ['May 1 to 3', 'Launch It in the Lake', 'Lake Geneva', 38], ['June 12 to 14', 'Summertime Showdown', 'Madison', 33], ['June 20', 'Jackets Round Robin', 'Johnson Creek', 0], ['July 17 to 19', 'Off the Wall Weekend', 'Oconomowoc', 14]],
    '12u-guerra': [ // CLUB/2026-teams/12u-guerra/tournament-schedule graphic (Slinger is printed with no date); Oct result FB post Oct 5 2026
      ['April 18', 'Guerra Round Robin', 'Johnson Creek', 0], ['April 24 to 26', 'Spring Swing', 'Verona', 39], ['May 8 to 10', 'Spring Sting', 'Johnson Creek', 0], ['May 22 to 24', "School's Out For Summer", 'Roscoe, IL', 47], ['May 29 to 31', 'Swing Into Summer', 'East Troy', 28],
      ['June 12 to 14', 'Dingers for Dads', 'Campbellsport', 43], ['June 25 to 28', 'NAFA Wisconsin State', 'Plover', 103], ['July 16 to 19', "Uncle Charlie's Northern Championship", 'Green Bay', 107], ['', "Uncle Charlie's Softball War", 'Slinger', 31], ['Oct 3 to 4', 'Field of Dreams', 'Dyersville, IA', 126, 'Champions']],
    '14u-krumpen': [ // CLUB/2026-teams/14u-krumpen Summer 2026 graphic (records and finishes printed on it)
      ['April 18 to 19', 'LP4U Spring Fling', 'St. Charles, IL', 83], ['May 8 to 10', 'Jackets Spring Sting', 'Johnson Creek', 0, '2nd place, 4-2'], ['May 23 to 25', 'GTS Memorial Day Madness', 'Elkhorn', 31, 'Quarterfinals, 3-2'], ['June 5 to 7', 'Spiderz Invite', 'Slinger', 31, '2-2'], ['June 12 to 15', 'UC All American Showcase', 'Fond du Lac', 51, 'Quarterfinals, 5-2'],
      ['June 25 to 28', 'NAFA State', 'Plover', 103, '4th of 35, 5-3'], ['July 9 to 12', 'IL State Championship', 'Peoria, IL', 167, '4th of 16, 5-3'], ['July 16 to 19', 'UC Northern Championship', 'Green Bay', 107], ['July 30 to Aug 2', 'War on the Shore', 'Manitowoc', 89, '3rd of 21, 4-2']],
    '16u-statz': [ // CLUB/2026-teams/16u-statz summer graphic
      ['June 6 to 8', 'Cowgirl Classic', 'Mauston', 82], ['June 12 to 14', 'Badgerland Showcase', 'Watertown', 8], ['June 19 to 21', 'Spring Sting', 'Johnson Creek', 0], ['June 25 to 28', 'Wisconsin NAFA State', 'Plover', 103], ['July 3 to 5', 'IL Summer Showcase', 'Loves Park, IL', 53],
      ['July 10 to 11', 'Midwest Madness Showcase', 'Milwaukee', 41], ['July 17 to 19', 'Northern Championship', 'Green Bay', 107], ['July 21 to 25', 'USSSA Midwest Nationals', 'Peoria, IL', 167]]
  },

  /* Highlights. Losing records are left out and the page says so. */
  results: [
    { when: 'October 3 to 4, 2026', team: '12u-guerra', place: '1st', what: 'Field of Dreams, Dyersville, Iowa', more: 'Undefeated. They gave up four runs all weekend.' },            // FB Oct 5 2026
    { when: 'August 2, 2026', team: '14u-krumpen', place: '3rd', what: 'War on the Shore, Manitowoc', more: 'Third of 21 teams, 4-2 on the weekend.' },                        // CLUB krumpen graphic
    { when: 'June 28, 2026', team: '12u-jaeger', place: '3rd', what: 'NAFA Wisconsin State, Plover', more: 'Home from the state tournament with a plaque.', img: 'photos/state-third' }, // FB June 28 2026, plaque
    { when: 'June 28, 2026', team: '14u-krumpen', place: '4th', what: 'NAFA State, Plover', more: 'Fourth of 35 teams, 5-3.' },                                                // CLUB krumpen graphic
    { when: 'June 15, 2026', team: '10u-delmore', label: '10U softball', place: '5', what: 'Five championship wins in a row', more: 'And seven straight trips to the title game.' }, // FB club graphic June 15 2026, 10U team not named
    { when: 'June 14, 2026', team: '8u-tonies', place: '2nd', what: 'Cyclone Clash, Janesville', more: 'Medals all around for the 8U Tonies.', img: 'teams/8u-tonies' }        // FB June 14 2026
  ],
  winter: [ // CLUB/2026-teams/16u-statz, fall and winter 2025 to 2026, weekends at .500 or better
    ['Janesville Fall Classic', 'Janesville', '4-1-1'], ['Northwoods Rumble', 'Rhinelander', '3-2'], ['Fall Frenzy', 'New Berlin', '3-0'], ['New Years Bash', 'New Berlin', '3-0'], ['Arctic Bash', 'New Berlin', '2-1'], ['Sweet Hearts Classic', 'New Berlin', '2-1']
  ],
  past: [
    { season: '2021 to 2022', team: '12U Gold', rec: '54-9', img: 'photos/gold-2022-plaque', // CLUB/archived-photos schedule graphic
      wins: ['1st, Opening Day, St. Louis', '1st, Grand Slam, Beloit', '1st, Cowgirl Classic, Mauston', '1st, Gem City Classic, Baraboo', '3rd, State B, Plover', '3rd, Crazy from the Heat, Two Rivers'] },
    { season: '2022 to 2023', team: '12U Gold', rec: '43-5', img: 'photos/dome-plaque', // CLUB/2026-teams/16u-statz archives
      wins: ['1st, Plover Fall Tourney (6-0)', '1st, Snowball Bash, Wisconsin Dells (4-0)', '1st, May NAFA Qualifier, Janesville (6-0)', 'Undefeated at the Spring Sting, Easter Bash and IL Summer Kickoff'] },
    { season: '2023 to 2024', team: '14U', img: 'photos/slugger', // CLUB/2026-teams/16u-statz archives
      wins: ['2nd, Ball Drop Bash, Peoria', '2nd, Dells USA ES Qualifier, Mauston', '3-0 at the CTW Skeleton Classic, Lake Geneva'] }
  ],

  /* Spring Sting 2027: FB event posts read Dec 24 2026 */
  sting: {
    where: 'Centennial Park, Johnson Creek',
    weekends: [
      { id: 'w1', date: 'May 8 and 9', year: 2027, sport: 'Softball', ages: [['12U', 550], ['14U', 550]] },
      { id: 'w2', date: 'May 15 and 16', year: 2027, sport: 'Softball', ages: [['8U', 450], ['10U', 550]] },
      { id: 'w3', date: 'June 19 and 20', year: 2027, sport: 'Baseball, C level', ages: [['10U', 550], ['11U', 550], ['12U', 550]] }
    ]
  },

  /* CLUB/contact-us, board list. Personal emails on that page are left off here on purpose. */
  board: [
    ['Brian Statz', 'President', 'Facilities. Coaches 16U Statz and 18U Statz.'], ['Brady Jaeger', 'Vice President', 'Facilities. Coaches Jaeger.'], ['Angie Lemke', 'Treasurer', ''],
    ['Jason Stamper', 'Board member', 'Spirit wear and tryouts. Coaches Jaeger.'], ['Mitch Fowler', 'Board member', 'Sponsorships and scholarships.'], ['Jen Statz', 'Team manager', 'Non voting board seat.']
  ],

  sponsors: { // CLUB/home, CLUB/2026-teams/11u-gabower-baseball, FB thank you posts
    corporate: [['Jarritos', 'jarritos'], ['Farmers & Merchants State Bank', 'farmers-merchants']],
    team: [['Carrico Aquatic Resources', 'carrico'], ['Wyffels Hybrids', 'wyffels'], ['2KRE8 Design and Photography', '2kre8'], ['Statz Farms', 'statz-farms'], ["Pernat's", 'pernats'], ['Dane Manufacturing', 'dane'], ['Wendt Financial Group', 'wendt'], ['Meg Cano-Schuman State Farm', 'state-farm'], ['Siesennop & Sullivan', 'siesennop'], ['Nicholson Mfg.', 'nicholson']]
  },

  photos: [ // club site galleries and FB page; no surnames readable, no single child
    ['photos/if-you-build-it', '14U Krumpen in pink under the If You Build It sign', '14U'], ['photos/softball-circle', 'Jaeger 12U and a lot of softballs at Bluetop Field, June 2026', '12U'], ['photos/pyramid', '14U Krumpen, medals on, pyramid built', '14U'], ['photos/jarritos', 'Medals and Jarritos, September 2026. Thank you to our sponsor.', '14U'],
    ['photos/helmets', 'Picture day, more or less', 'Archive'], ['photos/heart', '14U Krumpen made half a heart. The softballs did the rest.', '14U'], ['teams/11u-gabower-2', '11U baseball in the gold pinstripes, spring 2026', 'Baseball'], ['photos/state-third', 'Jaeger 12U, third at the NAFA Wisconsin State tournament, June 2026', '12U'],
    ['photos/bag-line', '14U Krumpen, bags packed', '14U'], ['photos/baseball-dugout', '11U baseball, dugout full', 'Baseball'], ['photos/fists', '14U Krumpen, all in', '14U'], ['teams/8u-tonies', '8U Tonies, second at the Cyclone Clash, June 2026', '8U'],
    ['photos/walk-off-friends', 'Between games', 'Archive'], ['photos/flags', 'Huddle at the Frozen Rope, Woodside Dome, Wisconsin Dells, 2024', 'Archive'], ['photos/gold-2022-plaque', '12U Gold, Cowgirl Classic champions, Mauston, June 2022', 'Archive'], ['photos/w-hands', '14U Krumpen, on Wisconsin', '14U'],
    ['photos/foul-line', '12U Gold on the foul line, 2021 to 2022', 'Archive'], ['photos/dome-plaque', 'Snowball Bash champions, Wisconsin Dells, February 2023', 'Archive'], ['photos/trophies', 'May Melee champions, Janesville, May 2023', 'Archive'],
    ['photos/gold-2022-v', '12U Gold, 2021 to 2022', 'Archive'], ['photos/big-field', 'Playing next to the dome, Peoria, Illinois', 'Archive'], ['photos/gold-medals', 'Plover Fall Tourney champions, September 2022', 'Archive'], ['teams/12u-jaeger', 'Jaeger 12U at Bluetop Field, June 2026', '12U']
  ],

  news: [ // FB posts and club graphics, dates as noted
    { d: 'October 5, 2026', h: '12U Guerra wins the Field of Dreams tournament', b: 'Coach Guerra\u2019s team went to Dyersville, Iowa, and came home champions. They went undefeated and allowed four runs all weekend.', img: 'teams/12u-guerra', cap: '12U Guerra team poster, 2026.', to: 'team.html?t=12u-guerra' },
    { d: 'September 27, 2026', h: 'Medals, and a round of Jarritos', b: 'A fall weekend ended with medals and a cold bottle from one of our corporate sponsors.', img: 'photos/jarritos', cap: 'Medals and Jarritos, September 2026.' },
    { d: 'August 2, 2026', h: '14U Krumpen third of 21 at War on the Shore', b: 'The last trip of the summer was to Manitowoc. 14U Krumpen went 4-2 and finished third. In June the team took fourth of 35 at NAFA State.', to: 'team.html?t=14u-krumpen', img: 'teams/14u-krumpen', cap: '14U Krumpen, 2025 to 2026 season.' },
    { d: 'June 28, 2026', h: 'Jaeger 12U takes third at state', b: 'Third place at the NAFA Wisconsin State Softball Tournament in Plover, with a plaque to prove it.', img: 'photos/state-third', cap: 'Jaeger 12U with their coaches and the third place plaque, June 2026.', to: 'team.html?t=12u-jaeger' },
    { d: 'June 15, 2026', h: '10U softball makes it five in a row', b: 'Five straight championship wins, in seven straight championship appearances.' },
    { d: 'June 14, 2026', h: '8U Tonies second at the Cyclone Clash', b: 'Second place medals in Janesville for the 8U Tonies.', img: 'teams/8u-tonies', cap: '8U Tonies with their medals, June 2026.', to: 'team.html?t=8u-tonies' },
    { d: 'May 5, 2026', h: 'First win for Jackets baseball', b: 'The 11U team got its first win at the Launch It in the Lake tournament in Lake Geneva.', img: 'teams/11u-gabower-2', cap: '11U baseball in the gold pinstripes, with their coaches.', to: 'team.html?t=11u-gabower' }
  ]
};
