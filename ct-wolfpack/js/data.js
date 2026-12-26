/* CT Wolfpack: facts the pages use. S = https://ctwolfpack.com. Read Dec 25, 2026. */
window.CTW = {
  club: { name: 'Connecticut Wolfpack', short: 'CT Wolfpack' },           // S/ (footer and headings)
  // S/9u-12u-spring-2025/ prints "Contact Chrisfournier@ctwolfpack.com Cell: 203-257-4747"
  contact: { who: 'Chris Fournier', role: 'Program Director', cell: '203-257-4747', email: 'chrisfournier@ctwolfpack.com' },
  // S/our-facility/ (hours, facility phone); the street address is on the 2027 winter flyer, S/2024-winter-training-ages-5-8u/
  building: { name: 'The Batting Cage', street: '420 Canfield Avenue', town: 'Bridgeport, CT 06605', phone: '203-259-2255',
    hours: 'Monday to Friday 3\u00a0to\u00a09\u00a0PM, Saturday and Sunday 10\u00a0AM to 6\u00a0PM' },
  // S/our-facility/ and S/our-facility/rentals/ print the same hours. day 0 is Sunday.
  hours: [['Monday','3 to 9 PM',1],['Tuesday','3 to 9 PM',2],['Wednesday','3 to 9 PM',3],['Thursday','3 to 9 PM',4],['Friday','3 to 9 PM',5],['Saturday','10 AM to 6 PM',6],['Sunday','10 AM to 6 PM',0]],
  // Linked from S/contact-us/ (Instagram). Facebook: the club's current page, see _work/fb/NOTES.md
  social: { instagram: 'https://www.instagram.com/the_batting_cage/', facebook: 'https://www.facebook.com/profile.php?id=100063568180534' },

  // 2027 flyers: S/9u-12u-spring-2025/ , S/14u-16u-fall-2025/ , S/13u-spring-summer-2025/ , S/9u-13u-fall-2025/ , S/14u-summer-2025/
  // (the addresses are old, the flyers on them say 2027). Uniforms cost extra. Every flyer includes unlimited facility use.
  // from and to are month, day: the season wall on programs.html is drawn from them.
  // photo: only a picture whose banner or post names that age.
  programs: [
    { id: '8u-12u',     age: '8U to 12U', season: 'Spring',            dates: 'March 15 to June 13',  games: '18+ games',      price: 2950, use: 'through June 2027', reg: 'April 1', from: [3,15], to: [6,13],
      has: ['A practice outdoors every week'],
      photo: ['t-10u-heat-2025', 1085, 1086, 'Our 10U with the Beat the Heat banner, Diamond Nation, 2025'] },
    { id: '13u',        age: '13U',       season: 'Spring and Summer', dates: 'March 15 to June 27',  games: '30+ games',      price: 3450, use: 'through June 2027', reg: 'April 1', from: [3,15], to: [6,27],
      has: ['3 tournaments', '2 practices a week', 'Local games at Fairfield Country Day School'],
      where: 'The tournaments could be at Perfect Game in New York, Diamond Nation in New Jersey or the New England Baseball Complex in Massachusetts.',
      photo: ['t-13u-war-2025', 1300, 833, 'Our 13U Black, War at the Shore champions, 2025'] },
    { id: '14u-spring', age: '14U',       season: '8th Grade Spring',  dates: 'March 15 to May 31',   games: '20 to 30 games', price: 2950, use: 'through May 2027', reg: 'April 1', from: [3,15], to: [5,31],
      has: ['4 tournaments', '2 practices a week', '8 local games at Fairfield Country Day School'],
      where: 'The tournaments could be at Perfect Game in New York or New Jersey, Diamond Nation in New Jersey or the New England Baseball Complex in Massachusetts.',
      photo: ['t-14u-pg-2026', 1300, 910, 'Our 14U, Perfect Game New England Champions, May 2026'] },
    { id: '14u-summer', age: '14U',       season: 'Summer',            dates: 'June 1 to August 1',   games: '20 to 30 games', price: 2950, use: 'through August 2027', reg: 'April 1', from: [6,1], to: [8,1],
      has: ['5 tournaments', '2 practices a week', '6 to 8 local games at Fairfield Country Day School'] },
    { id: '17u',        age: '17U',       season: 'Summer',            dates: 'June 1 to August 10',  games: '30 to 40 games', price: 3950, use: 'through August 2027', reg: 'May 31', from: [6,1], to: [8,10],
      has: ['7 tournaments', '2 outdoor practices a week'] }
  ],

  // Winter 2027 at The Batting Cage. Page and flyer agree: January 25 to March 14, no clinics February 15 to 21; ages 13 to 17 Saturdays January 30 to March 13.
  // S/2024-winter-training-ages-5-8u/ , -9-10u/ , -11-12u/ , -13-18u/ and the flyers on them (copies in _work/flyers: IMG_1386 to 1390, 1392, 1393).
  // days: 1 Monday to 6 Saturday. pick 'any' = one price for each day you choose, 'one' = choose one of the pairs.
  // The single dates shown on the page are counted from those printed start, end and closed days (six of each weekday).
  winter: { from: '2027-01-25', to: '2027-03-14', offFrom: '2027-02-15', offTo: '2027-02-21', ages: [
    { id: '5-8', age: '5 to 8', clinics: [
      { id: 'w58', name: 'Winter training', time: '4:45 to 5:45 PM', price: 299, days: [[1],[2],[3],[4]], more: 'Small groups by age. Throwing and catching stations, batting practice, drill work and fun games.' } ] },
    { id: '9-10', age: '9 to 10', clinics: [
      { id: 'w910', name: 'Hitting and fielding', time: '4:45 to 5:45 PM', price: 299, days: [[1],[2],[3],[4]], more: 'Midweek, in small groups.' },
      { id: 'w910s', name: 'Saturdays', price: 299, days: [[6]], opts: [['w910h', 'Hitting', '1:30 to 2:30 PM'], ['w910i', 'Infield defense', '2:30 to 3:30 PM'], ['w910c', 'Catching', '3:30 to 4:30 PM']], more: 'One, two or all three, back to back.' },
      { id: 'w910p', name: 'Arm care and pitching', time: '6 to 7 PM', price: 750, days: [[1,3],[2,4]], one: 1, more: 'Two nights a week. Warm up and recovery, video, Jaeger Bands, bullpens on the radar gun.' } ] },
    { id: '11-12', age: '11 to 12', clinics: [
      { id: 'w1112', name: 'Midweek clinic', time: '7 to 8 PM', price: 449, days: [[2],[3],[4]], more: '8 players at the most in each one.' },
      { id: 'w1112s', name: 'Saturdays', price: 299, days: [[6]], opts: [['w1112h', 'Hitting', '1:30 to 2:30 PM'], ['w1112i', 'Infield defense', '2:30 to 3:30 PM'], ['w1112c', 'Catching', '3:30 to 4:30 PM']], more: 'One, two or all three, back to back.' },
      { id: 'w1112p', name: 'Arm care and pitching', time: '6 to 7 PM', price: 750, days: [[1,3],[2,4]], one: 1, more: 'Two nights a week. Warm up and recovery, video, Jaeger Bands, bullpens on the radar gun.' } ] },
    { id: '13-17', age: '13 to 17', clinics: [
      { id: 'w1317h', name: 'Hitting', time: '12:30 to 1:30 PM', price: 299, days: [[6]], more: 'Video, tee work, front toss, batting practice, Hack Attack reps and HitTrax numbers.' },
      { id: 'w1317p', name: 'Arm care, velocity, strength', time: '7 to 8 PM', price: 750, days: [[1,3],[2,4]], one: 1, more: 'Two nights a week. Drill work for velocity, video, Jaeger Bands, bullpens on the radar gun.' } ] }
  ] },
  // S/strength-conditioning/ and its flyer (IMG_1391): $199 a month, December to March, Monday to Thursday 6 to 7 or 7 to 8 PM, closed December 21 to January 3 and February 15 to 21
  strength: { price: 199, months: [['January', 'from January 4'], ['February', 'closed February 15 to 21'], ['March', '']], days: ['Monday','Tuesday','Wednesday','Thursday'], times: ['6 PM','7 PM'] },
  // S/our-facility/rentals/ and the price board picture on it. 10 pitches a turn.
  turns: [['Single', 1, 5], ['Double', 8, 30], ['Triple', 16, 50], ['Home Run', 24, 75], ['Grand Slam', 60, 120]],
  tunnels: [['30 minutes', 40], ['60 minutes', 65], ['30 minutes with HitTrax or Trackman', 65], ['60 minutes with HitTrax or Trackman', 100]],
  membership: 199,
  // S/our-facility/private-lessons/ and LeagueApps product 73089. 30 minutes, one on one. Packages run out a year after you buy them. 24 hours to cancel.
  lessons: [[1, 80], [6, 450], [12, 840], [24, 1560], [48, 2880], [72, 3960]],

  // S/alumni/ headed "all commits". Their order. Only college spellings corrected (Stonehill, Wake Forest, St. John's).
  colleges: [
    ['Aidan Stern','Trinity'],['Gabe Baber','Western New England'],['Garrett Stonehouse','Elon'],['Andrew Fortunato','Bates'],
    ['Jason Gaudio','Trinity'],['Harry Tavella','Salve Regina'],['Greg Naar','UConn Avery Point'],['Owen Kalagher','Lesley University'],
    ['Jared Maloney','SMU'],['Ryan Meury','Columbia'],['Will Lucas','UConn'],['Sam Loda','Central Connecticut'],
    ['Mike Torniero','Central Connecticut'],['Luke McDonald','University of Tampa'],['David Yourke','Wofford'],['Reece Maniscalco','Wofford'],
    ['Giacomo Brancato','Fairfield University'],['Tom Ryan','Fairfield University'],['Nathan Panzer','Maryland'],['Mike Ianazzo','Maryland'],
    ['Christian Smith','Quinnipiac University'],['Mathew Vivona','Stonehill'],['Chad Knight','Duke'],['Ben Casparius','North Carolina / UConn'],
    ['Dillon Lifreri','UNC Wilmington'],['Reece Mascolo','Wake Forest'],['Chase Mascolo','Wake Forest'],['Griffin Polley','James Madison'],
    ['Jack Passeck','Gettysburg'],['Will Stellato','Gettysburg'],['Andrew Oppenheimer','Union'],['Ryan Cowles','Union'],
    ['Pierce Cowles','Quinnipiac University'],['Garrett Larson','Yale'],['Chris Saladin','Yale'],['Enzo Steffanoni','Harvard / UConn Grad'],
    ['Matt Longo','Sacred Heart University'],['Richie Kerstetter','St. Joseph’s'],['Andrew Castelluccio','St. John’s'],['Tyler Wincig','Bucknell'],
    ['Peter Marren','Georgetown'],['Richard Brereton','Emory / Duke'],['Tyler Daly','Bucknell'],['John Hietzman','Quinnipiac']
  ],
  // 2024 World Series: https://citylifestyle.com/articles/from-wrecker-to-world-series-champ
  worldSeries: { name: 'Ben Casparius', line: 'He is on our college list. In 2024 he won a World Series with the Dodgers.' },
  // S/staff/mike-fournier/ : "Head Coach of the 2013 AAU Grand National Champions." "Head Coach of the 2014 Perfect Game BCS National Champions."
  titles: ['2013 AAU Grand National Champions', '2014 Perfect Game BCS National Champions'],
  // Photos and captions from the club's own Facebook page, one by one in _work/fb/NOTES.md; the banner in each picture names the event. The 2022 one is from S/ .
  // No age for the Seventh Inning Stretch and the wood bat team: the posts give none. Nobody is named.
  shelf: [
    { y: 2026, id: 'pg', img: 't-14u-pg-2026', w: 1300, h: 910, age: '14U', name: 'Perfect Game New England Champions', when: 'May 2026', more: 'Won at the New England Baseball Complex in Northborough, Massachusetts. The two plates in the back row say MVP and MVPitcher.', alt: 'Eleven 14U players and a coach at night with the Perfect Game New England Champions banner and a silver cup' },
    { y: 2026, id: 'stretch', img: 't-seventh-inning-2026', w: 1258, h: 945, age: '', name: 'Seventh Inning Stretch Champions', when: '2026', more: 'Sports at the Beach, Rehoboth Beach, Delaware. Five wins in a row to take it.', alt: 'Players in black Pack jerseys biting their medals, with three coaches' },
    { y: 2025, id: 'war', img: 't-13u-war-2025', w: 1300, h: 833, age: '13U Black', name: 'War at the Shore Champions', when: '2025', more: 'The Super Regional.', alt: '13U players and three coaches behind a big red War at the Shore 2025 Champions banner' },
    { y: 2025, id: 'ws25', img: 't-13u-world-series-2025', w: 1085, h: 1085, age: '13U', name: 'Youth World Series, Nation Silver Bracket Champions', when: '2025', more: 'Diamond Nation, New Jersey.', alt: '13U players in red with four coaches and the Youth World Series Champions banner' },
    { y: 2025, id: 'dad', img: 't-13u-fathers-day-2025', w: 1300, h: 810, age: '13U', name: 'Father\u2019s Day Classic Champions', when: '2025', more: 'Diamond Nation, New Jersey, under the lights.', alt: '13U players and three coaches at night with the Father\u2019s Day Classic Champions banner' },
    { y: 2025, id: 'aug', img: 't-10u-august-2025', w: 1125, h: 1057, age: '10U', name: 'August Showdown Champions', when: '2025', more: 'Diamond Nation, New Jersey.', alt: '10U players in red with two coaches and the August Showdown Champions banner' },
    { y: 2025, id: 'heat', img: 't-10u-heat-2025', w: 1085, h: 1086, age: '10U', name: 'Beat the Heat Champions', when: '2025', more: 'Diamond Nation, New Jersey.', alt: '10U players in red with a coach and the Beat the Heat Champions banner' },
    { y: 2024, id: 'ws24', img: 't-13u-world-series-2024', w: 1300, h: 888, age: '13U', name: 'Diamond Nation Youth World Series Champions', when: '2024', more: 'They are holding up their rings.', alt: '13U players holding up their rings, with three coaches and the Diamond Nation Youth World Series Champions banner' },
    { y: 2024, id: 'wood', img: 't-wood-bat-2024', w: 1300, h: 838, age: '', name: 'Columbus Day Wood Bat Challenge Champions', when: '2024', more: 'Connecticut Sportsplex. Wood bats on the plate.', alt: 'Players in black Wolfpack jerseys with medals, wood bats and a home plate award, and two coaches' },
    { y: 2024, id: 'elite', img: 't-10u-elite-2024', w: 1300, h: 870, age: '10U', name: '10U Elite Champions', when: '2024', more: 'Played at North End Little League in Bridgeport.', alt: '10U players with a trophy each, one big trophy on home plate, and two coaches' },
    { y: 2022, id: 'estl', img: 't-10u-estl-2022', w: 1400, h: 787, age: '10U', name: 'ESTL Shoot Out Tournament Champions', when: '2022', more: 'Rain and all.', alt: 'Ten 10U players holding small trophies in the rain, with two coaches' }
  ],
  // The post is a video, so there is no photo (post of July 2026, _work/fb/NOTES.md)
  beachBash: { age: '13U', name: 'War at the Shore Beach Bash Champions', when: 'July 2026' },
  // Intro line on the club's Facebook page, counted for Connecticut and Florida together (_work/fb/NOTES.md)
  countedByClub: { national: 6, commits: '300+' },

  // S/about-us/our-staff/ and each person's own page. Families and home towns left off. Chris and Mike hold the same title.
  staff: {
    chris: { name: 'Chris Fournier', role: 'Program Director', facts: [
      ['2003', 'Gatorade Player of the Year in Connecticut.'],
      ['College', 'Notre Dame, then George Mason. As a junior at George Mason he hit .369 with 14 homers, 20 doubles and 53 RBI, and stole 13 bases.'],
      ['2007', 'Drafted by the New York Mets in the 16th round.'] ] },
    mike: { name: 'Mike Fournier', role: 'Program Director', facts: [
      ['High school', 'Fairfield Ludlowe High. First team All-State, All-Conference and the Connecticut Post All-Star team.'],
      ['College', 'St. Petersburg Junior College, then Fairfield University.'],
      ['2013 and 2014', 'Head coach of the 2013 AAU Grand National Champions and the 2014 Perfect Game BCS National Champions.'] ] },
    garrett: { name: 'Garrett Stonehouse', role: 'Director of Recruiting & Player Development' },
    eric: { name: 'Eric Hurley', role: 'Program advisor / Coach (Florida)' }
  }
};
