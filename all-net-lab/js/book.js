/* All Net Shooting Lab: the sample booking screen (book.html). Plain JavaScript, no libraries.
   SAMPLE: the start times and which bays are taken are made up (js/data-sample.js). The hours, the five bays and
   the session lengths are the lab's own (js/data.js, js/data-tools.js). Nothing is booked or sent: a finished pick
   is held in this tab only (sessionStorage, through KIT.booking) and the door pass page reads it.
   No timers, no network calls, no random numbers, no dates. */
(function () {
  'use strict';
  var KIT = window.KIT, LAB = window.LAB, LABX = window.LABX;
  if (!KIT || !LAB || !LABX) return;
  var $ = KIT.$, $all = KIT.$all;
  var panel = $('#bk-panel');
  if (!panel) return;

  var WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
  var bays = LABX.bays || 5;

  /* the pick: m membership, d kind of day, part of day, t start, b bay, u 15 or under (-1 not answered).
     want is a bay asked for by ?b that waits for a time where it is open. */
  var st = { m: 's2', d: 'school', part: 'pm', t: null, b: 0, u: -1, want: 0 };

  var read = $('#bk-read');
  var slotsEl = $('#bk-slots'), partsEl = $('#bk-p'), opensEl = $('#bk-opens');
  var baysEl = $('#bk-bays'), baysNote = $('#bk-bays-note');
  var bayGs = $all('g.bay', baysEl);

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function mins() { return LAB.plans[st.m].mins; }
  function say(s) { read.textContent = s; }

  /* ---------- 01 membership and 02 kind of day ---------- */

  var mGroup = KIT.oneOf($('#bk-m'), function (v) { st.m = v; clearTime(); drawAll(); say(summary()); });
  var dGroup = KIT.oneOf($('#bk-d'), function (v) { st.d = v; clearTime(); drawAll(); say(summary()); });
  var uGroup = KIT.oneOf($('#bk-u'), function (v) { st.u = v === '1' ? 1 : 0; drawAfter(); });

  function clearTime() { st.t = null; st.b = 0; st.want = 0; }

  function drawM() {
    var p = LAB.plans[st.m];
    /* su is "up to 1 hour on the machine", once a day; s1 and s2 are 45 minute sessions */
    $('#bk-m-line').textContent = st.m === 'su' ? 'Up to ' + KIT.dur(p.mins) + ' a day' : p.mins + ' minute session';
  }
  function drawD() {
    var h = KIT.hoursFor(st.d);
    $('#bk-d-line').textContent = 'Planned hours ' + h.text;
  }

  /* ---------- 03 start time ---------- */

  function partsFor(d) {
    var seen = {}, out = [];
    KIT.starts(d, mins()).forEach(function (t) {
      var p = KIT.partOf(t);
      if (!seen[p]) { seen[p] = 1; out.push(p); }
    });
    return out;
  }
  function drawParts() {
    var list = partsFor(st.d), h = KIT.hoursFor(st.d);
    if (list.indexOf(st.part) < 0) st.part = list.indexOf('pm') > -1 ? 'pm' : list[0];
    partsEl.innerHTML = list.map(function (p) {
      return '<button class="kchip" type="button" data-v="' + p + '" aria-pressed="' + (p === st.part ? 'true' : 'false') + '">' + KIT.PARTS[p] + '</button>';
    }).join('');
    KIT.oneOf(partsEl, function (v) { st.part = v; drawSlots(); });
    /* a school day opens at 1:00 PM, so it has no morning: say so in plain text, not as a button */
    if (list.indexOf('am') < 0) {
      opensEl.textContent = 'Opens ' + KIT.clock(h.open) + ' on school days.';
      opensEl.hidden = false;
    } else {
      opensEl.textContent = '';
      opensEl.hidden = true;
    }
  }
  function drawSlots() {
    var len = mins();
    var list = KIT.starts(st.d, len).filter(function (t) { return KIT.partOf(t) === st.part; });
    slotsEl.innerHTML = list.map(function (t) {
      var open = KIT.openCount(st.d, len, t), full = open === 0;
      var label = KIT.clock(t) + (full ? ', full in this sample' : ', ' + open + ' bays open');
      return '<button class="slot' + (full ? ' full hatch' : '') + '" type="button" data-t="' + t + '" aria-pressed="' +
        (t === st.t ? 'true' : 'false') + '" aria-label="' + KIT.esc(label) + '">' +
        '<span class="slot-t">' + KIT.clock(t) + '</span><span class="slot-n">' + (full ? 'Full' : open + ' open') + '</span></button>';
    }).join('');
    $all('.slot', slotsEl).forEach(function (btn) {
      KIT.onPress(btn, function () { pickTime(parseInt(btn.getAttribute('data-t'), 10)); });
    });
  }
  function pickTime(t) {
    var len = mins();
    if (KIT.openCount(st.d, len, t) === 0) {
      say('All ' + (WORDS[bays] || bays) + ' bays are taken at ' + KIT.clock(t) + ' in this sample. Pick another time.');
      return;
    }
    st.t = t;
    var msg = '';
    var ask = st.b || st.want;
    if (ask && KIT.taken(st.d, len, t, ask)) {
      st.b = 0;
      st.want = ask;
      msg = 'Bay ' + two(ask) + ' is taken at ' + KIT.clock(t) + ' in this sample. Pick another bay or time.';
    } else if (ask) {
      st.b = ask;
    }
    drawSlots();
    drawBays();
    say(msg || summary());
  }

  /* ---------- 04 bay ---------- */

  function drawBays() {
    var len = mins(), hasT = st.t != null;
    baysEl.classList.toggle('wait', !hasT);
    baysNote.hidden = hasT;
    bayGs.forEach(function (g) {
      var b = parseInt(g.getAttribute('data-bay'), 10);
      var tk = hasT && KIT.taken(st.d, len, st.t, b);
      g.classList.toggle('taken', tk);
      g.classList.toggle('on', hasT && !tk && st.b === b);
      if (hasT && !tk) {
        g.setAttribute('role', 'button');
        g.setAttribute('tabindex', '0');
        g.setAttribute('aria-pressed', st.b === b ? 'true' : 'false');
        g.setAttribute('aria-label', 'Bay ' + b + ', open');
      } else {
        g.setAttribute('role', 'img');
        g.removeAttribute('tabindex');
        g.removeAttribute('aria-pressed');
        g.setAttribute('aria-label', tk ? 'Bay ' + b + ', taken in this sample' : 'Bay ' + b);
      }
    });
  }
  bayGs.forEach(function (g) {
    KIT.onPress(g, function () {
      var b = parseInt(g.getAttribute('data-bay'), 10);
      /* any bay before a time is picked does nothing; a taken bay says why */
      if (st.t == null) return;
      if (KIT.taken(st.d, mins(), st.t, b)) {
        say('Bay ' + two(b) + ' is taken at ' + KIT.clock(st.t) + ' in this sample. Pick another bay.');
        return;
      }
      st.b = b;
      st.want = 0;
      drawBays();
      say(summary());
    });
  });

  /* ---------- the readline, the age question, the rule line ---------- */

  function summary() {
    var h = KIT.hoursFor(st.d), p = LAB.plans[st.m];
    if (st.t == null) return 'Pick a start time, then a bay.';
    var when = KIT.span(st.t, mins());
    if (!st.b) {
      var n = KIT.openCount(st.d, mins(), st.t);
      return when + '. ' + n + ' bays open. Pick a bay.';
    }
    return 'Bay ' + two(st.b) + '. ' + h.name + '. ' + when + '. ' + p.name + '.';
  }

  var RULES = {
    s1: 'This is your 1 reservation for the week.',
    s2: 'This is 1 of your 2 reservations this week.',
    su: "This is today's reservation. Unlimited is up to 1 a day."
  };
  function drawAfter() {
    $('#bk-rule').textContent = RULES[st.m];
    var adult = $('#bk-adult');
    if (st.u === 1) {
      adult.textContent = 'An adult comes too. ' + KIT.rule('adult');
      adult.hidden = false;
    } else {
      adult.textContent = '';
      adult.hidden = true;
    }
  }

  function drawAll() {
    mGroup.set(st.m, true);
    dGroup.set(st.d, true);
    uGroup.set(st.u === -1 ? null : String(st.u), true);
    drawM();
    drawD();
    drawParts();
    drawSlots();
    drawBays();
    drawAfter();
  }

  /* ---------- hold the bay ---------- */

  $('#bk-hold').addEventListener('click', function () {
    if (st.t == null || !st.b) {
      say('Pick a start time and a bay first.');
      var h = st.t == null ? $('#bk-h-t') : $('#bk-h-b');
      h.focus();
      return;
    }
    var o = { m: st.m, d: st.d, t: st.t, b: st.b, u: st.u === 1 ? 1 : 0 };
    var held = KIT.booking.set(o);
    /* when this tab cannot hold it (private mode), the pass reads the pick from its address instead */
    window.location.href = held ? 'pass.html' : 'pass.html?' + KIT.booking.toQuery(o) + '&h=1';
  });

  /* ---------- the not decided list ---------- */

  $('#bk-notyet').innerHTML = KIT.notPosted('book').map(function (r) { return '<li>' + KIT.esc(r.t) + '</li>'; }).join('');
  var line = KIT.sample('book');
  if (line) $('#bk-sline').textContent = line;

  /* ---------- arriving: a pick in the address wins, else the one held in this tab ---------- */

  function load(o) {
    o = o || {};
    if (o.m) st.m = o.m;
    if (o.d) st.d = o.d;
    st.u = o.u === 0 || o.u === 1 ? o.u : -1;
    st.t = null;
    st.b = 0;
    st.want = 0;
    if (o.t != null) {
      st.t = o.t;
      st.part = KIT.partOf(o.t);
      if (o.b) {
        if (KIT.taken(st.d, mins(), o.t, o.b)) {
          st.want = o.b;
          drawAll();
          say('Bay ' + two(o.b) + ' is taken at ' + KIT.clock(o.t) + ' in this sample. Pick another bay or time.');
          return;
        }
        st.b = o.b;
      }
    } else if (o.b) {
      st.want = o.b;
    }
    drawAll();
    say(st.want ? 'Bay ' + two(st.want) + ' picked. Now pick a start time where it is open.' : summary());
  }

  function arrive() {
    var fromQ = KIT.booking.fromQuery();
    var keys = Object.keys(fromQ);
    load(keys.length ? fromQ : KIT.booking.get());
  }
  arrive();
  /* Back from the pass: redraw from what is held in this tab */
  KIT.onReturn(function () {
    var held = KIT.booking.get();
    if (held) load(held);
  });
})();
