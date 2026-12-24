/* North Houston Hustle sample site content. Everything here comes from the club's own public pages unless a field or comment says Sample. */
window.NHH = {
  club: {
    name: 'North Houston Hustle',
    full: 'North Houston Hustle Basketball Club',
    slogan: 'Play. Pray. Repeat.',
    est: 2018,
    phone: '832-398-1170',
    email: 'northhoustonhustle@gmail.com',
    owner: 'Jordan Housman',
    area: 'Porter, Humble and Kingwood, Texas',
    ig: 'https://www.instagram.com/northhoustonhustle/',
    fb: 'https://www.facebook.com/northhoustonhustle/',
    x: 'https://twitter.com/nhoustonhustle',
    about: 'North Houston Hustle is a Christian youth basketball organization that focuses on skill enhancement and IQ development at a rapid pace to help players succeed in a team environment. Home to student athletes ages 5 to 18 from across the Greater Houston area and led by an experienced coaching staff, North Houston Hustle prides itself on fundamental instruction and leadership development on and off the court. Our goal is to help players receive a college scholarship and adequately prepare them as they accelerate through life.',
    mission: 'Our mission is to train and develop our youth athletes through active faith and dedication toward team success. With strict attention to detail, in depth interpretation of rules and consistent showcase on sportsmanship, our athletes represent their communities with great pride.'
  },

  locations: [
    { id: 'home', name: 'NHH Basketball Facility', addr: '8717 Humble Westfield Rd. Bldg G', city: 'Humble, TX 77338', use: 'Home training facility. Private lessons, drop in gym time and gym rental.' },
    { id: 'hsc', name: 'Humble Sports Center', addr: '4830 Atascocita Rd.', city: 'Humble, TX 77346', use: 'Team practices and the Spring/Summer 2027 tryouts.' },
    { id: 'clc', name: 'Christian Life Center', addr: '806 Russell Palmer Rd.', city: 'Kingwood, TX 77339', use: 'Team practices and the Monday night Training Combine.' }
  ],

  /* Teams and rosters exactly as listed on the club's Teams page. lvl is only used to pick a photo. */
  teams: [
    { id: 'b2035g', big: '2035', name: '2035 Gold Boys', g: 'Boys', hs: 0, hc: 'Matthew Lewicki', ac: 'Al DeBose', photo: 'p04', roster: [[8, 'Maverick DeBose'], [11, 'Maxwell DeBose'], [19, 'Lason Phillips'], [23, 'Carter Lewicki'], [25, 'Esteban Diaz'], [32, 'Cole Dartois'], [99, 'Aaron Torres']] },
    { id: 'b2033g', big: '2033', name: '2033 Gold Boys', g: 'Boys', hs: 0, hc: 'Jamal Camilo', ac: 'Daniels Camilo and Kieran Porter', photo: 'p14', roster: [[1, 'Jonathan Daniels Jr.'], [11, 'Isaiah Scott'], [14, 'Chane LaMotte'], [17, 'Louis Washburn'], [23, 'Noah Scott'], [24, 'Carson Porter'], [99, 'Braxton Webb']] },
    { id: 'b2032g', big: '2032', name: '2032 Gold Boys', g: 'Boys', hs: 0, hc: '', ac: '', photo: 'p13', roster: [[1, 'Leonardo Rosales'], [10, 'Carter Williams'], [12, 'Paul Mowery'], [14, 'Jackson Howse'], [16, 'Tripp Hines'], [23, 'Brayden Stevens'], [30, 'Jaxon Fuentes'], [77, 'Lincoln Baby']] },
    { id: 'b2032p', big: '2032', name: '2032 Platinum Boys', g: 'Boys', hs: 0, hc: 'Darrius Williams', ac: 'Al DeBose', photo: 'p15', roster: [[0, 'Muhammmad Oraikat'], [1, "A'Keryon Turner"], [12, 'Agoth Anyoun'], [24, 'Miles DeBose'], [30, 'Bryson Keene'], [77, 'Stetson Buescher']] },
    { id: 'b2031p', big: '2031', name: '2031 Platinum Boys', g: 'Boys', hs: 0, hc: 'Michael Haugh', ac: '', photo: 'p03', roster: [[3, 'Zion Williams'], [10, 'Carter Jones'], [12, 'Lawerence Phillips'], [21, 'Grant Haugh'], [23, 'Liam Bailor'], [25, 'Noah Avilez'], [25, 'Orlando Torres'], [34, 'Caiden Prince']] },
    { id: 'b15g', big: '15U', name: '15U Frosh Gold Boys', g: 'Boys', hs: 1, hc: 'Jalan "JC" Carter', ac: '', photo: 'p09', roster: [[1, 'Jayden Herrera'], [2, 'Kenton Morton'], [3, 'Jordan Compton'], [3, 'Roderick Lee'], [4, 'Oneal Eleby Jr.'], [9, 'Manny Carroll'], [10, 'Curtis Hampton Jr.'], [15, 'Kehinde Arthur']] },
    { id: 'b15p', big: '15U', name: '15U Frosh Platinum Boys', g: 'Boys', hs: 1, hc: 'Kelvin "Shaq" Williams', ac: '', photo: 'p07', roster: [[2, 'Kemarion Burch'], [5, 'Darius Ellison Jr.'], [7, 'Demarcus Manuel'], [10, 'Kaden Davis'], [12, 'Derek Medina'], [14, 'Jett Chavira'], [21, 'Diego Padron']] },
    { id: 'b16p', big: '16U', name: '16U JV Platinum Boys', g: 'Boys', hs: 1, hc: 'Darrius Williams', ac: '', photo: 'p10', roster: [['00', 'Luke Metts'], [1, 'Kamden Jones'], [3, 'Elder Limon'], [12, 'Ayden Ortega'], [15, 'Cesar Ramirez'], [22, 'Adam Oraikat'], [43, 'Manyoun Anyoun'], [77, 'Keever Rangel']] },
    { id: 'b17p', big: '17U', name: '17U Varsity Platinum Boys', g: 'Boys', hs: 1, hc: 'Deionte Simmons', ac: '', photo: 'p01', roster: [[1, 'Isaiah Rios'], [3, 'Christian Lee'], [7, 'Eric Magana'], [8, 'Anwar Gage'], [14, 'Hayden Kirkland'], [32, 'Jalen Mitchell'], [99, 'Javen Nededog']] },
    { id: 'g2033g', big: '2033', name: '2033 Gold Girls', g: 'Girls', hs: 0, hc: 'Jesse Mosqueda', ac: 'Robert Porter', photo: 'p05', roster: [[1, 'Kendall Smith'], [4, 'Alayah Mayo'], [7, 'Serae Landers'], [8, 'Khloe Thomas'], [9, 'Ariel Majors'], [10, 'Olive Landers'], [15, 'Leanna Mosqueda']] },
    { id: 'g15', big: '15U', name: '15U Frosh Girls', g: 'Girls', hs: 1, hc: 'Jeremiah Moffett', ac: 'KC Arceneaux', photo: 'p11', roster: [[0, 'Brenna Martin'], [2, 'McKenzie Arceneaux'], [4, 'Israel Keller'], [5, 'Kimani Williams'], [8, 'Sophie Talebi'], [9, 'Adilee Morgan'], [11, 'Lillie Jeffero'], [18, 'Zoey Richards']] },
    { id: 'g16', big: '16U', name: '16U JV Girls', g: 'Girls', hs: 1, hc: 'Jordan Housman', ac: 'Ethan Dean', photo: 'p06', roster: [[3, 'Zuri Straughter'], [6, 'Seta Landers'], [10, 'Alex Lopez'], [12, 'Skye Rhodes'], [13, 'Callie Ealy'], [14, 'Khloe Dean'], [21, 'Jaline Giron'], [22, 'Amanda Villejo'], [23, 'Emily Garza']] }
  ],

  /* Coaches page bios, lightly tidied. team = the assignment shown on the club's Teams page. */
  coaches: [
    { id: 'jordan', name: 'Jordan Housman', role: 'Club Owner and Program Director', team: 'Head Coach, 16U JV Girls', pos: '50% 20%', bio: ['Coach Jordan is from Porter, TX and has been coaching and training players of all ages and skill levels for more than 10 years. He founded North Houston Hustle with a primary focus of bringing high level basketball to the Greater North Houston area while providing an avenue for players to grow their relationships with Jesus Christ.', 'Jordan graduated from Porter High School, where he was a 3 year Varsity basketball player, Team Captain and received the 1st Team All Academic Award (2012 and 2013). He continued his basketball career at the collegiate level for 4 years and graduated with a Bachelors Degree in Business Administration, Finance from Concordia University Texas at Austin.', 'Coach Jordan strives to make personal connections with each and every player he gets the chance to work with. His goal is to give players the training and education they need to receive a college scholarship for athletics, academics, or both.'] },
    { id: 'jeremiah', name: 'Jeremiah Moffett', role: 'Director of Player Development', team: 'Head Coach, 15U Frosh Girls', pos: '50% 12%', bio: ['Coach Jeremiah has been coaching with North Houston Hustle for more than 5 years. Over the years he has worked with 17U and 16U boys and girls.', 'His mission is to shape young athletes into disciplined, respectful and hardworking players who build good habits that lead to future success. Outside of coaching he serves as a Correctional Officer with TDCJ and trains athletes on the side. Coaching is his way of giving back to the community he loves.'] },
    { id: 'kris', name: 'Kris Usher', role: 'Head Coach', team: '', pos: '50% 10%', bio: ['Coach Kris is from Splendora, TX and graduated from Splendora High School. He has been on the Hustle coaching staff since 2021.', 'Kris was a 3 year Varsity basketball player and started all 3 years. He holds the school record for most assists all time (339), won a first round playoff game in 2006 and 2007, and earned 1st Team All District (2007 and 2008), 1st Team All Area and TABC 1st Team All Region (2008). He played one more year at Lonestar College Kingwood.', 'He is an amazing role model to our young players and teaches the game the right way.'] },
    { id: 'percell', name: 'Percell Williams', role: 'Head Coach', team: '', pos: '50% 0%', bio: ['Coach Williams was born in Houston, TX and has lived in the Lone Star State for most of his life. He grew up loving football in a basketball home and started playing both sports in the 3rd grade.', 'He has coached for more than 10 years on multiple levels. He currently teaches middle school and is the head basketball and football coach for Cleveland ISD.'] },
    { id: 'shaq', name: 'Kelvin "Shaq" Williams', role: 'Head Coach', team: 'Head Coach, 15U Frosh Platinum Boys', pos: '50% 20%', bio: ['Coach Shaq is from Jackson, MI and came to Texas to play Division 1 college football at the University of Texas at San Antonio, where he was a nationally ranked player. He also played Junior College basketball.', 'Shaq holds an Associates Degree in Business Management and a Bachelors Degree in Interdisciplinary Studies. He is devoted to building up every player he works with and teaching them toughness and discipline.'] },
    { id: 'jc', name: 'Jalan "JC" Carter', role: 'Head Coach', team: 'Head Coach, 15U Frosh Gold Boys', pos: '50% 12%', bio: ['Coach JC is from Houston, TX and graduated with a Bachelors Degree in Organizational Psychology. He has trained with and played for big names like TJ Ford, John Lucas and Ronnie Courtney (at Fort Bend Marshall HS).', 'He has been coaching and training at the high school level for several years. His coaching style is defense first and energy filled. His goal is to build young players, share the importance of taking care of your health and show them how to see the game differently, because the details matter on and off the court.'] },
    { id: 'najae', name: 'Najae Hallenbeck', role: 'Head Coach', team: '', pos: '50% 22%', bio: ['Born and raised in Lakewood, NJ, Coach Najae played both basketball and football growing up. He played Division I college football at Wagner College and the University of Southern Mississippi and graduated with a Degree in Sociology in Spring 2025.', 'At Toms River North High School he was a 4 year letterman, scored over 1,000 career points and set the all time offensive and defensive rebounding records. His coaching philosophy is growth and discipline. He also works for the Lake Houston YMCA.'] },
    { id: 'darrius', name: 'Darrius Williams', role: 'Head Coach', team: 'Head Coach, 2032 Platinum Boys and 16U JV Platinum Boys', pos: '60% 15%', bio: ['Coach Darrius was born and raised in Huntsville, TX. He has played basketball at every level up to semi professional, including the ABA, TBA and TBL, and now plays in a professional 1v1 league across the United States.', 'Darrius has been coaching for over 5 years. In his first season with North Houston Hustle in 2025 he took a brand new team of freshmen to a winning record. He is a pro level player who can teach the game in ways that many cannot.'] }
  ],
  /* Head coaches named on the Teams page who do not have a bio on the Coaches page yet. */
  moreCoaches: [['Matthew Lewicki', '2035 Gold Boys'], ['Jamal Camilo', '2033 Gold Boys'], ['Michael Haugh', '2031 Platinum Boys'], ['Deionte Simmons', '17U Varsity Platinum Boys'], ['Jesse Mosqueda', '2033 Gold Girls']],

  /* Alumni page: transcribed from the club's 25 commitment graphics. [id, name, school line, size/position, level, college] */
  commits: [
    ['spencer', 'Chaney Spencer', 'Lake Creek High School 2025', "5'8 Point Guard", 'NCAA DI', 'Texas A&M University'],
    ['bostwick', 'Braden Bostwick', 'Tarkington High School 2022', "6'2 Guard", 'NCAA DI', 'Houston Christian University'],
    ['murray', 'Jadyn Murray', 'Grand Oaks High School 2025', "6'8 Center", 'NCAA DII', 'Purdue University Northwest'],
    ['chaddick', 'Keeley Chaddick', 'Covenant Christian School 2024', "5'6 Guard", 'NCAA DII', 'Henderson State University'],
    ['dinwiddie', 'Cieara Dinwiddie', 'Coastal Bend College 2024', "5'11 Forward", 'NCAA DII', 'Western New Mexico University'],
    ['gould', 'Billy Gould', 'Kingwood High School 2021', "5'11 Guard", 'NCAA DII', 'Southwestern Adventist University'],
    ['sbrandon', 'Samuel Brandon', 'New Caney High School 2022', "6'0 Guard", 'NCAA DII', 'Champion Christian College'],
    ['stubblefield', 'Makenley Stubblefield', 'Splendora High School 2026', '', '', 'Southwest Baptist University'],
    ['lane', 'Shaylee Lane', 'Montgomery High School 2025', "5'3 Guard", 'NCAA DIII', 'Austin College'],
    ['matthews', 'Brooklyn Matthews', 'Covenant Christian School 2022', "6'2 Center", 'NCAA DIII', 'Austin College'],
    ['hernandez', 'Aurora Hernandez', 'The Woodlands High School 2024', "5'8 Guard", 'NCAA DIII', 'Concordia University'],
    ['ebrandon', 'Ethan Brandon', 'New Caney High School 2021', "5'10 Guard", 'NCAA DIII', 'University of the Ozarks'],
    ['grein', 'Colby Grein', 'Conroe High School 2022', "6'2 Guard", 'NCAA DIII', 'Webster University'],
    ['lillie', 'Zoie Lillie', 'Cypress Christian School 2026', 'Guard', 'NCAA DIII', 'Russell Sage College'],
    ['jacobs', 'Javion Jacobs', 'Humble High School 2024', "6'6 Forward", 'NJCAA DI', 'Dodge City Community College'],
    ['nichols', 'Brelee Nichols', 'Hargrave High School 2024', "5'11 Guard", 'NJCAA DI', 'Coastal Bend College'],
    ['wright', 'Ryan Wright', 'Tarkington High School 2023', "5'9 Point Guard", 'NJCAA', 'Blinn College'],
    ['clevenger', 'Jakendrick Clevenger', 'Xavier Academy 2026', "6'1 Point Guard", 'NJCAA', 'Lamar State College Port Arthur'],
    ['chapa', 'Daniel Chapa', 'Caney Creek High School 2022', "6'3 Forward", 'NJCAA DIII', 'Northland Community and Technical College'],
    ['ball', 'Alex Ball', 'Conroe High School 2021', "6'7 Forward", 'CCCAA', 'Golden West College'],
    ['blackmer', 'Jaden Blackmer', 'Klein High School 2026', 'Guard', 'NAIA', 'Southwestern College'],
    ['boston', 'Bryanna Boston', 'Dayton High School 2026', "5'7 Center", 'NCCAA II', 'College of Biblical Studies'],
    ['sims', 'Heaven Sims', 'Willis High School 2025', "5'9 Forward", 'NCCAA II', 'Arlington Baptist University'],
    ['jones', 'Joselyn Jones', 'PHS', '', '', 'Lackawanna College'],
    ['gustafson', 'Zane Gustafson', '', '', '', 'Texas A&M University Texarkana']
  ],

  /* Commits shown with initials: the club graphic has no clean, uncut head shot and no matching roster headshot was found. */
  commitInitials: ['wright'],

  /* Tryouts: from the club's Spring/Summer 2027 AAU Team Tryouts flyer and its registration listing. */
  tryouts: {
    title: 'Spring/Summer 2027 AAU Team Tryouts',
    dates: ['2027-01-23', '2027-02-06', '2027-02-13'],
    groups: [['3rd to 12th Grade Girls', '1:00 PM'], ['2nd to 6th Grade Boys', '2:15 PM'], ['7th to 8th Grade Boys', '3:30 PM'], ['9th to 12th Grade Boys', '4:45 PM']],
    where: 'hsc',
    notes: ['Free tryouts. You must register online first.', 'Choose the date that works best for you.', 'All information about the Spring/Summer 2027 season is discussed on site after each tryout session.']
  },

  /* Season info guide flyer. */
  season: {
    length: 'March through July (5 full months)',
    weekly: ['1 team practice every week', '1 skills training session every week'],
    tuition: [['local', 'Local teams', 1250], ['regional', 'Regional teams', 1375], ['national', 'National / Circuit teams', 1500]],
    uniform: 375
  },

  /* Training: real offers and prices from the club's Training, Gym and home page flyers. */
  training: [
    { id: 'p45', group: 'Private training with Coach Jordan', name: '45 minute session', price: 60, note: 'One on one. Open availability.' },
    { id: 'p45x5', group: 'Private training with Coach Jordan', name: '45 minute session, pack of 5', price: 250, note: 'Saves $50.' },
    { id: 'p60', group: 'Private training with Coach Jordan', name: '1 hour session', price: 75, note: 'One on one. Open availability.' },
    { id: 'p60x5', group: 'Private training with Coach Jordan', name: '1 hour session, pack of 5', price: 350, note: 'Saves $75.' },
    { id: 'combine', group: "Coach Jordan's 6 Week Training Combine", name: '6 Week Training Combine', price: 200, note: 'Monday nights, 7:00 to 8:00 PM, Christian Life Center.' },
    { id: 'dropin', group: 'Drop in gym usage', name: 'Drop in gym time, 1 hour', price: 10, note: 'Per person. Call or text ahead to confirm.' }
  ],
  combine: { dates: ['2026-11-16', '2026-11-30', '2026-12-07', '2026-12-14', '2026-12-28', '2027-01-04'], focus: ['Ball handling', 'Footwork', 'Finishing', 'Shooting', 'IQ enhancement', 'Live action situationals'] },
  gym: { full: 100, all: 200, uses: ['Fitness boot camps', 'Jiu Jitsu and Taekwondo', 'Indoor soccer (futsal)', 'Pilates and yoga', 'Dance and cheerleading', 'Home school and private school programs', 'Farmers market'] },

  /* Testimonials page, first name and last initial as the club shows them. */
  quotes: [
    ['Leah M.', 'We are thankful to be part of North Houston Hustle. It is not just a program but a family. Watching Emily grow as a person and player while being a part of this program has exceeded our every expectation. The best investment we have made for her present and future.'],
    ['Undrea K.', 'We are proud to be in our 4th year with North Houston Hustle with our 12 year old and in our 2nd year with our 10 year old. From the moment we registered for tryouts, the entire experience has been seamless. The practice and game schedules are provided before the season begins, allowing us to plan ahead.'],
    ['Ashley S.', 'Our family has had an amazing experience with North Houston Hustle. The program is not only well organized, but also provides great value for the investment. We especially appreciate the Christian values that are a core part of the program.'],
    ['Deaun K.', 'Playing for NHH has been one of the best things I have done for my game. Coach Jordan has helped me improve in every area, from shooting and ball handling to defense and court awareness. He pushes us to be better, but he is always encouraging.'],
    ['Maria N.', 'My youngest son Javen started playing with North Houston Hustle in 2018. The skills and principles they have learned here have helped them become better basketball players and even better young men.'],
    ['Lacye H.', 'Watching him grow both as a basketball player and as a young man has been truly inspiring. The coaching staff\'s dedication, attention to detail and commitment to the development of these athletes go far beyond just basketball skills.'],
    ['Michael H.', 'One of the most rewarding experiences has been the friendships I have formed. The coaches have not only honed our basketball skills but also guided us in personal growth.']
  ],

  sponsors: ['Atascazoo Animal Hospital', 'Plains State Bank', 'KW Receivables', 'Shannon Jewelers', "Skero's Furniture and Mattress Center", 'D.B. Courier Service', 'Hitlist Ink Studio', 'Frost', 'Kids in Action', 'Kingwood Barbershop', 'Resource Realty', 'KDB', 'Kingwood Nutrition', "Pat's Donuts", "Raleigh's Barber Studio", 'Asheley Verron, Realtor', 'Massey Services', 'J.A. Davis Advertising', 'Dugout Sports', 'GCS Industrial Group', "Chachi's Mexican Restaurant"],

  /* Photos: from the club's own photo gallery page. [id, w, h, object-position for crops, alt] */
  gallery: [
    ['p08', 1206, 1341, '50% 20%', 'Hustle player at the free throw line'],
    ['p01', 1143, 1600, '40% 30%', 'Hustle player rising to the rim'],
    ['p14', 1200, 1600, '50% 40%', 'Hustle team with medals and a trophy'],
    ['p09', 1143, 1600, '50% 40%', 'Hustle huddle with a coach'],
    ['p13', 1143, 1600, '60% 30%', 'Hustle player shooting a jumper'],
    ['p03', 1143, 1600, '50% 40%', 'Hustle guard pushing the ball'],
    ['p11', 1143, 1600, '55% 30%', 'Lady Hustle player going to the basket'],
    ['p16', 1177, 1361, '50% 20%', 'Two Hustle players from behind, jerseys 23 and 0'],
    ['p04', 1143, 1600, '50% 45%', 'Hustle guard driving past a defender'],
    ['p10', 1158, 1563, '45% 25%', 'Hustle players battle for a rebound'],
    ['p05', 1143, 1600, '50% 45%', 'Lady Hustle player bringing the ball up'],
    ['p12', 1143, 1600, '40% 40%', 'Hustle player shooting in the paint'],
    ['p17', 1143, 1600, '50% 40%', 'Hustle player lining up a free throw'],
    ['p07', 1143, 1600, '50% 40%', 'Hustle player with the ball'],
    ['p06', 1143, 1600, '50% 45%', 'Lady Hustle guard on the break'],
    ['p02', 1143, 1600, '50% 40%', 'Hustle player shooting a jumper'],
    ['p15', 1143, 1600, '55% 50%', 'Hustle guard on the dribble']
  ],

  news: [
    { tag: 'Tryouts', title: 'Spring/Summer 2027 tryouts set for three Saturdays', body: 'Tryouts for the Spring/Summer 2027 AAU season are Saturday, January 23, Saturday, February 6 and Saturday, February 13 at Humble Sports Center. Girls in 3rd to 12th grade start at 1:00 PM, boys in 2nd to 6th grade at 2:15 PM, boys in 7th to 8th grade at 3:30 PM and boys in 9th to 12th grade at 4:45 PM. Tryouts are free and you must register first.', link: ['tryouts.html', 'Sign up for a tryout'] },
    { tag: 'Season', title: 'What the 2027 season looks like', body: 'The season runs March through July, five full months. Every team gets one practice and one skills training session each week. Tuition starts at $1,250 per player for local teams, $1,375 for regional teams and $1,500 for national and circuit teams. The $375 uniform fee applies to new players only. Practices are at Humble Sports Center and Christian Life Center.', link: ['register.html', 'See registration'] },
    { tag: 'Training', title: "Coach Jordan's 6 Week Training Combine", body: 'Monday nights from 7:00 to 8:00 PM at Christian Life Center in Kingwood. Six weeks of ball handling, footwork, finishing, shooting, IQ enhancement and live action situationals for $200 per player. The last two nights of this session are December 28 and January 4.', link: ['training.html', 'Training and prices'] },
    { tag: 'Alumni', title: 'Five more Hustle players headed to college ball', body: 'Bryanna Boston (College of Biblical Studies), Jakendrick Clevenger (Lamar State College Port Arthur), Jaden Blackmer (Southwestern College), Makenley Stubblefield (Southwest Baptist University) and Zoie Lillie (Russell Sage College) are the class of 2026 players on the club alumni wall.', link: ['alumni.html', 'See all 25 commits'] },
    { tag: 'Gym', title: 'Gym rental space available', body: 'The NHH Basketball Facility at 8717 Humble Westfield Rd. Bldg G in Humble has flexible hours for rentals: $100 per hour for the full court and $200 per hour for the entire space. Weekly and monthly specials are available. Call 832-398-1170 for details.', link: ['gym.html', 'Gym rental and drop in'] }
  ]
};
