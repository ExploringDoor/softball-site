/* American Freedom sample: a tour of every feature, grouped by who uses it, with demo codes and a reset button.
   Made for walking the club through the site on a call. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;
  var G = [
    ['Families', 'Everything a parent needs without texting the coach.', [
      ['family.html', 'Family hub', 'Her schedule, last weekend\'s results, paperwork, dues and recruiting in one place.', 'Demo code 1776'],
      ['find.html', 'Find your team', 'Four questions and it shows the right AF teams for her age, region and level.', ''],
      ['tryouts.html', 'Tryouts', 'The real Dec 5 hitting workout and Dec 13 tryouts, with a sign up that tells you which session to come to.', ''],
      ['parents.html', 'Parents', 'Club fees, the culture and common questions, straight from the AF handbook.', ''],
      ['scores.html', 'Weekend results', 'Finals pulled from GameChanger after each game, with a box score.', ''],
      ['textin.html', 'Text in a box score', 'Coaches text a photo or PDF of the GameChanger box score and the final posts by itself.', ''],
      ['stats.html', 'Season stats', 'Batting and pitching stats and club leaders, pulled from GameChanger after every game.', ''],
      ['calendar.html', 'Club calendar', 'Every club event, camp and AF tournament, with one tap add to calendar.', ''],
      ['store.html', 'Team store', 'Gear with the AF letters, shown on real looking product photos.', '']]],
    ['Players and recruiting', 'Built to get AF players seen by the right colleges.', [
      ['my-profile.html', 'Recruiting profile builder', 'A family adds her photo, numbers, grades and video, and it shows on her player page.', 'Demo code 2027'],
      ['roadmap.html', 'Recruiting road map', 'What to do each year from 8th grade to senior year, with a checklist.', ''],
      ['combine.html', 'Combine results', 'INPOWERiQ testing: leaderboards by test and age, and each athlete\'s progress.', 'Coach entry code 1313'],
      ['commits.html', 'College commitments', '275 names by class and level, the colleges that take the most AF players, and faces.', 'Tap Div. I or a college'],
      ['posts.html?t=card', 'Player cards', 'Any player\'s trading card, ready to post or print.', '']]],
    ['College coaches', 'Where a college coach finds AF players fast.', [
      ['players.html', 'Player board', 'Every 14U to 18U player, filtered by class, position and region, with a saved list.', 'Tap the stars'],
      ['showcases.html', 'Showcase finder', 'Which AF teams are at each showcase, and a printable scout sheet of every player there.', ''],
      ['recruiting.html', 'Recruiting', 'How the club helps every player find the right fit.', '']]],
    ['Coaches', 'Tools that save a coach time every week.', [
      ['practice.html', 'Practice planner', 'A drill library and a plan builder that prints or texts to parents.', ''],
      ['posts.html', 'Post studio', 'Game day, committed, MVP, new coach and flyer graphics in club colors.', ''],
      ['training.html#book', 'Lesson booking', 'Families pick an instructor, a day and an open time.', ''],
      ['team.html?t=16u-af-national', 'Team pages', 'Roster tiles, schedule with logos, results, text alerts and coach tools.', '']]],
    ['Directors', 'The private side of the site.', [
      ['office.html', 'Director\'s office', 'One inbox for every form on the site, tryout check in, all teams, coach compliance and messages to families.', 'Demo code 2006'],
      ['coaches.html', 'Coaches by region', 'Every coach with a profile page, plus the coaches announced this fall.', '']]],
    ['Money for the club', 'Ways the site brings money in.', [
      ['fundraise.html', 'Team fundraisers', 'A fundraiser page for every team, with a supporter wall and player leaderboard.', ''],
      ['sponsor.html', 'Sponsor the club', 'Packages and a live preview of a business logo on a real team page.', ''],
      ['host.html', 'AF tournaments', 'The club\'s own tournaments, with team entry.', ''],
      ['camps.html', 'Camps and clinics', 'Dates and sign up for college exposure clinics and skills camps.', '']]]
  ];
  X.pages.tour = function (H) {
    var esc = H.esc, n = G.reduce(function (a, g) { return a + g[2].length; }, 0);
    return H.pageHead('Tour this <span class="wm">site</span>', n + ' things this site does for American Freedom, grouped by who uses them. Every page works on a phone.') +
      '<section class="sec sec--tight"><div class="wrap"><nav class="tour-jump" aria-label="Jump to a group">' + G.map(function (g, i) { return '<a href="#tg' + i + '">' + esc(g[0]) + '</a>'; }).join('') + '</nav>' +
      G.map(function (g, i) {
        return '<h2 class="agehead" id="tg' + i + '" style="scroll-margin-top:100px">' + esc(g[0]) + ' <span>' + esc(g[1]) + '</span></h2><div class="tour-grid">' + g[2].map(function (f) {
          return '<a class="tour-card" href="' + f[0] + '"><b>' + esc(f[1]) + '</b><span>' + esc(f[2]) + '</span>' + (f[3] ? '<i>' + esc(f[3]) + '</i>' : '') + '<em>Open ' + H.I.arrow + '</em></a>';
        }).join('') + '</div>';
      }).join('') +
      '<div class="blk mt" style="margin-top:40px"><div class="blk__top"><h2>Reset the demo</h2></div><p>Clears everything typed into this sample on this device: profiles, sign ups, saved lists, plans, follows and the office inbox.</p><p class="mt"><button type="button" class="btn btn--ink" id="tourReset">Clear my demo data</button> <span id="tourMsg" class="mute" aria-live="polite"></span></p></div>' +
      '<p class="note">This is a sample site. Real club information comes from American Freedom\'s own website, Facebook and Instagram. Anything made up is marked Sample.</p></div></section>';
  };
  X.init.tour = function () {
    document.getElementById('tourReset').addEventListener('click', function () {
      try { Object.keys(localStorage).filter(function (k) { return k.indexOf('af_') === 0; }).forEach(function (k) { localStorage.removeItem(k); }); Object.keys(sessionStorage).filter(function (k) { return k.indexOf('af_') === 0; }).forEach(function (k) { sessionStorage.removeItem(k); }); } catch (e) { }
      document.getElementById('tourMsg').textContent = 'Cleared. Every page is back to how it starts.';
    });
  };
})();
