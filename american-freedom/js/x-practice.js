/* American Freedom sample: Coach hub (practice.html). A fastpitch drill library and a practice planner.
   The 36 drills are standard softball drills written for this sample in plain words. "AF staff pick" is a sample
   label and is not tied to any real coach. Plans save on this device only, under af_practice.
   Also gives X.blocks.practiceTeaser(H) for the training page. Registers into window.AF_EXT; site.js passes H. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;
  var KEY = 'af_practice';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- categories and the groups used for "where the time goes" ---------- */
  var CATS = [['warm', 'Warm up and throwing'], ['hit', 'Hitting'], ['pitch', 'Pitching'], ['catch', 'Catching'], ['inf', 'Infield'], ['of', 'Outfield'], ['run', 'Baserunning'], ['def', 'Team defense'], ['cond', 'Conditioning']];
  var CN = {}; CATS.forEach(function (c) { CN[c[0]] = c[1]; });
  var GROUP = { inf: 'def', of: 'def', def: 'def', hit: 'off', run: 'off', pitch: 'bat', 'catch': 'bat', warm: 'body', cond: 'body' };
  var GROUPS = [['def', 'Defense'], ['off', 'Hitting and running'], ['bat', 'Pitchers and catchers'], ['body', 'Warm up and fitness'], ['free', 'Breaks and talks']];
  var GCOL = { def: '#0d283e', off: '#c4333e', bat: '#9cc8f0', body: '#c5d3e0', free: '#ffffff' };
  var AGEC = [8, 10, 12, 14, 16, 18];

  /* ---------- diagrams: a tiny drawing list turned into inline SVG (240 x 164) ---------- */
  var NV = '#0d283e', RD = '#c4333e', SK = '#9cc8f0';
  function rr(n) { return Math.round(n * 10) / 10; }
  function head(fx, fy, x, y, col) {
    var a = Math.atan2(y - fy, x - fx), L = 8, W = 4.4, bx = x - L * Math.cos(a), by = y - L * Math.sin(a), px = -Math.sin(a) * W, py = Math.cos(a) * W;
    return '<polygon points="' + rr(x) + ',' + rr(y) + ' ' + rr(bx + px) + ',' + rr(by + py) + ' ' + rr(bx - px) + ',' + rr(by - py) + '" fill="' + col + '"/>';
  }
  function line(it, col, dash) {
    var x1 = it[1], y1 = it[2], x2 = it[3], y2 = it[4], cur = it[5] != null, fx = cur ? it[5] : x1, fy = cur ? it[6] : y1;
    var a = Math.atan2(y2 - fy, x2 - fx), ex = x2 - 6 * Math.cos(a), ey = y2 - 6 * Math.sin(a);
    return '<path d="M' + x1 + ',' + y1 + (cur ? ' Q' + it[5] + ',' + it[6] + ' ' : ' L') + rr(ex) + ',' + rr(ey) + '" fill="none" stroke="' + col + '" stroke-width="2.2"' + (dash ? ' stroke-dasharray="5 4"' : ' stroke-linecap="round"') + '/>' + head(fx, fy, x2, y2, col);
  }
  function txt(x, y, s, anchor, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="8.5" font-weight="700" fill="' + (col || NV) + '" stroke="#eef3f8" stroke-width="3" paint-order="stroke">' + esc(s) + '</text>'; }
  function base(x, y) { return '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="8" height="8" transform="rotate(45 ' + x + ' ' + y + ')" fill="#fff" stroke="' + NV + '" stroke-width="1.5"/>'; }
  function plate(x, y) { return '<polygon points="' + (x - 6) + ',' + (y - 5) + ' ' + (x + 6) + ',' + (y - 5) + ' ' + (x + 6) + ',' + (y + 1) + ' ' + x + ',' + (y + 6) + ' ' + (x - 6) + ',' + (y + 1) + '" fill="#fff" stroke="' + NV + '" stroke-width="1.5"/>'; }
  function svg(list, label) {
    var vb = [0, 0, 240, 164];
    var out = list.map(function (it) {
      var k = it[0];
      if (k === 'V') { vb = it.slice(1); return ''; }
      if (k === 'F') return '<path d="M120,140 L8,33 M120,140 L232,33" stroke="' + NV + '" stroke-width="1.5" fill="none"/><path d="M8,33 Q120,-14 232,33" fill="none" stroke="' + NV + '" stroke-width="2.5"/>' +
        '<path d="M120,140 L168,94 L120,48 L72,94 Z" fill="#fff" stroke="' + NV + '" stroke-width="1.5"/><circle cx="120" cy="96" r="7" fill="#fff" stroke="' + NV + '" stroke-width="1.2"/>' + base(168, 94) + base(120, 48) + base(72, 94) + plate(120, 140);
      if (k === 'p' || k === 'co') return '<circle cx="' + it[1] + '" cy="' + it[2] + '" r="9.5" fill="' + (k === 'co' ? RD : NV) + '" stroke="#fff" stroke-width="1.5"/><text x="' + it[1] + '" y="' + (it[2] + 3) + '" text-anchor="middle" font-size="' + ((k === 'co' ? 'CO' : it[3] || '').length > 1 ? 7 : 8.5) + '" font-weight="700" fill="#fff">' + esc(k === 'co' ? 'CO' : it[3] || '') + '</text>';
      if (k === 'o') return '<circle cx="' + it[1] + '" cy="' + it[2] + '" r="8" fill="#fff" stroke="' + NV + '" stroke-width="1.5" stroke-dasharray="3 2"/>';
      if (k === 'c') return '<polygon points="' + it[1] + ',' + (it[2] - 6) + ' ' + (it[1] + 5) + ',' + (it[2] + 4) + ' ' + (it[1] - 5) + ',' + (it[2] + 4) + '" fill="' + RD + '"/>';
      if (k === 'b') return line(it, RD, false);
      if (k === 'r') return line(it, NV, true);
      if (k === 'n') return '<rect x="' + it[1] + '" y="' + it[2] + '" width="' + it[3] + '" height="' + it[4] + '" rx="2" fill="' + SK + '" stroke="' + NV + '" stroke-width="1.5"/>';
      if (k === 't') return txt(it[1], it[2], it[3], it[4], it[5]);
      if (k === 'hp') return plate(it[1], it[2]);
      if (k === 'bs') return base(it[1], it[2]);
      if (k === 'ln') return '<path d="M' + it[1] + ',' + it[2] + ' L' + it[3] + ',' + it[4] + '" stroke="' + (it[6] || NV) + '" stroke-width="' + (it[5] ? 2 : 1.5) + '"' + (it[5] ? ' stroke-dasharray="4 3"' : '') + '/>';
      if (k === 'bx') return '<rect x="' + it[1] + '" y="' + it[2] + '" width="' + it[3] + '" height="' + it[4] + '" fill="#fff" stroke="' + NV + '" stroke-width="2"/>';
      if (k === 'tee') return '<circle cx="' + it[1] + '" cy="' + it[2] + '" r="5" fill="#fff" stroke="' + NV + '" stroke-width="2"/><circle cx="' + it[1] + '" cy="' + it[2] + '" r="2" fill="' + NV + '"/>';
      if (k === 'tg') return '<circle cx="' + it[1] + '" cy="' + it[2] + '" r="10" fill="#fff" stroke="' + RD + '" stroke-width="2.5"/><text x="' + it[1] + '" y="' + (it[2] + 3.5) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + RD + '">' + it[3] + '</text>';
      if (k === 'sq') return '<rect x="' + it[1] + '" y="' + it[2] + '" width="' + it[3] + '" height="' + it[4] + '" fill="' + it[5] + '" stroke="' + NV + '" stroke-width="1.5"/>';
      if (k === 'ft') return '<ellipse cx="' + it[1] + '" cy="' + it[2] + '" rx="4" ry="7" fill="' + NV + '"/>';
      return '';
    }).join('');
    return '<svg viewBox="' + vb.join(' ') + '" role="img" aria-label="' + esc(label) + '" font-family="Instrument Sans, system-ui, sans-serif"><rect x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '" fill="#eef3f8"/>' + out + '</svg>';
  }

  /* ---------- the drill library: standard fastpitch drills, written for this sample ---------- */
  var DRILLS = [
    { id: 'dyn', n: 'Dynamic warm up', c: 'warm', a: [8, 18], m: 10, pl: 'Whole team', eq: '8 cones',
      g: 'Gets legs, hips and arms loose before the first throw.',
      s: ['Set two lines of cones about 20 yards apart.', 'Players go out and back in lines: high knees, butt kicks, side shuffles, karaoke, walking lunges and arm circles.', 'Finish with two build up runs at about three quarter speed.'],
      pt: 'Do every move with purpose. A lazy warm up shows up in the first throws.',
      dg: [['c', 44, 40], ['c', 44, 72], ['c', 44, 104], ['c', 44, 136], ['c', 196, 40], ['c', 196, 72], ['c', 196, 104], ['c', 196, 136], ['p', 24, 40], ['p', 24, 72], ['p', 24, 104], ['p', 24, 136],
        ['r', 54, 40, 186, 40], ['r', 54, 72, 186, 72], ['r', 186, 104, 54, 104], ['r', 186, 136, 54, 136], ['t', 120, 20, 'About 20 yards']] },
    { id: 'throw', n: 'Throwing progression', c: 'warm', a: [8, 18], m: 10, pl: 'Partners', eq: 'One ball for each pair', pick: true,
      g: 'Builds the same clean throwing motion every day, from short to long.',
      s: ['Start 10 feet apart with wrist flips: the glove hand holds up the throwing elbow and the wrist snaps the ball to the partner.', 'Move to 20 feet on one knee, throwing side knee down. Turn the shoulders and throw.', 'Stand at 40 feet with the feet set, then finish at 60 feet with a step behind and a full throw.'],
      pt: 'Fingers on top of the ball and the elbow at shoulder height or higher on every throw.',
      dg: [['p', 20, 96, 'A'], ['o', 64, 96], ['o', 116, 96], ['o', 166, 96], ['p', 212, 96, 'B'], ['r', 72, 70, 204, 70],
        ['t', 64, 128, '10 ft'], ['t', 64, 140, 'Wrist flips'], ['t', 116, 128, '20 ft'], ['t', 116, 140, 'One knee'], ['t', 166, 128, '40 ft'], ['t', 166, 140, 'Feet set'], ['t', 212, 128, '60 ft'], ['t', 212, 140, 'Step behind'], ['t', 138, 58, 'Partner backs up']] },
    { id: 'long', n: 'Long toss', c: 'warm', a: [12, 18], m: 10, pl: 'Partners', eq: 'One ball for each pair',
      g: 'Builds arm strength and a long, loose arm path.',
      s: ['Start 60 feet apart.', 'After every two throws, the back partner takes three big steps back.', 'Go out to the longest distance where the throw still gets there on one hop, then work back in on a line.'],
      pt: 'Throw through your partner, not up to her. Use the legs and stay on a line.' },
    { id: 'quick', n: 'Quick hands race', c: 'warm', a: [8, 18], m: 5, pl: 'Partners', eq: 'One ball for each pair, a stopwatch',
      g: 'Speeds up the catch and the move to the throwing hand.',
      s: ['Partners stand 15 to 20 feet apart.', 'For 30 seconds, catch and throw back as fast as possible while counting catches out loud.', 'Rest, then try to beat the count in round two.'],
      pt: 'Catch the ball out front with two hands, close to the throwing shoulder.' },

    { id: 'tee', n: 'Three spot tee work', c: 'hit', a: [8, 18], m: 15, pl: '2 or 3 hitters per tee', eq: 'Tees, a net or fence, a bucket of balls per tee',
      g: 'Teaches where to make contact on inside, middle and outside pitches.',
      s: ['Set the tee out front for the inside pitch, even with the front foot for the middle pitch, and deeper over the plate for the outside pitch.', 'Ten swings at each spot. Hitters waiting their turn pick up balls.', 'Every ball should be a line drive into the middle of the net.'],
      pt: 'Same stance every swing. Let the spot of the tee decide where contact happens.',
      dg: [['V', 20, 6, 200, 158], ['n', 28, 14, 184, 10], ['hp', 120, 132], ['p', 92, 128, 'H'], ['tee', 112, 102], ['tee', 120, 114], ['tee', 128, 126], ['b', 110, 96, 64, 30], ['b', 120, 108, 120, 30], ['b', 130, 120, 176, 30],
        ['t', 102, 98, 'In', 'end'], ['t', 140, 114, 'Middle', 'start'], ['t', 138, 134, 'Away', 'start'], ['t', 120, 158, 'Right handed hitter shown']] },
    { id: 'soft', n: 'Side soft toss', c: 'hit', a: [8, 18], m: 10, pl: 'Partners', eq: 'A net, a bucket of balls',
      g: 'Lots of good swings in a small space.',
      s: ['The tosser kneels at an angle in front of the hitter, safely to the side, about 8 feet away.', 'Short, firm tosses to the front hip.', 'The hitter drives the ball into the net. Ten swings, then switch.'],
      pt: 'Hands stay inside the ball. The tosser puts every toss in the same spot.',
      dg: [['n', 16, 30, 10, 104], ['p', 140, 112, 'H'], ['p', 100, 62, 'T'], ['b', 104, 72, 120, 104], ['b', 120, 110, 32, 86], ['t', 152, 136, 'Hitter'], ['t', 100, 44, 'Tosser'], ['t', 76, 128, 'Toss to the front hip']] },
    { id: 'front', n: 'Front toss', c: 'hit', a: [10, 18], m: 15, pl: '1 hitter, 1 tosser, fielders if you have them', eq: 'L screen, a bucket of balls, helmets',
      g: 'Timing and pitch reading with real speed and location.',
      s: ['The tosser sits behind an L screen 20 to 25 feet from the plate.', 'Firm underhand tosses to the strike zone.', 'Each hitter takes 8 to 10 swings, then rotates. Later, the tosser calls inside or outside right before the toss.'],
      pt: 'See the ball early, stride on time, and keep the head still through contact.',
      dg: [['hp', 120, 140], ['p', 98, 136, 'H'], ['n', 104, 66, 34, 7], ['n', 131, 46, 7, 27], ['p', 116, 52, 'T'], ['b', 118, 64, 120, 130], ['b', 124, 132, 196, 22, 170, 70], ['t', 112, 100, '20 to 25 ft', 'end'], ['t', 76, 52, 'L screen']] },
    { id: 'twok', n: 'Two strike game', c: 'hit', a: [12, 18], m: 15, pl: 'Whole team, in two groups', eq: 'A pitching machine or an L screen, balls, helmets', pick: true,
      g: 'Teaches hitters to battle and put the ball in play.',
      s: ['Every hitter starts with an 0 and 2 count.', 'Choke up, widen the stance a little and shorten the swing.', 'Score it: 1 point for a ball in play, 2 for a line drive, nothing for a strikeout. The group with more points wins.'],
      pt: 'Protect the zone. A ball in play beats a strikeout every time.' },
    { id: 'bunt', n: 'Bunting zones', c: 'hit', a: [8, 18], m: 10, pl: 'A bunter, a tosser, a few fielders', eq: '6 cones, a bucket of balls, helmets',
      g: 'Puts the bunt exactly where the coach wants it.',
      s: ['Set cones in three zones down each foul line: short, middle and deep.', 'The coach calls a zone before each toss.', 'The bunter squares around or pivots, holds the bat at the top of the zone, and lands the ball in that zone.'],
      pt: 'Catch the ball with the bat. Bend the knees for a low pitch, never drop the barrel.',
      dg: [['ln', 120, 146, 14, 40], ['ln', 120, 146, 226, 40], ['hp', 120, 146], ['c', 106, 120], ['c', 86, 100], ['c', 66, 80], ['c', 134, 120], ['c', 154, 100], ['c', 174, 80],
        ['b', 116, 138, 90, 106], ['b', 124, 138, 150, 106], ['t', 92, 124, 'Short', 'end'], ['t', 72, 104, 'Middle', 'end'], ['t', 52, 84, 'Deep', 'end'], ['t', 148, 124, 'Short', 'start'], ['t', 168, 104, 'Middle', 'start'], ['t', 188, 84, 'Deep', 'start']] },

    { id: 'circle', n: 'Arm circle progression', c: 'pitch', a: [8, 18], m: 10, pl: 'A pitcher and a partner or catcher', eq: 'Balls, a glove for the partner', pick: true,
      g: 'Builds the pitching motion one piece at a time.',
      s: ['Wrist snaps from 8 to 10 feet: the arm hangs by the hip and the wrist snaps the ball to the partner.', 'Half circles: start with the arm straight up and bring it down past the hip.', 'Full arm circle without the stride, then with the stride. Ten pitches each.'],
      pt: 'Brush the hip on every pitch and let the wrist snap through.' },
    { id: 'walk', n: 'Walk throughs', c: 'pitch', a: [10, 18], m: 10, pl: 'Pitcher and catcher', eq: 'Balls, a pitching rubber',
      g: 'Teaches the pitcher to move her whole body toward the plate.',
      s: ['Start two steps behind the rubber.', 'Walk into the pitch: step, step, push off the rubber and throw.', 'Throw ten pitches at full effort to the catcher\'s glove.'],
      pt: 'All the momentum goes straight at the catcher. No falling off to one side.' },
    { id: 'spots', n: 'Hit your spots', c: 'pitch', a: [10, 18], m: 15, pl: 'Pitcher and catcher', eq: 'Balls, a score sheet',
      g: 'Turns location into a game the pitcher can win.',
      s: ['The catcher sets up on four spots: up and in, up and away, down and in, down and away.', 'The pitcher throws five pitches to each spot. A hit spot is 1 point.', 'Write down the score and try to beat it next week.'],
      pt: 'Eyes stay locked on the glove. Same release on every pitch.',
      dg: [['bx', 76, 22, 88, 100], ['ln', 120, 22, 120, 122, 1], ['ln', 76, 72, 164, 72, 1], ['tg', 98, 46, 1], ['tg', 142, 46, 2], ['tg', 98, 98, 3], ['tg', 142, 98, 4], ['hp', 120, 144],
        ['t', 68, 50, 'Up', 'end'], ['t', 68, 102, 'Down', 'end'], ['t', 172, 76, 'Score 1 point', 'start'], ['t', 172, 88, 'per spot hit', 'start']] },
    { id: 'power', n: 'Power line', c: 'pitch', a: [10, 18], m: 10, pl: 'Pitcher and catcher', eq: 'Tape, chalk or a line drawn in the dirt',
      g: 'Keeps the stride and the pitch on a straight line to home.',
      s: ['Draw a line from the middle of the rubber straight toward home plate.', 'Pitch from the full motion and land the stride foot on the line.', 'Check the landing after each pitch and reset.'],
      pt: 'Stride straight down the line so the hips can drive the pitch.',
      dg: [['bx', 106, 14, 28, 6], ['ln', 120, 22, 120, 136, 1, RD], ['p', 96, 28, 'P'], ['ft', 120, 70], ['b', 124, 82, 124, 128], ['hp', 120, 144], ['t', 130, 74, 'Stride foot lands', 'start'], ['t', 130, 86, 'on the line', 'start'], ['t', 140, 20, 'Rubber', 'start']] },

    { id: 'frame', n: 'Receiving and framing', c: 'catch', a: [10, 18], m: 10, pl: 'Catcher and a partner', eq: 'Catcher\'s gear, balls',
      g: 'Keeps strikes looking like strikes.',
      s: ['The catcher sets up in a receiving stance. A partner throws from about 20 feet to the edges of the zone.', 'Catch the outside part of the ball and stick it. Hold the glove still for a two count.', 'Ten pitches to each edge.'],
      pt: 'Quiet hands. Catch it, stick it and show it. No big pulls.' },
    { id: 'block', n: 'Blocking balls in the dirt', c: 'catch', a: [10, 18], m: 10, pl: 'Catcher and a coach', eq: 'Catcher\'s gear, balls, safety balls for younger catchers',
      g: 'Keeps runners from moving up on wild pitches.',
      s: ['The coach throws balls into the dirt from about 20 feet.', 'The catcher drops to both knees, glove between the legs, chin down, shoulders rounded forward.', 'Keep the ball in front, find it, and come up ready to throw.'],
      pt: 'Block it, do not try to catch it. Point the chest back at home plate.' },
    { id: 'throwdown', n: 'Throw downs to second', c: 'catch', a: [12, 18], m: 10, pl: 'Catcher and a middle infielder', eq: 'Catcher\'s gear, balls, a base at second, a stopwatch',
      g: 'Cuts the pop time: a quicker catch, footwork and throw to second.',
      s: ['A coach or pitcher throws a pitch to the catcher.', 'The catcher makes a quick transfer, gets the feet set and throws to the bag at second.', 'The covering infielder catches it and tags. Time it glove to glove if you have a stopwatch.'],
      pt: 'Quick feet and a quick transfer beat a big arm.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['p', 120, 152, 'C'], ['p', 98, 62, 'SS'], ['r', 107, 56, 114, 51], ['b', 120, 142, 120, 54], ['t', 150, 124, 'Glove to glove', 'start']] },
    { id: 'popup', n: 'Catcher pop ups', c: 'catch', a: [10, 18], m: 5, pl: 'Catcher and a coach', eq: 'Catcher\'s gear, balls',
      g: 'Teaches the catcher to find and catch pop ups near the plate.',
      s: ['The catcher sets up in her stance. The coach tosses a high pop up behind or beside the plate.', 'The catcher turns to find the ball, then tosses the mask away from where she is going.', 'Catch it with her back to the infield.'],
      pt: 'Turn your back to the infield. The spin carries the ball back toward the field.' },

    { id: 'hops', n: 'Short hops', c: 'inf', a: [8, 18], m: 10, pl: 'Partners', eq: 'One ball for each pair',
      g: 'Builds soft hands and a glove that works up through the ball.',
      s: ['Partners kneel or stand in a fielding position 10 to 15 feet apart.', 'Throw short hops to each other: ten to the glove side, ten to the backhand.', 'Move to a full fielding position and add a step and throw.'],
      pt: 'Glove down early and work up through the ball, never down at it.' },
    { id: 'corners', n: 'Four corner throws', c: 'inf', a: [10, 18], m: 10, pl: '4 to 8 players', eq: 'Four bases, one or two balls',
      g: 'Quick feet, quick catches and accurate throws on the move.',
      s: ['Put a player at each base and extra players in a line behind them.', 'Throw around the bases and follow your throw to the next base.', 'Switch direction after two minutes. When it is clean, add a second ball.'],
      pt: 'Catch the ball on the throwing side and turn the feet before it arrives.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['p', 180, 94], ['p', 120, 34], ['p', 60, 94], ['p', 120, 154], ['b', 128, 136, 166, 102], ['b', 164, 88, 128, 52], ['b', 112, 52, 76, 88], ['b', 76, 102, 112, 136], ['t', 30, 34, 'Follow your throw', 'start']] },
    { id: 'dp', n: 'Double play feeds', c: 'inf', a: [12, 18], m: 15, pl: 'Middle infielders, a first baseman, a coach', eq: 'A bat, a bucket of balls, bases', pick: true,
      g: 'Clean feeds and turns at second base.',
      s: ['The coach rolls or hits ground balls to the shortstop and the second baseman.', 'Feed the bag: underhand when close to the base, a firm overhand throw when farther away.', 'The fielder at second touches the bag and turns the throw to first.'],
      pt: 'Get the first out for sure. A clean feed beats a fast feed.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['co', 120, 152], ['p', 94, 68, 'SS'], ['p', 154, 54, '2B'], ['p', 166, 82, '1B'], ['b', 118, 140, 97, 80], ['b', 101, 63, 115, 52], ['r', 145, 52, 128, 48], ['b', 125, 55, 158, 78]] },
    { id: 'slow', n: 'Slow rollers', c: 'inf', a: [10, 18], m: 10, pl: 'Third baseman, shortstop, first baseman, a coach', eq: 'A bucket of balls',
      g: 'Teaches infielders to charge and throw on the run.',
      s: ['The coach rolls slow balls toward third base and shortstop.', 'The fielder charges hard and fields it with the glove. Bare hand it only if it has stopped rolling.', 'Throw to first on the run from where the ball was fielded. Five each, then switch.'],
      pt: 'Do not stand up to throw. Field it and throw in one motion.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['co', 132, 152], ['p', 80, 84, '3B'], ['p', 166, 84, '1B'], ['b', 114, 136, 98, 118], ['r', 84, 92, 94, 110], ['b', 98, 112, 160, 90], ['t', 70, 112, 'Charge', 'end']] },

    { id: 'drop', n: 'Drop step and go', c: 'of', a: [10, 18], m: 10, pl: 'Outfielders in a line, a coach', eq: 'A bucket of balls',
      g: 'First step quickness on balls hit over the head.',
      s: ['The outfielder faces the coach in a ready position.', 'The coach points left or right. The player drop steps that way and runs back on an angle.', 'The coach throws the ball over her shoulder to catch on the run.'],
      pt: 'Open the hips with the first step. Never backpedal.',
      dg: [['co', 120, 146], ['p', 120, 90], ['r', 112, 82, 68, 32], ['r', 128, 82, 172, 32], ['b', 128, 138, 174, 26, 196, 104], ['t', 120, 112, 'Drop step'], ['t', 82, 146, 'Coach points', 'end']] },
    { id: 'crow', n: 'Crow hop to the cutoff', c: 'of', a: [10, 18], m: 10, pl: 'Outfielders, a cutoff player', eq: 'A bucket of balls',
      g: 'Strong, accurate throws from the outfield.',
      s: ['The outfielder fields a ground ball or catches a fly ball while moving forward.', 'Crow hop: the throwing side foot comes forward and lands turned sideways, then step and throw.', 'Throw to the cutoff\'s raised hands at head height.'],
      pt: 'Throw through the cutoff on a line, not a rainbow.',
      dg: [['p', 36, 36, 'LF'], ['p', 120, 86, 'SS'], ['hp', 204, 142], ['b', 44, 42, 112, 80], ['b', 128, 92, 198, 136], ['t', 36, 62, 'Crow hop'], ['t', 120, 112, 'Cutoff, hands up'], ['t', 204, 126, 'Base']] },
    { id: 'gap', n: 'Call it: gap fly balls', c: 'of', a: [10, 18], m: 10, pl: 'Two outfielders at a time, a coach', eq: 'A bucket of balls',
      g: 'Stops collisions and dropped balls between outfielders.',
      s: ['Two outfielders start 30 to 40 feet apart.', 'The coach throws or hits a fly ball between them.', 'The player who wants it calls "Ball, ball, ball." The other one backs her up.'],
      pt: 'The center fielder has the right of way. Call it early and loud.',
      dg: [['F'], ['co', 120, 152], ['p', 52, 40, 'LF'], ['p', 120, 24, 'CF'], ['b', 116, 138, 88, 30, 86, 80], ['r', 112, 26, 94, 28], ['r', 58, 46, 74, 50], ['t', 140, 18, 'Ball, ball, ball', 'start'], ['t', 60, 152, 'CF has the right of way']] },
    { id: 'dodie', n: 'Do or die', c: 'of', a: [12, 18], m: 10, pl: 'Outfielders, a catcher, runners if you have them', eq: 'A bucket of balls, helmets for runners',
      g: 'The throw home with the game on the line.',
      s: ['Runner on second. The coach hits or rolls a ground ball to the outfield.', 'The outfielder charges hard, fields the ball off the glove side foot and throws home in one motion.', 'The catcher calls "Cut" or lets it through.'],
      pt: 'Run through the ball. Slowing down to field it costs the throw.' },

    { id: 'first', n: 'Run through first', c: 'run', a: [8, 18], m: 10, pl: 'Whole team', eq: 'Helmets, a double base at first', pick: true,
      g: 'Beats out ground balls and teaches the safety base.',
      s: ['Each hitter takes a dry swing at home and runs hard to first.', 'Touch the orange half of the double base, run through it, break down and look for an overthrow.', 'Sometimes the coach yells "Two." The runner takes a turn and goes.'],
      pt: 'Run through the bag. Never jump or slide into first.',
      dg: [['ln', 30, 100, 232, 100], ['hp', 30, 100], ['sq', 162, 86, 14, 14, '#fff'], ['sq', 162, 100, 14, 14, '#ef7d22'], ['r', 42, 107, 226, 107], ['t', 169, 78, 'White half'], ['t', 169, 130, 'Orange half'], ['t', 30, 84, 'Home'], ['t', 96, 128, 'Run through the bag']] },
    { id: 'turns', n: 'Rounding the bases', c: 'run', a: [8, 18], m: 10, pl: 'Whole team', eq: 'Two cones, helmets, bases',
      g: 'Faster turns at first and second.',
      s: ['Set a cone about 10 feet before first base and a step outside the line.', 'The runner swings out at the cone, touches the inside corner of the bag and drives toward second.', 'The coach yells "Back" and the runner returns to the bag.'],
      pt: 'Lean in on the turn and touch the inside corner of the base.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['c', 180, 116], ['r', 126, 136, 166, 98, 178, 128], ['r', 168, 92, 128, 54, 156, 62], ['t', 194, 134, 'Swing out']] },
    { id: 'release', n: 'Leave on the release', c: 'run', a: [10, 18], m: 10, pl: 'A pitcher and runners at every base', eq: 'Balls, bases, helmets',
      g: 'Fastpitch runners leave when the pitch is released, so timing is everything.',
      s: ['Runners set up at first, second and third.', 'The pitcher pitches. Runners rock and leave as the ball leaves her hand.', 'Sometimes the catcher throws behind a runner. The runner reads it and gets back.'],
      pt: 'Leave too early and you are out. Leave too late and you give away bases.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['p', 120, 96, 'P'], ['p', 178, 100, 'R'], ['p', 132, 40, 'R'], ['p', 60, 100, 'R'], ['r', 168, 88, 154, 74], ['r', 118, 54, 104, 68], ['r', 70, 108, 86, 120], ['b', 120, 106, 120, 132], ['t', 120, 160, 'Go when the ball is released']] },
    { id: 'slide', n: 'Bent leg slide', c: 'run', a: [8, 18], m: 10, pl: 'Whole team', eq: 'A wet tarp or slide mat, a loose base, helmets',
      g: 'A safe, fast slide into a base.',
      s: ['Start sitting down: one leg straight, the other bent under it to make a figure 4.', 'Jog onto the tarp and slide into that same position.', 'Build to full speed into a loose base.'],
      pt: 'Start the slide early, hands up, and land on the back pocket.' },

    { id: 'cuts', n: 'Cutoffs and relays', c: 'def', a: [12, 18], m: 15, pl: 'Full defense', eq: 'A bat, a bucket of balls, bases',
      g: 'Gets the ball from the outfield to the right base fast.',
      s: ['Put a full defense on the field. The coach hits balls to the outfield.', 'On balls in the gap or the corner, a middle infielder goes out for the relay. The cutoff for home lines up between the ball and the plate.', 'Add runners once the throws are clean.'],
      pt: 'The relay lines up, raises both hands and yells so the outfielder can find her.',
      dg: [['F'], ['p', 30, 44, 'LF'], ['p', 72, 60, 'SS'], ['p', 78, 90, '3B'], ['b', 116, 136, 34, 54, 60, 120], ['r', 96, 64, 84, 62], ['b', 40, 48, 62, 57], ['b', 74, 70, 77, 80], ['t', 104, 30, 'Relay lines up'], ['t', 120, 160, 'Ball to the left field corner']] },
    { id: 'buntd', n: 'Bunt defense', c: 'def', a: [12, 18], m: 15, pl: 'Full infield, a pitcher, a catcher, a bunter', eq: 'Balls, bases, helmets',
      g: 'Everyone knows where to go on a bunt.',
      s: ['Runner on first. The hitter shows bunt.', 'First and third base charge, the pitcher covers the middle, the second baseman covers first and the shortstop covers second.', 'The catcher calls where to throw: "One" or "Two."'],
      pt: 'The catcher is the eyes. Get one out for sure.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['p', 158, 82, '1B'], ['p', 82, 82, '3B'], ['p', 120, 96, 'P'], ['p', 142, 62, '2B'], ['p', 98, 62, 'SS'], ['p', 120, 152, 'C'], ['r', 153, 95, 142, 116], ['r', 87, 95, 98, 116], ['r', 120, 108, 120, 122], ['r', 149, 70, 164, 88], ['r', 107, 56, 114, 50]] },
    { id: 'first3', n: 'First and third defense', c: 'def', a: [14, 18], m: 15, pl: 'Full defense, runners at first and third', eq: 'Balls, bases, helmets',
      g: 'Stops the double steal without giving up a run.',
      s: ['Runners on first and third. On the pitch, the runner on first steals.', 'Pick the play before the pitch: throw through to second, throw to the pitcher, or fake the throw and look at third.', 'Run each play five times, then let the catcher call it.'],
      pt: 'Everyone knows the call before the pitch. Check the runner at third first.',
      dg: [['V', 24, 20, 192, 144], ['F'], ['p', 180, 92, 'R'], ['p', 60, 96, 'R'], ['p', 120, 152, 'C'], ['p', 98, 62, 'SS'], ['r', 176, 84, 130, 52], ['r', 107, 56, 114, 51], ['b', 120, 142, 120, 56], ['t', 60, 120, 'Check third'], ['t', 186, 64, 'Steal', 'start']] },
    { id: 'live', n: 'Live situations', c: 'def', a: [10, 18], m: 20, pl: 'Whole team: defense and runners', eq: 'A bat, a bucket of balls, helmets, bases', pick: true,
      g: 'Puts every skill together with game speed decisions.',
      s: ['The coach calls the outs and puts runners on base.', 'Before each hit, every fielder says out loud where the play is.', 'The coach hits. Play it out, then switch runners into the field.'],
      pt: 'Talk before every pitch: How many outs? Where is the play?' },

    { id: 'sprints', n: 'Base sprints', c: 'cond', a: [10, 18], m: 10, pl: 'Whole team', eq: 'Bases, a stopwatch',
      g: 'Short, fast bursts, just like the game.',
      s: ['Sprint home to first, then walk back.', 'Home to second, rounding first, then walk back.', 'Finish with a full trip around the bases. Rest 30 seconds between runs.'],
      pt: 'Every run at full speed. Softball is played in short bursts.' },
    { id: 'ladder', n: 'Ladder footwork', c: 'cond', a: [8, 18], m: 10, pl: 'Whole team in lines', eq: 'An agility ladder or chalk lines, 2 cones',
      g: 'Quick, light feet for every position.',
      s: ['Two feet in each box, then one foot in each box.', 'Side to side in and out, then a crossover pattern.', 'Finish each trip with a 5 yard burst past the cone.'],
      pt: 'Stay on the balls of the feet with the eyes up.',
      dg: [['bx', 34, 66, 140, 32], ['ln', 54, 66, 54, 98], ['ln', 74, 66, 74, 98], ['ln', 94, 66, 94, 98], ['ln', 114, 66, 114, 98], ['ln', 134, 66, 134, 98], ['ln', 154, 66, 154, 98], ['p', 18, 82], ['r', 30, 120, 170, 120], ['c', 214, 82], ['r', 180, 82, 206, 82], ['t', 104, 54, 'Ladder'], ['t', 214, 106, '5 yards']] },
    { id: 'arms', n: 'Arm care and core', c: 'cond', a: [12, 18], m: 10, pl: 'Whole team', eq: 'Resistance bands, mats',
      g: 'Keeps shoulders and backs healthy all season.',
      s: ['Band work: pull aparts, then turn the arm out and in with the elbow at the side, 15 each.', 'Front plank, side planks and dead bugs, 30 seconds each.', 'Two rounds, then stretch.'],
      pt: 'Slow and controlled. This is how arms stay healthy into the summer.' }
  ];
  var DBY = {}; DRILLS.forEach(function (d) { DBY[d.id] = d; d.hay = [d.n, CN[d.c], d.g, d.eq, d.pl, d.pt].concat(d.s).join(' ').toLowerCase(); });

  /* ---------- three ready plans ---------- */
  var TPL = [
    { id: '12u', name: '90 minute 12U practice', big: '90', unit: 'min', lab: '12U practice', start: '17:30',
      blocks: [['', 5, 'Team talk: the plan'], ['dyn', 10], ['throw', 10], ['hops', 10], ['corners', 10], ['', 5, 'Water break'], ['tee', 10], ['front', 10], ['buntd', 10], ['turns', 5], ['', 5, 'Wrap up talk']] },
    { id: '16u', name: '2 hour 16U practice', big: '2', unit: 'hours', lab: '16U practice', start: '18:00',
      blocks: [['', 5, 'Team talk: the plan'], ['dyn', 10], ['long', 10], ['quick', 5], ['dp', 15], ['cuts', 15], ['', 5, 'Water break'], ['front', 15], ['twok', 15], ['first3', 10], ['sprints', 10], ['', 5, 'Wrap up talk']] },
    { id: 'cage', name: '60 minute indoor cage day', big: '60', unit: 'min', lab: 'Indoor cage day', start: '16:30',
      blocks: [['dyn', 8], ['throw', 7], ['tee', 12], ['', 3, 'Water break'], ['soft', 10], ['front', 12], ['twok', 8]] }
  ];
  function tplBlocks(t) { return t.blocks.map(function (b) { return b[0] ? { d: b[0], t: '', m: b[1] } : { d: '', t: b[2], m: b[1] }; }); }

  /* ---------- time helpers ---------- */
  function toMin(hm) { var p = String(hm || '17:30').split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); }
  function clock(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60; return (h % 12 || 12) + ':' + ('0' + mm).slice(-2) + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function dur(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + (h === 1 ? ' hr' : ' hrs') + (r ? ' ' + r + ' min' : '') : m + ' min'; }
  var DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function niceDate(s) { var p = String(s || '').split('-'); if (p.length !== 3) return ''; var d = new Date(+p[0], +p[1] - 1, +p[2]); return isNaN(d) ? '' : DN[d.getDay()] + ', ' + MN[d.getMonth()] + ' ' + d.getDate(); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function clampM(m) { m = Math.round(+m); return m > 0 ? Math.min(m, 180) : 5; }
  function ageTxt(a) { return a[0] === 8 && a[1] === 18 ? 'All ages' : a[0] + 'U to ' + a[1] + 'U'; }

  /* ---------- icons ---------- */
  function ic(d, w) { return '<svg width="' + (w || 20) + '" height="' + (w || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  var IC = { plus: ic('M12 5v14M5 12h14'), minus: ic('M5 12h14'), check: ic('M5 12.5l4.5 4.5L19 7.5'), up: ic('M12 19V5M6 11l6-6 6 6'), down: ic('M12 5v14M6 13l6 6 6-6'), x: ic('M6 6l12 12M18 6L6 18', 18), chev: ic('M6 9l6 6 6-6', 18), star: ic('M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4 6.4 20.4l1.1-6.3L3 9.7l6.2-.9z', 16) };

  /* ---------- page ---------- */
  function card(d) {
    return '<article class="practice-card" id="prd-' + d.id + '">' +
      '<div class="practice-card__tags"><span class="tag tag--ink">' + esc(CN[d.c]) + '</span>' + (d.pick ? '<span class="tag tag--red">AF staff pick</span>' : '') + '</div>' +
      '<h3>' + esc(d.n) + '</h3><p class="practice-card__goal">' + esc(d.g) + '</p>' +
      '<dl class="practice-meta"><div><dt>Time</dt><dd>' + d.m + ' min</dd></div><div><dt>Ages</dt><dd>' + ageTxt(d.a) + '</dd></div><div><dt>Players</dt><dd>' + esc(d.pl) + '</dd></div></dl>' +
      '<details class="practice-more"><summary>How to run it' + IC.chev + '</summary><div class="practice-more__in">' +
      (d.dg ? '<figure class="practice-dg">' + svg(d.dg, 'Diagram: ' + d.n) + '<figcaption><span><i class="practice-k practice-k--b"></i>Ball</span><span><i class="practice-k practice-k--r"></i>Player moves</span>' + (JSON.stringify(d.dg).indexOf('"c"') > -1 ? '<span><i class="practice-k practice-k--c"></i>Cone</span>' : '') + (JSON.stringify(d.dg).indexOf('"co"') > -1 ? '<span><i class="practice-k practice-k--co"></i>Coach</span>' : '') + '</figcaption></figure>' : '') +
      '<ol class="practice-steps">' + d.s.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<p class="practice-point"><b>Coaching point</b>' + esc(d.pt) + '</p><p class="practice-eq"><b>Equipment</b>' + esc(d.eq) + '</p></div></details>' +
      '<button type="button" class="btn btn--sm practice-add" data-pr-add="' + d.id + '" aria-pressed="false">' + IC.plus + '<span>Add to practice</span></button></article>';
  }
  function teamSelect(H) {
    return '<div class="fld"><label for="prTeam">Team</label><select id="prTeam"><option value="">Pick your team</option>' + H.AGES.map(function (a) {
      var g = H.TEAMS.filter(function (t) { return t.age === a; }); return g.length ? '<optgroup label="' + a + '">' + g.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.name) + '</option>'; }).join('') + '</optgroup>' : '';
    }).join('') + '</select></div>';
  }

  X.pages.practice = function (H) {
    var pil = (H.A.pillars || [])[0], ages = H.AGES.filter(function (a) { return H.TEAMS.some(function (t) { return t.age === a; }); });
    return H.pageHead('Coach <span class="wm">hub</span>', 'Drills and practice plans for the head coach of every one of the club\'s ' + H.TEAMS.length + ' teams. Pick the drills, set the minutes, then print the plan or text it to your staff.', null,
      '<div class="practice-jump"><a class="btn btn--ink" href="#prPlan">Build a practice ' + H.I.arrow + '</a><a class="btn" href="#prLib">Browse ' + DRILLS.length + ' drills</a></div>' +
      (pil ? '<div class="practice-std"><b>The club standard: ' + esc(pil[0]) + '</b><p>' + esc(pil[1]) + '</p><span>From the American Freedom way</span></div>' : '')) +

      '<section class="sec sec--tight practice-sec"><div class="wrap practice-tool">' +
      /* library */
      '<div class="practice-lib" id="prLib"><div class="practice-libhead"><h2 class="disp">Drill <span class="wm">library</span></h2>' + H.sample('Sample drills') + '</div>' +
      '<p class="practice-intro">' + DRILLS.length + ' standard fastpitch drills in plain words. Open How to run it for the steps and a diagram, then tap Add to practice.</p>' +
      '<div class="filters practice-filters"><div class="fld"><label for="prQ">Search drills</label><input id="prQ" type="search" autocomplete="off" placeholder="Try bunt, cones or pop time"></div>' +
      '<div><p class="practice-lab" id="prCatL">Category</p><div class="practice-row" role="group" aria-labelledby="prCatL"><button type="button" class="chip" data-pr-cat="" aria-pressed="true">All</button>' +
      CATS.map(function (c) { return '<button type="button" class="chip" data-pr-cat="' + c[0] + '" aria-pressed="false">' + esc(c[1]) + ' <b>' + DRILLS.filter(function (d) { return d.c === c[0]; }).length + '</b></button>'; }).join('') + '</div></div>' +
      '<div><p class="practice-lab" id="prAgeL">Age group</p><div class="practice-row" role="group" aria-labelledby="prAgeL"><button type="button" class="chip" data-pr-age="0" aria-pressed="true">All ages</button>' +
      AGEC.map(function (a) { return '<button type="button" class="chip" data-pr-age="' + a + '" aria-pressed="false">' + a + 'U</button>'; }).join('') + '</div></div></div>' +
      '<div class="listbar practice-listbar"><p class="count"><b id="prN">' + DRILLS.length + '</b> <span id="prNw">drills</span></p><span class="practice-listbar__r"><button type="button" class="chip practice-pickchip" data-pr-pick aria-pressed="false">' + IC.star + 'AF staff picks</button><button type="button" class="btn btn--sm" id="prClr" hidden>Clear</button></span></div>' +
      '<div class="practice-cards" id="prCards">' + DRILLS.map(card).join('') + '<div class="empty" id="prEmpty" hidden><h3>No drills match</h3><p>Try another word, or clear the filters.</p></div></div></div>' +

      /* planner */
      '<div class="practice-side"><section class="practice-plan" id="prPlan" aria-labelledby="prPlanH">' +
      '<div class="practice-plan__top"><div class="practice-plan__row"><h2 id="prPlanH">Your practice</h2><a class="practice-back" href="#prLib">Add drills</a></div>' +
      '<div class="practice-clock"><div><label for="prStart">Start</label><input id="prStart" type="time" value="17:30" step="300"></div><div><span>End</span><b id="prEnd">5:30 PM</b></div><div><span>Total</span><b id="prTot">0 min</b></div></div></div>' +
      '<div class="practice-plan__body">' +
      '<div class="practice-tpl"><p class="practice-lab">Start from a template ' + H.sample('Sample plans') + '</p><div class="practice-tpl__row">' +
      TPL.map(function (t, i) { return '<button type="button" class="practice-tplb" data-pr-tpl="' + i + '" aria-label="Load the ' + esc(t.name) + '"><b>' + t.big + '<i>' + t.unit + '</i></b><span>' + esc(t.lab) + '</span></button>'; }).join('') + '</div></div>' +
      '<ol class="practice-blocks" id="prBlocks"></ol>' +
      '<div class="practice-free"><p class="practice-lab">Add a break or a talk</p><div class="practice-free__quick"><button type="button" class="btn btn--sm" data-pr-free="Water break|5">' + IC.plus + 'Water break</button><button type="button" class="btn btn--sm" data-pr-free="Team talk|5">' + IC.plus + 'Team talk</button></div>' +
      '<div class="practice-free__own"><div class="fld"><label for="prFreeT">Your own block</label><input id="prFreeT" type="text" maxlength="80" autocomplete="off" placeholder="Like a pitchers split"></div><div class="fld"><label for="prFreeM">Minutes</label><input id="prFreeM" type="number" inputmode="numeric" min="1" max="180" value="10"></div><button type="button" class="btn btn--sm btn--ink" id="prFreeAdd">Add</button></div></div>' +
      '<div class="practice-mix" id="prMix" hidden><p class="practice-lab">Where the time goes</p><div class="practice-mix__bar" id="prMixBar"></div><div class="practice-mix__key" id="prMixKey"></div></div>' +
      '<div class="practice-set">' + H.field('prName', 'Plan name', 'text', 0, ' maxlength="80" autocomplete="off" placeholder="Tuesday practice"') + teamSelect(H) + H.field('prDate', 'Date', 'date') + '</div>' +
      '<div class="practice-act"><button type="button" class="btn btn--red" id="prSave">Save plan</button><button type="button" class="btn" id="prCopy">Copy as text</button><button type="button" class="btn" id="prPrint">Print</button><button type="button" class="btn" id="prNew">New plan</button></div>' +
      '<div class="practice-msg" id="prMsg" role="status" aria-live="polite"></div><textarea class="practice-copybox" id="prCopyBox" readonly hidden aria-label="Your plan as text"></textarea>' +
      '</div></section>' +
      '<section class="blk practice-saved" aria-labelledby="prSavedH"><div class="blk__top"><h2 id="prSavedH">Saved plans</h2><span class="tag" id="prSavedN">0</span></div><div id="prSaved"></div><p class="fine">In this sample, saved plans stay on this device.</p></section></div>' +
      '</div></section>' +

      /* full build note */
      '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><p class="kicker">For club directors</p><h2 class="disp">One standard. <span class="wm">Every team.</span></h2><p>In the full build, the club\'s directors add their own drills to this library and push a practice plan to every team in an age group, so the same work shows up at every practice. ' + H.sample('Coming in the full build') + '</p></div>' +
      '<div class="pgrid"><div class="blk"><h2>Club drills</h2><p>Directors write a drill once, with steps, a coaching point and a diagram. It shows up for every coach in the club, marked as an AF drill, next to the ones here.</p></div>' +
      '<div class="blk blk--ink practice-pushblk"><div class="blk__top"><h2>Push a plan to an age group</h2>' + H.sample() + '</div><p style="color:#c5d3e0">Pick an age group and every head coach in it gets your current plan on their phone.</p>' +
      '<div class="practice-push"><div class="fld"><label for="prPushA">Age group</label><select id="prPushA">' + ages.map(function (a) { var n = H.TEAMS.filter(function (t) { return t.age === a; }).length; return '<option value="' + a + '"' + (a === '12U' ? ' selected' : '') + '>' + a + ' (' + n + (n === 1 ? ' team' : ' teams') + ')</option>'; }).join('') + '</select></div>' +
      '<button type="button" class="btn btn--red" id="prPush">Push my plan</button></div><p class="form__ok" id="prPushOk" role="status"></p></div></div></div></section>' +

      '<section class="practice-print" id="prPrintSheet" aria-hidden="true"></section>' +
      '<div class="practice-dock" id="prDock" hidden><div class="practice-dock__t"><b id="prDockN"></b><span id="prDockT"></span></div><a class="btn btn--sm btn--red" href="#prPlan">See plan</a></div>';
  };

  /* ---------- planner logic ---------- */
  X.init.practice = function (H) {
    var $ = function (id) { return document.getElementById(id); };
    var S, last = null, planSeen = false;
    function blank() { return { id: '', name: '', team: '', date: today(), start: '17:30', blocks: [] }; }
    function clean(p) {
      p = p && typeof p === 'object' ? p : {};
      return { id: String(p.id || ''), name: String(p.name || '').slice(0, 80), team: H.TBY[p.team] ? p.team : '', date: /^\d{4}-\d\d-\d\d$/.test(p.date || '') ? p.date : '',
        start: /^\d\d:\d\d$/.test(p.start || '') ? p.start : '17:30', saved: +p.saved || 0,
        blocks: (Array.isArray(p.blocks) ? p.blocks : []).filter(function (b) { return b && (DBY[b.d] || (!b.d && b.t)); }).map(function (b) { return { d: DBY[b.d] ? b.d : '', t: b.d ? '' : String(b.t).slice(0, 80), m: clampM(b.m) }; }) };
    }
    (function () { var s = H.sget(KEY, null); s = s && typeof s === 'object' ? s : {}; S = { draft: s.draft ? clean(s.draft) : blank(), plans: (Array.isArray(s.plans) ? s.plans : []).map(clean).filter(function (p) { return p.id && p.blocks.length; }) }; })();
    function save() { H.sset(KEY, S); }
    function snap() { last = JSON.stringify(S); }
    function total() { return S.draft.blocks.reduce(function (a, b) { return a + b.m; }, 0); }
    function nameOf(b) { return b.d ? DBY[b.d].n : b.t; }
    function msg(t, undo) { $('prMsg').innerHTML = t ? esc(t) + (undo ? ' <button type="button" class="practice-undo" data-pr-undo>Undo</button>' : '') : ''; }

    /* settings fields */
    function renderSettings() { var d = S.draft; $('prName').value = d.name; $('prTeam').value = d.team; $('prDate').value = d.date; $('prStart').value = d.start; }

    /* the block list */
    function blockHtml(b, i, st, n) {
      var dr = DBY[b.d], g = dr ? GROUP[dr.c] : 'free', nm = nameOf(b), tm = clock(st).split(' ');
      return '<li class="practice-blk' + (dr ? '' : ' practice-blk--free') + '" data-pr-i="' + i + '" style="--practice-g:' + GCOL[g] + '">' +
        '<span class="practice-blk__time"><b>' + tm[0] + '</b><span>' + tm[1] + '</span></span>' +
        '<div class="practice-blk__main"><span class="practice-blk__cat">' + (dr ? esc(CN[dr.c]) : 'Your block') + '</span>' +
        (dr ? '<a class="practice-blk__name" href="#prd-' + dr.id + '" data-pr-open="' + dr.id + '">' + esc(nm) + '</a>' : '<input class="practice-blk__in" type="text" data-pr-t="' + i + '" value="' + esc(nm) + '" maxlength="80" aria-label="Name of this block">') + '</div>' +
        '<button type="button" class="practice-ib practice-ib--x" data-pr-x="' + i + '" aria-label="Remove ' + esc(nm) + '" title="Remove">' + IC.x + '</button>' +
        '<div class="practice-blk__ctl"><span class="practice-blk__mv"><button type="button" class="practice-ib" data-pr-up="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="Move ' + esc(nm) + ' up" title="Move up">' + IC.up + '</button>' +
        '<button type="button" class="practice-ib" data-pr-dn="' + i + '"' + (i < n - 1 ? '' : ' disabled') + ' aria-label="Move ' + esc(nm) + ' down" title="Move down">' + IC.down + '</button></span>' +
        '<span class="practice-min"><button type="button" class="practice-ib" data-pr-mm="' + i + '" aria-label="Fewer minutes for ' + esc(nm) + '">' + IC.minus + '</button>' +
        '<input type="number" inputmode="numeric" min="1" max="180" value="' + b.m + '" data-pr-m="' + i + '" aria-label="Minutes for ' + esc(nm) + '"><span>min</span>' +
        '<button type="button" class="practice-ib" data-pr-mp="' + i + '" aria-label="More minutes for ' + esc(nm) + '">' + IC.plus + '</button></span></div></li>';
    }
    function renderBlocks() {
      var d = S.draft, t = toMin(d.start), n = d.blocks.length;
      $('prBlocks').innerHTML = n ? d.blocks.map(function (b, i) { var st = t; t += b.m; return blockHtml(b, i, st, n); }).join('') :
        '<li class="practice-none"><b>No drills yet</b><span>Tap Add to practice on any drill, or start from a template above.</span></li>';
      refresh();
    }
    /* everything that depends on times and totals, without rebuilding the list (keeps focus where it is) */
    function refresh() {
      var d = S.draft, t0 = toMin(d.start), t = t0, tot = total();
      document.querySelectorAll('#prBlocks [data-pr-i]').forEach(function (li) { var b = d.blocks[+li.dataset.prI]; if (!b) return; var tm = clock(t).split(' '); li.querySelector('.practice-blk__time').innerHTML = '<b>' + tm[0] + '</b><span>' + tm[1] + '</span>'; t += b.m; });
      $('prEnd').textContent = clock(t0 + tot); $('prTot').textContent = tot + ' min';
      /* where the time goes */
      var by = {}; d.blocks.forEach(function (b) { var g = b.d ? GROUP[DBY[b.d].c] : 'free'; by[g] = (by[g] || 0) + b.m; });
      var gs = GROUPS.filter(function (g) { return by[g[0]]; });
      $('prMix').hidden = !tot;
      $('prMixBar').innerHTML = gs.map(function (g) { return '<i style="width:' + (by[g[0]] / tot * 100).toFixed(2) + '%;background:' + GCOL[g[0]] + '" title="' + g[1] + ', ' + by[g[0]] + ' min"></i>'; }).join('');
      $('prMixKey').innerHTML = gs.map(function (g) { return '<span><i style="background:' + GCOL[g[0]] + '"></i>' + g[1] + ' <b>' + by[g[0]] + ' min</b></span>'; }).join('');
      /* add buttons in the library */
      var inPlan = {}; d.blocks.forEach(function (b) { if (b.d) inPlan[b.d] = 1; });
      document.querySelectorAll('[data-pr-add]').forEach(function (btn) { var on = !!inPlan[btn.dataset.prAdd]; if (btn.getAttribute('aria-pressed') === String(on)) return; btn.setAttribute('aria-pressed', String(on)); btn.innerHTML = (on ? IC.check : IC.plus) + '<span>' + (on ? 'In your practice' : 'Add to practice') + '</span>'; btn.closest('.practice-card').classList.toggle('is-in', on); });
      /* phone dock */
      $('prDockN').textContent = d.blocks.length + (d.blocks.length === 1 ? ' block' : ' blocks') + ', ' + dur(tot);
      $('prDockT').textContent = clock(t0) + ' to ' + clock(t0 + tot);
      dock();
      renderPrint();
      save();
    }
    function dock() { $('prDock').hidden = !S.draft.blocks.length || planSeen; }

    /* saved plans */
    function renderSaved() {
      var P = S.plans;
      $('prSavedN').textContent = P.length;
      $('prSaved').innerHTML = P.length ? P.map(function (p, i) {
        var tm = p.blocks.reduce(function (a, b) { return a + b.m; }, 0), tt = H.TBY[p.team];
        return '<div class="practice-sv' + (p.id === S.draft.id ? ' is-open' : '') + '"><div><b>' + esc(p.name) + '</b><span>' + esc([tt ? tt.name : '', niceDate(p.date), dur(tm), p.blocks.length + ' blocks'].filter(Boolean).join(' / ')) + '</span></div>' +
          '<button type="button" class="btn btn--sm" data-pr-load="' + i + '">Open</button><button type="button" class="practice-ib practice-ib--x" data-pr-del="' + i + '" aria-label="Delete ' + esc(p.name) + '" title="Delete">' + IC.x + '</button></div>';
      }).join('') : '<p class="practice-sv__none">No saved plans yet. Build one and tap Save plan.</p>';
    }

    /* one page print sheet */
    function renderPrint() {
      var d = S.draft, t0 = toMin(d.start), t = t0, tot = total(), tt = H.TBY[d.team], seen = {}, bring = [];
      d.blocks.forEach(function (b) { if (b.d) DBY[b.d].eq.split(/,\s*/).forEach(function (x) { if (/^(A |An |[A-Z][a-z])/.test(x)) x = x.charAt(0).toLowerCase() + x.slice(1); var k = x.toLowerCase().replace(/^(a|an|one|two)\s+/, ''); if (!seen[k]) { seen[k] = 1; bring.push(x); } }); });
      if (bring.length > 1) bring = bring.filter(function (x) { return x !== 'balls' || !bring.some(function (y) { return y !== x && /\bballs?\b/.test(y); }); });
      if (bring.length) bring[0] = bring[0].charAt(0).toUpperCase() + bring[0].slice(1);
      $('prPrintSheet').innerHTML = '<div class="practice-print__top"><img src="img/logo.webp" alt=""><div><p class="practice-print__k">American Freedom Softball / Practice plan</p><h1>' + esc(d.name || (tt ? tt.name + ' practice' : 'Practice plan')) + '</h1>' +
        '<p class="practice-print__meta">' + esc([tt ? tt.name : '', niceDate(d.date), clock(t0) + ' to ' + clock(t0 + tot), dur(tot)].filter(Boolean).join(' / ')) + '</p></div></div>' +
        '<table class="practice-print__tbl"><thead><tr><th>Time</th><th>Min</th><th>Block</th><th>Coaching point</th></tr></thead><tbody>' +
        d.blocks.map(function (b) { var dr = DBY[b.d], st = t; t += b.m; return '<tr><td>' + clock(st) + '</td><td>' + b.m + '</td><td><b>' + esc(nameOf(b)) + '</b>' + (dr ? '<span>' + esc(CN[dr.c]) + '</span>' : '') + '</td><td>' + (dr ? esc(dr.pt) : '') + '</td></tr>'; }).join('') +
        '<tr><td>' + clock(t) + '</td><td></td><td><b>Done</b></td><td></td></tr></tbody></table>' +
        (bring.length ? '<p class="practice-print__eq"><b>Bring:</b> ' + esc(bring.join(', ')) + '</p>' : '') +
        '<div class="practice-print__notes"><b>Notes</b><i></i><i></i><i></i></div>';
    }

    /* plan as plain text for a group text */
    function planText() {
      var d = S.draft, t0 = toMin(d.start), t = t0, tot = total(), tt = H.TBY[d.team];
      var out = [d.name || (tt ? tt.name + ' practice' : 'Practice plan'), [tt ? tt.name : '', niceDate(d.date), clock(t0) + ' to ' + clock(t0 + tot) + ' (' + dur(tot) + ')'].filter(Boolean).join(', '), ''];
      d.blocks.forEach(function (b) { out.push(clock(t) + '  ' + nameOf(b) + ', ' + b.m + ' min'); t += b.m; });
      out.push(clock(t) + '  Done', '', 'American Freedom Softball');
      return out.join('\n');
    }

    /* actions */
    function addBlock(b) { S.draft.blocks.push(b); renderBlocks(); }
    function loadTpl(i, quiet) {
      var t = TPL[i]; if (!t) return; snap();
      S.draft.blocks = tplBlocks(t); S.draft.name = t.name; S.draft.start = t.start; S.draft.id = '';
      renderSettings(); renderBlocks(); renderSaved();
      msg('Loaded the ' + t.name + '. Change anything you like.', !quiet);
    }
    function move(i, dir) {
      var B = S.draft.blocks, j = i + dir; if (j < 0 || j >= B.length) return;
      var x = B[i]; B[i] = B[j]; B[j] = x; renderBlocks();
      var b = document.querySelector('[data-pr-' + (dir < 0 ? 'up' : 'dn') + '="' + j + '"]');
      if (!b || b.disabled) b = document.querySelector('[data-pr-' + (dir < 0 ? 'dn' : 'up') + '="' + j + '"]');
      if (b) b.focus();
    }
    function setMin(i, m, input) {
      var b = S.draft.blocks[i]; if (!b) return; b.m = clampM(m);
      var el = input || document.querySelector('[data-pr-m="' + i + '"]'); if (el && String(el.value) !== String(b.m)) el.value = b.m;
      refresh();
    }
    function openDrill(id) {
      var c = $('prd-' + id); if (!c) return;
      if (c.hidden) { F = { cat: '', age: 0, pick: false, q: '' }; $('prQ').value = ''; filter(); }
      c.querySelector('details').open = true; c.scrollIntoView({ block: 'start' }); c.querySelector('summary').focus({ preventScroll: true });
    }
    function copy() {
      if (!S.draft.blocks.length) { msg('Add a drill first, then copy the plan.'); return; }
      var text = planText(), box = $('prCopyBox');
      var fallback = function () {
        box.value = text; box.hidden = false; box.focus(); box.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) { }
        msg(ok ? 'Copied. Paste it into your team group text.' : 'Copy the text below and paste it into your team group text.');
      };
      box.hidden = true;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { msg('Copied. Paste it into your team group text.'); }, fallback); else fallback();
    }

    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-pr-add],[data-pr-tpl],[data-pr-free],[data-pr-x],[data-pr-up],[data-pr-dn],[data-pr-mm],[data-pr-mp],[data-pr-open],[data-pr-load],[data-pr-del],[data-pr-undo],[data-pr-cat],[data-pr-age],[data-pr-pick]');
      if (!el) return;
      var ds = el.dataset, B = S.draft.blocks, i;
      if (ds.prAdd) {
        var id = ds.prAdd, k = -1; B.forEach(function (b, n) { if (k < 0 && b.d === id) k = n; });
        if (k > -1) { snap(); B.splice(k, 1); renderBlocks(); msg('Removed ' + DBY[id].n + '.', true); }
        else { addBlock({ d: id, t: '', m: DBY[id].m }); msg('Added ' + DBY[id].n + '.'); }
      } else if (ds.prTpl != null) loadTpl(+ds.prTpl);
      else if (ds.prFree) { var f = ds.prFree.split('|'); addBlock({ d: '', t: f[0], m: +f[1] }); msg('Added ' + f[0].toLowerCase() + '.'); }
      else if (ds.prX != null) { i = +ds.prX; if (!B[i]) return; snap(); var gone = nameOf(B[i]); B.splice(i, 1); renderBlocks(); msg('Removed ' + gone + '.', true); var nx = document.querySelector('[data-pr-x="' + Math.min(i, B.length - 1) + '"]'); if (nx) nx.focus(); }
      else if (ds.prUp != null) move(+ds.prUp, -1);
      else if (ds.prDn != null) move(+ds.prDn, 1);
      else if (ds.prMm != null) { i = +ds.prMm; if (!B[i]) return; var m = B[i].m; setMin(i, m > 5 ? (m % 5 ? m - m % 5 : m - 5) : Math.max(1, m - 1)); }
      else if (ds.prMp != null) { i = +ds.prMp; if (!B[i]) return; var m2 = B[i].m; setMin(i, m2 < 5 ? m2 + 1 : m2 + (5 - m2 % 5)); }
      else if (ds.prOpen) { e.preventDefault(); openDrill(ds.prOpen); }
      else if (ds.prLoad != null) { var p = S.plans[+ds.prLoad]; if (!p) return; snap(); S.draft = clean(JSON.parse(JSON.stringify(p))); renderSettings(); renderBlocks(); renderSaved(); msg('Opened ' + p.name + '.', true); $('prPlan').scrollIntoView({ block: 'start' }); }
      else if (ds.prDel != null) { var q = S.plans[+ds.prDel]; if (!q) return; snap(); S.plans.splice(+ds.prDel, 1); if (S.draft.id === q.id) S.draft.id = ''; save(); renderSaved(); msg('Deleted ' + q.name + '.', true); }
      else if (ds.prUndo != null) { if (!last) return; S = JSON.parse(last); last = null; renderSettings(); renderBlocks(); renderSaved(); msg('Undone.'); }
      else if (ds.prCat != null) { F.cat = ds.prCat; filter(); }
      else if (ds.prAge != null) { F.age = +ds.prAge; filter(); }
      else if (el.hasAttribute('data-pr-pick')) { F.pick = !F.pick; filter(); }
    });
    $('prBlocks').addEventListener('input', function (e) {
      var t = e.target;
      if (t.dataset.prM != null) { var v = parseInt(t.value, 10); if (v > 0 && v <= 180) setMin(+t.dataset.prM, v, t); }
      else if (t.dataset.prT != null) { var b = S.draft.blocks[+t.dataset.prT]; if (b) { b.t = t.value.slice(0, 80) || 'Your block'; renderPrint(); save(); } }
    });
    $('prBlocks').addEventListener('change', function (e) { var t = e.target; if (t.dataset.prM != null) setMin(+t.dataset.prM, t.value, t); });
    $('prBlocks').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.target.blur(); });
    $('prName').addEventListener('input', function () { S.draft.name = this.value.slice(0, 80); renderPrint(); save(); });
    $('prTeam').addEventListener('change', function () { S.draft.team = this.value; renderPrint(); save(); });
    $('prDate').addEventListener('change', function () { S.draft.date = this.value; renderPrint(); save(); });
    $('prStart').addEventListener('click', function () { try { if (this.showPicker) this.showPicker(); } catch (e) { } });
    $('prStart').addEventListener('change', function () { if (/^\d\d:\d\d$/.test(this.value)) { S.draft.start = this.value; refresh(); } });
    $('prStart').addEventListener('input', function () { if (/^\d\d:\d\d$/.test(this.value)) { S.draft.start = this.value; refresh(); } });
    $('prFreeAdd').addEventListener('click', function () {
      var t = $('prFreeT').value.trim(); if (!t) { $('prFreeT').classList.add('bad'); $('prFreeT').focus(); return; }
      $('prFreeT').classList.remove('bad'); addBlock({ d: '', t: t.slice(0, 80), m: clampM($('prFreeM').value) }); $('prFreeT').value = ''; msg('Added ' + t + '.');
    });
    $('prFreeT').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('prFreeAdd').click(); } });
    $('prSave').addEventListener('click', function () {
      var d = S.draft; if (!d.blocks.length) { msg('Add at least one drill before saving.'); return; }
      var tt = H.TBY[d.team]; if (!d.name.trim()) { d.name = (tt ? tt.name + ' practice' : 'Practice') + (d.date ? ', ' + niceDate(d.date).replace(/^\w+, /, '') : ''); $('prName').value = d.name; }
      var k = -1; S.plans.forEach(function (p, n) { if (d.id && p.id === d.id) k = n; });
      if (k < 0) d.id = 'p' + Date.now().toString(36);
      d.saved = Date.now(); var copyP = JSON.parse(JSON.stringify(d));
      if (k > -1) S.plans[k] = copyP; else S.plans.unshift(copyP);
      save(); renderSaved(); renderPrint(); msg((k > -1 ? 'Updated ' : 'Saved ') + d.name + '. It is under Saved plans.');
    });
    $('prCopy').addEventListener('click', copy);
    $('prPrint').addEventListener('click', function () { if (!S.draft.blocks.length) { msg('Add a drill first, then print the plan.'); return; } renderPrint(); window.print(); });
    $('prNew').addEventListener('click', function () { if (!S.draft.blocks.length && !S.draft.name) { msg('This plan is already empty.'); return; } snap(); var keep = S.draft; S.draft = blank(); S.draft.team = keep.team; S.draft.date = keep.date || today(); S.draft.start = keep.start; renderSettings(); renderBlocks(); renderSaved(); $('prCopyBox').hidden = true; msg('Started a new plan.', true); });
    $('prPush').addEventListener('click', function () {
      var ok = $('prPushOk'), a = $('prPushA').value, list = H.TEAMS.filter(function (t) { return t.age === a; });
      ok.textContent = !S.draft.blocks.length ? 'Build a plan first, then push it to an age group.' : 'Sample site, so nothing was sent. In the full build, this plan goes to the head coach of every ' + a + ' team (' + list.length + (list.length === 1 ? ' team' : ' teams') + ') and shows on each team page.';
      ok.classList.add('on');
    });

    /* library filters */
    var F = { cat: '', age: 0, pick: false, q: '' };
    function filter() {
      var q = F.q.toLowerCase(), n = 0;
      DRILLS.forEach(function (d) {
        var on = (!F.cat || d.c === F.cat) && (!F.age || (F.age >= d.a[0] && F.age <= d.a[1])) && (!F.pick || d.pick) && (!q || q.split(/\s+/).every(function (w) { return d.hay.indexOf(w) > -1; }));
        $('prd-' + d.id).hidden = !on; if (on) n++;
      });
      $('prN').textContent = n; $('prNw').textContent = n === 1 ? 'drill' : 'drills'; $('prEmpty').hidden = n > 0;
      $('prClr').hidden = !(F.cat || F.age || F.pick || F.q);
      document.querySelectorAll('[data-pr-cat]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.prCat === F.cat)); });
      document.querySelectorAll('[data-pr-age]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.prAge === F.age)); });
      document.querySelector('[data-pr-pick]').setAttribute('aria-pressed', String(F.pick));
    }
    $('prQ').addEventListener('input', function () { F.q = this.value.trim(); filter(); });
    $('prClr').addEventListener('click', function () { F = { cat: '', age: 0, pick: false, q: '' }; $('prQ').value = ''; filter(); });

    /* the phone dock hides while the planner itself is on screen */
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { planSeen = en[0].isIntersecting; dock(); }, { rootMargin: '0px 0px -30% 0px' }).observe($('prPlan'));

    renderSettings(); renderBlocks(); renderSaved(); filter();
    var tq = H.qs.get('tpl'); TPL.forEach(function (t, i) { if (t.id === tq) { loadTpl(i, !S.draft.blocks.length); $('prPlan').scrollIntoView({ block: 'start' }); try { history.replaceState(null, '', location.pathname + '#prPlan'); } catch (e) { } } });
  };

  /* ---------- block for the training page ---------- */
  X.blocks.practiceTeaser = function (H) {
    var tp = TPL[0], t = toMin(tp.start), bl = tplBlocks(tp), tot = bl.reduce(function (a, b) { return a + b.m; }, 0), show = 6;
    var rows = bl.slice(0, show).map(function (b) { var st = t; t += b.m; var dr = DBY[b.d]; return '<li><time>' + clock(st).replace(' ', '<i>') + '</i></time><span><b>' + esc(dr ? dr.n : b.t) + '</b>' + (dr ? '<em>' + esc(CN[dr.c]) + '</em>' : '') + '</span><small>' + b.m + ' min</small></li>'; }).join('');
    return '<section class="sec sec--ink practice-tz"><div class="wrap practice-tz__in"><div><p class="kicker">For American Freedom coaches</p><h2 class="disp">Every practice, <span class="wm">planned.</span></h2>' +
      '<p class="lead practice-tz__lead">' + DRILLS.length + ' fastpitch drills with steps and diagrams, and a planner that turns them into a timed practice in a few taps. Print it or text it to your staff.</p>' +
      '<div class="hero__cta"><a class="btn btn--red" href="practice.html">Open the coach hub ' + H.I.arrow + '</a><a class="btn btn--line" href="practice.html?tpl=12u#prPlan">Try the 12U plan</a></div></div>' +
      '<div class="practice-tz__card"><div class="practice-tz__top"><b>' + esc(tp.name) + '</b>' + H.sample('Sample plan') + '</div><ol>' + rows + '</ol>' +
      '<p class="practice-tz__more">And ' + (bl.length - show) + ' more blocks / ' + clock(toMin(tp.start)) + ' to ' + clock(toMin(tp.start) + tot) + '</p></div></div></section>';
  };
})();
