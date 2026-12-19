/* All Net Shooting Lab: questions by topic, and what the lab has not posted yet (questions.html).
   Counts are read from the page itself. Nothing is saved. */
(function () {
  'use strict';
  var KIT = window.KIT;
  if (!KIT) return;
  var faq = KIT.$('.faq');
  if (!faq) return;
  var qs = KIT.$all('details[data-g]', faq);

  /* ---------- topic chips ---------- */
  var box = KIT.$('#faq-chips', faq);
  if (box && qs.length) {
    var read = KIT.$('#faq-read', box);
    var names = {};
    var count = function (g) { return g === 'all' ? qs.length : qs.filter(function (d) { return d.getAttribute('data-g') === g; }).length; };
    KIT.$all('.kchip', box).forEach(function (c) {
      var g = c.getAttribute('data-v'), n = document.createElement('span');
      names[g] = c.textContent.replace(/\s+/g, ' ').trim();
      n.className = 'faq-n';
      n.textContent = String(count(g));
      c.appendChild(document.createTextNode(' '));
      c.appendChild(n);
    });
    var show = function (g) {
      var shown = 0, first = null;
      qs.forEach(function (d) {
        var on = g === 'all' || d.getAttribute('data-g') === g;
        d.hidden = !on;
        d.classList.remove('kfirst');
        if (on) { shown++; if (!first) first = d; }
      });
      if (first) first.classList.add('kfirst');
      read.textContent = g === 'all'
        ? 'Showing all ' + qs.length + ' questions.'
        : 'Showing ' + shown + ' of ' + qs.length + ' questions: ' + names[g] + '.';
    };
    var pick = KIT.oneOf(box, show);
    box.hidden = false;
    show(pick.get() || 'all');
  }

  /* ---------- not posted yet ---------- */
  var ny = KIT.$('#faq-notyet', faq), list = KIT.$('#faq-notyet-list', faq);
  if (ny && list) {
    KIT.notPosted('faq').forEach(function (r) {
      var li = document.createElement('li');
      li.textContent = r.t;
      list.appendChild(li);
    });
    ny.hidden = !list.children.length;
  }
})();
