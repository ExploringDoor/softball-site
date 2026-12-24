/* Edit kit: a client changes words and pictures right on the page. One file, any static site on Vercel.
   Everyone:   saved words and pictures are put on the page (window.EKLIVE comes from /api/live).
   Signed in:  a strip at the bottom: Change this page, Undo last change, Sign out.
   Changing:   every word and picture that can change sits in a dotted box. Tap words and type. Tap a picture
               to pick a new one. Nothing is saved until Save.

   Saved as    text: { "page.hash of the original words": "new words" }      one page at a time
               img:  { "hash of the original picture address": "new address" }  the same picture changes on every page

   Optional, set before this file loads:
   window.EDITKIT = { root: 'main', skip: '.price, .legal', page: 'home', adminLink: true, signin: 'edit.html' }
   Anything with the attribute data-noedit is left alone. */
(function () {
  'use strict';
  var CFG = window.EDITKIT || {};
  var LS = null, SS = null;
  try { LS = window.localStorage; SS = window.sessionStorage; LS.getItem('x'); } catch (e) { LS = SS = null; }
  function get(s, k) { try { return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function set(s, k, v) { try { if (s) { if (v == null) s.removeItem(k); else s.setItem(k, v); } } catch (e) {} }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

  /* the newest changes: the public copy, or the one this phone saved a moment ago */
  var doc = window.EKLIVE || null;
  try {
    var mine = JSON.parse(get(LS, 'ek_doc') || 'null');
    if (mine && mine.at && (!doc || !doc.at || mine.at > doc.at)) doc = mine;
    else if (mine) set(LS, 'ek_doc', null);
  } catch (e) {}
  doc = doc && typeof doc === 'object' ? doc : {};
  doc.text = doc.text && typeof doc.text === 'object' ? doc.text : {};
  doc.img = doc.img && typeof doc.img === 'object' ? doc.img : {};

  /* the site's top folder, worked out from where this file was loaded, so pages in folders find the sign in page */
  var BASE = (function () { var c = document.currentScript, m = c && c.src ? /^(.*\/)ek\/edit-kit\.js/.exec(c.src) : null; return m ? m[1] : ''; })();
  var SIGNIN = CFG.signin || BASE + 'edit.html';
  var signedIn = !!get(LS, 'ek_key');
  var editing = signedIn && get(SS, 'ek_edit') === '1';
  var page = (CFG.page || document.body.getAttribute('data-page') || (location.pathname.split('/').pop() || 'index').replace(/\.html?$/, '') || 'index')
    .toLowerCase().replace(/[^a-z0-9_-]/g, '-').slice(0, 40) || 'index';
  var SKIP = 'script, style, svg, select, option, textarea, button, label, input, noscript, iframe, nav, header, [data-noedit], [hidden], .ek-bar, .ek' + (CFG.skip ? ', ' + CFG.skip : '');
  function root() { return (CFG.root && $(CFG.root)) || $('main') || document.body; }
  function textNodes(r) { var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT, null), out = [], n; while ((n = w.nextNode())) out.push(n); return out; }
  /* a picture's key: its address as the page was built, without the site name or a ?v= on the end */
  function srcKey(img) {
    var s = img.getAttribute('data-ek-src') || img.getAttribute('src') || '';
    if (!s || /^data:/.test(s)) return '';
    try { var u = new URL(s, location.href); s = u.origin === location.origin ? u.pathname : u.origin + u.pathname; } catch (e) {}
    return hash(s);
  }
  function showImg(img, url) {
    if (!img.hasAttribute('data-ek-src')) img.setAttribute('data-ek-src', img.getAttribute('src') || '');
    img.removeAttribute('srcset'); img.removeAttribute('sizes');
    /* the new picture fills the old one's box and is never stretched */
    if (!img.style.objectFit) { img.style.objectFit = 'cover'; img.style.objectPosition = 'center 25%'; }
    img.src = url;
    var pic = img.parentNode && img.parentNode.nodeName === 'PICTURE' ? img.parentNode : null;
    if (pic) $$('source', pic).forEach(function (s) { s.remove(); });
  }
  function api(body, key) {
    return fetch('/api/content', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key || get(LS, 'ek_key') || '' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { status: r.status, error: 'save_failed' }; }); });
  }
  function keep(out) {
    if (out && out.content && out.at) set(LS, 'ek_doc', JSON.stringify({ text: out.content.text, img: out.content.img, data: out.content.data, at: out.at }));
    try { fetch('/api/live', { cache: 'no-store', keepalive: true }).catch(function () {}); } catch (e) {}
  }

  /* ---------- the sign in page ---------- */
  if (document.body.getAttribute('data-ek') === 'signin') {
    var form = $('#ek-form'), msg = $('#ek-msg');
    if (signedIn) { $('#ek-in').hidden = false; form.hidden = true; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var pw = $('#ek-pw').value.trim();
      if (!pw) { msg.textContent = 'Type the password first.'; msg.hidden = false; return; }
      $('#ek-go').disabled = true; msg.textContent = 'Checking.'; msg.hidden = false;
      api({ action: 'check' }, pw).then(function (j) {
        $('#ek-go').disabled = false;
        if (j.ok) { set(LS, 'ek_key', pw); location.href = form.getAttribute('data-home') || 'index.html'; return; }
        msg.textContent = j.error === 'wrong_password' ? 'That password did not match. Try it again.' :
          j.error === 'not_set_up' ? 'Changing the site is not switched on yet.' : 'That did not go through. Check your connection and try again.';
      }, function () { $('#ek-go').disabled = false; msg.textContent = 'That did not go through. Check your connection and try again.'; });
    });
    return;
  }

  /* ---------- for everyone: put the saved words and pictures on ---------- */
  var hasText = Object.keys(doc.text).length > 0, hasImg = Object.keys(doc.img).length > 0;
  function overlay() {
    var r = root();
    if (hasText) textNodes(r).forEach(function (n) {
      var p = n.parentNode; if (!p || !p.closest || p.closest(SKIP)) return;
      var t = norm(n.nodeValue); if (t.length < 2) return;
      var v = doc.text[page + '.' + hash(t)];
      if (v && v !== t) n.nodeValue = n.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, function (m, a, b) { return a + v + b; });
    });
    if (hasImg) $$('img', document.body).forEach(function (img) {
      if (img.closest('.ek-bar, [data-noedit]')) return;
      var k = srcKey(img), u = k && doc.img[k];
      if (u && img.getAttribute('src') !== u) showImg(img, u);
    });
  }
  function adminLink() {
    if (CFG.adminLink === false || $('a.ek-admin')) return;
    var f = $$('footer').pop(); if (!f) return;
    var a = document.createElement('a');
    a.className = 'ek-admin'; a.href = SIGNIN; a.textContent = 'Admin'; a.setAttribute('data-noedit', '');
    f.appendChild(a);
  }
  var busy = false;
  function watch(fn) {
    if (!window.MutationObserver) return;
    var t = 0;
    new MutationObserver(function () { if (busy) return; clearTimeout(t); t = setTimeout(function () { busy = true; try { fn(); } finally { setTimeout(function () { busy = false; }, 0); } }, 40); })
      .observe(document.body, { childList: true, subtree: true });
  }

  if (!editing) {
    overlay(); adminLink();
    watch(function () { overlay(); adminLink(); });
    if (signedIn) strip();
    return;
  }

  /* ---------- signed in, not changing anything yet ---------- */
  function strip() {
    var bar = document.createElement('div');
    bar.className = 'ek-bar';
    bar.innerHTML = '<div class="ek-in"><p id="ek-say">You are signed in.</p>' +
      '<div class="ek-btns"><button type="button" id="ek-start">Change this page</button><button type="button" class="ek-q" id="ek-undo">Undo last change</button><button type="button" class="ek-q" id="ek-out">Sign out</button></div></div>';
    document.body.appendChild(bar); document.body.classList.add('ek-on');
    var say = $('#ek-say');
    function lost() { set(LS, 'ek_key', null); say.textContent = 'The password has changed. Sign in again.'; setTimeout(function () { location.href = SIGNIN; }, 1400); }
    $('#ek-start').addEventListener('click', function () {
      say.textContent = 'Getting the page ready.';
      api({ action: 'get' }).then(function (j) {
        if (j.status === 401) return lost();
        if (j.error) { say.textContent = 'That did not go through. Check your connection and try again.'; return; }
        if (j.at) keep(j); else set(LS, 'ek_doc', null);
        set(SS, 'ek_edit', '1'); location.reload();
      }, function () { say.textContent = 'That did not go through. Check your connection and try again.'; });
    });
    $('#ek-undo').addEventListener('click', function () {
      if (!window.confirm('Put the site back to how it was before your last save?')) return;
      say.textContent = 'Putting it back.';
      api({ action: 'undo' }).then(function (j) {
        if (j.status === 401) return lost();
        if (j.error) { say.textContent = j.error === 'nothing_to_undo' ? 'There is nothing to undo.' : 'That did not go through. Try again.'; return; }
        keep(j); location.reload();
      }, function () { say.textContent = 'That did not go through. Try again.'; });
    });
    $('#ek-out').addEventListener('click', function () { set(LS, 'ek_key', null); set(LS, 'ek_doc', null); location.reload(); });
  }

  /* ---------- changing this page ---------- */
  var MODE = (function () { var d = document.createElement('div'); try { d.contentEditable = 'plaintext-only'; return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; } catch (e) { return 'true'; } })();
  var dirty = false, uploading = 0, newImg = {};
  function sweep() {
    var r = root();
    textNodes(r).forEach(function (n) {
      var p = n.parentNode, v = n.nodeValue; if (!p || !p.closest || p.closest(SKIP)) return;
      var t = norm(v); if (t.length < 2 || !/[A-Za-z]{2}/.test(t)) return;
      var h = hash(t), now = doc.text[page + '.' + h] || t;
      var s = document.createElement('span');
      s.className = 'ek'; s.textContent = now; s.setAttribute('data-was', now); s.setAttribute('data-h', h);
      s.contentEditable = MODE; s.spellcheck = true;
      var lead = /^\s*/.exec(v)[0], tail = /\s*$/.exec(v)[0], f = document.createDocumentFragment();
      if (lead) f.appendChild(document.createTextNode(lead));
      f.appendChild(s);
      if (tail) f.appendChild(document.createTextNode(tail));
      p.replaceChild(f, n);
    });
    $$('img', r).forEach(function (img) {
      if (img.classList.contains('ek-pic') || img.closest('[data-noedit], .ek-bar, nav, header, button')) return;
      var k = srcKey(img); if (!k) return;
      var u = newImg[k] || doc.img[k];
      if (u && img.getAttribute('src') !== u) showImg(img, u);
      if ((img.getAttribute('width') && +img.getAttribute('width') < 48) || (img.complete && img.naturalWidth && img.clientWidth && img.clientWidth < 48)) return;
      img.classList.add('ek-pic'); img.setAttribute('data-ek-k', k);
      img.setAttribute('tabindex', '0'); img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Change this picture' + (img.alt ? ': ' + img.alt : ''));
    });
  }

  var bar = document.createElement('div');
  bar.className = 'ek-bar';
  bar.innerHTML = '<div class="ek-in"><p id="ek-say">Tap any words in a dotted box and type. Tap a picture in a dotted box to pick a new one. Nothing changes on the site until you press Save.</p>' +
    '<div class="ek-btns"><button type="button" id="ek-save">Save my changes</button><button type="button" class="ek-q" id="ek-cancel">Cancel</button></div>' +
    '<input type="file" id="ek-file" accept="image/jpeg,image/png,image/webp,image/heic,image/*" hidden></div>';
  document.body.appendChild(bar);
  document.body.classList.add('ek-on', 'ek-editing');
  var say = $('#ek-say'), fileIn = $('#ek-file'), target = null;

  sweep();
  watch(sweep);

  document.addEventListener('input', function (e) {
    var s = e.target.closest && e.target.closest('.ek'); if (!s) return;
    dirty = true; s.classList.toggle('ek-ch', s.textContent !== s.getAttribute('data-was'));
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.key === 'Enter' && t.closest && t.closest('.ek')) { e.preventDefault(); t.blur(); }
    if ((e.key === 'Enter' || e.key === ' ') && t.classList && t.classList.contains('ek-pic')) { e.preventDefault(); pick(t); }
  });
  document.addEventListener('paste', function (e) {
    var s = e.target.closest && e.target.closest('.ek'); if (!s) return;
    e.preventDefault();
    document.execCommand('insertText', false, ((e.clipboardData || window.clipboardData).getData('text/plain') || '').replace(/\s+/g, ' '));
  });
  /* a tap on words or a picture inside a link changes it. It does not follow the link. */
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest || t.closest('.ek-bar')) return;
    var img = t.closest('img.ek-pic');
    if (img) { e.preventDefault(); e.stopPropagation(); pick(img); return; }
    var a = t.closest('a'); if (!a) return;
    if (t.closest('.ek')) { e.preventDefault(); e.stopPropagation(); return; }
    if (dirty) { e.preventDefault(); e.stopPropagation(); say.textContent = 'Press Save or Cancel before you go to another page.'; }
  }, true);
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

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
    uploading++; say.textContent = 'Sending the picture.'; img.classList.add('ek-wait');
    shrink(file).then(function (dataUrl) { return api({ action: 'upload', type: 'image/jpeg', data: dataUrl }); }).then(function (j) {
      uploading--; img.classList.remove('ek-wait');
      if (j.status === 401) { say.textContent = 'The password has changed. Sign in again in another tab, then pick the picture again.'; return; }
      if (!j.url) { say.textContent = j.error === 'too_big' ? 'That picture is too big to send. Try a different one.' : 'The picture did not go through. Try it again.'; return; }
      var k = img.getAttribute('data-ek-k');
      newImg[k] = j.url; dirty = true;
      $$('img.ek-pic').forEach(function (o) { if (o.getAttribute('data-ek-k') === k) { showImg(o, j.url); o.classList.add('ek-ch'); } });
      say.textContent = 'New picture is in place. Press Save to keep it.';
    }, function () { uploading--; img.classList.remove('ek-wait'); say.textContent = 'That file could not be read as a picture. Try a different one.'; });
  });

  /* ---------- save, cancel ---------- */
  $('#ek-save').addEventListener('click', function () {
    if (uploading) { say.textContent = 'One picture is still on its way. Give it a moment, then press Save.'; return; }
    var text = {}, bad = null;
    $$('.ek-bad').forEach(function (s) { s.classList.remove('ek-bad'); });
    $$('.ek[data-h]').forEach(function (s) {
      if (bad) return;
      var v = norm(s.textContent), was = norm(s.getAttribute('data-was'));
      if (v === was) return;
      if (!v) { bad = s; return; }
      text[page + '.' + s.getAttribute('data-h')] = v;
    });
    if (bad) { say.textContent = 'This box cannot be left empty. Type something in it, or press Cancel.'; bad.classList.add('ek-bad'); bad.scrollIntoView({ block: 'center' }); return; }
    if (!Object.keys(text).length && !Object.keys(newImg).length) { leave(); return; }
    say.textContent = 'Saving.'; $('#ek-save').disabled = true;
    api({ action: 'save', text: text, img: newImg, page: page }).then(function (j) {
      $('#ek-save').disabled = false;
      if (j.status === 401) { say.textContent = 'The password has changed. Your changes are still here. Sign in again in another tab, then press Save.'; return; }
      if (j.error) { say.textContent = 'That did not save. Check your connection and press Save again.'; return; }
      keep(j); leave();
    }, function () { $('#ek-save').disabled = false; say.textContent = 'That did not save. Check your connection and press Save again.'; });
  });
  $('#ek-cancel').addEventListener('click', function () {
    if (dirty && !window.confirm('Leave without saving your changes?')) return;
    leave();
  });
  function leave() { dirty = false; set(SS, 'ek_edit', null); location.reload(); }
})();
