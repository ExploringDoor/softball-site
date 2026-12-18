/* Teams: the "Our Teams, 2026/2027 season" page of fastsoftball.org (read 2026-12-18), with the longer team
   names from the table on the club's home page. tier is the club's own word in the team name (Elite, Gold).
   Players: the club's SportsRecruits page "Wizards Fastpitch" as archived on 2026-03-09
   (web.archive.org/web/20260309000153/https://sportsrecruits.com/organization/wizardsfastpitch).
   Only number, name, grad year and positions are carried. Nothing else about a player is stored here. */
window.FW_ROSTERS = {
  rosterSource: 'the club\'s SportsRecruits page, as listed in March 2026',
  teams: [
    { id: '8u-artz', age: 8, tier: '', name: 'Wizards 8U Artz', coach: 'Cory Artz' },
    { id: '8u-herman', age: 8, tier: '', name: 'Wizards 8U Herman', coach: 'Meghan Herman' },
    { id: '9u-gwozdz', age: 9, tier: '', name: 'Wizards 9U Gwozdz', coach: 'Rob Gwozdz' },
    { id: '9u-riefers', age: 9, tier: '', name: 'Wizards 9U Riefers', coach: 'Bailey Riefers' },
    { id: '10u-litten', age: 10, tier: '', name: 'Wizards 10U Litten', coach: 'Savannah Litten' },
    { id: '10u-winter', age: 10, tier: '', name: 'Wizards 10U Winter', coach: 'Josh Winter' },
    { id: '10u-mondragon', age: 10, tier: '', name: 'Wizards 10U Mondragon', coach: 'Michelle Mondragon' },
    { id: '11u-devine', age: 11, tier: '', name: 'Wizards 11U Devine', coach: 'Katie Devine' },
    { id: '11u-robinson', age: 11, tier: '', name: 'Wizards 11U Robinson', coach: 'Brittany Robinson' },
    { id: '12u-gold-smith', age: 12, tier: 'Gold', name: 'Wizards Gold 12U Smith', coach: 'Laurie Smith' },
    { id: '12u-briggs', age: 12, tier: '', name: 'Wizards 12U Briggs', coach: 'Robert Briggs' },
    { id: '13u-abraham', age: 13, tier: '', name: 'Wizards 13U Abraham', coach: 'Octavia Abraham' },
    { id: '13u-gold-bailey', age: 13, tier: 'Gold', name: 'Wizards Gold 13U Bailey', coach: 'Jeremy Bailey' },
    { id: '14u-faber', age: 14, tier: '', name: 'Wizards 14U Faber', coach: 'Mark Faber' },
    { id: '14u-gold-kahan', age: 14, tier: 'Gold', name: 'Wizards Gold Evolution 14U', coach: 'Steve Kahan' },
    { id: '15u-gold-richmond', age: 15, tier: 'Gold', name: 'Wizards Gold 15U Richmond', coach: 'Jeff Richmond' },
    { id: '15u-gold-keister', age: 15, tier: 'Gold', name: 'Wizards Gold Knockouts 15U', coach: 'Dave Keister' },
    { id: '15u-elite-wilkin', age: 15, tier: 'Elite', name: 'Wizards Elite Havoc 2K11', coach: 'Mike Wilkin', coachPhoto: 'img/staff/mike-wilkin.webp', coachNote: 'Board of Directors',
      listedAs: 'Wizards Elite 2011, Wilkin' },
    { id: '16u-grover', age: 16, tier: '', name: 'Wizards 16U Grover', coach: 'Brandi Grover' },
    { id: '17u-elite-smith', age: 17, tier: 'Elite', name: 'Wizards Elite 09', coach: 'Lizzie Smith', coachPhoto: 'img/staff/lizzie-smith.webp', coachNote: 'Assistant Director, Director of Training and Development',
      listedAs: 'Wizards Elite 09, Smith (2027/28)' }
  ],
  players: [
    { id: 'cloee-chappetta', team: '17u-elite-smith', num: '33', name: 'Cloee Chappetta', grad: 2028, pos: ['2B', 'C', '1B'] },
    { id: 'claire-franzen', team: '17u-elite-smith', num: '21', name: 'Claire Franzen', grad: 2027, pos: ['1B', 'P'] },
    { id: 'kendall-gilbertson', team: '17u-elite-smith', num: '5', name: 'Kendall Gilbertson', grad: 2028, pos: ['3B', 'OF', 'RF'] },
    { id: 'aubree-knudsen', team: '17u-elite-smith', num: '6', name: 'Aubree Knudsen', grad: 2027, pos: ['2B', '3B', 'C'] },
    { id: 'addison-miller', team: '17u-elite-smith', num: '12', name: 'Addison Miller', grad: 2028, pos: ['P', 'UTL'] },
    { id: 'brynn-mitchell', team: '17u-elite-smith', num: '9', name: 'Brynn Mitchell', grad: 2028, pos: ['2B', 'OF', 'SS'] },
    { id: 'lucianna-rodriguez', team: '17u-elite-smith', num: '27', name: 'Lucianna Rodriguez', grad: 2027, pos: ['P', '1B'] },
    { id: 'lacey-shinaver', team: '17u-elite-smith', num: '82', name: 'Lacey Shinaver', grad: 2028, pos: ['OF', 'LF'] },
    { id: 'kaylee-zgurich', team: '17u-elite-smith', num: '11', name: 'Kaylee Zgurich', grad: 2028, pos: ['OF', 'UTL', 'CF'] },

    { id: 'quinn-feirstine', team: '15u-elite-wilkin', num: '14', name: 'Quinn Feirstine', grad: 2030, pos: ['1B', 'OF', 'P', '2B'] },
    { id: 'audrey-frazee', team: '15u-elite-wilkin', num: '24', name: 'Audrey Frazee', grad: 2029, pos: ['OF', 'CF'] },
    { id: 'reagan-gwin', team: '15u-elite-wilkin', num: '33', name: 'Reagan Gwin', grad: 2029, pos: ['1B', '3B', 'OF'] },
    { id: 'kennedy-haas', team: '15u-elite-wilkin', num: '16', name: 'Kennedy Haas', grad: 2030, pos: ['1B', '3B', 'C'] },
    { id: 'payton-koski', team: '15u-elite-wilkin', num: '10', name: 'Payton Koski', grad: 2029, pos: ['SS', '2B', 'C', '3B'] },
    { id: 'millie-mckibben', team: '15u-elite-wilkin', num: '17', name: 'Millie McKibben', grad: 2029, pos: ['2B', 'CF', 'P', 'SS', 'UTL'] },
    { id: 'grace-montgomery', team: '15u-elite-wilkin', num: '11', name: 'Grace Montgomery', grad: 2029, pos: ['1B', 'OF'] },
    { id: 'zoe-nowacki', team: '15u-elite-wilkin', num: '3', name: 'Zoe Nowacki', grad: 2030, pos: ['OF', 'P', 'CF', '2B'] },
    { id: 'cianna-shoup', team: '15u-elite-wilkin', num: '81', name: 'Cianna Shoup', grad: 2029, pos: ['1B', '3B', 'OF', 'P'] },
    { id: 'maris-williamson', team: '15u-elite-wilkin', num: '5', name: 'Maris Williamson', grad: 2029, pos: ['2B', 'OF', 'SS'] }
  ]
};
