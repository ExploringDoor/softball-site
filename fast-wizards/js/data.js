/* Fast Wizards Softball sample: club content.
   Everything here was read from fastsoftball.org on 2026-12-18 unless a line says otherwise.
   Nothing is made up. Where the club has not posted something, the site says so. See SOURCES.md. */
window.FW = {
  club: {
    name: 'Fast Wizards Softball',
    legal: 'Fast Wizards Inc.',
    short: 'Fast Wizards',
    founded: 2007,
    town: 'Holland, Ohio',
    season: '2026/2027',
    facility: 'Wizards World',
    address: '1045 S. McCord Rd., Holland, OH 43528',
    map: 'https://www.google.com/maps/search/?api=1&query=1045+S+McCord+Rd+Holland+OH+43528',
    phone: '419-343-4716',
    email: 'fast2home@gmail.com',
    contact: 'Martin Drain',
    facebook: 'https://www.facebook.com/FastWizardsSoftball',
    x: 'https://twitter.com/FastWizards',
    store: 'https://fast-wizards-softball-fall-2024.itemorder.com/shop/home/'
  },

  /* "Our Story", About page of fastsoftball.org, word for word. */
  story: 'FAST Wizard Softball is a unique program, our main philosophy giving players and coaches an opportunity to acquire softball skills and knowledge. Besides having our Elite and Gold Programs that are looking to be the best, we work on developing skills in other players so they can achieve their softball goals that they may have. We offer continuous training opportunities to our coaches and players.',

  /* "Meet our staff", About page, bios word for word. Photos are the club's own board photos. */
  staff: [
    { id: 'martin-drain', name: 'Martin Drain', role: 'Director and Founder', photo: 'img/staff/martin-drain.webp', phone: '419-343-4716', email: 'fast2home@gmail.com',
      bio: 'Martin\'s love of softball began as his daughter developed throughout her playing career. Martin founded Fast Wizards Softball in 2007. He started the organization with the mission to provide all players with an opportunity to develop their skills and compete at a higher level. Martin is highly involved with all the local softball communities as he organizes the local fall ball and spring ball leagues. His love and passion for the game motivates him to constantly find new ways to grow the game.' },
    { id: 'amy-smith', name: 'Amy Smith', role: 'Executive Administrative Assistant', photo: 'img/staff/amy-smith.webp', phone: '419-340-9494', email: 'cardinalmom2010@gmail.com',
      bio: 'Amy has been with Fast Wizards Softball for 14 years. Amy started as a Wizards parent, supporting her daughter. She began working for Fast Wizards Softball in 2012. Amy is the real "Wizard" behind the scenes and is a vital component to our organization. She manages all the administrative items for each of our teams. She makes our coaches\' lives easier by helping them navigate through tournament registrations, payments, certifications, etc.' },
    { id: 'lizzie-smith', name: 'Lizzie Smith', role: 'Assistant Director and Director of Training and Development', photo: 'img/staff/lizzie-smith.webp', phone: '419-410-2358', email: 'coachlizziesmith@gmail.com',
      bio: 'Lizzie is a former Fast Wizards player turned Head Coach. She played for Fast Wizards for seven seasons and is now in her eleventh season as a head coach in the organization. Lizzie works in the office as the Assistant Director and Director of Training and Development. Her main focus is players and coaches development. She is dedicated to the game and ensuring all players are developing in all aspects of the game: physically, mentally, and emotionally.' }
  ],

  /* "Our Board of Directors", About page, in the club's order. */
  board: [
    { name: 'Martin Drain', photo: 'img/staff/martin-drain.webp' },
    { name: 'Phil Kolling', photo: 'img/staff/phil-kolling.webp' },
    { name: 'Amy Smith', photo: 'img/staff/amy-smith.webp' },
    { name: 'Lizzie Smith', photo: 'img/staff/lizzie-smith.webp' },
    { name: 'Brooke Chappetta', photo: 'img/staff/brooke-chappetta.webp' },
    { name: 'Brian Bee', photo: 'img/staff/brian-bee.webp' },
    { name: 'Mike Wilkin', photo: 'img/staff/mike-wilkin.webp' },
    { name: 'Emily Marsh', photo: 'img/staff/emily-marsh.webp' }
  ],

  /* Wizards World, About page. */
  world: {
    lead: 'Our year-round Wizard World softball training facility has been the most popular and efficient facility around. Wizards World provides the finest instruction in softball for players of all ages.',
    more: 'You will benefit from Wizards World\'s 12,000 square foot, modern training center. Wizards World\'s indoor softball training center provides the equipment and instruction to raise your skill level, and maximize your potential. Practice on our turf infield, full-length batting cages, pitching lanes and hitting stations or book some time with our experienced instructors.',
    has: [
      ['5,600 sq. ft.', 'Turf infield'],
      ['Cages', 'Hitting cages with machines (manual feed)'],
      ['Lanes', 'Pitching lanes'],
      ['Soft toss', 'Soft toss area'],
      ['Pro shop', 'Sports apparel and equipment'],
      ['1,000 sq. ft.', 'Meeting room for parties, meetings or classroom instruction']
    ],
    shop: 'We also have a pro shop store offering a wide variety of softball items for players or coaches. When you buy from us, you are buying from softball people who have used these products. We don\'t sell products that we don\'t use and love.',
    photos: [
      ['img/facility/infield.webp', 814, 426, 'The turf infield at Wizards World'],
      ['img/facility/cages.webp', 610, 608, 'Netted hitting cages at Wizards World'],
      ['img/facility/lanes.webp', 502, 376, 'Pitching lanes and a home plate mat at Wizards World'],
      ['img/facility/entry.webp', 502, 218, 'Looking down the lanes from the entry at Wizards World'],
      ['img/facility/tunnel.webp', 576, 168, 'The long view across the turf at Wizards World']
    ],
    sites: [
      { name: 'Wizards World', tag: 'Main facility, indoor', address: '1045 S. McCord Rd., Holland, OH 43528', map: 'https://www.google.com/maps/search/?api=1&query=1045+S+McCord+Rd+Holland+OH+43528' },
      { name: 'Church Fields', tag: 'Practice fields', address: '13101 Five Point Rd.', map: 'https://www.google.com/maps/search/?api=1&query=13101+Five+Point+Rd+Ohio' }
    ]
  },

  /* Tournaments page of fastsoftball.org. Dates, fees and game guarantees exactly as posted. */
  tournaments: [
    { id: 'rizing-starz', name: 'Rizing Starz', logo: 'img/events/rizing-starz.webp', start: '2027-05-15', end: '2027-05-16',
      fee: '$560', fee8: '8U is $530', gate: '$175', gate8: '', games: '4 game guarantee', format: '3 pool play games, then a single elimination bracket',
      reg: 'https://tourneymachine.com/Public/Results/Tournament.aspx?IDTournament=h2026071520132699352ba82ca05f946' },
    { id: 'farley-memorial', name: 'Farley Memorial', logo: 'img/events/farley-memorial.webp', start: '2027-06-18', end: '2027-06-20', note: 'Honoring John Farley',
      fee: '$600', fee8: '8U is $400', gate: '$250', gate8: '8U is $175', games: '6 game guarantee', format: '5 pool play games, then a single elimination bracket',
      reg: 'https://tourneymachine.com/Public/Results/Tournament.aspx?IDTournament=h202607152034060462683da0b3f6343' },
    { id: 'wind-down', name: 'Wind Down', logo: 'img/events/wind-down.webp', start: '2027-07-16', end: '2027-07-18',
      fee: '$580', fee8: '8U is $470', gate: '$250', gate8: '', games: '5 game guarantee', format: '4 pool play games, then a single elimination bracket',
      reg: 'https://tourneymachine.com/Public/Results/Tournament.aspx?IDTournament=h20260723182225342de6925d30e4047' }
  ],

  /* Fall Ball and Spring Ball pages of fastsoftball.org. */
  leagues: {
    spring: {
      id: 'spring', name: 'NWO Spring Softball League', year: '2027', line: 'For junior high and younger players. This will be the 28th year.',
      facts: [
        ['Who plays', 'Community based teams. Varsity and Jr. Varsity Divisions for players up to 8th grade. Minor Division for 5th grade and younger, 6th graders with League permission.'],
        ['League meeting', 'Sunday, March 7, 2027 at 7:00 p.m. at Wizard World. Coaches are expected to attend. Registrations and payments should be completed by then.'],
        ['First games', 'Games may start on Sunday, March 14, 2027. Sundays are doubleheaders. Single games any day of the week.'],
        ['Schedule', '14 games. No games on Easter Sunday, March 28, 2027.'],
        ['League tournament', 'Single elimination, Saturday and Sunday, May 8 and 9, 2027.'],
        ['Team fee', '$120.00 for all teams except 8U, which is $100.00.'],
        ['Umpires', '$60.00 per game per team with 2 umpires. $45.00 per team per game with one.'],
        ['Pitching', 'Minor Division 35 feet with an 11 inch ball. JV 40 feet. Varsity 43 feet. 8U 30 feet with an 11 inch ball.'],
        ['Coaches need', 'A completed USA Softball background check, ACE certification, Safe Sport and current concussion training before their first game.']
      ],
      quote: 'We believe that Spring is the time for girls to play with the same players that they will be playing with in High School.'
    },
    fall: {
      id: 'fall', name: 'Wizard Fall Ball League', year: '2026', line: 'Sunday doubleheaders, home and away at teams\' facilities. You pick how many Sundays your team plays.',
      facts: [
        ['Season', 'Started as early as Sunday, August 16, 2026. Up to 10 Sundays. Play the full season or any part of it.'],
        ['Start times', '11:00 AM, 12:00 PM, 1:00 PM, 1:30 PM or 3:00 PM. Other times with coaches\' agreement.'],
        ['Other days', 'Single games on other days or doubleheaders on Saturday. Set it up with the other coach, then contact us to schedule your umpires.'],
        ['League fee', '$100.00 for 10U and older. $90.00 for 8U teams.'],
        ['Umpires', '$60.00 per team per game with 2 umpires. $45.00 with one. We schedule all umpires, free of assigning fees.'],
        ['Coaches meeting', 'Held Sunday, August 9 at 7:00 p.m. at Wizard World. All coaches are expected to attend.']
      ]
    }
  },

  /* College Prospect Camp page of fastsoftball.org. The page text has no date. The flyer on it is the 2024 camp. */
  camp: {
    text: 'This prospect camp is designed specifically for high school players to showcase their skills and gain exposure with college coaches. The day will include small group skills work and team scrimmages.',
    flyer: 'img/events/prospect-camp-2024.webp',
    last: { date: 'Saturday, August 24, 2024', time: '9 AM to 5 PM', place: 'Rolf Park, 2115 Cass Rd, Maumee, OH 43537' },
    schools: ['University of Northwestern Ohio', 'Terra State Community College', 'Owens Community College', 'Bluffton University', 'Defiance College', 'Heidelberg University']
  },

  /* Real dated events the club has posted for 2027 (Spring Ball and Tournaments pages). */
  calendar: [
    { start: '2027-03-07', end: '2027-03-07', title: 'Spring League coaches meeting', where: 'Wizard World, 7:00 p.m.', kind: 'League', href: 'leagues.html' },
    { start: '2027-03-14', end: '2027-03-14', title: 'Spring League games may start', where: 'Sunday doubleheaders', kind: 'League', href: 'leagues.html' },
    { start: '2027-03-28', end: '2027-03-28', title: 'No Spring League games', where: 'Easter Sunday', kind: 'League', href: 'leagues.html' },
    { start: '2027-05-08', end: '2027-05-09', title: 'Spring League tournament', where: 'Single elimination', kind: 'League', href: 'leagues.html' },
    { start: '2027-05-15', end: '2027-05-16', title: 'Wizards Rizing Starz', where: 'USA Softball sanctioned, 4 game guarantee', kind: 'Tournament', href: 'tournaments.html#rizing-starz' },
    { start: '2027-06-18', end: '2027-06-20', title: 'Wizards Farley Memorial', where: 'USA Softball sanctioned, 6 game guarantee', kind: 'Tournament', href: 'tournaments.html#farley-memorial' },
    { start: '2027-07-16', end: '2027-07-18', title: 'Wizards Wind Down', where: 'USA Softball sanctioned, 5 game guarantee', kind: 'Tournament', href: 'tournaments.html#wind-down' }
  ],

  /* FAQ page of fastsoftball.org, answers word for word (two typos fixed). */
  faq: [
    ['When are travel ball games played?', 'Tournament ball games are typically from Friday to Sunday starting in mid-May for younger girls, early to mid-June for older girls until the end of July. There can be a fall or indoor winter tournaments. Make sure you check with the coach to see what the plans are.'],
    ['What is the cost to play Wizards Travel Ball?', 'The upcoming fees vary depending on which level of team and the number of tournaments they play. The cost is spread over 8 months and can be supplemented by fund raisers. We also provide an easy payment plan by credit card or monthly check/cash payments. There are also a number of volunteering fundraisers that can help offset fees.'],
    ['Will players have the same amount of playing time?', 'Playing time on a Wizard travel team is earned by each individual girl and also determined by the coaches depending on the situation at hand. Players can earn their playing time with hard work, enthusiasm, commitment to practices and games, positive attitude and good sportsmanship. Playing time is determined by each individual coach, however, players that miss an excessive number of practices or games should not expect to play as often as they would like.'],
    ['What extra training opportunities will come our way as part of the team?', 'Experienced coaches will be made available for extra "one on one" training lessons, pitching training, and team improvement sessions. While all teams will be led by experienced coaches, some extra training may require extra (though discounted) fees.'],
    ['What extra fees will be required to pay?', 'Wizard Player Fees include individual and team practice time at our facilities, uniforms, secondary insurance, and much more. In addition, your team and coaches may decide to add another tournament, meals, extra equipment, etc. to your season. These expenses are not covered in the Wizard fee and will have to be paid for by other means. Any Wizard Wear clothing items will incur a separate fee also.'],
    ['Will my daughter be allowed to play for her school team?', 'Yes, Wizard players are encouraged to play on their local rec. teams. Some Wizard teams may play in fall ball or summer rec. leagues.']
  ],

  /* What the Wizard fee covers, from the FAQ page. The club does not post a dollar figure, so none is shown. */
  feeCovers: ['Individual and team practice time at our facilities', 'Uniforms', 'Secondary insurance', 'Cost spread over 8 months', 'Payment plan by credit card or monthly check or cash', 'Fundraisers that can help offset fees'],

  /* Events the club listed on its SportsRecruits page for 2025 (archived snapshot of 2026-03-09). */
  showcases2025: [
    ['SGS Toledo Tune Up', 'June 6 to 8', 'Toledo, OH'],
    ['Sheer Madness College Showcase', 'June 13 to 15', 'North Ridgeville, OH'],
    ['Alliance Last Chance Qualifier', 'June 20 to 22', 'Marion, OH'],
    ['Fastpitch Showdown Motor City', 'June 27 to 29', 'Canton, MI'],
    ['Great Lakes Firecracker', 'July 2 to 6', 'Indianapolis, IN'],
    ['Northeast Ohio Showcase', 'July 12 to 13', 'Canfield, OH'],
    ['Moneyball Madness Showcase', 'July 17 to 19', 'Pickerington, OH']
  ]
};
