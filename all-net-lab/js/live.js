/* The lab's own changes to the words on this site.
   window.ANLLIVE comes from /api/live (the saved changes). A change made on this phone a moment ago is kept in
   localStorage too, so the person who saved it sees it at once, before the few seconds of caching run out.

   doc.text: { "index.1x2y3z": "new words" }
             the page's name (data-page on <body>), a dot, then a short hash of the words as the page was built.
   doc.img:  { "1ab2cd3": "https://...blob.vercel-storage.com/anl/files/p-....jpg" }
             a short hash of a picture's address as the site was built, then the address of the lab's own picture.
   js/edit.js puts the new words on the page, and draws the sign in strip and the dotted boxes. */
(function () {
  'use strict';
  var LS = null, SS = null;
  try { LS = window.localStorage; SS = window.sessionStorage; LS.getItem('x'); } catch (e) { LS = SS = null; }
  function get(s, k) { try { return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function set(s, k, v) { try { if (s) { if (v == null) s.removeItem(k); else s.setItem(k, v); } } catch (e) {} }

  var doc = window.ANLLIVE || null;
  try {
    var mine = JSON.parse(get(LS, 'anle_doc') || 'null');
    if (mine && mine.at && (!doc || !doc.at || mine.at > doc.at)) doc = mine;
    else if (mine) set(LS, 'anle_doc', null);
  } catch (e) {}
  doc = doc && typeof doc === 'object' ? doc : {};
  doc.text = doc.text && typeof doc.text === 'object' ? doc.text : {};
  doc.img = doc.img && typeof doc.img === 'object' ? doc.img : {};

  var signedIn = !!get(LS, 'anle_key');
  var editing = signedIn && get(SS, 'anle_edit') === '1';
  var skip = !!doc.at && get(SS, 'anle_skip') === doc.at;

  var X = window.ANLE = { doc: doc, editing: editing, signedIn: signedIn, skipped: skip, changed: 0, get: get, set: set, LS: LS, SS: SS };

  /* If a saved change ever stops a page from working, the page loads once more without the changes. */
  window.addEventListener('error', function (e) {
    if (!e || !e.error) return;                       /* a picture or file that did not load is not this */
    if (X.editing) { set(SS, 'anle_edit', null); location.reload(); return; }
    if (skip || !doc.at || !X.changed) return;
    set(SS, 'anle_skip', doc.at);
    location.reload();
  });
})();
