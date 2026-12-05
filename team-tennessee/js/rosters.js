/* Rosters exactly as posted on teamtennesseesoftball.com team pages (read 2026-12-04).
   Row: [team, number, name, position, school, grad year, commitment as posted, photo?, bats/throws]
   Only what the club's roster tables publish. Phone numbers, emails, GPA and test scores shown on the club's pages are left out on purpose.
   Elementary schools listed for the younger teams are left out on purpose.
   photo = 1 when the club's own page shows that headshot beside that player's name. */
(function () {
  var rows = [
    /* TT Ellison 27/28 (page heading "TT Ellison 27s") */
    ['ellison-2728', '2', 'Hadley Troutt', '2B/OF', 'Catholic High School', '2027', 'Uncommitted', 1],
    ['ellison-2728', '4', 'Addison Grooms', 'P/1B', 'Anderson Co HS', '2027', 'Bryan College', 1],
    ['ellison-2728', '5', 'Elizabeth Miller', 'Outfield', 'Meigs Co High School', '2027', 'Roane State', 1],
    ['ellison-2728', '8', 'Mandy Chambers', 'P/Utility', 'Clinton High School', '2027', 'Roane State', 1],
    ['ellison-2728', '9', 'Marlea Finstad', 'MIF/OF', 'Halls High School', '2027', 'Chatt State', 1],
    ['ellison-2728', '10', 'Ella Varner', '1B', 'Halls High School', '2027', 'Cleveland St', 1],
    ['ellison-2728', '11', 'Meredith Grooms', '3B/Utility', 'Cocke Co High School', '2027', 'Uncommitted', 1],
    ['ellison-2728', '12', 'Ava Hendrix', '1B', 'Davy Crockett HS', '2027', 'Uncommitted', 1],
    ['ellison-2728', '13', 'Riley Thompson', 'Outfield', 'McMinn Central HS', '2027', 'Roane State', 1],
    ['ellison-2728', '14', 'Sophie Reed', 'Outfield', 'Lenoir City HS', '2027', 'King University', 1],
    ['ellison-2728', '15', 'Emily Schultz', 'SS/Pitcher', 'Seymour High School', '2028', 'Uncommitted', 1],
    ['ellison-2728', '17', 'Trinity Lawson', 'C/1B', 'Anderson Co HS', '2028', 'Uncommitted', 1],
    ['ellison-2728', '22', 'Madison Jackson', 'C/3B', 'Coalfield High School', '2028', 'Uncommitted', 0],
    ['ellison-2728', '85', 'Trinity Johnson', '3B/1B', 'William Blount High School', '2027', 'Johnson Univ', 1],
    /* TT Ellison 28/29 */
    ['ellison-2829', '00', 'Tenley Davis', 'OF/MIF', 'Sequatchie Co HS', '2029', 'Uncommitted', 1],
    ['ellison-2829', '1', 'Macie Overton', 'MIF/OF', 'Powell High School', '2029', 'Uncommitted', 1],
    ['ellison-2829', '3', 'Peyton Fielden', '1B/OF', 'Powell High School', '2029', 'Uncommitted', 1],
    ['ellison-2829', '5', 'Alexis Mills', 'C/OF', 'Knox Central HS', '2028', 'Uncommitted', 1],
    ['ellison-2829', '6', 'Ezzy Barr', 'Pitcher/2B', 'Johnson Co HS', '2028', 'Uncommitted', 1],
    ['ellison-2829', '10', 'Abby Cluesman', 'Pitcher/C', 'Cocke Co HS', '2028', 'Uncommitted', 1],
    ['ellison-2829', '11', 'Rachel Cox', 'Pitcher', 'Grace Christian Academy', '2029', 'Uncommitted', 1],
    ['ellison-2829', '25', 'Aleigha Bates', '3B/MIF', 'South Doyle HS', '2028', 'Uncommitted', 1],
    ['ellison-2829', '32', 'Ashton Thurman', 'MIF', 'Anderson Co HS', '2028', 'Uncommitted', 1],
    ['ellison-2829', '36', 'Kamden Mason', 'OF/Pitcher', 'Halls High School', '2029', 'Uncommitted', 0],
    ['ellison-2829', '42', 'Maci Benge', '1B/OF', 'Anderson Co HS', '2028', 'Uncommitted', 0],
    /* TT Smith 29/30 (page heading "TT 29 Smith 16U", "2026 Fall Roster"). No grad year per player on the club's page. */
    ['smith-2930', '3', 'Zoe Barkley', 'OF', 'Oak Ridge', '', '', 0],
    ['smith-2930', '4', 'Maddie Harris', 'P/OF', 'Sequoyah', '', '', 0],
    ['smith-2930', '6', 'Mckenzie Ketner', 'OF', 'Campbell County', '', '', 0],
    ['smith-2930', '9', 'Anslee Douglas', 'C/1B', 'Oak Ridge', '', '', 0],
    ['smith-2930', '11', 'Amya Brown', 'OF/IF', 'Oak Ridge', '', '', 1, 'R/R'],
    ['smith-2930', '21', 'Isabella Dixon', 'P/UTL', 'Sequoyah', '', '', 0],
    ['smith-2930', '22', 'Amelia Williams', 'OF/SS', 'CAK', '', '', 0],
    ['smith-2930', '24', 'Karley Smith', '3B/UTL', 'Rhea County', '', '', 0],
    ['smith-2930', '26', 'Shayler Becker', '3B/UTL', 'CAK', '', '', 0],
    ['smith-2930', '29', 'Alexzandra Smith', '2B/UTL', 'Bearden', '', '', 1, 'R/R'],
    ['smith-2930', '42', 'Allie Moynihan', 'SS/UTL', 'Knoxville Catholic', '', '', 0],
    ['smith-2930', '53', 'Cydney Champion', '1B/3B', 'Knoxville Catholic', '', '', 0],
    ['smith-2930', '68', 'Isabella Bash', '1B/UTL', 'Gibbs', '', '', 0],
    ['smith-2930', '99', 'Aubree Goff', 'C/3B', 'Homeschool', '', '', 1, 'R/R'],
    /* TT Bucklen 30/31 (page heading "TT 30 Bucklen 14U", "2025 Fall Roster"). Amya Brown, Karley Smith, Cydney Champion and Aubree Goff are also on this list; see also[] below. */
    ['bucklen-3031', '00', 'Piper Linthicum', '', '', '', '', 0],
    ['bucklen-3031', '1', 'Allie Lavan', '', '', '', '', 0],
    ['bucklen-3031', '3', 'Mack Badgley', 'C/MIF', '', '', '', 1, 'R/R'],
    ['bucklen-3031', '5', 'Charley Underdown', '2B/Utility', '', '', '', 0],
    ['bucklen-3031', '6', 'Alexia Kimbro', 'C/MIF', '', '', '', 1, 'R/R'],
    ['bucklen-3031', '8', 'Janee Smith', 'P/OF/SS', '', '', '', 1, 'R/R'],
    ['bucklen-3031', '9', 'Allison Whitehead', 'MIF/3B', '', '', '', 1, 'R/R'],
    ['bucklen-3031', '13', 'Lucy Pratt', 'P', '', '', '', 0],
    ['bucklen-3031', '23', 'Mallory Bucklen', '', '', '', '', 0],
    ['bucklen-3031', '35', 'Kinsley Jett-Martin', 'CF/3B', '', '', '', 1, 'R/R'],
    /* TT Heiser 2013 ("2025 Fall Roster"). The club's page gives two different grad years for several players, so none is shown. */
    ['heiser-2013', '1', 'Hope Hayes', 'Utility'], ['heiser-2013', '2', 'Calleigh Moore', 'Utility'], ['heiser-2013', '3', 'Jordyn Allis', 'Utility'],
    ['heiser-2013', '4', 'Makenzie Doran', 'Utility'], ['heiser-2013', '5', 'Addisyn Armstrong', 'Utility'], ['heiser-2013', '6', 'Caroline Heiser', 'Utility'],
    ['heiser-2013', '7', 'Sloane Smelcer', 'Utility'], ['heiser-2013', '8', 'Emerie Dockins', 'Utility'], ['heiser-2013', '10', 'Chloe Wilder', 'Utility'],
    ['heiser-2013', '11', 'Palmer Raines', 'Utility'], ['heiser-2013', '16', 'Jennaleigh Akin', 'Utility'], ['heiser-2013', '22', 'Aubrey Black', 'Utility'],
    ['heiser-2013', '34', 'Briana Recktor', 'Utility'],
    /* TT Perry 2015 ("2025 Fall Roster") */
    ['perry-2015', '00', 'Ariana Inman', '2B/RF', '', '2033', '', 1], ['perry-2015', '4', 'Isabelle Fairchild', 'P/1B', '', '2033', '', 1],
    ['perry-2015', '10', 'Madilyn Mashburn', 'LF/3B', '', '2033', '', 0], ['perry-2015', '15', 'Emma Beverly', 'MIF/P', '', '2033', '', 1],
    ['perry-2015', '20', 'Ava Holt', 'RF/2B', '', '2034', '', 1], ['perry-2015', '21', 'Sadie Morgan', '2B/CF', '', '2034', '', 1],
    ['perry-2015', '24', 'Peyton Long', 'MIF/OF', '', '2033', '', 0], ['perry-2015', '31', 'Ava Plumlee', 'P/3B', '', '2033', '', 1],
    ['perry-2015', '42', 'Lily Walker', 'Utility', '', '2033', '', 0], ['perry-2015', '96', 'Catie Zink', 'P/OF', '', '2033', '', 0],
    ['perry-2015', '97', 'Coral Davis', 'C/2B', '', '2033', '', 0], ['perry-2015', '99', 'Cambree Perry', 'C/MIF', '', '2034', '', 1],
    /* TT Hall 33 (page heading "TT 2K15 Wilson", "2025 Fall Roster") */
    ['hall-33', '00', 'Winry Hall', 'C/3B/Utility', '', '2033'], ['hall-33', '2', 'Avery Crowe', '', '', ''], ['hall-33', '3', 'Izzy Meade', '2B/OF', '', '2033'],
    ['hall-33', '5', 'Peyton Tallent', 'P/SS/Utility', '', '2033'], ['hall-33', '6', 'Bailey Stone', 'RF', '', '2033'], ['hall-33', '10', 'Barrett Stone', 'SS/P', '', '2033'],
    ['hall-33', '11', 'Sutton Stone', '2B', '', '2033'], ['hall-33', '12', 'Brayleigh', '', '', ''], ['hall-33', '18', 'Alivia Zacher', 'C/OF', '', '2034'],
    ['hall-33', '20', 'Audrey Wilson', 'P/LF', '', '2033'], ['hall-33', '22', 'Maci Borer', '3B/1B', '', '2033'], ['hall-33', '25', 'Delaney Bearden', '1B', '', '2034'],
    /* TT Howard 34 (page heading "TT 2016 Howard", "2025 Fall Roster"). Names are shortened on the club's page. */
    ['howard-34', '2', 'Kamryn M'], ['howard-34', '5', 'Austyn Skidmore'], ['howard-34', '7', 'Ayla Johnston'], ['howard-34', '8', 'Campbell Warwick'],
    ['howard-34', '14', 'Brooklyn S'], ['howard-34', '15', 'Nyla B'], ['howard-34', '23', 'Avery Murphy'], ['howard-34', '33', 'Kynlee Howard'],
    ['howard-34', '44', 'Charlee C'], ['howard-34', '50', 'Winny T'], ['howard-34', '99', 'Paisley V']
  ];
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var seen = {};
  window.TT_ROSTERS = {
    players: rows.map(function (r) {
      var id = slug(r[2]); if (seen[id]) id = id + '-' + r[0]; seen[id] = 1;
      return { id: id, team: r[0], num: r[1], name: r[2], pos: r[3] || '', school: r[4] || '', grad: r[5] || '', commit: r[6] || '', photo: r[7] ? 'img/players/' + slug(r[2]) + '.webp' : '', bt: r[8] || '' };
    }),
    /* Players the club's Bucklen 30/31 page (2025 fall) also lists, with the number shown there. Their own entry is on the newer Smith 29/30 roster. */
    also: { 'bucklen-3031': [['amya-brown', '11'], ['karley-smith', '42'], ['cydney-champion', '53'], ['aubree-goff', '99']] }
  };
})();
