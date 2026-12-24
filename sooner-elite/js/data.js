/* Sooner Elite Basketball Club sample site: all content lives here.
   PHOTOS: set hero, or a team's photo, to an image path and it shows up on the page by itself.
   Example: photos.hero = { src: 'img/hero.webp', alt: '16U boys team', cap: 'Caption', w: 1600, h: 1067 } */
window.SE = {
  club: {
    name: 'Sooner Elite Basketball Club', short: 'Sooner Elite', city: 'Yukon, Oklahoma',
    email: 'soonerelitehoops@gmail.com', gym: 'CCY Church', addr: '620 W Vandament Ave, Yukon, OK',
    facebook: 'https://www.facebook.com/profile.php?id=61592460702693'
  },
  photos: {
    hero: { src: 'img/fb/game-2.webp', alt: 'Sooner Elite boys in black jerseys during a game', cap: 'Sooner Elite in black', w: 1158, h: 686 },
    teams: { src: 'img/fb/game-1.webp', alt: 'Sooner Elite boys in black jerseys lined up near the lane during a game', cap: 'Sooner Elite in black', w: 1158, h: 640 }
  },
  coaches: [
    { name: 'Bryan Howard', role: 'Coach / Director', phone: '405-313-3137' },
    { name: 'Tyler Young', role: 'Coach', phone: '405-802-9383' }
  ],
  /* club: on the club's Our Teams page. circuit: on its Prep Hoops Circuit page. */
  teams: [
    { age: '11U', side: 'Girls', club: 1 }, { age: '11U', side: 'Boys', club: 1 },
    { age: '13U', side: 'Girls', club: 1 }, { age: '13U', side: 'Boys', club: 1 },
    { age: '15U', side: 'Girls', circuit: 1 }, { age: '15U', side: 'Boys', circuit: 1 },
    { age: '16U', side: 'Girls', club: 1, circuit: 1 }, { age: '16U', side: 'Boys', club: 1, circuit: 1 },
    { age: '17U', side: 'Girls', club: 1, circuit: 1 }, { age: '17U', side: 'Boys', club: 1, circuit: 1 }
  ],
  tryouts: ['2026-12-19', '2027-01-16', '2027-02-06'],
  training: { price: 5, time: '7:30 to 8:30 PM', day: 'Tuesday nights', who: 'Boys and girls, 3rd to 12th grade' },
  smallGroup: { day: 'Monday nights', time: '8:00 to 9:00 PM', where: 'Yukon' },
  lookingFor: ['8th grade boys basketball players', 'High school boys teams looking for games'],
  skills: ['Ball handling', 'Shooting', 'Passing', 'Defense', 'Basketball IQ'],
  sampleGames: [
    { date: '2027-03-13', what: 'Spring tournament, day 1', who: 'All teams', where: 'Gym to be posted' },
    { date: '2027-03-14', what: 'Spring tournament, day 2', who: 'All teams', where: 'Gym to be posted' },
    { date: '2027-04-17', what: 'Prep Hoops Circuit weekend', who: '15U, 16U, 17U', where: 'Gym to be posted' },
    { date: '2027-05-08', what: 'Prep Hoops Circuit weekend', who: '15U, 16U, 17U', where: 'Gym to be posted' }
  ],
  store: [
    { id: 'hoodie', name: 'Club Hoodie', price: 45, img: 'img/hoodie.webp', alt: 'Black Sooner Elite hoodie with the club badge on the front', sizes: ['XXL'], note: 'XXL is the size listed right now' },
    { id: 'tee', name: 'Club T-shirt', price: 25, img: 'img/tee.webp', alt: 'Black Sooner Elite T-shirt with the club badge on the front', sizes: ['Medium', 'Large', 'XL', 'XXL', 'XXXL'] },
    { id: 'sticker', name: 'Window Sticker', price: 2, img: 'img/sticker.webp', alt: 'Sooner Elite window stickers on a white board', sizes: null }
  ],
  /* game: 1 puts a picture in the Games group on the Photos page, shown whole. The rest are Gear. */
  gallery: [
    { src: 'img/fb/game-2.webp', cap: 'Sooner Elite in black', game: 1, w: 1158, h: 686 },
    { src: 'img/fb/game-1.webp', cap: 'Sooner Elite in black', game: 1, w: 1158, h: 640 },
    { src: 'img/tee.webp', cap: 'Club T-shirt' }, { src: 'img/hoodie.webp', cap: 'Club hoodie' },
    { src: 'img/sticker.webp', cap: 'Window stickers' }, { src: 'img/teeflat.webp', cap: 'The badge on the T-shirt' },
    { src: 'img/hoodflat.webp', cap: 'The badge on the hoodie' }
  ],
  sponsors: [
    { name: 'Elite Partner', price: 1000, gets: ['Logo on custom team jerseys', 'Premier website placement', 'Social media spotlight series', 'Tournament banner recognition'] },
    { name: 'Select Partner', price: 750, gets: ['Logo on warm-up shirts', 'Website logo placement', 'Mid-tier social recognition', 'Monthly newsletter mention'] },
    { name: 'Club Supporter', price: 500, gets: ['Digital recognition badge', 'Website footer credit', 'Season tip-off shoutout', 'Program mention'] }
  ]
};
