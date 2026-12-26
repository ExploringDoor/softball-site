// Dogs Baseball (Dungeon Dogs), Summerville, South Carolina. Read December 25, 2026.
// SITE = https://dungeondogsbaseball.com   FB = https://www.facebook.com/profile.php?id=100063585813623
window.DOGS = {
  // SITE/ (footer, every page). AJ's name beside the number: SITE/wp-content/uploads/2024/07/IMG_3628.jpeg ("Please apply directly to Coach AJ Hickey 318-572-0232")
  club: {
    name: 'Dogs Baseball', also: 'Dungeon Dogs', town: 'Summerville, South Carolina', ages: '8U to 18U',
    street: '100 Old Trolley Rd', city: 'Summerville, SC', phone: '(318) 572-0232', tel: '+13185720232',
    email: 'dungeondogsbaseball@gmail.com',
    facebook: 'https://www.facebook.com/profile.php?id=100063585813623',
    instagram: 'https://www.instagram.com/dungeondogsbaseball', x: 'https://x.com/dungeondogbball',
    venmo: 'https://venmo.com/u/Dungeon-Dogs',
    calendar: 'https://calendar.google.com/calendar/embed?src=dungeondogsbaseball%40gmail.com&ctz=America%2FNew_York'
  },
  // "Head Coaches 2027", SITE/our-coaches/ . The count of fifteen is the count of head coach headings on that page.
  // "note" is the short line on the front page, from the same bios, in our words. 14U has no bio, so his line comes from the
  // November 2026 tryout flyer ("Our 14-18U benefits include"): SITE/wp-content/uploads/2026/11/4266465F-59C7-456D-8D60-D1C66F0D8A36.png
  // Coach of the Year 2026: the club's banquet recap on FB, December 21, 2026
  teams: [
    { age: '8U American', coach: 'Coach Conner', id: 'conner', note: 'Pitched and was team captain at the University of Lynchburg. Coaching for more than 15 years.', card: 'All-Region twice, All-ODAC twice.' },
    { age: '9U American', coach: 'James Perrone', id: 'perrone', note: 'Went and played at USC Salkehatchie. Came back to coach.' },
    { age: '9U National', coach: 'Joey Simmons', id: 'simmons', note: 'Two time National BMX Racing Champion. Father of four, and all four play baseball.', card: 'Father of four, and all four play baseball.' },
    { age: '10U National', coach: 'Vinny Parisi', id: 'parisi', note: 'Pitched at Iona University. Four years coaching with the Dogs.', card: 'Before that, mostly a catcher and a third baseman. Four years coaching with the Dogs.' },
    { age: '11U American', coach: 'Will Thompson', id: 'thompson', note: 'More than 12 years of coaching, and a dad of three.', card: 'A dad of three athletic kids. And as you can see, he can fish.' },
    { age: '11U National', coach: 'Garrett Reuber', id: 'reuber', note: 'Started on the mound for four years at Wingate University. From Myrtle Beach.', card: 'From Myrtle Beach, or the Durrty Myrtle, as he spells it.' },
    { age: '12U American', coach: 'Jay Outz', id: 'outz', note: 'One of his boys is in his third season with the American team. The other one is the dugout dog.', card: 'Started out coaching T-ball in 2018.' },
    { age: '12U National', coach: 'Joey Simmons', id: 'simmons', note: 'Same Coach Joey as 9U National. The club picked him as its Coach of the Year for 2026.' },
    { age: '13U American', coach: 'Kayce Mcall', id: 'mcall', note: 'Asks “How many outs?” more often than should be necessary. His words. With the Dogs since fall 2024.', card: 'With the Dogs since fall 2024. His wife designs the uniforms.' },
    { age: '13U National', coach: 'AJ Hickey', id: 'hickey', note: 'AJ owns the club and has coached for nearly 20 years.' },
    { age: '14U', coach: 'Hunter Hunt', id: 'hunt', note: 'At 14U the showcases and the full metrics testing start.' },
    { age: '15U', coach: 'AJ Hickey', id: 'hickey', note: 'Air Force veteran, Master Trainer, and the owner of the club.' },
    { age: '16U', coach: 'Jason Herndon', id: 'herndon', note: 'Started coaching at 19. Three year varsity starter at Walterboro High School.', card: 'Three year varsity starter at Walterboro High School.' },
    { age: '17U', coach: 'Jose Guerrero', id: 'guerrero', note: 'Five and a half years in the Marines, three of them on the all Marine baseball team.' },
    { age: '18U', coach: 'AJ Hickey', id: 'hickey', note: 'The oldest Dogs play for the man who owns the place.' }
  ],
  // The people. All from the bios on SITE/our-coaches/ in our words, unless a line says otherwise. Children's names are printed there and left out here.
  // Pictures: each one sits in that coach's own block on the same page.
  // "card" on a team is the second line on teams.html, so it never repeats "did". cut = the man cut out of a crowd. type = his fetch card is words, no picture
  coaches: {
    hickey: {
      name: 'AJ Hickey', role: 'Owner, CEO and head coach', did: 'Passed up college ball in New York to join the Air Force.', short: 'Passed up college ball to join the Air Force.',
      story: 'AJ owns the club and coaches three of the fifteen teams himself. Nearly 20 years of it: youth, middle school, JV, varsity, travel and showcase. He is a Master Trainer who works on baseball biomechanics and sports nutrition, and he has owned and run several gyms.',
      img: 'aj', w: 1000, h: 1055, pos: '50% 20%', alt: 'AJ Hickey on the turf in a gray Dungeon Dogs shirt, with the dog on his black cap'
    },
    guerrero: {
      name: 'Jose Guerrero', did: 'Played baseball around the world for the Marines.', short: 'Played ball around the world for the Marines.',
      story: 'From San Diego. Five and a half years in the United States Marine Corps, the first three on the all Marine baseball team. More than 20 years of coaching since, baseball and softball, in Southern California and in Charleston. He was part of three San Diego Stars teams that were ranked in the country, from 10U to 12U.'
    },
    simmons: {
      name: 'Joey Simmons', did: 'National champion. Twice. On a bike.', short: 'Two time national champion. On a bike.',
      story: 'Joey played ball through his freshman year, then raced BMX and won the national title two times. Now he has four kids, all four play baseball, and he coaches two of our teams. The club named him Coach of the Year for 2026.',
      img: 'joey', w: 810, h: 960, pos: '50% 8%', alt: 'Joey Simmons in a black Dogs shirt and sunglasses, walking on the infield clay'
    },
    perrone: {
      name: 'James Perrone', did: 'Used to be a Dog.', short: 'Used to be a Dog. Came back.',
      story: 'He played for 17 years, then went to USC Salkehatchie as an infielder and pitcher. You can find him on our college list. Now he has our 9U American team and wants to be a college coach one day. Also: video games, slow pitch softball and chicken wings.'
    },
    parisi: {
      name: 'Vinny Parisi', did: 'Pitched at Iona.', short: 'Pitched at Iona University.',
      // 2008 to 2012 is what the club prints. The academic honor: https://ionagaels.com/roster.aspx?rp_id=503 (three seasons there, 2010 to 2012)
      story: 'Iona University, 2008 to 2012, and MAAC All-Academic twice. Before that he was mostly a catcher and a third baseman. Eight years of coaching kids, four of them with the Dogs. He lives here in Summerville with his wife and four kids.',
      img: 'vinny', w: 640, h: 821, cut: 1, pos: '50% 50%', alt: 'Vinny Parisi smiling in a black Dogs cap'
    },
    conner: {
      name: 'Coach Conner', did: 'Team captain at Lynchburg.', short: 'Team captain at Lynchburg.',
      story: 'He pitched for the University of Lynchburg, was the captain, and made All-Region twice and All-ODAC twice. From age 8 to 14 he played for a man who had won a World Series. He has been coaching for more than 15 years.'
    },
    reuber: {
      name: 'Garrett Reuber', did: 'Four years a starting pitcher at Wingate.', short: 'Four years a starting pitcher.',
      story: 'From Myrtle Beach, or the Durrty Myrtle, as he spells it. Socastee High School, then Wingate University and a South Atlantic Conference title. With the Dogs since 2024. His bio also covers golf, the beach, pizza, wings, chicken salad and Gamecock football.',
      img: 'garrett', w: 529, h: 642, whole: 1, pos: '50% 0', alt: 'Garrett Reuber with a gray beard and blue sunglasses on his Dogs cap'
    },
    mcall: {
      name: 'Kayce Mcall', did: 'Asks “How many outs?” more often than should be necessary.', short: 'Asks “How many outs?” more often than should be necessary.', type: 1,
      story: 'His words, not ours. He also claims to be good at “making simple things unnecessarily organized” and at looking more qualified in sunglasses. With the Dogs since fall 2024: he started at 11U and moved up with a lot of the same players. If you like the uniforms, thank his wife. She designs them.',
      img: 'kayce', w: 800, h: 1262, pos: '50% 0', alt: 'Kayce Mcall in orange sunglasses behind three boys who show two rings and a 2025 Perfect Game Tournament MVP plate'
    },
    outz: {
      name: 'Jay Outz', did: 'Brings his own dugout dog.', short: 'Brings his own dugout dog.',
      story: 'That is what his bio calls one of his boys. Another one is in his third season with the American team. Jay is from Edgefield, South Carolina, played Dixie Youth from age 4, then baseball and football in high school. He started out coaching T-ball in 2018.'
    },
    thompson: {
      name: 'Will Thompson', did: 'More than 12 years of coaching and one very big hat.', short: 'More than 12 years and one very big hat.',
      story: 'Several sports, too. Will is a business leader in town and a dad of three athletic kids. He is big on accountability, hard work and confidence. And as you can see, he can fish.',
      img: 'will', w: 800, h: 850, pos: '50% 8%', alt: 'Will Thompson on the water in a huge straw hat, grinning, with a fish'
    },
    herndon: {
      name: 'Jason Herndon', did: 'Started coaching at 19.', short: 'Started coaching at 19.',
      story: 'Three year varsity starter at Walterboro High School, class of ’92, and four years of American Legion ball for Walterboro and St. George. He ran athletics for the Colleton County Recreation Commission for eight years and helped coach baseball at Colleton County High.',
      img: 'jason', w: 640, h: 944, cut: 1, pos: '50% 50%', alt: 'Jason Herndon, with gray hair and a short gray beard'
    },
    hunt: {
      name: 'Hunter Hunt', did: 'Has our 14U team.', short: 'Has our 14U team.',
      // SITE/wp-content/uploads/2026/11/ flyer: "Our 14-18U benefits include"
      story: 'From this age up there are showcases across the Southeast, full metrics testing, and training and nutrition by Triple Crown Development.'
    }
  },
  // SITE/our-dd-college-commits/ , ten names. Heading there: "Our Dogs College Commits". We only say "committed to".
  college: [
    { school: 'USC Salkehatchie', where: 'South Carolina', who: ['Hunter Hunt', 'James Perrone', 'Avery Sheldon', 'Brian Shelton'] },
    { school: 'Belmont Abbey College', where: 'North Carolina', who: ['Anthony Alvarez', 'Hiott O’Quinn'] },
    { school: 'Francis Marion University', where: 'South Carolina', who: ['Antonio Cochran', 'Cameron Williams'] },
    { school: 'Anderson University', where: 'South Carolina', who: ['Paul Kriese'] },
    { school: 'Warner University', where: 'Florida', who: ['Ethan Cook'] }
  ],
  // The whole album, for photos.html. When a source gives no date, the line does not either.
  // FB posts: May 10, 2026 (Mother's Day), October 5, 2025 (pink, both teams are named on the picture), June 25, 2026 (Tennessee).
  // Club library: SITE/wp-content/uploads . The 2021 banquet date is on the screens in the picture. 2026 banquet: "over 400 in attendance", FB, December 21, 2026
  photos: [
    { f: 'leap', w: 1000, h: 591, c: 'Nobody tell gravity.', alt: 'Two players in black pinstripes jump at each other next to a base, one of them laughing', s: 'big' },
    { f: 'huddle', w: 900, h: 600, c: 'One quiet minute.', alt: 'Players in red kneel around a base with their arms around each other, heads down', s: 'low' },
    { f: 'muddy', w: 1200, h: 900, c: 'White uniforms were a brave idea.', alt: 'An older Dogs team in white uniforms covered in red mud, arms around each other', s: 'mid' },
    { f: 'circle', w: 1300, h: 772, c: 'The coaches talk. The Dogs are all ears.', alt: 'Coaches in black and gray talk to players in white and red who kneel on the grass', s: 'mid' },
    { f: 'banquet-2021', w: 1400, h: 602, c: 'Awards banquet, December 12, 2021. Clean shirts. More than 400 people came to the one in 2026.', alt: 'A stage full of players and coaches in dress shirts between two Christmas trees', s: 'big' },
    { f: 'pink-12u-national', w: 738, h: 219, c: '12U National in pink, October 2025.', alt: 'The 12U National team in pink Dogs jerseys, arms around each other', s: 'low', pink: 1 },
    { f: 'pink-11u', w: 687, h: 309, c: '11U in pink, October 2025.', alt: 'The 11U team in pink Dogs jerseys and black caps', s: 'low', pink: 1 }
  ],
  menu: [
    ['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['coaches.html', 'Coaches'], ['dungeon.html', 'The Dungeon'], ['complex.html', 'The Complex'],
    ['road.html', 'On the road'], ['college.html', 'College list'], ['titles.html', 'Titles'], ['photos.html', 'Photos'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact']
  ]
};
