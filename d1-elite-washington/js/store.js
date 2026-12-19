/* D-1 Elite Washington sample site. SAMPLE STORE, kept apart from js/data.js. Every price on the site lives in this file.
   The 12 gear items, their prices and the shipping fee are invented for the sample. The club's real store is run by
   GearUp Sports (club.gearStore in js/data.js). Pictures go in img/store/<id>.jpg, square. js/site.js draws the pages.
   The three prices under "services" at the bottom are different: they are the club's real prices. */
window.D1STORE = {
  /* The one line every store page carries. */
  line: 'Sample store. The items, prices and checkout were made for this sample site. Nothing is ordered and no card is charged. Your real gear, prices and payment company drop in the same way.',

  /* Shipping is one flat sample fee. Pickup at practice is free. */
  ship: { fee: 8 },

  /* Filter chips on the store page, in order. */
  groups: [['players', 'Players'], ['fans', 'Fans and parents'], ['gear', 'Accessories']],

  /* Size lists. Each entry is [what is kept with the order, what the button says]. */
  sizes: {
    youth: [['Youth S', 'S'], ['Youth M', 'M'], ['Youth L', 'L'], ['Youth XL', 'XL']],
    adult: [['Adult S', 'S'], ['Adult M', 'M'], ['Adult L', 'L'], ['Adult XL', 'XL'], ['Adult 2XL', '2XL']]
  },

  /* The 12 items.
     group: players, fans or gear.  price: sample price in whole dollars.
     sizes: which size lists it comes in. An empty list means one size.
     num and last: whether the item takes a jersey number or a last name. 'need' means it must be filled in, 'may' means it can be left empty.
     text: one or two plain sentences. */
  items: [
    { id: 'uniform', name: 'Game uniform, jersey and shorts', group: 'players', price: 110, sizes: ['youth', 'adult'], num: 'need', last: 'need',
      text: 'The game jersey and shorts, sold as a set in one size. Check the number with your coach before you order, so no two players on a team match.' },
    { id: 'shooting-shirt', name: 'Long sleeve shooting shirt', group: 'players', price: 38, sizes: ['youth', 'adult'], num: 'need',
      text: 'The long sleeve warm up shirt for game days. The player\'s number goes on it.' },
    { id: 'practice-jersey', name: 'Reversible practice jersey', group: 'players', price: 32, sizes: ['youth', 'adult'], num: 'need',
      text: 'One jersey covers both sides of a scrimmage. The club\'s tryout notes ask for a reversible jersey too.' },
    { id: 'shorts-purple', name: 'Game shorts, purple', group: 'players', price: 34, sizes: ['youth', 'adult'],
      text: 'The game shorts on their own, for a second pair or a replacement.' },
    { id: 'hoodie-purple', name: 'Club hoodie, purple', group: 'fans', price: 55, sizes: ['youth', 'adult'],
      text: 'A pullover hoodie in club purple. For players, brothers, sisters and parents.' },
    { id: 'crew-graphite', name: 'Crewneck sweatshirt, graphite', group: 'fans', price: 45, sizes: ['youth', 'adult'],
      text: 'A crewneck sweatshirt in graphite, the gray from the club logo.' },
    { id: 'quarter-zip', name: 'Quarter zip, graphite', group: 'fans', price: 58, sizes: ['adult'],
      text: 'A quarter zip pullover in graphite, in adult sizes. Made with coaches and parents in mind.' },
    { id: 'tee-play', name: '"Play for each other" tee, white', group: 'fans', price: 22, sizes: ['youth', 'adult'],
      text: 'A white tee with the club motto, Play for each other.' },
    { id: 'tee-made', name: '"Elite is made, not born" tee, purple', group: 'fans', price: 22, sizes: ['youth', 'adult'],
      text: 'A purple tee with the club line, Elite is made, not born.' },
    { id: 'hat-graphite', name: 'Club hat, graphite', group: 'gear', price: 24, sizes: [],
      text: 'A graphite hat with the club mark. One size.' },
    { id: 'backpack', name: 'Team backpack', group: 'gear', price: 60, sizes: [], num: 'may',
      text: 'A backpack for shoes, a ball and a water bottle. Add the player\'s number so bags do not get mixed up at tournaments.' },
    { id: 'bottle', name: 'Water bottle', group: 'gear', price: 18, sizes: [],
      text: 'A water bottle with the club mark. The club\'s tryout notes ask every player to bring their own.' }
  ],

  /* Things a family can pay for that are not gear. These three prices are the CLUB'S REAL PRICES, not sample prices:
     the tryout fee is tryouts.fee in js/data.js ($10), and the two training plans are the ones on the club's training page
     (four trainings a month for $100, unlimited up to 12 a month for $200).
     A line like this has no size and no jersey number, its quantity is always one, and there is nothing to pick up or ship.
     month: true means the family picks the month the plan is for.  plan: the plan's name as the club's training page gives it. */
  services: [
    { id: 'tryout-fee', name: 'Tryout fee', price: 10 },
    { id: 'training-4', name: 'Skills training, four a month', plan: 'Four trainings a month', price: 100, month: true },
    { id: 'training-12', name: 'Skills training, unlimited, up to 12 a month', plan: 'Unlimited, up to 12 a month', price: 200, month: true }
  ]
};
