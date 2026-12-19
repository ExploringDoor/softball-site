/* All Net Shooting Lab: the sample door pass (pass.html). Plain JavaScript, no libraries.
   SAMPLE: the whole pass is made up. The lab says a QR code is sent to the phone after booking and it unlocks the
   door (LABX.door), but it has shown no door screen, so the code here is a drawing (KIT.passCode) with SAMPLE in it.
   Which pass shows: a full pick in the address (shown, never saved), else the booking held in this tab, else the
   example pass (LABSAMPLE.defaultPass). No timers, no network calls, no dates, no names. */
(function () {
  'use strict';
  var KIT = window.KIT, LAB = window.LAB, LABX = window.LABX;
  if (!KIT || !LAB || !LABX) return;
  var $ = KIT.$;
  var card = $('#ps-card');
  if (!card) return;

  function two(n) { return (n < 10 ? '0' : '') + n; }

  /* the pass to show and where it came from: 'query', 'held' or 'example' */
  function pick(ignoreQuery) {
    var b = ignoreQuery ? null : KIT.booking.fromQuery(true);
    if (b) return { b: b, from: 'query' };
    b = KIT.booking.get();
    if (b) return { b: b, from: 'held' };
    var S = window.LABSAMPLE;
    b = KIT.booking.clean(S && S.defaultPass);
    return b ? { b: b, from: 'example' } : null;
  }

  var current = null;

  function draw(ignoreQuery) {
    current = pick(ignoreQuery);
    if (!current) { card.hidden = true; return; }
    var b = current.b, p = LAB.plans[b.m], h = KIT.hoursFor(b.d);

    $('#ps-bay').textContent = two(b.b);
    $('#ps-time').textContent = KIT.span(b.t, p.mins);
    $('#ps-day').textContent = h.name;
    $('#ps-plan').textContent = p.name;
    /* the seed is the booking as a string, so the same booking always gets the same drawing */
    $('#ps-code').innerHTML = KIT.passCode(KIT.booking.toQuery(b));

    var adult = $('#ps-adult');
    adult.hidden = b.u !== 1;
    adult.textContent = b.u === 1 ? 'An adult comes too. ' + KIT.rule('adult') : '';

    $('#ps-example').hidden = current.from !== 'example';
    var linked = $('#ps-linked');
    linked.hidden = current.from !== 'query';
    /* h=1: book.js sent it here because this browser would not hold the booking */
    if (current.from === 'query') {
      linked.textContent = /[?&]h=1(&|$)/.test(window.location.search) ?
        'This browser would not hold the booking, so it rides in the address.' :
        'This pass came from a link. It is not held in this tab.';
    }
    $('#ps-book').hidden = current.from !== 'example';
    var change = $('#ps-change');
    change.hidden = current.from === 'example';
    change.setAttribute('href', 'book.html?' + KIT.booking.toQuery(b));
    $('#ps-cancel').hidden = current.from !== 'held';
  }

  /* fixed lines: three of the lab's rules, the lab's own door sentence, and the sample sentence */
  $('#ps-rules').innerHTML = ['members', 'cameras', 'respect'].map(function (k) {
    return '<li>' + KIT.esc(KIT.rule(k)) + '</li>';
  }).join('');
  $('#ps-real').textContent = 'From the lab: ' + LABX.door.charAt(0).toLowerCase() + LABX.door.slice(1);
  $('#ps-sline').textContent = KIT.sample('pass');

  $('#ps-cancel').addEventListener('click', function () {
    KIT.booking.clear();
    draw(true);
    $('#ps-example').setAttribute('tabindex', '-1');
    $('#ps-example').focus();
  });

  KIT.share($('#ps-send'), function () {
    var b = current ? current.b : null;
    if (!b) return { url: 'pass.html' };
    return {
      title: 'Door pass (sample) | All Net Shooting Lab',
      text: 'A sample door pass: Bay ' + two(b.b) + ', ' + KIT.hoursFor(b.d).name + ', ' + KIT.span(b.t, LAB.plans[b.m].mins) + '.',
      url: 'pass.html?' + KIT.booking.toQuery(b)
    };
  });

  draw(false);
  KIT.homeCard($('#ps-home'));
  /* Back from the booking page: the pick may have changed in this tab */
  KIT.onReturn(function () { draw(false); });
})();
