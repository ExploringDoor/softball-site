/* American Freedom sample, round 8: sponsor page. Reach numbers come from the real site data;
   packages and prices are samples for the demo. The preview puts a business's own logo on a real team page. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;
  var TIERS = [
    { id: 'club', name: 'Club partner', price: '$5,000', per: 'a year', pts: ['Logo on every page of the site and the club app', 'Banner at every AF hosted tournament', 'Named in tryout and commitment posts', 'One social post a month'] },
    { id: 'region', name: 'Region partner', price: '$1,500', per: 'a year', pts: ['Logo on every team page in one region', 'Banner at that region\'s workouts and tryouts', 'Two social posts a season'] },
    { id: 'team', name: 'Team sponsor', price: '$500', per: 'a season', pts: ['Your logo on one team\'s page and schedule', 'Thank you post from the team', 'Team photo plaque for your business'] },
    { id: 'event', name: 'Tournament banner', price: '$250', per: 'an event', pts: ['Banner at one AF hosted tournament', 'Logo on that event\'s page and brackets'] }
  ];
  X.pages.sponsor = function (H) {
    var esc = H.esc, T = H.TEAMS, players = T.reduce(function (a, t) { return a + t.roster.length; }, 0);
    var states = {}; T.forEach(function (t) { t.events.forEach(function (e) { var m = (e[2] || '').match(/,\s*([A-Z]{2})\b/); if (m) states[m[1]] = 1; }); });
    var withPhoto = T.filter(function (t) { return t.photo; });
    return '<section class="bighero"><img src="' + H.ph(11937) + '" alt="Hundreds of American Freedom players and coaches together" style="object-position:50% 40%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">Sponsors and partners</p><h1 class="disp">Back the <span class="wm wm--onink">club.</span></h1><p>Put your business in front of thousands of softball families in Texas, Colorado, Nevada and Missouri.</p></div></section>' +
      '<section class="facts"><div class="wrap facts__in"><div class="fact"><b>' + T.length + '</b><span>Teams wearing the AF letters</span></div><div class="fact"><b>' + players + '</b><span>Players and their families</span></div><div class="fact"><b>' + (Object.keys(states).length + 1) + '</b><span>States AF teams play in</span></div><div class="fact"><b>300<i>plus</i></b><span>Players sent to college</span></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head"><p class="kicker">Packages</p><h2 class="disp">Pick your <span class="wm">spot.</span> ' + H.sample('Sample prices') + '</h2><p>The club sets the real packages and prices. These show how they would look.</p></div>' +
      '<div class="spn">' + TIERS.map(function (t, i) { return '<div class="spn__t' + (i === 0 ? ' spn__t--top' : '') + '"><p class="kicker">' + esc(t.name) + '</p><p class="spn__p"><b>' + t.price + '</b> ' + esc(t.per) + '</p><ul>' + t.pts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><a class="btn btn--sm ' + (i === 0 ? 'btn--red' : 'btn--ink') + '" href="#ask" data-tier="' + esc(t.name) + '">Ask about this</a></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap split"><div><p class="kicker">See it first</p><h2 class="disp" style="font-size:clamp(28px,7vw,48px);margin:10px 0 14px">Your logo on a <span class="wm">team page.</span></h2>' +
      '<p class="lead">Pick a team, type your business name and add your logo. This is exactly where it shows up.</p>' +
      '<div class="form" style="margin-top:16px"><div class="fld"><label for="spT">Team</label><select id="spT">' + withPhoto.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="spN">Business name</label><input id="spN" type="text" value="Your Business Name"></div>' +
      '<div class="fld"><label for="spL">Your logo (stays on this device)</label><input id="spL" type="file" accept="image/*"></div></div></div>' +
      '<div class="spv" id="spV" aria-live="polite"></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head"><p class="kicker">In good company</p><h2 class="disp">Official partners</h2><p>Brands that already work with American Freedom.</p></div><div class="spl">' +
      H.A.partners.reduce(function (a, g) { return a.concat(g[1].map(function (p) { return p[0]; })); }, []).map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</div><p class="mt"><a class="more" href="partners.html">What each partner does ' + H.I.arrow + '</a></p></div></section>' +
      '<section class="sec sec--ink" id="ask"><div class="wrap split"><div><h2 class="disp" style="font-size:clamp(28px,7vw,48px)">Let\'s <span class="wm wm--onink">talk.</span></h2><p class="lead" style="color:#c5d3e0;margin-top:12px">Tell us a little about your business and the right person will reach out.</p></div>' +
      '<div class="blk blk--ink" style="border-color:#4d6a84"><div class="blk__top"><h2>Sponsor inquiry</h2>' + H.sample() + '</div><form class="form" data-sample data-kind="Sponsor inquiry" novalidate>' +
      H.select('sTier', 'Interested in', TIERS.map(function (t) { return t.name; }).concat(['Not sure yet'])) + '<div class="two">' + H.field('sB', 'Business', 'text', 1) + H.field('sC', 'Your name', 'text', 1) + '</div><div class="two">' + H.field('sE', 'Email', 'email', 1) + H.field('sP', 'Phone', 'tel') + '</div>' +
      H.select('sR', 'Region', ['Anywhere'].concat(H.A.regions.map(function (r) { return r.name; }))) + '<div><button class="btn btn--red" type="submit">Send</button></div>' + H.okMsg() + '</form></div></div></section>';
  };
  X.init.sponsor = function (H) {
    var t = document.getElementById('spT'), n = document.getElementById('spN'), l = document.getElementById('spL'), v = document.getElementById('spV'), logo = '';
    var draw = function () {
      var tm = H.TBY[t.value], esc = H.esc;
      v.innerHTML = '<div class="spv__bar"><span></span><span></span><span></span></div><div class="spv__pic"><img src="' + tm.photo + '" alt=""></div><div class="spv__b"><p class="kicker">' + esc(H.REG[tm.reg].name) + '</p><h3>' + esc(tm.name) + '</h3>' +
        '<div class="spv__sp"><span>Proudly supported by</span>' + (logo ? '<img src="' + logo + '" alt="">' : '<b>' + esc(n.value || 'Your Business') + '</b>') + '</div></div>';
    };
    t.addEventListener('change', draw); n.addEventListener('input', draw);
    l.addEventListener('change', function () { var f = l.files[0]; if (f) { logo = URL.createObjectURL(f); draw(); } });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-tier]'); if (b) { var s = document.getElementById('sTier'); if (s) s.value = b.dataset.tier; } });
    draw();
  };
})();
