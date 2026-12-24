/* Precision Baseball Kansas City sample site. Content from the club's own pages, Dec 24, 2026. */
window.PKC = {
  phone: '(816) 914-2532', email: 'precisionbaseballkc@yahoo.com', addr: '11513 Strang Line Rd', city: 'Olathe, KS 66062',
  map: 'https://maps.google.com/?q=11513+Strang+Line+Rd,+Olathe,+KS+66062',
  fb: 'https://www.facebook.com/precisionbaseballkc/', x: 'https://x.com/precisionballkc',
  hours: [['Monday to Friday', '3pm to 9pm'], ['Saturday and Sunday', '8am to 9pm']],
  /* id, age, division, coach, group, roster key, photo, caption, fall 2026 weekends, note */
  teams: [
    { id: '10-mcmillian', age: '10U', div: 'AA', coach: 'McMillian', grp: 'Youth', rk: ['9U', '10U'], ph: 'fb04', cap: '9s/10s, Boo Bash champions, fall 2026', wk: [['2026-09-18', 'USSSA'], ['2026-10-02', 'USSSA'], ['2026-10-16', 'PG']] },
    { id: '10-feeney', age: '10U', div: 'AAA', coach: 'Feeney', grp: 'Youth', rk: ['10U'], ph: '78e5', cap: '10U Feeney, Monster Bash champions, fall 2026', wk: [['2026-09-11', 'PG'], ['2026-09-25', 'PG'], ['2026-10-09', 'PBR']] },
    { id: '11-benne', age: '11U', div: 'AAA', coach: 'Benne', grp: 'Youth', rk: ['11U'], ph: '72e0', cap: 'As 10U Benne, Spring Bling champions', wk: [['2026-09-11', 'PG'], ['2026-09-18', 'PBR'], ['2026-10-02', 'PG'], ['2026-10-09', 'PBR'], ['2026-10-16', 'USSSA']] },
    { id: '12-lowry', age: '12U', div: 'AA', coach: 'Lowry', grp: 'Youth', rk: ['12U'], wk: [['2026-09-11', 'PG'], ['2026-09-25', 'PG'], ['2026-10-09', 'USSSA'], ['2026-10-23', 'PG']] },
    { id: '12-m-brown', age: '12U', div: 'AA', coach: 'M. Brown', grp: 'Youth', rk: ['12U'], ph: 'd7c3', cap: '12U Brown, Monster Bash champions, fall 2026', wk: [['2026-08-28', 'PG'], ['2026-09-18', 'USSSA'], ['2026-10-02', 'USSSA'], ['2026-10-16', 'PG']] },
    { id: '12-a-brown', age: '12U', div: 'AAA', coach: 'A. Brown', grp: 'Youth', rk: ['12U'], ph: '929f', cap: 'As 11U Brown/Bohm, Spring Bling champions', wk: [['2026-09-11', 'PG'], ['2026-09-18', 'PG'], ['2026-10-02', 'USSSA'], ['2026-10-09', 'PBR'], ['2026-10-16', 'USSSA']] },
    { id: '13-gray', age: '13U', div: 'AA', coach: 'Gray', grp: 'Youth', rk: ['13U'], wk: [['2026-09-11', 'PG'], ['2026-09-18', 'USSSA'], ['2026-10-09', 'PG'], ['2026-10-16', 'USSSA']] },
    { id: '13-longston', age: '13U', div: 'AAA', coach: 'Longston', grp: 'Youth', rk: ['13U'], ph: 'e319', cap: '13U Longston, Sonic Blast champions, fall 2026', wk: [['2026-08-28', 'PG'], ['2026-09-11', 'USSSA'], ['2026-09-25', 'PG'], ['2026-10-02', 'PBR'], ['2026-10-16', 'PG']] },
    { id: '13-bohm', age: '13U', div: 'Open', coach: 'Bohm', grp: 'Youth', rk: ['13U'], wk: [['2026-09-11', 'PBR'], ['2026-09-18', 'PG'], ['2026-10-02', 'PBR'], ['2026-10-09', 'PBR'], ['2026-10-16', 'PBR']] },
    { id: '14-wineingar', age: '14U', div: 'AAA', coach: 'Wineingar', grp: 'Youth', rk: ['14U'], wk: [['2026-08-28', 'PG'], ['2026-09-18', 'PBR'], ['2026-10-02', 'PG'], ['2026-10-16', 'USSSA']] },
    { id: '14-saale', age: '14U', div: 'Open', coach: 'Saale', grp: 'Youth', rk: ['14U'], ph: '1536', cap: '14s, Open Super NIT champions, fall 2026', wk: [['2026-09-11', 'PBR'], ['2026-09-18', 'PG'], ['2026-10-02', 'PBR'], ['2026-10-09', 'PBR'], ['2026-10-16', 'PBR']] },
    { id: '15-gonzalez', age: '15U', div: '', coach: 'Gonzalez', grp: 'High school', rk: ['15U'], ph: '7257', cap: '15U, PG WWBA champions, fall 2026', wk: [['2026-08-28', 'KCCBA'], ['2026-09-11', 'PBR'], ['2026-09-25', 'KU'], ['2026-10-09', 'PG'], ['2026-10-16', 'PG']] },
    { id: '15-toloza', age: '15U', div: '', coach: 'Toloza', grp: 'High school', rk: ['15U'], wk: [['2026-08-28', 'KCCBA'], ['2026-09-11', 'PBR'], ['2026-09-18', 'PBR'], ['2026-10-02', 'PBR'], ['2026-10-16', 'PBR']] },
    { id: '16-owens', age: '16U', div: '', coach: 'Owens', grp: 'High school', rk: ['16U'], wk: [['2026-08-28', 'KCCBA'], ['2026-09-11', 'PBR'], ['2026-09-25', 'KU'], ['2026-10-02', 'PG'], ['2026-10-16', 'PBR']] },
    { id: '17-hovey', age: '17U', div: '', coach: 'Hovey', grp: 'High school', rk: ['17U'], wk: [['2026-08-28', 'KCCBA'], ['2026-09-11', 'PBR'], ['2026-09-18', 'Butler CC, Allen CC, Barton CC'], ['2026-09-25', 'Emporia State'], ['2026-10-02', 'Central Oklahoma'], ['2026-10-09', 'Baker University'], ['2026-10-16', 'PBR']] },
    { id: '18-moore', age: '18U', div: '', coach: 'Moore', grp: 'High school', rk: ['18U'], wk: [['2026-08-28', 'KCCBA'], ['2026-09-11', 'PBR'], ['2026-09-18', 'Butler CC, Allen CC, Barton CC'], ['2026-09-25', 'Emporia State'], ['2026-10-02', 'Central Oklahoma'], ['2026-10-09', 'Baker University'], ['2026-10-16', 'PBR']] }
  ],
  /* img, team, event, detail, kind: f = fall 2026 title, t = title, r = runner up or finalist */
  titles: [
    ['7257', '15U Gonzalez', 'PG WWBA', '4-0', 'f'], ['aa1f', '13U Longston', 'Throwin Smoke', '4-0', 'f'], ['fb04', '9s/10s McMillian', 'Boo Bash', '4-0-1', 'f'],
    ['d7c3', '12U Brown', 'Monster Bash', '3-1', 'f'], ['78e5', '10U Feeney', 'Monster Bash', '5-0', 'f'], ['1536', '14U Open', 'Super NIT', '3-1', 'f'],
    ['1ccd', '12U Open', 'PG Heart of America', '4-0', 'f'], ['e319', '13U Longston', 'Sonic Blast', '', 'f'],
    ['7e6e', '13U Hovey', 'PG MoKan State, AAA/Major', '5-1, 38-10 overall', 't'], ['', '17U Moore', 'PBR Summer Showdown', '5-1', 't'],
    ['0450', '12U Wineinger', 'PG MoKan State', '5-0', 't'], ['5d6b', '12U AAA Toloza', 'MoKan State', '6-0', 't'], ['968a', '9U', 'USSSA Prime Games', '4-1', 't'],
    ['1a74', '13U', 'PG Woodstock Wood Bat', '4-0', 't'], ['2a23', '13U', 'Bombs 4 Moms', '4-0-1', 't'], ['a05c', '9U', 'BV Bash', '4-0', 't'],
    ['b722', '11U', 'Victus Nova, Liberty MO', '4-0', 't'], ['bf7a', '13U Hovey', 'Arkansas Premier', '', 't'], ['7c7f', '13U Williams', 'Diamond Classic', '', 't'],
    ['b301', '13U Williams', 'Easter Bracket Buster', '', 't'], ['c0dc', '13U Williams', 'Spring Bling', '', 't'], ['72e0', '10U Benne', 'Spring Bling', '', 't'],
    ['e90f', '12U Toloza', 'March Mayhem', '', 't'], ['929f', '11U Brown/Bohm', 'Spring Bling', '', 't'],
    ['58d6', '13U Williams', 'Kansas State Championship, 2nd', '5-1, 44-7-1 overall', 'r'], ['5301', '14U', 'TX/OK Shootout, Tulsa, 2nd', '', 'r'], ['8463', '14U Open', 'Arkansas, 2nd', '', 'r'],
    ['5af9', '12U Wineinger', 'Perfect Game finalist', '', 'r'], ['9944', '11U Bohm/Brown', 'Kansas Shootout finalist', '4-1', 'r']
  ],
  coaches: [
    { n: 'AJ Toloza', im: 'toloza', role: 'Head Coach', lines: ['Precision head coach since 2017', 'Blue Valley Northwest HS', 'Kansas State University'], team: '15-toloza' },
    { n: 'Nathan Moore', im: 'moore', role: 'Head Coach', lines: ['Precision head coach since 2019', 'Head coach, Barstow HS, since 2023', 'Head coach, Cameron HS, 2016 to 2020'], team: '18-moore' },
    { n: 'Andrew Brown', im: 'andrew-brown', role: 'Head Coach', lines: ['Precision head coach since 2022', 'Precision alum, class of 2020', 'RHP, North Arkansas College, 2020 to 2022'], team: '12-a-brown' },
    { n: 'Jackson Bohm', im: 'bohm', role: 'Head Coach', lines: ['Precision head coach since 2025', 'Precision alum, class of 2023', 'KCK CC, 2023 to 2025'], team: '13-bohm' },
    { n: 'Zach Saale', im: 'saale', role: 'Head Coach', lines: ['Precision head coach since 2024', 'Buena Vista University, IA, 2020 to 2024'], team: '14-saale' },
    { n: 'Jannsen Bruse', im: 'bruse', role: 'Head Coach', lines: ['Precision head coach since 2023', 'RHP, Baker University, 1996 to 1999'] },
    { n: 'Ronnie Lindsay', im: 'lindsay', role: 'Head Coach', lines: ['Precision head coach since 2025', 'Assistant coach, De Soto HS, since 2021'] }
  ],
  timeline: [['1995 to 1997', 'Played at Maple Woods Community College'], ['1997 to 1999', 'Played at Missouri State University'], ['1999 to 2000', 'Pro baseball, Ozark Mountain Ducks'], ['2001 to 2002', 'Coach, Maple Woods CC and the Ban Johnson League'], ['2003 to 2005', 'Assistant coach, Lynn University'], ['2004', 'Northwoods League, St. Cloud Riverbats'], ['2005 to 2006', 'Coach, Maple Woods Community College'], ['2006 to 2008', 'Manager, Maple Woods Training Center'], ['2008 to 2015', "Manager, 68's Inside Sports"], ['2015', 'Head coach, 17U Cavaliers'], ['2015 to now', 'Associate Scout, Seattle Mariners'], ['2015 to now', 'Owner and instructor, Precision Baseball KC']],
  quotes: [
    ["I've had the honor of returning to coach for him and the new facility is AWESOME! Wish I had this when I was playing.", 'Chet Rickert', 'Former player'],
    ['My son has been in the program 5 years and great experience with the program and Coach Hovey. The new indoor facility has been a big addition to the program.', 'Warren Ellis', 'Parent'],
    ['Been in program for 5 years. Great development. Indoor facility is a game changer.', 'Alan and Meagan Williams', 'Parents']
  ],
  lessons: [
    { id: 'p1', n: 'One private lesson', d: '30 minutes, one on one', p: 55, u: '$55' }, { id: 'p5', n: 'Five private lessons', d: '30 minutes each, $52 a lesson', p: 260, u: '$260', tag: 'Save $15' },
    { id: 'p10', n: 'Ten private lessons', d: '30 minutes each, $50 a lesson', p: 500, u: '$500', tag: 'Save $50' }, { id: 'g2', n: 'Two players together', d: '30 minutes, $40 a player', p: 80, u: '$80' },
    { id: 'g3', n: 'Small group, 3 to 6 players', d: '60 minutes, $40 a player', p: 40, u: '$40 a player', per: 1 }, { id: 'v', n: 'College video session', d: 'One hour of filming: hitting, pitching, catching or fielding, for recruiting', p: 120, u: '$120' }
  ],
  college: [['2026-05-26', 'Rawlings Tigers', '12:00 and 2:00 PM', 'Homefield 2'], ['2026-05-27', 'Impact Athletes, 643 KC', '11:00 AM and 1:00 PM', 'Homefield 6'], ['2026-06-01', 'JAWbats', '6:00 and 8:00 PM', 'Homefield 4'], ['2026-06-03', 'Engaged Athletics', '6:00 and 8:00 PM', 'Homefield 1'], ['2026-06-08', 'Between the Lines, Prime 27:17', '6:00 and 8:00 PM', 'Homefield 3'], ['2026-06-09', 'Prime 27:17', '6:00 and 8:00 PM', 'Creekside 1'], ['2026-06-15', 'Between the Lines', '6:00 and 8:00 PM', 'Homefield 3'], ['2026-06-16', 'Prodigy Baseball Academy', '11:00 AM and 1:00 PM', 'Creekside 2'], ['2026-06-22', 'JAWbats, Impact Athletes KC', '6:00 and 8:00 PM', 'Homefield 7 and 6'], ['2026-06-23', 'Competitive Edge', '11:00 AM and 1:00 PM', 'Homefield'], ['2026-06-29', 'Rawlings Tigers, 643 KC', '6:00 and 8:00 PM', 'Homefield 7'], ['2026-06-30', 'Inside Edge', '6:00 and 8:00 PM', 'Creekside 2'], ['2026-07-06', 'Yard Baseball Club', '11:00 AM and 1:00 PM', 'Homefield 3'], ['2026-07-07', 'KC Elite Sports', '11:00 AM and 1:00 PM', 'Creekside 3'], ['2026-07-13', 'Yard Baseball Club, Engaged Athletics', '11:00 AM and 1:00 PM', 'Homefield 4 and 3'], ['2026-07-14', 'Mac N Seitz', '11:00 AM and 1:00 PM', 'Homefield 6']],
  news: [
    { id: 'fall', k: 'Fall 2026', t: 'Eight titles in one fall', im: 'img/titles/7257.webp', go: ['titles.html', 'See every title'], b: ['Precision teams won eight tournaments this fall, from the 9s and 10s up to 15U. Coach Gonzalez and the 15s went 4-0 to win a PG WWBA event. Coach Longston and the 13s won twice.', 'Coach McMillian picked up the first tournament win of his career at Boo Bash, in his first season.'] },
    { id: 'classic', k: 'May 28 to 30, 2027', t: 'Memorial Day Classic is open for teams', im: 'img/photos/mound.webp', go: ['tournament.html', 'Enter a team'], b: ['The KCCBL HS Memorial Day Classic runs May 28 to 30 at the JC 3/2 East Complex, with 15U, 16U and 17U/18U divisions. Three games guaranteed, $700 a team, no gate fee.', 'The top two teams in each age group play for the championship. Entry closes May 23.'] },
    { id: 'classes', k: 'Winter 2027', t: 'Small group classes run into March', im: 'img/photos/hands.webp', go: ['classes.html', 'Pick your classes'], b: ['Hitting, pitching, catching, fielding, and speed and agility, six players to a class. Youth classes are for ages 8 to 13 and high school classes are for ages 14 to 18.', 'Skill classes are $34. Speed and agility is $20.'] },
    { id: 'commits', k: 'Class of 2027', t: 'Four seniors have picked a college', im: 'img/alumni/drew-wilson.webp', tall: 1, go: ['commits.html', 'All college players'], b: ['Drew Wilson is going to Missouri S&T, Dylan Eikenbary to Cloud County CC, and Cooper Briley and Evan Tindall are both going to McPherson College.', 'All four are on the 18U roster.'] },
    { id: 'camps', k: 'November 18, 2026', t: 'Thanksgiving camps for ages 9 to 17', im: 'img/coaches/andrew-brown.webp', tall: 1, go: ['classes.html#camps', 'Hear about the next camp'], b: ['The club posted hitting and pitching camps for November 23 and 24, open to the public.'] }
  ],
  photos: [['circle', 'Hands in'], ['mound', 'Meeting on the mound'], ['naturals', 'At the Naturals ballpark'], ['cup', 'With the cup'], ['ready', 'Set position'], ['college', 'KCCBL champions, 2024'], ['halloween', '11s Halloween scrimmage'], ['castle-rock', 'Castle Rock champions'], ['boo-dugout', '9s/10s Boo Bash dugout contest'], ['high-school', 'High school team'], ['state-finalist', 'State finalist'], ['stadium-red', 'A night at the ballpark'], ['black-team', 'After the last out'], ['pink', 'Pink jerseys'], ['naturals-field', 'On the field at the Naturals'], ['hands', 'Team huddle'], ['medals', 'Medals'], ['wood', 'June Jam finalist'], ['bench', 'Under the tree'], ['harvesters', 'At Harvesters'], ['red-team', 'Red tops'], ['red-line', 'On the line'], ['pg-champs', 'Perfect Game champions'], ['turf', 'On the turf'], ['alumni-four', 'Alumni at the next level']]
};
