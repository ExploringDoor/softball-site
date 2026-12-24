/* Prospex Softball sample site content.
   REAL = taken from prospexsoftball.com on Dec 24, 2026. SAMPLE = made up to show a feature, labelled on the page. */
window.PX = {
  club: 'Prospex Softball',
  short: 'Prospex',
  region: 'North Alabama',
  founded: 2014,
  tagline: 'Empowering athletes to rise to the next level',
  intro: 'Through our proven connections, resources, and developmental tools, we help each athlete build their own path to success.',
  contact: { name: 'Alex Howard', role: 'Coordinator of Player & Coach Development', phone: '256-486-7302', email: 'alex.howard.softball@gmail.com' },
  social: [
    { n: 'Facebook', u: 'https://www.facebook.com/profile.php?id=100064334276599' },
    { n: 'Instagram', u: 'https://www.instagram.com/prospexsoftball/' },
    { n: 'X', u: 'https://x.com/prospexsoftball' }
  ],

  /* REAL: home page of the club's site */
  stages: [
    { age: '8U to 10U', title: 'Building the foundation', text: 'Focus is on player development, game understanding, and learning through experience. Players are introduced to the fundamentals of the game and put those lessons into practice through local tournaments. Most events are close to home and do not require overnight travel.' },
    { age: '12U', title: 'Transition and growth', text: 'This age group marks the transition from youth play into our more competitive programs. The emphasis shifts toward preparing athletes for higher levels of competition. Tournaments often include regional events that may require overnight stays.' },
    { age: '14U to 18U', title: 'Exposure and opportunity', text: 'Designed for college exposure and to help players take the next step. These teams travel to high profile tournaments and showcases where college coaches are in attendance. Our expanding network of college connections helps open doors for players ready to compete beyond high school.' }
  ],
  philosophy: ['Hard work', 'Dedication', 'Guidance'],

  /* REAL: About page */
  about: [
    'Founded in 2014 by Matt Adams, Prospex Softball is committed to developing elite student athletes who are prepared to compete at the highest levels of the game and succeed beyond it.',
    'Our mission is to provide a platform where athletes can grow through high level competition, elite training, and national exposure.',
    'Through a proven track record, including Top 10 national team finishes in 2019 and 2020, and nearly 200 athletes advancing to play collegiately, Prospex Softball is dedicated to helping players reach their full potential both on and off the field.',
    'We don\'t just build athletes, we develop confident, driven young women ready for the next level.'
  ],
  facts: [
    { big: '2014', small: 'Founded by Matt Adams' },
    { big: 'Nearly 200', small: 'Athletes on to college softball' },
    { big: 'Top 10', small: 'National team finishes, 2019 and 2020' },
    { big: '14', small: 'Teams on the club list, 8U to 18U' }
  ],

  staff: [
    { id: 'matt-adams', n: 'Matt Adams', role: 'Owner & Founder', photo: '', bio: [
      'Matt Adams is the founder and owner of Prospex Softball, the travel softball organization he established in 2014.',
      'His playing career began on the baseball field, where he competed for four years at the collegiate level before advancing to professional baseball in the Frontier League. Before softball he coached high school baseball and football.',
      'Under his leadership, Prospex has earned multiple Top 5 finishes at national championship events such as PGF, Alliance, and USA Gold, along with Top 10 national rankings.',
      'He has helped guide nearly 200 athletes to the collegiate level, emphasizing character, accountability, and long term development.'
    ] },
    { id: 'alex-howard', n: 'Alex Howard', role: 'Coordinator of Player & Coach Development', photo: 'img/staff/alex-howard.webp', pos: '50% 22%', bio: [
      'Alex Howard is a coach with Prospex Softball and a former standout player within the organization. She spent seven years developing her game in the Prospex program.',
      'She was a key contributor on multiple high level teams, including two squads that achieved Top 10 national rankings, then continued her career as a middle infielder at Jacksonville State University.',
      'She specializes in hitting and infield play, while also emphasizing the mental side of the game: confidence, composure, and resilience.'
    ] }
  ],
  /* Team coaches. Photos only where the club's own team page puts that photo with that name. */
  coaches: [
    { n: 'Matt Standridge', team: 'premier-16u', photo: 'img/staff/matt-standridge.webp', pos: '50% 30%' },
    { n: 'Morgan Weatherwax', team: 'weatherwax-16u', alum: 'Wallace State' },
    { n: 'Jada Terry', team: 'weatherwax-16u', alum: 'Jacksonville State' },
    { n: 'Kalynn Sallee', team: 'sallee-14u' },
    { n: 'Peyton Sallee', team: 'sallee-14u' },
    { n: 'Addie Robinson', team: 'robinson-14u' },
    { n: 'Ava Rhoden', team: 'robinson-14u' },
    { n: 'Haven Steeley', team: 'steeley-hyche-14u', photo: 'img/staff/haven-steeley.webp', pos: '50% 20%' },
    { n: 'McKenzie Hyche', team: 'steeley-hyche-14u' },
    { n: 'Aspen Teague', team: 'teague-18u' }
  ],

  /* REAL: the 14 rows of the club's Teams page (Aug 2026), in the club's order. */
  teams: [
    { id: 'premier-18u-howard', name: 'Prospex Premier 18U Howard', age: '18U' },
    { id: 'premier-16u', name: 'Prospex Premier', age: '16U', grad: '2028', roster: 'premier-16u', page: 'Prospex Premier 16U',
      coaches: [{ n: 'Matt Adams', ph: '256-558-9032' }, { n: 'Matt Standridge', ph: '256-502-3970' }, { n: 'Alex Howard', ph: '256-486-7302' }] },
    { id: 'weatherwax-16u', name: 'Prospex Weatherwax', age: '16U', grad: '2027 / 2028', roster: 'weatherwax-16u', page: 'Prospex 16U Weatherwax',
      coaches: [{ n: 'Morgan Weatherwax', ph: '256-303-6070' }, { n: 'Jada Terry', ph: '256-606-3165' }] },
    { id: 'sallee-14u', name: 'Prospex Premier Sallee', age: '14U', grad: '2030', roster: 'sallee-14u', page: 'Prospex 14U Sallee',
      coaches: [{ n: 'Kalynn Sallee', ph: '256-385-0511' }, { n: 'Peyton Sallee' }] },
    { id: 'robinson-14u', name: 'Prospex Robinson', age: '14U', grad: '2030 to 2032', roster: 'robinson-14u', page: 'Prospex 14U Robinson',
      coaches: [{ n: 'Addie Robinson', ph: '334-646-0178' }, { n: 'Ava Rhoden' }] },
    { id: 'premier-2029', name: 'Prospex Premier 2029' },
    { id: 'p-2028', name: 'Prospex 2028' },
    { id: 'p-2029', name: 'Prospex 2029' },
    { id: 'p-2030', name: 'Prospex 2030' },
    { id: 'johnson-2031', name: 'Prospex 2031 Johnson', coaches: [{ n: 'Coach Johnson' }] },
    { id: 'hamm-2031', name: 'Prospex 2031 Hamm' },
    { id: 'walker-ms-2031', name: 'Prospex MS 2031 Walker' },
    { id: 'next-level', name: 'Prospex Next Level' },
    { id: 'jones-8u', name: 'Prospex 8U Jones', age: '8U', coaches: [{ n: 'Coach Jones' }] }
  ],
  /* REAL: team pages still live on the club's site from summer 2026, not in the current Teams table. */
  summerTeams: [
    { id: 'teague-18u', name: 'Prospex 18U Teague', age: '18U', grad: '2025 / 2026', roster: 'teague-18u', page: 'Prospex 18U Teague', summer: true,
      coaches: [{ n: 'Aspen Teague' }] },
    { id: 'steeley-hyche-14u', name: 'Prospex 14U Steeley/Hyche', age: '14U', grad: '2029 to 2031', roster: 'steeley-hyche-14u', page: 'Prospex 14U Steeley/Hyche', summer: true,
      coaches: [{ n: 'Haven Steeley', ph: '256-599-8885' }, { n: 'McKenzie Hyche' }] }
  ],

  /* REAL: tryout flyers and the Fall 2026 tryout page */
  tryouts: [
    { date: 'August 1, 2026', place: 'UNA Softball Field', addr: '1 Harrison Plaza, Florence, AL 35632', times: [['12U to 14U', '9:00 AM to 11:00 AM'], ['16U to 18U', '1:00 PM to 3:00 PM']], fee: '$25 cash at check in', flyer: 'img/flyers/tryouts-aug1.webp' },
    { date: 'August 15, 2026', place: 'Thompson High School Softball Field', addr: '1921 Warrior Pkwy, Alabaster, AL 35007', times: [['14U', '9:00 AM to 11:00 AM'], ['16U & 18U', '12:00 PM to 3:00 PM']], fee: '$25 cash at check in', flyer: 'img/flyers/tryouts-aug15.webp' }
  ],
  tryoutNotes: ['Tryout evaluation by college coaches: receive feedback on your skills and performance.', 'Instruction from college coaches: learn, improve, get noticed.'],
  pastSites: ['Appalachian High School, Oneonta (8U, 10U and 12U)', 'Northwest Shoals, Muscle Shoals (16U and 18U)'],

  /* REAL: Softball Explosion Training flyer and sign up page. The club posts no price. */
  training: {
    name: 'Softball Explosion Training',
    line: 'Train hard. Get better. Explode on the field.',
    place: 'Clubhouse 256', addr: '61 Almond Dr, Arab, AL 35016',
    days: 'Tuesdays & Thursdays', start: 'Started in September 2026',
    slots: [['Tuesday', '6:00 to 7:30 PM'], ['Tuesday', '7:30 to 9:00 PM'], ['Thursday', '6:00 to 7:30 PM'], ['Thursday', '7:30 to 9:00 PM']],
    pillars: [['Overall explosion', 'First step quickness and explosive movement'], ['Power', 'Total body power and functional strength'], ['Mental toughness', 'Focus, resilience and confidence']],
    includes: ['Movement efficiency', 'Explosion development', 'Mental development', 'Small group training for maximum results'],
    ages: ['10U', '12U', '14U', '16U', '18U'],
    samplePrice: 20, blocks: [4, 8],
    flyer: 'img/flyers/training.webp'
  },

  photos: [
    { f: 'team-plaque', w: 1141, h: 842, c: 'Elite 50. The plaque reads 2025 Champions.' },
    { f: 'program', w: 1600, h: 1067, c: 'Prospex teams together' },
    { f: 'huddle', w: 1500, h: 1000, c: 'Meeting at the circle' },
    { f: 'gloves', w: 1440, h: 1080, c: 'Gloves on the line' },
    { f: 'pitcher-black', w: 1500, h: 1000, c: 'In the circle' },
    { f: 'third-base', w: 1600, h: 1223, c: 'Safe at third' },
    { f: 'batter', w: 1600, h: 1216, c: 'At the plate' },
    { f: 'pitcher-blue', w: 1600, h: 1165, c: 'Delivery' },
    { f: 'catcher', w: 1600, h: 1412, c: 'Behind the plate' },
    { f: 'fist-bump', w: 1600, h: 1091, c: 'Coming home' },
    { f: 'coach-smile', w: 1600, h: 1140, c: 'Between innings' },
    { f: 'smile', w: 1600, h: 1246, c: 'Game day' }
  ],

  news: [
    { date: 'July 12, 2026', title: 'Training sign up', text: 'Register for Softball Explosion Training starting in September. Tuesdays and Thursdays at Clubhouse 256 in Arab.', link: 'training.html', cta: 'Training details', src: 'Posted on the club site as "Training Sign Up"' },
    { date: 'Summer 2026', title: 'Fall 2026 tryouts: Florence and Alabaster', text: 'Two tryout days with college coaches evaluating: August 1 at the UNA Softball Field in Florence and August 15 at the Thompson High School Softball Field in Alabaster. $25 cash at check in.', link: 'tryouts.html', cta: 'Tryout details', src: 'From the club\'s tryout flyers' },
    { date: '2025', title: 'Elite 50 champions', text: 'A Prospex team with the Elite 50 plaque. The plaque reads 2025 Champions.', link: 'photos.html', cta: 'See the photos', photo: 'team-plaque', src: 'Photo on the club\'s home page' }
  ]
};
