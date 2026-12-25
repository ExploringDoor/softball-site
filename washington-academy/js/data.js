/* Everything here was read on Dec 24, 2026 from the club's own pages.
   WBA = www.washingtonbaseballacademy.com   GTA = www.gotimeathletics.com (the academy's training home) */
window.WBA = {
  /* WBA/contact, WBA footer */
  phone: '206-485-9990', email: 'info@washingtonbaseballacademy.com',
  facebook: 'https://www.facebook.com/WashingtonBaseballAcademy',
  instagram: 'https://www.instagram.com/washingtonbaseballacademy/',

  /* GTA/locations. West Seattle address also on WBA/contact. */
  gyms: [
    { id: 'ws', name: 'West Seattle', street: '4835 West Marginal Way SW', city: 'Seattle, WA 98106' },
    { id: 'gt', name: 'Georgetown', street: '661 S Orcas Street', city: 'Seattle, WA 98108' }
  ],
  hours: 'Reservations Monday to Friday 3:00 to 9:00pm, Saturday and Sunday 10:00am to 9:00pm',

  /* WBA/coaches and GTA/baseball. Photos sit in the same block as the name on those pages. */
  coaches: {
    ramsower: { name: 'Ryan Ramsower', role: 'WBA Director of Baseball', does: 'Infield and hitting', img: 'ramsower',
      bio: ['Baseball Director at Go Time Athletics and head baseball coach at West Seattle High School. He also works with Baseball Northwest.',
            'He spent the 2023/24 season on the softball staff at Utah State, and 2021 to 2022 as an assistant at Lower Columbia College, where he worked with the position players and the Red Devils offense.',
            'He played two seasons at Pima Community College and two at Washington State, where he appeared in 49 games with 28 starts. WSU class of 2018.'] },
    terao: { name: 'Jacob Terao', role: 'WBA Director of Operations', does: 'Catching and hitting', img: 'terao',
      bio: ['Catching coach at Bellevue College, and he runs the operations side of Go Time Athletics.',
            'At Seattle Prep he was a first team All-Metro catcher, an all league running back and linebacker, and the school\'s Male Athlete of the Year.',
            'He caught at Bellevue College, the University of Portland and Towson, then coached catchers and strength at Hendrix College from 2022 to 2024.'] },
    gabriel: { name: 'Justin Gabriel', role: 'Player Development', does: 'Pitching and hitting', img: '',
      bio: ['A Bremerton native who pitched for Louisiana in the 2000 College World Series, the first pitcher in that program\'s history to start a game there. Third Team All-American.',
            'Drafted by the Milwaukee Brewers in 2002. Since then he has coached for more than 15 years, including at the University of Washington and the University of Puget Sound.',
            'He has worked with USA Baseball and is an associate scout with the Miami Marlins.'] },
    wolgemuth: { name: 'Thomas Wolgemuth', role: 'Director of Pitching', does: 'Pitching', img: 'wolgemuth',
      bio: ['Runs the academy\'s pitching program. He is from Mahomet, Illinois, and pitched at Kankakee and Spoon River colleges and for the Central Illinois Legends.',
            'He is also a certified personal trainer.'] },
    goucher: { name: 'Steve Goucher', role: 'Pitching Coach', does: 'Pitching', img: 'goucher',
      bio: ['Grew up in South Seattle and played at Highline High School, Green River Community College and San Diego State.',
            'He pitched professionally in Taiwan and in the Northwest and Pioneer leagues, then scouted for the Atlanta Braves and coached pitchers at Green River.'] },
    haggett: { name: 'Tyler Haggett', role: 'Pitching Coach', does: 'Pitching', img: 'haggett',
      bio: ['Works with the academy\'s high school pitchers. A left hander from Edmonds who pitched at Meadowdale High School, Edmonds CC and San Jose State.',
            'He has coached summer pitching staffs since 2007.'] },
    asinas: { name: 'JJ Asinas', role: 'Pitching Coach', does: 'Pitching', img: 'asinas',
      bio: ['From Federal Way and Todd Beamer High School. He pitched in 54 games over five years at Central Washington, going 12-6 with 111 strikeouts in 137 innings.'] },
    mitchell: { name: 'Romell Mitchell', role: 'Outfield and Hitting Coach', does: 'Outfield and hitting', img: 'mitchell',
      bio: ['A three sport letter winner at West Seattle High School and All-Metro first team outfielder as a junior and senior.',
            'Drafted out of high school by the Houston Astros in 1997. He chose college first, was later drafted by the San Diego Padres, and played in the Frontier and Canadian leagues.'] },
    cheesman: { name: 'Alex Cheesman', role: 'Hitting and Pitching Coach', does: 'Pitching', img: 'cheesman',
      bio: ['Gives pitching lessons and is listed as the 15U Teal head coach.'] }
  },

  /* GTA/baseball-lessons (rates and times), GTA/lessons-clinics (clinics), WBA/faq (15% off for WBA players).
     one = 1 or 2 players, per player. group = 3 or 4 players, per player. wba = posted WBA rate where there is one. */
  skills: [
    { id: 'hitting', name: 'Hitting', img: 'hitting', pos: '50% 0%', alt: 'A coach shows a group of young players how to load the bat',
      line: 'Four coaches, one hour at a time. $95 a player, or $65 each when three or four come together.',
      hook: '$95 an hour', coaches: [
        { c: 'terao', one: 95, group: 65, when: ['Mon to Thu, 4:00 to 5:00pm', 'Saturday, 1:30 to 2:30pm', 'Saturday, 2:30 to 3:30pm', 'Saturday, 3:30 to 4:30pm', 'Saturday, 4:30 to 5:30pm'] },
        { c: 'ramsower', one: 95, group: 65, when: ['By request'] },
        { c: 'gabriel', one: 95, group: 65, when: ['Tue, Thu or Fri, 5:00 to 6:00pm', 'Tue, Thu or Fri, 6:00 to 7:00pm', 'Tue, Thu or Fri, 8:00 to 9:00pm'] },
        { c: 'mitchell', one: 95, group: 65, when: ['By request'] } ] },
    { id: 'pitching', name: 'Pitching', img: 'pitching-talk', pos: '50% 60%', alt: 'A coach holds up a baseball while players kneel on the turf and listen',
      line: 'Six pitching coaches, a 90 foot tunnel with a mound, and Rapsodo for our 14U to 18U pitchers.',
      hook: '$95 an hour', coaches: [
        { c: 'goucher', one: 95, group: 65, wba: [80, 50], when: ['Saturday, 1:00 to 5:00pm', 'Sunday, 12:00 to 2:00pm'], at: 'West Seattle' },
        { c: 'wolgemuth', one: 95, group: 65, when: ['By request'] },
        { c: 'gabriel', one: 95, group: 65, when: ['By request'] },
        { c: 'haggett', one: 95, group: 65, when: ['Monday, 5:30 to 6:30pm', 'Wednesday, 5:30 to 6:30pm'] },
        { c: 'asinas', one: 95, group: 65, when: ['Monday, 5:30 to 6:30pm', 'Wednesday, 5:30 to 6:30pm'] },
        { c: 'cheesman', one: 95, group: 65, when: ['By request'] } ] },
    { id: 'infield', name: 'Infield', img: 'infield', pos: '50% 60%', alt: 'Two lines of players rolling ground balls on the turf',
      line: 'Footwork, glove work and the throw across, with the head coach at West Seattle High School.',
      hook: '$90 an hour', coaches: [
        { c: 'ramsower', one: 90, group: 65, when: ['Monday', 'Wednesday', 'Friday'] } ] },
    { id: 'outfield', name: 'Outfield', img: 'throwing', pos: '50% 40%', alt: 'Players in throwing lines on the indoor turf',
      line: 'Outfield work with Romell Mitchell, who was drafted by the Astros and the Padres. Ask for a day and a rate.',
      hook: 'By request', coaches: [
        { c: 'mitchell', one: 0, group: 0, when: ['By request'] } ] },
    { id: 'catching', name: 'Catching', img: 'catching', pos: '50% 50%', alt: 'Catchers in gear watch a coach demonstrate behind the plate',
      line: 'Private work with Bellevue College\'s catching coach. He runs a clinic every Wednesday too.',
      hook: '$95 an hour', also: ['camps.html#catching-clinic', 'Wednesday clinic, $50'], coaches: [
        { c: 'terao', one: 95, group: 65, when: ['Mon to Thu, 4:00 to 5:00pm', 'Saturday, 1:30 to 2:30pm', 'Saturday, 2:30 to 3:30pm', 'Saturday, 3:30 to 4:30pm', 'Saturday, 4:30 to 5:30pm'] } ] },
    { id: 'strength', name: 'Strength', img: 'turf', pos: '50% 50%', alt: 'The open turf at Go Time Athletics',
      line: 'A full weight room for the high school players, plus speed and agility groups with La\'auli Fonoti.',
      hook: '8 for $350', coaches: [] },
    { id: 'cages', name: 'Cages', img: 'cages', pos: '50% 60%', alt: 'Netted batting cages on green turf',
      line: 'Six cages in Georgetown. Balls, tees and plates are included. Tap the floor plan to see your price.',
      hook: 'From $25', href: 'cages.html', cta: 'Pick your cages', coaches: [] },
    { id: 'camps', name: 'Camps', img: 'camp', pos: '50% 0%', alt: 'A camp group with their coaches on the turf',
      line: 'Winter Sundays, school break camps and eight weeks of summer at both gyms.',
      hook: 'Starts Jan 10', href: 'camps.html', cta: 'See camp dates', coaches: [] }
  ],

  /* WBA/player-sign-ups */
  strength: { who: 'High school players, 14 to 18', coach: 'La\'auli Fonoti, athletic trainer', days: 'Wednesdays and Fridays, Georgetown',
    times: ['4:00 to 5:00pm', '5:00 to 6:00pm', '6:00 to 7:00pm', '7:00 to 8:00pm'], price: 350, note: '8 sessions, paid in advance. The first 15 players to sign up have a spot.' },

  /* GTA/young-beginners-program */
  beginners: { price: 60, when: 'Wednesdays, 4:00 to 5:00pm' },

  /* GTA/batting-cages, GTA/hittrax, GTA/little-league-special */
  cagePrices: { /* number of cages: { minutes: dollars } */
    1: { 30: 25, 60: 35, 90: 50, 120: 70 }, 2: { 60: 70, 90: 100, 120: 140 }, 3: { 60: 105, 90: 150, 120: 210 },
    4: { 60: 140, 90: 200, 120: 280 }, 5: { 60: 175, 90: 250, 120: 350 }, 6: { 60: 200, 90: 300, 120: 390 } },

  /* Rows with the same name share one card on the camps page.
     GTA/winter-training, GTA/lessons-clinics, GTA/mid-winter-break-camp, GTA/spring-break-camp-extra,
     GTA/summer-baseball-camps-westseattle, GTA/summer-baseball-camps-georgetown */
  programs: [
    { id: 'winter-8', name: 'Winter Training', sub: '8 to 10 year olds', ages: [8, 10], at: 'Georgetown', dates: 'Sundays, Jan 10 to Feb 28', time: '4:00 to 5:20pm', price: 350, unit: 'all 8 Sundays', ends: '2027-02-28', img: 'winter',
      more: 'Throwing, catching, fielding and hitting with Go Time and WBA coaches, right before Little League and Pony tryouts. Single Sundays are $50 if there is room.' },
    { id: 'winter-11', name: 'Winter Training', sub: '11 and 12 year olds', ages: [11, 12], at: 'Georgetown', dates: 'Sundays, Jan 10 to Feb 28', time: '5:30 to 6:50pm', price: 350, unit: 'all 8 Sundays', ends: '2027-02-28', img: 'winter-2',
      more: 'Throwing, catching, fielding and hitting with Go Time and WBA coaches, right before Little League and Pony tryouts. Single Sundays are $50 if there is room.' },
    { id: 'catch-9', name: 'Catching Clinic', sub: 'Ages 9 to 13', by: 'With Coach Jacob Terao', ages: [9, 13], at: 'Georgetown', dates: 'Wednesdays', time: '5:00 to 6:30pm', price: 50, wba: 40, unit: 'a session', img: 'catching-young',
      more: 'Limited to 14 players. Sign up for 10 and the 11th is free.' },
    { id: 'catch-14', name: 'Catching Clinic', sub: 'Ages 14 to 18', by: 'With Coach Jacob Terao', ages: [14, 18], at: 'Georgetown', dates: 'Wednesdays', time: '6:30 to 8:00pm', price: 50, wba: 40, unit: 'a session', img: 'catching',
      more: 'Limited to 14 players. Sign up for 10 and the 11th is free.' },
    { id: 'mid-ws', name: 'Mid-Winter Break Camp', sub: '8U and 9U players', ages: [8, 9], at: 'West Seattle', dates: 'Mon to Thu, Feb 15 to 18', time: '9:30am to 2:30pm', price: 325, unit: '4 days', ends: '2027-02-18', img: 'camp',
      more: 'Drop in days are $95 full or $55 half when there is space. Aftercare to 4:00 is $25, to 5:00 is $50.' },
    { id: 'mid-gt', name: 'Mid-Winter Break Camp', sub: '10U to 12U players', ages: [10, 12], at: 'Georgetown', dates: 'Mon to Thu, Feb 15 to 18', time: '9:30am to 2:30pm', price: 325, unit: '4 days', ends: '2027-02-18', img: 'camp',
      more: 'Drop in days are $95 full or $55 half when there is space. Aftercare to 4:00 is $25, to 5:00 is $50.' },
    { id: 'spring', name: 'Spring Break Camp', sub: 'Ages 8 to 13', ages: [8, 13], at: 'West Seattle', dates: 'Mon to Thu, Apr 12 to 15', time: '9:30am to 2:30pm', price: 360, unit: '4 days', ends: '2027-04-15', img: 'throwing',
      more: 'Drop in days are $95 full or $50 half when there is space. Aftercare to 4:00 is $25 a day, to 5:00 is $50 a day.' }
  ],
  summer: { weeks: ['July 5 to 9', 'July 12 to 16', 'July 19 to 23', 'July 26 to 30', 'Aug 2 to 6', 'Aug 9 to 13', 'Aug 16 to 20', 'Aug 23 to 27'],
    ages: { ws: [8, 13], gt: [7, 13] },
    kinds: { full: { name: 'Full day', time: '9:30am to 2:30pm', price: 395 }, am: { name: 'Mornings', time: '9:30am to 12:00pm', price: 225 }, pm: { name: 'Afternoons', time: '12:00 to 2:30pm', price: 225 } } },

  /* Teams in the club menu, each with its own 2026-2027 page. Coaches from WBA/coaches, matched by team name. */
  teams: [
    { id: '9u-teal', name: '9U Teal', age: 9, head: 'Jim LeFebvre', asst: 'Thomas Knowlton' },
    { id: '10u-teal', name: '10U Teal', age: 10, head: 'Travis Wong', asst: 'Michael Jewett', roster: '10u-teal' },
    { id: '10u-navy', name: '10U Navy', age: 10, head: 'Landry Christofferson' },
    { id: '11u-teal', name: '11U Teal', age: 11, head: 'Jorge Barajas', roster: '11u-teal' },
    { id: '11u-navy', name: '11U Navy', age: 11, head: 'Justin Dennison', asst: 'Bobby O\'Brien' },
    { id: '12u-teal', name: '12U Teal', age: 12, head: 'Gary Cooper', asst: 'Eli Armitstead', roster: '12u-teal' },
    { id: '12u-navy', name: '12U Navy', age: 12, head: 'Joaquin Hernandez', roster: '12u-navy' },
    { id: '12u-silver', name: '12U Silver', age: 12, head: 'Cameron Kinimaka' },
    { id: '13u-teal', name: '13U Teal', age: 13, head: 'Josh Baker', asst: 'Perry Estevenin', roster: '13u-teal' },
    { id: '13u-navy', name: '13U Navy', age: 13, head: 'Justin Geisenhoff', roster: '13u-navy' },
    { id: '14u-teal', name: '14U Teal', age: 14, head: 'Jacob Terao', asst: 'Chris Trimis', roster: '14u-teal' },
    { id: '14u-navy', name: '14U Navy', age: 14, head: 'Justin Gabriel', asst: 'Isaiah Running' },
    { id: '15u-teal', name: '15U Teal', age: 15, head: 'Alex Cheesman', asst: 'Zakarius Wells', roster: '15u-teal' },
    { id: '16u-showcase', name: '16U Showcase', age: 16, roster: '16u-teal', rosterName: '16U Teal' },
    { id: '18u-showcase', name: '18U Showcase', age: 18, head: 'Ryan Ramsower', asst: 'Jacob Terao', roster: '18u-showcase' }
  ],

  /* One photo for each age group. Years: 18U and 16U and 14U from WBA/news-updates and the club's Facebook page,
     15U and 13U from the date saved in the photo itself. */
  teamPics: {
    18: { img: 'wcp-champs-2024', cap: '18U, West Coast Premier champions, 2024', alt: 'WBA 18U with the West Coast Premier champions banner', pos: '50% 40%' },
    16: { img: 'gsl-champs-2023', cap: '16U, GSL champions, 2023', alt: 'WBA 16U players in teal hold the GSL champion banner', pos: '50% 0%' },
    15: { img: 'celebration', cap: '15U, 2023', alt: 'WBA 15U players in teal celebrate at home plate', pos: '50% 60%' },
    14: { img: 'art-wright-14u-2023', cap: '14U, Art Wright Memorial champions, 2023', alt: 'WBA 14U with the Art Wright champions sign', pos: '50% 100%' },
    13: { img: 'first-and-second-13u', cap: 'Two WBA 13U teams after they met in a final, 2022', alt: 'Two WBA 13U teams with the tournament trophy', pos: '50% 75%' },
    11: { img: 'winter', cap: 'Winter training at Go Time Athletics', alt: 'Young players with their coach at winter training', pos: '50% 30%' },
    9: { img: 'winter-2', cap: 'Winter training at Go Time Athletics', alt: 'Young players and a coach on the indoor turf', pos: '50% 45%' }
  },

  /* WBA/about, class lists. WSU 2025, St. Olaf 2026, Linfield 2026 and Central Washington 2027 rosters
     (each school's own athletics site) confirm Chandler, Pudduck, Kruglik, Pecore and Lockwood.
     lat/lon are the college towns, used only for the bearing and straight line miles. */
  colleges: [
    { id: 'bellevue', name: 'Bellevue College', town: 'Bellevue, Washington', lat: 47.585, lon: -122.148, who: [['Thoma Holden', 2025], ['Bobby Trigg', 2024], ['Nate Rasmussen', 2022, 'Then Bushnell University']] },
    { id: 'pugetsound', name: 'University of Puget Sound', town: 'Tacoma, Washington', lat: 47.262, lon: -122.481, who: [['Max Lawson', 2024, 'Football']] },
    { id: 'everett', name: 'Everett Community College', town: 'Everett, Washington', lat: 48.007, lon: -122.203, who: [['Jake Lockwood', 2023, 'Then Central Washington']] },
    { id: 'cwu', name: 'Central Washington University', town: 'Ellensburg, Washington', lat: 47.003, lon: -120.538, who: [['Jake Lockwood', 2023, 'No. 15, catcher, 2027 roster']] },
    { id: 'wenatchee', name: 'Wenatchee Valley College', town: 'Wenatchee, Washington', lat: 47.43, lon: -120.331, who: [['John Langen', 2024], ['Ryan Moore', 2023]] },
    { id: 'lowercolumbia', name: 'Lower Columbia College', town: 'Longview, Washington', lat: 46.143, lon: -122.935, who: [['Cody Sazama', 2025]] },
    { id: 'linfield', name: 'Linfield University', town: 'McMinnville, Oregon', lat: 45.201, lon: -123.199, who: [['Clay Pecore', 2025, 'No. 46, infield, 2026 roster']] },
    { id: 'whitworth', name: 'Whitworth University', town: 'Spokane, Washington', lat: 47.755, lon: -117.418, who: [['Nate Peterson', 2024, 'Football']] },
    { id: 'bushnell', name: 'Bushnell University', town: 'Eugene, Oregon', lat: 44.047, lon: -123.082, who: [['Nate Rasmussen', 2022]] },
    { id: 'wsu', name: 'Washington State University', town: 'Pullman, Washington', lat: 46.732, lon: -117.154, img: 'miles-chandler', who: [['Miles Chandler', 2024, 'No. 10, right handed pitcher, 2025 roster']] },
    { id: 'hartnell', name: 'Hartnell College', town: 'Salinas, California', lat: 36.675, lon: -121.667, who: [['Aiden Valdez', 2024]] },
    { id: 'longbeach', name: 'Long Beach City College', town: 'Long Beach, California', lat: 33.833, lon: -118.135, who: [['Sabin Tomlinson', 2024]] },
    { id: 'stolaf', name: 'St. Olaf College', town: 'Northfield, Minnesota', lat: 44.462, lon: -93.183, who: [['Dex Pudduck', 2025, 'No. 1, outfield, 2026 roster'], ['Parker Kruglik', 2025]] },
    { id: 'swarthmore', name: 'Swarthmore College', town: 'Swarthmore, Pennsylvania', lat: 39.905, lon: -75.354, who: [['David Herrin', 2024]] }
  ],
  /* the club gives no town (or no single college) for these two */
  otherCommits: [['Matthew Hazlegrove', 2024, 'Glendale CC'], ['Enzo Angelo', 2023, 'Post Grad Sports AZ']],

  /* WBA/faq (training, league and tournament calendar), GTA camp pages, WBA/tryouts */
  year: [
    { m: 'January', s: 'Jan', kind: 'Train', head: 'Indoor training, and winter Sundays start', pts: ['Teams train two or three times a week in Georgetown and West Seattle.', 'Winter Training opens Sunday, January 10 for ages 8 to 12.'], link: ['camps.html', 'Winter Training'], img: 'winter', pos: '50% 30%' },
    { m: 'February', s: 'Feb', kind: 'Train', head: 'Last month indoors', pts: ['Off-season training runs through February.', 'Mid-Winter Break Camp is Monday to Thursday, February 15 to 18, at both gyms.', 'Winter Training wraps up Sunday, February 28.'], link: ['camps.html', 'Break camp'], img: 'infield' },
    { m: 'March', s: 'Mar', kind: 'Play', head: 'Little League, Pony and high school ball', pts: ['8U to 12U players start their Little League or Pony season.', '15U to 18U players start with their high schools.', '9U to 14U teams have the chance to play a tournament in Arizona during Mariners Spring Training.'], img: 'arizona-bp', pos: '50% 12%' },
    { m: 'April', s: 'Apr', kind: 'Play', head: 'League season, plus Spring Break Camp', pts: ['Spring Break Camp is Monday to Thursday, April 12 to 15, in West Seattle.', 'Your player\'s age on April 30, 2027 is the baseball age for the 2026-27 season.'], link: ['camps.html#spring-break-camp', 'Spring Break Camp'], img: 'throwing', pos: '50% 40%' },
    { m: 'May', s: 'May', kind: 'Play', head: 'The teams come back together', pts: ['The high school season ends in late May and the WBA teams start their own games.', 'WBA teams have won the Art Wright Memorial Day Tournament at 14U and 15U.'], link: ['news.html', 'Past titles'], img: 'art-wright-14u-2023', pos: '50% 100%' },
    { m: 'June', s: 'Jun', kind: 'Play', head: 'Tournament season', pts: ['13U to 18U teams aim for at least 35 to 40 games across June and July.', '8U to 12U teams play at least four tournaments.', 'Most games are around Puget Sound, from Everett to Tacoma.'], img: 'celebration' },
    { m: 'July', s: 'Jul', kind: 'Play', head: 'Tournaments, tryouts and summer camp', pts: ['The game schedule runs through July.', 'Tryouts for this season were held July 6, 8 and 9 at the Southwest Athletic Complex.', 'Summer camp opens July 5 at both gyms.'], link: ['camps.html#summer', 'Summer camp'], img: 'tryouts' },
    { m: 'August', s: 'Aug', kind: 'Rest', head: 'Teams take the month off', pts: ['No team schedule, so families can take their vacation.', '12U teams have the opportunity to play at Cooperstown Dreams Park in New York.', 'Camp weeks keep going until August 27.'], link: ['camps.html#summer', 'August camp weeks'], img: 'camp', pos: '50% 0%' },
    { m: 'September', s: 'Sep', kind: 'Rest', head: 'Back to school', pts: ['School starts. Team training opens again in October.', 'We are glad when players play other sports.'], link: ['cages.html', 'Rent a cage'], img: 'cages' },
    { m: 'October', s: 'Oct', kind: 'Train', head: 'Off-season training begins', pts: ['Training starts mid to late October and runs through February.', 'Hitting days, throwing days, catchers\' training and infield and outfield work, each with its own coach.'], link: ['training.html', 'Training'], img: 'hitting', pos: '50% 0%' },
    { m: 'November', s: 'Nov', kind: 'Train', head: 'Fundamentals', pts: ['Two or three practices a week with the training coaches and the team coaches.', 'High school players add the weight room.'], link: ['training.html', 'Training'], img: 'catching' },
    { m: 'December', s: 'Dec', kind: 'Train', head: 'Fundamentals, and a winter break clinic', pts: ['Team training continues indoors.', 'The Winter Break Clinic for ages 9 to 12 was December 21 and 22.'], link: ['cages.html', 'Rent a cage'], img: 'catching-young' }
  ],

  /* WBA/news-updates and the club's Facebook page */
  titles: [
    { y: '2024', t: '18U', what: 'West Coast Premier champions', img: 'wcp-champs-2024', alt: 'WBA 18U with the West Coast Premier champions banner' },
    { y: '2024', t: '18U', what: 'Northwest Showcase League champions', d: 'Won a best of five series against the Elevate NW Bandits to become the league\'s inaugural champs.' },
    { y: '2023', t: '16U', what: 'GSL Championship', d: 'An all WBA final. The 16U team beat our 15U team 3-2.', img: 'gsl-champs-2023', alt: 'WBA players in teal hold a GSL Tournaments champion banner' },
    { y: '2023', t: '15U', what: 'Art Wright Memorial champions', d: 'Went 6-0, back to back champions.', img: 'art-wright-15u-2023', alt: 'WBA 15U with the Art Wright champions sign' },
    { y: '2023', t: '14U', what: 'Art Wright Memorial champions', d: 'The 14U team won the same tournament.', img: 'art-wright-14u-2023', alt: 'WBA 14U in tournament shirts with the champions sign' },
    { y: '2021', t: '16U', what: 'Idaho Border Battle champions', img: 'idaho-champs-2021', alt: 'WBA 16U in navy with the championship plaque raised' }
  ],
  moreTitles: [
    { img: 'art-wright-14u', alt: 'WBA 14U with the Art Wright Memorial Day Tournament champions sign', cap: '14U, Art Wright champions, 2022' },
    { img: 'first-and-second-13u', alt: 'Two WBA 13U teams with the tournament trophy', cap: '13U, when two WBA teams met in the final and finished first and second' },
    { img: 'pg-champs-1', alt: 'WBA players with a Perfect Game Northwest champions banner', cap: 'Perfect Game Northwest champions' },
    { img: 'pg-champs-2', alt: 'WBA team behind a Perfect Game Northwest champions banner', cap: 'Perfect Game Northwest champions' }
  ],

  /* WBA/gear */
  gear: [
    { n: 'Sublimated hoodie, navy', p: '$61.00', img: 'hoodie' }, { n: 'Cannon cage jacket', p: '$26.00', img: 'cage-jacket' },
    { n: 'Richardson Pulse cap, 5 colors', p: '$30.00', img: 'cap' }, { n: 'Training tee, navy or white', p: '$25.50', img: 'tee' },
    { n: 'W socks', p: '$20.00 plus tax', img: 'socks' }, { n: 'Team bag with name and number', p: '$100.00', img: 'bag' }
  ],

  /* WBA/faq */
  faq: [
    ['What does it cost?', 'It depends on the age group and on how far the team travels. The price covers the 10 month season, and players can use the facilities on their own time too. Ask us for this year\'s number for your player\'s age.'],
    ['How often do teams practice?', 'Two or three times a week, led by the training coaches together with the team coaches. Off-season is fundamentals: hitting days, throwing days, catchers\' training, infield and outfield.'],
    ['How big are the rosters?', '8U to 12U carry 13 or 14 players, 13U and 14U carry 14 or 15, 15U and 16U carry 16 to 18, and 18U carries 18 to 22. Older teams play more innings on bigger fields, so they need more pitching.'],
    ['Can players play other sports?', 'Yes. We believe the more sports a child plays, the more well rounded they will be. We are friendly to Little League and Pony too. We ask that players get to as many practices as they can.'],
    ['Where do teams practice?', 'Indoors at Go Time Athletics in Georgetown and West Seattle, and on local fields when the weather allows.'],
    ['Where are the games?', 'Mostly around Puget Sound, from Everett to Tacoma. Some teams travel to Centralia, Yakima, Spokane, the Tri-Cities, Pullman and Oregon.'],
    ['Are private lessons extra?', 'Yes, and WBA players get 15% off the regular lesson price.']
  ]
};

/* picture sizes, so the page never jumps. A third value of 0 means there is no small version. */
window.WBA.dim = {"arizona-bp": [922, 813], "arizona-team": [960, 720], "art-wright-14u-2023": [1024, 768], "art-wright-14u": [1300, 705], "art-wright-15u-2023": [432, 288, 0], "birthday-cards": [1200, 900], "cages": [1300, 867], "camp": [1024, 768], "catching-young": [1024, 769], "catching": [1024, 769], "celebration": [866, 577], "first-and-second-13u": [901, 871], "girls-12u": [1024, 768], "gsl-champs-2023": [1016, 710], "hitting": [894, 631], "hittrax": [768, 776], "idaho-champs-2021": [920, 600], "infield": [886, 886], "night-huddle": [1024, 768], "pg-champs-1": [895, 877], "pg-champs-2": [886, 886], "pitching-talk": [1024, 768], "signing-2023": [432, 329, 0], "team-2023": [1039, 740], "throwing": [1024, 768], "tryouts": [1229, 690], "turf": [1200, 900], "wcp-champs-2024": [1229, 670], "winter-2": [1300, 975], "winter": [1300, 797]};
