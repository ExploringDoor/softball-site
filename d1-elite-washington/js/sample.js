/* D-1 Elite Washington sample site. SAMPLE DATA for the invented teams, kept apart from js/data.js.
   Nothing in this file is real. No real D-1 Elite player, coach or alumnus is named here, and no real tournament or opponent.
   window.D1S is a list with one entry per sample team: the boys team first, then the girls team.
   Only the game by game box score lines are stored. Team scores, the record, averages, percentages, leaders,
   tournament finishes and shot chart zones are all added up from those lines by js/site.js when a page is drawn. */
window.D1S = [{
  team: { id: 'sample-17u', g: 'B', level: 'hs', mark: '17U', name: 'Boys 17U Sample', sub: 'Juniors and seniors', season: 2026 },
  /* after: the real team this one follows on the player board. tryLabel and nextNote: two lines of the 2027 list. */
  after: 'b15',
  tryLabel: 'High school boys tryouts',
  nextNote: 'High school teams take June off for their school teams.',

  /* Rules for the leader boards. min3: three point attempts needed to be ranked by percentage. minGames: games needed for a per game leader. */
  rules: { min3: 30, minGames: 15 },

  /* Pictures, all in img/. Each one falls back to a club color tile if the file is not there yet.
     The portraits are one square file, img/sample/headshots.jpg: 12 faces, 4 across and 3 down (set in css/site.css, .face i). */
  photo: 'sample/team.jpg',
  action: [['sample/action1.jpg', 'A jump shot'], ['sample/action2.jpg', 'A drive'], ['sample/action3.jpg', 'Team defense']],

  /* The 12 invented players, in roster order.
     i    = the player's roster index. Every box score line below starts with it. It is the ONLY thing that ties a player to his stats.
     face = which cell of img/sample/headshots.jpg is his portrait: 0 to 11, left to right, top to bottom (0 1 2 3 / 4 5 6 7 / 8 9 10 11).
     They are two separate fields on purpose. Change face to match the picture. Never change i. */
  players: [
    { i: 0, face: 9, num: 1, name: 'Nolan Sorensen', pos: 'Guard', p: 'G', year: 2027, ht: '5\'11"', wing: '6\'1"', reach: '7\'9"', vert: '30 in',
      bio: 'Point guard. Nolan brings the ball up, gets the team into its offense and picks up the other team\'s point guard the length of the floor.' },
    { i: 1, face: 10, num: 2, name: 'Malik Renner', pos: 'Guard', p: 'G', year: 2027, ht: '6\'1"', wing: '6\'4"', reach: '8\'0"', vert: '33 in',
      bio: 'Scoring guard and the first option on this sample team. Malik gets downhill, pulls up in the mid range and gets to the free throw line.' },
    { i: 2, face: 4, num: 3, name: 'Derek Tanabe', pos: 'Guard', p: 'G', year: 2028, ht: '5\'10"', wing: '5\'11"', reach: '7\'7"', vert: '29 in',
      bio: 'Backup point guard in the class of 2028. Derek changes the pace off the bench and pressures the ball.' },
    { i: 3, face: 1, num: 5, name: 'Owen Lindgren', pos: 'Guard', p: 'G', year: 2027, ht: '6\'3"', wing: '6\'4"', reach: '8\'2"', vert: '28 in',
      bio: 'The shooter. Owen moves without the ball, comes off screens ready to catch and shoot, and takes most of his shots from behind the line.' },
    { i: 4, face: 8, num: 10, name: 'Mateo Salcedo', pos: 'Guard and forward', p: 'G/F', year: 2027, ht: '6\'4"', wing: '6\'7"', reach: '8\'4"', vert: '32 in',
      bio: 'A wing who guards more than one position. Mateo runs the floor, cuts hard and rebounds from the perimeter.' },
    { i: 5, face: 5, num: 11, name: 'Andre Whitlock', pos: 'Forward', p: 'F', year: 2027, ht: '6\'5"', wing: '6\'9"', reach: '8\'6"', vert: '31 in',
      bio: 'Forward. Andre does his work around the rim, goes after offensive rebounds and can step out to the elbow.' },
    { i: 6, face: 6, num: 12, name: 'Trevor Brandt', pos: 'Guard', p: 'G', year: 2028, ht: '6\'2"', wing: '6\'3"', reach: '8\'1"', vert: '29 in',
      bio: 'A class of 2028 guard who comes off the bench to space the floor. Trevor spots up behind the line and keeps the ball moving.' },
    { i: 7, face: 11, num: 15, name: 'Samir Haddad', pos: 'Forward', p: 'F', year: 2027, ht: '6\'6"', wing: '6\'8"', reach: '8\'7"', vert: '27 in',
      bio: 'A forward off the bench. Samir screens, rebounds and keeps the ball moving.' },
    { i: 8, face: 0, num: 21, name: 'Jonah Pruitt', pos: 'Forward', p: 'F', year: 2028, ht: '6\'5"', wing: '6\'7"', reach: '8\'6"', vert: '28 in',
      bio: 'A class of 2028 forward learning the 17U game. Jonah plays hard in short stretches and finishes what he gets near the basket.' },
    { i: 9, face: 7, num: 23, name: 'Dominic Okoro', pos: 'Forward', p: 'F', year: 2027, ht: '6\'7"', wing: '6\'11"', reach: '8\'10"', vert: '29 in',
      bio: 'Backup big. Dominic protects the rim, rebounds in traffic and runs to the front of the rim on offense.' },
    { i: 10, face: 3, num: 32, name: 'Ben Hargrove', pos: 'Center', p: 'C', year: 2027, ht: '6\'8"', wing: '6\'10"', reach: '8\'11"', vert: '26 in',
      bio: 'Center. Ben scores with his back to the basket, owns the defensive glass and blocks shots without leaving his feet early.' },
    { i: 11, face: 2, num: 34, name: 'Theo Castellano', pos: 'Forward', p: 'F', year: 2028, ht: '6\'4"', wing: '6\'5"', reach: '8\'4"', vert: '30 in',
      bio: 'A class of 2028 forward at the end of the rotation. Theo earns his minutes on defense and on the boards.' }
  ],

  /* A short note for the team page. The words in braces are filled in from the box scores, so the note cannot disagree with the tables. */
  note: 'We went {w} and {l} and won {titles}. {scorer} led us at {ppg} points a game, {shooter} made {tpm} threes at {tpp} percent, and {passer} ran the offense at {apg} assists a game. All {n} players got into at least {mingp} games.',

  /* The 2026 season. One entry per tournament, one per game, one line per player who played.
     d: date. rd: round. opp: opponent. them: the opponent's final score (our score is the sum of our players' points).
     Each line: [i, min, paint made, paint att, mid range made, mid range att, left corner 3 made, att, right corner 3 made, att,
                 above the break 3 made, att, ft made, ft att, off reb, def reb, ast, stl, blk, to, pf]
     Field goals are the five zones added together. Threes are the last three zones. Points = 2 x (paint + mid range) + 3 x threes + free throws. */
  events: [
    { name: 'Spring Tip Off', start: '2026-03-21', days: 2, games: [
      { d: '2026-03-21', rd: 'Pool play', opp: 'Team Cedar', them: 54, box: [
        [0, 20, 3, 5, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 3, 0, 0, 1, 0],
        [1, 24, 2, 4, 1, 3, 0, 1, 0, 0, 0, 4, 3, 4, 2, 2, 4, 0, 0, 2, 1],
        [2, 8, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 1, 1],
        [3, 24, 0, 0, 1, 2, 1, 1, 1, 3, 0, 3, 1, 2, 0, 2, 1, 0, 0, 1, 3],
        [4, 19, 1, 1, 0, 0, 0, 0, 0, 0, 2, 4, 2, 4, 0, 2, 2, 0, 0, 1, 1],
        [5, 17, 0, 2, 0, 0, 1, 1, 0, 0, 0, 0, 2, 2, 0, 3, 0, 1, 0, 1, 5],
        [6, 13, 1, 1, 0, 2, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 1, 0, 1, 1],
        [7, 7, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        [9, 8, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 1, 0, 0, 0, 2, 2],
        [10, 20, 1, 2, 0, 1, 0, 0, 0, 0, 0, 1, 2, 2, 3, 4, 1, 1, 2, 1, 5]
      ] },
      { d: '2026-03-21', rd: 'Pool play', opp: 'Team Granite', them: 63, box: [
        [0, 26, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 0, 2, 5, 2, 1, 3, 2],
        [1, 26, 2, 3, 2, 4, 0, 0, 1, 2, 2, 4, 2, 2, 0, 7, 1, 2, 2, 3, 4],
        [3, 24, 1, 1, 0, 1, 0, 0, 0, 1, 0, 2, 2, 2, 1, 0, 0, 1, 0, 1, 1],
        [4, 18, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 2, 2, 1, 2, 0, 1, 1, 3],
        [5, 17, 2, 2, 0, 1, 0, 0, 0, 0, 0, 1, 1, 2, 1, 3, 0, 0, 1, 1, 1],
        [6, 12, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 3, 3, 0, 0, 2, 0, 0, 0, 1],
        [8, 6, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        [9, 9, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 3, 0, 1, 0, 0, 1],
        [10, 17, 1, 2, 1, 2, 0, 0, 0, 0, 0, 0, 3, 3, 1, 4, 0, 1, 0, 2, 1],
        [11, 5, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0]
      ] },
      { d: '2026-03-22', rd: 'Semifinal', opp: 'Team Harbor', them: 66, box: [
        [0, 25, 1, 1, 1, 4, 1, 2, 0, 1, 1, 1, 1, 2, 1, 0, 7, 1, 0, 1, 1],
        [1, 24, 1, 3, 1, 4, 0, 1, 0, 0, 1, 2, 4, 5, 0, 1, 1, 1, 0, 1, 2],
        [2, 8, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 0, 0],
        [3, 22, 2, 2, 1, 2, 0, 0, 1, 3, 2, 2, 0, 0, 0, 4, 1, 0, 0, 1, 0],
        [4, 24, 3, 5, 0, 0, 0, 1, 0, 0, 0, 0, 2, 2, 1, 1, 2, 4, 0, 2, 0],
        [5, 18, 1, 3, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 4, 5, 0, 0, 0, 1, 3],
        [6, 12, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 1, 0, 0, 4],
        [8, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1, 0, 6, 0, 0, 0, 2, 0],
        [10, 20, 4, 4, 1, 2, 0, 0, 0, 0, 0, 0, 1, 2, 1, 5, 2, 1, 2, 2, 1]
      ] },
      { d: '2026-03-22', rd: 'Third place game', opp: 'Team Juniper', them: 59, box: [
        [0, 22, 2, 3, 0, 1, 0, 1, 0, 0, 0, 0, 2, 2, 1, 3, 4, 1, 0, 3, 2],
        [1, 25, 2, 6, 1, 3, 1, 2, 0, 1, 2, 3, 3, 5, 0, 3, 1, 1, 0, 0, 2],
        [3, 20, 1, 2, 0, 1, 0, 0, 0, 1, 3, 4, 0, 0, 1, 3, 3, 1, 0, 0, 0],
        [4, 22, 0, 1, 1, 2, 0, 1, 0, 1, 0, 0, 3, 3, 0, 5, 2, 2, 0, 0, 1],
        [5, 16, 4, 8, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 3, 2, 0, 0, 2, 3],
        [6, 12, 1, 1, 0, 0, 0, 0, 1, 1, 0, 4, 1, 2, 0, 0, 0, 0, 1, 2, 0],
        [7, 8, 1, 1, 0, 2, 0, 0, 1, 1, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 1],
        [9, 9, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 2, 0, 0],
        [10, 21, 1, 3, 1, 3, 0, 0, 0, 0, 0, 0, 0, 2, 2, 6, 0, 0, 0, 1, 4],
        [11, 5, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1]
      ] }
    ] },
    { name: 'April Shootout', start: '2026-04-11', days: 2, games: [
      { d: '2026-04-11', rd: 'Pool play', opp: 'Team Timber', them: 52, box: [
        [0, 21, 4, 4, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 4, 1, 0, 3, 3],
        [1, 19, 2, 2, 1, 2, 0, 1, 1, 1, 0, 2, 0, 0, 0, 1, 2, 2, 0, 1, 2],
        [2, 10, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 2, 0, 0, 0],
        [3, 19, 0, 2, 1, 1, 0, 1, 1, 1, 1, 4, 2, 2, 0, 2, 2, 2, 0, 3, 0],
        [4, 20, 1, 2, 0, 2, 0, 0, 0, 0, 1, 2, 2, 3, 0, 4, 0, 2, 0, 2, 1],
        [5, 20, 4, 6, 1, 1, 0, 0, 1, 1, 0, 0, 4, 4, 2, 2, 1, 0, 1, 0, 2],
        [6, 13, 3, 3, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 2, 0, 0, 1, 0],
        [7, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 2, 1, 0, 0, 1, 0],
        [9, 12, 1, 2, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 0, 2, 1, 0, 0, 2, 2],
        [10, 16, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 2, 4, 0, 0, 1, 0, 2]
      ] },
      { d: '2026-04-11', rd: 'Pool play', opp: 'Team Ridgeline', them: 57, box: [
        [0, 22, 0, 2, 1, 2, 0, 0, 0, 0, 1, 1, 2, 2, 0, 5, 1, 0, 0, 1, 0],
        [1, 27, 3, 3, 3, 5, 1, 2, 0, 1, 0, 4, 4, 4, 0, 1, 2, 3, 0, 1, 1],
        [2, 8, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 1, 1],
        [3, 25, 1, 2, 0, 1, 0, 3, 2, 2, 1, 4, 2, 2, 0, 3, 0, 3, 0, 0, 0],
        [4, 18, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 2, 2, 0, 2, 3, 1, 2, 2, 2],
        [5, 17, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 2, 1, 1, 2, 1],
        [6, 12, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 2, 2, 1, 1, 2, 1, 0, 0, 0],
        [7, 8, 0, 0, 0, 1, 0, 0, 1, 2, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 1],
        [8, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 0, 0],
        [10, 17, 3, 5, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 2, 3, 0, 0, 0, 4, 3]
      ] },
      { d: '2026-04-12', rd: 'Semifinal', opp: 'Team Canyon', them: 56, box: [
        [0, 25, 0, 3, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 0, 2, 4, 1, 0, 1, 0],
        [1, 26, 2, 3, 0, 1, 2, 2, 0, 0, 0, 3, 1, 3, 0, 4, 3, 0, 0, 3, 2],
        [3, 24, 2, 3, 1, 1, 1, 1, 1, 3, 1, 5, 2, 2, 0, 1, 2, 0, 0, 1, 2],
        [4, 24, 3, 4, 2, 3, 0, 0, 0, 0, 0, 1, 0, 1, 0, 3, 0, 2, 0, 0, 0],
        [5, 16, 2, 4, 0, 0, 0, 0, 0, 0, 1, 1, 2, 4, 3, 4, 0, 1, 0, 0, 3],
        [6, 10, 0, 2, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 2, 1, 0, 0, 0, 1],
        [7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
        [9, 7, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 2, 0, 0, 0, 0, 3],
        [10, 21, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 1, 4, 0, 0, 3, 1, 1]
      ] },
      { d: '2026-04-12', rd: 'Final', opp: 'Team Granite', them: 68, box: [
        [0, 24, 3, 3, 0, 1, 0, 0, 0, 0, 0, 1, 2, 3, 0, 3, 3, 3, 0, 4, 1],
        [1, 25, 0, 3, 1, 5, 0, 2, 1, 1, 4, 4, 2, 2, 1, 3, 3, 1, 0, 2, 0],
        [2, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
        [3, 25, 1, 2, 2, 3, 0, 0, 0, 1, 0, 2, 2, 2, 0, 7, 5, 0, 0, 2, 2],
        [4, 19, 2, 3, 1, 1, 0, 2, 0, 0, 0, 1, 2, 2, 1, 7, 0, 1, 0, 2, 2],
        [5, 14, 3, 3, 0, 1, 0, 0, 0, 0, 0, 0, 2, 2, 0, 1, 1, 2, 0, 2, 1],
        [6, 13, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 2, 0, 1, 0, 0, 0, 0, 0],
        [8, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [9, 9, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 0, 1, 0, 0],
        [10, 17, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 7, 1, 0, 1, 0, 0]
      ] }
    ] },
    { name: 'Spring Invitational', start: '2026-04-25', days: 2, games: [
      { d: '2026-04-25', rd: 'Pool play', opp: 'Team Northwind', them: 60, box: [
        [0, 22, 0, 2, 0, 0, 0, 0, 0, 0, 0, 4, 1, 2, 0, 1, 6, 0, 0, 1, 2],
        [1, 23, 3, 3, 1, 1, 0, 2, 0, 1, 2, 5, 5, 5, 1, 1, 2, 4, 0, 2, 4],
        [3, 21, 0, 2, 0, 0, 0, 0, 1, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 2],
        [4, 23, 1, 1, 0, 3, 1, 1, 0, 1, 0, 1, 2, 2, 4, 1, 3, 4, 0, 0, 1],
        [5, 15, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 4],
        [6, 14, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 0, 1, 1, 0, 0, 2, 1],
        [7, 8, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 3, 0, 1, 1],
        [9, 8, 3, 3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 7, 0, 0, 0, 0, 0],
        [10, 20, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 4, 0, 0, 1, 3, 0],
        [11, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]
      ] },
      { d: '2026-04-25', rd: 'Pool play', opp: 'Team Alder', them: 50, box: [
        [0, 18, 2, 2, 2, 4, 0, 0, 0, 0, 2, 3, 0, 1, 0, 2, 3, 0, 0, 2, 1],
        [1, 22, 1, 2, 1, 2, 0, 1, 0, 0, 1, 3, 0, 0, 0, 0, 1, 1, 0, 2, 2],
        [2, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
        [3, 20, 0, 0, 0, 2, 0, 0, 2, 2, 0, 0, 1, 2, 0, 0, 1, 1, 1, 0, 0],
        [4, 17, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 1, 2, 0, 3, 2, 0, 0, 2, 1],
        [5, 22, 5, 5, 0, 1, 0, 0, 0, 0, 1, 1, 2, 3, 1, 10, 0, 1, 0, 1, 2],
        [6, 15, 0, 2, 1, 1, 0, 0, 0, 0, 1, 2, 0, 0, 1, 0, 4, 2, 0, 0, 0],
        [7, 9, 2, 3, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
        [9, 12, 1, 2, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 0, 1, 1, 0, 0],
        [10, 16, 0, 2, 1, 1, 0, 0, 0, 0, 0, 0, 4, 5, 1, 2, 4, 2, 1, 0, 2]
      ] },
      { d: '2026-04-26', rd: 'Quarterfinal', opp: 'Team Lakeshore', them: 61, box: [
        [0, 28, 2, 3, 0, 0, 0, 0, 1, 1, 1, 2, 3, 3, 1, 0, 2, 1, 1, 2, 0],
        [1, 31, 5, 7, 1, 2, 1, 1, 0, 1, 0, 4, 3, 4, 1, 4, 4, 0, 0, 4, 5],
        [2, 7, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 3, 2, 0, 0, 1],
        [3, 27, 3, 3, 0, 1, 1, 2, 0, 1, 2, 2, 0, 0, 1, 4, 2, 0, 0, 0, 0],
        [4, 25, 2, 6, 0, 2, 0, 0, 0, 0, 0, 0, 1, 3, 2, 2, 5, 2, 0, 1, 1],
        [5, 13, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 1, 0, 3],
        [6, 9, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1, 0, 0, 2],
        [10, 20, 1, 4, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, 3, 4, 0, 0, 0, 1, 2]
      ] },
      { d: '2026-04-26', rd: 'Semifinal', opp: 'Team Harbor', them: 64, box: [
        [0, 25, 0, 0, 1, 1, 0, 0, 0, 0, 0, 3, 2, 2, 0, 5, 5, 0, 0, 1, 1],
        [1, 23, 0, 2, 0, 1, 1, 1, 1, 3, 2, 3, 1, 2, 3, 2, 1, 0, 0, 1, 2],
        [3, 26, 0, 2, 0, 2, 1, 2, 0, 0, 1, 2, 1, 1, 0, 1, 3, 3, 0, 1, 2],
        [4, 22, 2, 2, 2, 2, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 2, 3],
        [5, 18, 2, 3, 0, 1, 0, 0, 0, 0, 0, 0, 2, 3, 1, 2, 3, 0, 1, 0, 0],
        [6, 13, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 3, 1],
        [9, 9, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 2, 3, 0],
        [10, 18, 3, 5, 0, 2, 0, 0, 0, 0, 0, 0, 2, 2, 3, 6, 0, 0, 2, 3, 3],
        [11, 6, 0, 2, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
      ] }
    ] },
    { name: 'May Classic', start: '2026-05-09', days: 2, games: [
      { d: '2026-05-09', rd: 'Pool play', opp: 'Team Meadow', them: 49, box: [
        [0, 20, 0, 1, 1, 1, 0, 0, 0, 0, 2, 2, 0, 0, 0, 1, 8, 0, 0, 1, 4],
        [1, 22, 3, 5, 2, 2, 1, 1, 0, 2, 1, 4, 2, 2, 0, 3, 2, 1, 0, 1, 1],
        [2, 11, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 2, 1, 0, 1, 0],
        [3, 21, 3, 3, 1, 1, 0, 2, 1, 4, 2, 2, 2, 2, 0, 2, 0, 0, 0, 2, 0],
        [5, 16, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 0, 2, 1, 2, 1],
        [6, 17, 1, 1, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 2, 4, 1, 0, 0, 2, 0],
        [7, 10, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 2, 0, 0, 0, 1, 1],
        [8, 10, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 0, 0, 1, 4],
        [9, 13, 1, 2, 0, 1, 0, 0, 0, 0, 0, 0, 3, 3, 2, 3, 2, 0, 0, 1, 2],
        [10, 20, 5, 5, 0, 2, 0, 0, 0, 0, 0, 0, 2, 3, 2, 3, 2, 0, 0, 0, 2]
      ] },
      { d: '2026-05-09', rd: 'Pool play', opp: 'Team Foothill', them: 58, box: [
        [0, 26, 1, 2, 0, 3, 0, 0, 0, 1, 0, 1, 3, 4, 2, 1, 6, 1, 0, 2, 1],
        [1, 32, 4, 5, 2, 7, 0, 0, 2, 2, 0, 1, 4, 4, 0, 3, 1, 0, 2, 2, 3],
        [3, 24, 0, 0, 1, 1, 2, 2, 1, 2, 5, 7, 0, 0, 0, 0, 2, 0, 1, 0, 2],
        [5, 17, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 4, 5, 3, 1, 2, 0, 0, 2, 0],
        [6, 13, 0, 1, 0, 1, 0, 0, 0, 0, 0, 2, 1, 2, 0, 0, 0, 0, 0, 0, 1],
        [7, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 5, 0, 0, 0, 1, 2],
        [9, 12, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 3, 0, 0, 0, 0, 3],
        [10, 20, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 1, 0, 2, 0, 2],
        [11, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1]
      ] },
      { d: '2026-05-10', rd: 'Semifinal', opp: 'Team Tidewater', them: 60, box: [
        [0, 23, 4, 8, 0, 0, 0, 0, 0, 0, 1, 2, 1, 2, 0, 7, 2, 2, 0, 2, 5],
        [1, 28, 2, 5, 1, 2, 2, 2, 0, 0, 2, 3, 3, 4, 0, 4, 4, 0, 0, 2, 3],
        [2, 8, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1],
        [3, 26, 0, 1, 0, 1, 1, 3, 0, 0, 2, 4, 0, 0, 0, 3, 0, 3, 0, 2, 0],
        [5, 17, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 1, 2],
        [6, 12, 0, 1, 0, 0, 0, 0, 0, 1, 2, 3, 2, 2, 0, 0, 1, 0, 0, 2, 0],
        [7, 9, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 0, 0, 2, 0, 3, 1, 2],
        [8, 7, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1],
        [9, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 4],
        [10, 19, 2, 7, 0, 1, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 0, 1, 1, 4, 2]
      ] },
      { d: '2026-05-10', rd: 'Final', opp: 'Team Ironwood', them: 57, box: [
        [0, 23, 1, 1, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 0, 0, 5, 0, 0, 0, 2],
        [1, 31, 3, 5, 1, 2, 0, 0, 0, 0, 0, 4, 4, 4, 1, 7, 3, 2, 0, 3, 2],
        [2, 7, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0],
        [3, 28, 0, 0, 1, 2, 1, 2, 0, 1, 0, 4, 1, 1, 0, 0, 1, 0, 0, 1, 3],
        [5, 18, 2, 3, 1, 2, 0, 0, 0, 0, 1, 1, 0, 1, 3, 4, 3, 1, 1, 0, 0],
        [6, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 1, 1, 0, 0, 1],
        [7, 7, 0, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0],
        [9, 8, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 2, 1, 0, 0, 1, 0],
        [10, 23, 9, 9, 1, 1, 0, 0, 0, 0, 0, 0, 1, 4, 4, 10, 0, 2, 4, 1, 0],
        [11, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1]
      ] }
    ] },
    { name: 'Memorial Weekend Tournament', start: '2026-05-23', days: 3, games: [
      { d: '2026-05-23', rd: 'Pool play', opp: 'Team Basalt', them: 55, box: [
        [0, 20, 1, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 4, 0, 2, 1],
        [1, 21, 2, 3, 1, 3, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 3, 2, 0, 1, 1],
        [3, 19, 0, 0, 1, 1, 0, 0, 2, 3, 2, 2, 0, 0, 0, 4, 1, 2, 0, 1, 0],
        [4, 18, 0, 0, 0, 1, 1, 3, 0, 0, 1, 3, 2, 2, 0, 8, 3, 1, 0, 1, 2],
        [5, 19, 2, 2, 1, 3, 0, 0, 0, 0, 0, 0, 2, 2, 1, 3, 0, 0, 0, 2, 2],
        [6, 18, 2, 3, 2, 3, 0, 1, 0, 0, 1, 2, 0, 0, 0, 0, 2, 1, 0, 1, 0],
        [7, 9, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 1, 0, 2],
        [8, 8, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 1, 2],
        [9, 13, 1, 6, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 3, 0, 0, 1, 0, 0],
        [10, 15, 3, 3, 0, 1, 0, 0, 0, 0, 0, 0, 4, 4, 1, 2, 2, 1, 0, 1, 0]
      ] },
      { d: '2026-05-23', rd: 'Pool play', opp: 'Team Driftwood', them: 51, box: [
        [0, 26, 0, 1, 1, 1, 0, 0, 0, 0, 2, 2, 1, 1, 1, 2, 8, 0, 0, 3, 1],
        [1, 25, 2, 8, 2, 4, 0, 2, 0, 1, 2, 4, 3, 3, 0, 3, 1, 0, 0, 4, 3],
        [2, 6, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1],
        [3, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 1, 0, 4, 2, 0, 0, 0, 0],
        [4, 22, 6, 7, 1, 1, 0, 1, 0, 0, 0, 2, 1, 2, 0, 1, 1, 0, 0, 1, 1],
        [5, 16, 1, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 2, 0, 1, 0, 1, 2],
        [6, 13, 0, 0, 0, 1, 0, 1, 1, 2, 0, 4, 2, 2, 0, 2, 0, 1, 0, 0, 1],
        [8, 7, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1, 0, 0, 0, 0, 0],
        [10, 18, 1, 3, 0, 1, 0, 0, 0, 0, 0, 0, 2, 3, 2, 2, 0, 0, 0, 1, 3],
        [11, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 0, 1, 0, 0, 1, 1]
      ] },
      { d: '2026-05-24', rd: 'Pool play', opp: 'Team Glacier', them: 59, box: [
        [0, 25, 0, 4, 2, 2, 0, 1, 0, 0, 0, 2, 0, 0, 0, 3, 5, 1, 0, 2, 0],
        [1, 23, 1, 3, 0, 1, 0, 2, 1, 1, 0, 3, 2, 2, 3, 0, 1, 3, 0, 0, 1],
        [3, 23, 1, 2, 0, 2, 0, 2, 0, 3, 2, 4, 1, 2, 3, 0, 1, 0, 0, 2, 1],
        [4, 18, 0, 1, 1, 2, 0, 0, 0, 0, 1, 2, 1, 1, 2, 2, 2, 3, 1, 5, 0],
        [5, 16, 2, 3, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 5, 2, 0, 0, 0, 5],
        [6, 13, 1, 2, 1, 2, 0, 0, 0, 1, 1, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0],
        [8, 7, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2],
        [9, 9, 3, 3, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 0, 0, 1, 0, 0, 0, 1],
        [10, 20, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 2, 0, 0],
        [11, 6, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 0, 0, 1, 0]
      ] },
      { d: '2026-05-24', rd: 'Quarterfinal', opp: 'Team Cedar', them: 62, box: [
        [0, 28, 2, 2, 0, 0, 0, 0, 0, 1, 1, 3, 1, 1, 0, 2, 5, 3, 0, 1, 2],
        [1, 26, 4, 5, 0, 2, 0, 1, 0, 2, 1, 5, 2, 2, 0, 1, 5, 2, 0, 2, 1],
        [2, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 2, 1, 1, 0, 0],
        [3, 23, 0, 1, 0, 0, 0, 1, 1, 1, 2, 4, 2, 2, 0, 1, 0, 2, 0, 1, 1],
        [4, 23, 1, 1, 1, 1, 1, 2, 0, 0, 0, 1, 0, 1, 0, 2, 1, 1, 0, 1, 2],
        [5, 14, 3, 4, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 2, 0, 2, 1, 2],
        [6, 11, 1, 1, 2, 2, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0],
        [7, 6, 4, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [10, 23, 0, 3, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 5, 8, 3, 0, 1, 1, 2]
      ] },
      { d: '2026-05-25', rd: 'Semifinal', opp: 'Team Granite', them: 70, box: [
        [0, 25, 2, 2, 0, 1, 0, 0, 1, 1, 0, 2, 2, 2, 0, 1, 5, 1, 0, 1, 4],
        [1, 24, 1, 4, 0, 1, 0, 0, 0, 2, 1, 1, 1, 2, 0, 4, 3, 1, 0, 2, 3],
        [3, 21, 1, 1, 1, 1, 0, 2, 1, 1, 0, 1, 0, 0, 0, 1, 3, 0, 0, 0, 0],
        [4, 20, 0, 1, 0, 0, 0, 1, 2, 2, 1, 2, 1, 2, 1, 2, 1, 4, 0, 1, 1],
        [5, 16, 3, 6, 0, 0, 0, 0, 1, 1, 0, 0, 2, 2, 2, 3, 0, 1, 1, 2, 2],
        [6, 13, 0, 2, 1, 1, 0, 1, 0, 1, 1, 2, 1, 1, 0, 0, 1, 0, 0, 1, 0],
        [7, 8, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 2, 2, 0, 3, 1, 2, 0, 0, 2],
        [8, 6, 0, 2, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2],
        [9, 9, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 2, 0, 0, 1, 2, 1],
        [10, 18, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 10, 0, 0, 3, 2, 1]
      ] }
    ] },
    { name: 'July Showcase', start: '2026-07-10', days: 3, games: [
      { d: '2026-07-10', rd: 'Showcase game', opp: 'Team Riverbend', them: 63, box: [
        [0, 26, 2, 4, 1, 2, 0, 1, 0, 0, 0, 1, 2, 3, 0, 2, 5, 1, 0, 3, 1],
        [1, 26, 5, 7, 3, 4, 1, 1, 0, 0, 2, 4, 2, 2, 0, 4, 0, 2, 0, 1, 5],
        [3, 23, 0, 0, 2, 2, 0, 0, 0, 3, 0, 1, 3, 3, 0, 1, 3, 0, 1, 1, 0],
        [4, 19, 2, 5, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 5, 1, 1, 1, 1, 1],
        [5, 16, 1, 2, 0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 4, 0, 0, 0, 1, 1],
        [6, 12, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 2, 2, 0, 2, 1, 1, 0, 0, 0],
        [7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        [9, 8, 1, 1, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0],
        [10, 17, 1, 5, 1, 2, 0, 0, 0, 0, 0, 0, 1, 2, 1, 2, 2, 0, 0, 1, 4],
        [11, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1]
      ] },
      { d: '2026-07-11', rd: 'Showcase game', opp: 'Team Northwind', them: 61, box: [
        [0, 27, 1, 2, 0, 0, 0, 1, 0, 3, 0, 1, 1, 1, 1, 5, 3, 0, 0, 3, 3],
        [1, 26, 4, 4, 1, 5, 0, 0, 1, 1, 1, 2, 2, 3, 0, 0, 2, 0, 0, 1, 2],
        [3, 24, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 2, 2, 0, 3, 1, 1, 0, 0, 0],
        [4, 21, 2, 6, 0, 2, 0, 0, 1, 1, 2, 3, 2, 2, 3, 4, 2, 3, 0, 0, 2],
        [5, 15, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 3, 3, 0, 0, 2, 1],
        [6, 10, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0, 1],
        [7, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [9, 7, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 0, 1, 0, 0, 0],
        [10, 19, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 3, 0, 1, 0, 1, 1],
        [11, 5, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0]
      ] },
      { d: '2026-07-11', rd: 'Showcase game', opp: 'Team Alder', them: 56, box: [
        [0, 18, 1, 2, 0, 1, 0, 1, 0, 0, 1, 2, 2, 3, 0, 0, 1, 1, 0, 3, 1],
        [1, 25, 3, 6, 1, 1, 0, 0, 1, 2, 2, 5, 3, 5, 0, 4, 3, 0, 2, 2, 3],
        [3, 20, 1, 2, 1, 2, 2, 3, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 1, 1],
        [4, 16, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 4, 4, 0, 0, 1, 2, 0, 2, 0],
        [5, 21, 3, 4, 0, 1, 0, 0, 0, 0, 0, 1, 2, 5, 1, 5, 0, 1, 0, 1, 2],
        [6, 15, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 0, 2, 0, 2, 3, 0, 0, 2, 0],
        [8, 10, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 2],
        [9, 11, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1],
        [10, 17, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 1, 2, 2, 2, 0, 0, 5],
        [11, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0]
      ] },
      { d: '2026-07-12', rd: 'Showcase game', opp: 'Team Lakeshore', them: 55, box: [
        [0, 24, 2, 3, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 7, 1, 0, 2, 0],
        [1, 22, 2, 4, 1, 2, 0, 0, 0, 0, 1, 1, 3, 4, 0, 3, 0, 1, 0, 4, 1],
        [3, 22, 2, 2, 1, 3, 1, 2, 0, 2, 0, 1, 3, 3, 0, 2, 5, 2, 0, 1, 0],
        [4, 23, 2, 3, 0, 0, 0, 0, 0, 1, 0, 3, 0, 0, 0, 2, 2, 2, 0, 3, 2],
        [5, 17, 4, 5, 1, 2, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 2],
        [6, 13, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
        [7, 6, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 1],
        [8, 7, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 1, 1],
        [9, 8, 1, 2, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0],
        [10, 18, 3, 3, 1, 1, 0, 0, 0, 0, 0, 0, 2, 2, 6, 4, 2, 0, 0, 2, 2]
      ] }
    ] },
    { name: 'Summer Finale', start: '2026-07-17', days: 3, games: [
      { d: '2026-07-17', rd: 'Pool play', opp: 'Team Meadow', them: 48, box: [
        [0, 22, 1, 3, 0, 1, 0, 0, 0, 0, 2, 4, 0, 0, 1, 5, 6, 2, 0, 2, 2],
        [1, 22, 1, 2, 3, 3, 0, 0, 0, 1, 2, 4, 0, 2, 0, 4, 4, 2, 0, 3, 0],
        [2, 10, 2, 2, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
        [3, 17, 4, 4, 0, 2, 0, 0, 1, 1, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [4, 19, 2, 3, 0, 4, 0, 0, 0, 1, 0, 1, 0, 1, 1, 4, 2, 0, 0, 0, 0],
        [5, 19, 0, 2, 0, 0, 0, 0, 0, 1, 0, 1, 4, 6, 6, 4, 1, 4, 0, 0, 1],
        [6, 16, 0, 0, 0, 1, 0, 0, 0, 0, 1, 3, 0, 0, 0, 1, 1, 2, 0, 0, 0],
        [7, 9, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1],
        [9, 12, 1, 2, 1, 2, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 2, 1, 2],
        [10, 14, 2, 6, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 3, 3, 1]
      ] },
      { d: '2026-07-18', rd: 'Pool play', opp: 'Team Tidewater', them: 58, box: [
        [0, 27, 0, 2, 0, 1, 0, 0, 0, 1, 2, 5, 2, 2, 0, 2, 3, 1, 0, 1, 1],
        [1, 23, 1, 3, 0, 2, 0, 1, 0, 0, 1, 6, 1, 1, 2, 3, 2, 0, 0, 1, 2],
        [2, 7, 1, 2, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 1, 1, 0, 0, 1],
        [3, 23, 0, 0, 2, 2, 1, 1, 0, 0, 2, 4, 2, 2, 0, 4, 3, 0, 0, 4, 2],
        [4, 22, 0, 3, 1, 1, 0, 1, 1, 2, 0, 0, 2, 2, 1, 1, 0, 2, 0, 0, 1],
        [5, 17, 1, 4, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 5, 2],
        [6, 12, 0, 1, 0, 1, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 1, 0, 2, 2, 2],
        [8, 7, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 1, 2, 0, 0, 0, 1],
        [10, 22, 4, 7, 1, 1, 0, 0, 0, 0, 0, 0, 2, 2, 1, 7, 0, 0, 2, 0, 0]
      ] },
      { d: '2026-07-18', rd: 'Quarterfinal', opp: 'Team Harbor', them: 64, box: [
        [0, 26, 2, 3, 1, 2, 0, 0, 1, 1, 0, 2, 0, 0, 0, 0, 6, 1, 0, 2, 2],
        [1, 22, 2, 3, 0, 3, 1, 3, 0, 0, 0, 1, 3, 3, 0, 3, 2, 1, 0, 0, 1],
        [3, 20, 0, 1, 1, 2, 1, 1, 1, 1, 2, 5, 0, 0, 0, 1, 0, 2, 0, 1, 0],
        [4, 20, 3, 4, 2, 3, 0, 0, 0, 0, 1, 1, 0, 2, 2, 4, 0, 3, 1, 4, 2],
        [5, 17, 3, 6, 0, 1, 0, 0, 0, 0, 0, 0, 3, 3, 0, 1, 2, 0, 0, 0, 0],
        [6, 12, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 5, 0, 2, 0, 0, 2],
        [7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 1, 1, 0, 2, 1],
        [9, 10, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 0, 2, 0, 0, 2, 0, 0],
        [10, 20, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 4, 1, 1, 0, 2, 3],
        [11, 6, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 2, 0, 0, 1, 1]
      ] },
      { d: '2026-07-19', rd: 'Semifinal', opp: 'Team Ironwood', them: 53, box: [
        [0, 25, 2, 5, 0, 1, 0, 0, 0, 0, 0, 1, 4, 4, 1, 1, 1, 3, 0, 3, 1],
        [1, 21, 3, 5, 0, 1, 0, 0, 0, 0, 2, 5, 0, 0, 0, 1, 1, 2, 0, 0, 2],
        [2, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        [3, 24, 1, 4, 1, 1, 0, 0, 1, 2, 1, 3, 2, 2, 0, 3, 2, 0, 0, 0, 2],
        [4, 19, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 2, 0, 1, 3, 0, 2, 0, 2],
        [5, 17, 4, 5, 0, 0, 0, 0, 0, 1, 0, 0, 2, 2, 0, 5, 0, 0, 0, 0, 0],
        [6, 12, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 1, 1, 0, 0],
        [8, 7, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 1, 1],
        [9, 9, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 2, 0, 0, 0, 2, 1],
        [10, 20, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 3, 1, 0, 3, 0, 0]
      ] },
      { d: '2026-07-19', rd: 'Final', opp: 'Team Granite', them: 63, box: [
        [0, 26, 1, 5, 1, 1, 0, 0, 0, 0, 2, 2, 1, 4, 0, 2, 2, 0, 0, 3, 0],
        [1, 31, 1, 5, 2, 7, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 2, 1, 0, 2, 0],
        [3, 23, 1, 1, 0, 2, 1, 1, 0, 0, 1, 2, 1, 2, 0, 1, 2, 2, 1, 2, 0],
        [4, 26, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 2, 6, 2, 3, 0, 1, 3],
        [5, 12, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4],
        [6, 10, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0],
        [7, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0],
        [10, 22, 5, 8, 1, 1, 0, 0, 0, 0, 0, 0, 0, 2, 2, 8, 1, 2, 0, 3, 4],
        [11, 4, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0]
      ] }
    ] }
  ],

  /* 2027, coming up. Sample dates and names. The list starts after the club's real tryouts (js/data.js). */
  next: [
    { name: 'Spring Tip Off', start: '2027-03-20', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'April Shootout', start: '2027-04-10', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'Spring Invitational', start: '2027-04-24', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'May Classic', start: '2027-05-08', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'Memorial Weekend Tournament', start: '2027-05-29', days: 3, note: 'Three days. Three pool games, then a bracket.' },
    { name: 'July Showcase', start: '2027-07-09', days: 3, note: 'Three days. Four showcase games, no bracket.' },
    { name: 'Summer Finale', start: '2027-07-23', days: 3, note: 'Three days. Pool play, then a bracket.' }
  ]
},

/* ---------- second sample team: Girls 8th Grade Sample ---------- */
{
  team: { id: 'sample-g8', g: 'G', level: 'youth', mark: '8th', name: 'Girls 8th Grade Sample', sub: '8th graders', season: 2026 },
  after: 'g8',
  tryLabel: 'Girls tryouts, 8th and 9th grade',
  nextNote: 'Youth teams play from mid March through June.',

  /* Fewer threes at this age, so the board asks for fewer attempts. */
  rules: { min3: 20, minGames: 14 },

  /* Pictures. The portraits are their own square file, img/sample/headshots-girls.jpg, 4 across and 3 down.
     sprite names the css class that points at it (css/site.css, .face-g i). */
  sprite: 'face-g',
  photo: 'sample/girls-team.jpg',
  action: [['sample/girls-action1.jpg', 'A jump shot'], ['sample/girls-action2.jpg', 'A drive'], ['sample/girls-action3.jpg', 'Team defense']],
  photoNote: 'Sample pictures, the same three on every player page for this team.',

  /* Wednesday trainings held this season. Each player's wed is how many she came to. */
  wedHeld: 15,

  /* The 12 invented players, in roster order. Same rule as the boys:
     i    = the player's roster index. Every box score line below starts with it. It is the ONLY thing that ties a player to her stats.
     face = which cell of img/sample/headshots-girls.jpg is her portrait: 0 to 11, left to right, top to bottom (0 1 2 3 / 4 5 6 7 / 8 9 10 11).
     Change face to match the picture. Never change i.
     makes = her Only Makes tracker: goal is her weekly target, weeks are her makes in each of four weeks. The month total is added up when the page is drawn.
     wed   = Wednesday trainings she came to, out of wedHeld. */
  players: [
    { i: 0, face: 2, num: 2, name: 'Nora Lindahl', pos: 'Guard', p: 'G', year: 2030, ht: '5\'3"', makes: { goal: 250, weeks: [211, 206, 223, 267] }, wed: 12,
      bio: 'Point guard. Nora handles the press, gets the ball to the right side of the floor and talks on defense.' },
    { i: 1, face: 1, num: 4, name: 'Jada Pemberton', pos: 'Guard', p: 'G', year: 2030, ht: '5\'5"', makes: { goal: 250, weeks: [201, 268, 248, 300] }, wed: 11,
      bio: 'The first option on this sample team. Jada attacks the basket off the dribble and gets to the free throw line.' },
    { i: 2, face: 8, num: 5, name: 'Lucy Tran', pos: 'Guard', p: 'G', year: 2030, ht: '5\'1"', makes: { goal: 200, weeks: [221, 182, 183, 201] }, wed: 13,
      bio: 'Backup point guard. Lucy changes the pace off the bench and picks up the ball the length of the floor.' },
    { i: 3, face: 0, num: 10, name: 'Tessa Morrow', pos: 'Guard', p: 'G', year: 2030, ht: '5\'6"', makes: { goal: 300, weeks: [330, 259, 271, 334] }, wed: 13,
      bio: 'The shooter. Tessa gets her feet set early and takes most of her shots from behind the line.' },
    { i: 4, face: 4, num: 11, name: 'Camila Ortega', pos: 'Guard and forward', p: 'G/F', year: 2030, ht: '5\'7"', makes: { goal: 200, weeks: [169, 170, 181, 230] }, wed: 15,
      bio: 'A wing who plays the passing lanes. Camila turns steals into layups and rebounds from the perimeter.' },
    { i: 5, face: 6, num: 12, name: 'Maya Thornton', pos: 'Forward', p: 'F', year: 2030, ht: '5\'8"', makes: { goal: 200, weeks: [176, 213, 176, 192] }, wed: 14,
      bio: 'Forward. Maya works the baseline, finishes with either hand and goes after offensive rebounds.' },
    { i: 6, face: 11, num: 14, name: 'Priya Raman', pos: 'Guard', p: 'G', year: 2030, ht: '5\'4"', makes: { goal: 300, weeks: [323, 310, 320, 315] }, wed: 14,
      bio: 'A guard off the bench who spaces the floor. Priya is ready to shoot when the ball swings to her.' },
    { i: 7, face: 10, num: 20, name: 'Zoe Halvorsen', pos: 'Forward', p: 'F', year: 2030, ht: '5\'9"', makes: { goal: 150, weeks: [139, 141, 173, 138] }, wed: 13,
      bio: 'A forward off the bench. Zoe sets screens, boxes out and runs the floor.' },
    { i: 8, face: 7, num: 22, name: 'Elise Navarro', pos: 'Forward', p: 'F', year: 2030, ht: '5\'7"', makes: { goal: 150, weeks: [146, 137, 128, 163] }, wed: 13,
      bio: 'A forward at the end of the rotation. Elise brings energy on defense and goes after loose balls.' },
    { i: 9, face: 9, num: 23, name: 'Naomi Fairbanks', pos: 'Forward', p: 'F', year: 2030, ht: '5\'10"', makes: { goal: 150, weeks: [135, 158, 131, 148] }, wed: 15,
      bio: 'Backup post. Naomi seals her defender, rebounds in traffic and changes shots at the rim.' },
    { i: 10, face: 5, num: 32, name: 'Hannah Sutter', pos: 'Center', p: 'C', year: 2030, ht: '5\'11"', makes: { goal: 150, weeks: [126, 158, 141, 151] }, wed: 15,
      bio: 'Center. Hannah scores around the basket, owns the defensive glass and gets the outlet pass out quickly.' },
    { i: 11, face: 3, num: 33, name: 'Ruby Delgado', pos: 'Guard', p: 'G', year: 2030, ht: '5\'2"', makes: { goal: 200, weeks: [199, 168, 199, 225] }, wed: 13,
      bio: 'A guard learning the point. Ruby plays hard in short stretches and keeps the ball moving.' }
  ],

  note: 'We went {w} and {l} and won {titles}. {scorer} led us at {ppg} points a game, {passer} handed out {apg} assists a game, and {shooter} made {tpm} threes at {tpp} percent. All {n} girls played in at least {mingp} games.',

  /* The 2026 season. Same line format as the boys. Games are 28 minutes. */
  events: [
    { name: 'Spring Opener', start: '2026-03-14', days: 2, games: [
      { d: '2026-03-14', rd: 'Pool play', opp: 'Team Maple', them: 31, box: [
        [0, 19, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 4, 1, 0, 4, 1],
        [1, 23, 4, 12, 1, 2, 0, 0, 0, 0, 0, 1, 2, 6, 0, 2, 0, 3, 0, 4, 0],
        [3, 16, 0, 0, 1, 3, 0, 1, 1, 1, 0, 1, 1, 2, 1, 1, 1, 0, 0, 0, 1],
        [4, 18, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 1, 3, 0, 2, 0, 2, 2],
        [5, 14, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 3, 1, 0, 0, 0, 2, 3],
        [6, 10, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 2, 0, 0, 0, 2, 0],
        [7, 7, 1, 1, 0, 0, 0, 1, 0, 0, 0, 2, 1, 2, 0, 1, 0, 0, 0, 1, 0],
        [8, 7, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 1],
        [9, 8, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 1, 0, 0, 1],
        [10, 18, 1, 2, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3, 1, 1, 0, 0, 2]
      ] },
      { d: '2026-03-14', rd: 'Pool play', opp: 'Team Birch', them: 40, box: [
        [0, 19, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 0, 0, 0, 3, 1, 1, 0, 2, 0],
        [1, 24, 1, 5, 1, 3, 0, 0, 1, 2, 1, 2, 0, 0, 1, 1, 0, 1, 0, 3, 0],
        [2, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 3, 1],
        [3, 18, 0, 0, 0, 1, 1, 2, 0, 0, 0, 1, 2, 2, 0, 7, 1, 1, 0, 3, 2],
        [4, 17, 1, 2, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 3, 1, 5, 0, 2, 0],
        [5, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 3, 1, 0, 0, 0, 1],
        [6, 11, 0, 0, 0, 2, 0, 0, 0, 0, 1, 3, 2, 3, 1, 0, 1, 2, 0, 0, 0],
        [10, 21, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 8, 0, 0, 1, 3, 3],
        [11, 5, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0]
      ] },
      { d: '2026-03-15', rd: 'Quarterfinal', opp: 'Team Willow', them: 36, box: [
        [0, 19, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 4, 1, 3, 0, 1, 1],
        [1, 22, 5, 8, 0, 2, 1, 1, 0, 0, 0, 1, 3, 3, 0, 4, 3, 0, 0, 2, 1],
        [2, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        [3, 17, 1, 1, 0, 1, 2, 2, 0, 1, 1, 3, 0, 0, 0, 0, 0, 1, 0, 0, 1],
        [4, 17, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 2, 1, 1, 1, 1, 1, 3, 1],
        [5, 13, 0, 2, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3, 0, 0, 0, 3, 2],
        [6, 12, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0],
        [7, 7, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 0, 0, 0, 0, 0],
        [9, 8, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 4, 2, 0, 0, 1, 0, 1],
        [10, 18, 2, 3, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 4, 0, 0, 0, 3, 1]
      ] },
      { d: '2026-03-15', rd: 'Semifinal', opp: 'Team Aspen', them: 42, box: [
        [0, 20, 2, 3, 0, 0, 0, 0, 0, 1, 0, 1, 2, 2, 0, 4, 4, 1, 0, 5, 0],
        [1, 21, 1, 3, 0, 0, 0, 0, 0, 0, 0, 1, 3, 4, 1, 8, 1, 0, 0, 3, 3],
        [3, 19, 1, 1, 1, 1, 0, 1, 0, 1, 1, 4, 0, 0, 0, 0, 0, 1, 0, 2, 4],
        [4, 16, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 2, 1, 0, 0, 1, 0],
        [5, 14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 5, 1, 4, 0, 2, 0],
        [6, 12, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [8, 6, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0],
        [9, 9, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 1, 0, 0, 0, 2, 2],
        [10, 17, 1, 5, 2, 3, 0, 0, 0, 0, 0, 0, 1, 2, 4, 4, 1, 0, 0, 2, 2],
        [11, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0]
      ] }
    ] },
    { name: 'Spring Jamboree', start: '2026-03-28', days: 2, games: [
      { d: '2026-03-28', rd: 'Pool play', opp: 'Team Sage', them: 29, box: [
        [0, 17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 2, 2, 0, 1, 0],
        [1, 19, 5, 6, 1, 4, 0, 0, 0, 1, 0, 1, 2, 2, 2, 1, 1, 2, 1, 1, 0],
        [2, 9, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0],
        [3, 17, 0, 1, 0, 1, 1, 1, 1, 2, 0, 0, 2, 2, 1, 2, 2, 1, 0, 1, 1],
        [4, 14, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 4, 0, 0, 0, 1, 2],
        [5, 17, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 4, 5, 2, 2, 0, 0, 0, 1, 2],
        [6, 13, 2, 2, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 6, 2],
        [7, 9, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [9, 11, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 1, 2, 1],
        [10, 14, 4, 7, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 1, 4, 1, 0, 1, 2, 3]
      ] },
      { d: '2026-03-28', rd: 'Pool play', opp: 'Team Heron', them: 34, box: [
        [0, 19, 0, 3, 0, 0, 0, 0, 0, 0, 2, 2, 2, 2, 0, 1, 5, 0, 0, 1, 2],
        [1, 20, 4, 6, 0, 1, 0, 0, 0, 0, 1, 2, 3, 4, 0, 3, 1, 2, 0, 4, 2],
        [2, 8, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0],
        [3, 19, 0, 0, 1, 1, 0, 2, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 2, 1],
        [4, 19, 3, 7, 0, 2, 0, 1, 0, 0, 0, 0, 1, 2, 1, 3, 2, 3, 0, 2, 2],
        [5, 14, 3, 4, 0, 1, 0, 0, 0, 0, 0, 0, 1, 3, 0, 4, 0, 0, 0, 1, 2],
        [6, 11, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1],
        [7, 8, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 2, 0],
        [10, 16, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 4, 0, 3, 1, 2, 3],
        [11, 6, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 1]
      ] },
      { d: '2026-03-29', rd: 'Semifinal', opp: 'Team Osprey', them: 35, box: [
        [0, 21, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 2, 0, 2, 2, 0, 0, 4, 2],
        [1, 22, 1, 6, 1, 2, 0, 0, 0, 0, 0, 4, 2, 3, 0, 1, 1, 2, 0, 4, 0],
        [3, 20, 0, 1, 0, 1, 0, 1, 1, 2, 0, 1, 0, 1, 0, 0, 2, 0, 0, 0, 3],
        [4, 20, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 4, 4, 0, 2, 1, 0, 0, 1, 1],
        [5, 12, 0, 1, 1, 2, 0, 0, 0, 0, 0, 0, 1, 2, 1, 3, 0, 0, 1, 1, 0],
        [6, 9, 0, 2, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 2, 0, 0, 0],
        [7, 6, 1, 3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1, 2, 2, 0],
        [9, 6, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1],
        [10, 19, 2, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 5, 0, 1, 0, 3, 0],
        [11, 5, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1]
      ] },
      { d: '2026-03-29', rd: 'Final', opp: 'Team Birch', them: 46, box: [
        [0, 21, 2, 2, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 3, 6, 1, 0, 3, 2],
        [1, 21, 1, 3, 0, 1, 0, 1, 0, 0, 0, 0, 1, 2, 1, 0, 1, 2, 0, 2, 1],
        [2, 7, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 2, 0],
        [3, 19, 0, 1, 0, 1, 2, 2, 1, 2, 0, 0, 1, 1, 0, 6, 0, 0, 2, 3, 0],
        [4, 17, 1, 2, 2, 3, 0, 0, 0, 0, 0, 1, 1, 2, 0, 4, 1, 3, 0, 1, 0],
        [5, 14, 1, 2, 1, 2, 0, 0, 0, 0, 0, 0, 1, 2, 1, 5, 0, 2, 2, 2, 0],
        [6, 11, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
        [9, 8, 0, 2, 0, 1, 0, 0, 0, 0, 0, 0, 1, 3, 1, 0, 1, 0, 0, 0, 2],
        [10, 17, 1, 1, 1, 3, 0, 0, 0, 0, 0, 0, 3, 4, 1, 4, 1, 0, 2, 1, 1],
        [11, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0]
      ] }
    ] },
    { name: 'April Round Robin', start: '2026-04-18', days: 2, games: [
      { d: '2026-04-18', rd: 'Round robin', opp: 'Team Marigold', them: 39, box: [
        [0, 21, 0, 0, 1, 3, 0, 0, 0, 0, 0, 0, 1, 2, 0, 3, 2, 2, 1, 2, 0],
        [1, 21, 1, 4, 1, 1, 0, 0, 0, 0, 0, 1, 1, 2, 0, 4, 2, 2, 0, 2, 0],
        [2, 8, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1],
        [3, 19, 2, 3, 1, 1, 0, 0, 1, 3, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
        [4, 17, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 3, 1, 0, 1, 0, 1],
        [6, 13, 1, 2, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 3],
        [7, 8, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 2, 0, 0, 0, 0, 1],
        [8, 6, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2],
        [9, 9, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 1, 3, 0, 2, 1, 1, 2, 1, 2],
        [10, 18, 0, 3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 1, 2, 3]
      ] },
      { d: '2026-04-18', rd: 'Round robin', opp: 'Team Clover', them: 33, box: [
        [0, 20, 0, 3, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 0, 0, 3, 2, 0, 2, 1],
        [1, 18, 2, 2, 0, 1, 0, 0, 0, 1, 0, 0, 3, 6, 1, 2, 0, 0, 0, 4, 2],
        [2, 11, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 1, 2, 0, 3, 1],
        [3, 18, 1, 2, 0, 0, 0, 0, 0, 1, 1, 2, 1, 2, 0, 1, 2, 2, 0, 1, 0],
        [4, 16, 3, 4, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 2, 0, 2, 1, 2, 0],
        [6, 14, 1, 1, 0, 1, 1, 2, 0, 0, 0, 0, 1, 1, 0, 2, 1, 1, 0, 2, 2],
        [7, 9, 1, 2, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 2],
        [9, 12, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 0, 0, 0, 1, 3],
        [10, 15, 2, 5, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 4, 0, 2, 2, 1, 1],
        [11, 7, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
      ] },
      { d: '2026-04-19', rd: 'Round robin', opp: 'Team Fern', them: 38, box: [
        [0, 19, 1, 2, 0, 1, 0, 0, 0, 0, 0, 1, 2, 2, 2, 0, 3, 4, 0, 3, 3],
        [1, 25, 0, 6, 2, 3, 0, 1, 0, 0, 0, 0, 3, 3, 0, 4, 2, 2, 1, 3, 2],
        [3, 22, 1, 1, 3, 4, 0, 3, 0, 0, 2, 5, 2, 2, 0, 3, 0, 2, 0, 1, 5],
        [4, 19, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 2, 4, 4, 1, 1, 0, 0, 1],
        [6, 13, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 2, 2, 0, 2, 1, 1, 1, 2, 0],
        [7, 8, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1],
        [8, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 0, 1],
        [9, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 3, 0, 1, 0, 0, 1],
        [10, 19, 1, 2, 1, 1, 0, 0, 0, 0, 0, 0, 2, 4, 1, 1, 0, 0, 2, 3, 1]
      ] },
      { d: '2026-04-19', rd: 'Round robin', opp: 'Team Aspen', them: 37, box: [
        [0, 21, 1, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 2, 0, 1, 2, 2, 0, 4, 0],
        [1, 22, 2, 4, 1, 1, 0, 0, 0, 0, 1, 3, 2, 2, 1, 0, 3, 1, 0, 0, 1],
        [2, 7, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 2, 0, 0, 0, 1, 0, 1, 1],
        [3, 21, 1, 4, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 4, 2, 1, 0, 3, 2],
        [4, 19, 1, 3, 0, 1, 0, 0, 0, 0, 0, 1, 0, 2, 2, 1, 1, 5, 0, 3, 0],
        [6, 11, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        [7, 7, 2, 3, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 2, 0, 0, 0],
        [8, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 1, 0, 0, 0, 1],
        [10, 21, 2, 6, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 5, 6, 0, 0, 1, 0, 0],
        [11, 6, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2]
      ] }
    ] },
    { name: 'May Day Tournament', start: '2026-05-02', days: 2, games: [
      { d: '2026-05-02', rd: 'Pool play', opp: 'Team Pebble', them: 30, box: [
        [0, 17, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 5, 1, 1, 0, 2, 1],
        [1, 21, 4, 4, 0, 0, 0, 1, 0, 0, 0, 3, 2, 3, 2, 3, 0, 0, 0, 4, 3],
        [3, 16, 1, 2, 0, 2, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [4, 14, 0, 1, 2, 2, 0, 1, 0, 0, 0, 1, 2, 2, 1, 1, 1, 0, 0, 1, 1],
        [5, 18, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 2, 3, 3, 0, 1, 0, 0, 1, 1],
        [6, 16, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 2, 0, 3, 1, 2, 0, 0, 3],
        [8, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        [9, 10, 3, 6, 0, 1, 0, 0, 0, 0, 0, 0, 2, 2, 1, 2, 0, 0, 0, 2, 0],
        [10, 13, 2, 2, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 0, 2, 1],
        [11, 8, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 1, 0]
      ] },
      { d: '2026-05-02', rd: 'Pool play', opp: 'Team Lupine', them: 32, box: [
        [0, 19, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 1, 1, 3, 1, 0, 3, 1],
        [1, 22, 5, 7, 0, 6, 0, 0, 0, 0, 0, 1, 1, 1, 1, 3, 0, 1, 0, 1, 3],
        [3, 19, 1, 1, 2, 4, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 3, 1, 0, 6, 0],
        [4, 19, 0, 1, 1, 1, 0, 1, 0, 0, 1, 2, 1, 2, 0, 2, 1, 2, 0, 2, 0],
        [5, 14, 0, 3, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 8, 2, 0, 0, 3, 3],
        [6, 11, 0, 1, 0, 2, 0, 0, 1, 1, 0, 1, 0, 0, 0, 2, 1, 0, 0, 1, 0],
        [7, 7, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 0],
        [8, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1],
        [9, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 0],
        [10, 16, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 1, 6, 0, 2, 0, 1, 1]
      ] },
      { d: '2026-05-03', rd: 'Semifinal', opp: 'Team Heron', them: 39, box: [
        [0, 19, 1, 2, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 3, 1, 0, 2, 0],
        [1, 20, 1, 3, 1, 3, 0, 0, 0, 0, 4, 5, 1, 3, 0, 2, 0, 2, 0, 3, 1],
        [3, 20, 0, 1, 0, 0, 2, 2, 0, 3, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        [4, 17, 2, 3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 2, 1, 0, 1, 1],
        [5, 16, 1, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 2, 0, 0, 1],
        [6, 12, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 0, 1, 1, 2, 0, 0, 0],
        [7, 6, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 1, 0, 0, 0],
        [9, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 2, 1, 1, 0, 0, 1],
        [10, 17, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 6, 0, 0, 3, 3, 1],
        [11, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 3, 1]
      ] },
      { d: '2026-05-03', rd: 'Final', opp: 'Team Marigold', them: 34, box: [
        [0, 18, 3, 3, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 2, 3, 0, 3, 0],
        [1, 20, 1, 6, 0, 2, 0, 1, 0, 0, 0, 0, 1, 3, 1, 5, 2, 5, 0, 3, 1],
        [3, 19, 0, 1, 0, 0, 0, 0, 0, 0, 2, 4, 2, 2, 0, 5, 0, 2, 0, 1, 1],
        [4, 18, 1, 4, 0, 1, 0, 0, 0, 1, 0, 1, 4, 4, 1, 0, 0, 5, 0, 2, 1],
        [5, 14, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 2, 4, 2, 2, 0, 0, 0, 2, 2],
        [6, 11, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 2, 0],
        [7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 2, 0],
        [8, 6, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0],
        [9, 9, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0],
        [10, 18, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 1, 3, 2]
      ] }
    ] },
    { name: 'Spring Championship', start: '2026-05-16', days: 2, games: [
      { d: '2026-05-16', rd: 'Pool play', opp: 'Team Sparrow', them: 35, box: [
        [0, 21, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 6, 2],
        [1, 23, 2, 6, 1, 3, 1, 1, 1, 2, 0, 3, 4, 4, 0, 0, 1, 2, 1, 3, 1],
        [2, 7, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 2, 1, 0, 0, 0],
        [3, 18, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 2, 0, 1, 0, 0, 0],
        [4, 17, 0, 2, 0, 0, 1, 1, 0, 0, 1, 2, 2, 4, 2, 7, 0, 2, 0, 3, 0],
        [5, 15, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        [6, 9, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2],
        [9, 9, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 0],
        [10, 16, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 1, 0, 2, 1],
        [11, 5, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1]
      ] },
      { d: '2026-05-16', rd: 'Pool play', opp: 'Team Larkspur', them: 38, box: [
        [0, 18, 0, 4, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 5, 3, 3, 0, 0, 0],
        [1, 19, 1, 5, 1, 1, 1, 1, 0, 0, 0, 0, 2, 2, 0, 1, 1, 0, 0, 2, 1],
        [3, 19, 1, 1, 0, 0, 0, 1, 0, 1, 0, 4, 0, 2, 1, 1, 0, 1, 0, 2, 0],
        [4, 19, 3, 3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 1, 1, 1, 1],
        [5, 15, 1, 2, 0, 1, 0, 1, 0, 0, 0, 0, 1, 2, 3, 3, 0, 1, 0, 0, 2],
        [6, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 0, 0, 0, 0, 0, 2, 1],
        [7, 7, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
        [8, 6, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
        [9, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 0, 0, 2, 2, 1],
        [10, 17, 4, 4, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 4, 6, 1, 0, 1, 2, 1]
      ] },
      { d: '2026-05-17', rd: 'Quarterfinal', opp: 'Team Brook', them: 33, box: [
        [0, 21, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 2, 1, 2, 1, 0, 0, 5, 0],
        [1, 20, 2, 2, 0, 0, 0, 0, 0, 0, 1, 1, 3, 3, 1, 5, 3, 1, 0, 2, 2],
        [2, 7, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0],
        [3, 17, 0, 0, 1, 2, 0, 0, 1, 1, 1, 1, 0, 0, 0, 3, 4, 2, 0, 1, 0],
        [4, 21, 0, 2, 0, 1, 0, 1, 0, 0, 0, 2, 1, 2, 2, 5, 0, 0, 0, 1, 1],
        [5, 16, 1, 2, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 4, 1],
        [6, 13, 2, 2, 1, 2, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 1, 0, 0, 3, 0],
        [7, 8, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 2, 1, 0, 0, 1, 1],
        [10, 17, 2, 5, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 1, 4, 0, 0, 0, 1, 2]
      ] },
      { d: '2026-05-17', rd: 'Semifinal', opp: 'Team Birch', them: 45, box: [
        [0, 19, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 4, 6, 0, 1, 2, 0, 1, 0, 0],
        [1, 20, 2, 2, 2, 3, 0, 0, 0, 0, 0, 2, 1, 3, 0, 2, 0, 1, 0, 2, 1],
        [2, 8, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 2, 2, 0, 0, 1, 0],
        [3, 19, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2],
        [4, 19, 1, 2, 0, 1, 0, 2, 0, 1, 0, 1, 2, 2, 0, 2, 2, 5, 0, 3, 3],
        [5, 17, 3, 6, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 3, 2, 0, 0, 2, 1],
        [6, 10, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0],
        [9, 9, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 2],
        [10, 19, 1, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 10, 1, 1, 2, 2, 1]
      ] }
    ] },
    { name: 'June Jam', start: '2026-06-06', days: 2, games: [
      { d: '2026-06-06', rd: 'Pool play', opp: 'Team Thistle', them: 37, box: [
        [0, 17, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 0, 0, 8, 3, 0, 1, 0],
        [1, 19, 3, 4, 0, 1, 0, 0, 0, 0, 1, 1, 1, 2, 1, 2, 1, 1, 0, 6, 1],
        [3, 16, 2, 4, 0, 1, 0, 0, 0, 0, 0, 2, 3, 3, 0, 0, 1, 0, 0, 0, 2],
        [4, 14, 3, 4, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
        [5, 18, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 1, 2, 2, 2, 0],
        [6, 16, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 2, 0, 3, 0, 1, 0, 1, 0],
        [7, 10, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 1, 2],
        [8, 7, 1, 3, 1, 2, 0, 0, 0, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 1, 1],
        [9, 10, 0, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 0, 0, 0, 0, 0],
        [10, 13, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 1, 2, 1, 8, 1, 0, 0, 0, 2]
      ] },
      { d: '2026-06-06', rd: 'Pool play', opp: 'Team Starling', them: 42, box: [
        [0, 18, 2, 2, 0, 1, 0, 1, 0, 0, 0, 0, 1, 2, 1, 1, 2, 0, 0, 3, 1],
        [1, 23, 3, 9, 0, 1, 0, 1, 0, 2, 1, 3, 3, 3, 2, 4, 1, 2, 0, 1, 3],
        [2, 8, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1],
        [3, 20, 0, 2, 0, 1, 1, 3, 1, 1, 0, 1, 0, 0, 0, 4, 2, 3, 0, 1, 0],
        [4, 19, 0, 3, 0, 1, 0, 0, 0, 0, 1, 1, 0, 2, 3, 3, 1, 3, 1, 3, 0],
        [5, 16, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 2, 2, 1, 11, 0, 0, 0, 2, 1],
        [6, 13, 2, 2, 0, 1, 0, 0, 0, 0, 0, 1, 1, 2, 1, 0, 0, 0, 0, 1, 0],
        [7, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 2, 0, 0, 0, 2, 1],
        [10, 16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0, 0, 1, 0, 3]
      ] },
      { d: '2026-06-07', rd: 'Quarterfinal', opp: 'Team Osprey', them: 41, box: [
        [0, 17, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 2, 0, 2, 1],
        [1, 19, 2, 4, 0, 2, 0, 0, 0, 1, 0, 2, 0, 0, 0, 3, 0, 1, 0, 3, 2],
        [2, 7, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
        [3, 18, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 2, 3, 0, 2, 0, 1, 0, 2, 2],
        [4, 19, 3, 3, 0, 0, 0, 0, 0, 0, 0, 1, 4, 4, 0, 2, 3, 4, 0, 0, 1],
        [5, 15, 2, 5, 0, 2, 0, 0, 0, 0, 0, 0, 2, 5, 1, 2, 0, 1, 0, 0, 2],
        [6, 12, 0, 1, 0, 2, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 2, 1, 0, 0, 0],
        [8, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 3, 0, 0, 0, 1, 0],
        [9, 8, 0, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 0, 3, 0],
        [10, 18, 1, 2, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 3, 6, 0, 1, 1, 4, 3]
      ] }
    ] },
    { name: 'June Finale', start: '2026-06-20', days: 2, games: [
      { d: '2026-06-20', rd: 'Pool play', opp: 'Team Hazel', them: 28, box: [
        [0, 18, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0, 3, 2, 1, 0, 2, 0],
        [1, 18, 1, 4, 1, 3, 0, 2, 1, 1, 1, 1, 1, 2, 0, 1, 2, 0, 0, 0, 1],
        [3, 14, 1, 4, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 2, 0],
        [4, 14, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 3, 1, 0, 0, 2, 1],
        [5, 21, 1, 3, 1, 3, 0, 0, 0, 0, 0, 0, 4, 4, 0, 7, 0, 2, 1, 1, 1],
        [6, 14, 1, 1, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 3, 0],
        [7, 11, 2, 4, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 4, 2, 1, 1, 1, 0, 2],
        [9, 9, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 0, 0, 0, 3, 1],
        [10, 14, 0, 2, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 2, 6, 0, 0, 0, 2, 0],
        [11, 7, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 2, 0, 1, 1]
      ] },
      { d: '2026-06-20', rd: 'Pool play', opp: 'Team Larkspur', them: 35, box: [
        [0, 19, 0, 2, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 0, 3, 2, 1, 0, 2, 0],
        [1, 19, 3, 6, 1, 2, 0, 0, 0, 0, 0, 3, 1, 2, 0, 6, 1, 1, 0, 1, 3],
        [3, 22, 1, 1, 0, 3, 0, 0, 0, 0, 2, 3, 0, 0, 1, 0, 2, 2, 0, 0, 0],
        [4, 17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 4, 2],
        [5, 17, 0, 2, 1, 2, 0, 0, 0, 1, 0, 0, 1, 2, 3, 1, 2, 2, 0, 0, 0],
        [6, 12, 0, 2, 1, 2, 0, 0, 0, 0, 1, 1, 0, 0, 0, 2, 1, 0, 0, 1, 0],
        [8, 7, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 0, 0, 1, 1, 0, 1, 0],
        [9, 8, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 0, 0, 0, 1, 0, 1],
        [10, 19, 3, 6, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 4, 6, 1, 2, 0, 0, 5]
      ] },
      { d: '2026-06-21', rd: 'Semifinal', opp: 'Team Aspen', them: 40, box: [
        [0, 21, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 4, 2, 3, 0, 4, 0],
        [1, 22, 4, 10, 1, 2, 0, 1, 0, 0, 0, 0, 3, 4, 1, 0, 1, 0, 0, 5, 2],
        [2, 6, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0],
        [3, 17, 2, 3, 0, 1, 0, 1, 0, 2, 0, 1, 0, 0, 0, 2, 1, 0, 0, 2, 0],
        [4, 18, 1, 3, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 2, 5, 1, 0, 0, 5, 1],
        [5, 17, 0, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 3, 2],
        [6, 10, 2, 2, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
        [7, 7, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 2, 1, 2, 0, 0, 0, 0, 1],
        [10, 17, 4, 6, 0, 1, 0, 0, 0, 0, 0, 0, 3, 4, 1, 0, 2, 2, 1, 2, 0],
        [11, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
      ] },
      { d: '2026-06-21', rd: 'Final', opp: 'Team Birch', them: 36, box: [
        [0, 19, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 5, 1, 0, 5, 0],
        [1, 21, 4, 8, 1, 4, 0, 0, 0, 0, 1, 3, 4, 5, 0, 1, 1, 2, 0, 3, 3],
        [3, 16, 0, 0, 0, 0, 0, 1, 1, 2, 2, 2, 0, 0, 0, 5, 0, 1, 0, 0, 1],
        [4, 19, 0, 5, 1, 1, 1, 1, 0, 0, 0, 0, 0, 3, 1, 3, 1, 5, 0, 2, 0],
        [5, 16, 0, 3, 0, 1, 0, 0, 0, 0, 0, 0, 1, 2, 2, 4, 0, 0, 0, 4, 5],
        [6, 12, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 3, 1, 0, 0, 0],
        [8, 7, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1, 0, 1, 0, 1, 0],
        [9, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 1, 0, 1, 0, 0, 0],
        [10, 17, 0, 3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 2, 3, 0, 0, 1, 4, 1],
        [11, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0]
      ] }
    ] }
  ],

  /* 2027, coming up. Sample dates and names. The list starts after the club's real girls tryouts (js/data.js). */
  next: [
    { name: 'Spring Opener', start: '2027-03-13', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'Spring Jamboree', start: '2027-03-27', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'April Round Robin', start: '2027-04-17', days: 2, note: 'Two days. Four round robin games, no bracket.' },
    { name: 'May Day Tournament', start: '2027-05-01', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'Spring Championship', start: '2027-05-15', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'June Jam', start: '2027-06-05', days: 2, note: 'Two days. Pool play, then a bracket.' },
    { name: 'June Finale', start: '2027-06-19', days: 2, note: 'Two days. Pool play, then a bracket.' }
  ]
}];
