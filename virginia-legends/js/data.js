/* Virginia Legends sample site data. Everything below was read on Dec 24, 2026. Sources are noted beside each block.
   14U and under: first name and last initial only, everywhere. No player emails, schools or social links are carried over. */
window.V = {
  club: 'Virginia Legends',
  home: [-76.2476, 36.8695], // 2621 Arkansas Ave, Norfolk, placed with the U.S. Census address lookup
  since: 1985, // https://virginialegends.com/about-us/ "graduating hundreds of players into collegiate programs since 1985"
  phoneA: '757-328-6347', phoneB: '434-981-1775', // footer of every page on virginialegends.com
  email: 'LegendsFreitager@gmail.com', // footer and https://virginialegends.com/about-us/contact-us/
  fb: 'https://www.facebook.com/VirginiaLegendsSoftball', ig: 'https://instagram.com/virginialegendspremier18u', x: 'https://twitter.com/VALegends',

  /* https://virginialegends.com/teams/ ("2026-2027 season") lists these nine teams, in this order. */
  teams: [
    { id: '18u-premier', age: '18U', name: 'Premier', full: '18U Legends Premier',
      photo: 'pink-18u.webp', cap: '18U Premier, fall 2026', fit: 'team',
      /* https://virginialegends.com/18u-legends-premier/ */
      staff: [['Heidi Freitager', 'Manager and head coach', '434-981-1775', 'freitager@virginialegends.com'], ['Kimmy Brown', 'Coach', '757-810-2079', 'kbrown@virginialegends.com'], ['Brock Creque', 'Coach', '757-781-7053', '']],
      note: 'Coached by a former ACC coach, a USVI national team coach and former college players. The team travels to Colorado, Georgia, New Jersey and more.', // tryout ad on https://virginialegends.com/tryouts/
      roster: ['jordan-morey', 'evie-miani', 'karlee-layne', 'aniyah-sims', 'mollie-pickeral', 'lucy-lively', 'emma-alcorn', 'rebekah-caballero', 'layla-berry', 'brielle-creque', 'liv-holmes', 'taylor-twitchell', 'charleigh-lupton'] },
    { id: '18u-parker', age: '18U', name: 'Parker', full: '18U Legends Parker',
      /* https://virginialegends.com/18u-legends-parker/ ; phone from /teams/ ; email from the 14U/16U/18U tryout flyer on /tryouts/ */
      staff: [['Melvin Parker', 'Manager and head coach', '781-697-7550', 'mparker@virginialegends.com'], ['James Bacote Jr.', 'Coach', '', ''], ['Ashleigh Wilson', 'Coach', '', ''], ['Michael Porter', 'Coach', '', '']],
      roster: ['kiara-parker', 'carleigh-mccoy', 'adrianna-vega', 'emaleigh-hicks', 'amiya-wilson', 'emma-porter', 'gabby-eleftheratos', 'elena-cooley', 'aj-lomogda', 'skyleigh-jones', 'brinley-shrewsberry', 'malia-mclain'] },
    { id: '16u-premier', age: '16U', name: 'Premier', full: '16U Legends Premier',
      /* https://virginialegends.com/16u-legends-premier/ and /teams/ */
      staff: [['Brandon Patenaude', 'Manager and head coach', '804-317-0107', 'patenaude@virginialegends.com']],
      roster: ['madison-barnes', 'kynlee-miller', 'graceyn-monahan', 'olivia-notari', 'maitlyn-richardson', 'jakiah-mosley', 'layla-berry', 'lillian-mauck', 'gwyn-davis', 'alice-rabin', 'paislee-patenaude', 'mia-solie'] },
    { id: '16u-jackson', age: '16U', name: 'Jackson', full: '16U Legends Jackson',
      photo: 'jackson-circle.webp', cap: '16U Jackson between innings, fall 2026', fit: 'wide',
      /* https://virginialegends.com/16u-legends-jackson/ */
      staff: [['Eddie Jackson', 'Manager and head coach, club president', '757-328-6347', 'jackson@virginialegends.com', 'eddie.webp'], ['Danny Brooks', 'Coach', '', '', 'danny.webp'], ['Ryan Melton', 'Coach', '', '', 'melton.webp'], ['Ryan Ilagan', 'Coach', '', '', 'ryan.webp']],
      roster: ['kk-crites', 'londyn-galligan', 'winnie-carlton', 'zoe-elliott', 'taylor-wood', 'julia-melton', 'morgan-frye', 'molly-winslow', 'avery-lowe', 'shar-jones', 'aubree-powers'], extra: [['22', 'Mak I.', '2030', 'LHP, 1B, OF']] },
    { id: '14u-prather', age: '14U', name: 'Prather', full: '14U Legends Prather',
      photo: 'prather-gold.webp', cap: 'Gold Bracket champions, June 2026', fit: 'team',
      /* https://virginialegends.com/14u-legends-prather/ */
      staff: [['Leanna Prather', 'Manager and head coach', '757-816-2121', 'prather@virginialegends.com', 'leanna.webp'], ['Tony Vasquez', 'Coach', '', '', 'tony.webp'], ['Matt Dess', 'Coach', '', '', 'matt.webp']],
      young: [['1', 'Ashleigh B.', '2030'], ['3', 'Mak I.', '2030'], ['7', 'Lily S.', '2030'], ['11', 'Melanie O.', '2031'], ['12', 'Mallory D.', '2031'], ['13', 'Alexis V.', '2031'], ['15', 'Sydney A.', '2030'], ['29', 'Channing P.', '2031'], ['31', 'Keilyn P.', '2030'], ['32', 'Reagan B.', '2030'], ['36', 'Hanna A.', '2031'], ['50', 'Rox R.', '2030']] },
    { id: '14u-maddox', age: '14U', name: 'Maddox', full: '14U Legends Maddox',
      /* https://virginialegends.com/14u-legends-maddox/ (six players named so far) */
      staff: [['Jake Maddox', 'Manager and head coach', '757-639-5405', ''], ['Chase Beshore', 'Coach', '', ''], ['Brian Schuyler', 'Coach', '', ''], ['Holley Maddox', 'Coach', '', '']],
      young: [['2', 'Audra B.', ''], ['4', 'Skylar B.', ''], ['11', 'Emilie A.', ''], ['16', 'Kyla H.', ''], ['51', 'Payton S.', ''], ['99', 'Haylee M.', '']] },
    { id: '12u-coxwell', age: '12U', name: 'Coxwell', full: '12U Legends Coxwell',
      staff: [['Rob Coxwell', 'Manager and head coach', '757-567-2358', '']] }, // https://virginialegends.com/teams/
    { id: '12u-daniels', age: '12U', name: 'Daniels', full: '12U Legends Daniels',
      photo: 'daniels-finalist.webp', cap: 'East Coast Championship finalists, June 2026', fit: 'team', staff: [] }, // named on /teams/; results from the club's Facebook page
    { id: '10u-durant', age: '10U', name: 'Durant', full: '10U Legends Durant',
      /* 10U tryout flyer on https://virginialegends.com/tryouts/ */
      staff: [['David Durant', 'Head coach', '757-817-7320', 'ddurant8@virginialegends.com'], ['Rick Stephenson', 'Assistant coach', '757-754-9753', 'rick19@virginialegends.com']],
      note: 'A newly formed 10U team for players born in 2016 and 2017.' }
  ],

  /* Tryout flyer on https://virginialegends.com/tryouts/ : based out of Augusta County, tryouts at Fort Defiance High School. Not on the club's list of nine. */
  dunkum: { full: '14U Dunkum/Roller', where: 'Augusta County', phone: '540-292-8216' },

  /* 16U and 18U players: number, class, position and photo from the four team pages above.
     Positions marked r come from https://virginialegends.com/recruitable-athletes/ (same player, last season's team). */
  players: {
    'jordan-morey': { n: 'Jordan Morey', no: '00', c: 2028, pos: 'C, 1B, 3B', img: 'morey', sm: 1 },
    'evie-miani': { n: 'Evie Miani', no: '2', c: 2028, pos: 'C, 2B', img: 'miani', sm: 1 },
    'karlee-layne': { n: 'Karlee Layne', no: '3', c: 2027, pos: 'OF, P, MIF', img: 'layne', sm: 1, commit: 'Batten University', at: 'vwu' },
    'aniyah-sims': { n: 'Aniyah Sims', no: '4', c: 2028, pos: 'CF, LF', img: 'sims', sm: 1 },
    'mollie-pickeral': { n: 'Mollie Pickeral', no: '7', c: 2028, pos: 'P, 1B', img: 'pickeral', sm: 1 },
    'lucy-lively': { n: 'Lucy Lively', no: '10', c: 2028, pos: '3B, 2B', img: 'lively', sm: 1 },
    'emma-alcorn': { n: 'Emma Alcorn', no: '11', c: 2027, pos: 'RHP, 1B', img: 'elcorn', sm: 1 },
    'rebekah-caballero': { n: 'Rebekah Caballero', no: '20', c: 2028, pos: 'SS, 2B, UTL', img: 'caballero', sm: 1 },
    'layla-berry': { n: 'Layla Berry', no: '22', c: 2029, pos: 'SS, 2B, OF', img: 'berry', sm: 1 },
    'brielle-creque': { n: 'Brielle Creque', no: '23', c: 2027, pos: 'SS, 2B', img: 'creque', sm: 1 },
    'liv-holmes': { n: 'Liv Holmes', no: '24', c: 2027, pos: 'C, 3B, 1B', img: 'holmes', sm: 1 },
    'taylor-twitchell': { n: 'Taylor Twitchell', no: '31', c: 2027, pos: 'P, 2B, OF', img: 'twitchell', sm: 1 },
    'charleigh-lupton': { n: 'Charleigh Lupton', no: '86', c: 2027, pos: 'C, MIF', img: 'lupton', sm: 1, commit: 'Long Island University', at: 'liu' },

    'kiara-parker': { n: 'Kiara Parker', no: '1', c: 2028, pos: 'SS, C, UTL' },
    'carleigh-mccoy': { n: 'Carleigh McCoy', no: '', c: 2028, pos: 'SS' },
    'adrianna-vega': { n: 'Adrianna Vega', no: '6', c: 2027, pos: 'OF, 2B' },
    'emaleigh-hicks': { n: 'Emaleigh Hicks', no: '7', c: 2028, pos: 'C' },
    'amiya-wilson': { n: 'Amiya Wilson', no: '9', c: 2028, pos: 'P, OF, SS' },
    'emma-porter': { n: 'Emma Porter', no: '10', c: 2028, pos: 'P' },
    'gabby-eleftheratos': { n: 'Gabby Eleftheratos', no: '13', c: 2029, pos: '' },
    'elena-cooley': { n: 'Elena Cooley', no: '14', c: 2029, pos: 'C, OF, 1B' },
    'aj-lomogda': { n: 'AJ Lomogda', no: '25', c: 2028, pos: 'LHP, 1B, OF' },
    'skyleigh-jones': { n: 'Skyleigh Jones', no: '31', c: 2029, pos: '' },
    'brinley-shrewsberry': { n: 'Brinley Shrewsberry', no: '37', c: 2028, pos: '' },
    'malia-mclain': { n: 'Malia McLain', no: '44', c: 2027, pos: '' },

    'madison-barnes': { n: 'Madison Barnes', no: '1', c: 2029, pos: '', img: 'barnes' },
    'kynlee-miller': { n: 'Kynlee Miller', no: '8', c: 2029, pos: 'C, UTL' },
    /* The 16U Premier page prints GRACE, but the roster graphic the club posted Dec 21, 2026 (uploads/2026/12/IMG_2063.png) and her photo's file name both print GRACEYN. */
    'graceyn-monahan': { n: 'Graceyn Monahan', no: '9', c: 2029, pos: '', img: 'monahan' },
    'olivia-notari': { n: 'Olivia Notari', no: '12', c: 2029, pos: 'P, SS' },
    'maitlyn-richardson': { n: 'Maitlyn Richardson', no: '13', c: 2029, pos: '' },
    'jakiah-mosley': { n: 'Jakiah Mosley', no: '15', c: 2029, pos: '' },
    'lillian-mauck': { n: 'Lillian Mauck', no: '37', c: 2029, pos: 'P, UTL', img: 'mauck' },
    'gwyn-davis': { n: 'Gwyn Davis', no: '38', c: 2029, pos: 'C, 3B', img: 'davis' },
    'alice-rabin': { n: 'Alice Rabin', no: '40', c: 2029, pos: '' },
    'paislee-patenaude': { n: 'Paislee Patenaude', no: '50', c: 2030, pos: '', img: 'patenaude' },
    'mia-solie': { n: 'Mia Solie', no: '88', c: 2030, pos: '', img: 'solie' },

    'kk-crites': { n: 'Makayla "KK" Crites', no: '00', c: 2029, pos: '', img: 'kk' },
    'londyn-galligan': { n: 'Londyn Galligan', no: '1', c: 2030, pos: '', img: 'londyn' },
    'winnie-carlton': { n: 'Winnie Carlton', no: '2', c: 2029, pos: '', img: 'winnie' },
    'zoe-elliott': { n: 'Zoe Elliott', no: '3', c: 2029, pos: '', img: 'zoe' },
    'taylor-wood': { n: 'Taylor Wood', no: '6', c: 2029, pos: '', img: 'tayor' },
    'julia-melton': { n: 'Julia Melton', no: '7', c: 2030, pos: '', img: 'julia1' },
    'morgan-frye': { n: 'Morgan Frye', no: '9', c: 2028, pos: 'C, UTL', img: 'morgan' },
    'molly-winslow': { n: 'Molly Winslow', no: '10', c: 2028, pos: '', img: 'molly2' },
    'avery-lowe': { n: 'Avery Lowe', no: '14', c: 2029, pos: '', img: 'avery' },
    'shar-jones': { n: 'Shar Jones', no: '15', c: 2030, pos: 'OF, 3B, 1B', img: 'shar-2' },
    'aubree-powers': { n: 'Aubree Powers', no: '67', c: 2029, pos: '', img: 'aubree' }
  },

  /* https://virginialegends.com/commits-alumnae/ "'24-'26 College Commits" */
  commits: [
    { n: 'Charleigh Lupton', c: '2027', s: 'Long Island University', p: 'charleigh-lupton' },
    { n: 'Karlee Layne', c: '2027', s: 'Batten University', p: 'karlee-layne' }, // listed there as Virginia Wesleyan, renamed Batten University July 1, 2026; the 18U Premier page already says Batten
    { n: 'Emily Jackson', c: '2026', s: 'UNC Wilmington' }, { n: 'Cailin Rendell', c: '2026', s: 'Wofford College' },
    { n: 'Sadie Moore', c: '2026', s: 'Roanoke College' }, { n: 'Kylie Salyers', c: '2026', s: 'Christopher Newport University' },
    { n: 'Mackenzie Mongillo', c: '2026', s: 'Regent University' }, { n: 'Alayna Davidson', c: '2026', s: 'Regent University' }
  ],

  /* The club's public Facebook page and its team pages, June and July 2026. Highlights only. */
  log: [
    { id: 'east', d: 'July 2026', t: 'Third at Eastern Nationals', b: 'Dunkum/Roller 14U went 7-2 and brought home third place from the USA Softball Eastern National Championship.', img: 'dunkum-third.webp', w: 649, h: 590, mark: '3', team: '14U Dunkum/Roller' },
    { id: 'coast', d: 'June 2026', t: 'Second at the East Coast Championship', b: 'Daniels went 7-1 in Virginia Beach and scored 89 runs on the way to second place in the Diamond bracket.', img: 'daniels-finalist.webp', w: 1114, h: 808, mark: '2', team: 'Daniels' },
    { id: 'gold', d: 'June 2026', t: 'Gold Bracket champions', b: 'Prather 14U played nine games, went 4-1-1 in pool play and won its first Gold Bracket championship at 14U.', img: 'prather-gold.webp', w: 1014, h: 809, mark: '1', team: '14U Prather' },
    { id: 'beach', d: 'June 2026', t: '6-1 at the Beach Party', b: 'The 12U 2032 team went 6-1 at the East Coast Beach Party Tournament. They outscored opponents 53-10 and struck out 44.', mark: '', team: '12U 2032' },
    /* https://virginialegends.com/virginia-legends-to-host-18th-annual-golf-tournament-sponsorships-now-open/ */
    { id: 'golf', d: 'June 19, 2026', t: '18th annual golf tournament', b: 'A four player scramble at Sleepy Hole Golf Course in Suffolk, with a morning and an afternoon flight. The money raised helps pay for our teams.', mark: '', team: 'Whole club', link: 'golf.html' },
    /* The plaque in the photo reads: Virginia USSSA Eastern State Tournament, 10U "B" Division, Champion, 2026 */
    { id: 'state', d: 'June 2026', t: '10U B Eastern State champions', b: 'Playing 10U last summer, Daniels won the USSSA Eastern State Tournament in Williamsburg. They went 5-0, hit .533 as a team and made three errors all weekend.', img: 'daniels-state.webp', w: 1058, h: 864, mark: '1', team: 'Daniels' }
  ],

  /* https://virginialegends.com/about-us/ */
  values: [['Integrity', 'Win or lose, we treat others with respect.'], ['Competitiveness', 'We play hard from beginning to end.'], ['Respect', 'We put others first at all times.'], ['Accountability', 'We hold our players accountable for striving to achieve educational and life success through hard work both on and off the field of play.'], ['Virtue', 'We have created a standard of excellence that must be upheld by coaches and players at all times.']],

  /* https://virginialegends.com/about-us/contact-us/ "board of directors" */
  board: [['Eddie Jackson', 'President', '757-328-6347', 'eddie.webp'], ['Keith Biando', 'Vice president', '757-615-5703', ''], ['Kathy Cannon', 'Treasurer', '757-621-0105', '']],

  /* 18th annual tournament page (2026 prices) */
  golf: { packs: [['Title sponsor', 2000, '2 foursomes, banners at registration and one hole, logo on signage, social media with a link, an insert in the bag, a tent at the hole of your choice'], ['Platinum sponsor', 1500, '2 foursomes, banner at registration, logo on signage, social media, a tent at a hole'], ['Gold sponsor', 1000, '1 foursome, logo on signage, social media, a tent at a hole'], ['Hole sponsor, full day', 600, 'Set up a tent, give things away, meet every group'], ['Hole sponsor, one flight', 350, 'Morning or afternoon'], ['Beverage cart, lunch or contest sponsor', 250, 'Starts at $250'], ['Morning foursome', 575, '8:00 AM start'], ['Afternoon foursome', 480, '1:00 PM start']] },

  /* Towns printed beside players on the 18U Premier and 16U Jackson pages, joined up with no names attached. lat, lon are the towns themselves. */
  towns: [['Virginia Beach', 36.80, -76.03], ['Chesapeake', 36.70, -76.27], ['Suffolk', 36.73, -76.60], ['Norfolk', 36.90, -76.25], ['Hampton', 37.05, -76.33], ['Newport News', 37.10, -76.52], ['Yorktown', 37.23, -76.52], ['Gloucester', 37.41, -76.53], ['Richmond', 37.54, -77.44], ['Goochland', 37.69, -77.89], ['Mineral', 38.01, -77.91], ['Charlottesville', 38.03, -78.48], ['Culpeper', 38.47, -78.00], ['Leesburg', 39.11, -77.56], ['Moneta', 37.18, -79.62], ['Waldorf, MD', 38.62, -76.94]],

  /* Club photos: media library of virginialegends.com and the club's Facebook page. No names are attached to anyone here. */
  photos: [{"f": "g/catcher-16u.webp", "w": 1300, "h": 908, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/at-bat-10.webp", "w": 1300, "h": 965, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/pink-at-bat.webp", "w": 1300, "h": 849, "k": "18U", "c": "18U Premier in pink, fall 2026"},
    {"f": "g/high-five.webp", "w": 1168, "h": 864, "k": "14U", "c": "14U Prather, November 2026"},
    {"f": "g/at-bat-1.webp", "w": 1300, "h": 1034, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/on-deck.webp", "w": 1300, "h": 1057, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/handshake.webp", "w": 1203, "h": 902, "k": "18U", "c": "18U Premier after a game, fall 2026"},
    {"f": "g/state.webp", "w": 1058, "h": 864, "k": "Trophies", "c": "Daniels, USSSA Eastern State 10U B champions, June 2026"},
    {"f": "g/circle-gray.webp", "w": 1300, "h": 962, "k": "", "c": "Talking it over in the circle"},
    {"f": "g/slide.webp", "w": 1300, "h": 1117, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/pink-catcher.webp", "w": 1300, "h": 989, "k": "18U", "c": "18U Premier in pink, fall 2026"},
    {"f": "g/circle-navy.webp", "w": 1168, "h": 864, "k": "14U", "c": "14U Prather, November 2026"},
    {"f": "g/eddie-card.webp", "w": 1300, "h": 866, "k": "16U", "c": "Eddie Jackson and 16U Jackson, fall 2026"},
    {"f": "g/gold.webp", "w": 1014, "h": 809, "k": "14U Trophies", "c": "14U Prather, Gold Bracket champions, June 2026"},
    {"f": "g/circle-white.webp", "w": 1300, "h": 928, "k": "", "c": "Meeting in the circle"},
    {"f": "g/pink-swing.webp", "w": 1300, "h": 1005, "k": "18U", "c": "18U Premier, fall 2026"},
    {"f": "g/jackson-huddle.webp", "w": 1300, "h": 532, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/finalist.webp", "w": 1114, "h": 808, "k": "Trophies", "c": "Daniels, East Coast Championship finalists, June 2026"},
    {"f": "g/circle-far.webp", "w": 1300, "h": 866, "k": "14U", "c": "14U Prather, November 2026"},
    {"f": "g/line-16u.webp", "w": 1300, "h": 866, "k": "16U", "c": "16U Jackson, fall 2026"},
    {"f": "g/pink-team.webp", "w": 1300, "h": 785, "k": "18U", "c": "18U Premier, fall 2026"},
    {"f": "g/huddle-plate.webp", "w": 1300, "h": 866, "k": "", "c": "Huddle by the backstop"},
    {"f": "g/pink-ready.webp", "w": 1000, "h": 800, "k": "18U", "c": "18U Premier in pink, fall 2026"},
    {"f": "g/third.webp", "w": 649, "h": 590, "k": "14U Trophies", "c": "14U Dunkum/Roller, third at Eastern Nationals, July 2026"},
    {"f": "g/eddie-talk.webp", "w": 1300, "h": 625, "k": "16U", "c": "Eddie Jackson with a 16U player, fall 2026"},
    {"f": "g/game-balls.webp", "w": 650, "h": 676, "k": "", "c": "Game balls, summer 2024"}]
};
