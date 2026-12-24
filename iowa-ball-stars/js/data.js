/* Iowa Ball Stars sample site: content. Real items come from the club's own pages (Dec 24, 2026). Made up items are marked sample. */
window.IBS = {
  club: { name: 'Iowa Ball Stars', city: 'Cedar Rapids, Iowa', director: 'Isaac Dickson', role: 'Program Director', phone: '319-310-0102', email: 'Iowaballstars@gmail.com',
    ig: 'https://www.instagram.com/iowaballstarsoffical/', x: 'https://x.com/CoachIDBallStar', fb: 'https://www.facebook.com/IABallStars/',
    mission: 'Our Mission is to provide a supportive and challenging environment where athletes can grow and excel. Through hard work and dedication, we aim to help our players reach their full potential and achieve their goals. We are committed to fostering a love for the game and preparing our athletes for the next level of competition.' },
  levels: [
    ['3rd to 6th grade', 'Focused on skill development, fundamentals, and building confidence through local competition.'],
    ['7th and 8th grade', 'Emphasizing game IQ, team play, and preparing athletes for high school competition.'],
    ['Freshman, sophomore and 17U', 'Competing at a high level with a focus on exposure and opportunities to play at the next level.']
  ],
  teams: [
    { id: 'g4', side: 'Girls', big: '4', name: '4th Grade', cls: 2035, sk: '4', coaches: ['Tristin Ludwig', 'Isaac Dickson'], img: 'medals-gym', cap: 'Ball Stars girls with their medals', roster: ['Zayla P.', 'Aubrey K.', 'Addie Y.', 'Peyton D.', 'Poppy V.', 'Finley S.', 'Lennon M.', 'Addi L.', 'Lizzy D.', 'Olivia S.', 'Kinsley G.'] },
    { id: 'g5', side: 'Girls', big: '5', name: '5th Grade', cls: 2034, sk: '5', coaches: ['Isaac Dickson', 'Louis Brown'], img: 'state-qualifier', cap: 'Ball Stars girls, State Basketball Championship state qualifier', roster: ['Leylani W.', 'Sloane H.', 'Keila B.', 'Jayde L.', 'Amia M.', 'Rayleigh R.', 'Charlie W.', 'Greenle G.', 'Avery S.', 'Raeleigh C.', 'Raegan C.', 'Gloria S.', 'Lucy R.'] },
    { id: 'g6', side: 'Girls', big: '6', name: '6th Grade', cls: 2033, sk: '6', coaches: ['Demetreus Johnson', 'Isaac Dickson'], img: 'bench', cap: 'A Ball Stars bench between quarters', roster: ['Hayley V.', 'Gia C.', 'Vivienne L.', 'Lenyx F.', 'Kassidy F.', 'Reagan N.', 'Kendall N.', 'Keelan S.', 'Tariah F.', 'Channing M.', 'Hannah N.'] },
    { id: 'g7', side: 'Girls', big: '7', name: '7th Grade E40', cls: 2032, e40: 1, sk: '7', coaches: ['Demetreus Johnson', 'Isaac Dickson'], img: 'team-court', cap: 'Ball Stars girls on the court', roster: ['Katelyn M.', 'Charlotte S.', 'Paxton S.', 'Millie H.', 'Quinn R.', 'Ellie T.', 'Lexi V.', 'Lili E.', 'Lucy B.'] },
    { id: 'g8', side: 'Girls', big: '8', name: '8th Grade Elite E40', cls: 2031, e40: 1, sk: '8', coaches: ['Isaac Dickson', 'Demetreus Johnson'], img: 'team-gym', cap: 'Ball Stars girls and coaches', roster: ['Reagan R.', 'Nalia N.', 'Taylor S.', 'Morgan B.', 'Baylor M.', 'Brooklyn H.', 'Penelope W.', 'Isla C.', 'Mya K.', 'Ashlyn S.'] },
    { id: 'g10', side: 'Girls', big: '10', name: '10th Grade E40', cls: 2029, e40: 1, hs: 1, sk: '10', coaches: ['Tristin Ludwig', 'Isaac Dickson'], img: 'lady-p32', cap: 'Ball Stars girls at Lady P32', roster: ['Ella Jameson', 'Isabella Dudley', 'Mailee Schmidt', 'Alli Strasburger', 'Ava Hosch', 'Ali Hosch', 'Adley Mundth', 'Tariah Grant', 'Kinley Nissen'] },
    { id: 'g17', side: 'Girls', big: '17U', name: '17U Elite', hs: 1, sk: '17U', coaches: ['Demetreus Johnson', 'Isaac Dickson'], img: 'huddle-pink', cap: 'In the huddle, April 2026', roster: ['Devin Ludwig', 'Kylee Pexa', 'Taylor Vore', 'Jacey Martin', 'Kamryn Fink', 'Vanessa Woodsmall', 'Elizabeth Mason'] },
    { id: 'b8blue', side: 'Boys', big: '8', name: '8th Grade Blue', cls: 2031, sk: '', coaches: ['Demetreus Johnson'], img: 'boys-huddle', cap: 'Ball Stars boys in a timeout', roster: ['Adrien J.', 'Jaxon H.', 'King J.', 'Kevon D.', 'Ryan S.', 'Landon S.', 'Riley G.', 'Isaiah L.', 'JoJo K.'], nums: [24, 20, 4, 15, '', 23, 34, 44, 22] },
    { id: 'b8black', side: 'Boys', big: '8', name: '8th Grade Black', cls: 2031, sk: '', coaches: [], roster: [] }
  ],
  /* High school age players, exactly as the club's Teams and Alumni pages list them */
  players: [
    ['Ella Jameson', 'g10', 'Kennedy, Cedar Rapids', 2029], ['Isabella Dudley', 'g10', 'North Linn', 2029], ['Mailee Schmidt', 'g10', 'Solon', 2029], ['Alli Strasburger', 'g10', 'Kennedy, Cedar Rapids', 2029],
    ['Ava Hosch', 'g10', 'Prairie, Cedar Rapids', 2029], ['Ali Hosch', 'g10', 'Prairie, Cedar Rapids', 2029], ['Adley Mundth', 'g10', 'West Burlington', 2029], ['Tariah Grant', 'g10', 'Meskwaki Settlement', 2029], ['Kinley Nissen', 'g10', 'Mt Vernon', 2029],
    ['Devin Ludwig', 'g17', 'Independence', null], ['Kylee Pexa', 'g17', 'Dunkerton', null], ['Taylor Vore', 'g17', 'Cedar Falls', 2027, 'vore'], ['Jacey Martin', 'g17', 'Springville', 2029], ['Kamryn Fink', 'g17', 'Highland High School, Riverside', 2028], ['Vanessa Woodsmall', 'g17', 'Burlington', null], ['Elizabeth Mason', 'g17', 'Keokuk', 2027, 'mason']
  ],
  alumni: [
    ['jacobi', 'Rowan Jacobi', 'University of South Dakota', 2026], ['vore', 'Taylor Vore', 'DMACC', 2027, 1], ['mason', 'Elizabeth Mason', 'Black Hawk College', 2027, 1],
    ['ebose', 'Emma Bose', 'Black Hawk College', 2026], ['hall', 'Ayla Hall', 'Central College', 2025], ['hoffman', 'Maddie Hoffman', 'Central College', 2025], ['pbose', 'Peyton Bose', 'Black Hawk College', 2025]
  ],
  coaches: [
    { n: 'Isaac Dickson', r: 'Program Director' }, { n: 'Demetreus Johnson', r: 'Coach', aka: 'Coach D' }, { n: 'Tristin Ludwig', r: 'Coach' }, { n: 'Louis Brown', r: 'Coach' }
  ],
  /* Spring and summer 2026, from the club's Schedule page */
  events: [
    { d: '2026-04-03', c: 'Hiawatha, Iowa', t: '3,4,5,6,7,8,9,10,17U' }, { d: '2026-04-11', c: 'Waukee, Iowa', t: '8,9,10,17U' }, { d: '2026-05-02', c: 'Davenport, Iowa', t: '3,4,5,6,7' },
    { d: '2026-05-09', c: 'Bedford Park, Illinois', t: '7,8,9,10,17U' }, { d: '2026-05-16', c: 'Waukee, Iowa', t: '8,9,10,17U' }, { d: '2026-06-06', c: 'Hiawatha, Iowa', t: '3,4,5,6,7' },
    { d: '2026-06-13', c: 'Bettendorf, Iowa', t: '8,9,10,17U' }, { d: '2026-07-09', n: 'Run4Roses Classic', c: 'Louisville, Kentucky', t: '8,9,10,17U' },
    { d: '2026-07-12', n: 'Run4Roses Championship', c: 'Louisville, Kentucky', t: '9,10,17U' }, { d: '2026-07-17', c: 'Chicago, Illinois', t: '9,10,17U' }, { d: '2026-07-18', c: 'North Liberty, Iowa', t: '3,4,5,6,7' }
  ],
  titles: [
    { n: 'Heartland Hoopfest', r: 'Champions', y: 'April 2026', img: 'hoopfest' }, { n: 'Patriotic Shootout', r: 'Champions', y: '2025', img: 'patriotic' },
    { n: 'March to Dayton', r: 'Champions', y: 'USJN, 2025' }, { n: 'Battle of the Programs and Fall Finale', r: 'Champions', y: 'USJN' },
    { n: 'State Basketball Championship', r: 'State qualifier', y: '', img: 'state-qualifier' }
  ],
  photos: [
    ['gametime', 'Trophy and medals at Gametime Tourneys'], ['lady-p32', 'Six Ball Stars at Lady P32'], ['hoopfest', 'Heartland Hoopfest champions'], ['huddle-pink', 'Huddle, with a cheering section up top'],
    ['patriotic', 'Patriotic Shootout champions, 2025'], ['baseline', 'Medals at Beyond the Baseline'], ['state-qualifier', 'State Basketball Championship state qualifier'], ['boys-huddle', 'Ball Stars boys in a timeout'],
    ['medals-pink', 'Medals and pink shorts'], ['team-gym', 'Players and coaches before tip'], ['team-court', 'Team picture on the court'], 
    ['medals-gym', 'Medal winners'], ['bench', 'On the bench at Court 2'], 
    ['eby', 'Full gym at Eby Fieldhouse'], ['alumni-team', 'Ball Stars at a USJN event'], ['alumni-trip', 'On the road together'], ['kc', 'Kansas City']
  ],
  winter: { dates: 'January 4 to March 7', nights: 'December 14 and 16', place: 'Eby Fieldhouse', groups: [['3rd, 4th and 5th grade girls', '6:00 to 7:00 pm'], ['6th and 7th grade girls and boys', '7:00 to 8:00 pm']] },
  tiers: [
    ['MVP Sponsor', ['Large logo and name on all team shooting shirts', 'Logo on the website homepage', 'Logo on tournament schedules distributed to colleges locally and nationwide, posted on social media and shared with all families', 'Monthly social media shoutouts']],
    ['Slam Dunk Sponsor', ['Logo and name on all team shooting shirts', 'Logo on a secondary website page', 'Logo on tournament schedules sent to colleges, posted on social media and shared with families', 'Quarterly social media shoutouts']],
    ['All Star Sponsor', ['Name on all team shooting shirts', 'Logo on a secondary website page', 'Two social media shoutouts, one each season']],
    ['Teammate Sponsor', ['Name on all team shooting shirts', 'Name on a secondary website page']]
  ],
  news: [
    { id: 'elite40', tag: 'Program', d: 'July 2026', t: 'Iowa Ball Stars is now part of the Elite 40', b: ['The club has joined the Elite 40. The announcement called it a new chapter, with more exposure, more competition and more opportunities.', 'The 7th Grade, 8th Grade Elite and 10th Grade girls teams carry the E40 name this season.'], img: 'lady-p32' },
    { id: 'vore', tag: 'Commitment', d: 'Class of 2027', t: 'Taylor Vore commits to DMACC', b: ['Taylor Vore of Cedar Falls, a member of the 17U Elite team, has committed to DMACC.'], face: 'vore' },
    { id: 'mason', tag: 'Commitment', d: 'Class of 2027', t: 'Elizabeth Mason commits to Black Hawk College', b: ['Elizabeth Mason of Keokuk, a member of the 17U Elite team, has committed to Black Hawk College.'], face: 'mason' },
    { id: 'hoopfest', tag: 'Results', d: 'April 2026', t: 'Heartland Hoopfest champions', b: ['A Ball Stars girls team came home with the champions shirts from Heartland Hoopfest.'], img: 'hoopfest' }
  ]
};
/* picture sizes, so pages do not jump while loading */
window.IBS.dim = {'alumni-team': [1080, 810], 'alumni-trip': [1080, 810], 'alumni-two': [1080, 720], 'baseline': [1500, 1219], 'bench': [1500, 630], 'boys-huddle': [1500, 776], 'eby': [1500, 1125], 'gametime': [1500, 1315], 'hero': [1580, 1070], 'hoopfest': [1500, 1367], 'huddle-pink': [1500, 1228], 'kc': [984, 656], 'lady-p32': [1500, 1126], 'medals-gym': [765, 768], 'medals-pink': [1500, 1091], 'patriotic': [1500, 1384], 'state-qualifier': [1080, 810], 'team-court': [1079, 810], 'team-gym': [1440, 1380]};
