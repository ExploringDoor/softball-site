/* Willoughby Starzz: every real fact on this site. Source beside each block. Read Dec 25, 2026.
   Young players (14u and under) are never named here. Full names appear only in life, originals and managersForLife: all aged out, printed by the club. */
window.STARZZ = {
  club: {
    name: 'Willoughby Starzz',
    // https://willoughbystarzz.com/ and /tryouts/ : girls fastpitch, established 2003, Willoughby, Ohio
    town: 'Willoughby, Ohio', since: 2003, ages: '8u to Over 18', teamCount: 12,
    // https://willoughbystarzz.com/boardmembers/ (President, 2026-2027 board, email, PO box)
    president: 'Jamie Eck', email: 'jamie_eck@hotmail.com', po: 'P.O. Box 546, Willoughby, Ohio 44094',
    // phone: the club's 2026 sponsor letter, linked from https://willoughbystarzz.com/sponsors/
    phone: '216-288-8359',
    facebook: 'https://www.facebook.com/WilloughbyStarzzFastpitch',
    // http://willoughbyspiritwear.com/ , Starzz section
    shop: 'https://willoughbyspiritwear.com/product-category/starzz/',
    // https://willoughbystarzz.com/ (menu, PayPal, donations only)
    paypal: 'http://paypal.me/willoughbystarzz',
    // https://willoughbystarzz.com/our-tournaments/ and the two 2027 entry forms: questions go to Mark Pasqualone
    tournMgr: 'Mark Pasqualone', tournEmail: 'maarp4@aol.com', tournPhone: '440-823-1782'
  },

  /* Every page this club should have. */
  pages: [
    ['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['winter-training.html', 'Winter training'],
    ['tournaments.html', 'Our tournaments'], ['trophy-case.html', 'Trophy case'], ['starzz-for-life.html', 'Starzz for Life'],
    ['photos.html', 'Photos'], ['spirit-wear.html', 'Spirit wear'], ['sponsors.html', 'Sponsors'],
    ['about.html', 'About us'], ['contact.html', 'Contact']
  ],

  /* 2026 stops. Results: trophy case on https://willoughbystarzz.com/ (2026 and 2027 lists).
     Months, places, scores: the captions on https://www.facebook.com/WilloughbyStarzzFastpitch (img/fb notes in _work).
     did = the result, printed big. team = who, printed small. A town goes in city; when no page gives the town, the tournament does.
     Only the month is printed, because a post date is not a game date. */
  stops: [
    { id: 'firestone-14u', m: 'May', city: 'Akron', event: 'Ohio Community Classic', team: '14u Milnes', did: 'Champions',
      img: 'img/firestone-14u.webp', w: 900, h: 960, alt: '14u Milnes lifting the trophy at home plate in Firestone Stadium',
      say: 'Home plate at Firestone Stadium. 14u Milnes scored 58 runs and won the Community Classic.' }, // Facebook, May 18, 2026
    { id: 'firestone-12u', m: 'May', city: 'Akron', event: 'Ohio Community Classic', team: '12u Mason', did: 'Finalists',
      img: 'img/firestone-12u.webp', w: 1000, h: 705, alt: '12u Mason on the bench in the Firestone Stadium dugout',
      say: '12u Mason in the Firestone Stadium dugout. Finalists in the Gold Bracket.' }, // Facebook, May 17, 2026
    { id: 'drip', m: 'Jun', city: 'LaGrange', event: 'Drip on the Diamond', team: '14u Milnes', did: 'Champions',
      img: 'img/drip-14u.webp', w: 1000, h: 626, alt: '14u Milnes with the champions banner at Drip on the Diamond',
      say: 'Six games, six wins, 68 runs to 8. 14u Milnes brought home The Drip.' }, // Facebook, June 8, 2026
    { id: 'reach-26', m: 'Jun', city: 'Willoughby', event: 'Reach for the Starzz', team: '14u Eck, 16u Eck', did: 'Champions', tag: 'Home',
      say: 'Our own tournament. 14u Eck and 16u Eck both won it. 14u Milnes was runner up.' }, // trophy case 2026, three lines
    { id: 'paws', m: 'Jul', city: 'Sylvania', event: 'Paws and Claws', team: '11u Yorko', did: 'Champions',
      img: 'img/paws-11u.webp', w: 1000, h: 611, alt: '11u Yorko showing their championship rings behind the banner',
      say: 'Look at the rings. 11u Yorko played up and won the 12u division.' }, // Facebook, July 12, 2026; trophy case: 12u Champion, 11u Yorko
    { id: 'nationals', m: 'Jul', city: 'Ocean City', event: 'Eastern Nationals', team: '14u Eck', did: '5th of 55',
      img: 'img/nationals-14u.webp', w: 1000, h: 626, alt: '14u Eck in pinstripes under the Eastern National Championships banner',
      say: '14u Eck went 6-2 at the Eastern National Championships. 5th out of 55 teams.' }, // Facebook, July 30, 2026
    { id: 'mash-15u', m: 'Oct', city: 'Monster Mash', event: 'Silver Bracket', team: '15u Eck', did: 'Champions',
      img: 'img/mash-15u.webp', w: 1000, h: 791, alt: '15u Eck kneeling and standing behind their champions banner',
      say: '15u Eck, Silver Bracket champions at Sports Force Parks.' }, // Facebook, Oct 20, 2026; park name read from the banner
    { id: 'mash-17u', m: 'Oct', city: 'Monster Mash', event: '18u division', team: '17u Eck', did: 'Champions',
      img: 'img/mash-17u.webp', w: 1000, h: 526, alt: '17u Eck holding the champions banner',
      say: '17u Eck won the 18u division. The whole team hit .516.' } // Facebook, Oct 20, 2026
  ],

  /* 2027 dates. */
  next: [
    { id: 'winter', m: 'Jan', city: 'Eastlake', event: 'Winter training', did: '$150', team: 'Girls 7 to 9', tag: 'Sign up',
      say: 'First 12 girls. Ten Saturdays, January 9 to March 13, 9:15 to 10:15 am, at the Lake County Captains Training Facility. Starzz coaches and players run it. A different skill every week.',
      link: ['winter-training.html', 'Save her a spot'] }, // https://willoughbystarzz.com/events/winter-trainings-for-girls-7-9/
    { id: 'invite', m: 'Jun', city: 'Willoughby', event: 'Starzz Invitational', did: '11 to 13', team: '8u to Over 18', tag: 'Enter',
      say: 'Our tournament. Four game minimum, rings for first and second, no gate fee, no parking fee. $625 a team, $500 for 8u.',
      link: ['tournaments.html#slip', 'Enter your team'] }, // https://willoughbystarzz.com/our-tournaments/2026-starzz-invitational/ (2027 event)
    { id: 'reach', m: 'Jun', city: 'Willoughby', event: 'Reach for the Starzz', did: '25 to 27', team: '8u to Over 18', tag: 'Enter',
      say: 'Two weeks later we do it again. Same fields, same prices, new rings.',
      link: ['tournaments.html#slip', 'Enter your team'] }, // https://willoughbystarzz.com/our-tournaments/2025-reach-for-the-starzz/ (2027 event)
    { id: 'tryouts', m: 'Jul', city: 'Tryouts', event: 'For summer 2028', did: 'All ages', team: '12 teams', tag: 'Try out',
      say: 'Tryouts for the whole club are in July and August. Moving now? Ask the manager at her age.',
      link: ['tryouts.html', 'Tell us about her'] } // https://willoughbystarzz.com/tryouts/ : "July and August for the next summer"
  ],

  /* https://willoughbystarzz.com/teams/ (Dec 8, 2026): team, birth year, manager and email exactly as printed there.
     age = league age on the club's 2026-2027 age chart, linked from https://willoughbystarzz.com/tryouts/ . div = the division that age plays in on the same chart.
     The older /tryouts/ list also has a 16u; the newer Teams page dropped it, so there are 12.
     line(s) = which trophy case team names belong to this manager and this age group, season by season.
     backed = the team this manager had in 2025-2026 on https://willoughbystarzz.com/sponsors/ , and who sponsored it */
  teams: [
    { id: '8u', age: 8, name: '8u', born: 2018, div: '8u', mgr: 'Andrew Busch', email: 'azbusch99@gmail.com', plate: 'Busch', lines: ['8u Busch'],
      note: 'Andrew Busch has the 11u too. Winter training for girls 7 to 9 starts January 9, and Starzz coaches run it.' },
    { id: '9u', backed: '8u Houser', age: 9, name: '9u', born: 2017, div: '10u', mgr: 'Jeremiah Houser', email: 'jpo652@yahoo.com', plate: 'Houser', lines: [],
      note: 'Jeremiah Houser had the 8u last season. Winter training is for girls 7 to 9, so most of the 9u can come.' },
    { id: '10u', backed: '9u Porter', age: 10, name: '10u', born: 2016, div: '10u', mgr: 'Matt Porter', email: 'mporter38241@gmail.com', plate: 'Porter', lines: [],
      note: 'Matt Porter had the 9u last season. In May 2026 the 9u won a game 15-0 on a no hitter.' }, // Facebook, May 2026; 9u Porter on /sponsors/
    { id: '11u', backed: '10u Busch', age: 11, name: '11u', born: 2015, div: '12u', mgr: 'Andrew Busch', email: 'azbusch99@gmail.com', plate: 'Busch', lines: ['11u Busch', '9u Busch'],
      note: 'Andrew Busch manages two teams this year, the 8u and the 11u.' },
    { id: '12u', backed: '11u Yorko', age: 12, name: '12u', born: 2014, div: '12u', mgr: 'Jen and GR Yorko', email: 'jenyorko@gmail.com', plate: 'Yorko', lines: ['12u Yorko', '11u Yorko', '10u Yorko', '9u Yorko'],
      note: 'Jen Yorko raises money for the club and GR Yorko takes care of the uniforms.' }, // board page: Fundraising, Uniforms
    { id: '13u', backed: '12u Boyle/Mason', age: 13, name: '13u', born: 2013, div: '14u', mgr: 'Scott Mason', email: 'kirtlandfastpitch@gmail.com', plate: 'Mason', lines: ['12u Mason'],
      note: 'Scott Mason had the 12u last summer: Firestone Stadium in May, a double rainbow in June.' },
    { id: '14u', backed: '13u Abramczyk/Peterson', age: 14, name: '14u', born: 2012, div: '14u', mgr: 'Andrea Peterson and Gabby Abramczyk', email: 'gabbmiller@gmail.com', plate: 'Peterson Abramczyk', lines: [],
      note: 'Andrea Peterson and Gabby Abramczyk had the 13u together last season. Gabby Abramczyk is also the club treasurer.' },
    { id: '15u-white', backed: '14u Eck', age: 15, name: '15u White', born: 2011, div: '16u', mgr: 'Jamie Eck', email: 'jamie_eck@hotmail.com', plate: 'Eck', lines: ['15u Eck@2027', '14u Eck@2026', '13u Eck@2025', '12u Eck@2024', '11u Eck@2023'],
      note: 'Jamie Eck, the club president, has this team and the 17u.' },
    { id: '15u-red', backed: '14u Milnes', age: 15, name: '15u Red', born: 2011, div: '16u', mgr: 'Mike Milnes', email: 'mrmilnes33@yahoo.com', plate: 'Milnes', lines: ['15u Milnes', '14u Milnes', '13u Milnes', '12u Milnes'],
      note: 'Mike Milnes is the club vice president.' },
    { id: '17u', backed: '16u Eck', age: 17, name: '17u', born: 2009, div: '18u', mgr: 'Jamie Eck', email: 'jamie_eck@hotmail.com', plate: 'Eck', lines: ['18u Eck@2027', '16u Eck@2026', '15u Eck@2025', '14u Eck@2024', '13u Eck@2023', '12u Eck@2022'],
      note: 'Jamie Eck, the club president, has this team and 15u White.' },
    { id: 'over-18-blue', age: 19, name: 'Over 18 Blue', div: 'Over 18', mgr: 'Mark Pasqualone', email: 'maarp4@aol.com', plate: 'Pasqualone', lines: ['Over 18 Pasqualone', '23u Pasqualone', '18 & Over Pasqualone'],
      note: 'Mark Pasqualone runs both of our tournaments and has been a Manager for Life since 2020.' },
    { id: 'over-18-red', age: 19, name: 'Over 18 Red', div: 'Over 18', mgr: 'Dan Andow', email: 'dandow008@gmail.com', plate: 'Andow', lines: [],
      note: 'Dan Andow is a club trustee and runs the year end awards.' }
  ],

  /* The trophy case, all 69 lines, word for word from https://willoughbystarzz.com/ (Nov 23, 2026).
     A year is a season: 2027 means fall 2026 and on. [tournament, result, team]. Where the club prints no "champion", neither do we.
     A 1 at the end: they won it, by the club's own post, though the line itself does not say so (17u Eck, 18u division champions, Facebook, Oct 20, 2026). It only makes the line red.
     Spellings (Swingin Solon, Swingin in Solon, Hopes, Hope's) are the club's own. */
  trophies: {
    2027: [
      ['Diamonds, Dirt and Denim', '8u Champion', '8u Busch'], ['Diamonds, Dirt and Denim', '11u Runners Up', '11u Busch'],
      ['NDCL Fall Tournament', 'Runners Up', '12u Yorko'], ['Valley Extreme Haunted Trails', 'Runners Up', '15u Milnes'],
      ['Uneven and Undead', 'Runners Up', '15u Milnes'], ['Fall Frenzy', 'Runners Up', '15u Milnes'],
      ['Monster Mash', 'Silver Bracket Champion', '15u Eck'], ['Monster Mash', 'Gold Bracket', '18u Eck', 1] ],
    2026: [
      ['Paws and Claws', '12u Champion', '11u Yorko'], ['Stars N Strikes Showdown', '16u Runners Up', '16u Eck'],
      ['Reach for the Starzz', '16u Champions', '16u Eck'], ['Reach for the Starzz', '14u Champions', '14u Eck'],
      ['Reach for the Starzz', '14u Runners Up', '14u Milnes'], ['Drip on the Diamond', '14u Champions', '14u Milnes'],
      ['Ohio Community Classic at Firestone', '14u Champions', '14u Milnes'], ['Ohio Community Classic at Firestone', '12u Finalist', '12u Mason'],
      ['Witches of Wickliffe', '14u Runners Up', '14u Milnes'], ['Slugg-O-Ween', '14u Champions', '14u Milnes'],
      ['Firecrackers Odd Ball Tourney', '11u Champions', '11u Yorko'], ['Valley Extreme Pumpkin Smash', '12u Silver Bracket Champions', '12u Boyle'],
      ['2025 NEO Baseball Fall Ball', '12u Champions', '12u Boyle'], ['2025 NEO Baseball Fall Ball', '14u Runners Up', '14u Milnes'] ],
    2025: [
      ['Mentor Big Red Blast', '16u Champions', '15u Eck'], ['Mentor Big Red Blast', '10u Runners Up', '10u Yorko'],
      ['Round Tripper', '16u Runner Up', '15u Eck'], ['Reach for the Starzz', '10u Runners Up', '10u Yorko'],
      ['Reach for the Starzz', '14u Runners Up', '13u Eck'], ['Swingin Solon', '14u Champions', '13u Milnes'],
      ['Willoughby Starzz Invitational', '10u Champions', '10u Yorko'], ['Willoughby Starzz Invitational', '14u Runners Up', '13u Eck'],
      ['War on the Shore', '10u Silver Bracket Champions', '10u Yorko'], ['War on the Shore', '14u Silver Bracket Champions', '14u Jeffrey'],
      ['Ohio Community Classic', '13u Champions', '13u Eck'], ['Spring Fever Showdown', '10u Maroon Bracket Champions', '10u Yorko'],
      ['Angels in the Outfield', '12u Silver Bracket Runners Up', '12u Tarullo'], ['1881 Fastpitch 25 Tournament', '10u Runners Up', '9u Busch'],
      ['Rock the Diamond', '16u Runners Up', '15u Eck'] ],
    2024: [
      ['Tournament Factory 4th Annual Super Regional', '12u Runner Up', '12u Milnes'], ['St Jude Swing for Kids', '10u Champion', '10u Demarco'],
      ['May Mayhem', '12u Runner Up', '12u Eck'], ['Swingin in Solon', '10u Champion', '10u Demarco'],
      ['Swingin Solon', '14u Champion', '14u Eck'], ['Hopes Turn at Bat', '10u Champion', '10u Demarco'],
      ['Western Reserve Travel League', 'Elite Division Runners Up', '9u Yorko'], ['Big Red Blast', '10u Champion', '10u Demarco'],
      ['Big Red Blast', '12u Runner Up', '12u Milnes'], ['Reach for the Starzz', 'Over 18 Runner Up', 'Over 18 Pasqualone'] ],
    2023: [
      ['Hopes Turn at Bat', '23u Champion', '23u Pasqualone'], ['Hopes Turn at Bat', '14u Runner Up', '13u Eck'],
      ['J-Town Showdown', '12u Champion', '11u Eck'], ['Big Red Blast', '16u White Bracket Runner up', '16u Javins'],
      ['Sylvania Fusion Paws & Claws', '14u Tournament Runner Up', '13u Eck'], ['Stars & Stripes Showdown', '12u Tournament Champion', '11u Eck'],
      ['Reach for the Starzz', 'Tournament Champion', '18 & Over Pasqualone'], ['Swingin in Solon', 'Silver Champion', '13u Eck'],
      ['Swingin in Solon', '10u Runner up', '10u Demarco'], ['Starzz Invitational', 'Tournament Champion', '18 & Over Pasqualone'],
      ['Maple Leaf East', 'Gold Champion', '11u Eck'], ['Chardon Storm the Hilltop', 'Tournament Champion', '11u Eck'] ],
    2022: [
      ['Maple Leaf East', 'Silver Champions', '16u Mazzolini'], ['Starzz Invitational', 'Tournament Champions', '10u Bucar'],
      ['Starzz Invitational', 'Tournament Champions', '18u Kelly'], ['Starzz Invitational', 'Tournament Runner Up', '18 & Over Pasqualone'],
      ['Reach for the Starzz', 'Tournament Runner Up', '10u Bucar'], ['Reach for the Starzz', 'Tournament Champion', '18 & Over Pasqualone'],
      ['Sandusky Stars & Stripes', 'Silver Runner Up', '12u Eck'], ['Big Red Blast', 'White Bracket Champions', '16u Mazzolini'],
      ['Hope’s Turn at Bat', 'Tournament Runner Up', '18u Kelly'], ['Hope’s Turn at Bat', 'Tournament Runner Up', '18 & Over Pasqualone'] ]
  },

  /* Photos: https://www.facebook.com/WilloughbyStarzzFastpitch , captured Dec 25, 2026 (notes in _work/fb). when = the place or the team, and the month; both, and the words, come from the post under each one.
     team = the team page it belongs to, because the post names that team and its manager. after = the trophy case line it proves, [season, tournament].
     The whole club picture is from https://willoughbystarzz.com/tryouts/ (camera date August 25, 2025). */
  photos: {
    rainbow: { src: 'img/rainbow-12u.webp', w: 1386, h: 868, team: '13u', season: 2026, when: 'June 2026', say: '12u Mason won 13-1 and got a double rainbow.', alt: '12u Mason standing under a full rainbow at a lit field' },
    dugout: { src: 'img/firestone-12u.webp', w: 1000, h: 705, team: '13u', after: [2026, 'Ohio Community Classic at Firestone'], when: 'Akron, May 2026', say: '12u Mason in the dugout at Firestone Stadium.', alt: '12u Mason in a row on the bench of the red Firestone Stadium dugout' },
    stadium: { src: 'img/stadium-12u.webp', w: 1347, h: 896, team: '13u', after: [2026, 'Ohio Community Classic at Firestone'], when: 'Akron, May 2026', say: 'Same weekend, on home plate. Finalists in the Gold Bracket.', alt: '12u Mason on home plate with the Firestone Stadium stands behind them' },
    trophy: { src: 'img/firestone-14u.webp', w: 900, h: 960, team: '15u-red', after: [2026, 'Ohio Community Classic at Firestone'], when: 'Akron, May 2026', say: '14u Milnes on home plate at Firestone Stadium. They scored 58 runs that weekend.', alt: '14u Milnes lifting the trophy together at home plate in Firestone Stadium' },
    drip: { src: 'img/drip-14u.webp', w: 1000, h: 626, team: '15u-red', after: [2026, 'Drip on the Diamond'], when: 'LaGrange, June 2026', say: '14u Milnes played six games, won six, and outscored everybody 68 to 8.', alt: '14u Milnes with the champions banner at Drip on the Diamond' },
    pumpkin: { src: 'img/pumpkin-15u.webp', w: 687, h: 680, small: true, team: '15u-red', season: 2027, when: '15u Milnes, October 2026', say: 'Finalists at the Valley Extreme Pumpkin Smash. The medals are little ghosts.', alt: '15u Milnes wearing ghost medals and holding the Pumpkin Smash finalist plate' },
    paws: { src: 'img/paws-11u.webp', w: 1000, h: 611, team: '12u', after: [2026, 'Paws and Claws'], when: 'Sylvania, July 2026', say: '11u Yorko played up and won the 12u division. Look at the rings.', alt: '11u Yorko and coaches showing their championship rings behind the banner' },
    series: { src: 'img/series-11u.webp', w: 1316, h: 924, team: '12u', season: 2026, when: 'World Series, July 2026', say: '11u Yorko went 3-0 in pool play against 12u teams from Virginia, Rhode Island and New Jersey.', alt: '11u Yorko in pink and blue Willoughby Starzz jerseys on the outfield grass' },
    nationals: { src: 'img/nationals-14u.webp', w: 1000, h: 626, team: '15u-white', season: 2026, when: 'Ocean City, July 2026', say: '14u Eck went 6-2 at the Eastern Nationals. 5th out of 55 teams.', alt: '14u Eck in pinstripes under the Eastern National Championships banner' },
    mash15: { src: 'img/mash-15u.webp', w: 1000, h: 791, team: '15u-white', after: [2027, 'Monster Mash'], when: 'Monster Mash, October 2026', say: '15u Eck, Silver Bracket champions.', alt: '15u Eck kneeling and standing behind their champions banner' },
    mash17: { src: 'img/mash-17u.webp', w: 1000, h: 526, team: '17u', after: [2027, 'Monster Mash'], when: 'Monster Mash, October 2026', say: '17u Eck won the 18u division. The whole team hit .516.', alt: '17u Eck holding the champions banner' },
    porter: { src: 'img/fall-10u.webp', w: 744, h: 490, small: true, team: '10u', season: 2027, when: '10u Porter, September 2026', say: 'Week 3 of fall league. They won both games that day.', alt: '10u Porter in navy Starzz shirts with their bags on at fall league' },
    club: { src: 'img/whole-club-2025.webp', w: 1500, h: 1000, when: 'August 2025', say: 'All of us. Same shirt, every size.', alt: 'The whole club together on the infield in navy Starzz shirts' }
  },

  /* https://willoughbystarzz.com/events/winter-trainings-for-girls-7-9/ and the club's own sign up form (same facts). */
  winter: {
    price: 150, spots: 12, time: '9:15 to 10:15 am', where: 'Lake County Captains Training Facility', town: 'Eastlake, Ohio',
    dates: [['January', 9], ['January', 16], ['January', 23], ['January', 30], ['February', 6], ['February', 13], ['February', 20], ['February', 27], ['March', 6], ['March', 13]],
    played: ['A rec league', 'All Stars', 'Travel ball', 'Not yet'], // the club's form has the first three
    shirts: ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Adult XS', 'Adult S', 'Adult M']
  },

  /* https://willoughbystarzz.com/our-tournaments/2026-starzz-invitational/ and /2025-reach-for-the-starzz/ (both are the 2027 events),
     their two 2027 entry forms and flyers, and https://ohfastpitch.usssa.com/event/starzzinvitational27/ and /neohreach4thestarzz27/ (register until, gate fee, fields).
     Prices are the club's own from the 2027 entry forms: $625, 8u $500, $50 a team off for organizations signing up three or more teams. */
  events: [
    { id: 'invite', name: 'Starzz Invitational', short: 'Invitational', month: 'June', days: '11 to 13', until: 'May 15', url: 'https://ohfastpitch.usssa.com/event/starzzinvitational27/' },
    { id: 'reach', name: 'Reach for the Starzz', short: 'Reach', month: 'June', days: '25 to 27', until: 'May 30', url: 'https://ohfastpitch.usssa.com/event/neohreach4thestarzz27/' }
  ],
  divisions: ['8u', '10u', '12u', '14u', '16u', '18u', 'Over 18'],
  fee: { base: 625, u8: 500, off: 50, from: 3 },
  /* https://willoughbystarzz.com/ (Field Locations). South High: the two USSSA event pages. eat = concessions, from the club's flyers. */
  fields: [
    ['Todd Field', '38260 Glenn Ave', 1], ['Daniels Park', '38401 Johnnycake Ridge Rd', 1], ['Gilson Park', '38125 Erie Rd', 1],
    ['Lincoln Field', '4135 Lincoln Ave'], ['Grant Elementary', '38281 Hurricane Dr'], ['Osborne Park', '38575 Lakeshore Blvd'], ['Willoughby South High School', '5000 Shankland Rd']
  ],
  /* The club's 2025 rules sheet, https://docs.google.com/document/d/1bC_Hlo8Vsq2wpxZouK8GLJewAidZ6lJS/edit . Shown as 2025. */
  rules2025: ['Three pool games Friday and Saturday, single elimination Sunday.', '60 minutes, finish the inning, plus one more. No time limit in a championship game.', 'Run rule: 12 after three innings, 10 after four, 8 after five.', 'Bring your own grill, canopy and food, just keep them back from the fields. Dogs on a leash are fine.'],

  /* https://willoughbystarzz.com/starzz-for-life/ (June 8, 2026). An award since 2012 for players who stayed at least seven years in a row and aged out. */
  life: [
    [2012, ['Ashley Long']], [2013, ['Adi Morgan', 'Christine Turner']], [2015, ['Jamie Wilson']],
    [2016, ['Natalie Arnold', 'Jenna Bayer', 'Kayla Zarbock', 'Olivia Lucrezi', 'Morgan Hodge']], [2017, ['Ashley Bayer']],
    [2019, ['Val Arnold', 'Cami Kirk', 'Megan McNelly', 'Olivia Organiscak', 'Faith Peters']], [2020, ['Marisa Organiscak']],
    [2022, ['Emily Kelly', 'Grace Woodcock', 'Emma Woolnough', 'Cecilia Hamilton', 'Catherine Heckman', 'Emily Zaleski', 'Norah Vargo', 'Mia Welms', 'Alexa Cesar']],
    [2023, ['Avalon Gollin']], [2024, ['Lauryn Hawkins', 'Bridget Kristo', 'Riley Miller', 'Leah Richter', 'Taylor Zupancik']],
    [2025, ['Addison Campbell', 'Savanna Javins', 'Isabella Andow']]
  ],
  originals: ['Celina Colombo', 'Amanda Long', 'Angela Slovinsky', 'Susie Shea', 'Shannon Colarossi', 'Mallory Lane', 'Sarah Prendergast', 'Mattie Geary', 'Kassie Corsi', 'Jessica Turner', 'Katie Shea'],
  managersForLife: [['Emidio Colombo', 2016], ['Vinnie Corsi', 2016], ['John Long', 2016], ['Jenny Bayer', 2016], ['Dan Arnold', 2018], ['Mark Pasqualone', 2020]],

  /* https://willoughbystarzz.com/boardmembers/ (Nov 23, 2026), 2026-2027 Board of Directors */
  board: [
    ['President', ['Jamie Eck']], ['Vice president', ['Mike Milnes']], ['Treasurer', ['Gabby Abramczyk']], ['Tournaments', ['Mark Pasqualone']],
    ['Administrative VP', ['Christina Hammond']], ['Trustees', ['Dan Andow', 'Christine Smrdel', 'Erin Ferreras']],
    ['Fundraising', ['Jen Yorko', 'Christine Smrdel']], ['Uniforms', ['GR Yorko']], ['Bylaws', ['Jeremiah Houser']], ['Year end awards', ['Dan Andow']]
  ],

  /* Sponsors: https://willoughbystarzz.com/sponsors/ (2025-2026 season, most read from the logos) and the home page (2026 MVP sponsors).
     The three packages: the club's 2026 tournament sponsor letter, linked from the same page. No 2027 prices are posted. */
  mvp: ['3rd Generation Home Improvements', 'Mentor Nissan', 'Infiniti Beachwood Akron'],
  sponsors: [
    ['8u Houser', ['Suite Haven Beauty', 'Beal’s Pickles & Pints', 'Dr. William D. Nelson', 'Audi Mentor', 'TC Discount Deals', 'Advanced Quality Group', 'Daved Jewelers']],
    ['9u Porter', ['Great Lakes Outdoor Supply', 'Academy 440 Jiu-Jitsu & Fitness', 'Hoss Boss Auto Detail', 'Ken Ganley Chrysler Dodge Jeep Ram Mentor', 'Lanigan Heating & Air Conditioning', 'Quality Caster Supply', 'Titans Gym']],
    ['10u Busch', ['Forbes Law LLC', 'Junction Auto Family', 'Mentor Police Athletic Association', 'Paratto Ross Real Estate Team', 'Visiting Angels', 'Factor Finders']],
    ['11u Yorko', ['Lake County Captains', 'Wickliffe Lanes', 'IBEW Local 673', 'Blades of Glory Lawn Care', 'Goosehead Insurance', 'Suite Haven Beauty', 'Cook’s Property Solutions', 'Lake Effect Pressure Washing', 'AL Softball Lab', 'Lake County Fairgrounds', 'Dana’s Daycare', 'VFW Aurora']],
    ['12u Boyle/Mason', ['Apex Skin', 'Formtek', 'MoneyShift Racing']],
    ['13u Abramczyk/Peterson', ['Furniture Warehouse Ohio', 'Orange & Bru Designs', 'Cadre Hospice LLC', 'Pine Ride Restoration', 'Classic Hyundai', 'Firehouse Grill & Pub']],
    ['14u Milnes', ['Eagle Laboratory Glass', 'McCaskey Landscape & Design']],
    ['14u Eck', ['Dizer Corp', 'Hemly Hardware & Trucking', 'Mentor Nissan', 'Infiniti Beachwood Akron', 'Mr. Excavator']],
    ['15u Jeffrey', ['Mama Roberto’s', 'Assured Credentialing LLC', 'ZT Taylor & Associates']],
    ['16u Eck', ['Mentor Nissan', 'Dizer Corp', 'Mentor Lumber & Supply', 'Mr. Excavator', 'Infiniti Beachwood Akron']]
  ],
  packages: [
    { id: 'mvp', name: 'MVP', one: 850, both: 1500, gets: ['Your banner at the tournament', 'Yard signs at Todd, Daniels and Gilson', 'Your name on the drawstring bags at one tournament', 'Two posts from us that weekend', 'Your logo on our home page', 'Room for a tent, if you want one'] },
    { id: 'homerun', name: 'Home Run', one: 550, both: 1000, gets: ['Your coupon and an item in every team’s bag', 'Your own banner at Todd', 'One post per tournament', 'Your logo on our home and tournament pages', 'Room for a tent, if you want one'] },
    { id: 'swag', name: 'Swag Bag', one: 250, both: 450, gets: ['An item with your logo in every team’s bag', 'Your coupon or company info in the bags too', 'Your logo on the sponsor banner at Todd', 'One post per tournament', 'Your logo on our home and tournament pages', 'Room for a tent, if you want one'] }
  ],

  /* http://willoughbyspiritwear.com/ , Starzz section. Lowest and highest price as printed by the shop. We link out, we do not sell. */
  wear: [
    ['T-shirt', 15, 18], ['Wicking T-shirt', 18, 21], ['Tie-dye tee', 14, 17], ['Baseball shirt, 3/4 sleeve', 17, 20], ['Hoodie', 28, 31], ['Colorblock hoodie', 45, 48],
    ['1/4-zip sweatshirt', 41, 44], ['1/4-zip batting jacket', 36, 39], ['Hooded team jacket', 59, 62], ['Fleece sweatpants', 30, 33],
    ['Mesh back cap', 19], ['Visor', 18], ['Bucket hat', 21], ['Wide-brim hat', 25], ['New Era beanie', 16]
  ],
  wearShop: { name: 'Fantastic Embroidery & Screen Printing', town: 'Wickliffe', phone: '440-942-5200' }
};
