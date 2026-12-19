/* All Net Shooting Lab: the pre-sign up extras (pre-sign-up.html).
   1. A tap grid in step 4 that writes the days and times box in plain words.
   2. A hint under Athlete age when the lab's adult rule applies.
   3. "What the lab would receive": on the sample send, the end panel repeats what was typed, built with textContent.
   Nothing here is sent, stored or put in the address. js/site.js is not changed: this file reads the form just
   before js/site.js resets it, and the readout is gone when the page is left or reloaded. */
(function () {
  'use strict';
  var KIT = window.KIT, LABX = window.LABX;
  if (!KIT) return;
  var form = KIT.$('#presign');
  if (!form) return;

  var DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  var DAYW = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };
  var PARTS = [['am', 'morning'], ['pm', 'afternoon'], ['eve', 'evening']];

  /* 'Mon', 'Mon and Wed', 'Mon, Wed and Fri' */
  function list(words) {
    if (words.length < 2) return words.join('');
    return words.slice(0, -1).join(', ') + ' and ' + words[words.length - 1];
  }
  /* ticked values like ['mon-pm', 'wed-pm', 'sat-am'] -> 'Sat morning. Mon and Wed afternoon.' */
  function sentence(vals) {
    var out = [];
    PARTS.forEach(function (p) {
      var days = DAYS.filter(function (d) { return vals.indexOf(d + '-' + p[0]) > -1; });
      if (days.length) out.push(list(days.map(function (d) { return DAYW[d]; })) + ' ' + p[1] + '.');
    });
    return out.join(' ');
  }

  /* ---------- 1. the tap grid ---------- */
  var grid = KIT.$('#when', form), box = KIT.$('#times', form);
  if (grid && box) {
    var cells = KIT.$all('input[type="checkbox"]', grid), use = KIT.$('#when-use', grid);
    var typed = false, wrote = '';
    var ticked = function () { return cells.filter(function (c) { return c.checked; }).map(function (c) { return c.value; }); };
    var write = function () {
      wrote = sentence(ticked());
      box.value = wrote;
    };
    var setTyped = function (on) { typed = on; use.hidden = !on; };
    cells.forEach(function (c) {
      c.addEventListener('change', function () {
        if (!typed) write();
        else use.hidden = false;
      });
    });
    /* the input event fires only for the visitor's own typing, never for box.value set here */
    box.addEventListener('input', function () {
      if (box.value === '') setTyped(false);
      else setTyped(box.value !== wrote);
    });
    use.addEventListener('click', function () { setTyped(false); write(); box.focus(); });
    form.addEventListener('reset', function () { wrote = ''; setTyped(false); });
    /* a browser that brings back ticks or typing (reload, Back) gets the matching state */
    var sync = function () {
      var s = sentence(ticked());
      if (box.value === '' || box.value === s) { wrote = s; box.value = s; setTyped(false); }
      else { wrote = s; setTyped(true); }
    };
    sync();
    KIT.onReturn(sync);
    grid.hidden = false;
  }

  /* ---------- 2. the adult rule hint under Athlete age ---------- */
  var age = KIT.$('#age', form);
  var limit = LABX && LABX.adultAge ? LABX.adultAge : 15;
  if (age) {
    var field = age.closest('.field'), hint = null;
    var check = function () {
      var nums = (age.value.match(/\d+/g) || []).map(Number);
      var young = nums.some(function (n) { return n >= 1 && n <= limit; });
      if (young && !hint) {
        hint = document.createElement('p');
        hint.className = 'hint when-age';
        hint.textContent = 'Athletes ' + limit + ' and under come with an adult. That is the lab\'s rule.';
        field.appendChild(hint);
      } else if (!young && hint) {
        hint.parentNode.removeChild(hint);
        hint = null;
      }
    };
    age.addEventListener('input', check);
    form.addEventListener('reset', function () { if (hint) { hint.parentNode.removeChild(hint); hint = null; } });
    check();
    KIT.onReturn(check);
  }

  /* ---------- 3. what the lab receives ---------- */
  var done = KIT.$('#sample-done');
  var val = function (id) { var el = KIT.$('#' + id, form); return el ? el.value.replace(/\s+/g, ' ').trim() : ''; };
  /* the words a ticked option shows (its first span), never the raw value */
  var words = function (input) {
    var s = input.closest('label') ? KIT.$('span', input.closest('label')) : null;
    return s ? s.textContent.replace(/\s+/g, ' ').trim() : '';
  };
  var picked = function (name) {
    return KIT.$all('input[name="' + name + '"]:checked', form);
  };
  var read = function () {
    var rows = [], NA = 'Not answered';
    var add = function (k, v) { rows.push([k, v || NA]); };
    add('Name', val('name'));
    add('Email', val('email'));
    add('Phone', val('phone'));
    add('City', val('city'));
    add('Athlete age', val('age'));
    var m = picked('membership')[0];
    add('Shooting', m ? words(m) + (KIT.priceRange(m.value) ? ', ' + KIT.priceRange(m.value) : '') : '');
    add('Training', picked('training').map(words).join('; '));
    add('Trainer', picked('trainer').map(words).join('; '));
    var c = picked('combo')[0];
    add('Combo', c ? words(c) : '');
    add('Days and times', val('times'));
    var l = picked('location')[0];
    add('Location', l ? words(l) : '');
    add('Ideas ticked', picked('extras').map(words).join('; '));
    [['must', 'What would make it a must join'], ['concerns', 'Questions or concerns'],
      ['ideas', 'Ideas to add'], ['other', 'Other feedback']].forEach(function (w) {
      var v = val(w[0]);
      if (v) rows.push([w[1], v]);
    });
    return rows;
  };
  var show = function (rows) {
    var old = KIT.$('.when-recv', done);
    if (old) old.parentNode.removeChild(old);
    var wrap = document.createElement('div'), tag = document.createElement('span');
    var line = document.createElement('p'), dl = document.createElement('dl'), fact = document.createElement('p');
    wrap.className = 'when-recv';
    tag.className = 'tag';
    tag.textContent = 'What the lab would receive';
    line.className = 'when-recv-l';
    line.textContent = 'Built from what you just typed, on this screen only. It is gone when you leave the page.';
    dl.className = 'when-dl';
    rows.forEach(function (r) {
      var d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = r[0];
      dd.textContent = r[1];
      d.appendChild(dt);
      d.appendChild(dd);
      dl.appendChild(d);
    });
    fact.className = 'when-recv-f';
    fact.textContent = 'Founding members get first access, and membership is capped at capacity.';
    wrap.appendChild(tag);
    wrap.appendChild(line);
    wrap.appendChild(dl);
    wrap.appendChild(fact);
    var btns = KIT.$('.btns', done);
    if (btns) done.insertBefore(wrap, btns); else done.appendChild(wrap);
  };
  if (done) {
    /* capture phase on document: this runs before js/site.js's own submit handler resets the form */
    document.addEventListener('submit', function (e) {
      if (e.target !== form) return;
      var steps = KIT.$all('fieldset.step', form);
      var lastStep = steps[steps.length - 1];
      if (!lastStep || !lastStep.classList.contains('active')) return;
      show(read());
    }, true);
  }
})();
