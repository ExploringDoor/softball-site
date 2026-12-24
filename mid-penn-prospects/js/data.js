/* Mid Penn Prospects sample site content.
   REAL = taken from midpennprospects.com or the club's public Facebook page (source noted per block).
   SAMPLE = made up to show a feature, and labelled Sample on the page. */
window.MPP = {
  club: {
    name: 'Mid Penn Prospects', full: 'Mid Penn Prospects Travel Baseball', town: 'Harrisburg, Pennsylvania', since: 2013,
    contact: 'Anthony Mosca', phone: '717-503-0476', email: 'antmosca@comcast.net',
    facebook: 'https://www.facebook.com/people/Mid-Penn-Prospects-Travel-Baseball/100057210080151/',
    /* REAL: Facebook page intro */
    mission: 'Providing the youth of Central PA with an opportunity to participate in competitive travel baseball, while focusing on player development.',
    motto: 'Compete. Develop. Succeed.'
  },

  /* [id, w, h] of every photo kept. All from the club's public Facebook page. */
  gallery: [[1,1206,725],[4,1400,1049],[11,1362,1077],[10,1400,1050],[13,1400,1050],[15,1400,919],[16,1050,1400],[17,1400,1050],[18,1400,1050],[19,1400,1050],[20,800,600],[21,1400,1050],[22,1400,1050],[24,1400,980],[25,1400,1215],[26,1400,1050],[28,1170,857],[29,1400,1161],[30,1400,1050],[36,1400,1050],[39,1400,1050],[40,1309,905],[41,1400,1050],[42,1400,1050],[32,640,480],[45,1400,1050],[47,480,640],[51,1400,1050],[53,1400,1050],[54,1400,963],[57,1400,1050],[59,1050,1400],[61,1400,1050],[62,1400,1050],[65,1400,1050],[69,1400,1050],[77,1400,934],[80,1400,1050],[86,1400,1050],[87,1170,791],[88,720,540],[89,1024,682]],
  captions: {
    1: '12U White, Paxtonia Fall Finale champions, November 2026', 4: '14U White, Rally Cap Battle of the Bats champions, September 2026',
    10: 'Prospects with the hardware, June 2026', 11: '15U, Susquehanna University wood bat champions, June 2026',
    13: '12U, Memorial Day Madness champions in Williamsport, May 2026', 15: '10U, runner-up at Diamond Nation, May 2026',
    16: '8U, runner-up at Mayhem on the Diamond, May 2026', 17: '10U, Future Stars champions, May 2026', 18: '8U at the New Freedom Tomahawk Classic, April 2026',
    19: '12U, In the Net Fall League champions, November 2025', 20: '14U, fall season champions, October 2025', 21: '10U, October Power Fest champions, October 2025',
    22: '15U, Rally Cap champions in Pottstown, October 2025', 24: '10U, Future Stars Monster Mash champions, October 2025', 25: '12U, In the Net runner-up, September 2025',
    26: '14U, ECTB Baseball Challenge champions, September 2025', 28: '9U, champions in their first tournament, September 2025', 29: '10U, Patriot Day Classic champions, September 2025',
    30: '12U Blue, runner-up at the Big Show Complex, July 2025', 32: 'Prospects with the trophy, June 2025', 36: 'Prospects in "The Burg" jerseys, June 2025',
    39: '9U, In the Net champions, May 2025', 40: '9U, Diamond Premier finalists, April 2025', 41: 'Prospects with the plaque, April 2025', 42: 'Prospects with the plaque, April 2025',
    45: '11U White, In the Net Dome runner-up, March 2025', 47: '13U, Candy Corn Clash runner-up, October 2024', 51: '13U, Rally Cap champions, July 2024',
    53: '17U, PBR Richmond Mid Atlantic Invitational champions, July 2024', 54: '17U, Big Show Sports champions, June 2024', 57: '13U at FNB Field on City Island, June 2024',
    59: '10U, Pottsville Memorial Day Slugfest champions, May 2024', 61: '10U, Keystone Fieldhouse Spring Kickoff champions, April 2024', 62: '12U, Pelicans Opening Day runner-up, April 2024',
    65: '12U, Indoor Spring Dust Off champions, March 2024', 69: '11U Blue, Big Show champions, October 2023', 77: '9U, Mother\'s Day Blast champions, May 2023',
    80: '9U, Keystone Fieldhouse Spring Kickoff champions, April 2023', 86: '11U, In the Net Extra Innings champions, October 2022', 87: 'Knuckle Ball Knockout champions, July 2022',
    88: 'Perfect Game 15U Central PA Elite champions, July 2022', 89: 'Elite Baseball champions, July 2022'
  },

  /* REAL: the nine teams on the club site menu, rosters and coaches exactly as posted on each team page
     (spacing fixed where the site ran first and last names together). */
  teams: [
    { id: '8u', name: '8U', photo: 18, note: 'The newest Prospects team. First tournament: the New Freedom Tomahawk Classic, April 2026.',
      roster: [['', 'Jase Fesler-Stauffer'], ['', 'Jacob Benner'], ['', 'Eli Hicks'], ['', 'Owen Kennedy'], ['', 'Carter Conover'], ['', 'Cameron Conover'], ['', 'Madden Mora'], ['', 'Frank Matzura'], ['', 'Mavric McLaughin'], ['', 'Ethan Ebersol'], ['', 'Bryson Harper']], coaches: [] },
    { id: '9u', name: '9U', photo: 28, note: 'Won their first tournament together in September 2025 on an extra inning walk-off.',
      roster: [['11', 'Colton Cooper'], ['00', 'Lincoln Rowley'], ['6', 'Bryce Gelbaugh'], ['4', 'Joel Rodriguez'], ['12', 'Kolton Hebbard'], ['22', 'Hunter Reinert'], ['17', 'Colton Miller'], ['13', 'Easton Caldwell'], ['98', 'Kasen Neumayer'], ['3', 'Grayson Wolford'], ['44', 'Henry Warner'], ['8', 'Vince Sgrignoli'], ['24', 'Russell Heilman']],
      coaches: [['Kasey Cooper', 'Coach'], ['Bryan Rowley', 'Coach'], ['Alan Miller', 'Coach'], ['Craig Heilman', 'Coach'], ['Taylor Sgrignoli', 'Coach']] },
    { id: '10u', name: '10U', photo: 17, note: 'Finished 23-7 for the season with four tournament titles between September 2025 and May 2026.',
      roster: [['1', 'Jayceon Smith'], ['3', 'Brady Muretic'], ['5', 'Weston Warholic'], ['7', 'Carter Stambaugh'], ['8', 'Vince Sgrignoli'], ['10', 'Grayson Sersch'], ['20', 'Jack George'], ['21', 'Braden Bornman'], ['23', 'Christian Sieber'], ['24', 'Russell Heilman'], ['33', 'Brody McClure'], ['44', 'Jakab Saponsky']], coaches: [] },
    { id: '11u', name: '11U', photo: 0, note: '',
      roster: [['0', 'Derek Mazzola'], ['1', 'Derek Sickler'], ['2', 'Kris Boyer'], ['3', 'Chris Moody'], ['4', 'Finnley Bowman'], ['6', 'Sawyer Bowman'], ['7', 'Quin Wilson'], ['8', 'Josh Lally'], ['12', 'Ezra Miller'], ['15', 'Vince Dolon'], ['99', 'Mason Friedman']],
      coaches: [['Jim Mazzola', 'Coach'], ['Matt Wilson', 'Coach'], ['Keith Dolon', 'Coach'], ['Ryan Boyer', 'Coach']] },
    { id: '12u', name: '12U', photo: 13, note: 'In the Net Fall League champions and Memorial Day Madness champions at the Williamsport Lumberyards.',
      roster: [['00', 'Carter Miller'], ['1', 'Elijah Leitner'], ['3', 'Jaxon Pete'], ['4', 'Keegan Horn'], ['7', 'Ignacio Gratacos'], ['9', 'Xander Pyle'], ['10', 'Adam Miller'], ['11', 'Logan Weaver'], ['24', 'Kamden Weikel'], ['34', 'Max Maglowski'], ['35', 'Cooper Cinqmars'], ['42', 'Jordan Thomas'], ['99', 'Sam Baloga']],
      coaches: [['Zach Weaver', 'Head Coach'], ['Tim Maglowski', 'Assistant Coach'], ['Gage Miller', 'Assistant Coach'], ['Jim Horn', 'Team Manager'], ['Kristen Horn', 'Team Admin']],
      /* REAL: 12U tournament schedule as posted on the team page */
      schedule: [['2026-04-18', 'April 18-19', 'Pelican\'s Opening Day Tournament', 'Harrisburg, PA'], ['2026-05-02', 'May 2-3', 'In the Net Tournament', 'Palmyra, PA'], ['2026-05-16', 'May 16-17', 'Perfect Game Tournament', 'Palmyra, PA'], ['2026-05-23', 'May 23-24', 'Williamsport Lumber Yards Tournament', 'Williamsport, PA', 'Champions'], ['2026-06-13', 'June 13-14', 'Diamond Nation Tournament', 'Flemington, NJ'], ['2026-07-18', 'July 18-19', 'Future Stars Tournament', 'Harrisburg, PA']] },
    { id: '13u-blue', name: '13U Blue', photo: 0, note: '',
      roster: [['22', 'Braxton Neufeld'], ['8', 'Bryce Wolfe'], ['13', 'Harlan Read'], ['10', 'Hayden Wiestling'], ['7', 'Landon Snyder'], ['3', 'Logan Shearer'], ['2', 'Luca Hallam'], ['12', 'Noah Showers'], ['5', 'Owen Burger'], ['26', 'Bennett Sisolak'], ['23', 'Bryce Muretic']], coaches: [] },
    { id: '13u-white', name: '13U White', photo: 0, note: 'Opened fall 2025 on the big field at FNB Field on City Island.',
      roster: [['2', 'Eli Turner'], ['3', 'Evan Wilson'], ['4', 'Matthew Troutman'], ['7', 'Henry Boyer'], ['10', 'Jack Muscalus'], ['17', 'Everett Bader'], ['23', 'Austin Knauer'], ['24', 'Mason Verbos'], ['30', 'Michael Seiferth'], ['98', 'Alan Miller'], ['99', 'Brady Dolon']],
      coaches: [['Matt Wilson', 'Coach'], ['Jack Muscalus', 'Coach'], ['Matt Turner', 'Coach'], ['Nick Bader', 'Coach']] },
    { id: '14u', name: '14U', cls: 2029, photo: 20, note: 'Class of 2029. Two tournament titles in fall 2025.',
      roster: [['1', 'Charlie Marsar'], ['19', 'Kade Chortanoff'], ['', 'Kyle Ellistad'], ['8', 'Hayden Santanna'], ['10', 'Jonah Garman'], ['14', 'Sam Bonter'], ['24', 'Wayln John'], ['33', 'Bryce Ryder'], ['98', 'Zach Chaya'], ['4', 'Brayden Jones'], ['11', 'Xavier Powell'], ['20', 'Charlie Knab']],
      coaches: [['Chad Marsar', 'Coach'], ['Craig Heilman', 'Assistant'], ['Nathan Garme', 'Assistant'], ['Brad Santanna', 'Assistant']] },
    { id: '15u', name: '15U', photo: 11, note: 'Went 4-0 and outscored opponents 44-8 to win the Susquehanna University wood bat tournament in June 2026.', roster: [], coaches: [] }
  ],

  /* REAL: every tournament finish the club posted on its Facebook page, January 2024 to November 2026.
     [date, team, event, finish C=champions R=runner-up, detail, photo id or 0] */
  results: [
    ['2026-11-16', '12U White', 'Paxtonia Fall Finale', 'C', 'Lost the first two games Saturday, then won both Sunday to take the title as a newly formed team.', 1],
    ['2026-09-13', '14U White', 'Rally Cap Battle of the Bats', 'C', '', 4],
    ['2026-08-23', '9U', 'Future Stars Appreciation', 'C', 'Wins of 13-0, 20-4, 14-1 and 10-1.', 0],
    ['2026-06-14', '15U', 'Susquehanna University Wood Bat', 'C', 'Went 4-0 and outscored opponents 44-8.', 11],
    ['2026-05-25', '12U', 'Memorial Day Madness, Williamsport Lumberyards', 'C', 'Won 16-1, 14-5 and 18-5 in the final. 47 hits on the day.', 13],
    ['2026-05-17', '10U', 'Diamond Nation, Flemington NJ', 'R', 'Lost the final on a walk-off in the bottom of the 6th. Finished the season 23-7.', 15],
    ['2026-05-17', '8U', 'Mayhem on the Diamond', 'R', '', 16],
    ['2026-05-04', '10U', 'Future Stars', 'C', 'Went 5-0 against some of the top teams in Central PA.', 17],
    ['2025-11-07', '12U', 'In the Net Fall League', 'C', 'Won 15-2 and 19-7 in the last week. 15 hits in three innings in the final.', 19],
    ['2025-10-26', '14U', 'Fall season finale', 'C', 'Won the final 4-3.', 20],
    ['2025-10-26', '10U', 'October Power Fest at the Big Show', 'C', '10 teams. Won the final 20-0 with a five inning no-hitter.', 21],
    ['2025-10-12', '15U', 'Rally Cap, Pottstown', 'C', 'Went 4-0 and won the final 5-0 on a complete game three hit shutout.', 22],
    ['2025-10-05', '10U', 'Future Stars Monster Mash', 'C', 'Wins of 13-0, 19-12, 3-2 and 16-3 to move to 9-0 for the fall.', 24],
    ['2025-09-29', '12U', 'In the Net', 'R', '', 25],
    ['2025-09-23', '14U', 'ECTB 17th Annual Baseball Challenge', 'C', 'Went 4-0 in their first tournament of the fall.', 26],
    ['2025-09-21', '9U', 'Harvest Moon Mayhem, Keystone Fieldhouse', 'C', 'Their first tournament as a team. Wins of 13-2, 9-1 and 10-0, then a 4-3 extra inning walk-off in the final.', 28],
    ['2025-09-14', '10U', 'Diamond Premier Patriot Day Classic, Newville', 'C', 'Went 5-0. Came back from 7-1 down to win the final 17-9.', 29],
    ['2025-07-14', '12U Blue', 'Big Show Complex', 'R', '11 teams. Went 3-2 on the weekend.', 30],
    ['2025-05-19', '13U', 'ECTB May Meltdown, Bethlehem', 'C', 'Won the final 7-3.', 0],
    ['2025-05-05', '9U', 'Final spring tournament', 'C', 'Won 22-0, 24-0, 14-5 and 11-3. Finished the season 15-2.', 39],
    ['2025-04-27', '9U', 'Diamond Premier', 'R', '', 40],
    ['2025-03-10', '11U White', 'In the Net Dome Indoor', 'R', 'Lost a close final 10-8.', 45],
    ['2024-10-21', '13U', 'Candy Corn Clash, Newville and Shippensburg', 'R', 'Went 3-1 on the weekend.', 47],
    ['2024-10-06', '10U', 'Future Stars Monster Mash', 'R', '', 0],
    ['2024-07-28', '13U', 'Rally Cap', 'C', 'Went 4-0, scoring 40 runs and giving up 8.', 51],
    ['2024-07-08', '17U', 'PBR Richmond Mid Atlantic Invitational', 'C', 'Led 5-1 in the 5th when lightning ended the final.', 53],
    ['2024-06-29', '17U', 'Big Show Sports', 'C', '', 54],
    ['2024-06-03', '13U', 'Future Stars at FNB Field, City Island', 'R', 'Lost the final 4-3.', 57],
    ['2024-05-27', '10U', 'Pottsville Memorial Day Slugfest', 'C', 'Won the final 9-3, handing the Breaker Boys their first loss of the season.', 59],
    ['2024-04-07', '11U Blue', 'Pelicans Tournament', 'C', 'Went 5-0. Second tournament title in a row.', 0],
    ['2024-04-07', '10U', 'Keystone Fieldhouse Spring Kickoff', 'C', 'Back to back champions. Scored 12 in the 5th to win the final. 65 hits in 5 games.', 61],
    ['2024-04-07', '12U', 'Pelicans Opening Day', 'R', '8 teams. Went 4-1 and lost the final 8-7.', 62],
    ['2024-03-31', '11U Blue', 'In the Net Tournament', 'C', 'Went 3-0 to open the spring.', 0],
    ['2024-03-24', '12U', 'Indoor Spring Dust Off, Hanover', 'C', 'Won the final 10-2 in the new powder blue uniforms.', 65],
    ['2024-02-26', '10U', 'In the Net Winter Indoor League', 'R', 'Second place with a 6-2 record.', 0],
    ['2024-02-24', '12U', 'In the Net Indoor Dome Series', 'R', '', 0]
  ],

  /* REAL numbers, each with its source. */
  facts: [
    ['2013', 'Year the Prospects were established', 'About Us, midpennprospects.com'],
    ['9', 'Teams on the club site, 8U through 15U', 'midpennprospects.com menu'],
    ['12 of 15', 'Players on the 2024 17U team committed to play in college', 'Club Facebook post, December 9, 2024'],
    ['7th', '10U Prospects in the Pennsylvania rankings', 'travelbaseballrankings.com, updated 12/10/26']
  ],
  records: [
    ['23-7', '10U', '2025-26 season', 'Club Facebook, May 17, 2026'],
    ['19-2', '17U', '2024 season', 'Club Facebook, December 9, 2024'],
    ['15-2', '9U', 'Spring 2025', 'Club Facebook, May 5, 2025'],
    ['30-8', '10U', '2019 season, entering the final day', 'Club Facebook, August 4, 2019']
  ],
  history: [
    ['2013', 'The Prospects are established to give local Central PA talent a place to play competitive tournament baseball with a focus on player development.'],
    ['2019', 'The Prospects Showcase 2020 team reaches the semifinals of the Perfect Game WWBA 17U North East National Championship and finishes third out of 27 teams.'],
    ['2021', 'The 10U Prospects host the first Battle of the Burg tournament at Paxtonia. The 14U West team wins four tournament titles in one summer.'],
    ['2022', 'A Prospects team wins the Perfect Game 15U Central PA Elite championship.'],
    ['2024', 'The 17U team finishes 19-2, wins the PBR Richmond Mid Atlantic Invitational, and 12 of its 15 players commit to play college baseball.'],
    ['2026', 'New 8U and 12U White teams join the club. Six tournament titles posted between May and November.']
  ],

  /* REAL: 2024 17U college commitments from the list the club posted on Facebook, December 9, 2024.
     photo: official roster headshot from the college athletics site (name, school and Central PA hometown matched), or '' for initials. */
  commits: [
    ['Cayden Bender', 'Indiana University of Pennsylvania', 2024, 'bender', 'iupathletics.com'],
    ['Cole Brown', 'Washington & Jefferson College', 2025, 'brown', 'gopresidents.com'],
    ['Oskar Dees', 'Pennsylvania College of Technology', 2025, '', ''],
    ['Chanse Fisher', 'Bloomsburg University', 2025, 'fisher', 'bloomsburgathletics.com'],
    ['Noah Heath', 'Rider University', 2025, 'heath', 'gobroncs.com'],
    ['Collin McDonald', 'Elizabethtown College', 2025, '', ''],
    ['Bryson Neri', 'Elizabethtown College', 2025, '', ''],
    ['Conner Rippo', 'New Jersey Institute of Technology', 2025, 'rippo', 'njithighlanders.com'],
    ['Hayden Sanchez', 'Penn State Altoona', 2025, '', ''],
    ['Mason Sanno', 'Millersville University', 2025, 'sanno', 'millersvilleathletics.com'],
    ['Bennett Secrest', 'Kutztown University', 2025, 'secrest', 'kubears.com'],
    ['Ryland Yinger', 'East Stroudsburg University', 2025, 'yinger', 'esuwarriors.com']
  ],
  /* REAL: club Facebook, November 20, 2018 (photo is the club's own signing day picture) */
  earlier: [['Cameron Scott', 'University of Pittsburgh at Johnstown', 2019, 'scott', 'Club signing day photo']],

  /* REAL: open roster spots from the club's October 2026 Facebook flyers */
  openSpots: [
    { team: '12U White', season: 'Spring / Summer 2027', posted: 'Posted October 29, 2026', flyer: 'flyer-12u-white',
      points: ['3 to 4 tournaments, March through June', 'Looking for all positions, catchers and pitchers especially', 'Roster limited to 11 players', 'Player cannot turn 13 before May 1, 2027'], contact: 'Jerry Stauffer or Rob Hamilton' },
    { team: '14U Blue', season: 'Spring / Summer 2027', posted: 'Posted October 28, 2026', flyer: 'flyer-14u-blue',
      points: ['6 to 7 tournaments, May through July', 'Looking for a pitcher / utility player', 'Current roster of 10'], contact: 'Barry Wiestling' }
  ],
  /* REAL: fields named in the club's 2026 tryout posts */
  fields: [
    ['West Hanover Baseball Fields', '141 Florence Drive, Harrisburg, PA 17112', '12U White tryout, July 30, 2026'],
    ['Veterans Park, Susquehanna Township', '1955 Elmerton Avenue, Harrisburg, PA 17109', '16U tryouts, August and September 2026'],
    ['Lower Dauphin Middle School', '251 Quarry Road, Hummelstown, PA', '14U Blue tryouts, July 2026'],
    ['Paxtonia Athletic Association', '100 N Nyes Road, Harrisburg, PA 17112', 'Tryouts and the Battle of the Burg tournament']
  ],

  /* SAMPLE: made up rows that show how a live 2027 schedule would look. Labelled Sample on the page. */
  sampleSchedule: [
    ['2027-03-20', '12U White', 'Indoor Dome Tournament', 'Palmyra, PA'], ['2027-04-03', '10U', 'Spring Kickoff', 'Mechanicsburg, PA'],
    ['2027-04-17', '12U', 'Opening Day Tournament', 'Harrisburg, PA'], ['2027-05-01', '9U', 'Spring Tournament', 'Harrisburg, PA'],
    ['2027-05-08', '14U Blue', 'Mother\'s Day Tournament', 'Palmyra, PA'], ['2027-05-29', '12U', 'Memorial Day Tournament', 'Williamsport, PA'],
    ['2027-06-12', '15U', 'Wood Bat Tournament', 'Selinsgrove, PA'], ['2027-06-26', '14U', 'Summer Tournament', 'Hanover, PA']
  ],
  /* SAMPLE: the one made up player used to show a full recruiting page. */
  samplePlayer: { name: 'Sample Player', num: '27', cls: 2029, pos: 'SS / RHP', bt: 'R / R', ht: '5\'10"', wt: '155', school: 'Sample High School', gpa: '3.8',
    meas: [['60 yard', '7.1'], ['Exit velo', '84 mph'], ['Infield velo', '78 mph'], ['Fastball', '79 mph'], ['Pop time', 'n/a']],
    stats: [['2026 Spring', '24', '.385', '.470', '3', '21', '14'], ['2025 Fall', '14', '.341', '.432', '1', '11', '9']] },

  /* REAL: sponsors shown on the club's Sponsors page. [file, name] */
  sponsors: [['accord', 'Accord Restoration'], ['carst', 'Carst Family Fuels Inc.'], ['cpa', 'CPA'], ['cd-rigging', 'C&D Rigging Inc.'], ['dinello', 'Law Office of Darrin C. Dinello'], ['flyway', 'Flyway Excavating, Inc.'], ['folk', 'Folk'], ['giant', 'Giant'], ['herr', 'Herr Signal and Lighting Co., Inc.'], ['jacobs', 'Jacobs Service Company'], ['jph', 'JPH Enterprises LLC'], ['liberty', 'Liberty Excavators, Inc.'], ['down-east', 'Down East Granite'], ['renewal', 'Renewal by Andersen'], ['mr-music', 'Mr. Music'], ['pennsy', 'Pennsy Supply'], ['peterson', 'Peterson Excavating'], ['cj-pony', 'CJ Pony Parts'], ['farhat', 'Farhat Excavating LLC'], ['grill22', 'Grill 22'], ['jvh', 'JVH Excavating'], ['ironworkers', 'Ironworkers Local 404'], ['performance', 'Performance Foodservice'], ['phfa', 'PHFA'], ['sons-of-italy', 'Sons and Daughters of Italy, Grand Lodge of Pennsylvania'], ['harrisburg-dairies', 'Harrisburg Dairies'], ['robertos', 'Roberto\'s Pizza'], ['sei', 'Stephenson Equipment, Inc.'], ['willowbranch', 'Willowbranch Financial Group']],
  sponsorText: ['G&S Automotive, 270 East Lehman Street, Lebanon, PA', 'Special thanks to Nanny and Pap Miller']
};
