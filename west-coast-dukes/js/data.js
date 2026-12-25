/* West Coast Dukes sample site. Everything here was read on Dec 24, 2026 from the page named beside it. */
window.DUKES = {
  // westcoastdukes.com/contact/ prints this name, phone and email
  lead: { name: 'Jim Jensen', role: 'Head coach', phone: '951-757-1444', email: 'jim@wcdukes.org' },
  // building number 39423 is on the club's own flyers and on the wall in its 2024 team photo.
  // (westcoastdukes.com/facilities/ prints 44419, which does not match.)
  park: { name: 'Rosetta Canyon Sports Park', street: '39423 Ardenwood Way', city: 'Lake Elsinore, CA 92532' },
  social: {
    ig: 'https://www.instagram.com/lady_dukes_inland_empire/',
    fb: 'https://www.facebook.com/strikeforcejensen/',
    x: 'https://twitter.com/sfjensen2007',
    sr: 'https://sportsrecruits.com/organization/westcoastdukessoftball'
  },
  // westcoastdukes.com home page counter, after it finishes counting
  counted: 137,

  /* Ten teams, exactly the ten in the Teams menu on westcoastdukes.com.
     Coaches: club team pages (12U Meeker, 12U Spottsville, 12U and 14U Wilson, 16U Jensen) and the
     club's SportsRecruits team pages (18U Adams, 16U Hodgkinson, 16U Jensen).
     Phones and emails only where the club prints them on that team's page. */
  teams: [
    { id: '12u-meeker', age: 12, name: 'Meeker', art: 'poppy', coaches: [['Keith Meeker', 'Head coach', 'keith-meeker']], phone: '951-901-9347', email: 'wcdukesmeeker@gmail.com',
      // westcoastdukes.com/wcd-12u-meeker/ (names shortened here: 14U and under is first name and last initial)
      roster: [
      {"n": "Andreah V.", "no": "55", "yr": 2032, "b": "R", "t": "R", "pitch": ["Fastball", "Changeup"]},
      {"n": "Aveyah D.", "no": "3", "yr": 2031, "b": "R", "t": "R"},
      {"n": "Blakely B.", "no": "4", "yr": 2032, "b": "L", "t": "R", "slap": 1, "pitch": ["Fastball", "Changeup", "Two seam"]},
      {"n": "Harper C.", "no": "7", "yr": 2032, "b": "R", "t": "R", "pitch": ["Fastball", "Changeup"]},
      {"n": "Heidy R.", "no": "13", "yr": 2032, "b": "R", "t": "R"},
      {"n": "Emma J.", "no": "50", "yr": 2031, "b": "R", "t": "R"},
      {"n": "Julia T.", "no": "10", "yr": 2032, "b": "R", "t": "R"},
      {"n": "Kenzie V.", "no": "27", "yr": 2032, "b": "L", "t": "L", "pitch": ["Fastball", "Changeup", "Bullet"]},
      {"n": "Lauren C.", "no": "11", "yr": 2031, "b": "R", "t": "R", "pitch": ["Fastball", "Changeup"]},
      {"n": "Layla M.", "no": "12", "yr": 2032, "b": "R", "t": "R"},
      {"n": "Rylie H.", "no": "17", "yr": 2032, "b": "R", "t": "R"},
      {"n": "Santana W.", "no": "2", "yr": 2032, "b": "R", "t": "R"},
      {"n": "Scarlett H.", "no": "23", "yr": 2031, "b": "R", "t": "R"}
    ] },
    { id: '12u-spottsville', age: 12, name: 'Spottsville', art: 'palm', coaches: [['Brian Spottsville', 'Head coach', 'brian-spottsville']], phone: '714-757-7328', email: 'wcdukesspottsville@gmail.com',
      photo: ['12u-spottsville-2025.webp', 649, 504, '12U Spottsville with their medals, summer 2025.'],
      // westcoastdukes.com/wcd-12u-spottsville/
      roster: [
      {"n": "Samara S.", "no": "17", "yr": 2031, "b": "L", "t": "R", "p1": "Shortstop, second base", "p2": "Outfield"},
      {"n": "Avah D.", "no": "6", "yr": 2030, "b": "L", "t": "L", "slap": 1, "p1": "Pitcher", "p2": "Outfield"},
      {"n": "Noelle V.", "no": "44", "yr": 2031, "b": "R", "t": "R", "p1": "Outfield", "p2": "Utility"},
      {"n": "Abrina M.", "no": "11", "yr": 2031, "b": "R", "t": "R", "p1": "Shortstop", "p2": "Utility, outfield"},
      {"n": "Ari G.", "no": "1", "yr": 2031, "b": "L", "t": "R", "p1": "Infield", "p2": "Outfield"},
      {"n": "Cayden B.", "no": "13", "yr": 2032, "b": "R", "t": "R", "p1": "Catcher", "p2": "Utility"},
      {"n": "Emily W.", "no": "4", "yr": 2031, "b": "L", "t": "R", "p1": "Catcher", "p2": "Utility"},
      {"n": "Jayla V.", "no": "22", "yr": 2031, "b": "R", "t": "R", "p1": "Infield", "p2": "Outfield"},
      {"n": "Liv S.", "no": "5", "yr": 2032, "b": "R", "t": "R", "p1": "Pitcher", "p2": "Outfield"},
      {"n": "Makenzie H.", "no": "14", "yr": 2031, "b": "R", "t": "R", "p1": "Pitcher", "p2": "Outfield"},
      {"n": "Sophia S.", "no": "24", "yr": 2031, "b": "R", "t": "R", "p1": "Third base", "p2": "Outfield"},
      {"n": "Zoey M.", "no": "23", "yr": 2032, "b": "R", "t": "R", "p1": "First base", "p2": "Outfield"}
    ] },
    { id: '12u-wilson', age: 12, name: 'Wilson', art: 'sail', coaches: [['Steve Wilson', 'Head coach']], phone: '619-890-4971', email: 'wcdukeswilson@gmail.com' },
    { id: '14u-vuki', age: 14, name: 'Vuki', art: 'bats', coaches: [] },
    { id: '14u-wilson', age: 14, name: 'Wilson', art: 'field', coaches: [['Steve Wilson', 'Head coach']], phone: '619-890-4971', email: 'wcdukeswilson@gmail.com' },
    // Facebook page, Dec 17, 2025: MV Westmoreland 2030, a 14U team, Rosetta Canyon, strength training in Murrieta
    { id: '14u-westmoreland', age: 14, name: 'Westmoreland', art: 'pennant', coaches: [], note: 'Practices at Rosetta Canyon, with strength training every week in Murrieta.' },
    // sportsrecruits.com/organization/westcoastdukessoftball/west_coast_dukes_16_u_hodgkinson
    { id: '16u-hodgkinson', age: 16, name: 'Hodgkinson', art: 'plate', coaches: [['Kristi Hodgkinson', 'Head coach'], ['Juan "Carlos" Conde', 'Coach']],
      roster: [
      { n: 'Katie Quintana', no: '9', yr: 2029, pos: ['P', '2B', 'SS', 'OF'] },
      { n: 'Hailey Hassani', no: '29', yr: 2029, pos: ['P', 'OF'] },
      { n: 'Zoe Ramos', no: '23', yr: 2029, pos: ['P', '1B'] },
      { n: 'Jaylyn Sesma', no: '13', yr: 2029, pos: ['SS', 'P', '1B'] },
      { n: 'Isabella Huante', no: '17', yr: 2029, pos: ['C', 'OF'] },
      { n: 'Amaya Martin-Veliz', no: '38', yr: 2029, pos: ['C', '3B', 'UTL'] },
      { n: 'Evelyn Hulse', no: '6', yr: 2029, pos: ['SS', '2B', 'OF'] },
      { n: 'Alexa Ramos', no: '15', yr: 2029, pos: ['3B', 'SS', 'OF'] },
      { n: 'Elizabella Andrade', no: '71', yr: 2029, pos: ['1B', '3B'] },
      { n: 'Caralina Story', no: '78', yr: 2029, pos: ['1B', '3B'] },
      { n: 'Desilee Flores', no: '24', yr: 2029, pos: ['OF', 'C', '2B'] },
      { n: 'Aniyah Tarin', yr: 2029, pos: [] }
    ] },
    { id: '16u-adams', age: 16, name: 'Adams', art: 'hawk', coaches: [] },
    // westcoastdukes.com 16U Jensen page (roster, photos, coaches). Kevin Olsen is Assistant Coach there and Head Coach on the club's
    // SportsRecruits page, so he is shown as Coach. Kasey Bow is spelled that way on SportsRecruits (the club page prints Vow). Facebook, Aug 2026: workouts Tue and Thu 6 to 9 pm
    { id: '16u-jensen', age: 16, name: 'Jensen', art: 'crown', coaches: [['Jim Jensen', 'Head coach'], ['Kevin Olsen', 'Coach'], ['Gellie Jensen', 'Assistant coach'], ['Dave Halper', 'Assistant coach']], phone: '951-757-1444', email: 'jim@wcdukes.org',
      note: 'Works out Tuesdays and Thursdays, 6 to 9 pm, at Rosetta Canyon. Last posted August 2026.',
      photos: true,
      roster: [
      {"n": "Gianna Cazessus", "no": "7", "yr": 2029, "b": "R", "t": "R", "p1": "Second base", "p2": "Shortstop"},
      {"n": "Gabriella Silvas", "no": "3", "yr": 2028, "b": "R", "t": "R", "p1": "Shortstop", "p2": "Middle infield"},
      {"n": "Isabelle Sena", "no": "6", "yr": 2028, "b": "R", "t": "R", "p1": "Pitcher", "p2": "Outfield", "pitch": ["Fastball", "Changeup", "Rise", "Drop"]},
      {"n": "Dora Morales", "no": "72", "yr": 2029, "b": "R", "t": "R", "p1": "Catcher", "p2": "Outfield"},
      {"n": "Claire Bonestroo", "no": "14", "yr": 2028, "b": "R", "t": "R", "p1": "First base", "p2": "Second base"},
      {"n": "Kadie Urban", "no": "17", "yr": 2028, "b": "R", "t": "R", "p1": "First base", "p2": "Pitcher", "pitch": ["Fastball", "Change out", "Changeup", "Screwball", "Curveball", "Rise"]},
      {"n": "Sam Halper", "no": "48", "yr": 2029, "b": "L", "t": "R", "p1": "Right field", "p2": "First base"},
      {"n": "Kassidy Glade", "no": "4", "yr": 2028, "b": "R", "t": "R", "p1": "Second base", "p2": "Shortstop"},
      {"n": "Brooklyn McWaters", "no": "55", "yr": 2028, "b": "R", "t": "R", "p1": "Pitcher", "p2": "First base", "pitch": ["Fastball", "Change out", "Changeup", "Screwball", "Curveball", "Rise", "Drop"]},
      {"n": "Samantha Deel", "no": "16", "yr": 2028, "b": "R", "t": "R", "p1": "Outfield", "p2": "First base"},
      {"n": "Kasey Bow", "no": "50", "yr": 2028, "b": "L", "slap": 1, "t": "R", "p1": "Center field", "p2": "Second base"},
      {"n": "Liliana De Santiago", "no": "5", "yr": 2029, "b": "L", "slap": 1, "t": "L", "p1": "Outfield", "p2": "First base"},
      {"n": "Laney Olsen", "no": "11", "yr": 2028, "b": "L", "t": "R", "p1": "Third base", "p2": "First base"},
      {"n": "Cassidy Peterson", "no": "1", "yr": 2029, "b": "R", "t": "R", "p1": "Catcher", "p2": "Outfield"},
      {"n": "Alana Gonzalez", "no": "2", "yr": 2028, "b": "L", "t": "R", "p1": "Catcher", "p2": "Third base"}
    ] },
    // sportsrecruits.com/organization/westcoastdukessoftball/west_coast_dukes_18u_adams
    { id: '18u-adams', age: 18, name: 'Adams', art: 'lights', coaches: [['Brian Adams', 'Head coach'], ['Danielle Adams', 'Team admin']],
      roster: [
      { n: 'Sophia Navarrette', no: '12', yr: 2027, pos: ['C', 'UTL'], commit: 'Post University' },
      { n: 'Madison Clark', no: '22', yr: 2027, pos: ['1B', 'OF'] },
      { n: 'Samantha Ketchel', yr: 2027, pos: ['3B', 'P'] },
      { n: 'Madison Smith', yr: 2027, pos: ['2B', '3B', 'OF', 'UTL'] },
      { n: 'Kendahl Stiglbauer', yr: 2027, pos: ['2B', 'UTL', 'OF'] },
      { n: 'Jordan Cardona', no: '2', yr: 2028, pos: ['P', 'SS'] },
      { n: 'Quinn Gonzalez', no: '9', yr: 2028, pos: ['P', 'OF'] },
      { n: 'Savannah Valle', no: '00', yr: 2028, pos: ['1B', 'P'] },
      { n: 'Delilah Lopez', no: '44', yr: 2028, pos: ['C', '3B'] },
      { n: 'Riley Traylor', yr: 2028, pos: ['C', '1B', '3B'] },
      { n: 'Paige Linehan', no: '7', yr: 2028, pos: ['OF', 'SS', 'UTL'] },
      { n: 'Bella Parker', no: '11', yr: 2028, pos: ['2B', 'SS', 'OF'] },
      { n: 'Lauren Moore', no: '26', yr: 2028, pos: ['OF', '1B'] },
      { n: 'Kalli DeSteuben', yr: 2029, pos: ['P', '1B', '2B', '3B', 'OF'] },
      { n: 'Brianna Braden', yr: 2029, pos: ['C', '2B', 'SS'] },
      { n: 'Kaydence Edwards', no: '3', yr: 2029, pos: ['OF', 'SS', '2B'] },
      { n: 'Olivia Arens', yr: 2029, pos: ['1B', 'INF'] },
      { n: 'Leah Bernice', yr: 2029, pos: [] }
    ] }
  ],

  // sportsrecruits.com/organization/westcoastdukessoftball, Staff
  recruiters: [['David Gaffney', 'Organization recruiter'], ['Fernando Ornelas', 'Organizational recruiter'], ['Steve Wilson', 'Organization recruiter, 12U and 14U head coach']],

  /* [class, name, college, state, division]
     2026 and 2027: sportsrecruits.com/committed/westcoastdukessoftball (text on the page)
     2009 to 2020: westcoastdukes.com/commitments/ (names and colleges as printed; states added by us.
     Malia Gilles: dustars.com 2021 and 2022 softball rosters, Dominican University, River Forest, Illinois) */
  commits: [
  [2027, "Sophia Delfosse", "Southern Virginia University", "VA", "NCAA DIII"],
  [2027, "Natalie Larrauri", "Morrisville State College", "NY", "NCAA DIII"],
  [2027, "Sophia Navarrette", "Post University", "CT", "NCAA DII"],
  [2026, "Cassidy Adams", "Quinnipiac University", "CT", "NCAA DI"],
  [2026, "Madison Adams", "MidAmerica Nazarene University", "KS", "NAIA"],
  [2026, "Leah Bermudez", "Briar Cliff University", "IA", "NAIA"],
  [2026, "Sydney Osso", "D'Youville University", "NY", "NCAA DII"],
  [2026, "Kambria Terrian", "Ripon College", "WI", "NCAA DIII"],
  [2020, "Alexis Velotta", "Felician University", "NJ"],
  [2020, "Lexi Macias", "Cal State Dominguez Hills", "CA"],
  [2020, "Madison Forberg", "Wheaton College", "IL"],
  [2020, "Kat Simpson", "New England College", "NH"],
  [2020, "Ciara Jensen", "North Dakota State", "ND"],
  [2020, "Kylie Gaffney", "Howard College", "TX"],
  [2020, "Malia Gilles", "Dominican University", "IL"],
  [2020, "Bri Delara", "Cal State Dominguez Hills", "CA"],
  [2020, "Tori Gordillo", "Howard College", "TX"],
  [2020, "Kaitlyn Stufft", "Georgian Court University", "NJ"],
  [2020, "Christa \"Blue\" Shelton", "Lamar University", "TX"],
  [2020, "Franchesca Casillas", "Skidmore College", "NY"],
  [2020, "Aly Montesino", "Azusa Pacific University", "CA"],
  [2019, "Madison Smith", "Friends University", "KS"],
  [2019, "Kara Diaz", "North Dakota State", "ND"],
  [2019, "Alexia Terrazas", "Saint Katherine", "CA"],
  [2019, "Kaitlyn Orona", "Tennessee State University", "TN"],
  [2019, "Alesia Denby", "Fresno State", "CA"],
  [2018, "Kendal Cabrera", "Howard College", "TX"],
  [2017, "Jenna Shay", "Cal State San Bernardino", "CA"],
  [2017, "Nicole Hattenback", "Manhattanville College", "NY"],
  [2017, "Kayla Green", "University of Arkansas", "AR"],
  [2017, "Hannah Price", "Bethany College", "KS"],
  [2016, "Juliana Fadaol", "Howard College", "TX"],
  [2016, "Madison Neff", "Howard College", "TX"],
  [2016, "Kylie Shay", "Western Carolina", "NC"],
  [2016, "Autumn Bishop", "Liberty University", "VA"],
  [2016, "Courtney Klosinski", "Maryville University", "MO"],
  [2016, "Katie Hinkle", "Long Island University", "NY"],
  [2016, "Ashlynn Henderson", "Michigan-Dearborn", "MI"],
  [2016, "Amber Bishop", "Liberty University", "VA"],
  [2015, "Lauren Pascual", "Queens College", "NY"],
  [2015, "Kiylee Chenault", "La Sierra University", "CA"],
  [2015, "Alexis Morales", "Hawaii Pacific", "HI"],
  [2015, "Caitlin Whiteside", "Wilmington University", "DE"],
  [2015, "Tanya Galvin", "Cal State East Bay", "CA"],
  [2015, "Kasey Halleen", "University of New Mexico", "NM"],
  [2015, "Hailey Archuleta", "Syracuse University", "NY"],
  [2014, "Jazmine Albizures", "Mt. San Jacinto College", "CA"],
  [2014, "Desirae Klumpp", "Hillsborough College", "FL"],
  [2014, "Madison Dove", "Dominican College", "NY"],
  [2014, "Madison Foulks", "Cal State Monterey Bay", "CA"],
  [2014, "Madison Saacke", "University of Montana", "MT"],
  [2014, "Keara McCarthy", "Wilmington University", "DE"],
  [2014, "Cassidy Morton", "Dixie State", "UT"],
  [2014, "Briana Quintana", "Cal State San Bernardino", "CA"],
  [2014, "Kelsea Short", "Eastern Arizona College", "AZ"],
  [2014, "Kristyne Hong", "Claremont-Mudd-Scripps", "CA"],
  [2014, "Cassie Lajuenesse", "Lehigh University", "PA"],
  [2014, "Kiahna Silva", "Caldwell University", "NJ"],
  [2014, "Anessa Kaylor", "San Jose State", "CA"],
  [2014, "Taylor Stewart", "San Diego State", "CA"],
  [2013, "Ariel De Trinidad", "San Jose State", "CA"],
  [2013, "Jessica Osnaya", "La Sierra University", "CA"],
  [2013, "Alyssa Summit", "East Carolina University", "NC"],
  [2013, "Alexis Seward", "Christian Brothers University", "TN"],
  [2013, "Courtney Varela", "Cal State Monterey Bay", "CA"],
  [2013, "Erin Clinton", "Molloy College", "NY"],
  [2013, "Janae Coleman", "Cal State Monterey Bay", "CA"],
  [2013, "Tonia Wu", "Columbia University", "NY"],
  [2013, "JoKarla Jimenez", "Vanguard University", "CA"],
  [2013, "Taylor Rabkin", "San Diego State", "CA"],
  [2013, "Anneliese Lopez", "Cal State Monterey Bay", "CA"],
  [2013, "Chloe Pendergast", "Cornell University", "NY"],
  [2013, "Shelbie Franc", "University of New Mexico", "NM"],
  [2013, "Emily Brucelas", "UC Santa Barbara", "CA"],
  [2013, "Sahvanna Jaquish", "LSU", "LA"],
  [2012, "Bailey Powell", "UC Riverside", "CA"],
  [2012, "Loryn Nichols", "Mississippi State", "MS"],
  [2012, "Jourdan Lamoureux", "Cal State San Marcos", "CA"],
  [2012, "Nicole Wilson", "Boise State", "ID"],
  [2012, "Hollie Hinkle", "Pikeville College", "KY"],
  [2012, "Bianca Chagolla", "Northeast Mississippi", "MS"],
  [2012, "Katie Cleary", "Southern Miss", "MS"],
  [2012, "Tiffany McIntosh", "Binghamton University", "NY"],
  [2012, "Kayla Hatch", "Cal Baptist", "CA"],
  [2012, "Tara Robinson", "Claremont-Mudd-Scripps", "CA"],
  [2012, "Emily Haslinger", "UNLV", "NV"],
  [2012, "Kelsi Briggs", "East Carolina University", "NC"],
  [2012, "Bianca Noriega", "Cal State Monterey Bay", "CA"],
  [2012, "Nikki Paz", "Concordia Irvine", "CA"],
  [2012, "Rachel Berzak", "Caldwell University", "NJ"],
  [2012, "Stevie Jo Knapp", "University of Oregon", "OR"],
  [2012, "Sarah Shadinger", "Oregon State", "OR"],
  [2012, "Amber Padilla", "Caldwell University", "NJ"],
  [2012, "Megan Feuerstein", "Concordia Irvine", "CA"],
  [2012, "Jessica Leitner", "Arizona Western College", "AZ"],
  [2012, "Alessa Yanez", "Alabama State", "AL"],
  [2011, "Lexi Dominguez", "North Carolina A&T", "NC"],
  [2011, "Bree Sandoval", "Loyola Marymount", "CA"],
  [2011, "Chloe Kaneko", "University of San Diego", "CA"],
  [2011, "Destyni Valencia", "Alabama State", "AL"],
  [2011, "Keila Elderts", "Hawaii Pacific", "HI"],
  [2011, "Bekah Sanchez", "Florida International", "FL"],
  [2011, "Adrianna Cardoza", "Cal State Bakersfield", "CA"],
  [2011, "Miranda Tamayo", "Indiana University", "IN"],
  [2011, "Megan Fryday", "Caldwell University", "NJ"],
  [2011, "Megan Blank", "University of Iowa", "IA"],
  [2011, "Alyssa Calderon", "Caldwell University", "NJ"],
  [2011, "Brianna Meyer", "Indiana University", "IN"],
  [2010, "Sabrina Edmonds", "North Carolina A&T", "NC"],
  [2010, "Brianna Holmes", "Mississippi Valley State", "MS"],
  [2010, "Brianna Jensen", "University of Mary", "ND"],
  [2010, "Brooke Shandinger", "Grace College", "IN"],
  [2010, "Paige Berzak", "Dominican College", "NY"],
  [2010, "Samantha Nardone", "Humboldt State", "CA"],
  [2010, "Jenna Fitzpatrick", "Benedictine College", "KS"],
  [2009, "Lyndsay Porter", "Cal State San Marcos", "CA"],
  [2009, "Janelle Mador", "Hope International", "CA"],
  [2009, "Angelica Jensen", "Hope International", "CA"],
  [2009, "Harmony Palmer", "Claremont-Mudd-Scripps", "CA"]
],

  // westcoastdukes.com/donate/: "8 PGF Berths and 1 PGF Championship"
  honors: { berths: 8, titles: 1 },

  // Facebook page posts (date posted)
  results: [
    { d: 'July 2026', team: '16u-jensen', who: '16U Jensen', big: 'Champions', what: 'AFON 16U, Chino Hills', more: 'Undefeated in nine games over five days.', win: 1 },
    { d: 'October 2025', team: '14u-westmoreland', who: 'MV Westmoreland', big: '1st place', what: 'TCS Monster Mash, Bronze Division', win: 1 },
    { d: 'September 2025', team: '12u-spottsville', who: '12U Spottsville', big: 'Champions', what: 'AFA Battle at the Vineyard', more: 'Did not lose a game.', win: 1 },
    { d: 'September 2025', team: '16u-jensen', who: '16U Jensen', big: '2nd place', what: "So Cal's Finest Fall Kick Off", more: '4 wins, 2 losses, 1 tie.' },
    { d: 'August 2025', who: 'Dukes MV', big: 'Top 13', what: 'PGF Premier Nationals' },
    { d: 'August 2025', team: '12u-spottsville', who: '12U Spottsville', big: '17th of 80', what: 'PGF Platinum Nationals' },
    { d: 'July 2025', team: '12u-spottsville', who: '12U Spottsville', big: '3rd place', what: 'USSSA Nationals', more: '6 wins, 1 loss, 1 tie.' },
    { d: 'June 2025', who: 'West Coast Dukes', big: 'Berth', what: 'PGF National Berth Winner', more: 'Won at Great Park in Irvine.' }
  ],

  photos: [
    ['team-v-2025.webp', 1158, 806, 'West Coast Dukes, August 2025'],
    ['pgf-berth-2025.webp', 1294, 810, 'PGF National Berth Winner, June 2025, Great Park of Irvine'],
    ['mv-pgf-2025.webp', 868, 866, 'Dukes MV at PGF Premier Nationals, August 2025'],
    ['two-teams-2024.webp', 867, 660, 'Two Dukes teams at Rosetta Canyon, July 2024'],
    ['12u-spottsville-2025.webp', 649, 504, '12U Spottsville with their medals, July 2025'],
    ['huddle-2022.webp', 1212, 398, 'Pinstripe huddle, May 2022'],
    ['rosetta-canyon.webp', 1500, 1125, 'Rosetta Canyon Sports Park from above']
  ],

  // how the newest colleges sit on a small label
  shortCollege: { 'Southern Virginia University': ['Southern', 'Virginia'], 'Morrisville State College': ['Morrisville', 'State'], 'Post University': ['Post', 'University'], 'Quinnipiac University': ['Quinnipiac', 'University'], 'MidAmerica Nazarene University': ['MidAmerica', 'Nazarene'], 'Briar Cliff University': ['Briar Cliff', 'University'], "D'Youville University": ["D'Youville", 'University'], 'Ripon College': ['Ripon', 'College'] },

  // Facebook page posts, sportsrecruits.com commit list
  news: [
    { id: 'chino-hills', d: 'July 26, 2026', t: '16U Jensen wins the AFON 16U in Chino Hills', b: ['Nine games in five days, and the 16U Jensen team did not lose one of them. They came home from Chino Hills with the AFON 16U title.', 'The team is now going by Jensen/Olsen 16U and works out Tuesday and Thursday nights at Rosetta Canyon.'], link: ['team.html?t=16u-jensen', 'See the 16U Jensen roster'] },
    { id: 'eight-commits', d: 'Classes of 2026 and 2027', t: 'Eight Dukes from the 2026 and 2027 classes have picked a college', b: ['From the 2026 class, Cassidy Adams is going to Quinnipiac, Madison Adams to MidAmerica Nazarene, Leah Bermudez to Briar Cliff, Sydney Osso to D\'Youville and Kambria Terrian to Ripon.', 'From 2027, Sophia Delfosse chose Southern Virginia, Natalie Larrauri chose Morrisville State and Sophia Navarrette, a catcher on 18U Adams, chose Post.'], link: ['commits.html', 'See every Duke by state'] },
    { id: 'friendlies', d: 'August 2026', t: 'Friendlies at Rosetta Canyon, August 29 and 30', b: ['The Dukes hosted two days of friendlies at Rosetta Canyon for 12U, 14U and high school teams.'], link: ['rosetta-canyon.html', 'About the park'] },
    { id: 'monster-mash', d: 'October 2025', t: 'MV Westmoreland takes first at the TCS Monster Mash', b: ['MV Westmoreland won the Bronze Division at the Triple Crown Monster Mash.'], link: ['team.html?t=14u-westmoreland', 'See 14U Westmoreland'] },
    { id: 'vineyard', d: 'September 2025', t: 'A title for 12U Spottsville, second place for 16U Jensen', b: ['12U Spottsville went undefeated to win the AFA Battle at the Vineyard. 16U Jensen finished second at So Cal\'s Finest Fall Kick Off, going 4-2-1.'], link: ['results.html', 'All results'] },
    { id: 'pgf-2025', d: 'August 6, 2025', t: 'Two Dukes teams at PGF Nationals', b: ['Dukes MV finished in the top 13 at PGF Premier Nationals. 12U Spottsville finished 17th out of 80 teams at Platinum Nationals.'], link: ['photos.html', 'Photos'] }
  ]
};
