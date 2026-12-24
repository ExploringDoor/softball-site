/* Quad City Hitmen Baseball and Softball Academy: sample site content.
   Real items come from quadcityhitmen.com, hitmensportscomplex.com, qcfielderschoice.com and the club's public Facebook page (read Dec 24, 2026).
   Anything marked sample:true is made up only to show a feature. */
window.QCH = (function () {
  var club = {
    name: 'Quad City Hitmen Baseball and Softball Academy', short: 'Quad City Hitmen', city: 'Milan, Illinois', region: 'Quad Cities',
    founded: 1991, phone: '(309) 912-1330', email: 'jrangelqcbaseball@gmail.com',
    fb: 'https://www.facebook.com/QuadCityHitmenBaseballAndSoftballAcademy', ig: 'https://www.instagram.com/quadcityhitmenacademy', x: 'https://twitter.com/QCHitmenAcademy',
    mailBB: ['Quad City Hitmen', 'PO Box 71', 'Milan, IL 61264'], mailSB: ['Quad City Lady Hitmen', 'PO Box 1782', 'Milan, IL 61264'],
    mission: 'The Mission of the Quad City Hitmen Baseball and Softball Academy is to use the vehicle of a challenging, competitive baseball and softball program to help develop the character of young people in the Quad Cities area. Hitmen baseball and softball strive to develop the talent of baseball and softball players through a program of outstanding instruction that emphasizes both the skills of the game as well as the player\u2019s commitment to learning and personal improvement. The Hitmen Academy seeks to develop young people who are skilled in the game and to better prepare them for leadership in the community.'
  };

  /* Facts the club states on its own home page and Hitmen Story page */
  var facts = [
    { n: '19', l: 'National championships' },
    { n: '450+', l: 'College commitments' },
    { n: '9', l: 'Diamonds the academy runs' },
    { n: '1991', l: 'Founded in the Quad Cities' }
  ];
  var pillars = [
    { t: 'Nine championship diamonds', d: 'Owned and operated under the Hitmen umbrella for baseball and softball play and practice.' },
    { t: 'Our own indoor facility', d: 'Fielder\u2019s Choice in Milan, used year round.' },
    { t: 'Age specific training', d: 'Run by former Hitmen and Lady Hitmen players, and others, who have excelled at the collegiate level and in the professional ranks.' },
    { t: 'HitTrax', d: 'Access to the first up and running HitTrax program in the Quad Cities.' }
  ];

  var titles = [
    ['1997', '13 year old USSSA title', 'Richmond, Virginia'], ['1999', '11 year old USSSA title', 'Kansas City, Missouri'], ['1999', '10 year old Super Series title', 'Omaha, Nebraska'],
    ['2006', '13 year old USSSA title', 'Canton, Michigan'], ['2009', '14 year old USSSA title', 'Omaha, Nebraska'], ['2009', '9 year old USSSA title', 'Crystal Lake, Illinois'],
    ['2011', '13 year old USSSA title', 'Canton, Michigan'], ['2011', '14 year old USSSA title', 'Kansas City, Missouri'], ['2012', '12 year old (Blue) USSSA title', 'Des Moines, Iowa'],
    ['2013', '14 year old World Series of America title', 'Lee\u2019s Summit, Missouri'], ['2013', '12 year old (Blue) USSSA title', 'Des Moines, Iowa'], ['2013', '14 year old USSSA title', 'Des Moines, Iowa'],
    ['2014', '11 year old (Blue) World Series of America title', 'Lee\u2019s Summit, Missouri'], ['2015', '12 year old (Elite) World Series of America title', 'Lee\u2019s Summit, Missouri'],
    ['2017', '14 year old (Premier) USSSA title', 'Omaha, Nebraska'], ['2019', 'Lady Hitmen \u201900 (Fisher) USSSA title', 'Evansville, Indiana'],
    ['2022', '9 year old (Elite) USSSA title', 'Des Moines, Iowa'], ['2022', '9 year old (Premier) USSSA title', 'Westfield, Indiana'], ['2023', '10 year old (Elite) Perfect Game World Series title', 'Marion, Iowa']
  ];
  var honors = [
    ['40', 'Top 5 national finishes (Hitmen)'], ['29', 'USSSA State Championships'], ['3', 'USSSA Global State titles'], ['3', 'Super NIT titles'],
    ['2', 'Great Lakes Championships'], ['1', 'AAU State title'], ['7', 'Top 5 national finishes (Lady Hitmen)'], ['800+', 'Titles since 1991, baseball and softball']
  ];

  function P(s) { return s.split('|').map(function (x) { var m = x.match(/^(.*?)(?:#(\w+))?$/); return { n: m[1].trim(), no: m[2] || '' }; }); }
  /* Rosters: club team pages (quadcityhitmen.com) and the club's own 2026 roster posts on Facebook. Names shown as the club publishes them. */
  var teams = [
    { id: 'b56', side: 'b', age: '5/6U', name: '5/6U Developmental', mgr: 'Patrick Young', staff: ['Corvel Stewart', 'Jason Morelock', 'Nate Greuel', 'Tyler Holzman', 'Tyler Whitcomb'], photo: '015', note: 'No travel. A weekly coach pitch league that teaches the fundamentals and gets players ready for 7U.',
      roster: P('Nash Holzman#1|Nash Young#3|Luca Whitcomb#5|Makai Stewart#6|Brooks Wagener#8|Truuth Johnson#10|Dallas Determan#11|Jameson Ruark#12|Blake Greuel#17|Hendrix Hughes#21|Eastyn York#23|Josiah Morelock#24|Kellin Tegtmeier#50') },
    { id: 'b7e', side: 'b', age: '7U', name: '7U Elite', mgr: 'Brandon Laffoon', staff: ['Doug Thiem', 'Ryan Reathaford', 'Tommy Honeycutt'],
      roster: P('Cameron Vacek#1|Liam Dempsey#3|Sullivan Vroman#5|Phin Athens#7|Emmitt Paxson#8|Jorge Vega#9|Bryant Laffoon#10|Coy Zimmerman#12|Emmett Thiem#20|Sutten Reathaford#22|Jackson Mouw#34|Oliver Moore#99') },
    { id: 'b8e', side: 'b', age: '8U', name: '8U Elite', mgr: 'Tim Gillette', staff: ['Dave Requet', 'Marty Fratzke'], photo: '030',
      roster: P('Trevor Lopez#00|Wyatt Smith#1|Jax Gillette#10|August Irvine#11|Ezra Irvine#12|Brayden Mouw#17|Dawson Requet#19|Gatlin Peterson#21|Rhett Grabeel#29|Weslee Houck#44|Remington Ervin#65|Tripp Stead#99') },
    { id: 'b8p', side: 'b', age: '8U', name: '8U Premier', mgr: 'Jason Morelock', staff: ['Noah Wethington'], photo: '012',
      roster: P('Carson Klavon#4|Declan Porter#8|Jaxon Cook#16|Weston Wethington#17|Walter Kennedy#19|Jordan Brown#22|Bentley Brassfield#23|Noah Morelock#24|Owen Dean#25|Conner Pratt#46|Gavin Reans#67|Andrew Short#77') },
    { id: 'b9e', side: 'b', age: '9U', name: '9U Elite', mgr: 'Kevin Marner', staff: ['Alan Wiegel', 'Justin Ferguson', 'Sean Helton'], photo: '076',
      roster: P('Owen Hudnall#2|Cedric Allen#3|Carson Furlong#7|Ryland Lansing#8|Barrett Marner#9|Declan Wiegel#14|Carson Randazzo#18|Emmitt Ferguson#21|Aiden Nelson#22|Beckham Brassfield#23|Griffey Helton#24') },
    { id: 'b9p', side: 'b', age: '9U', name: '9U Premier', mgr: 'Brandon Duncan', staff: ['Erik Jones', 'Jason Nunn', 'Caleb Rangel'], photo: '057',
      roster: P('Lincoln Hinzman#1|Maddox Nunn#2|Nelson Brown#3|Atticus Jones#6|Jaxen Krusey#8|Isles McClintic#11|Jacob Banks#14|Waylon Peterson#22|Gabe DeWilde#30|Kingston Hickman#44|Callen Duncan#99') },
    { id: 'b10e', side: 'b', age: '10U', name: '10U Elite', mgr: 'Doug Mouw', staff: ['David Rowatt', 'Eric Boster', 'Tyson Blaser'], photo: '017',
      roster: P('Jaxon Cottrell#1|Easton Boster#2|Slater Wright#8|Ira Irvine#10|Marshall Fargher#21|Kane Mouw#24|Bryce Blaser#34|Cy Zavada#35|Logan Rowatt#44|Tate Martin#49|Isaac Guerrettaz#99') },
    { id: 'b11e', side: 'b', age: '11U', name: '11U Elite', mgr: 'Rob Owens', staff: ['Jay McEvoy', 'Nate Greuel'], photo: '074',
      roster: P('Dean Thompson#1|Victor Oehrlein#7|Noah VanderVennett#10|Mason Ducey#15|Chase Greuel#17|Archie Dorner#19|Kohen Owens#23|Keegan Hotchkiss#36|Lincoln McEvoy#55|Carter Ervin#65') },
    { id: 'b12e', side: 'b', age: '12U', name: '12U Elite', mgr: 'Bryan Medina', staff: ['Elijah Alonzo', 'Steve Mumma'], photo: '047',
      roster: P('Owen Enes#5|Gabriel Mumma#9|Bennett Medina#10|Preston Sprott#11|E\u2019siah Alonzo#12|Jax Hurtado#17|Caiden Requet#19|JR Govek#20|Atley Olson#23|Dex Lawrence#24|Hudson Robison-Cox#46|Lucas Price#99') },
    { id: 'b12p', side: 'b', age: '12U', name: '12U Premier', mgr: 'Chris Still', staff: ['Blake Young', 'Josh Kennedy', 'Zac Brown'], photo: '016',
      roster: P('Eli Still#2|Kellan Young#4|Brooks Kennedy#7|Patrick Geesey#8|Landon Hinzman#9|Hayden Davis#11|Cohen Brown#22|Liam Kelly#23|Elliott Swanson#28|Wes Campagna#96') },
    { id: 'b13e', side: 'b', age: '13U', name: '13U Elite', mgr: 'Jeremy Oakes', staff: ['Brock Bainter', 'Chris Jess'], photo: '022',
      roster: P('Bryden Bainter#1|Bronx Roessler#4|Jase Cook#9|Carter Oakes#11|Kyle Blackburn#15|Blake Bigford#16|Knox Driessens#17|Miles Szalo#18|Brady Jess#23|Ryder Sullivan#25|Tanner Hammond#30') },
    { id: 'b13p', side: 'b', age: '13U', name: '13U Premier', mgr: 'Jordan Rangel', staff: ['Antonio Castaneda', 'Grant Jasper', 'Will Kranz'], photo: '039',
      roster: P('Lukas Albright#2|Reed McDaniel#3|Konnor McKenzie#4|Jionni Castaneda#5|Jameson Brokaw#6|Vance Oehrlein#7|Bennett Barnes#8|Drew Smith#10|Brooks Rangel#13|Bryce Schulte#17|Kai Kimmins#77|Conner Jasper#99') },
    { id: 'b13s', side: 'b', age: '13U', name: '13U Select', mgr: 'Ryan Stockdale', staff: ['Justin Miller', 'Rick LaBorn'], photo: '031',
      roster: P('Cooper Pribble#1|Kysic Hightower#2|Cameron Stockdale#3|Tyler Short#5|Colton LaBorn#7|Carter Gray#12|Connor Jennings#14|Jacob Harper#15|Harrison Schierbock#23|Gavin Bieri#25|Aaden Miller#31|Jace Fuller#71') },
    { id: 'b14e', side: 'b', age: '14U', name: '14U Elite', mgr: 'Jeff Limburg', staff: ['Adam Bakener', 'Evan Brown', 'Jesse Ryan', 'Toby Schroder'], photo: '042',
      roster: P('Keegan Thompson#1|Asher Nelson#2|Caden Morse#5|Aramis Colon#9|Camden Stralow#11|Oliver Schroder#17|Nolan Armoska#18|Garrett Bakener#19|Steel Storjohann#23|Wyatt Limburg#27|Keegan Ryan#28|Ethan Brown#99') },

    { id: 's8', side: 's', age: '8U', name: 'Lady Hitmen \u201917 (8U)', mgr: 'Logan Streit', staff: ['Anthony Streit', 'Brandon Binns', 'Nate Zahringer'],
      roster: P('Cecilia Gordon#1|Paisley Zahringer#2|Layla Streit#3|Harper Binns#4|Khloe Norris#9|Delaney Miller#11|Scarlett Streit#16|Savannah Carpenter#18|Aliyah Leftwich#19|Isla Anderson#23|Faith Streit#67') },
    { id: 's9', side: 's', age: '9U', name: 'Lady Hitmen \u201916 (9U)', mgr: 'Jen Ketter', staff: ['Andrew Lohse', 'Rick Miller', 'Zach Miller'], photo: '023',
      roster: P('Hazel Szalo#2|Reagan Otten#3|Lennon Drake#4|Brystol Murray#6|Briella Stralow#7|Jazmine Hurtado#9|Everly Miller#10|Cori Ketter#17|Vivien Lohse#22|Gia Tennant#25|Baylee Sells#27') },
    { id: 's10', side: 's', age: '10U', name: 'Lady Hitmen \u201915 (10U)', mgr: 'Gracie Jevyak', staff: ['Brodie Flynn'], photo: '011',
      roster: P('Sophia Dammad#3|Luxi Gillette#8|Courtney Kline#9|Evelyn Brue#10|Annabella Silva#11|Harper Mann#14|Hayzel Schroeder#18|Myla Lampkin#24') },
    { id: 's11s', side: 's', age: '11U', name: 'Lady Hitmen \u201914 Spurgetis (11U)', mgr: 'Emma Spurgetis', staff: ['Andy Kuffler', 'Jordan Rangel'], photo: '035',
      roster: P('Hadley Shook#00|Haisley Linburg#1|Kinlee Kuffler#2|Brynn Murray#4|London Gillette#8|Kinsley Baumer#10|Carli Wright#12|Ellie Rangel#13|Lydia Buckley#27|Claire Cardinal#28|Charli Spies#29') },
    { id: 's11c', side: 's', age: '11U', name: 'Lady Hitmen \u201914 Jasper (11U)', mgr: 'Grant Jasper', staff: ['Adam Maynard'], photo: '024',
      roster: P('Kynlee Kallenbach#00|Avery Kane#1|Madison Caudill#2|Paislee Maynard#3|Shyenne Spencer#6|Isla Norberg#11|Rian Mayhew|Emma Hampton#23|Eleanor Thuenen#24|Alexandria Vincent#42|Chloe Jasper#99') },
    { id: 's12', side: 's', age: '12U', name: 'Lady Hitmen \u201913 (12U)', mgr: 'Ben Burke', staff: ['Rich Moller', 'Tim Schutt'], photo: '041',
      roster: P('Brinlee Dual#1|Norah Schutt#2|Dallas Mace#3|Eloise Irvine#5|Stella Johannes#7|Audrie Burke#8|Laylah Moller#9|Mia Wilcox#11|Presley Montague#14|Peyton McQuillan#23|Grace Phillips#27') },
    { id: 's14', side: 's', age: '14U', name: 'Lady Hitmen \u201911 (14U)', mgr: 'Stephen Lam', staff: ['Ashaun Thomas', 'Chris Harmsen', 'Dave Peterson'], photo: '143',
      roster: P('Elaina Adams#00|Molly Short#2|Sariah Thornton-Morrow#3|Cammie Rudsell#4|Sadie Senatra#5|Sophia Fuentes#6|Mia Hamsen#7|Georgia Ulloa#11|Lauryn Thomas#14|Lilyonna Decker#21|Cali Lam#24|Delaney Marceleno#35|Peyton Vanzuiden#44') },
    { id: 's16', side: 's', age: '16U', hs: true, name: 'Lady Hitmen \u201909 (16U)', mgr: 'Randy Molloy', staff: ['Brandon Yocum'], photo: '040',
      roster: P('Sariya Graves#00|Natalie Minnaert#1|Callie Demeulenaere#9|Kloe Barker#10|Megan Folkers#12|Daelyn Samuels#14|Emalyn Depardo#15|Paislee Bear#18|Reiggan Molloy#25|Jaelyn Sinclair#35|Germany Graves#99') },
    { id: 's18', side: 's', age: '18U', hs: true, name: 'Lady Hitmen \u201907 (18U)', mgr: 'Jack Crawford', staff: ['Chad Cook', 'Chloe Kirkhove', 'Jayson Thomson', 'Sydney Witte'], photo: '079',
      roster: P('Maddy Campbell-Baker#2|Mallory Hudnall#3|Elsie Cook#4|Alivia Gillespie#5|Emily Stevens#7|Lauren Piquard#9|Danika Saddoris#10|Jayla Bischoff#21|Kendall Crawford#22|Chloe Ledford#24|Natalie Thomson#27|Peyton Knapp#44|Alyssah Padia#86') }
  ];

  /* Results the club posted on its public Facebook page. [photo, sortKey, when, side, teamId or '', team label, place (1,2,3), event, note] */
  var results = [
    ['000', '2026-12-05', 'Dec 5, 2026', 'b', '', '9U Premier', 2, 'JP Sports Perfect Pitch Machine Mash', 'Bettendorf, IA'],
    ['p4', '2026-10-31', 'Oct 2026', 's', '', 'Lady Hitmen 12U Kranz', 1, 'Heartland Halloween Bash', ''],
    ['p3', '2026-10-30', 'Oct 2026', 'b', '', '13U Elite', 2, 'Halloween Bash', ''],
    ['004', '2026-10-11', 'Oct 2026', 's', '', 'Lady Hitmen 12U Kranz', 2, 'Pitch Perfect Strike Out Breast Cancer', '12U Open'],
    ['005', '2026-10-10', 'Oct 2026', 'b', '', '13U Elite', 1, 'CIS Hitfest', 'Des Moines, IA'],
    ['008', '2026-09-13', 'Sep 2026', 's', '', 'Lady Hitmen 12U Kranz', 1, '15th Annual Fall Showdown', '12U Open. Five games in one day.'],
    ['009', '2026-09-06', 'Sep 2026', 's', '', 'Lady Hitmen 12U Kranz', 2, 'Quad City Labor Day Classic', '12U Open'],
    ['011', '2026-07-05', 'Jul 2026', 's', 's10', 'Lady Hitmen 10U Jevyak', 3, 'Iowa/Illinois State Championships', ''],
    ['014', '2026-07-04', 'Jul 2026', 'b', 'b8e', '8U Elite', 2, 'Illinois State Championship', 'State runner up'],
    ['012', '2026-06-27', 'Jun 2026', 'b', 'b8p', '8U Premier', 2, 'Brian P. Rangel Memorial Coach Pitch Classic', ''],
    ['013', '2026-06-21', 'Jun 21, 2026', 's', 's11s', 'Lady Hitmen 11U Spurgetis', 3, 'Iowa USSSA State, 11U Open Gold Division', ''],
    ['016', '2026-06-14', 'Jun 14, 2026', 'b', 'b12p', '12U Premier', 1, 'Silver Slugger NIT', ''],
    ['017', '2026-06-07', 'Jun 7, 2026', 'b', 'b10e', '10U Elite', 1, 'Trojan/Hawkeye Classic', ''],
    ['021', '2026-05-31', 'May 31, 2026', 'b', 'b10e', '10U Elite', 1, 'Quad City Rager', ''],
    ['018', '2026-05-31', 'May 31, 2026', 's', 's12', 'Lady Hitmen 12U Burke', 2, 'Cornshucker Refuse To Lose', 'Silver Bracket'],
    ['019', '2026-05-31', 'May 31, 2026', 'b', 'b12p', '12U Premier', 2, 'CIS Line Drive Super NIT', 'Silver Bracket'],
    ['020', '2026-05-31', 'May 31, 2026', 's', 's11c', 'Lady Hitmen 11U Caras', 2, 'Cornshucker Refuse To Lose', ''],
    ['022', '2026-05-24', 'May 24, 2026', 'b', 'b13e', '13U Elite', 1, 'Field of Dreams Tournament', ''],
    ['023', '2026-05-24', 'May 24, 2026', 's', 's9', 'Lady Hitmen 9U Ketter', 2, 'Sluggerpalooza', ''],
    ['024', '2026-05-18', 'May 18, 2026', 's', 's11c', 'Lady Hitmen 11U Caras', 2, 'Spring Slammer', ''],
    ['031', '2026-05-17', 'May 2026', 'b', 'b13s', '13U Select', 1, 'Hitmen Classic', 'Back to back tournament champions'],
    ['030', '2026-05-17', 'May 2026', 'b', 'b8e', '8U Elite', 1, 'Hitmen Classic, 9U AA Silver Bracket', 'Playing up'],
    ['029', '2026-05-17', 'May 2026', 'b', 'b9e', '9U Elite', 2, 'Hitmen Classic, 9U Major', 'Six games on the weekend'],
    ['027', '2026-05-17', 'May 2026', 'b', 'b13p', '13U Premier', 2, 'Hitmen Classic', 'Playing up in 14U'],
    ['026', '2026-05-10', 'May 2026', 's', 's11s', 'Lady Hitmen 11U Spurgetis', 2, 'Heartland Friendly', '11U Open'],
    ['025', '2026-05-09', 'May 9, 2026', 's', 's12', 'Lady Hitmen 12U Burke', 2, 'Mother\u2019s Day Challenge', ''],
    ['035', '2026-05-03', 'May 2026', 's', 's11s', 'Lady Hitmen 11U Spurgetis', 1, 'QC May Madness', ''],
    ['036', '2026-05-02', 'May 2026', 'b', 'b10e', '10U Elite', 1, 'Cedar Rapids Reds NIT', ''],
    ['034', '2026-05-01', 'Spring 2026', 'b', 'b13e', '13U Elite', 2, 'JP Sports Show Me the Money', ''],
    ['039', '2026-04-26', 'Apr 2026', 'b', 'b13p', '13U Premier', 1, 'Hitmen Fields Hitfest', 'Playing up in 14U'],
    ['040', '2026-04-26', 'Apr 2026', 's', 's16', 'Lady Hitmen 16U Molloy', 1, 'Battle 4 Belts and Rings', ''],
    ['042', '2026-04-26', 'Apr 24 to 26, 2026', 'b', 'b14e', '14U Elite', 1, 'JP Sports Road to the Pros', '14U AAA champions'],
    ['041', '2026-04-26', 'Apr 25 to 26, 2026', 's', 's12', 'Lady Hitmen 12U Burke', 2, 'Lady Hitmen Classic', ''],
    ['038', '2026-04-26', 'Apr 25 to 26, 2026', 's', 's9', 'Lady Hitmen 9U Ketter', 2, 'Lady Hitmen Classic', 'Playing up in 10U'],
    ['046', '2026-04-19', 'Apr 18 to 19, 2026', 'b', 'b13e', '13U Elite', 1, 'JP Sports 42 Legend Series', 'Bettendorf, IA'],
    ['045', '2026-04-19', 'Apr 2026', 'b', 'b13p', '13U Premier', 2, 'JP Sports 42 Legend USSSA Select Super NIT Chicagoland', 'New Lenox, IL'],
    ['047', '2026-04-19', 'Apr 2026', 'b', 'b12e', '12U Elite', 2, 'CIS Tournament of Champions', 'Des Moines, IA'],
    ['048', '2026-04-19', 'Apr 2026', 'b', 'b10e', '10U Elite', 2, 'Cornshucker Challenge NIT', 'Iowa City, IA'],
    ['049', '2026-04-19', 'Apr 2026', 'b', 'b9e', '9U Elite', 1, 'SEIS King of the Mound', 'Burlington, IA'],
    ['050', '2026-04-19', 'Apr 2026', 's', 's12', 'Lady Hitmen 12U Burke', 1, 'Cornfield Classic', 'Burlington, IA'],
    ['052', '2026-04-19', 'Apr 2026', 's', 's11s', 'Lady Hitmen 11U Spurgetis', 1, 'Spring Fling for Rings', 'Burlington, IA. Playing up in 12U.'],
    ['051', '2026-04-19', 'Apr 2026', 's', 's11c', 'Lady Hitmen 11U Caras', 2, 'Swing Into Spring', 'Geneseo, IL. Playing up in 12U.'],
    ['053', '2026-04-18', 'Apr 2026', 'b', 'b12p', '12U Premier', 2, 'JP Sports Batman Save the City Showdown', ''],
    ['054', '2026-04-12', 'Apr 2026', 'b', 'b10e', '10U Elite', 1, 'Hitmen Fields Pre-Season Showdown', 'Playing up in 12U'],
    ['057', '2026-04-12', 'Apr 2026', 'b', 'b9p', '9U Premier', 1, 'Hitmen Fields Pre-Season Showdown', ''],
    ['065', '2026-04-05', 'Apr 2026', 'b', 'b10e', '10U Elite', 1, 'Hitmen Fields Easter Extravaganza', 'Playing up in 11U'],
    ['067', '2026-04-05', 'Apr 2026', 'b', 'b8e', '8U Elite', 2, 'Hitmen Fields Easter Extravaganza', ''],
    ['066', '2026-04-04', 'Apr 2026', 'b', 'b9e', '9U Elite', 1, 'JP Sports April Fools Indoor Classic', ''],
    ['068', '2026-04-04', 'Apr 2026', 's', 's11s', 'Lady Hitmen 11U Spurgetis', 2, 'JP Sports April Fastpitch Turf Blast', 'Playing up in 12U'],
    ['075', '2026-03-29', 'Mar 2026', 'b', 'b10e', '10U Elite', 1, 'Muskie Mayhem', ''],
    ['076', '2026-03-29', 'Mar 2026', 'b', 'b9e', '9U Elite', 1, 'Muskie Mayhem', ''],
    ['074', '2026-03-28', 'Mar 2026', 'b', 'b11e', '11U Elite', 2, 'JP Sports Indoor Baseball Bash', ''],
    ['077', '2026-03-22', 'Mar 2026', 's', 's11s', 'Lady Hitmen 11U Spurgetis', 2, 'Cornshucker Game On', ''],
    ['079', '2026-02-15', 'Winter 2026', 's', 's18', 'Lady Hitmen 18U Crawford', 1, 'JP Sports Winter Warm Up', ''],
    ['078', '2026-02-10', 'Winter 2026', 's', 's18', 'Lady Hitmen 18U Crawford', 2, 'Perfect Game Stuff the Cupboards', ''],
    ['080', '2026-02-05', 'Winter 2026', 's', 's16', 'Lady Hitmen 16U Molloy', 2, 'JP Sports High School Warmup', ''],
    ['082', '2026-01-20', 'Winter 2026', 's', 's11c', 'Lady Hitmen 11U Caras', 2, 'Snowball Bash', ''],
    ['081', '2025-12-07', 'Dec 5 to 7, 2025', 's', 's16', 'Lady Hitmen 16U Molloy', 1, 'JP Sports Winter Wonderland', 'Bettendorf, IA'],
    ['137', '2025-11-02', 'Nov 2025', 's', '', 'Lady Hitmen 18U Crawford', 1, 'Heartland Halloween Bash', 'High School Open. A 5-0-1 weekend.'],
    ['138', '2025-11-01', 'Nov 2025', 's', '', 'Lady Hitmen 11U Spurgetis', 2, 'Heartland Halloween Bash', 'A 6-1 weekend'],
    ['', '2025-10-20', 'Oct 2025', 's', '', 'Lady Hitmen 14U Lam', 1, 'Pink Bash', ''],
    ['142', '2025-10-05', 'Oct 2025', 's', '', 'Lady Hitmen 11U Spurgetis', 2, 'Drake Dekeyrel Memorial Pink Out', 'Silver bracket, playing up in 12U'],
    ['143', '2025-09-28', 'Fall 2025', 's', '', 'Lady Hitmen 14U Lam', 1, 'Perry Brown Memorial Belt tournament', ''],
    ['144', '2025-09-21', 'Sep 2025', 's', '', 'Lady Hitmen 18U Crawford', 1, 'End of Summer Frenzy', ''],
    ['145', '2025-09-20', 'Sep 2025', 's', '', 'Lady Hitmen 14U Lam', 1, 'Lions Fall Fling', ''],
    ['146', '2025-09-19', 'Sep 2025', 's', '', 'Lady Hitmen 11U Spurgetis', 2, 'End of Summer Frenzy', 'Playing up in 12U Open'],
    ['147', '2025-08-31', 'Sep 2025', 's', '', 'Lady Hitmen \u201914 Spurgetis', 1, 'Welcome to Fall Bash', '12U division'],
    ['173', '2025-05-18', 'May 2025', 'b', '', '7U Elite', 1, 'Hitmen Classic', 'Their first 7U only event'],
    ['167', '2025-05-18', 'May 2025', 'b', '', '10U Elite', 1, 'Hitmen Classic', 'Playing up in 11U'],
    ['169', '2025-05-18', 'May 2025', 'b', '', '9U Elite', 2, 'Hitmen Classic', 'Playing up in 10U'],
    ['162', '2025-05-18', 'May 2025', 'b', '', '12U Select', 2, 'Hitmen Classic', ''],
    ['172', '2025-05-11', 'May 2025', 'b', '', '8U Premier', 1, 'Mother\u2019s Day Buckle Up Challenge', ''],
    ['171', '2025-05-11', 'May 2025', 's', '', 'Lady Hitmen \u201916 (8U)', 1, 'Drake Dekeyrel Mother\u2019s Day Challenge', ''],
    ['170', '2025-05-11', 'May 2025', 'b', '', '9U Elite', 1, 'Swing For A Cure', ''],
    ['168', '2025-05-11', 'May 2025', 'b', '', '9U Premier', 2, 'Mother\u2019s Day Buckle Up Challenge', ''],
    ['163', '2025-05-11', 'May 2025', 'b', '', '12U Select', 2, 'Mother\u2019s Day Buckle Up Challenge', ''],
    ['161', '2025-05-11', 'May 2025', 'b', '', '13U Premier', 2, 'Mother\u2019s Day Buckle Up Challenge', 'Silver bracket'],
    ['166', '2025-05-11', 'May 2025', 's', '', 'Lady Hitmen \u201914 Spurgetis (10U)', 2, 'Drake Dekeyrel Mother\u2019s Day Challenge', ''],
    ['165', '2025-05-10', 'May 2025', 's', '', 'Lady Hitmen \u201914 Spurgetis (10U)', 2, 'Heartland Friendly NIT', ''],
    ['164', '2025-05-10', 'May 2025', 'b', '', '11U Premier', 2, 'Lancer Slugfest', ''],
    ['177', '2025-05-04', 'May 2025', 'b', '', '13U Elite', 1, 'Rumble on the River', ''],
    ['182', '2025-05-04', 'May 2025', 'b', '', '8U Premier and 7U Elite', 1, 'Hitmen Fields Spring Slam', 'An all Hitmen final. 8U Premier won it, 7U Elite finished runner up.'],
    ['181', '2025-05-04', 'May 2025', 's', '', 'Lady Hitmen \u201916 (8U)', 1, 'Kickin\u2019 Up Dirt', ''],
    ['180', '2025-05-04', 'May 2025', 's', '', 'Lady Hitmen \u201914 Spurgetis (10U)', 1, 'First title of the spring season', 'Three championship games in four tournaments'],
    ['176', '2025-05-04', 'May 2025', 'b', '', '13U Premier', 2, 'Hitmen Fields Spring Slam', ''],
    ['178', '2025-05-03', 'May 2025', 'b', '', '12U Premier', 2, 'Under Armour Midwest Turf Ring Shootout', 'AAA/Open'],
    ['179', '2025-05-03', 'May 2025', 'b', '', '12U Elite', 2, 'Cedar Rapids Reds Spring Classic', ''],
    ['188', '2025-04-20', 'Apr 2025', 'b', '', '10U Elite', 1, 'Hitmen Fields Easter Extravaganza', ''],
    ['191', '2025-04-20', 'Apr 2025', 'b', '', '8U Premier', 1, 'Hitmen Fields Easter Extravaganza', ''],
    ['189', '2025-04-20', 'Apr 2025', 's', '', 'Lady Hitmen \u201915 (9U)', 1, 'Hawaiian Spring Swing', 'A perfect weekend'],
    ['187', '2025-04-20', 'Apr 2025', 'b', '', '12U Select', 2, 'Hitmen Fields Easter Extravaganza', ''],
    ['190', '2025-04-20', 'Apr 2025', 'b', '', '9U Premier', 2, 'Hitmen Fields Easter Extravaganza', ''],
    ['193', '2025-04-13', 'Apr 2025', 'b', '', '10U Elite', 1, 'JP Sports King of the Turf', ''],
    ['195', '2025-04-13', 'Apr 2025', 'b', '', '9U Elite', 1, 'Hitmen Fields Pre-Season Showdown', 'Playing up in 10U'],
    ['196', '2025-04-13', 'Apr 2025', 'b', '', '8U Elite', 1, 'Hitmen Fields Pre-Season Showdown', ''],
    ['192', '2025-04-13', 'Apr 2025', 'b', '', '12U Elite', 2, 'JP Sports Indoor Baseball Blast', ''],
    ['194', '2025-04-13', 'Apr 2025', 's', '', 'Lady Hitmen \u201914 Spurgetis (10U)', 2, 'Firebirds Spring Fling', ''],
    ['198', '2025-04-06', 'Apr 2025', 'b', '', '13U Elite', 1, 'Muscatine Season Opener', ''],
    ['202', '2025-04-06', 'Apr 2025', 's', '', 'Lady Hitmen \u201916 (8U)', 1, 'JP Sports April Turf Blast', ''],
    ['197', '2025-04-06', 'Apr 2025', 'b', '', '14U Premier', 2, 'Muscatine Season Opener', ''],
    ['199', '2025-04-05', 'Apr 2025', 'b', '', '12U Elite', 2, 'JP Sports April Fools Indoor Classic', ''],
    ['200', '2025-04-05', 'Apr 2025', 'b', '', '10U Elite', 2, 'JP Sports April Fools Indoor Classic', ''],
    ['201', '2025-04-05', 'Apr 2025', 'b', '', '9U Elite', 2, 'JP Sports April Fools Indoor Classic', '10U division'],
    ['205', '2025-03-30', 'Mar 2025', 'b', '', '10U Premier', 1, 'Hitmen Fields Extra Innings Icebreaker', ''],
    ['203', '2025-03-30', 'Mar 2025', 's', '', 'Lady Hitmen \u201911 (13U)', 1, 'March into Spring', ''],
    ['206', '2025-03-30', 'Mar 2025', 's', '', 'Lady Hitmen \u201914 Caras (10U)', 1, 'March into Spring', ''],
    ['204', '2025-03-30', 'Mar 2025', 'b', '', '12U Select', 2, 'Hitmen Fields Extra Innings Icebreaker', 'Their first tournament as Hitmen'],
    ['207', '2025-03-30', 'Mar 2025', 'b', '', '9U Premier', 2, 'Hitmen Fields Extra Innings Icebreaker', ''],
    ['208', '2025-03-23', 'Mar 2025', 'b', '', '8U Elite', 2, 'SEIS March Madness', ''],
    ['211', '2025-03-16', 'Mar 2025', 'b', '', '9U Elite', 2, 'JP Sports Shamrock Slugfest', '']
  ];
  var tdims = {"000":[1000,636],"004":[1000,785],"005":[1000,652],"008":[1000,836],"009":[1000,692],"011":[632,508],"012":[927,664],"013":[923,770],"014":[983,709],"015":[1000,756],"016":[1000,814],"017":[1000,604],"018":[747,510],"019":[960,720],"020":[1000,678],"021":[1000,740],"022":[1000,574],"023":[1000,672],"024":[1000,750],"025":[903,455],"026":[1000,906],"027":[1000,381],"029":[1000,750],"030":[1000,750],"031":[750,1000],"034":[717,1000],"035":[1000,703],"036":[1000,739],"038":[1000,660],"039":[1000,647],"040":[1000,685],"041":[1000,461],"042":[1000,1000],"045":[953,746],"046":[896,572],"047":[1000,606],"048":[1000,640],"049":[1000,774],"050":[760,757],"051":[1000,742],"052":[931,706],"053":[1000,590],"054":[1000,597],"057":[1000,753],"065":[1000,786],"066":[1000,792],"067":[1000,549],"068":[975,796],"074":[1000,553],"075":[1000,750],"076":[894,1000],"077":[960,778],"078":[1000,467],"079":[1000,741],"080":[877,595],"081":[1000,782],"082":[1000,742],"137":[1000,562],"138":[1000,855],"142":[1000,953],"143":[1000,749],"144":[1000,641],"145":[1000,637],"146":[1000,778],"147":[1000,670],"154":[1000,750],"161":[1000,818],"162":[1000,593],"163":[1000,540],"164":[1000,466],"165":[1000,735],"166":[960,803],"167":[1000,372],"168":[1000,801],"169":[1000,750],"170":[1000,581],"171":[960,720],"172":[1000,513],"173":[1000,569],"176":[1000,755],"177":[1000,431],"178":[1000,637],"179":[1000,750],"180":[1000,732],"181":[1000,749],"182":[1000,478],"187":[1000,547],"188":[1000,667],"189":[1000,850],"190":[1000,826],"191":[1000,603],"192":[850,557],"193":[1000,588],"194":[1000,739],"195":[1000,774],"196":[1000,740],"197":[1000,750],"198":[1000,605],"199":[720,527],"200":[1000,360],"201":[1000,841],"202":[1000,848],"203":[1000,649],"204":[1000,649],"205":[984,1000],"206":[1000,702],"207":[888,730],"208":[1000,771],"211":[1000,694],"p3":[1000,686],"p4":[827,723]};

  /* 2027 tournaments at Hitmen Fields at Epperly Park: from the 2027 schedule on hitmensportscomplex.com */
  var tourneys = [
    ['2027-03-20', 'Mar 20 to 21', 'Round Robin'], ['2027-03-26', 'Mar 26 to 27', 'Easter Extravaganza', 'No games on Easter'], ['2027-04-03', 'Apr 3 to 4', 'Extra Innings Icebreaker'],
    ['2027-04-09', 'Apr 9 to 11', 'Pre-Season Showdown'], ['2027-04-16', 'Apr 16 to 18', 'Spring Swing Showout'], ['2027-04-23', 'Apr 23 to 25', 'Hitmen Fields Hitfest'],
    ['2027-04-30', 'Apr 30 to May 2', 'Spring Slam'], ['2027-05-07', 'May 7 to 9', 'Mother\u2019s Day Buckle Up Challenge'], ['2027-05-14', 'May 14 to 16', 'Hitmen Classic'],
    ['2027-05-21', 'May 21 to 23', 'Swing Into Summer'], ['2027-05-28', 'May 28 to 30', 'Memorial Day Classic', 'No games on Memorial Day'], ['2027-06-04', 'Jun 4 to 6', 'Hometown Heroes Classic'],
    ['2027-06-12', 'Jun 12 to 13', 'Single A Showdown'], ['2027-06-18', 'Jun 18 to 20', 'AJ Jones Father\u2019s Day Showstopper'], ['2027-06-26', 'Jun 26 to 27', 'Brian P. Rangel Memorial Coach Pitch Classic', 'The first and longest running coach pitch tournament in the Quad Cities'],
    ['2027-07-02', 'Jul 2 to 3', 'Red, White, and Blue Baseball Bash', 'No games on July 4th'], ['2027-07-09', 'Jul 9 to 11', 'Summer Close Out Classic'], ['2027-07-17', 'Jul 17 to 18', 'Wood Bat Bash and Coach Pitch Cup']
  ];
  var tourneyPerks = ['Most tournaments are sanctioned by USSSA', 'Two certified umpires every game', 'Divisions for all levels of play', 'Register by January 1, 2027 and save $50', 'Two tournaments: $50 off. Three tournaments: $75 off.', 'Schedules out no later than Tuesday evening of tournament week'];
  var tourneyFaq = [
    ['Do you post a Look Who\u2019s Coming list?', 'Yes. It is posted in the tournament details under each tournament and updated weekly.'],
    ['Are metal cleats allowed at 13U and 14U?', 'Yes, metal cleats are allowed. They are not allowed on any portable mounds.'],
    ['Do you charge admission?', 'Yes, admission is charged at most tournaments. Rates are posted in the rules document under Complex rules.'],
    ['Are coolers allowed?', 'Coolers are not allowed inside the complex. Managers may bring a stand up jug that stays in the dugout, and players may bring personal water jugs. Concession sales help put money back into the park.'],
    ['Why USSSA?', 'We believe it is important to have a national governing body behind our tournaments. Playing USSSA tournaments at the Hitmen Fields can also qualify you for State or National tournaments.']
  ];
  var hotels = [['Hilton Garden Inn', '959 Middle Road, Bettendorf, IA 52722', '12 miles to the complex'], ['Holiday Inn Express', '2100 69th Avenue, Moline, IL 61265', '6 miles to the complex'], ['Hyatt Place', '111 Bend Blvd, East Moline, IL 61244', '12 miles to the complex']];

  var places = [
    { id: 'fc', name: 'Fielder\u2019s Choice Indoor Sports', kind: 'Indoor training facility', addr: ['801 1st Street East', 'Milan, IL 61264'], img: 'img/fac/fc-wide.webp',
      text: 'The academy\u2019s own indoor baseball and softball facility, used year round. Turf, batting cages, pitching mounds and the first HitTrax in the Quad Cities.' },
    { id: 'fields', name: 'Hitmen Fields at Epperly Park', kind: 'Tournament complex', addr: ['1715 78th Avenue West', 'Rock Island, IL 61201'], img: 'img/fac/dugout.webp',
      text: 'Home of the Hitmen tournament season. Eighteen tournaments are on the 2027 schedule, from the Round Robin in March to the Wood Bat Bash in July.' },
    { id: 'rangel', name: 'Rangel Field of Dreams', kind: 'Home field', addr: ['Corner of Knoxville Rd and 92nd Ave', 'Rock Island-Milan Parkway', 'Milan, IL 61264'], img: 'img/fac/field-bw.webp',
      text: 'The home field, listed by the club as Rangel Field of Dreams. Players, coaches and families open it every March with a Spring Clean-Up day.' }
  ];

  /* Training. Real: All-In Training times (club flyer, Dec 7, 2026), last winter\u2019s clinic list and holiday camp (club flyer, Dec 2025), instructor names (qcfielderschoice.com). Prices are not posted anywhere, so every price is a sample. */
  var ait = [['7U, 8U, 9U', 'Tuesday', '5:00 to 6:30'], ['10U to 14U (open hitting and fielding)', 'Tuesday', '6:30 to 8:00'], ['10U, 11U, 12U', 'Sunday', '5:00 to 6:30'], ['13U and 14U', 'Sunday', '6:30 to 8:00']];
  var ages = ['7U to 9U', '10U', '11U to 12U', '13U to 14U'];
  var sessions = [
    { id: 'c1', t: 'Catching clinic', who: 'Tyson Blaser', day: 'Sun, Jan 10', time: ['4:00 to 5:30', '4:00 to 5:30', '5:30 to 7:00', '5:30 to 7:00'], price: 40 },
    { id: 'c2', t: 'Infield and outfield clinic', who: 'Brody Harding and Noah Wethington', day: 'Sun, Jan 24', time: ['4:00 to 5:30', '4:00 to 5:30', '5:30 to 7:00', '5:30 to 7:00'], price: 40 },
    { id: 'c3', t: 'Pitching clinic', who: 'Adrian Reese and Ryan Lorber', day: 'Sun, Feb 7', time: ['4:00 to 5:30', '4:00 to 5:30', '5:30 to 7:00', '5:30 to 7:00'], price: 40 },
    { id: 'c4', t: 'Baserunning and situational hitting', who: 'Noah Wethington and Brody Harding', day: 'Sun, Feb 21', time: ['4:00 to 5:30', '4:00 to 5:30', '5:30 to 7:00', '5:30 to 7:00'], price: 40 },
    { id: 'c5', t: 'Holiday camp', who: 'Academy staff', day: 'Thu, Dec 31', time: ['10:00 to 11:30', '12:00 to 1:30', '12:00 to 1:30', '12:00 to 1:30'], price: 0 },
    { id: 'c6', t: 'Private lesson, 30 minutes', who: 'Pick hitting, pitching, catching or fielding', day: 'By appointment', time: ['', '', '', ''], price: 45 },
    { id: 'c7', t: 'HitTrax hitting session, 30 minutes', who: 'Fielder\u2019s Choice', day: 'By appointment', time: ['', '', '', ''], price: 30 }
  ];
  var instructors = [
    { n: 'Jordan Rangel', img: '' }, { n: 'Tyson Blaser', img: 'img/staff/blaser.webp', note: 'Hitmen alum. Signed with the New York Yankees in 2011.' }, { n: 'Justin Hauer', img: 'img/staff/hauer.webp' },
    { n: 'Connor Gunneman', img: 'img/staff/gunneman.webp' }, { n: 'Riley Strandgard', img: 'img/staff/strandgard.webp' }, { n: 'Mikey Wieland', img: '' }, { n: 'Noah Wethington', img: 'img/staff/wethington.webp' }, { n: 'Manny Barrios', img: '' }
  ];
  var rentals = [['Cage rental', 'Single or double cages. Pitching machine available.'], ['HitTrax rental', 'Game style at bats with ball flight and exit speed.'], ['Team rental', 'Turf time for a full team practice.']];

  var board = {
    exec: [['Director', 'Patrick Rangel'], ['Director', 'Allen Jones'], ['Director', 'Jordan Rangel'], ['Director', 'Caleb Rangel'], ['Director', 'Dave Vanderginst'], ['Treasurer', 'Shannon Harding']],
    bb: [['Director of Baseball Operations', 'Patrick Rangel'], ['Assistant Director of Baseball Operations', 'Jordan Rangel'], ['Director of Baseball Development', 'Jordan Rangel'], ['Director of Baseball Finances', 'Shannon Harding'], ['Assistant Director of Baseball Finances', 'Amy DeMarlie'], ['Uniform and Apparel Coordinator', 'Shannon Harding']],
    sb: [['Director of Softball Operations', 'Jordan Rangel'], ['Director of Softball Finances', 'Shannon Harding'], ['Uniform and Apparel Coordinator', 'Shannon Harding']],
    complex: [['Tournament Director, Hitmen Fields', 'Jordan Rangel'], ['Maintenance Director', 'Grant Jasper'], ['Concessions Manager', 'Alyssa Jasper']]
  };

  var pros = [
    { n: 'Cody Sedlock', img: 'img/alumni/sedlock.webp', l1: '2016 Baltimore Orioles', l2: '1st round, 27th pick', col: 'University of Illinois' },
    { n: 'Cody Adams', img: 'img/alumni/adams.webp', l1: '2008 Milwaukee Brewers', l2: '2nd round, 62nd pick', col: 'Southern Illinois University' },
    { n: 'Jake Scudder', img: 'img/alumni/scudder.webp', l1: '2017 Washington Nationals', l2: '15th round, 463rd pick', col: 'Kansas State University' },
    { n: 'Seth Clausen', img: '', l1: '2025 Colorado Rockies', l2: '16th round, 467th pick', col: 'University of Minnesota' },
    { n: 'Willie Argo', img: 'img/alumni/argo.webp', l1: '2008 Tampa Bay Rays', l2: '22nd round', col: 'University of Illinois' },
    { n: 'Tyson Blaser', img: 'img/alumni/blaser.webp', l1: '2011 New York Yankees', l2: 'Free agent signing', col: 'University of Iowa' },
    { n: 'TJ Sikkema', img: 'img/alumni/sikkema.webp', l1: '2026 Boston Red Sox organization', l2: 'Signed January 2026', col: '' }
  ];
  var commitsBB = [['Trenton Wallace', 'University of Iowa', '2017'], ['Nick Droboshevich', 'Northern Illinois University', '2017'], ['Brant Vanaman', 'Kent State University', '2017'], ['Ben Beutel', 'Bowling Green State University', '2017'], ['Kam Arons', 'North Iowa Area CC', '2017'], ['Nick Acri', 'Black Hawk College', '2017'], ['Tavien Gillette', 'Des Moines Area CC', '2017'], ['Kal Youngquist', 'Kirkwood CC', '2017']];
  var commitsSB = [
    ['Kendall Crawford', 'Black Hawk College', '2026'],
    ['Gracie Jevyak', 'Indian Hills Community College', '2020'], ['Reagan Emerick', 'Marshalltown Community College', '2020'], ['Maggie Harrison', 'Marshalltown Community College', '2020'], ['Christin Hartman', 'Grinnell College', '2020'],
    ['Erin Puck', 'Cornell College', '2019'], ['Addison Riley', 'Mount Mary University', '2019'], ['Bailee Highbarger', 'Quincy University', '2019'], ['Aubrie Dodd', 'Quincy University', '2019'], ['Symone Willey', 'Black Hawk College', '2019'], ['Emma Spurgetis', 'Millikin University', '2019'], ['Megan Dunsworth', 'Sauk Valley Community College', '2019'], ['Bell Leubkin', 'Black Hills State University', '2019'], ['McKenzie Murphey', 'Trinity Christian College', '2019'], ['Destiny Vanhecke', 'Central College', '2019'], ['Lena Newman', 'Marshalltown Community College', '2019'], ['Emily Gist', 'Wheaton College', '2019'],
    ['Alexandra Schmidt', 'Loras College', '2018'], ['Sara Bisland', 'Sauk Valley Community College', '2018'], ['Rebecca Barnett', 'Drake University', '2018'], ['Grace Preston', 'Culver-Stockton College', '2018'], ['McKenna Rommel', 'Sauk Valley Community College', '2018'], ['Claire Oetting', 'Simpson College', '2018'],
    ['Brittany Fisher', 'Black Hawk College', '2017'], ['Hannah McIntire', 'Southeastern Community College', '2017'],
    ['Ruthie Neff', 'Sauk Valley Community College', '2016'], ['Gabriel Garza', 'Sauk Valley Community College', '2016'], ['Mackenzie Garza', 'Sauk Valley Community College', '2016'], ['Brooke Pyle', 'Sauk Valley Community College', '2016'], ['Caylla Townsley', 'Black Hawk College', '2016'], ['Cheyanne Bergert', 'Indian Hills Community College', '2016'],
    ['Ashley Fisher', 'Black Hawk College', '2015'], ['Maddy Matthys', 'Southeastern Community College', '2015']
  ];

  var news = [
    { d: 'Dec 12, 2026', t: '9U Premier finishes runner up at the Perfect Pitch Machine Mash', img: 'img/t/000.webp', p: 'Congrats to our 9U Premier squad as they finished Runner-Up in the JP Sports Perfect Pitch Machine Mash tournament. Great job fellas and keep up that grind throughout the winter.' },
    { d: 'Dec 7, 2026', t: 'All-In Training is one week in', img: 'img/fac/ait-2.webp', flyer: 'img/fac/flyer-ait.webp', p: 'We are one week in for our baseball academy\u2019s All-In Training and excited to see all our players getting after it at Fielder\u2019s Choice Indoor Sports. Awesome opportunities to get meaningful reps and to grow and develop this winter.', link: ['training.html', 'Training times and sign up'] },
    { d: 'Nov 3, 2026', t: 'Lady Hitmen 12U Kranz win the Heartland Halloween Bash', img: 'img/t/p4.webp', p: 'The 12U Kranz ladies capped off their fall season with another championship game appearance and brought home the title. We cannot wait to see them back in the spring and summer.' },
    { d: 'Nov 3, 2026', t: '13U Elite runner up at the Halloween Bash', img: 'img/t/p3.webp', p: 'Shout out to our 13U Elite boys who finished runner up in the Halloween Bash. These young men worked hard throughout the fall season and have a huge spring and summer in store.' },
    { d: 'Oct 13, 2026', t: '13U Elite are CIS Hitfest champions', img: 'img/t/005.webp', p: 'Our 13U Elite made the fall trip to Des Moines and came home CIS Hitfest champions.' },
    { d: 'Sep 25, 2026', t: 'The Brian P. Rangel Memorial Golf Outing is back', img: '', p: 'After a six year hiatus, the annual Brian P. Rangel Memorial Golf Outing returned on Saturday, October 3 at Byron Hills Golf Course, with a catered lunch, hole prizes, raffle baskets and a 50/50.' },
    { d: 'Jul 8, 2026', t: '8U Elite are Illinois state runner up', img: 'img/t/014.webp', p: 'When the competition was at its toughest, these young ballplayers rose to the challenge. State runner up is an incredible accomplishment.' },
    { d: 'Jul 8, 2026', t: 'First tournament for the 5/6U group', img: 'img/t/015.webp', p: 'No medals. No trophies. Just something even more important: their very first tournament, at the Brian P. Rangel Memorial Coach Pitch Classic.' },
    { d: 'Mar 14, 2026', t: 'Spring Clean-Up day opens the diamonds', img: 'img/fac/dugout.webp', p: 'Thank you to all who braved the frigid temps at the Complex and Rangel Field for our Spring Clean-Up day. The work put in officially opens all our diamonds for practice, game and tournament play.' },
    { d: 'Jan 6, 2026', t: 'TJ Sikkema signs with the Red Sox organization', img: '', p: 'Congrats to former Hitmen TJ Sikkema on signing with the Boston Red Sox organization.', link: ['alumni.html', 'Hitmen in pro ball'] },
    { d: 'Jul 14, 2025', t: 'Seth Clausen drafted by the Colorado Rockies', img: '', p: 'With the 467th pick in the 16th round of the 2025 Major League Baseball draft, the Colorado Rockies selected former Hitmen and Minnesota Golden Gopher Seth Clausen. Seth came over to the Hitmen Academy at the age of 14 and quickly made his mark.', link: ['alumni.html', 'Hitmen in pro ball'] }
  ];

  var archive = [{"src":"img/arc/a00.webp","cap":"11U Premier Gold Ring National Champs","w":750,"h":478},{"src":"img/arc/a01.webp","cap":"12U Premier Global State Champs","w":960,"h":720},{"src":"img/arc/a02.webp","cap":"13U Premier USSSA AA Iowa State Champs","w":720,"h":534},{"src":"img/arc/a03.webp","cap":"10U Elite Black and Gold World Series Champs","w":960,"h":720},{"src":"img/arc/a04.webp","cap":"11U Elite USSSA Major Iowa State Runner Up","w":960,"h":720},{"src":"img/arc/a05.webp","cap":"12U Elite CR Reds NIT Champs","w":960,"h":719},{"src":"img/arc/a06.webp","cap":"10U Elite Play The Turf Champions","w":938,"h":647},{"src":"img/arc/a07.webp","cap":"11U Elite 2017 Preseason Showdown Champions","w":960,"h":720},{"src":"img/arc/a08.webp","cap":"11U Elite 2017 Eastern Iowa Shootout Champions","w":960,"h":720},{"src":"img/arc/a09.webp","cap":"14U Premier","w":960,"h":720},{"src":"img/arc/a10.webp","cap":"8U Premier, 2nd place, Iowa City","w":960,"h":624},{"src":"img/arc/a11.webp","cap":"9U Elite Monster of the Midway Champs","w":960,"h":729},{"src":"img/arc/a12.webp","cap":"14U Elite 2015 Spring Fever NIT Champions","w":853,"h":640},{"src":"img/arc/a13.webp","cap":"12U Blue Champs","w":960,"h":720},{"src":"img/arc/a14.webp","cap":"8U Elite, BPR Coach Pitch, 2nd place","w":960,"h":720},{"src":"img/arc/a15.webp","cap":"12U Premier Make a Wish Memorial Day Champs","w":807,"h":676}];
  var facPhotos = [['img/fac/fc-wide.webp', 'Fielder\u2019s Choice Indoor Sports, Milan'], ['img/fac/fc-cages.webp', 'Batting cages at Fielder\u2019s Choice'], ['img/fac/fc-turf.webp', 'Winter work on the turf'], ['img/fac/fc-hittrax.webp', 'HitTrax'], ['img/fac/fc-mounds.webp', 'Pitching mounds'], ['img/fac/camp-2.webp', 'Holiday camp'], ['img/fac/camp-3.webp', 'Holiday camp, under the title banners'], ['img/fac/ait-1.webp', 'All-In Training'], ['img/fac/ait-2.webp', 'All-In Training'], ['img/fac/ait-3.webp', 'All-In Training'], ['img/fac/dugout.webp', 'Hitmen Fields at Epperly Park'], ['img/fac/field-bw.webp', 'Rangel Field'], ['img/fac/banks.webp', '11U Elite scrimmage at Banks Field, 2017'], ['img/fac/awards.webp', 'Academy award winners']];

  var sponsorsText = 'The Quad City Hitmen Baseball and Softball Academy (non-profit organization) is seeking sponsors to financially support our players. As a financial sponsor, your contribution will assist with our families\u2019 player fees and travel expenses. Player fees are used to purchase uniforms, league fees, umpires, field maintenance, insurance, and tournament fees, just to name a few items. More importantly, they assist in furthering the dreams of our Quad City youth.';
  var love = ['January: King\u2019s Harvest Homeless Shelter in Davenport, handing out clothing, personal products, blankets and dishes.', 'February: Valentine\u2019s cards for seniors.', 'November: the 12U Lady Hitmen Jasper girls bagged gifts for Toys for Tots.', 'December: Festival of Trees.'];

  return { club: club, facts: facts, pillars: pillars, titles: titles, honors: honors, teams: teams, results: results, tdims: tdims, tourneys: tourneys, tourneyPerks: tourneyPerks, tourneyFaq: tourneyFaq, hotels: hotels, places: places, ait: ait, ages: ages, sessions: sessions, instructors: instructors, rentals: rentals, board: board, pros: pros, commitsBB: commitsBB, commitsSB: commitsSB, news: news, archive: archive, facPhotos: facPhotos, sponsorsText: sponsorsText, love: love };
})();
