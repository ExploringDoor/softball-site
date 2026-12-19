/* All Net Shooting Lab: team-rentals.html, the sample team rental request. Plain JavaScript.
   Nothing is sent and nothing is kept: no network, no storage of any kind, no timers. What the coach types is
   only put back on the screen with textContent, never into the address, and it is cleared when the request is
   "sent". The lab has posted no rental hours or prices, so the page states none. */
(function () {
  'use strict';
  var K = window.KIT;
  if (!K) return;
  var $ = K.$;
  var name = $('#tm-name'), grade = $('#tm-grade'), nameField = $('#tm-name-f');
  var say = $('#tm-say'), form = $('#tm-form'), done = $('#tm-done');

  var players = K.stepper($('#tm-players'), { min: 5, max: 20, value: 10, onChange: draw });
  var weeks = K.stepper($('#tm-weeks'), { min: 1, max: 20, value: 8, onChange: draw });
  var days = K.anyOf($('#tm-days'), draw);
  var when = K.oneOf($('#tm-when'), draw);

  var line = K.sample('form');
  if (line) $('#tm-line').textContent = line;

  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  /* ['Tue'] 'Tue', ['Tue', 'Thu'] 'Tue and Thu', ['Mon', 'Wed', 'Fri'] 'Mon, Wed and Fri' */
  function list(a) {
    if (a.length < 2) return a.join('');
    return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  }
  /* 'Tigers 6th grade girls, 10 players, Tue and Thu, evening, 8 weeks.' Parts not given yet are left out. */
  function sentence() {
    var parts = [], who = clean(clean(name.value) + ' ' + clean(grade.value)), d = days.get(), w = when.get();
    var p = players.get(), n = weeks.get();
    if (who) parts.push(who);
    parts.push(p + (p === 1 ? ' player' : ' players'));
    if (d.length) parts.push(list(d));
    if (w) parts.push(w);
    parts.push(n + (n === 1 ? ' week' : ' weeks'));
    return parts.join(', ') + '.';
  }
  function draw() { say.textContent = sentence(); }
  function bad(on) {
    nameField.classList.toggle('bad', on);
    if (on) name.setAttribute('aria-invalid', 'true');
    else name.removeAttribute('aria-invalid');
  }
  function reset() {
    name.value = '';
    grade.value = '';
    players.set(10, true);
    weeks.set(8, true);
    days.set([]);
    when.set('', true);
    bad(false);
    draw();
  }

  name.addEventListener('input', function () { if (clean(name.value)) bad(false); draw(); });
  grade.addEventListener('input', draw);

  $('#tm-send').addEventListener('click', function () {
    if (!clean(name.value)) {
      bad(true);
      name.focus();
      return;
    }
    $('#tm-done-say').textContent = sentence();
    reset();
    form.hidden = true;
    done.hidden = false;
    $('#tm-done-h').focus();
  });
  $('#tm-again').addEventListener('click', function () {
    reset();
    done.hidden = true;
    form.hidden = false;
    name.focus();
  });

  /* Back can bring the page back from memory with fields the browser filled in again: read them afresh */
  K.onReturn(draw);
  draw();
})();
