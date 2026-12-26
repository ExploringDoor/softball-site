// Dig In Baseball. Every fact on this site, with the page it was read on (Dec 25, 2026).
// SITE = https://www.diginbaseball.com   PG = https://www.perfectgame.org   FB = the club's own page, facebook.com/diginbaseball
window.DIG = {
  // SITE/contact
  phone: "(301) 379-2597", tel: "+13013792597", email: "diginbaseball@gmail.com",
  // The foot of every page of SITE: "7611 Rickenbacker Dr D & E, Gaithersburg, MD 20879"
  address: ["7611 Rickenbacker Drive, Suites D and E", "Gaithersburg, MD 20879"],

  // The pages of this site, in menu order. The first six after Home also hang in the sky on a computer.
  pages: [
    ["Home", "index.html"],
    ["Tryouts", "tryouts.html"],
    ["Clinics and showcases", "clinics.html"],
    ["Teams", "teams.html"],
    ["Coaches", "coaches.html"],
    ["College list", "colleges.html"],
    ["2027 schedule", "schedule.html"],
    ["For college coaches", "players.html"],
    ["Our building", "building.html"],
    ["Titles", "titles.html"],
    ["Photos", "photos.html"],
    ["About", "about.html"],
    ["Contact", "contact.html"]
  ],

  // ---------------------------------------------------------------- clinics and showcases
  // Prices are the ones on the club's own sign up forms, the same as in the FB post of November 30, 2026.
  // Catching: SITE/events-2-1/prospect-catching-clinic   Hitting: SITE/events-2-1/janfeb-2027-hitting-clinic
  // Pitching: SITE/events-2-1/pitching-with-coach-rose   Arm care: SITE/events-2-1/gxhpyojewi00ji1r0bl4mwbharknsy
  // Younger pitching group: the page says 8U to 13U, the form and the FB post (newest) say 8U to 12U.
  // College showcase: SITE/events-2-1/2027-winter-college-showcase (three prices on its form)
  // Middle school showcase: SITE/events-2-1/2027-winter-middle-school-showcase. Page and FB post of December 20, 2026 say $200, the form says $225: $200 used.
  //   The two discounts (20% and 25%, not combined) are on the same page.
  // "bring" is printed by the club for the Hitting Lab only, so only that one has it.
  // min and max: the ages the club prints. For the two showcases it prints grades, so min and max are the usual ages of those grades.
  programs: [
    { id: "catching", day: "Mon", group: "Mondays", what: "Prospect Catching", with: "Will Frazier", ages: "Ages 8 to 15", min: 8, max: 15, dates: "January 4 to February 22", time: "6:00 to 7:00 PM", len: "8 Mondays",
      price: 300, work: "Receiving and framing, blocking, footwork and throwing, pop time, and how to talk to a pitcher." },
    { id: "hitting", day: "Mon", what: "Winter Hitting Lab", with: "Will Frazier and Steve Ballance", ages: "All ages and levels", min: 7, max: 18, dates: "January 4 to February 22", time: "7:00 to 8:30 PM", len: "Mondays",
      price: 350, work: "Mechanics, bat speed, timing and pitch recognition, and a lot of swings.", bring: "A bat, athletic clothes, athletic shoes. No cleats." },
    { id: "pitch-young", day: "Tue", group: "Tuesdays", what: "Pitching", bill: "Pitching, 8U to 12U", with: "Jeff Rose", ages: "8U to 12U", min: 7, max: 12, dates: "January 5 to 26", time: "6:00 to 7:00 PM", len: "4 Tuesdays",
      price: 300, work: "Arm care, mechanics, command, strength, and what to think about out there." },
    { id: "pitch-old", day: "Thu", group: "Thursdays", what: "Pitching", bill: "Pitching, 13U to 17U", with: "Jeff Rose", ages: "13U to 17U", min: 13, max: 17, dates: "January 7 to 28", time: "6:00 to 7:00 PM", len: "4 Thursdays",
      price: 300, work: "Arm care, mechanics, velocity, command, strength, and the mental side." },
    { id: "armcare", day: "Tue Thu", group: "Both nights", what: "Arm Care and Velo", with: "Jeff Rose", ages: "13 and up, advanced", min: 13, max: 18, dates: "December 1 to January 28", time: "7:00 to 8:30 PM", len: "Running now",
      ask: "It started December 1. Tick it and we will tell you if he can still get in, and what the rest of it costs.",
      priceWords: "$795 for the nine weeks, $695 if he is back with all the equipment", work: "Two nights a week with a certified pitching and velocity coach." },
    { id: "college", day: "Jan 16", showcase: true, what: "Winter College Showcase", ages: "High school players", min: 14, max: 18, dates: "Saturday, January 16", time: "2:00 to 6:00 PM", place: "The Athlete Factory, 4821 Winchester Boulevard, Frederick, Maryland",
      options: [["Two way player", 275], ["Position player", 250], ["Pitcher only", 150]], work: "30 pitch bullpens, a lot of swings and a lot of work in the field, all in one place. Pitch speed, exit speed and 60 yard time are recorded, and he gets them too." },
    { id: "middle", day: "Feb 6", showcase: true, what: "Winter Middle School Showcase", ages: "Rising 5th to 8th graders", min: 10, max: 14, dates: "Saturday, February 6", time: "2:30 to 5:30 PM", place: "The Athlete Factory, 4821 Winchester Boulevard, Frederick, Maryland",
      options: [["Regular price", 200], ["Dig In Nation, 20% off", 160], ["Four or more signing up together, 25% off, each", 150]], work: "Coaches from private high schools teach him and watch him at the same time. Showcase workouts and controlled game play." }
  ],

  // SITE/events-2-1/2027-winter-college-showcase, the list printed for January 16, 2027 (30 schools)
  // The names after a school are players on Perfect Game's commitment list for the club who committed to that same school (see commits below).
  jan16: [
    ["Division 2", ["Goldey-Beacom", "West Virginia Wesleyan", "Post", "Frostburg State|Frostburg State University", "Lincoln (PA)", "Holy Family"]],
    ["Division 3", ["Stevenson|Stevenson University", "Johns Hopkins|Johns Hopkins University", "Hood|Hood College", "McDaniel", "Wilson|Wilson College", "Albright", "Penn State Berks", "Neumann", "Widener", "Gettysburg|Gettysburg", "Eastern", "Penn College of Technology", "Carlow", "Washington College", "St. Vincent|Saint Vincent College", "Delaware Valley", "Chatham|Chatham University", "St. Mary’s of Maryland", "Waynesburg", "Marymount|Marymount", "Misericordia", "Shenandoah|Shenandoah University"]],
    ["Junior college", ["Frederick CC|Frederick CC", "Chesapeake|Chesapeake College"]]
  ],
  // SITE/events-2-1/2027-winter-middle-school-showcase
  feb6: ["St. Andrew’s", "St. John’s Catholic Prep", "DeMatha", "St. James", "St. John’s College High School", "Good Counsel", "Georgetown Prep", "Landon", "Annapolis Area", "Bullis", "Spalding", "McNamara"],

  // What ran in 2026, for the rest of the year. No 2027 dates are posted for these. SITE/events-2-1 (each event's own page).
  year: [
    ["Jun", "Summer College Showcase", "June 17 at Joe Cannon Stadium in Hanover, Maryland. In 2026: $425 two way, $375 position player, $275 pitcher only."],
    ["Jun Jul", "Will Frazier’s Skill and Development Day", "June 25 and July 22, 9 to 3 at Gaithersburg High School, ages 8 to 14. $150 in 2026."],
    ["Aug", "Middle School Showcase Camp", "August 8 and 9 at Kelley Park in Gaithersburg. The sixth year. $375 in 2026."],
    ["Aug", "Steve Ballance Summer Camp", "August 18 to 20, 10 to 2 in our building, ages 9 to 14. Six summers in a row, with a Camper of the Day every day. $400 in 2026."],
    ["Sep Oct", "Fall Hitting Clinic", "Mondays, September 14 to October 26. $250 in 2026."],
    ["Oct", "Fall College Showcase", "October 25 at Joe Cannon Stadium."],
    ["Nov", "Fall Middle School Showcase", "November 8, 10 to 4 at Kelley Park. $225 in 2026."]
  ],

  // ---------------------------------------------------------------- openings
  // FB posts of December 4, 2026 (16U National) and December 9, 2026 (12U, Charleston).
  openings: [
    { team: "16U National", age: "16U", want: "a catcher and an infielder", when: "for summer 2027", pos: ["C", "1B", "2B", "SS", "3B"], href: "team-16u-national.html" },
    { team: "12U", age: "12U", want: "players for Charleston", when: "April 2 to 4, 2027", pos: [], href: "team-12u.html" }
  ],

  // ---------------------------------------------------------------- teams
  // 2027 season: PG/PGBA/Team/default.aspx?orgid=31909. Records are left out. PG prints Will Frazier on every team as the account contact, so no head coach is named from there.
  // 14U and under: first name and last initial, on purpose, everywhere.
  // Each player: name, position, bats/throws, class, high school, town, college if PG lists one.
  teams: {
    "14u": { name: "14U", players: [
      ["Taylor A.", "SS", "R/R", 2031],
      ["Marcus B.", "3B", "R/R", 2031],
      ["Jay C.", "SS", "R/R", 2030],
      ["Ben F.", "C", "R/R", 2031],
      ["Maximillian H.", "3B", "R/R", 2030],
      ["Hunter H.", "LHP", "L/L", 2031],
      ["Wesley H.", "OF", "R/R", 2031],
      ["Harald H.", "C", "R/R", 2031],
      ["Rhys K.", "LHP", "R/L", 2030],
      ["Alex M.", "2B", "L/R", 2031],
      ["Marcus P.", "SS", "R/R", 2030],
      ["Joe V.", "2B", "R/R", 2030],
      ["Kevin W.", "OF", "R/R", 2031],
    ] },
    // Rhys K. is also on the 14U list, so he is first name and last initial here too.
    "15u": { name: "15U", players: [
      ["Brady Brown", "C", "R/R", 2030, "Our Lady of Good Counsel", "Gaithersburg, MD"],
      ["Nathaniel Carrion", "1B", "L/L", 2030, "Georgetown Prep", "Derwood, MD"],
      ["Aiden Coleman", "OF", "R/R", 2029, "Glenelg Country School", "Mt Airy, MD"],
      ["Vinny Favarulo", "OF", "L/L", 2030, "Oakdale", "New Market, MD"],
      ["Lucas Haight", "RHP", "R/R", 2029, "Our Lady of Good Counsel", "Silver Spring, MD"],
      ["Andrew Imphong", "1B", "R/R", 2030, "", "Sykesville, MD"],
      ["Christopher Kokolis", "OF", "R/R", 2030, "Georgetown Prep", "North Potomac, MD"],
      ["Rhys K.", "LHP", "R/L", 2030],
      ["Jason Lagos", "3B", "R/R", 2030, "Our Lady of Good Counsel", "Brookeville, MD"],
      ["Mason Lord", "C", "R/R", 2030, "Linganore", "Frederick, MD"],
      ["Sam Nichols", "3B", "R/R", 2029, "", "Woodbine, MD"],
      ["Mason Nolan", "C", "L/R", 2030, "Sherwood", "Olney, MD"],
      ["Max Ritzau", "OF", "R/R", 2030, "Our Lady of Good Counsel", "Frederick, MD"],
      ["Sebastian Saldo", "OF", "R/R", 2030, "", "Elkridge, MD"],
      ["Henry Sheffler", "2B", "R/R", 2030, "Mount Saint Joseph", "Middletown, MD"],
      ["Louis Vilardo", "SS", "R/R", 2029, "", "Brookeville, MD"],
      ["Mian Weyers", "SS", "R/R", 2030, "", "Poolesville, MD"],
    ] },
    "16u-national": { name: "16U National", players: [
      ["Shane Cooperstein", "RHP", "R/R", 2028, "Damascus", "Clarksburg, MD"],
      ["Kellan Copeland", "2B", "R/R", 2029, "Our Lady of Good Counsel", "Gaithersburg, MD"],
      ["Thomas Costello", "LHP", "R/L", 2029, "Georgetown Prep", "Chevy Chase, MD"],
      ["Christian Dedolph", "LHP", "R/L", 2029, "St. Andrew’s Episcopal", "Kensington, MD"],
      ["Collin Giacalone", "C", "R/R", 2028, "Col. Zadok Magruder", "Derwood, MD"],
      ["Jack Gustavson", "C", "R/R", 2029, "Our Lady of Good Counsel", "Darnestown, MD"],
      ["Reece Leader", "RHP", "R/R", 2028, "Linganore", "Monrovia, MD"],
      ["Zach Levy", "RHP", "R/R", 2029, "Georgetown Prep", "Rockville, MD"],
      ["Penn Phillips", "OF", "S/R", 2028, "Clarksburg", "Clarksburg, MD"],
      ["Braxton Rose", "OF", "L/R", 2029, "Our Lady of Good Counsel", "Brookeville, MD"],
      ["Joseph Russell", "LHP", "R/L", 2028, "Our Lady of Good Counsel", "Rockville, MD"],
      ["Sebastian Simmons", "RHP", "L/R", 2029, "", "Rockville, MD"],
      ["Dylan Stick", "RHP", "R/R", 2028, "", "Frederick, MD"],
      ["Zach Westbrooks", "SS", "R/R", 2029, "Damascus", "Damascus, MD"],
      ["Brennan Willis", "OF", "R/R", 2029, "Landon", "Derwood, MD"],
      ["Landon Zook", "RHP", "R/R", 2029, "Riverside", "Leesburg, VA"],
    ] },
    "17u": { name: "17U", players: [
      ["Patrick Adams Jr", "1B", "R/R", 2027, "Clarksburg", "North Bethesda, MD"],
      ["Bobby Baczkowski", "LHP", "L/L", 2028, "Walter Johnson", "Bethesda, MD"],
      ["Gary Barton III", "RHP", "L/R", 2028, "Gonzaga College High School", "Alexandria, VA"],
      ["Keegan Blake", "3B", "L/R", 2028, "Sherwood", "Olney, MD"],
      ["Jackson Fisher", "C", "R/R", 2028, "Gonzaga College High School", "Gaithersburg, MD"],
      ["Nick Green", "OF", "L/R", 2028, "Georgetown Prep", "Bethesda, MD", "Harvard"],
      ["Sam Grimley", "RHP", "R/R", 2028, "Walter Johnson", "Garrett Park, MD"],
      ["Conley Hajjar", "OF", "R/L", 2028, "Oakdale", "New Market, MD"],
      ["Reid Kimball", "OF", "L/R", 2027, "Poolesville", "Poolesville, MD"],
      ["Griffin McAndrew", "1B", "R/R", 2028, "Georgetown Prep", "North Potomac, MD"],
      ["Nick Morris", "2B", "R/R", 2028, "Gonzaga College High School", "Rockville, MD"],
      ["Logan Nguyen-Nhu", "OF", "R/R", 2027, "", "Germantown, MD"],
      ["Shondell Richet Jr", "SS", "R/R", 2028, "Quince Orchard", "North Potomac, MD"],
      ["Matthew Rodrigues", "RHP", "R/R", 2028, "Urbana", "Frederick, MD"],
      ["Blake Ross", "RHP", "R/R", 2028, "Glenelg", "Glenelg, MD"],
      ["Aidan Scott", "C", "R/R", 2027, "Gonzaga College High School", "Washington, DC"],
      ["Cooper Straley", "SS", "R/R", 2028, "Bridgeport", "Bridgeport, WV"],
      ["Diego Troconis", "2B", "R/R", 2029, "", "Silver Spring, MD"],
      ["Tyler Ward", "RHP", "R/R", 2028, "Glen Burnie", "Glen Burnie, MD"],
    ] }
  },
  // Summer 2026, same Perfect Game page, one year back. Mike Wineke and Steve Ballance are printed there as head coaches of these two.
  last: [
    { name: "13U Dark30", coach: "Mike Wineke", players: [
      ["Gavin B.", "MIF", "R/R", 2032],
      ["Myles C.", "OF", "R/R", 2030],
      ["David D.", "C", "R/R", 2031],
      ["Jack F.", "RHP", "R/R", 2031],
      ["Dominic H.", "2B", "R/R", 2030],
      ["Landon H.", "3B", "R/R", 2031],
      ["Jamison M.", "OF", "R/R", 2031],
      ["Ryan M.", "1B", "S/L", 2032],
      ["Adam M.", "C", "R/R", 2031],
      ["Hudson M.", "OF", "R/R", 2030],
      ["Tj O.", "RHP", "R/R", 2031],
      ["Jaxson R.", "3B", "R/R", 2030],
    ] },
    { name: "13U", players: [
      ["Taylor A.", "SS", "R/R", 2031],
      ["Joey B.", "2B", "R/R", 2031],
      ["Jay C.", "SS", "R/R", 2030],
      ["Ben F.", "C", "R/R", 2031],
      ["Hunter H.", "LHP", "L/L", 2031],
      ["Wesley H.", "OF", "R/R", 2031],
      ["Harald H.", "C", "R/R", 2031],
      ["Rhys K.", "LHP", "R/L", 2030],
      ["Alex M.", "2B", "L/R", 2031],
      ["Hayden M.", "1B", "L/L", 2030],
      ["Marcus P.", "SS", "R/R", 2030],
      ["Clark R.", "RHP", "R/R", 2030],
      ["Ryan S.", "1B", "R/L", 2031],
      ["Joe V.", "2B", "R/R", 2030],
      ["Kevin W.", "OF", "R/R", 2031],
    ] },
    { name: "14U", players: [
      ["Jack B.", "OF", "L/R", 2029],
      ["Brady B.", "C", "R/R", 2030],
      ["Jackson B.", "SS", "S/R", 2030],
      ["Nathaniel C.", "1B", "L/L", 2030],
      ["Jasper C.", "RHP", "R/R", 2029],
      ["Aiden C.", "OF", "R/R", 2029],
      ["Lucas H.", "RHP", "R/R", 2029],
      ["Andrew I.", "1B", "R/R", 2030],
      ["Christopher K.", "OF", "R/R", 2030],
      ["Jason L.", "3B", "R/R", 2030],
      ["Xathaniel L.", "LHP", "L/L", 2030],
      ["Sam N.", "3B", "R/R", 2029],
      ["Mason N.", "C", "L/R", 2030],
      ["Sebastian S.", "OF", "R/R", 2030],
      ["Louis V.", "SS", "R/R", 2029],
      ["Mian W.", "SS", "R/R", 2030],
    ] },
    { name: "15U National", coach: "Steve Ballance", players: [
      ["Quincy Burns", "RHP", "R/R", 2029, "Our Lady of Good Counsel", "Frederick, MD"],
      ["Jake Connelly", "3B", "R/R", 2029, "Col. Zadok Magruder", "Rockville, MD"],
      ["Shane Cooperstein", "RHP", "R/R", 2028, "Damascus", "Clarksburg, MD"],
      ["Kellan Copeland", "2B", "R/R", 2029, "Our Lady of Good Counsel", "Gaithersburg, MD"],
      ["Thomas Costello", "LHP", "R/L", 2029, "Georgetown Prep", "Chevy Chase, MD"],
      ["Christian Dedolph", "LHP", "R/L", 2029, "St. Andrew’s Episcopal", "Kensington, MD"],
      ["Collin Giacalone", "C", "R/R", 2028, "Col. Zadok Magruder", "Derwood, MD"],
      ["Jack Gustavson", "C", "R/R", 2029, "Our Lady of Good Counsel", "Darnestown, MD"],
      ["Reece Leader", "RHP", "R/R", 2028, "Linganore", "Monrovia, MD"],
      ["Zach Levy", "RHP", "R/R", 2029, "Georgetown Prep", "Rockville, MD"],
      ["Brayden Mitchell", "1B", "L/L", 2028, "Walkersville", "Walkersville, MD"],
      ["Penn Phillips", "OF", "S/R", 2028, "Clarksburg", "Clarksburg, MD"],
      ["Braxton Rose", "OF", "L/R", 2029, "Our Lady of Good Counsel", "Brookeville, MD"],
      ["Joseph Russell", "LHP", "R/L", 2028, "Our Lady of Good Counsel", "Rockville, MD"],
      ["Sebastian Simmons", "RHP", "L/R", 2029, "", "Rockville, MD"],
      ["Zach Westbrooks", "SS", "R/R", 2029, "Damascus", "Damascus, MD"],
      ["Brennan Willis", "OF", "R/R", 2029, "Landon", "Derwood, MD"],
      ["Landon Zook", "RHP", "R/R", 2029, "Riverside", "Leesburg, VA"],
    ] },
    { name: "16U", note: "World Series champions, Auburndale, Florida", players: [
      ["Patrick Adams Jr", "1B", "R/R", 2027, "Clarksburg", "North Bethesda, MD"],
      ["Bobby Baczkowski", "LHP", "L/L", 2028, "Walter Johnson", "Bethesda, MD"],
      ["Gary Barton III", "RHP", "L/R", 2028, "Gonzaga College High School", "Alexandria, VA"],
      ["Ike Beam", "OF", "R/R", 2028, "Cape Henlopen", "Milton, DE"],
      ["Keegan Blake", "3B", "L/R", 2028, "Sherwood", "Olney, MD"],
      ["Paul Deleo", "SS", "R/R", 2028, "Our Lady of Good Counsel", "Boyds, MD"],
      ["Jackson Fisher", "C", "R/R", 2028, "Gonzaga College High School", "Gaithersburg, MD"],
      ["Nick Green", "OF", "L/R", 2028, "Georgetown Prep", "Bethesda, MD", "Harvard"],
      ["Sam Grimley", "RHP", "R/R", 2028, "Walter Johnson", "Garrett Park, MD"],
      ["Jack Guerin", "SS", "R/R", 2028, "St. Albans School", "Washington, DC"],
      ["Reid Kimball", "OF", "L/R", 2027, "Poolesville", "Poolesville, MD"],
      ["Jonathan Kwon", "OF", "R/R", 2028, "Poolesville", "Poolesville, MD"],
      ["Griffin McAndrew", "1B", "R/R", 2028, "Georgetown Prep", "North Potomac, MD"],
      ["Nick Morris", "2B", "R/R", 2028, "Gonzaga College High School", "Rockville, MD"],
      ["James Reinhardt", "RHP", "R/R", 2028, "", "Frederick, MD"],
      ["Shondell Richet Jr", "SS", "R/R", 2028, "Quince Orchard", "North Potomac, MD"],
      ["Matthew Rodrigues", "RHP", "R/R", 2028, "Urbana", "Frederick, MD"],
      ["Ryan Rosenthal", "SS", "R/R", 2028, "The Bullis School", "Potomac, MD"],
      ["Aidan Scott", "C", "R/R", 2027, "Gonzaga College High School", "Washington, DC"],
      ["Diego Troconis", "2B", "R/R", 2029, "", "Silver Spring, MD"],
    ] },
    { name: "17U", note: "Won their first five at the 17U BCS National Championship in July", players: [
      ["Cooper Barnes", "RHP", "R/R", 2027, "", "Pasadena, MD"],
      ["Graydon Beaver", "OF", "R/R", 2027, "Oakdale", "Frederick, MD"],
      ["Shane Beebe", "C", "R/R", 2027, "Quince Orchard", "North Potomac, MD", "West Liberty State"],
      ["Andy Blanck", "SS", "R/R", 2027, "Broadneck", "Annapolis, MD"],
      ["Isaac Blinkoff", "RHP", "R/R", 2027, "James Hubert Blake", "Silver Spring, MD", "Roanoke College"],
      ["Roman Cobb", "OF", "R/R", 2027, "Annapolis Area Christian School", "Severn, MD"],
      ["Ben Curry", "RHP", "R/R", 2027, "Linganore", "New Market, MD"],
      ["Marcus Dober", "3B", "R/R", 2027, "Walt Whitman", "Bethesda, MD", "Centre College"],
      ["Jaxon Garon", "SS", "R/R", 2027, "Landon", "Bethesda, MD", "Hamilton"],
      ["Cayden Musick", "RHP", "R/R", 2027, "Boys’ Latin School of Maryland", "Catonsville, MD"],
      ["Andy Oberst", "RHP", "R/R", 2028, "", "Potomac, MD"],
      ["Alexander Rodriguez", "C", "R/R", 2027, "Indian Creek School", "Pasadena, MD"],
      ["Nick Roldan", "3B", "L/R", 2027, "Georgetown Prep", "Poolesville, MD"],
      ["Matthew Rosner", "3B", "R/R", 2027, "Landon", "Bethesda, MD", "Cornell"],
      ["Caden Starcher", "LHP", "R/L", 2027, "Glenelg", "Glenelg, MD", "York College (Pennsylvania)"],
      ["Trenton Thomas", "OF", "L/L", 2027, "Georgetown Prep", "Washington, DC"],
      ["Brayden Zook", "RHP", "R/R", 2027, "Riverside", "Leesburg, VA"],
    ] }
  ],

  // ---------------------------------------------------------------- 2027 schedule
  // Clinics and showcases: as above.  12U: FB posts December 9 and July 16, 2026.  16U National: FB post December 4, 2026.
  // 15U and 17U in Fairfax: PG, each team's own event list.  June tryouts: last year's pattern, SITE/events-2-1.
  // [month, day, days, what, where or when, who (for the filter), link]
  schedule: [
    [1, 4, "Mon, January 4", "Catching and hitting start", "6:00 and 7:00 PM, our building", "Clinics", "clinics.html"],
    [1, 5, "Tue, January 5", "Pitching starts, 8U to 12U", "6:00 PM, our building", "Clinics", "clinics.html"],
    [1, 7, "Thu, January 7", "Pitching starts, 13U to 17U", "6:00 PM, our building", "Clinics", "clinics.html"],
    [1, 16, "Sat, January 16", "Winter College Showcase", "2:00 to 6:00 PM, The Athlete Factory, Frederick", "Showcases", "clinics.html#college"],
    [1, 28, "Thu, January 28", "Last night of Arm Care and of 13U to 17U pitching", "Our building", "Clinics", "clinics.html"],
    [2, 6, "Sat, February 6", "Winter Middle School Showcase", "2:30 to 5:30 PM, The Athlete Factory, Frederick", "Showcases", "clinics.html#middle"],
    [2, 22, "Mon, February 22", "Last night of catching and hitting", "Our building", "Clinics", "clinics.html"],
    [4, 2, "April 2 to 4", "12U in Charleston, South Carolina", "Shipyard Park", "12U", "team-12u.html"],
    [5, 29, "May 29 and 30", "16U National opens its season", "Memorial Day weekend", "16U", "team-16u-national.html"],
    [6, 11, "June 11 to 13", "15U and 17U, Northeast Border War Championship", "Perfect Game, Fairfax, Virginia", "15U 17U", "team-15u.html"],
    [6, 23, "June 23 to 28", "12U at Cooperstown All Star Village", "New York", "12U", "team-12u.html"],
    [7, 16, "July 16 to 19", "15U and 17U, Northeast Regional Championship", "Perfect Game, Fairfax, Virginia", "15U 17U", "team-17u.html"],
    [8, 1, "Early August", "16U National plays its last games", "The season runs to here", "16U", "team-16u-national.html"]
  ],

  // ---------------------------------------------------------------- titles
  // PG organization page: 16 championships, the ten newest are named there. No final score for the 2026 World Series on purpose.
  // Photo of 2026: FB, July 21, 2026. Photo of Central PA: SITE, the banner in it says the same.
  pg: [
    [2026, "16U", "World Series American", "Auburndale, Florida", "world-series-16u-2026.webp", 1131, 730],
    [2024, "16U", "Chesapeake Fall Elite Championship"],
    [2024, "15U", "WWBA Chesapeake Championship"],
    [2024, "15U", "Central PA Elite Championship", "", "central-pa-2024.webp", 1440, 778],
    [2024, "15U", "Super25 Coastal Regional"],
    [2024, "14U", "Music City World Series, Week 2"],
    [2023, "15U", "Chesapeake Fall World Series"],
    [2023, "14U", "Chesapeake Elite Championships, Open"],
    [2022, "16U", "East Coast Fall World Series, Major"],
    [2022, "15U", "WWBA Northeast Championship"]
  ],
  // FB posts of June 10, June 30 and October 6, 2026, and October 13, 2025.
  won: [
    { pair: [["xposure-open-2026-a.webp", 1328, 817, "A Dig In team in white Champions shirts with a cup and an MVP plate"], ["xposure-open-2026-b.webp", 1328, 744, "A Dig In team holding the Xposure Champions banner"]], g: "--blue", when: "June 2026", what: "Xposure Open", who: "15U National and 16U National both won it." },
    { when: "June 2026", what: "Elite Baseball Summer Slam", who: "15U National, in Lancaster, Pennsylvania. The Xposure Open was their third title in four summer events.", g: "--brown" },
    { img: "dark30-schools-out-2026.webp", w: 1191, h: 839, g: "--clay", when: "June 2026", what: "Schools Out Blast", who: "13U Dark30, in Salisbury, Maryland.", alt: "A Dig In team in pinstripes with medals and a tall trophy" },
    { img: "prospects-baltimore-2026.webp", w: 972, h: 688, g: "--sand", c: "--ink", when: "June 2026", what: "Battle for Baltimore", who: "16U Prospects.", alt: "A Dig In team in pinstripes behind the Xposure Champions banner" },
    { img: "sizzler-13u-2026.webp", w: 1077, h: 839, g: "--brown", when: "June 2026", what: "End of June Sizzler", who: "13U.", alt: "A Dig In team in orange shirts with medals and a trophy" },
    { img: "14u-october-2026.webp", w: 1191, h: 839, g: "--orange", c: "--ink", when: "October 2026", what: "14U champions", who: "14U and Coach Gribbin. The trophy is the bat.", alt: "The 14U team pointing up, holding a wood bat that says champion" },
    { img: "14u-futures-bowie-2025.webp", w: 1191, h: 839, g: "--clay-d", when: "October 2025", what: "Bowie Monster Brawl", who: "14U Futures.", alt: "The 14U Futures in orange with medals" }
  ],

  // ---------------------------------------------------------------- photos page: the further down, the dirtier.
  // Each layer: name, words, ground, text color, photos. Each photo: [file, w, h, date label, caption, alt, "hung" when it hangs beside the post]
  // SITE photos carry no names; "FB" ones carry the date of the post.
  photos: [
    ["Clean.", "It does not last.", "--sand", "--ink", [
      ["cooperstown-dog-2026.webp", 1410, 791, "June 2026", "12U Royal at Cooperstown All Star Village. Second place out of more than 90 teams. The dog came too.", "The 12U Royal team at Cooperstown All Star Village with their banner and a yellow lab"],
      ["pitcher-34.webp", 1300, 1300, "", "16U at LakePoint.", "A 16U pitcher in pinstripes in the middle of his delivery", "hung"],
      ["bench.webp", 916, 346, "", "Field 11.", "Young players in orange from behind, standing on and around a bench"]
    ]],
    ["Grass.", "", "--blue", "", [
      ["morning-game.webp", 1100, 1430, "", "Low sun, wet grass.", "A batter in orange early in the morning, seen from low in the wet grass", "hung"],
      ["catchers.webp", 1400, 933, "", "Even the buckets match.", "Two catchers working on turf, one in orange and one in blue, with a blue bucket"]
    ]],
    ["Dusty.", "", "--infield", "", [
      ["selfie.webp", 1400, 906, "", "Everybody waits for the picture.", "A team in orange taking a picture of itself with small trophies"],
      ["mound-visit.webp", 1300, 1300, "16U", "Glove up, so nobody can read it.", "A 16U pitcher and catcher talking on the mound in pinstripes", "hung"],
      ["dog-in-the-picture.webp", 1200, 746, "", "Another day, another dog.", "A team in orange with medals and a trophy, a dog lying in front"]
    ]],
    ["Dirty.", "", "--clay", "", [
      ["youngest-november-2025.webp", 1056, 896, "November 2025", "Somebody always lies down in front.", "One of the youngest teams with medals and a trophy"],
      ["gold-cup-spring-2026.webp", 1300, 1245, "Spring 2026", "Late game, gold cup.", "A Dig In team in pinstripes at night with a gold cup"],
      ["long-white-bat.webp", 768, 576, "", "The trophy is a bat about as long as he is.", "A young team in blue holding a long white trophy bat", "hung"],
      ["14u-sykesville-2026.webp", 1328, 828, "October 2026", "14U won the lower seeded bracket at the Sykesville Wood Bat Tournament.", "The 14U team at night with a wood bat and rings"]
    ]],
    ["Filthy.", "This is as far down as it goes.", "--brown-d", "", [
      ["dirty-pinstripes.jpg", 1440, 925, "", "Somebody has to wash these.", "Five players in orange shirts and pinstripe pants covered in red dirt", "land full"],
      ["16u-futures-fall-2026.webp", 1191, 706, "Fall 2026", "The 16U Futures. These were white.", "The 16U Futures team at night with medals and a cup, uniforms covered in dirt", "land full"]
    ]]
  ],

  // ---------------------------------------------------------------- home page
  // Photos buried between the class layers on the home page.
  // digging-in and tunnel-upstairs: SITE.  home-plate: FB, August 13, 2025.
  finds: {
    name: { img: "digging-in.webp", w: 746, h: 1016, g: "--clay-d", words: "This is what the name means.", alt: "A batter in an orange Dig In shirt with his back foot set in the dirt" },
    upstairs: { img: "tunnel-upstairs.webp", w: 1000, h: 1000, g: "--infield", words: "See the windows up there? The players’ clubhouse is upstairs.", link: ["Our building", "building.html"], alt: "Pitching machine in a tunnel with green turf, championship banners on the wall and the upstairs windows behind" },
    plate: { img: "home-plate.webp", w: 920, h: 990, g: "--clay-d", words: "You will find this in our logo too.", alt: "Home plate and the two batter’s boxes up close, players and a coach in the outfield behind" }
  },

  // PG/PGBA/Team/Commitments.aspx?orgid=31909&gradyear=YYYY  Perfect Game's list for the club: 127 players.
  // Two players are listed with two schools each, so they are one line here. Each: name, college, division, position.
  commits: [
    { year: 2028, players: [
      ["Nick Green", "Harvard", "D1", "OF"],
      ["Jerome-Alejandro (JA) Stephens", "Pittsburgh", "D1", "OF"],
    ] },
    { year: 2027, players: [
      ["Landon Somers", "Wingate", "D2", "RHP"],
      ["Blake Bourne", "Brunswick CC", "Juco", "SS"],
      ["Marcus Dober", "Centre College", "D3", "3B"],
      ["Shane Beebe", "West Liberty State", "D2", "C"],
      ["Jack Doherty", "Catholic University", "D3", "3B"],
      ["Caden Starcher", "York College (Pennsylvania)", "D3", "LHP"],
      ["Michael Cheng", "University of Mary Washington", "D3", "SS"],
      ["Jaxon Garon", "Hamilton", "D3", "SS"],
      ["Matthew Rosner", "Cornell", "D1", "3B"],
      ["Ryan Noll", "UNC-Greensboro", "D1", "C"],
      ["Mikey Schiano", "Concord University", "D2", "OF"],
      ["Isaac Blinkoff", "Roanoke College", "D3", "RHP"],
      ["Luke Crawford", "Harvard", "D1", "C"],
      ["Ben Sclafani", "Penn State", "D1", "LHP"],
    ] },
    { year: 2026, players: [
      ["Ryan Vanhuysen", "Kenyon", "D3", "2B"],
      ["Connor Earley", "Coppin State", "D1", "SS"],
      ["Caleb Kearns", "Chatham University", "D3", "3B"],
      ["Matt Strahan", "Clarion University", "D2", "MIF"],
      ["Ryan Martin", "Chatham University", "D3", "RHP"],
      ["Cameron Calandro", "Hood College", "D3", "OF"],
      ["Kaleb Kennedy", "Coppin State", "D1", "3B"],
      ["Michael Newman", "Wesleyan University (Connecticut)", "D3", "RHP"],
      ["Alex Chalmers", "Grinnell", "D3", "RHP"],
      ["Colin Madden", "Hamilton", "D3", "RHP"],
      ["Brendan Spivock", "Allegheny College", "D3", "C"],
      ["Mason Ferrell", "Chesapeake College", "Juco", "OF"],
      ["Zach Burstein", "Bates College", "D3", "SS"],
      ["Parker Kopp", "Shenandoah University", "D3", "3B"],
      ["Andrew Kirk", "Gettysburg", "D3", "RHP"],
      ["Isaiah Babcock", "Fairmont State College", "D2", "SS"],
      ["Jacob Bender", "Gettysburg", "D3", "SS"],
      ["Nick Ylaya", "Stevens Institute of Technology", "D3", "MIF"],
      ["Matthew Shioutakon", "Salisbury University", "D3", "LHP"],
      ["Josh Tseronis", "University of Delaware", "D1", "OF"],
      ["Dylan Anderson", "Rutgers", "D1", "OF"],
    ] },
    { year: 2025, players: [
      ["Jack McNally", "Marietta College", "D3", "C"],
      ["Parker Friend", "Marymount", "D3", "C"],
      ["Shaun Rudick", "Stevenson University", "D3", "RHP"],
      ["Koen Bowling", "Mount St. Mary’s", "D1", "C"],
      ["Ryan Rey", "Sacred Heart", "D1", "SS"],
      ["Theo Loughlin", "Davidson", "D1", "1B"],
      ["Hunter St Denis", "Maine", "D1", "OF"],
      ["Bennett Gary", "Miami", "D1", "OF"],
      ["Sammy Berman", "Maryland", "D1", "SS"],
      ["Drew Rybinski", "Georgetown", "D1", "C"],
      ["Ren Devereux", "Penn State", "D1", "RHP"],
      ["Austin Weiss", "Maryland", "D1", "LHP"],
      ["Andrew Duncan", "Duke", "D1", "OF"],
      ["Nathan Wines", "East Carolina", "D1", "RHP"],
    ] },
    { year: 2024, players: [
      ["Benjamin Christine", "Maryland and Harford CC", "D1 Juco", "RHP"],
      ["Juan Parrau III", "Garrett College", "Juco", "C"],
      ["Zachary Dodson", "Frostburg State University", "D2", "RHP"],
      ["Trey Miller", "NYU", "D3", "LHP"],
      ["Cj Chatterton", "George Mason", "D1", "SS"],
      ["Sawyer Wickstrom", "Utah Valley University", "D1", "OF"],
      ["Parker Sweeney", "Virginia Tech", "D1", "OF"],
      ["Cadeyrn Ahearn", "Lehigh", "D1", "RHP"],
    ] },
    { year: 2023, players: [
      ["Lee Ellis", "Ohio State", "D1", "SS"],
      ["Hunter Baynes", "Old Dominion", "D1", "RHP"],
      ["Cameron Johnson", "Oklahoma", "D1", "LHP"],
      ["Oliver Martin", "University of Mary Washington", "D3", "C"],
      ["Alfonse Dello Russo", "Saint Vincent College", "D3", "OF"],
      ["Jayden Brown", "Eastern Kentucky", "D1", "OF"],
      ["Ben Berger", "Frostburg State University", "D2", "LHP"],
      ["Landon Castor", "High Point", "D1", "RHP"],
      ["Leo Simpson", "Radford", "D1", "RHP"],
      ["Tanner Sanderoff", "Hofstra", "D1", "LHP"],
      ["Darin Kuskie", "South Carolina-Upstate", "D1", "RHP"],
      ["Dylan Melton", "UMBC", "D1", "OF"],
      ["Antonio Perrotta", "Virginia", "D1", "1B"],
      ["Tommy Roldan", "Virginia", "D1", "LHP"],
    ] },
    { year: 2022, players: [
      ["Bryce Curry", "Frederick CC", "Juco", "SS"],
      ["Blaise Grove", "Northwest Florida State College", "Juco", "LHP"],
      ["Trey Mason", "Montgomery College-Germantown", "Juco", "OF"],
      ["Andrew Tano", "Indian River State College", "Juco", "RHP"],
      ["Ryan Groban", "Wake Forest", "D1", "LHP"],
      ["Ryan Edmonds", "George Mason", "D1", "3B"],
      ["Luke Schlimm", "Air Force", "D1", "LHP"],
      ["Colin Dunn", "Ithaca College", "D3", "OF"],
      ["Everett Cooper", "Old Dominion", "D1", "SS"],
      ["Branden Brown", "Wake Forest", "D1", "RHP"],
      ["Kade Linton", "Wilson College", "D3", "C"],
      ["William Burgess", "High Point", "D1", "LHP"],
      ["Timmy Orie", "Bentley", "D2", "C"],
      ["Damion Kenealy", "Polk State", "Juco", "SS"],
      ["Zach Yaqub", "Oberlin College", "D3", "OF"],
      ["Lukas Geer", "Johns Hopkins University", "D3", "SS"],
      ["Liam Houghton", "Stevens Institute of Technology", "D3", "1B"],
      ["Mark Villanueva", "Catholic University", "D3", "2B"],
      ["Lamar King", "Georgia Tech", "D1", "C"],
      ["John McGowan", "University of Connecticut", "D1", "RHP"],
      ["Cam Jones, Jr.", "Maryland", "D1", "OF"],
      ["Taye Robinson", "College of Charleston", "D1", "3B"],
      ["Brock Rose", "Xavier", "D1", "RHP"],
      ["Nick DeLisi", "East Carolina", "D1", "C"],
    ] },
    { year: 2021, players: [
      ["Noah Tabaie", "Long Island University and Hagerstown CC", "D1 Juco", "RHP"],
      ["Evan Marcinko", "UNC-Wilmington", "D1", "LHP"],
      ["Nathan Dawes", "Susquehanna University", "D3", "RHP"],
      ["Doug Marose", "Towson", "D1", "RHP"],
      ["JR Talbert", "Wilson College", "D3", "RHP"],
      ["Mitchell Johnson", "Catholic University", "D3", "1B"],
      ["Tucker Freer", "CC of Baltimore County (Essex)", "Juco", "OF"],
      ["Jack Surdez", "Grinnell", "D3", "RHP"],
      ["Chase Weller", "Dickinson College", "D3", "C"],
      ["Ryan Torres", "Wilson College", "D3", "SS"],
      ["Brendan Kleiman", "California U (PA)", "D2", "C"],
      ["Brandon M Bradshaw", "Stevenson University", "D3", "C"],
      ["Brian Depman", "Georgetown", "D1", "SS"],
      ["Ehi Okojie", "Harford CC", "Juco", "OF"],
      ["Sam Batis", "Coppin State", "D1", "RHP"],
      ["Jake Becker", "Towson", "D1", "SS"],
      ["Cian Sahler", "Fordham", "D1", "OF"],
      ["Mikey Jensen", "UMass", "D1", "RHP"],
      ["Andrew Johnson", "Maryland", "D1", "LHP"],
      ["Noah Mrotek", "Maryland", "D1", "RHP"],
    ] },
    { year: 2020, players: [
      ["Cameron King", "Iona", "D1", "SS"],
      ["Shane Hulbert", "Penn State", "D1", "C"],
      ["Luke Trythall", "UMBC", "D1", "1B"],
      ["Michael Burton", "Virginia Wesleyan", "D3", "3B"],
      ["Evan Hall", "Bates College", "D3", "OF"],
      ["Josh Moylan", "East Carolina", "D1", "1B"],
    ] },
    { year: 2019, players: [
      ["Seif Ingram", "Lafayette", "D1", "SS"],
      ["Jeremy Zabarsky", "Drew University", "D3", "LHP"],
    ] },
    { year: 2018, players: [
      ["Anushka Fernando", "Macalester", "D3", "OF"],
      ["Steven Landry", "Tufts University", "D3", "RHP"],
    ] },
  ],
};
