/* Heart of Illinois Basketball. Every block says where it was read. Site = https://www.heartofillinoisbasketball.com, read Dec 25, 2026.
   Players in 14U and younger, and anybody who was in 8th grade or lower in spring 2025, are first name and last initial everywhere, and their page address is not written down here.
   Teams and the college list are written by _work/tools/data.py out of _work/facts.md, so no name was typed twice. */
window.HOI = {
  name: 'Heart of Illinois Basketball',
  // Source: /contact-1 and the site footer
  contact: { person: 'Riley Gardner', role: 'Program Director', phone: '309-645-4204', tel: '+13096454204', email: 'rgardner@heartofillinoisbasketball.com', mail: 'P.O. Box 3743, Peoria, IL' },
  // Source: links on the club's own site
  social: { Facebook: 'https://www.facebook.com/HeartofIllinoisbasketball', Instagram: 'https://www.instagram.com/heartofillinoisbball/' },
  // Source: /2027-tryouts and its product pages. All in Peoria, all $10. Grade means the grade the player is in now.
  gym: { name: 'Lakeview Recreation Center', street: '1013 W Lake Ave', city: 'Peoria', zip: '61614' },
  fee: '$10',
  tryouts: [
    { who: 'girls', from: 3, to: 5, days: [{ d: '2027-02-28', t: '1:00 to 2:15 pm' }, { d: '2027-03-07', t: '3:15 to 4:30 pm' }], checkin: 'Check in 30 minutes early.' },
    { who: 'girls', from: 6, to: 8, days: [{ d: '2027-01-03', t: '2:30 to 3:45 pm' }, { d: '2027-01-10', t: '2:30 to 3:45 pm' }], checkin: 'Check in 30 minutes early.' },
    { who: 'girls', from: 9, to: 11, days: [{ d: '2027-03-07', t: '11:00 am to 1:00 pm' }], checkin: 'Check in at 10:45 am.' },
    { who: 'boys', from: 3, to: 5, days: [{ d: '2027-02-28', t: '2:30 to 3:45 pm' }, { d: '2027-03-07', t: '4:45 to 6:00 pm' }], checkin: 'Check in 30 minutes early.' },
    { who: 'boys', from: 6, to: 8, days: [{ d: '2027-02-07', t: '1:00 to 2:30 pm' }, { d: '2027-02-14', t: '1:00 to 2:30 pm' }], checkin: 'Check in 30 minutes early.' }
  ],
  // Source: /2027-tryouts/2027-girls-bloomingtonnormal-tryouts-current-6th-7th-grades. The page says to email Riley if you missed it.
  bn: { who: 'girls', from: 6, to: 7, d: '2026-12-13', t: '3:00 to 5:00 pm', gym: 'Kingsley Jr. High', street: '303 Kingsley St.', city: 'Normal', zip: '61761', coach: 'Steve Wood' },
  // Home page, section two. Source: facebook.com/HeartofIllinoisbasketball, posts of May 10, 2026 (HOI High School, Titanium Division, Blono Summer Jam, Shirk Center, Bloomington)
  // and July 19, 2026 (17u 11-0 in Select40 League Play). FULL HEART CAN'T LOSE is printed on the 2025 warm-ups.
  // 'over 70 Central Illinois cities': /contact-1. Grades: /tryoutfaqs
  summer2026: { u17: '11 and 0', league: 'Select 40 league play' },

  // Fees and season. Source: /tryoutfaqs and /2027-tryouts
  fees: [
    { p: '$10', t: 'to try out', s: 'It pays for the gym. It\u2019s not refundable.' },
    { p: '$300 to $500', t: '3rd to 8th grade', s: 'Girls and boys, for the season.' },
    { p: '$500 to $650', t: 'Competitive and Exposure girls', s: 'It depends on the team.' }
  ],
  // The season chart on how.html is worked out in pages.js from the tryout dates above and these lines. Source: /tryoutfaqs
  // (practice 1 to 2 times a week March to May, then around tournaments; parent and player meeting typically the week after tryouts; Skill Sessions March to May for 3rd to 8th grade girls, during the week;
  // Wardle Youth League for 3rd to 7th grade on one week night in June; season ends with June for 3rd and 4th grade, early to mid July for everybody else; most tournaments are on weekends)
  season: {
    picked: 'Then teams get picked. Parents and players usually meet the week after.',
    practice: 'Once or twice a week to the end of May. After that it fits around tournaments.',
    // First March tournament on our own 2025 team pages, by grade: 13U and 14U National March 22, 15U to 17U March 29. Other grades print no first date.
    from: { 7: '2025-03-22', 8: '2025-03-22', 9: '2025-03-29', 10: '2025-03-29', 11: '2025-03-29' },
    games: 'Mostly on weekends.', endJune: '{His} season ends with June.', endJuly: '{She}\u2019s done early to mid July.',
    skill: 'During the week. Sign up for the ones {she} wants.', wardle: 'On a weeknight in June, 3rd to 7th grade.'
  },
  // Source: the four Zone Athletics size charts on /uniforms, inches, garment lying flat. Jersey: across the chest, front length. Shorts: hip to hip, outseam, inseam.
  // The womens jersey chart prints 23.35 for the XL length, shorter than the small. That is a slip on the chart, so the length for that one size is left for Riley to answer.
  sizes: {
    girls: { jersey: [['Youth XS', 13.8, 20.7], ['Youth S', 15, 22.25], ['Youth M', 16.15, 23.8], ['Youth L', 17.35, 25.8], ['Youth XL', 18.5, 27.75], ['Women\u2019s S', 17.75, 28], ['Women\u2019s M', 18.9, 28.75], ['Women\u2019s L', 20.1, 29.5], ['Women\u2019s XL', 21.25, 'Ask'], ['Women\u2019s 2XL', 22.45, 31.1], ['Women\u2019s 3XL', 23.6, 31.9]],
      shorts: [['Youth XS', 16.5, 15.35, 6.9], ['Youth S', 17.7, 15.75, 6.9], ['Youth M', 18.9, 16.15, 6.9], ['Youth L', 20, 16.54, 6.9], ['Youth XL', 21, 16.93, 6.9], ['Women\u2019s S', 21, 17.2, 6.9], ['Women\u2019s M', 22, 17.5, 6.9], ['Women\u2019s L', 23.25, 17.9, 6.9], ['Women\u2019s XL', 24.5, 18.2, 6.9], ['Women\u2019s 2XL', 25.5, 18.4, 6.9], ['Women\u2019s 3XL', 26.75, 18.75, 6.9]] },
    boys: { jersey: [['Youth XS', 13.8, 20.7], ['Youth S', 15, 22.25], ['Youth M', 16.15, 23.8], ['Youth L', 17.35, 25.8], ['Youth XL', 18.5, 27.75], ['Men\u2019s S', 19.3, 29.75], ['Men\u2019s M', 20.5, 30.7], ['Men\u2019s L', 21.65, 31.7], ['Men\u2019s XL', 22.85, 32.7], ['Men\u2019s 2XL', 24, 33.7], ['Men\u2019s 3XL', 25.2, 34.7]],
      shorts: [['Youth XS', 16.5, 15.35, 6.9], ['Youth S', 17.7, 15.75, 6.9], ['Youth M', 18.9, 16.15, 6.9], ['Youth L', 20, 16.54, 6.9], ['Youth XL', 21, 16.93, 6.9], ['Men\u2019s S', 22.5, 19.3, 8.8], ['Men\u2019s M', 23.6, 19.7, 8.8], ['Men\u2019s L', 24.8, 20.1, 8.8], ['Men\u2019s XL', 26, 20.5, 8.8], ['Men\u2019s 2XL', 27.2, 20.9, 8.8], ['Men\u2019s 3XL', 28.75, 21.25, 8.8]] }
  },

  // What the club has won. Sources, by year:
  // 2026, 2025, 2024: facebook.com/HeartofIllinoisbasketball, posts of July 19 and May 10, 2026; June 2 and May 29, 2025; Aug 5, 2024
  // 2020 to 2023 and the ones with no year: /about, "Continuous Achievements". 2020 final score: https://bluestarmedia.org/?p=25786 . 6 and 0: https://prepgirlshoops.com/2020/07/heart-of-illinois-tournament-review/
  titles: [
    { y: '2026', pic: ['img/titanium-2026.webp', 1139, 1058, 'Our high school team with the Titanium Division trophy. Blono Summer Jam, Shirk Center, Bloomington, May 9 and 10, 2026.'], w: [
      ['High school girls', 'Titanium Division champions, Blono Summer Jam'], ['17U', '11 and 0 in Select 40 league play'], ['16U', '10 and 1 in Select 40 league play'], ['17U and 16U', 'Top eight in the league, on to the Power24 finals bracket']] },
    { y: '2025', pic: ['img/t/10u-national.webp', 1440, 1312, '10U National with the Midwest Athletic Center banner, 2025.'], w: [
      ['17U National', '5 and 0 at The Clash, 5 and 0 at The Classic'], ['16U National', 'Second at the Prime Event, Westfield, Indiana'], ['14U National', 'Platinum champions, Raining 3\u2019s, East Peoria'], ['10U National', 'Champions, Midwest Athletic Center']] },
    { y: '2024', pic: ['img/p/bluestar-2024.webp', 1189, 828, '17U with the BlueStar League Division banner, 2024.'], w: [
      ['17U', 'BlueStar League Division champions'], ['17U', 'USJN Gateway champions'], ['16U', 'USJN Gateway champions'], ['15U Bloomington', 'USJN Windy City Division champions'], ['14U Black', 'Beyond the Baseline champions'], ['14U WCK', 'Gametime champions'], ['13U National', 'Platinum final four']] },
    { y: '2023', w: [['15U', 'Run for the Roses champions'], ['17U', 'Elite40 League final four']] },
    { y: '2022', w: [['13U', 'Nike Nationals champions'], ['17U', 'BlueStar League final four']] },
    { y: '2021', w: [['15U', 'Champions, The National Championships']] },
    { y: '2020', w: [['16U', 'BlueStar League champions, 54 to 51 in the final'], ['14U', 'BlueStar League champions'], ['17U', 'USJN Battle of the Programs champions'], ['14U', '6 and 0 at the Nike TOC']] }
  ],
  // Source: /about. The page prints these with no year.
  titlesNoYear: [['7th grade girls', 'AAU national champions, Division II'], ['6th grade girls', 'AAU national champions, Division II'], ['14U National', 'USJN Indy100 champions, playing 15U'], ['16U boys', 'NY2LA Invitational, Silver champions'], ['16U boys', 'Shaun Livingston Showcase champions'], ['16U boys', 'Baylor Classic champions']],
  // Source: Facebook post of June 2, 2025, "We had 22 Teams Compete at United Hoops in East Peoria". Only the finishes the post names.
  weekend: [
    ['14U Roehm', '14U Platinum', 1], ['11U Wood', '11U Platinum', 1], ['11U girls', '12U Silver', 1], ['14U Black boys', 'Black Division', 1], ['13U Holmes boys', 'Black Division', 1], ['13U Clark boys', 'Black Green Division', 1], ['11U Red', 'Bronze', 1], ['12U boys', 'Bronze', 1],
    ['13U National', '16U Platinum', 2], ['12U National', '13U Gold', 2], ['10U girls', '11U Platinum', 2], ['10U boys', 'Platinum', 2]
  ],

  // For college coaches. Source: the player's own page on the club site (/anna-mcglasson, /jada-brown). The rest come from the 15U to 17U rosters below.
  notes: {
    'Anna McGlasson': 'Started on varsity as a freshman and averaged a double double. All conference honorable mention in 2024. Trains all year, in the gym and in the weight room.',
    'Jada Brown': 'Strong inside with good footwork. She can step out behind the line and shoot it too.'
  },
  // Source: /kiarra-kilgore, /myawardle, /oliviacorson, /jayce-privia, /alumni-1. Katie Krupa checked on gocrimson.com
  alumniNotes: {
    'Kiarra Kilgore': 'Galesburg\u2019s record for points by a sophomore, 628, and by a junior, 744.',
    'Mya Wardle': 'IBCA First Team All-State, 2023.',
    'Olivia Corson': 'IBCA Second Team All-State, 2023.',
    'Jayce Privia': 'Two years running, IBCA 2A All-State honorable mention.'
  },

  // 2025 season. One array per player: number, name, height, position, class, high school. Schedule: event, dates, place, note. "did": Facebook posts of May 29, June 2 and June 9, 2025.
  teams: [
  // 17U National (Elite40): https://www.heartofillinoisbasketball.com/17u-national-e40, read Dec 25, 2026
  {"id": "17u-national", "name": "17U National", "side": "girls", "age": 17, "pics": [["17u-national", 1600, 1280]], "did": ["5 and 0 at The Clash. 5 and 0 again at The Classic.", "First in the 17U Elite40 league at the end of May."], "sched": [["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["The Clash", "April 25 to 27", "Hamilton, Ohio", ""], ["The Classic", "May 16 to 18", "Louisville, Kentucky", "Elite40 league stop"], ["Select Super Showcase", "July 10 to 12", "Hamilton, Ohio", ""], ["Run for the Roses Championships", "July 13 to 15", "Louisville, Kentucky", "Elite40 league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["1", "Kennedy Quinn", "", "PG/G", "2027", "Abingdon"], ["3", "Brianna Harms", "", "PG", "2026", "Roanoke-Benson"], ["4", "Jozalyn Kilgore", "", "F", "2027", "Galesburg"], ["20", "Avery Tibbs", "", "G", "2026", "Washington"], ["22", "Emy Wardle", "", "PG/G", "2027", "Peoria Notre Dame"], ["24", "Dalia DeJesus", "", "F", "2026", "Dee-Mack"], ["31", "Paige Selke", "", "G/F", "2027", "Morton"], ["44", "Jada Brown", "", "F", "2027", "Quincy"], ["55", "Abby VanMeenen", "", "F", "2027", "Morton"]]},
  // 17U NE2K: https://www.heartofillinoisbasketball.com/17u-ne2k, read Dec 25, 2026
  {"id": "17u-ne2k", "name": "17U NE2K", "side": "girls", "age": 17, "pics": [["17u-ne2k", 1600, 1280]], "did": [], "sched": [["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["Windy City Classic", "April 25 to 27", "Milwaukee, Wisconsin", ""], ["The Classic", "May 16 to 18", "Louisville, Kentucky", "NE2K league stop"], ["Run for the Roses Classic", "July 10 to 12", "Louisville, Kentucky", ""], ["Run for the Roses Championship", "July 13 to 15", "Louisville, Kentucky", "NE2K league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "NE2K league stop"]], "roster": [["3", "Anna McGlasson", "", "F", "2027", "Midland"], ["4", "Kalli Kahler", "", "G", "2027", "Maroa-Forsyth"], ["10", "Adalynn Elsbury", "", "PG/G", "2026", "Sherrard"], ["13", "Hayley Michaels", "", "G", "2026", "Normal Community"], ["16", "Isabel Khoury", "", "G", "2027", "Peoria Notre Dame"], ["22", "Maeghan Frye", "", "G", "2026", "Academy High"], ["23", "Madelyn Hamby", "", "G", "2026", "Quincy"], ["24", "Hailey Beck", "", "SG", "2026", "Peoria Notre Dame"], ["34", "Prescilla Rangel", "", "F", "2026", "Bettendorf"]]},
  // 16U National: https://www.heartofillinoisbasketball.com/16u-national, read Dec 25, 2026
  {"id": "16u-national", "name": "16U National", "side": "girls", "age": 16, "pics": [["16u-national", 1576, 1090]], "did": ["Second place at the Prime Event in Westfield, Indiana."], "sched": [["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["The Clash", "April 25 to 27", "Hamilton, Ohio", ""], ["The Classic", "May 16 to 18", "Louisville, Kentucky", "Elite40 league stop"], ["Select Super Showcase", "July 10 to 12", "Hamilton, Ohio", ""], ["Run for the Roses Championships", "July 13 to 15", "Louisville, Kentucky", "Elite40 league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["1", "Ella Herchenroder", "", "PG/G", "2027", "Galesburg"], ["2", "Weslee J.", "", "PG/G", "2029", ""], ["3", "Grace Herchenroder", "", "PG/G", "2027", "Galesburg"], ["4", "Taylor Herchenroder", "", "G", "2027", "Galesburg"], ["5", "Baylie Nena", "", "F", "2028", "Metamora"], ["11", "Maci H.", "", "G", "2029", ""], ["20", "Jozalyn Kilgore", "", "F", "2027", "Galesburg"], ["23", "Delayna Linthicum", "", "G", "2027", "Brimfield"], ["24", "Abby VanMeenen", "", "F", "2027", "Morton"], ["31", "Paige Selke", "", "G/F", "2027", "Morton"], ["45", "Cora Heinz", "", "F", "2027", "Peoria Notre Dame"]]},
  // 16U Black: https://www.heartofillinoisbasketball.com/16u-black, read Dec 25, 2026
  {"id": "16u-black", "name": "16U Black", "side": "girls", "age": 16, "pics": [["16u-black", 1600, 1280]], "did": [], "sched": [["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["The Classic", "May 16 to 18", "Louisville, Kentucky", "Elite40 league stop"], ["United Hoops", "June 21 to 22", "East Peoria, Illinois", ""], ["Run for the Roses Championships", "July 13 to 15", "Louisville, Kentucky", "Elite40 league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["13", "Caroline Elam", "", "G/F", "2027", "Peoria Notre Dame"], ["16", "Izzie Khoury", "", "G", "2027", "Peoria Notre Dame"], ["18", "Anna Abenroth", "", "G/SG", "2027", "Dunlap"], ["19", "Sylvia Thornton", "", "G/F", "2027", "Peoria Heights"], ["21", "Riley Durbin", "", "G", "2027", "Dee-Mack"], ["23", "Micaela Bowling", "", "G", "2027", "Normal West"], ["25", "Jalyn Ledbetter", "", "PG/G", "2027", "Metamora"]]},
  // 15U National: https://www.heartofillinoisbasketball.com/15u-national, read Dec 25, 2026
  {"id": "15u-national", "name": "15U National", "side": "girls", "age": 15, "pics": [["15u-national", 1600, 1220]], "did": [], "sched": [["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["The Clash", "April 25 to 27", "Hamilton, Ohio", ""], ["The Classic", "May 16 to 18", "Louisville, Kentucky", "Elite40 league stop"], ["Select Super Showcase", "July 10 to 12", "Hamilton, Ohio", ""], ["Run for the Roses Championships", "July 13 to 15", "Louisville, Kentucky", "Elite40 league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["00", "Eleanor Johnson", "", "G/F", "2028", "Galesburg"], ["5", "Baylie Nena", "", "F", "2028", "Metamora"], ["11", "Demi McCullough", "", "G/SG", "2028", "Gibson City"], ["13", "Izabelle Keller", "", "G", "2028", "Morton"], ["14", "Izzy Kennedy", "", "G", "2028", "Galesburg"], ["20", "Brinlea Liebendorfer", "", "F", "2028", "Tri Valley"], ["22", "Natalie Strode", "", "G/F", "2028", "Canton"], ["23", "Kaylee Magenheimer", "", "PG/SG", "2028", "Tri Valley"], ["25", "Justine E.", "", "PG/SG", "2029", ""], ["33", "Brayleigh Van Ness", "", "F", "2028", "East Peoria"], ["44", "Penelope Drake", "", "G/F", "2028", "Morton"]]},
  // 15U Wylder, Corwin & Kelly: https://www.heartofillinoisbasketball.com/15u-wck, read Dec 25, 2026
  {"id": "15u-wck", "name": "15U Wylder, Corwin & Kelly", "side": "girls", "age": 15, "pics": [["15u-wck", 1080, 950]], "did": [], "sched": [["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["United Hoops", "April 12 to 13", "Jacksonville, Illinois", ""], ["USJN Windy City", "April 25 to 27", "Milwaukee, Wisconsin", ""], ["United Hoops", "May 10 to 11", "Bloomington, Illinois", ""], ["USJN Mid America Challenge", "May 16 to 18", "Bettendorf, Iowa", ""], ["One Day Shootout", "July 6", "Aurora, Illinois", ""], ["United Hoops", "July 11 to 13", "Bloomington, Illinois", ""], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["3", "Braelyn Ellison", "", "PG/G", "2028", "Normal West"], ["5", "Annelise Oliver", "", "C/F", "2028", "Normal Community"], ["11", "Macie Owen", "", "G", "2028", "Monticello"], ["22", "Lily Wettstein", "", "G", "2028", "El Paso Gridley"], ["23", "Kami W.", "", "PG/G", "2029", ""], ["30", "Avery Wood", "", "G", "2028", "Normal Community"], ["33", "Elizabeth Kaeser", "", "SG", "2028", "Normal West"], ["34", "Kenley Nichols", "", "G", "2028", "Normal West"], ["45", "Millie Uphoff", "", "F", "2028", "El Paso Gridley"]]},
  // 15U Black: https://www.heartofillinoisbasketball.com/15u-black, read Dec 25, 2026
  {"id": "15u-black", "name": "15U Black", "side": "girls", "age": 15, "pics": [["15u-black", 1600, 1150]], "did": [], "sched": [["USJN Windy City", "April 25 to 27", "Milwaukee, Wisconsin", ""], ["USJN Gateway Challenge", "May 10 to 11", "St. Louis, Missouri", ""], ["USJN Mid America Challenge", "May 16 to 18", "Bettendorf, Iowa", ""], ["United Hoops", "July 5 to 6", "Bloomington, Illinois", ""], ["Run for the Roses Classic", "July 10 to 12", "Louisville, Kentucky", ""], ["One Day Shootout", "July 19 to 20", "Aurora, Illinois", ""]], "roster": [["4", "Kennedi Craig", "", "G", "2028", "Olympia"], ["7", "Ryleigh Hopwood", "", "G/SG", "2028", "Dunlap"], ["10", "Jade Conlee", "", "G", "2028", "Elmwood"], ["11", "Tenley Kurtenbach", "", "G", "2028", "Prairie Central"], ["14", "Izzy Kennedy", "", "PG/G", "2028", "Galesburg"], ["22", "Natalie Strode", "", "G/F", "2028", "Canton"], ["23", "Lenay White", "", "G", "2028", "Morton"], ["32", "Annetee Brand", "", "G/F", "2028", "Illinois Valley Central"], ["44", "Camryn Cooley", "", "G/F", "2028", "Peoria Richwoods"]]},
  // 14U National: the team's own page on the club site, read Dec 25, 2026
  {"id": "14u-national", "name": "14U National", "side": "girls", "age": 14, "pics": [["14u-national", 1600, 923], ["../p/raining-2025", 1257, 946]], "did": ["Platinum champions at Raining 3’s in East Peoria, April 5 and 6."], "sched": [["United Hoops", "March 22 to 23", "East Peoria, Illinois", ""], ["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["United Hoops", "April 5 to 6", "East Peoria, Illinois", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["The Clash", "April 25 to 27", "Hamilton, Ohio", ""], ["United Hoops", "May 10 to 11", "Bloomington, Illinois", ""], ["United Hoops", "June 21 to 22", "East Peoria, Illinois", ""], ["United Hoops", "July 5 to 6", "Bloomington, Illinois", ""], ["Run for the Roses Championships", "July 13 to 15", "Louisville, Kentucky", "Elite40 league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["2", "Weslee J.", "", "PG/G", "2029", ""], ["3", "Myah S.", "", "PG", "2029", ""], ["4", "Lily B.", "", "G/F", "2029", ""], ["10", "Lily P.", "", "G", "2029", ""], ["11", "Maci H.", "", "G", "2029", ""], ["13", "Nilah R.", "", "PG/G", "2030", ""], ["22", "Khloe P.", "", "G/SG", "2029", ""], ["23", "Alanna R.", "", "G/F", "2029", ""], ["24", "Adelyn C.", "", "G/F", "2029", ""], ["30", "Maddie P.", "", "G", "2029", ""], ["31", "Magnolia L.", "", "F", "2029", ""], ["33", "Addison P.", "", "F", "2029", ""]]},
  // 14U Wolf: the team's own page on the club site, read Dec 25, 2026
  {"id": "14u-wolf", "name": "14U Wolf", "side": "girls", "age": 14, "pics": [["14u-wolf", 650, 487]], "did": [], "sched": [["United Hoops", "February 1 to 2", "Jacksonville, Illinois", ""], ["One Day Shootout", "March 1 to 2", "Aurora, Illinois", ""], ["One Day Shootout", "April 5", "Aurora, Illinois", ""], ["USJN Windy City", "April 25 to 27", "Milwaukee, Wisconsin", ""], ["USJN Gateway Challenge", "May 10 to 11", "St. Louis, Missouri", ""], ["United Hoops", "July 5 to 6", "Bloomington, Illinois", ""], ["United Hoops", "July 11 to 13", "Bloomington, Illinois", ""], ["One Day Shootout", "July 19 to 20", "Aurora, Illinois", ""]], "roster": [["3", "Kinley M.", "", "G", "2029", ""], ["6", "Adia W.", "", "G", "2029", ""], ["10", "Ava A.", "", "G", "2029", ""], ["13", "Violet K.", "", "G/F", "2029", ""], ["14", "Maddie W.", "", "PG/G", "2029", ""], ["20", "Addisyn D.", "", "PG", "2029", ""], ["25", "Paige P.", "", "G/F", "2029", ""], ["34", "Eden S.", "", "G/F", "2029", ""], ["44", "Khloe S.", "", "F", "2030", ""]]},
  // 14U Black: the team's own page on the club site, read Dec 25, 2026
  {"id": "14u-black", "name": "14U Black", "side": "girls", "age": 14, "pics": [["14u-black", 1422, 1440]], "did": [], "sched": [["USJN Windy City", "April 25 to 27", "Milwaukee, Wisconsin", ""], ["United Hoops", "", "Peoria and Bloomington", ""], ["Run for the Roses Classic", "July 10 to 12", "Louisville, Kentucky", ""]], "roster": [["1", "Marleigh S.", "", "G", "2029", ""], ["2", "Ava M.", "", "G", "2029", ""], ["11", "Paisley B.", "", "G", "2029", ""], ["14", "Lyla L.", "", "G", "2029", ""], ["20", "Ainsley B.", "", "G", "2029", ""], ["22", "Aubrey H.", "", "G/F", "2029", ""], ["24", "Amelia J.", "", "G/F", "2029", ""], ["34", "Brooklyn C.", "", "G", "2029", ""], ["44", "Daisy S.", "", "G/SG", "2029", ""]]},
  // 14U Roehm: the team's own page on the club site, read Dec 25, 2026
  {"id": "14u-roehm", "name": "14U Roehm", "side": "girls", "age": 14, "pics": [["14u-roehm", 1080, 990]], "did": ["14U Platinum champions at United Hoops in East Peoria."], "sched": [["One Day Shootout", "", "Aurora and Romeoville", ""], ["United Hoops", "", "Peoria and Bloomington", ""]], "roster": [["2", "Avery R.", "", "", "2029", ""], ["6", "Adia W.", "", "", "2029", ""], ["11", "Cambria C.", "", "", "2029", ""], ["11", "Erin U.", "", "", "2029", ""], ["14", "Quinn G.", "", "", "2029", ""], ["20", "Bella R.", "", "", "2029", ""], ["20", "Kennedy L.", "", "", "2029", ""], ["21", "Emma B.", "", "", "2029", ""], ["22", "Tenley B.", "", "", "2029", ""], ["24", "Addi C.", "", "", "2030", ""], ["25", "Kylee E.", "", "", "2029", ""], ["30", "Jaylie H.", "", "", "2029", ""], ["45", "Myra S.", "", "", "2029", ""]]},
  // 14U Red: the team's own page on the club site, read Dec 25, 2026
  {"id": "14u-red", "name": "14U Red", "side": "girls", "age": 14, "pics": [], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["1", "Mila D.", "", "", "2029", ""], ["3", "Emmy A.", "", "", "2029", ""], ["5", "Peyton S.", "", "", "2029", ""], ["7", "Shyanne S.", "", "", "2029", ""], ["11", "Grace K.", "", "", "2029", ""], ["14", "Ella B.", "", "", "2029", ""], ["15", "Reese D.", "", "", "2029", ""], ["22", "Aubrey H.", "", "", "2029", ""], ["25", "Taylor H.", "", "", "2029", ""]]},
  // 13U National: the team's own page on the club site, read Dec 25, 2026
  {"id": "13u-national", "name": "13U National", "side": "girls", "age": 13, "pics": [["13u-national", 1600, 1160]], "did": ["Second place in 16U Platinum at United Hoops in East Peoria. They were a 13U team."], "sched": [["United Hoops", "March 22 to 23", "East Peoria, Illinois", ""], ["Proving Ground", "March 29 to 30", "Westfield, Indiana", ""], ["United Hoops", "April 5 to 6", "East Peoria, Illinois", ""], ["Prime Event Midwest", "April 12 to 13", "Westfield, Indiana", ""], ["The Clash", "April 25 to 27", "Hamilton, Ohio", ""], ["United Hoops", "May 10 to 11", "Bloomington, Illinois", ""], ["United Hoops", "June 21 to 22", "East Peoria, Illinois", ""], ["United Hoops", "July 5 to 6", "Bloomington, Illinois", ""], ["Run for the Roses Championships", "July 13 to 15", "Louisville, Kentucky", "Elite40 league stop"], ["The National Championships", "July 19 to 21", "Louisville, Kentucky", "Elite40 league stop"]], "roster": [["1", "Aly W.", "", "PG/G", "2031", ""], ["2", "Rosie N.", "", "G/F", "2030", ""], ["4", "Riley C.", "", "G/F", "2030", ""], ["8", "Isabella C.", "", "G/F", "2030", ""], ["10", "Allie L.", "", "PG/G", "2030", ""], ["11", "Serah M.", "", "PG/G", "2030", ""], ["13", "Nilah R.", "", "PG/G", "2030", ""], ["21", "Ellie P.", "", "G/F", "2031", ""], ["22", "Alyssa V.", "", "G", "2030", ""], ["24", "Brinley N.", "", "PG/G", "2030", ""], ["32", "Maci T.", "", "G", "2030", ""], ["33", "Payton S.", "", "G/F", "2030", ""]]},
  // 13U Black: the team's own page on the club site, read Dec 25, 2026
  {"id": "13u-black", "name": "13U Black", "side": "girls", "age": 13, "pics": [["13u-black", 940, 710]], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["4", "Riley R.", "", "", "2030", ""], ["5", "Kennleigh M.", "", "", "2030", ""], ["9", "Adella H.", "", "", "2030", ""], ["10", "Morghan J.", "", "", "2030", ""], ["15", "Paisley K.", "", "", "2030", ""], ["21", "Lilana G.", "", "", "2030", ""], ["22", "Maya Z.", "", "", "2030", ""], ["23", "Maggie B.", "", "", "2030", ""], ["24", "Alexis D.", "", "", "2030", ""], ["25", "Grace U.", "", "", "2030", ""], ["30", "Madelynn D.", "", "", "2030", ""]]},
  // 13U Red: the team's own page on the club site, read Dec 25, 2026
  {"id": "13u-red", "name": "13U Red", "side": "girls", "age": 13, "pics": [["13u-red", 1440, 1182]], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["2", "Cecilia L.", "", "", "2030", ""], ["3", "Jocelyn D.", "", "", "2030", ""], ["4", "Abby B.", "", "", "2030", ""], ["7", "Caroline M.", "", "", "2030", ""], ["10", "Ginger S.", "", "", "2030", ""], ["12", "Charlize H.", "", "", "2030", ""], ["13", "Kendall J.", "", "", "2030", ""], ["22", "Maya Z.", "", "", "2030", ""], ["14", "Amelia K.", "", "", "2030", ""], ["15", "Chidiebere A.", "", "", "2030", ""], ["20", "Nora R.", "", "", "2030", ""], ["21", "Brigid G.", "", "", "2030", ""], ["23", "Ellie C.", "", "", "2030", ""], ["25", "Kenna Z.", "", "", "2030", ""], ["31", "Hayden J.", "", "", "2030", ""], ["33", "Ellie S.", "", "", "2030", ""]]},
  // 12U National: the team's own page on the club site, read Dec 25, 2026
  {"id": "12u-national", "name": "12U National", "side": "girls", "age": 12, "pics": [["12u-national", 1166, 1440], ["12u-national-2", 1360, 1440]], "did": ["Second place in 13U Gold at United Hoops in East Peoria."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["2", "Kenadie B.", "", "", "2031", ""], ["9", "Rylie S.", "", "", "2031", ""], ["10", "Kailey P.", "", "", "2031", ""], ["11", "Piper H.", "", "", "2031", ""], ["12", "Sadie H.", "", "", "2031", ""], ["13", "Livy G.", "", "", "2031", ""], ["15", "Faith G.", "", "", "2031", ""], ["21", "Blakely B.", "", "", "2031", ""], ["22", "Addy S.", "", "", "2031", ""], ["32", "Taegan S.", "", "", "2031", ""], ["45", "Lola S.", "", "", "2031", ""]]},
  // 12U Black: the team's own page on the club site, read Dec 25, 2026
  {"id": "12u-black", "name": "12U Black", "side": "girls", "age": 12, "pics": [["12u-black", 1442, 1440]], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["1", "McKenzie J.", "", "", "2031", ""], ["2", "Elizabeth D.", "", "", "2031", ""], ["4", "Evie T.", "", "", "2031", ""], ["5", "Addy K.", "", "", "2031", ""], ["12", "Toni J.", "", "", "2031", ""], ["14", "Emma P.", "", "", "2031", ""], ["20", "Lena H.", "", "", "2031", ""], ["21", "Lucy M.", "", "", "2031", ""], ["22", "Harper B.", "", "", "2031", ""], ["23", "Ruby C.", "", "", "2031", ""], ["25", "Ava B.", "", "", "2031", ""], ["45", "Claire K.", "", "", "2031", ""]]},
  // 11U National: the team's own page on the club site, read Dec 25, 2026
  {"id": "11u-national", "name": "11U National", "side": "girls", "age": 11, "pics": [["11u-national", 1214, 1440]], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["2", "Hannah P.", "", "", "2032", ""], ["5", "Lucy L.", "", "", "2032", ""], ["7", "Johanna C.", "", "", "2032", ""], ["10", "Ella D.", "", "", "2032", ""], ["11", "Maeve C.", "", "", "2032", ""], ["12", "Paisley L.", "", "", "2032", ""], ["13", "Finley I.", "", "", "2032", ""], ["14", "Olivia S.", "", "", "2032", ""], ["15", "Sydney H.", "", "", "2032", ""], ["24", "Adalyn C.", "", "", "2032", ""], ["25", "Kate B.", "", "", "2032", ""]]},
  // 11U Black: the team's own page on the club site, read Dec 25, 2026
  {"id": "11u-black", "name": "11U Black", "side": "girls", "age": 11, "pics": [["11u-black", 1408, 1440]], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["1", "Scarlett M.", "", "", "2032", ""], ["5", "Maggie W.", "", "", "2032", ""], ["10", "Kaidence D.", "", "", "2032", ""], ["13", "Hadley G.", "", "", "2032", ""], ["14", "Margaret G.", "", "", "2032", ""], ["21", "Aria W.", "", "", "2032", ""], ["22", "Bailey B.", "", "", "2032", ""], ["24", "Ellie M.", "", "", "2032", ""], ["25", "Georgia W.", "", "", "2032", ""], ["32", "Iris S.", "", "", "2032", ""], ["52", "Scarlett C.", "", "", "2032", ""]]},
  // 11U Red: the team's own page on the club site, read Dec 25, 2026
  {"id": "11u-red", "name": "11U Red", "side": "girls", "age": 11, "pics": [["11u-red", 1368, 1440]], "did": ["Bronze champions at United Hoops in East Peoria."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["1", "Remi C.", "", "", "2032", ""], ["4", "Jalynn G.", "", "", "2032", ""], ["5", "Layiah R.", "", "", "2032", ""], ["6", "Maud N.", "", "", "2032", ""], ["8", "Emmie S.", "", "", "2032", ""], ["11", "Maci M.", "", "", "2032", ""], ["22", "Lexi F.", "", "", "2032", ""], ["25", "Skylar L.", "", "", "2032", ""], ["28", "Fallon S.", "", "", "2032", ""], ["42", "Arianna B.", "", "", "2032", ""]]},
  // 11U Wood: the team's own page on the club site, read Dec 25, 2026
  {"id": "11u-wood", "name": "11U Wood", "side": "girls", "age": 11, "pics": [["11u-wood", 1086, 1086], ["11u-wood-2", 1080, 1110]], "did": ["11U Platinum champions at United Hoops in East Peoria."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["4", "Malin M.", "", "", "2032", ""], ["5", "Kinley Z.", "", "", "2032", ""], ["6", "Grayson H.", "", "", "2032", ""], ["9", "Ellie M.", "", "", "2032", ""], ["10", "Ginny M.", "", "", "2032", ""], ["11", "Sydney W.", "", "", "2032", ""], ["15", "Aliyah G.", "", "", "2032", ""], ["22", "Sydney N.", "", "", "2032", ""], ["24", "Tessa C.", "", "", "2032", ""], ["26", "Emmy G.", "", "", "2032", ""]]},
  // 10U National: the team's own page on the club site, read Dec 25, 2026
  {"id": "10u-national", "name": "10U National", "side": "girls", "age": 10, "pics": [["10u-national", 1440, 1312], ["10u-national-2", 1440, 966]], "did": ["Tournament champions at the Midwest Athletic Center."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["1", "Mabel H.", "", "", "2033", ""], ["3", "Adrianna P.", "", "", "2034", ""], ["5", "Izzy N.", "", "", "2033", ""], ["20", "Donika C.", "", "", "2034", ""], ["21", "Aaliyah H.", "", "", "2033", ""], ["22", "Carter G.", "", "", "2033", ""], ["23", "Olivia W.", "", "", "2033", ""], ["24", "Mila W.", "", "", "2033", ""], ["27", "Harper D.", "", "", "2033", ""], ["30", "Kensley S.", "", "", "2033", ""], ["34", "Hayden M.", "", "", "2033", ""], ["35", "Layton L.", "", "", "2033", ""]]},
  // 10U Black: the team's own page on the club site, read Dec 25, 2026
  {"id": "10u-black", "name": "10U Black", "side": "girls", "age": 10, "pics": [], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["2", "Grace B.", "", "", "2033", ""], ["4", "Rosa E.", "", "", "2033", ""], ["7", "Olivia H.", "", "", "2033", ""], ["8", "Cambria S.", "", "", "2033", ""], ["10", "Aubrey J.", "", "", "2033", ""], ["12", "Audrey M.", "", "", "2033", ""], ["24", "Mira S.", "", "", "2033", ""], ["25", "Baylee C.", "", "", "2033", ""], ["36", "Kinley F.", "", "", "2033", ""], ["", "Liliana R.", "", "", "2033", ""]]},
  // 9U Girls: the team's own page on the club site, read Dec 25, 2026
  {"id": "9u-girls", "name": "9U", "side": "girls", "age": 9, "pics": [], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["1", "Maya M.", "", "", "2034", ""], ["3", "Nora G.", "", "", "2034", ""], ["9", "Chiemena A.", "", "", "2034", ""], ["19", "Aarohi K.", "", "", "2034", ""], ["23", "Ella B.", "", "", "2034", ""], ["32", "Sawyer B.", "", "", "2034", ""], ["42", "Paisley F.", "", "", "2034", ""]]},
  // 14U Boys: the team's own page on the club site, read Dec 25, 2026
  {"id": "14u-boys", "name": "14U Boys", "side": "boys", "age": 14, "pics": [["14u-boys", 1080, 637]], "did": ["Second and third in the Platinum Division at United Hoops in Jacksonville, Illinois.", "Black Division champions at United Hoops in East Peoria."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["0", "Austin M.", "", "", "2029", ""], ["1", "Landon G.", "", "", "2029", ""], ["2", "JP P.", "", "", "2029", ""], ["2", "Aydin Y.", "", "", "2029", ""], ["3", "Niko B.", "", "", "2029", ""], ["4", "Drake R.", "", "", "2029", ""], ["7", "Max O.", "", "", "2029", ""], ["11", "Ayden H.", "", "", "2029", ""], ["12", "Herman H.", "", "", "2029", ""], ["13", "Teddy K.", "", "", "2029", ""], ["15", "Tommy W.", "", "", "2029", ""], ["20", "Mason S.", "", "", "2029", ""], ["23", "Alex P.", "", "", "2029", ""], ["24", "Jude L.", "", "", "2029", ""], ["55", "Fisher T.", "", "", "2029", ""], ["", "Hayden L.", "", "", "2029", ""], ["", "Max D.", "", "", "2029", ""]]},
  // 13U Boys: the team's own page on the club site, read Dec 25, 2026
  {"id": "13u-boys", "name": "13U Boys", "side": "boys", "age": 13, "pics": [["13u-boys", 1440, 1148], ["13u-boys-2", 1440, 1390], ["13u-boys-3", 1080, 790]], "did": ["Holmes: Black Division champions at United Hoops in East Peoria.", "Clark: Black Green Division champions the same weekend."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "groups": [["13U Holmes", [["1", "Cruz M.", "", "", "2030", ""], ["2", "Aiden D.", "", "", "2030", ""], ["7", "Trae H.", "", "", "2030", ""], ["8", "CJ L.", "", "", "2030", ""], ["11", "Luke H.", "", "", "2030", ""], ["14", "Jackson H.", "", "", "2030", ""], ["18", "John A.", "", "", "2030", ""], ["20", "Elie D.", "", "", "2030", ""], ["32", "Wes B.", "", "", "2030", ""]]], ["13U Clark", [["0", "Nolan B.", "", "", "2030", ""], ["1", "Kale P.", "", "", "2030", ""], ["2", "Levi M.", "", "", "2030", ""], ["3", "Andrew T.", "", "", "2030", ""], ["4", "Jason M.", "", "", "2030", ""], ["11", "Ethan G.", "", "", "2030", ""], ["12", "Landon B.", "", "", "2030", ""], ["15", "Braden K.", "", "", "2030", ""], ["16", "Pierre G.", "", "", "2030", ""], ["22", "Colton S.", "", "", "2030", ""], ["24", "Carter D.", "", "", "2030", ""], ["30", "Grant C.", "", "", "2030", ""], ["32", "Wes B.", "", "", "2030", ""], ["", "Camden V.", "", "", "2030", ""]]]]},
  // 12U Boys: the team's own page on the club site, read Dec 25, 2026
  {"id": "12u-boys", "name": "12U Boys", "side": "boys", "age": 12, "pics": [], "did": ["Bronze champions at United Hoops in East Peoria."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["0", "Gavin H.", "", "", "2031", ""], ["1", "Nick L.", "", "", "2031", ""], ["3", "Luca P.", "", "", "2031", ""], ["4", "Hayes K.", "", "", "2031", ""], ["5", "Brooks C.", "", "", "2031", ""], ["12", "Tyler M.", "", "", "2031", ""], ["13", "Noah K.", "", "", "2031", ""], ["20", "Liam A.", "", "", "2031", ""], ["22", "Oliver C.", "", "", "2031", ""], ["27", "Mason J.", "", "", "2031", ""], ["33", "Andrew P.", "", "", "2031", ""], ["40", "Brady B.", "", "", "2031", ""]]},
  // 11U Boys: the team's own page on the club site, read Dec 25, 2026
  {"id": "11u-boys", "name": "11U Boys", "side": "boys", "age": 11, "pics": [["11u-boys", 1440, 1094]], "did": [], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["0", "Kein S.", "", "", "2032", ""], ["1", "Dean C.", "", "", "2032", ""], ["2", "Dondrell A.", "", "", "2032", ""], ["3", "Mikhail J.", "", "", "2032", ""], ["4", "Will K.", "", "", "2032", ""], ["5", "Hudson C.", "", "", "2032", ""], ["9", "Cayson C.", "", "", "2032", ""], ["13", "Landon A.", "", "", "2032", ""], ["24", "Drew L.", "", "", "2032", ""], ["33", "Kyler D.", "", "", "2032", ""]]},
  // 10U Boys: the team's own page on the club site, read Dec 25, 2026
  {"id": "10u-boys", "name": "10U Boys", "side": "boys", "age": 10, "pics": [["10u-boys", 1440, 1236], ["10u-boys-2", 1440, 1268]], "did": ["Second place in Platinum at United Hoops in East Peoria."], "sched": [["United Hoops", "", "Jacksonville, Peoria and Bloomington", ""]], "roster": [["0", "Briggs C.", "", "", "2033", ""], ["1", "Max B.", "", "", "2033", ""], ["3", "William L.", "", "", "2033", ""], ["5", "Clayton S.", "", "", "2033", ""], ["8", "Maurice J.", "", "", "2033", ""], ["10", "Camden B.", "", "", "2033", ""], ["14", "Simon B.", "", "", "2033", ""], ["21", "Micah R.", "", "", "2033", ""], ["24", "Rowan B.", "", "", "2033", ""], ["55", "Jase F.", "", "", "2033", ""]]}
  ],

  // Source: /alumni-1, "Alumni & Long Time Players Moving On". Name, high school, class, colleges in order, sport when it is not basketball, years in the program when the page prints them, portrait.
  // Spelling fixed: VanMeenen (her own page), Millikin, Mount Mercy.
  college: [
    ["Kaitlin Cassidy", "Peoria Notre Dame", "2025", ["SIU Edwardsville"], "", "", "kaitlin-cassidy"],
    ["Julia Mingus", "Peoria Notre Dame", "2025", ["University of Illinois Springfield"], "", "", "julia-mingus"],
    ["Allison Wheeler", "Canton", "2025", ["University of Illinois Springfield"], "", "", "allison-wheeler"],
    ["Greenlee Dust", "Springfield Lutheran", "2025", ["Greenville University"], "", "", ""],
    ["Hannah West", "Limestone", "2025", ["Illinois Central College"], "", "", "hannah-west"],
    ["Ellie VanMeenen", "Morton", "2025", ["Illinois Central College"], "", "", "ellie-vanmeenen"],
    ["Ella Demler", "Canton", "2025", ["Lincoln Land"], "", "", ""],
    ["Abbie Ackers", "Farmington", "2025", ["Carl Sandburg"], "", "", "abbie-ackers"],
    ["Mya Wardle", "Peoria Notre Dame", "2024", ["Eastern Kentucky", "Bradley University"], "", "", "myawardle"],
    ["Olivia Corson", "Normal Community", "2024", ["McKendree University"], "", "", "oliviacorson"],
    ["Jayce Privia", "AC-Porta", "2024", ["McKendree University"], "", "", "jayce-privia"],
    ["Kiarra Kilgore", "Galesburg", "2024", ["Missouri S&T"], "", "", "kiarra-kilgore"],
    ["Ava Locklear", "Clear Creek Amana, Iowa", "2024", ["Saginaw Valley State", "NJIT"], "", "", ""],
    ["Mae Herman", "Elmwood", "2024", ["Lincoln Land"], "", "", "mae-herman"],
    ["Emily Dana", "Peoria Heights", "2024", ["Illinois Central College"], "", "", ""],
    ["Allison Icenogle", "Illini West", "2024", ["Illinois College"], "", "", ""],
    ["Sophia Remmel", "Dunlap", "2023", ["Morton College", "Purdue Northwest"], "", "", ""],
    ["Kyla Elsbury", "Sherrard", "2023", ["St. Olaf College"], "", "", ""],
    ["Elizabeth Daly", "Peoria Notre Dame", "2023", ["North Central College"], "", "", ""],
    ["Kennedy Hartwig", "Seneca", "2023", ["North Central College"], "", "", ""],
    ["Payton Haley", "Dunlap", "2023", ["Millikin University"], "", "", ""],
    ["Brooklyn Pieper", "Abingdon-Avon", "2023", ["Carl Sandburg", "Knox College"], "", "", ""],
    ["Durbin Thomas", "Mahomet", "2023", ["Lincoln Land", "Indiana Tech"], "", "", ""],
    ["Katie Krupa", "Morton", "2022", ["Harvard"], "", "", ""],
    ["Ella Lune", "Brimfield", "2022", ["Eastern Illinois University"], "", "", ""],
    ["Delaney Cook", "Peoria Notre Dame", "2022", ["Western New Mexico"], "", "", ""],
    ["Maya Osborn", "Marshall", "2022", ["DePauw"], "", "", ""],
    ["Gracie Kizer", "Pekin", "2022", ["Illinois College", "Wheaton College"], "", "", ""],
    ["Katie Smith", "Canton", "2022", ["Coe College"], "", "", ""],
    ["Elynn Peterson", "Brimfield", "2022", ["Lincoln Land"], "", "", ""],
    ["Taylor Wells", "St. Joseph-Ogden", "2022", ["Mount Mercy"], "", "", ""],
    ["Diavian Mehundrew", "Springfield Southeast", "2022", ["Lincoln Land", "Millikin University", "University of Illinois Springfield"], "", "", ""],
    ["Riley Jenkins", "Galesburg", "2021", ["University of Illinois Springfield", "University of Minnesota Crookston"], "", "", ""],
    ["Hannah Burkiett", "Elmwood", "2021", ["Eureka College"], "", "", ""],
    ["McKenzie Northup", "Keokuk, Iowa", "2019", ["William Penn University"], "", "", ""],
    ["Destiny Dye", "Danville Schlarman", "2019", ["Concordia University"], "", "", ""],
    ["Skylar Hayes", "Mt. Pulaski", "2019", ["University of Illinois Springfield"], "", "", ""],
    ["Zoie Wall", "Limestone", "2019", ["Monmouth College"], "", "", ""],
    ["Sh'coria Metts", "Peoria High", "2019", ["Illinois Central College"], "", "", ""],
    ["Anna Plumer", "Canton", "2019", ["St. Ambrose University"], "", "8", ""],
    ["Tenley Dowell", "Morton", "2019", ["Butler University"], "", "6", ""],
    ["Courtney Heffren", "Eureka", "2019", ["Illinois Central College"], "", "3", ""],
    ["Caylie Jones", "Morton", "2018", ["Illinois Wesleyan"], "", "4", ""],
    ["Hannah Thompson", "Pekin", "2018", ["Bradley University"], "volleyball", "4", ""],
    ["Josi Becker", "Morton", "2018", ["Illinois Central College"], "", "4", ""],
    ["Maddy Cash", "Pekin", "2018", ["St. Ambrose University"], "", "6", ""],
    ["Sydney Diekhoff", "Pekin", "2017", ["McKendree University"], "", "5", ""],
    ["Mary O'Brien", "Peoria Notre Dame", "2017", ["Illinois Central College"], "volleyball", "3", ""],
    ["Lexy Trammell", "Limestone", "2017", ["Illinois Central College"], "softball", "", ""],
    ["Hannah Heinz", "Washington", "2016", ["Eastern Illinois University"], "soccer", "3", ""],
    ["Kenna Carew", "Peoria Notre Dame", "2016", ["Western Illinois University"], "soccer", "", ""],
    ["Tatum Dowell", "Morton", "2014", ["MacMurray College", "Eureka College"], "", "3", ""],
    ["Kylie Giebelhausen", "East Peoria", "2014", ["Southern Illinois University"], "", "3", ""],
    ["Shavonne Brewer", "Rock Island", "2013", ["Northern Illinois University"], "", "", ""],
    ["Luci Weis", "Normal Community", "2013", ["Eureka College"], "", "", ""],
    ["Maria Steck", "West Central", "2013", ["Monmouth College"], "", "", ""],
    ["Halle Devoe", "Springfield Southeast", "2013", ["McKendree University"], "", "", ""],
    ["Katelyn Powell", "Pekin", "2013", ["St. Ambrose University"], "", "", ""],
    ["Denisha Womack", "Peoria High", "2012", ["Saint Louis University"], "", "", ""],
    ["Breana Baker", "Peoria Richwoods", "2012", ["Southwestern Illinois College", "Drury University"], "", "", ""],
    ["Jemia Carpenter", "Peoria Woodruff and Peoria High", "2012", ["University of Illinois Chicago", "Illinois Central College", "Martin Methodist College"], "", "", ""],
    ["LaCorsica Metts", "Peoria Woodruff and Peoria High", "2012", ["John Wood Community College", "Robert Morris University"], "", "", ""],
    ["Maggie Cunningham", "Peoria Richwoods", "2012", ["Quincy University"], "", "", ""],
    ["Kim Wilson", "Chatham Glenwood", "2012", ["North Central College"], "", "", ""],
    ["Sarah Oprondek", "Prairie Central", "2012", ["Benedictine University"], "track", "", ""],
    ["Megan Jones", "Ridgeview", "2012", ["Loras College"], "", "", ""],
    ["Mikayla Fallon", "United Township", "2012", ["Kirkwood Community College", "University of Albany", "Augustana College"], "", "", ""],
    ["Jerica Hawkins", "Decatur Lutheran", "2012", ["Kirkwood Community College"], "", "", ""],
    ["Brook Bambrick", "Washington", "2012", ["Trinity Christian College"], "", "", ""],
    ["Cheyenne Hedrington", "Champaign Central", "2012", ["John Wood Community College", "Grand Canyon University"], "", "", ""],
    ["Lexi Hobbs", "Dunlap", "2012", ["Kirkwood Community College"], "", "", ""],
    ["Natecia Augusta", "Limestone", "2011", ["Northern Illinois University"], "", "", ""],
    ["Kristin Itschner", "Peoria Notre Dame", "2011", ["Lewis University"], "", "", ""],
    ["Mariah Nimmo", "Morton", "2011", ["University of Southern Indiana"], "", "", ""],
    ["ShaVonn Watkins", "Peoria High", "2011", ["Illinois Central College", "William Penn University"], "", "", ""],
    ["Shelby Steger", "Kewanee Wethersfield", "2011", ["St. Ambrose University"], "", "", ""],
    ["Lauren Berry", "Normal West", "2011", ["Maryland Eastern Shore"], "volleyball", "", ""],
    ["Taylor Muehlich", "Tremont", "2011", ["Eureka College"], "", "", ""],
    ["Jenna Brooks", "Limestone", "2011", ["Eureka College"], "", "", ""],
    ["Katie White", "Peoria Notre Dame", "2011", ["Knox College"], "", "", ""],
    ["Alexia Taylor", "Normal West", "2011", ["Parkland College", "Illinois State University"], "", "", ""],
    ["Demeisha Morris", "Peoria Manual", "2011", ["Illinois Central College"], "", "", ""],
    ["Ashley Hightower", "Peoria High", "2011", ["Illinois Central College", "Lincoln University"], "", "", ""]
  ],

  // The pages this club has
  pages: [
    ['tryouts.html', '2027 tryouts'], ['teams.html', 'Teams'], ['how.html', 'Fees and the season'], ['titles.html', 'What we\u2019ve won'], ['photos.html', 'Media Day photos'], ['college.html', 'College list'],
    ['players.html', 'For college coaches'], ['uniforms.html', 'Uniforms'], ['about.html', 'Riley and the club'], ['contact.html', 'Contact']
  ]
};
