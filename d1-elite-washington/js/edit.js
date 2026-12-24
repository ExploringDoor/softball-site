/* Changing the site right on the page. Runs after js/site.js has drawn the page.
   Everyone:   words typed over text that js/site.js writes itself (doc.text) are put on, and pictures the club
               swapped (doc.img) take the place of the ones the site was built with.
   Signed in:  a small strip at the bottom: Change this page, Undo, Sign out.
   Changing:   every word that can be changed sits in a dotted box. Tap it and type. Every picture that can be
               changed has a dotted edge. Tap it and pick a new one. Nothing is saved until Save.
   js/live.js explains where the changes are kept. */
(function () {
  'use strict';
  var X = window.D1E;
  if (!X) return;
  var doc = X.doc, page = document.body.getAttribute('data-page') || 'page';
  var app = document.getElementById('app');
  var ANY = /[-]/g, REGION = /([-]+)([^-]*)/g;
  var PLAIN = { SCRIPT: 1, STYLE: 1, SELECT: 1, OPTION: 1, TEXTAREA: 1, BUTTON: 1, TITLE: 1, LABEL: 1 };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function dec(s) { return +s.replace(/[-]/g, function (c) { return String(c.charCodeAt(0) - 0xE010); }); }
  function api(body, key) {
    return fetch('/api/content', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key || X.get(X.LS, 'd1e_key') || '' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { status: r.status, error: 'save_failed' }; }); });
  }
  function keep(out) {
    if (out && out.content && out.at) X.set(X.LS, 'd1e_doc', JSON.stringify({ data: out.content.data, text: out.content.text, img: out.content.img, at: out.at }));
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
  /* Not these: the logo and app icon, the Only Makes badge (a round graphic), the store's item pictures, the sample section's pictures. */
  var NOPIC = /^\/img\/(logo|icon|apple-touch-icon|only-makes-badge|og)[^\/]*$|^\/img\/(store|sample)\//;
  /* a picture's name in the saved changes: its address as the site was built, so one swap shows on every page that uses it */
  function srcPath(img) {
    var s = img.getAttribute('data-ed-src') || img.getAttribute('src') || '';
    if (!s || /^data:/.test(s)) return '';
    try { var u = new URL(s, location.href); return u.origin === location.origin ? u.pathname : ''; } catch (e) { return ''; }
  }
  function canSwap(img) {
    var p = srcPath(img);
    return !!p && !NOPIC.test(p) && !!img.closest('main') && !img.closest('.shot, .pic, .sample, .ed-bar, [hidden]');
  }
  function showImg(img, url) {
    if (!img.hasAttribute('data-ed-src')) img.setAttribute('data-ed-src', img.getAttribute('src') || '');
    img.src = url;
  }
  var hasImg = Object.keys(doc.img).length > 0;
  function pictures(extra) {
    if (!hasImg && !extra) return;
    $$('main img', app || document).forEach(function (img) {
      if (!canSwap(img)) return;
      var k = hash(srcPath(img)), u = (extra && extra[k]) || doc.img[k];
      if (u && img.getAttribute('src') !== u) showImg(img, u);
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
        if (j.ok) { X.set(X.LS, 'd1e_key', pw); location.href = 'index.html'; return; }
        msg.textContent = j.error === 'wrong_password' ? 'That password did not match. Try it again.' :
          j.error === 'not_set_up' ? 'Changing the site is not switched on yet.' : 'That did not go through. Check your connection and try again.';
      }, function () { $('#si-go').disabled = false; msg.textContent = 'That did not go through. Check your connection and try again.'; });
    });
    return;
  }
  if (!app) return;

  /* ---------- for everyone: words typed over text the pages write themselves ---------- */
  var hasText = Object.keys(doc.text).length > 0;
  function overlay(root) {
    if (!hasText) return;
    var main = $('main', app); if (!main) return;
    textNodes(root && main.contains(root) ? root : main).forEach(function (n) {
      var p = n.parentNode; if (!p || PLAIN[p.nodeName] || inSvg(p)) return;
      var t = norm(n.nodeValue); if (t.length < 2) return;
      var v = doc.text[page + '.' + hash(t)];
      if (v && v !== t) n.nodeValue = n.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, function (m, a, b) { return a + v + b; });
    });
  }

  if (!X.editing) {
    overlay(); pictures();
    if ((hasText || hasImg) && window.MutationObserver) {
      var t0 = 0;
      new MutationObserver(function () { pictures(); clearTimeout(t0); t0 = setTimeout(overlay, 30); }).observe(app, { childList: true, subtree: true });
    }
    if (X.signedIn) strip();
    return;
  }

  /* ---------- signed in, not changing anything yet ---------- */
  function strip() {
    var bar = document.createElement('div');
    bar.className = 'ed-bar';
    bar.innerHTML = '<div class="ed-in"><p id="ed-say">' + (X.skipped ? 'The last change stopped this page from drawing, so it is showing without your changes. Press Undo.' : 'You are signed in.') + '</p>' +
      '<div class="ed-btns"><button type="button" id="ed-start">Change this page</button><button type="button" class="ed-q" id="ed-undo">Undo last change</button><button type="button" class="ed-q" id="ed-out">Sign out</button></div></div>';
    document.body.appendChild(bar); document.body.classList.add('ed-on');
    var say = $('#ed-say');
    function lost() { X.set(X.LS, 'd1e_key', null); say.textContent = 'The password has changed. Sign in again.'; setTimeout(function () { location.href = 'edit.html'; }, 1400); }
    $('#ed-start').addEventListener('click', function () {
      say.textContent = 'Getting the page ready.';
      api({ action: 'get' }).then(function (j) {
        if (j.status === 401) return lost();
        if (j.error) { say.textContent = 'That did not go through. Check your connection and try again.'; return; }
        if (j.at) keep(j); else X.set(X.LS, 'd1e_doc', null);
        X.set(X.SS, 'd1e_skip', null); X.set(X.SS, 'd1e_edit', '1'); location.reload();
      }, function () { say.textContent = 'That did not go through. Check your connection and try again.'; });
    });
    $('#ed-undo').addEventListener('click', function () {
      if (!window.confirm('Put the site back to how it was before your last save?')) return;
      say.textContent = 'Putting it back.';
      api({ action: 'undo' }).then(function (j) {
        if (j.status === 401) return lost();
        if (j.error) { say.textContent = j.error === 'nothing_to_undo' ? 'There is nothing to undo.' : 'That did not go through. Try again.'; return; }
        keep(j); X.set(X.SS, 'd1e_skip', null); location.reload();
      }, function () { say.textContent = 'That did not go through. Try again.'; });
    });
    $('#ed-out').addEventListener('click', function () { X.set(X.LS, 'd1e_key', null); X.set(X.LS, 'd1e_doc', null); location.reload(); });
  }

  /* ---------- changing this page ---------- */
  var MODE = (function () { var d = document.createElement('div'); try { d.contentEditable = 'plaintext-only'; return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; } catch (e) { return 'true'; } })();
  var dirty = false, uploading = 0, newImg = {};
  function box(text, attrs) {
    var s = document.createElement('span');
    s.className = 'ed'; s.textContent = text; s.setAttribute('data-was', text);
    Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
    s.contentEditable = MODE; s.spellcheck = true;
    return s;
  }
  function sweep() {
    var main = $('main', app);
    textNodes(app).forEach(function (n) {
      var p = n.parentNode, v = n.nodeValue; if (!p) return;
      if (p.closest('.ed, .ed-bar')) return;
      var marked = ANY.test(v); ANY.lastIndex = 0;
      if (PLAIN[p.nodeName] || inSvg(p) || p.closest('button, select, label')) { if (marked) n.nodeValue = v.replace(ANY, ''); return; }
      if (marked) {
        var frag = document.createDocumentFragment(), last = 0, m, any = false;
        REGION.lastIndex = 0;
        while ((m = REGION.exec(v))) {
          var info = X.marks[dec(m[1])];
          frag.appendChild(document.createTextNode(v.slice(last, m.index).replace(ANY, '')));
          if (info && norm(m[2])) { any = true; frag.appendChild(box(m[2], info.at != null ? { 'data-list': info.path, 'data-at': info.at } : { 'data-path': info.path })); }
          else frag.appendChild(document.createTextNode(m[2]));
          last = m.index + m[0].length;
        }
        frag.appendChild(document.createTextNode(v.slice(last).replace(ANY, '')));
        if (any) p.replaceChild(frag, n); else n.nodeValue = v.replace(ANY, '');
        return;
      }
      /* words the page writes itself: only in the page body, and only when the whole run of text is that */
      if (!main || !main.contains(p) || p.closest('.stag, .sample, [hidden]')) return;
      var t = norm(v); if (t.length < 2 || !/[A-Za-z]{2}/.test(t)) return;
      var h = hash(t), now = doc.text[page + '.' + h] || t;
      var lead = /^\s*/.exec(v)[0], tail = /\s*$/.exec(v)[0];
      var f2 = document.createDocumentFragment();
      if (lead) f2.appendChild(document.createTextNode(lead));
      f2.appendChild(box(now, { 'data-h': h }));
      if (tail && t) f2.appendChild(document.createTextNode(tail));
      p.replaceChild(f2, n);
    });
    /* no marks left behind in addresses, labels and picture descriptions */
    $$('*', app).forEach(function (el) {
      for (var i = 0; i < el.attributes.length; i++) {
        var a = el.attributes[i];
        if (ANY.test(a.value)) a.value = a.value.replace(ANY, '').replace(/%EE%80%8[0-2]|%EE%80%9[0-9]/gi, '');
        ANY.lastIndex = 0;
      }
    });
    if (ANY.test(document.title)) document.title = document.title.replace(ANY, '');
    ANY.lastIndex = 0;
    adders();
    pictures(newImg);
    $$('main img', app).forEach(function (img) {
      if (img.classList.contains('ed-pic') || !canSwap(img)) return;
      var k = hash(srcPath(img));
      img.classList.add('ed-pic'); if (newImg[k]) img.classList.add('ed-ch');
      img.setAttribute('data-ed-k', k);
      img.setAttribute('tabindex', '0'); img.setAttribute('role', 'button');
    });
  }
  /* under every list of plain lines (a roster), a button that adds one more line */
  function adders() {
    var lastOf = {};
    $$('.ed[data-list]', app).forEach(function (s) { if (!s.hasAttribute('data-new')) lastOf[s.getAttribute('data-list')] = s; });
    Object.keys(lastOf).forEach(function (path) {
      if ($$('.ed-add', app).some(function (b) { return b.getAttribute('data-for') === path; })) return;
      var row = lastOf[path].closest('li, tr') || lastOf[path].closest('a') || lastOf[path].parentNode;
      if (!row || !row.parentNode || row === app) return;
      var holder = document.createElement(row.nodeName === 'LI' ? 'li' : 'div');
      holder.className = 'ed-addrow';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ed-add'; b.setAttribute('data-for', path); b.textContent = 'Add another line';
      holder.appendChild(b);
      row.parentNode.insertBefore(holder, row.nextSibling);
      b.addEventListener('click', function () {
        var line = document.createElement(row.nodeName === 'LI' ? 'li' : 'div');
        line.className = 'ed-newrow';
        var s = box('', { 'data-list': path, 'data-new': '1', 'data-ph': 'Type here' });
        line.appendChild(s);
        holder.parentNode.insertBefore(line, holder);
        s.focus();
      });
    });
  }

  var bar = document.createElement('div');
  bar.className = 'ed-bar ed-live';
  bar.innerHTML = '<div class="ed-in"><p id="ed-say">Tap words in a dotted box and type. Tap a picture with a dotted edge to pick a new one. To clear a line from a list, erase its words. Nothing changes on the site until you press Save.</p>' +
    '<div class="ed-btns"><button type="button" id="ed-save">Save my changes</button><button type="button" class="ed-q" id="ed-cancel">Cancel</button></div>' +
    '<input type="file" id="ed-file" accept="image/*" hidden></div>';
  document.body.appendChild(bar);
  document.body.classList.add('ed-on', 'ed-editing');
  var say = $('#ed-say'), fileIn = $('#ed-file'), target = null;

  sweep();
  if (window.MutationObserver) {
    var t1 = 0, mo = new MutationObserver(function () { clearTimeout(t1); t1 = setTimeout(function () { mo.disconnect(); sweep(); watch(); }, 40); });
    var watch = function () { mo.observe(app, { childList: true, subtree: true }); };
    watch();
  }

  app.addEventListener('input', function (e) {
    var s = e.target.closest && e.target.closest('.ed'); if (!s) return;
    dirty = true; s.classList.toggle('ed-ch', s.textContent !== s.getAttribute('data-was'));
  });
  app.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.closest && e.target.closest('.ed')) { e.preventDefault(); e.target.blur(); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('ed-pic')) { e.preventDefault(); pick(e.target); }
  });
  app.addEventListener('paste', function (e) {
    var s = e.target.closest && e.target.closest('.ed'); if (!s) return;
    e.preventDefault();
    var txt = ((e.clipboardData || window.clipboardData).getData('text/plain') || '').replace(/\s+/g, ' ');
    document.execCommand('insertText', false, txt);
  });
  /* a tap on words inside a link is a tap to change the words, not to follow the link */
  document.addEventListener('click', function (e) {
    var pic = e.target.closest && e.target.closest('img.ed-pic');
    if (pic) { e.preventDefault(); e.stopPropagation(); pick(pic); return; }
    var a = e.target.closest && e.target.closest('a'); if (!a || !app.contains(a)) return;
    if (e.target.closest('.ed')) { e.preventDefault(); e.stopPropagation(); return; }
    if (dirty) { e.preventDefault(); e.stopPropagation(); say.textContent = 'Press Save or Cancel before you go to another page.'; }
  }, true);
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- pictures: made smaller on the phone, sent, shown at once, kept on Save ---------- */
  function pick(img) {
    if (uploading) { say.textContent = 'One picture is still on its way. Give it a moment.'; return; }
    target = img; fileIn.value = ''; fileIn.click();
  }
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
      $$('img.ed-pic', app).forEach(function (o) { if (o.getAttribute('data-ed-k') === k) { showImg(o, j.url); o.classList.add('ed-ch'); } });
      say.textContent = 'The new picture is in place. Press Save to keep it.';
    }, function () { uploading--; img.classList.remove('ed-wait'); say.textContent = 'That file could not be read as a picture. Try a different one.'; });
  });

  var DAY = /^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}$/;
  var TIME = /\d{1,2}:\d{2} to \d{1,2}:\d{2} (AM|PM)/;
  function check(path, v) {
    if (/^D1\.tryouts\.sessions\.\d+\.days\.\d+\.date$/.test(path) && !DAY.test(v)) return 'Write the date like this: Saturday, January 30';
    if (/^D1\.tryouts\.sessions\.\d+\.days\.\d+\.slots\.\d+\.1$/.test(path) && !TIME.test(v)) return 'Write the time like this: 5:00 to 6:10 PM';
    if (/^D1\.blocks\.[a-z]+\.(practice|training)$/.test(path) && !(TIME.test(v) && /(Sun|Mon|Tues|Wednes|Thurs|Fri|Satur)day/.test(v))) return 'Write it like this: Tuesdays and Thursdays, 6:00 to 7:30 PM';
    return '';
  }
  function stop(s, text) { say.textContent = text; s.classList.add('ed-bad'); s.scrollIntoView({ block: 'center' }); }

  $('#ed-save').addEventListener('click', function () {
    var data = {}, text = {}, bad = false, lists = {};
    $$('.ed-bad', app).forEach(function (s) { s.classList.remove('ed-bad'); });
    $$('.ed', app).forEach(function (s) {
      if (bad) return;
      var v = norm(s.textContent), was = norm(s.getAttribute('data-was')), path = s.getAttribute('data-path'), list = s.getAttribute('data-list');
      if (list) {
        var L = lists[list] || (lists[list] = { lines: (X.lists[list] || []).slice(), add: [], ch: false });
        if (s.hasAttribute('data-new')) { if (v) { L.add.push(v); L.ch = true; } }
        else if (v !== was) { L.lines[+s.getAttribute('data-at')] = v; L.ch = true; }
        return;
      }
      if (v === was) return;
      if (!v) { bad = true; return stop(s, 'This box cannot be left empty. Type something in it, or press Cancel.'); }
      if (path) { var why = check(path, v); if (why) { bad = true; return stop(s, why); } data[path] = v; }
      else text[page + '.' + s.getAttribute('data-h')] = v;
    });
    if (bad) return;
    if (uploading) { say.textContent = 'One picture is still on its way. Give it a moment, then press Save.'; return; }
    Object.keys(lists).forEach(function (p) { if (lists[p].ch) data[p] = lists[p].lines.concat(lists[p].add).filter(Boolean); });
    if (!Object.keys(data).length && !Object.keys(text).length && !Object.keys(newImg).length) { leave(); return; }
    say.textContent = 'Saving.'; $('#ed-save').disabled = true;
    api({ action: 'save', data: data, text: text, img: newImg, page: page }).then(function (j) {
      $('#ed-save').disabled = false;
      if (j.status === 401) { say.textContent = 'The password has changed. Your changes are still here. Sign in again in another tab, then press Save.'; return; }
      if (j.error) { say.textContent = 'That did not save. Check your connection and press Save again.'; return; }
      keep(j); leave();
    }, function () { $('#ed-save').disabled = false; say.textContent = 'That did not save. Check your connection and press Save again.'; });
  });
  $('#ed-cancel').addEventListener('click', function () {
    if (dirty && !window.confirm('Leave without saving your changes?')) return;
    leave();
  });
  function leave() { dirty = false; X.set(X.SS, 'd1e_edit', null); location.reload(); }
})();
