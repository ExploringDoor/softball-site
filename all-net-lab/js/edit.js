/* Changing the words right on the page. Loaded last, after the page's own scripts have drawn.
   Everyone:   words the lab has changed (doc.text) are put over the words the page was built with.
   Signed in:  a small strip at the bottom: Change this page, Undo last change, Sign out.
   Changing:   every piece of wording that can be changed sits in a dotted box. Tap it and type. Nothing is saved until Save.
   What can be changed: wording written in the page itself, inside <main>. Never buttons, form questions, the menu,
   numbers a tool works out, or anything that tells a visitor a part is a sample or a concept picture.
   js/live.js explains where the changes are kept. */
(function () {
  'use strict';
  var X = window.ANLE;
  if (!X) return;
  var doc = X.doc, page = document.body.getAttribute('data-page') || 'page';
  var main = document.querySelector('main');
  var PLAIN = { SCRIPT: 1, STYLE: 1, SELECT: 1, OPTION: 1, TEXTAREA: 1, BUTTON: 1, TITLE: 1, LABEL: 1, LEGEND: 1, NOSCRIPT: 1 };
  /* never offered for changing */
  var KEEP = 'button, select, label, legend, textarea, svg, .btn, .kchip, .chip, .stag, .sample-flag, .strip, figcaption, [aria-live], [role="status"], .ed, .ed-bar';
  var LABEL = /\b(sample|concept|not a real|not built|made up|invented)\b/i;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function api(body, key) {
    return fetch('/api/content', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key || X.get(X.LS, 'anle_key') || '' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { status: r.status, error: 'save_failed' }; }); });
  }
  function keep(out) {
    if (out && out.content && out.at) X.set(X.LS, 'anle_doc', JSON.stringify({ text: out.content.text, at: out.at }));
    /* ask for the public copy of the changes, so the next visitor gets the new one */
    try { fetch('/api/live', { cache: 'no-store', keepalive: true }).catch(function () {}); } catch (e) {}
  }
  function textNodes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), out = [], n;
    while ((n = w.nextNode())) out.push(n);
    return out;
  }
  function inSvg(el) { return !!(el.closest && el.closest('svg')); }

  /* ---------- the sign in page ---------- */
  if (page === 'signin') {
    var form = $('#si-form'), msg = $('#si-msg');
    if (X.signedIn) { $('#si-in').hidden = false; form.hidden = true; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var pw = $('#si-pw').value.trim();
      if (!pw) { msg.textContent = 'Type the password first.'; msg.hidden = false; return; }
      $('#si-go').disabled = true; msg.textContent = 'Checking.'; msg.hidden = false;
      api({ action: 'check' }, pw).then(function (j) {
        $('#si-go').disabled = false;
        if (j.ok) { X.set(X.LS, 'anle_key', pw); location.href = 'index.html'; return; }
        msg.textContent = j.error === 'wrong_password' ? 'That password did not match. Try it again.' :
          j.error === 'not_set_up' ? 'Changing the site is not switched on yet.' : 'That did not go through. Check your connection and try again.';
      }, function () { $('#si-go').disabled = false; msg.textContent = 'That did not go through. Check your connection and try again.'; });
    });
    return;
  }
  if (!main) return;

  /* ---------- for everyone: the lab's changed words go over the built ones ---------- */
  var hasText = !X.skipped && Object.keys(doc.text).some(function (k) { return k.indexOf(page + '.') === 0; });
  function overlay() {
    if (!hasText) return;
    textNodes(main).forEach(function (n) {
      var p = n.parentNode; if (!p || PLAIN[p.nodeName] || inSvg(p)) return;
      var t = norm(n.nodeValue); if (t.length < 2) return;
      var v = doc.text[page + '.' + hash(t)];
      if (v && v !== t) { X.changed++; n.nodeValue = n.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, function (m, a, b) { return a + v + b; }); }
    });
  }

  if (!X.editing) {
    overlay();
    if (hasText && window.MutationObserver) {
      var t0 = 0;
      new MutationObserver(function () { clearTimeout(t0); t0 = setTimeout(overlay, 30); }).observe(main, { childList: true, subtree: true });
    }
    if (X.signedIn) strip();
    return;
  }

  /* ---------- signed in, not changing anything yet ---------- */
  function strip() {
    var bar = document.createElement('div');
    bar.className = 'ed-bar';
    bar.innerHTML = '<div class="ed-in"><p id="ed-say">' + (X.skipped ? 'The last change stopped this page from working, so it is showing without your changes. Press Undo.' : 'You are signed in.') + '</p>' +
      '<div class="ed-btns"><button type="button" id="ed-start">Change this page</button><button type="button" class="ed-q" id="ed-undo">Undo last change</button><button type="button" class="ed-q" id="ed-out">Sign out</button></div></div>';
    document.body.appendChild(bar); document.body.classList.add('ed-on');
    var say = $('#ed-say');
    function lost() { X.set(X.LS, 'anle_key', null); say.textContent = 'The password has changed. Sign in again.'; setTimeout(function () { location.href = 'edit.html'; }, 1400); }
    $('#ed-start').addEventListener('click', function () {
      say.textContent = 'Getting the page ready.';
      api({ action: 'get' }).then(function (j) {
        if (j.status === 401) return lost();
        if (j.error) { say.textContent = 'That did not go through. Check your connection and try again.'; return; }
        if (j.at) keep(j); else X.set(X.LS, 'anle_doc', null);
        X.set(X.SS, 'anle_skip', null); X.set(X.SS, 'anle_edit', '1'); location.reload();
      }, function () { say.textContent = 'That did not go through. Check your connection and try again.'; });
    });
    $('#ed-undo').addEventListener('click', function () {
      if (!window.confirm('Put the site back to how it was before your last save?')) return;
      say.textContent = 'Putting it back.';
      api({ action: 'undo' }).then(function (j) {
        if (j.status === 401) return lost();
        if (j.error) { say.textContent = j.error === 'nothing_to_undo' ? 'There is nothing to undo.' : 'That did not go through. Try again.'; return; }
        keep(j); X.set(X.SS, 'anle_skip', null); location.reload();
      }, function () { say.textContent = 'That did not go through. Try again.'; });
    });
    $('#ed-out').addEventListener('click', function () { X.set(X.LS, 'anle_key', null); X.set(X.LS, 'anle_doc', null); location.reload(); });
  }

  /* ---------- changing this page ---------- */
  var MODE = (function () { var d = document.createElement('div'); try { d.contentEditable = 'plaintext-only'; return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; } catch (e) { return 'true'; } })();
  var dirty = false;
  var built = null;   /* the hash of every piece of wording written in this page's own file. Only those can be changed. */
  function box(text, h) {
    var s = document.createElement('x-ed');   /* its own tag, so no style written for a span lands on it */
    s.className = 'ed'; s.textContent = text; s.setAttribute('data-was', text); s.setAttribute('data-h', h);
    s.contentEditable = MODE; s.spellcheck = true;
    return s;
  }
  function sweep() {
    if (!built) return;
    textNodes(main).forEach(function (n) {
      var p = n.parentNode, v = n.nodeValue; if (!p || !p.closest) return;
      if (PLAIN[p.nodeName] || p.closest(KEEP)) return;
      var t = norm(v); if (t.length < 2 || !/[A-Za-z]{2}/.test(t) || LABEL.test(t)) return;
      var h = hash(t); if (!built[h]) return;
      var now = doc.text[page + '.' + h] || t;
      var lead = /^\s*/.exec(v)[0], tail = /\s*$/.exec(v)[0];
      var f = document.createDocumentFragment();
      if (lead) f.appendChild(document.createTextNode(lead));
      f.appendChild(box(now, h));
      if (tail) f.appendChild(document.createTextNode(tail));
      p.replaceChild(f, n);
    });
  }

  var bar = document.createElement('div');
  bar.className = 'ed-bar ed-live';
  bar.innerHTML = '<div class="ed-in"><p id="ed-say">Getting the page ready.</p>' +
    '<div class="ed-btns"><button type="button" id="ed-save">Save my changes</button><button type="button" class="ed-q" id="ed-cancel">Cancel</button></div></div>';
  document.body.appendChild(bar);
  document.body.classList.add('ed-on', 'ed-editing');
  var say = $('#ed-say');

  /* read this page's own file, to know which words were written in it and which a tool worked out */
  fetch(location.pathname + '?ed=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
    var src = new DOMParser().parseFromString(html, 'text/html'), m = src.querySelector('main');
    built = {};
    if (m) textNodes(m).forEach(function (n) { var t = norm(n.nodeValue); if (t.length >= 2) built[hash(t)] = 1; });
    sweep();
    say.textContent = $('.ed', main) ? 'Tap any words in a dotted box and type. Nothing changes on the site until you press Save.' : 'There are no words to change on this page.';
    if (window.MutationObserver) {
      var t1 = 0, mo = new MutationObserver(function () { clearTimeout(t1); t1 = setTimeout(function () { mo.disconnect(); sweep(); watch(); }, 40); });
      var watch = function () { mo.observe(main, { childList: true, subtree: true }); };
      watch();
    }
  }).catch(function () { say.textContent = 'This page could not be made ready. Check your connection, press Cancel and try again.'; });

  main.addEventListener('input', function (e) {
    var s = e.target.closest && e.target.closest('.ed'); if (!s) return;
    dirty = true; s.classList.toggle('ed-ch', s.textContent !== s.getAttribute('data-was'));
  });
  main.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.closest && e.target.closest('.ed')) { e.preventDefault(); e.target.blur(); }
  });
  /* a space typed in a question heading is a space, not a tap that opens the answer */
  main.addEventListener('keyup', function (e) {
    if (e.key === ' ' && e.target.closest && e.target.closest('.ed') && e.target.closest('summary')) e.preventDefault();
  });
  main.addEventListener('paste', function (e) {
    var s = e.target.closest && e.target.closest('.ed'); if (!s) return;
    e.preventDefault();
    var txt = ((e.clipboardData || window.clipboardData).getData('text/plain') || '').replace(/\s+/g, ' ');
    document.execCommand('insertText', false, txt);
  });
  /* a tap on words inside a link or a question is a tap to change the words, not to follow the link */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var ed = e.target.closest('.ed');
    if (ed && e.target.closest('a, summary')) { e.preventDefault(); e.stopPropagation(); ed.focus(); return; }
    var a = e.target.closest('a'); if (!a || a.closest('.ed-bar')) return;
    if (dirty) { e.preventDefault(); e.stopPropagation(); say.textContent = 'Press Save or Cancel before you go to another page.'; }
  }, true);
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  function stop(s, text) { say.textContent = text; s.classList.add('ed-bad'); s.scrollIntoView({ block: 'center' }); }

  $('#ed-save').addEventListener('click', function () {
    var text = {}, bad = false;
    $$('.ed-bad', main).forEach(function (s) { s.classList.remove('ed-bad'); });
    $$('.ed', main).forEach(function (s) {
      if (bad) return;
      var v = norm(s.textContent), was = norm(s.getAttribute('data-was'));
      if (v === was) return;
      if (!v) { bad = true; return stop(s, 'This box cannot be left empty. Type something in it, or press Cancel.'); }
      text[page + '.' + s.getAttribute('data-h')] = v;
    });
    if (bad) return;
    if (!Object.keys(text).length) { leave(); return; }
    say.textContent = 'Saving.'; $('#ed-save').disabled = true;
    api({ action: 'save', text: text, page: page }).then(function (j) {
      $('#ed-save').disabled = false;
      if (j.status === 401) { say.textContent = 'The password has changed. Your typing is still here. Sign in again in another tab, then press Save.'; return; }
      if (j.error) { say.textContent = 'That did not save. Check your connection and press Save again.'; return; }
      keep(j); leave();
    }, function () { $('#ed-save').disabled = false; say.textContent = 'That did not save. Check your connection and press Save again.'; });
  });
  $('#ed-cancel').addEventListener('click', function () {
    if (dirty && !window.confirm('Leave without saving what you typed?')) return;
    leave();
  });
  function leave() { dirty = false; X.set(X.SS, 'anle_edit', null); location.reload(); }
})();
