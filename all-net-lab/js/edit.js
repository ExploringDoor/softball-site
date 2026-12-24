/* Changing the words and pictures right on the page. Loaded last, after the page's own scripts have drawn.
   Everyone:   words the lab has changed (doc.text) are put over the words the page was built with,
               and pictures the lab has replaced (doc.img) are shown in place of the built ones, on every page.
   Signed in:  a small strip at the bottom: Change this page, Undo last change, Sign out.
   Changing:   every piece of wording that can be changed sits in a dotted box. Tap it and type. Nothing is saved until Save.
               Every picture that can be changed has a dotted edge. Tap it and pick a new one from the phone.
   Pictures:   a concept picture carries the label "Concept picture. The lab is not built yet." That label cannot be typed over.
               Once the lab puts its own picture in that spot the label no longer describes it, so it is not shown for that
               picture. Undo brings back the concept picture and its label together. The sample member's face cannot be
               replaced: the member is invented, and a real face must never sit beside invented stats.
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
    if (out && out.content && out.at) X.set(X.LS, 'anle_doc', JSON.stringify({ text: out.content.text, img: out.content.img, at: out.at }));
    /* ask for the public copy of the changes, so the next visitor gets the new one */
    try { fetch('/api/live', { cache: 'no-store', keepalive: true }).catch(function () {}); } catch (e) {}
  }
  function textNodes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), out = [], n;
    while ((n = w.nextNode())) out.push(n);
    return out;
  }
  function inSvg(el) { return !!(el.closest && el.closest('svg')); }

  /* ---------- pictures ---------- */
  /* a picture's own address as the site was built, without the site name or a ?v= on the end */
  function srcPath(img) {
    var s = img.getAttribute('data-ed-src') || img.getAttribute('src') || '';
    if (!s || /^data:/.test(s)) return '';
    try { var u = new URL(s, location.href); s = u.origin === location.origin ? u.pathname : u.origin + u.pathname; } catch (e) {}
    return s;
  }
  function srcKey(img) { var s = srcPath(img); return s ? hash(s) : ''; }
  /* never the logo, an icon, or the sample member's face. Only pictures in the body of the page. */
  function canSwap(img) {
    if (!main || !main.contains(img) || img.closest('button, svg, nav, header, .face, .ed-bar')) return false;
    var s = srcPath(img);
    return !!s && !/\/(logo|icon)[^\/]*$/i.test(s) && !/\/img\/members\//i.test(s);
  }
  function showImg(img, url) {
    if (!img.hasAttribute('data-ed-src')) img.setAttribute('data-ed-src', img.getAttribute('src') || '');
    img.removeAttribute('srcset'); img.removeAttribute('sizes');
    /* the new picture is never stretched. Where the box has a fixed shape it is filled, keeping the top of the picture. */
    if (!img.style.objectFit) { img.style.objectFit = 'cover'; img.style.objectPosition = 'center 25%'; }
    img.src = url;
    /* the lab's own picture is not a concept picture: the concept label and description go with the picture they describe */
    var fig = img.closest('figure.concept');
    if (fig) fig.classList.add('ed-real');
    if (/^(concept picture|made up)/i.test(img.alt || '')) img.alt = 'Picture added by the lab.';
  }
  function swapAll(extra) {
    $$('img', main).forEach(function (img) {
      if (!canSwap(img)) return;
      var k = srcKey(img), u = k && ((extra && extra[k]) || doc.img[k]);
      if (u && img.getAttribute('src') !== u) { X.changed++; showImg(img, u); }
    });
  }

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

  var hasImg = !X.skipped && Object.keys(doc.img).length > 0;
  if (!X.editing) {
    overlay();
    if (hasImg) swapAll();
    if ((hasText || hasImg) && window.MutationObserver) {
      var t0 = 0;
      new MutationObserver(function () { clearTimeout(t0); t0 = setTimeout(function () { overlay(); if (hasImg) swapAll(); }, 30); }).observe(main, { childList: true, subtree: true });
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
  var dirty = false, uploading = 0, newImg = {}, target = null;
  var built = null;   /* the hash of every piece of wording written in this page's own file. Only those can be changed. */
  function box(text, h) {
    var s = document.createElement('x-ed');   /* its own tag, so no style written for a span lands on it */
    s.className = 'ed'; s.textContent = text; s.setAttribute('data-was', text); s.setAttribute('data-h', h);
    s.contentEditable = MODE; s.spellcheck = true;
    return s;
  }
  function pics() {
    swapAll(newImg);
    $$('img', main).forEach(function (img) {
      if (img.classList.contains('ed-pic') || !canSwap(img)) return;
      if (img.getAttribute('width') && +img.getAttribute('width') < 48) return;
      img.classList.add('ed-pic'); img.setAttribute('data-ed-k', srcKey(img));
      img.setAttribute('tabindex', '0'); img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Change this picture' + (img.alt ? ': ' + img.alt : ''));
    });
  }
  function sweep() {
    pics();
    if (!built) return;
    textNodes(main).forEach(function (n) {
      var p = n.parentNode, v = n.nodeValue; if (!p || !p.closest) return;
      if (PLAIN[p.nodeName] || (p.closest(KEEP) && !p.closest('.their-plan figcaption'))) return;   /* the plan's caption can change with its picture */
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
    '<div class="ed-btns"><button type="button" id="ed-save">Save my changes</button><button type="button" class="ed-q" id="ed-cancel">Cancel</button></div>' +
    '<input type="file" id="ed-file" accept="image/jpeg,image/png,image/webp,image/heic,image/*" hidden></div>';
  document.body.appendChild(bar);
  document.body.classList.add('ed-on', 'ed-editing');
  var say = $('#ed-say'), fileIn = $('#ed-file');
  pics();

  /* read this page's own file, to know which words were written in it and which a tool worked out */
  fetch(location.pathname + '?ed=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (html) {
    var src = new DOMParser().parseFromString(html, 'text/html'), m = src.querySelector('main');
    built = {};
    if (m) textNodes(m).forEach(function (n) { var t = norm(n.nodeValue); if (t.length >= 2) built[hash(t)] = 1; });
    sweep();
    say.textContent = $('img.ed-pic', main) ? 'Tap words in a dotted box and type. Tap a picture with a dotted edge to pick a new one. Nothing changes on the site until you press Save.' :
      $('.ed', main) ? 'Tap any words in a dotted box and type. Nothing changes on the site until you press Save.' : 'There is nothing to change on this page.';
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
    var pic = e.target.closest('img.ed-pic');
    if (pic) { e.preventDefault(); e.stopPropagation(); pick(pic); return; }
    var ed = e.target.closest('.ed');
    if (ed && e.target.closest('a, summary')) { e.preventDefault(); e.stopPropagation(); ed.focus(); return; }
    var a = e.target.closest('a'); if (!a || a.closest('.ed-bar')) return;
    if (dirty) { e.preventDefault(); e.stopPropagation(); say.textContent = 'Press Save or Cancel before you go to another page.'; }
  }, true);
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  main.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('ed-pic')) { e.preventDefault(); pick(e.target); }
  });

  /* ---------- pictures: shrink on the phone, send, show ---------- */
  function pick(img) { if (uploading) { say.textContent = 'One picture is still on its way. Give it a moment.'; return; } target = img; fileIn.value = ''; fileIn.click(); }
  function shrink(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var MAX = 1600, s = Math.min(1, MAX / Math.max(im.naturalWidth, im.naturalHeight));
        var c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c.toDataURL('image/jpeg', 0.84));
      };
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error('not_a_picture')); };
      im.src = url;
    });
  }
  fileIn.addEventListener('change', function () {
    var file = fileIn.files && fileIn.files[0], img = target; if (!file || !img) return;
    uploading++; say.textContent = 'Sending the picture.'; img.classList.add('ed-wait');
    shrink(file).then(function (dataUrl) { return api({ action: 'upload', type: 'image/jpeg', data: dataUrl }); }).then(function (j) {
      uploading--; img.classList.remove('ed-wait');
      if (j.status === 401) { say.textContent = 'The password has changed. Sign in again in another tab, then pick the picture again.'; return; }
      if (!j.url) { say.textContent = j.error === 'too_big' ? 'That picture is too big to send. Try a different one.' : 'The picture did not go through. Try it again.'; return; }
      var k = img.getAttribute('data-ed-k');
      newImg[k] = j.url; dirty = true;
      $$('img.ed-pic', main).forEach(function (o) { if (o.getAttribute('data-ed-k') === k) { showImg(o, j.url); o.classList.add('ed-ch'); } });
      say.textContent = 'New picture is in place. Press Save to keep it.';
    }, function () { uploading--; img.classList.remove('ed-wait'); say.textContent = 'That file could not be read as a picture. Try a different one.'; });
  });

  function stop(s, text) { say.textContent = text; s.classList.add('ed-bad'); s.scrollIntoView({ block: 'center' }); }

  $('#ed-save').addEventListener('click', function () {
    if (uploading) { say.textContent = 'One picture is still on its way. Give it a moment, then press Save.'; return; }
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
    if (!Object.keys(text).length && !Object.keys(newImg).length) { leave(); return; }
    say.textContent = 'Saving.'; $('#ed-save').disabled = true;
    api({ action: 'save', text: text, img: newImg, page: page }).then(function (j) {
      $('#ed-save').disabled = false;
      if (j.status === 401) { say.textContent = 'The password has changed. Your typing is still here. Sign in again in another tab, then press Save.'; return; }
      if (j.error) { say.textContent = 'That did not save. Check your connection and press Save again.'; return; }
      keep(j); leave();
    }, function () { $('#ed-save').disabled = false; say.textContent = 'That did not save. Check your connection and press Save again.'; });
  });
  $('#ed-cancel').addEventListener('click', function () {
    if (dirty && !window.confirm('Leave without saving your changes?')) return;
    leave();
  });
  function leave() { dirty = false; X.set(X.SS, 'anle_edit', null); location.reload(); }
})();
