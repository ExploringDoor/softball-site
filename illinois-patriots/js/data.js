/* Illinois Patriots Baseball, Springfield IL. Everything here was read on Dec 25, 2026. */
window.DATA = {
  club: { // https://www.ilpatriotsspringfield.com/ and /the-coaches
    name: 'Illinois Patriots Baseball', town: 'Springfield, Illinois', since: 2017, ages: '10U to 18U',
    lead: 'KJ Kinsella', phone: '847-331-4414', email: 'kjk.kinsella@gmail.com',
    street: '2801 South Lowell Avenue', city: 'Springfield, IL 62704',
    facebook: 'https://www.facebook.com/ilpatriots/',
    store: 'https://teamlocker.squadlocker.com/stores/illinois-patriots-apparel-store-2725627' // linked from their shop page
  },
  pages: [ ['teams.html','Teams'], ['tryouts.html','Tryouts'], ['clinics.html','Lessons and clinics'], ['training.html','Training'],
    ['coaches.html','Coaches'], ['came-back.html','They came back'], ['college.html','College list'], ['champions.html','Champions 2026'] ],
  pages2: [ ['index.html','Home'], ['news.html','The year 2026'], ['building.html','Our building'], ['photos.html','Photos'], ['contact.html','Write to KJ'] ],

  // KJ: https://www.ilpatriotsspringfield.com/the-coaches
  founder: ['KJ Kinsella', 'Started the Patriots in 2017. Played two years at UIS.'],

  // https://www.ilpatriotsspringfield.com/patriots-in-college
  // https://uisprairiestars.com/sports/baseball/roster/2027
  college: [
    ['Trey Carter','Lincoln Land, now UIS. He helps coach our 15U White.'],
    ['Ryan Bettis','Illinois College'], ['Nick King','Morton College'], ['Sam Skirvin','McHenry County College'],
    ['Kelton Keran','Blackburn College'], ['Joseph Radloff','Augustana College'], ['Riley Kaylor','Roosevelt University'],
    ['Nick Donelan','Trinity Christian College'], ['Tim Herrington','University of Illinois Springfield'], ['Jake Parker','Morton College'],
    ['Luke Read','Morton College'], ['Lane Lorton','Parkland College and Eastern Illinois'], ['Bryce Murphy','Joliet Junior College'],
    ['Braylon Singer','Harper College'], ['Kyle Carter','Frontier Community College'], ['Marshall Ingold','Illinois Wesleyan University'],
    ['Peyton Blackburn','Blackburn College'], ['Karrick Pembroke','Morton College'],
    ['Jaxon Cook','Harper and Eureka. Now he is head coach of our 17U/18U.'],
    ['Caleb Chamberlain','Joliet Junior College'], ['Josh Mauney','Frontier Community College'], ['Blake Billups','Frontier Community College'],
    ['Cody Ellis','Illinois College'], ['Hunter Broers','Knox College'], ['Brenden Wurth','Marian University'], ['EJ Wills','Millikin University'],
    ['Colbie Glenn','Lincoln Land Community College'], ['Cameron Knapik','Illinois College'],
    ['Breck Calvert','Sauk Valley. Now he helps coach our 17U/18U.'],
    ['Xavier Rivera','Illinois College'], ['Dan Pryer','MacMurray College'],
    ['Will Ryan','Harper College. Now he is head coach of our 13U Blue.'],
    ['Alex Tosetti','Augustana College'], ['Jared Andrews','Hannibal-LaGrange University'], ['Will Cody','Joliet Junior College'],
    ['Caleb South','McKendree University'], ['Carter Spangler','Greenville University'], ['Jackson Bland','Illinois College'],
    ['Cody Tobias','Kishwaukee Community College'], ['Josh Harris','Kishwaukee Community College'], ['Ashton Corley','Illinois Central College'],
    ['Carter Morell','Spoon River College'], ['AJ Ozier','Sauk Valley Community College'], ['Cale Hatcher','Lincoln Land Community College'],
    ['Drew Green','Sauk Valley Community College'], ['Trent Wetherell','Sauk Valley Community College'], ['Tyler Cross','Eureka College'],
    ['Jaeden Jackson','Shawnee Community College'], ['Caden Van De Velde','Blackburn College']
  ],
  // https://www.ilpatriotsspringfield.com/patriots-in-college , "Additional Trainees of Coach KJ"
  // https://rolltide.com/sports/baseball/roster/will-plattner/17300
  trainees: [
    ['Will Plattner','Ole Miss, then Alabama. Team captain there in 2026.'],
    ['Jarrett Reed','Blackburn College'], ['Jonah Elvidge','Harper College'], ['RJ Jimerson','Memphis and Mizzou'],
    ['Connor Carter','St. Charles. Now he helps coach our 15U Red and Blue.'], ['Adam Holm','Blackburn College'],
    ['Griffin Neuweg','Lincoln Land Community College'], ['Grainger Yurevich','Morton College and McKendree University'],
    ['Jase Daley','Southwestern Illinois College'], ['Zane Danielson','Lincoln Land Community College (IPFW)'],
    ['Cameron Edmonson','Indiana State and the Ogden Raptors, Pioneer League'], ['Nolan McMasters','Lincoln Land Community College'],
    ['Frank Stefano','Illinois Central College']
  ],

  // https://www.facebook.com/ilpatriots/
  titles2026: [
    ['10U','Dirt & Turf, in their first year together'],
    ['11U','St. Louis area'],
    ['12U Red','St. Louis, then Quincy'],
    ['12U Blue','St. Louis area'],
    ['14U Red','KC Bash, Kansas City'],
    ['14U Blue','Edwardsville, O’Fallon and Wisconsin'],
    ['17U','St. Louis']
  ],

  // https://www.ilpatriotsspringfield.com/patriots-in-college
  schoolsOf: {
    'Trey Carter':['Lincoln Land Community College','University of Illinois Springfield'], 'Lane Lorton':['Parkland College','Eastern Illinois University'],
    'Jaxon Cook':['Harper College','Eureka College'], 'Breck Calvert':['Sauk Valley Community College'], 'Will Ryan':['Harper College'],
    'Will Plattner':['University of Alabama','Ole Miss'], 'RJ Jimerson':['University of Memphis','University of Missouri'],
    'Connor Carter':['St. Charles Community College','Bryan College'], 'Grainger Yurevich':['Morton College','McKendree University'],
    'Caleb South':['McKendree University'], 'Cameron Edmonson':['Indiana State University'],
    'Zane Danielson':['Lincoln Land Community College']
  },

  // Teams and rosters, 2026-27: club site, team pages
  teams: [
    { id:'10u', age:'10U', head:'Daniel McClung', help:[],
      say:'A brand new 10U for 2026-27.',
      players:['Charlie H.','Arlo W.','Ellis B.','Jackson V.','Weston M.','Samuel M.','Dutch L.','Brayden E.','Brady R.','Lukas N.','Briggs L.','Crue L.'],
      see:['See last season’s 10U, champions in May 2026','10u'] },
    { id:'11u', age:'11U', head:'Danny Midiri', help:['Ben Sigourney'],
      say:'Last season’s 11U won in the St. Louis area in June 2026.',
      players:['Leo J.','Elliot G.','Otto B.','Griffin W.','Levi W.','Canaan K.','Brody C.','Beckham F.','Kingston D.','Bryce E.','Remi S.','Keaton C.'] },
    { id:'12u', age:'12U', head:'Daniel McClung', help:['Dustin Van Tine'],
      say:'Last season we had two 12U teams, Red and Blue. Both of them won a tournament.',
      players:['Bradley S.','Zayden M.','Wyatt E.','Charlie M.','Wil P.','Collin C.','Andrew F.','Dean C.','Hunter R.','Benson W.','Carter P.','Finn H.'],
      see:['See last season’s 12U Red in Quincy','12u-red'] },
    { id:'13u-red', age:'13U', color:'Red', head:'James Range', help:[],
      say:'Plays mostly AA.',
      players:['Braden K.','Wyatt C.','Easton H.','Simon C.','Will S.','Bentley K.','Ben T.','Avidan W.','Liam M.','Liam W.','Jayden D.','Lucas O.','Levi N.'] },
    { id:'13u-blue', age:'13U', color:'Blue', head:'Will Ryan', help:['Joe Lee'],
      say:'Plays mostly A and AA. The head coach was a Patriot himself.',
      players:['Grady W.','Cooper L.','Miles G.','Ryan W.','Brantley D.','Brody L.','Griffin V.','Camden B.','Chase S.','Baker F.','Stephen F.'] },
    { id:'14u', age:'14U', head:'Graham Bender', help:['Kyle Werries'],
      say:'Last season we had two 14U teams, Red and Blue. Between them they won four tournaments.',
      players:['Conrad H.','Jace T.','Max C.','Henry C.','George B.','Bennett T.','Rowen H.','Mitch M.','Robert D.','Roscoe E.','Jake S.'],
      see:['See last season’s 14U Red in Kansas City','14u-red'] },
    { id:'15u-red', age:'15U', color:'Red', head:'KJ Kinsella', help:['Connor Carter'], aide:'Quinton King',
      say:'All three of our 15U teams play a high level high school schedule.',
      players:[['Owen Grieser','Sacred Heart Griffin'],['Liam Cunningham','Sacred Heart Griffin'],['Case Sorrill','Taylorville'],['Aaron Furman','Southeast'],['David Wolke','Glenwood'],['Christian Cluck','Taylorville'],['Jacob Eichholz','Rochester'],['Matthew Lucas','Glenwood'],['Wesley Baird','Glenwood'],['Oliver Bouillon','Carlinville']] },
    { id:'15u-blue', age:'15U', color:'Blue', head:'KJ Kinsella', help:['Connor Carter'],
      say:'All three of our 15U teams play a high level high school schedule.',
      players:[['Brody Adair','Clinton'],['Brody Witt','Williamsville'],['Landon Kirby','Maroa Forsyth'],['Liam Hunt','Rochester'],['Mason Decker','Maroa Forsyth'],['Matthew Bandelow','New Berlin'],['Jax Washam','Pleasant Plains'],['Braxton Myers','Sacred Heart Griffin'],['Tobi Saathoff','Pleasant Plains'],['Hunter Helfrich','Clinton'],['Grayson Beckman','New Berlin'],['Quincy Carpenter','Porta'],['Kason Ries','Clinton'],['Dawson Manuel','Pleasant Plains']] },
    { id:'15u-white', age:'15U', color:'White', head:'Richie Snider', help:['Trey Carter'],
      say:'All three of our 15U teams play a high level high school schedule. Both coaches here are on the UIS roster for 2027.',
      players:[['CJ Peacock','New Berlin'],['Colin Withers','Pleasant Plains'],['Caiden Rath','Williamsville'],['Griffin Garner','Williamsville'],['Tommy Mankowski','Rochester'],['SJ Casson','Williamsville'],['Kelton Walter','Athens'],['Brody Glenn','Lincoln'],['Payson Schultz','Pleasant Plains'],['Dempsey Brady','Pleasant Plains'],['Tucker Hull','Athens'],['Drake Skaggs','Havana'],['Trenton Bushnell','Porta']] },
    { id:'16u', age:'16U', head:'Daniel McClung', help:[],
      say:'Thirteen players from seven high schools.',
      players:[['Everett Short','Mt. Zion'],['JD Bartlett','Glenwood'],['Grant Keller','Sacred Heart Griffin'],['Nathan Houmes','Rochester'],['Jack Majcina','Sacred Heart Griffin'],['Thane Woods','Sacred Heart Griffin'],['Brayden Silveri','Williamsville'],['Cayden Woods','Rochester'],['Colin Smith','Athens'],['Drake Carver','Athens'],['Michael Givan','Athens'],['Charlie Wheeler','Sacred Heart Griffin'],['Hayden Johns','Winchester']] },
    { id:'17u-18u', age:'17U/18U', head:'Jaxon Cook', help:['Breck Calvert'],
      say:'Both coaches used to play for the Patriots.',
      players:[['Kolin Johnson','Porta'],['Donovan Marcum','Southeast'],['Lachlan Minzer','Pleasant Plains'],['Ledger Munds','Auburn'],['Michael Kaganich','Carlinville'],['Tommy Smith','Porta'],['Eli Elberson','Springfield'],['Kaimen Smith','Lanphier'],['Chace Bailey','Glenwood'],['Tyler Brown','Auburn'],['Will Grigsby','Riverton'],['Cole Giberson','Cerro Gordo'],['James Saathoff','Pleasant Plains']],
      see:['See last season’s 17U in St. Louis','17u'] }
  ],

  // https://www.ilpatriotsspringfield.com/the-coaches
  // https://uisprairiestars.com/sports/baseball/roster/2027
  coaches: {
    'KJ Kinsella':'Started the Patriots. Played two years at UIS, then coached varsity baseball and gave lessons. He runs the training for every team, and teaches velocity, pitching, arm care and hitting.',
    'James Range':'Eight seasons with us. Southwestern Illinois College, then UIS. Was the varsity head coach at Lutheran High School.',
    'Daniel McClung':'Played at Monmouth College. Full time strength coach. He owns McClung Performance Athletics, which shares our building.',
    'Graham Bender':'Seven seasons with us. All conference at Glenwood High School in Chatham, then Lincoln Land.',
    'Danny Midiri':'Eight seasons with us. Was the varsity head coach at Lanphier High School for four seasons. Played at SCI here in Springfield, finished school at EIU.',
    'Will Ryan':'Five seasons with us as a coach. Played here first, and at Rochester High School and Harper College.',
    'Jaxon Cook':'Third season as a coach. Played here all four high school summers. All conference more than once at Southeast. Harper College and Eureka College.',
    'Richie Snider':'First season with us. Won a state championship at Springfield High School. Pitches at UIS.',
    'Connor Carter':'Trained with KJ. Williamsville High School, St. Charles Community College and Bryan College.',
    'Trey Carter':'Played here. Williamsville High School, then Lincoln Land. He is an infielder at UIS.',
    'Breck Calvert':'Played here, then at Sauk Valley Community College.',
    'Kyle Werries':'Played at Kentucky Wesleyan.',
    'Joe Lee':'Went to Pleasant Plains High School.',
    'Ben Sigourney':'Oakton College and UIS.',
    'Dustin Van Tine':'Went to Canton High School.'
  },
  // https://uisprairiestars.com/sports/baseball/roster/coaches/seth-masters/840
  // https://uisprairiestars.com/news/2026/12/16/rodriguez-steps-down-as-uis-baseball-coach-oberg-named-interim-head-coach.aspx
  // https://uisprairiestars.com/news/2026/6/22/oberg-promoted-to-associate-head-baseball-coach-at-uis.aspx
  college_coaches: {
    'Will Oberg':'Teaches our hitting clinics. On December 16, 2026 he was named interim head coach of UIS baseball for the 2027 season.',
    'Seth Masters':'Teaches pitching, catching, infield and arm care. Assistant coach at UIS. In 2025, his senior season there, he had a 2.36 ERA and 10 saves, eighth most in the nation, and was first team all region.'
  },

  // https://www.ilpatriotsspringfield.com/the-coaches and /patriots-in-college
  cameBack: [
    ['Jaxon Cook','Played here all four high school summers.','Head coach, 17U/18U','17u-18u','Southeast High School, where he was all conference more than once. Then Harper College and Eureka College. This is his third season as a coach here.'],
    ['Will Ryan','Played here, and for the Rochester Rockets.','Head coach, 13U Blue','13u-blue','Went on to play at Harper College. He has coached here for five seasons.'],
    ['Trey Carter','Played here, and at Williamsville.','Assistant, 15U White','15u-white','Went to Lincoln Land, and is an infielder at UIS now. He helps with the 15U White team.'],
    ['Breck Calvert','Played here, then went to Sauk Valley.','Assistant, 17U/18U','17u-18u','He helps Jaxon with our oldest team. So both of its coaches used to play for us.']
  ],

  // Tryout flyer, https://www.ilpatriotsspringfield.com/
  fee: ['A key code to our building, all year.','Paid team coaches.','Off season clinics with paid coaches who also coach in college.','The uniform package.','Every game, tournament and practice.','A big discount on a strength and conditioning membership at McClung Performance Athletics.','A staff with experience and a track record.'],

  // Tryout flyer, https://www.ilpatriotsspringfield.com/
  lastTryouts: { where:'UIS Baseball Field, 2200 Ernest Hemingway Drive, Springfield', days:[
    ['July 7','10U to 12U, 4:00 to 6:00','13U to 15U, 6:15 to 8:15'], ['July 8','13U to 15U, 4:00 to 6:00','10U to 12U, 6:15 to 8:15'], ['July 12','10U to 12U, 4:00 to 5:30','13U to 15U, 6:00 to 7:30'] ] },
  // Tryout flyer, and https://www.facebook.com/ilpatriots/ , August 4, 2026
  ages: [
    ['10U','The 10U is new this season.'], ['11U','You can ask for a tryout of your own.'], ['12U','You can ask for a tryout of your own.'], ['13U','We have two teams at 13U, Red and Blue.'],
    ['14U','In August we had last spots at 14U. Ask what is open now.'], ['15U','We have three teams at 15U. In August we had last spots.'],
    ['16U','At 16U players try out one at a time. We call you with a time.'], ['17U/18U','At this age players try out one at a time. We call you with a time.'] ],

  // https://www.ilpatriotsspringfield.com/events-1
  articles: [
    ['Mechanics','First a solid foundation. Then more detail, and more skill on top of it.'],
    ['Mentality','Being tough when it goes wrong, getting past it, and wanting to compete. We train that too.'],
    ['Velocity','How hard you throw and how hard you hit it. We measure with Rapsodo, and we take care of the arm and the body while we do it.'],
    ['Strength and speed','With McClung Performance Athletics, in the same building. Patriots pay a lot less for a membership.'],
    ['Passion','“We play baseball because we love the game.”']
  ],

  // https://www.ilpatriotsspringfield.com/shop and https://calendly.com/kjk-kinsella
  shop: [
    ['lesson','One lesson with KJ',60,'Good for 6 months. No refunds.'],
    ['four','Four lessons with KJ',210,'That makes $52.50 each. Good for 6 months. No refunds.'],
    ['catching','Catching',50,'Seth Masters, 1 hour'], ['infield','Infield defense',50,'Seth Masters, 45 minutes'],
    ['arm','Arm care and throwing',50,'Seth Masters, 45 minutes'], ['hitting','Hitting',50,'Will Oberg, 1 hour'],
    ['speed','Speed class with McClung',275,'One player, 8 weeks. No refunds.']
  ],
  lastRound: [ // https://calendly.com/kjk-kinsella and https://www.ilpatriotsspringfield.com/book-online
    ['Catching','10U to 13U: Monday, December 28, noon','14U to 18U: Monday, December 28, 1:00 pm'],
    ['Infield defense','10U to 13U: Tuesday, December 29, 6:45 pm and Wednesday, December 30, 11:30 am','14U to 18U: Tuesday, December 29, 7:30 pm and Wednesday, December 30, 12:30 pm'],
    ['Arm care and throwing','All ages: Tuesday, December 29, 8:15 pm and Wednesday, December 30, 1:15 pm',''],
    ['Hitting','10U to 13U: Ask KJ for a time','14U to 18U: Wednesday, December 30, 8:00 pm']
  ],

  // https://www.facebook.com/ilpatriots/ and https://www.ilpatriotsspringfield.com/
  champions: [
    ['14u-blue-turf-champions',1456,838,'14U Blue','Turf Championship Series, Edwardsville','April 2026','The 14U Blue team with a Turf Championship Series tournament champions banner'],
    ['14u-red-kc-bash-champions',1390,868,'14U Red','KC Bash, Kansas City. They went 4 and 0.','May 2026','The 14U Red team at home plate with a KC Bash Champions banner'],
    ['10u-dirt-and-turf-champions',1350,896,'10U','King of the Dirt & Turf, in their first year','May 2026','The 10U team at home plate with a King of the Dirt and Turf 10U A Champions banner'],
    ['14u-blue-wisconsin-champions',1350,896,'14U Blue again','Battle for the Boulder, Wisconsin','June 2026','The 14U Blue team with a Battle for the Boulder Champions banner'],
    ['17u-stl-champions',1316,906,'17U','St. Louis','June 2026','The 17U team at night, players holding up a hand to show their rings'],
    ['st-louis-champions-june',1276,890,'St. Louis area','11U and 12U Blue both won there. This is one of the two.','June 2026','One of our youth teams in blue jerseys, players holding out their rings'],
    ['12u-red-quincy-champions',1331,896,'12U Red','Game 7 Championship, Quincy','June 2026','The 12U Red team on a red turf infield, players holding out their rings']
  ],

  // https://www.facebook.com/ilpatriots/ and https://uisprairiestars.com/
  year: [
    ['January','20','We bought our own building.','building.html'],
    ['April','12','14U Blue won the Turf Championship Series in Edwardsville.','champions.html'],
    ['May','17','14U Red went 4 and 0 in Kansas City and won the KC Bash.','champions.html'],
    ['May','24','Our first year 10U won the Dirt & Turf. 14U Blue won in O’Fallon, Missouri.','champions.html'],
    ['June','8','Three titles: 14U Blue in Wisconsin, 17U and 12U Red in St. Louis.','champions.html'],
    ['June','14','11U and 12U Blue both won in the St. Louis area.','champions.html'],
    ['June','28','12U Red won the Game 7 Championship in Quincy.','champions.html'],
    ['July','7','Tryouts on the turf at UIS. Again on the 8th and the 12th.','tryouts.html'],
    ['July','22','Our 18U played their last tournament, in Kansas City. Second seed out of 46 teams.','photos.html'],
    ['August','26','The sign went up on the building.','building.html'],
    ['September','8','Teams from the Women’s Pro Baseball League used our building.','building.html'],
    ['October','3','The golf outing.',''],
    ['December','16','UIS named Will Oberg its interim head coach. He teaches our hitting clinics.','coaches.html']
  ],

  // https://www.facebook.com/ilpatriots/ and https://www.ilpatriotsspringfield.com/
  photos: [
    ['17u-18u-program-wide',1456,838,'Our 17U and our 18U after they played each other for the Midwest College Showcase title, July 2025. The 18U won.'],
    ['14u-blue-turf-champions',1456,838,'14U Blue, Edwardsville, April 2026.'],
    ['new-facility-outside',1400,866,'Our building with the new sign, August 2026.'],
    ['14u-red-kc-bash-champions',1390,868,'14U Red, KC Bash, Kansas City, May 2026.'],
    ['10u-dirt-and-turf-champions',1350,896,'10U, King of the Dirt & Turf, May 2026.'],
    ['18u-pitcher-wide',1390,868,'One of our 18U pitchers, 2022.'],
    ['14u-blue-wisconsin-champions',1350,896,'14U Blue, Battle for the Boulder, Wisconsin, June 2026.'],
    ['17u-stl-champions',1316,906,'17U, St. Louis, June 2026.'],
    ['indoor-facility',1390,868,'The turf room, January 2026, when we bought the place.'],
    ['st-louis-champions-june',1276,890,'Champions in the St. Louis area, June 2026.'],
    ['12u-red-quincy-champions',1331,896,'12U Red, Quincy, June 2026.'],
    ['18u-kansas-city',1274,902,'18U, the last tournament of the summer, Kansas City, July 2026.'],
    ['usa-invite-2024',548,400,'Up & Coming USA Invite champions, 2024.']
  ]
};

/* Which letters of a name are drawn by us and which come from the font. */
window.penLetters = function (name) {
  var n = 0, i; for (i = 0; i < name.length; i++) n += name.charCodeAt(i);
  return name.split(/([KJTEZICBS])|( )(?=[WTHIYJ])/).filter(Boolean).map(function (t, i, all) {
    if (t === ' ' && /^[WTHIYJ]/.test(all[i + 1])) return [t, 'gap'];
    if (!/^[KJTEZICBS]$/.test(t)) return t;
    if (/[KTEZI]/.test(t) || name === 'KJ Kinsella') return [t, t];
    var two = n++ % 2;
    return t === 'J' ? [t, two ? 'J2' : 'J'] : two ? [t, t + '2'] : t;
  });
};
