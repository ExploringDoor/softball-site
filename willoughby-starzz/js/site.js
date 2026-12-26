/* Willoughby Starzz: header, menu, footer, the shirt, the finder, the forms and the home page. Inner pages are in js/pages.js. */
(function () {
  var D = window.STARZZ, C = D.club, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* The club's logo, traced point for point from their own file (logo-uncropped.png).
     Letters go white on navy cloth because that is how the club prints it on their navy shirt. Never redraw it. */
  var LOGO_LETTERS = 'M380.3 451.6C347 423.5 311 409.6 264.5 409.6C190 409.6 129.4 452 129.4 511C129.4 561 160 591.5 226 609.5C276 623.2 294.2 632 294.2 651.5C294.2 671.5 275 682.2 246.3 682.2C216 682.2 185 663 161.6 630.3C150.5 652.5 138 671 122.8 688C141 722.5 188 748.7 243.5 748.7C324 748.7 378.4 704.5 378.4 642.3C378.4 591.5 349 567 284 549.7C234 536.4 216.5 529 216.5 510C216.5 490.5 236.5 478.5 266 478.5C293 478.5 318 489.5 343 512C354 489.5 366 471 380.3 451.6ZM394.8 414.5H640.2V497.6C622 485 601 479.3 578 479.3H555.3V690C555.3 717 558.5 732.5 567 743.6H467.3C475.5 732.5 478.8 717 478.8 690V479.3H452C431 479.3 413 485.3 394.8 497.6ZM1065 414.5H1202C1273 414.5 1320.2 456.5 1320.2 514.5C1320.2 560.5 1295 596 1252 611.5C1276 676 1297 726.5 1318.5 743.6H1207.5C1212.5 736 1212.6 727 1209.2 717L1152.3 560V690C1152.3 717 1155 732.5 1163.5 743.6H1064.8C1072.5 732.5 1075.7 717 1075.7 690V421ZM1152.3 479.3V559.8H1199.5C1227.5 559.8 1244.8 543.5 1244.8 519.5C1244.8 495.5 1227.5 479.3 1199.5 479.3ZM1339.3 414.5H1604L1455 679.2H1525C1552 679.2 1572.5 674 1591.5 659.8V743.6H1330.3L1480 479.3H1396C1375 479.3 1357.5 485.3 1339.3 497.6ZM1621.3 414.5H1886L1737 679.2H1807C1834 679.2 1854.5 674 1873.5 659.8V743.6H1612.3L1762 479.3H1678C1657 479.3 1639.5 485.3 1621.3 497.6ZM863.8 379L894.4 472.9H992.5L913.2 530.4L943.4 624.3L735.4 472.9H833.2ZM746.9 570.4L847 642.6L685 761.2Z';
  var LOGO_RED = 'M1030.8 258.7H1047.5L1054.8 320L1061.5 258.7H1069.8L1076.8 320L1083.5 258.7H1100L1085.5 343.7H1071L1065.4 294L1059.8 343.7H1045.3ZM1137.9 258.7H1155.9C1153.4 274.5 1153.4 327.9 1155.9 343.7H1137.9C1140.4 327.9 1140.4 274.5 1137.9 258.7ZM1194.9 258.7H1212.9C1211.4 265.6 1211.4 279.5 1211.4 332.3H1219.4C1225.4 332.3 1228.4 330.9 1231.4 328.9V343.7H1194.9C1197.4 327.9 1197.4 274.5 1194.9 258.7ZM1268.4 258.7H1286.4C1284.9 265.6 1284.9 279.5 1284.9 332.3H1292.9C1298.9 332.3 1301.9 330.9 1304.9 328.9V343.7H1268.4C1270.9 327.9 1270.9 274.5 1268.4 258.7ZM1363.4 257.7C1376.4 257.7 1383 264.6 1383 278.5V322.9C1383 336.8 1376.4 343.7 1363.4 343.7C1350.4 343.7 1343.8 336.8 1343.8 322.9V278.5C1343.8 264.6 1350.4 257.7 1363.4 257.7ZM1363.4 269.6C1358.4 269.6 1356.4 272.5 1356.4 278.5V322.9C1356.4 328.9 1358.4 331.8 1363.4 331.8C1368.4 331.8 1370.4 328.9 1370.4 322.9V278.5C1370.4 272.5 1368.4 269.6 1363.4 269.6ZM1425.4 258.7H1443.9C1442.4 265.6 1442.4 271.5 1442.4 279.5V322C1442.4 328.9 1444.4 331.8 1448.4 331.8C1452.4 331.8 1454.4 328.9 1454.4 322V279.5C1454.4 271.5 1454.4 265.6 1452.4 258.7H1470.4C1468.4 265.6 1467.9 271.5 1467.9 279.5V322C1467.9 336.8 1460.4 344.7 1448.4 344.7C1436.4 344.7 1428.4 336.8 1428.4 322V279.5C1428.4 271.5 1427.9 265.6 1425.4 258.7ZM1530.4 257.7C1543.4 257.7 1550.6 264.6 1550.6 278.5V288.4H1537.4V278.5C1537.4 272.5 1535.4 269.6 1530.9 269.6C1526.4 269.6 1524.4 272.5 1524.4 278.5V322.9C1524.4 328.9 1526.4 331.8 1530.9 331.8C1535.4 331.8 1537.4 328.9 1537.4 322.9V309.1H1527.4V297.2H1550.6V322.9C1550.6 336.8 1543.4 343.7 1530.4 343.7C1517.4 343.7 1510.8 336.8 1510.8 322.9V278.5C1510.8 264.6 1517.4 257.7 1530.4 257.7ZM1590.9 258.7H1607.9C1606.4 265.6 1606.4 271.5 1606.4 279.5V287.4H1619.4V279.5C1619.4 271.5 1619.4 265.6 1617.4 258.7H1634.9C1632.9 265.6 1632.9 271.5 1632.9 279.5V322.9C1632.9 330.9 1632.9 336.8 1634.9 343.7H1617.4C1619.4 336.8 1619.4 330.9 1619.4 322.9V299.7H1606.4V322.9C1606.4 330.9 1606.4 336.8 1607.9 343.7H1590.9C1592.9 336.8 1592.9 330.9 1592.9 322.9V279.5C1592.9 271.5 1592.9 265.6 1590.9 258.7ZM1674.4 258.7H1690.4C1705.4 258.7 1712.9 264.6 1712.9 277.5C1712.9 287.4 1710.4 293.8 1704.9 297.7C1712.4 301.2 1715.9 305.2 1715.9 317C1715.9 335.8 1707.4 343.7 1690.4 343.7H1674.4C1676.4 336.8 1676.4 330.9 1676.4 322.9V279.5C1676.4 271.5 1676.4 265.6 1674.4 258.7ZM1689.9 270.6V293.3C1696.9 293.3 1699.2 289.3 1699.2 281.4C1699.2 273.5 1696.9 270.6 1689.9 270.6ZM1689.9 304.2V331.3C1698.4 331.3 1701.9 327.9 1701.9 317.5C1701.9 307.1 1698.4 304.2 1689.9 304.2ZM1749.4 258.7H1767.9L1773.4 290.3L1778.4 258.7H1795.4L1779.9 314V328.9C1779.9 334.8 1780.4 338.8 1782.9 343.7H1762.4C1765.4 338.8 1766.4 334.8 1766.4 328.9V314ZM863.8 210.5L932 420H1153L974.7 550.5L1042.7 761L574.3 420H795.6ZM863.8 306.5L910.6 449.8H1061.5L939.6 539.2L986.3 682.8L666 449.8H817.2Z';
  var RIB_BACK = 'M-78.8 16.8L-71.2 9.2M78.8 16.8L71.2 9.2M-76.5 19.1L-69.1 11.0M76.5 19.1L69.1 11.0M-74.1 21.2L-66.8 12.6M74.1 21.2L66.8 12.6M-71.6 23.3L-64.6 14.2M71.6 23.3L64.6 14.2M-69.0 25.2L-62.2 15.7M69.0 25.2L62.2 15.7M-66.4 27.0L-59.8 17.1M66.4 27.0L59.8 17.1M-63.7 28.8L-57.4 18.5M63.7 28.8L57.4 18.5M-60.9 30.4L-54.8 19.7M60.9 30.4L54.8 19.7M-58.1 31.9L-52.3 20.9M58.1 31.9L52.3 20.9M-55.2 33.3L-49.6 22.0M55.2 33.3L49.6 22.0M-52.2 34.6L-47.0 23.0M52.2 34.6L47.0 23.0M-49.2 35.8L-44.2 23.9M49.2 35.8L44.2 23.9M-46.2 36.9L-41.5 24.8M46.2 36.9L41.5 24.8M-43.1 37.9L-38.7 25.6M43.1 37.9L38.7 25.6M-39.9 38.9L-35.9 26.3M39.9 38.9L35.9 26.3M-36.7 39.7L-33.0 26.9M36.7 39.7L33.0 26.9M-33.5 40.5L-30.1 27.5M33.5 40.5L30.1 27.5M-30.3 41.1L-27.2 28.1M30.3 41.1L27.2 28.1M-27.0 41.7L-24.2 28.5M27.0 41.7L24.2 28.5M-23.7 42.2L-21.2 28.9M23.7 42.2L21.2 28.9M-20.3 42.7L-18.2 29.3M20.3 42.7L18.2 29.3M-17.0 43.0L-15.2 29.5M17.0 43.0L15.2 29.5M-13.6 43.3L-12.2 29.8M13.6 43.3L12.2 29.8M-10.2 43.6L-9.2 29.9M10.2 43.6L9.2 29.9M-6.8 43.7L-6.1 30.1M6.8 43.7L6.1 30.1M-3.4 43.8L-3.1 30.1M3.4 43.8L3.1 30.1M0.0 43.8L0.0 30.2';
  var RIB_FRONT = 'M-78.7 16.8L-70.3 9.2M78.7 16.8L70.3 9.2M-77.5 21.2L-69.1 13.5M77.5 21.2L69.1 13.5M-76.2 25.5L-67.9 17.6M76.2 25.5L67.9 17.6M-74.8 29.6L-66.5 21.5M74.8 29.6L66.5 21.5M-73.3 33.7L-65.0 25.4M73.3 33.7L65.0 25.4M-71.7 37.5L-63.5 29.0M71.7 37.5L63.5 29.0M-70.0 41.3L-61.9 32.6M70.0 41.3L61.9 32.6M-68.2 44.9L-60.1 35.9M68.2 44.9L60.1 35.9M-66.3 48.4L-58.3 39.2M66.3 48.4L58.3 39.2M-64.3 51.7L-56.5 42.3M64.3 51.7L56.5 42.3M-62.2 54.9L-54.5 45.2M62.2 54.9L54.5 45.2M-60.0 58.0L-52.5 48.0M60.0 58.0L52.5 48.0M-57.8 60.9L-50.4 50.7M57.8 60.9L50.4 50.7M-55.4 63.7L-48.3 53.2M55.4 63.7L48.3 53.2M-53.0 66.3L-46.1 55.6M53.0 66.3L46.1 55.6M-50.5 68.9L-43.8 57.9M50.5 68.9L43.8 57.9M-48.0 71.2L-41.5 60.0M48.0 71.2L41.5 60.0M-45.4 73.5L-39.2 62.0M45.4 73.5L39.2 62.0M-42.7 75.6L-36.8 63.9M42.7 75.6L36.8 63.9M-39.9 77.5L-34.3 65.6M39.9 77.5L34.3 65.6M-37.1 79.3L-31.8 67.2M37.1 79.3L31.8 67.2M-34.3 81.0L-29.3 68.6M34.3 81.0L29.3 68.6M-31.4 82.5L-26.7 69.9M31.4 82.5L26.7 69.9M-28.4 83.9L-24.1 71.1M28.4 83.9L24.1 71.1M-25.4 85.1L-21.5 72.2M25.4 85.1L21.5 72.2M-22.3 86.2L-18.9 73.1M22.3 86.2L18.9 73.1M-19.2 87.2L-16.2 73.9M19.2 87.2L16.2 73.9M-16.1 88.0L-13.5 74.6M16.1 88.0L13.5 74.6M-12.9 88.7L-10.8 75.2M12.9 88.7L10.8 75.2M-9.8 89.2L-8.1 75.6M9.8 89.2L8.1 75.6M-6.5 89.5L-5.4 75.9M6.5 89.5L5.4 75.9M-3.3 89.8L-2.7 76.1M3.3 89.8L2.7 76.1M0.0 89.8L0.0 76.2';
  function logo(letters, cls) {
    return '<svg class="' + (cls || 'logo') + '" viewBox="122 210 1765 552" role="img" aria-label="Willoughby Starzz"><path fill="' + letters + '" d="' + LOGO_LETTERS + '"/><path fill="#e21836" fill-rule="evenodd" d="' + LOGO_RED + '"/></svg>';
  }

  /* The top of the shirt. One unit is 1/20 of an inch on a real medium: 7.5 inch neck, 21 inch chest, 8 inch sleeve. */
  function half(s) { // one side of the shirt, s = 1 right, -1 left
    var p = function (a) { return a.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, x, y) { return (s * x) + ' ' + y; }); };
    return '<g class="wide"><path class="cl-hi" d="' + p('M205 70C250 92 300 130 338 168L258 282C243 272 228 266 212 262C190 210 186 130 205 70Z') + '"/>' +
      '<path class="cl-lo" d="' + p('M212 262C228 266 243 272 258 282L288 239C262 224 232 226 203 214C205 232 208 248 212 262Z') + '"/>' +
      '<path class="seam" d="' + p('M205 70C186 130 190 210 212 262') + '"/>' +
      '<path class="st" d="' + p('M200.5 71C181 130 185 211 208 264') + '"/>' +
      '<path class="st" d="' + p('M329 159C302 197 276 235 249 274') + '"/><path class="st" d="' + p('M325.5 156C298.5 194 272.5 232 245.5 271') + '"/>' +
      '<path class="st" d="' + p('M84 27.5C122 42 165 58 201 75') + '"/></g>' +
      /* phone: an 18 inch shoulder, so the armhole and its stitching run down inside the edge of the screen */
      '<g class="slim"><path class="cl-hi" d="' + p('M181 59.2C168 104 171 168 196 262L230 262L230 82L205 70Z') + '"/>' +
      '<path class="seam" d="' + p('M181 59.2C168 104 171 168 196 262') + '"/>' +
      '<path class="st" d="' + p('M176.6 60C163.6 105 166.6 169 191.6 263') + '"/>' +
      '<path class="st" d="' + p('M84 27.5C116 39.6 148 52.4 177 65') + '"/></g>';
  }
  var CLOTH = 'M-78 17C-118 32 -165 51 -205 70C-250 92 -300 130 -338 168L-258 282C-243 272 -228 266 -212 262V300H212V262C228 266 243 272 258 282L338 168C300 130 250 92 205 70C165 51 118 32 78 17C60 39 30 46 0 46C-30 46 -60 39 -78 17Z';
  function yokeBack() {
    return '<svg class="yoke" viewBox="-380 0 760 300" aria-hidden="true"><path class="cl" d="' + CLOTH + '"/>' + half(1) + half(-1) +
      '<path class="rib" d="M-80 18C-60 39 -30 46 0 46C30 46 60 39 80 18L70 8C52 23 26 28 0 28C-26 28 -52 23 -70 8Z"/><path class="ribs" d="' + RIB_BACK + '"/>' +
      '<path class="st" d="M-83 22C-61 43 -30 50 0 50C30 50 61 43 83 22"/></svg>';
  }
  function yokeFront() {
    return '<svg class="yoke" viewBox="-380 0 760 300" aria-hidden="true"><path class="cl" d="' + CLOTH + '"/>' + half(1) + half(-1) +
      '<path class="in" d="M-72 9C-52 14 -26 17 0 17C26 17 52 14 72 9C64 62 34 84 0 84C-34 84 -64 62 -72 9Z"/>' +
      '<path class="rib" d="M-72 9C-54 20 -28 24 0 24C28 24 54 20 72 9L69 7C52 11 26 13 0 13C-26 13 -52 11 -69 7Z"/>' +
      '<path class="rib" d="M-80 18C-68 66 -36 92 0 92C36 92 68 66 80 18L69 8C57 54 28 74 0 74C-28 74 -57 54 -69 8Z"/><path class="ribs" d="' + RIB_FRONT + '"/>' +
      '<path class="st" d="M-84 22C-71 70 -38 96 0 96C38 96 71 70 84 22"/>' +
      '<rect x="-31" y="29" width="62" height="27" fill="#fff"/><svg x="-26" y="33.5" width="52" height="18" viewBox="122 210 1765 552"><path fill="#012c54" d="' + LOGO_LETTERS + '"/><path fill="#e21836" fill-rule="evenodd" d="' + LOGO_RED + '"/></svg></svg>';
  }

  /* One stop: month, place and result big, tournament and team small, and at the end of the line a real picture from that day,
     or a block of cloth with one word when the stop opens in words. The red ink line along the bottom is the one the big photo gets. */
  var row = function (s) {
    return '<li class="stop"><button class="line" type="button" aria-expanded="false" aria-controls="p-' + s.id + '"><span class="m">' + s.m + '</span>' +
      '<span class="words"><span class="big"><span class="city">' + s.city + '</span> <span class="did">' + s.did + '</span></span>' +
      '<span class="small"><span>' + s.event + '</span> <span class="team">' + s.team + '</span></span></span>' +
      '<span class="end' + (s.img ? '' : ' plain') + '">' + (s.img ? '<img src="' + s.img.replace('img/', 'img/t-') + '" width="66" height="47" alt="">' : '<span class="tagword">' + s.tag + '</span>') + '</span></button>' +
      '<div class="print" id="p-' + s.id + '" hidden>' +
      (s.img ? '<div class="screen"><img data-src="' + s.img + '" width="' + s.w + '" height="' + s.h + '" alt="' + s.alt + '"><i></i></div>' : '') +
      '<p' + (s.link ? ' class="plainly"' : '') + '>' + s.say.replace(/(\d+u) (?=[A-Z])/g, '$1\u00a0') + '</p>' + (s.link ? '<a class="ink" href="' + s.link[0] + '">' + s.link[1] + '</a>' : '') + '</div></li>';
  };

  D.draw = { logo: logo, yokeBack: yokeBack, yokeFront: yokeFront }; // for the other pages: same shirt, same logo

  /* ---------- find her team: birth month and year in, her size, her team and her manager out ---------- */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var COUNT = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
  /* The club's 2026-2027 age chart: September to August sets her league age for the season. The team number is the league age. */
  function place(m, y) {
    var age = 2026 - (m >= 9 ? y + 1 : y), t, left = 7 - age, r = { age: age, teams: [] };
    if (age < 7) {
      r.size = 'Soon'; r.key = '';
      r.say = age === 6 ? 'She is 6 on the club’s chart, and our youngest team, 8u, starts at 7. That makes her the right age for the next tryouts, in July and August.' :
        'She is ' + age + ' on the club’s chart, and our youngest team, 8u, starts at 7. ' + COUNT[left - 1] + ' more ' + (left > 2 ? 'summers' : 'summer') + ' of catch in the yard, then come see us.';
      if (age === 6 && y === 2019) r.say += ' She has already turned 7, so winter training is open to her right now.';
      return r;
    }
    t = age === 7 ? 8 : age > 18 ? 19 : age;
    r.teams = D.teams.filter(function (x) { return x.age === t; });
    r.size = age > 18 ? 'Over 18' : String(r.teams.length ? t + 'u' : t);
    r.key = r.teams.length > 1 ? r.teams[0].name.split(' ').slice(0, -1).join(' ') : r.teams.length ? r.teams[0].name : r.size;
    if (age > 18) r.say = 'Two teams, and every tournament we host has an Over 18 division.';
    else if (r.teams.length) r.say = 'League age ' + age + '. Plays in the ' + r.teams[0].div + ' division.';
    else r.say = age === 16 ? 'League age 16. Write to Jamie Eck, who has 15u White and the 17u.' : 'League age 18. Jamie Eck’s 17u plays in the 18u division, so ask there first.';
    return r;
  }
  function born() {
    var o = MONTHS.map(function (m, i) { return '<option value="' + (i + 1) + '">' + m + '</option>'; }).join(''), y, ys = '<option value="2006">2006 or before</option>';
    for (y = 2007; y <= 2022; y++) ys += '<option>' + y + '</option>';
    return '<p class="born"><span>She was born in</span><label><span class="sr">Month</span><select class="bm"><option value="">Month</option>' + o + '</select></label> <label><span class="sr">Year</span><select class="by"><option value="">Year</option>' + ys + '</select></label></p>';
  }
  function people(r) { // the managers for this answer, with the address the club prints
    var t = r.teams.length ? r.teams : r.age >= 7 ? [{ name: '', mgr: C.president, email: C.email }] : [];
    return t.map(function (x) { return '<p class="mgr">' + (t.length > 1 ? '<b>' + x.name + '</b>' : '') + '<strong>' + x.mgr + '</strong><br><a href="mailto:' + x.email + '">' + x.email + '</a></p>'; }).join('');
  }
  function run(age) { // every size, each one the way to its team page, hers in red
    var on = age === 7 ? 8 : age > 18 ? 19 : age;
    return '<nav class="run" aria-label="Every size">' + [8, 9, 10, 11, 12, 13, 14, 15, 17, 19].map(function (n) {
      return '<a href="team-' + D.teams.filter(function (t) { return t.age === n; })[0].id + '.html"' + (n === on ? ' class="hit"' : '') + '>' + (n === 19 ? 'Over 18' : n + 'u') + '</a>'; }).join('') + '</nav>';
  }
  /* Wires one finder. show(r) gets null until both are picked. */
  function wire(box, show) {
    var m = box.querySelector('.bm'), y = box.querySelector('.by');
    m.onchange = y.onchange = function () { show(m.value && y.value ? place(+m.value, +y.value) : null, +m.value, +y.value); };
    m.onchange();
  }

  /* A double tap is one tap. A tap on the same thing, or on the same spot, within half a second of the last one is not a new wish. */
  var last = { t: -1e4 };
  function again(e, el) {
    var same = e.timeStamp - last.t < 500 && (last.el === el || (e.detail > 0 && Math.abs(e.clientX - last.x) < 24 && Math.abs(e.clientY - last.y) < 24));
    last = { t: e.timeStamp, el: el, x: e.clientX, y: e.clientY };
    return same;
  }

  /* ---------- forms. Nothing on this site is ever sent anywhere. ---------- */
  function field(name, label, o) {
    o = o || {};
    var id = 'f-' + name, a = ' id="' + id + '" name="' + name + '"' + (o.need === 0 ? '' : ' required') + (o.type === 'email' || o.type === 'tel' ? ' data-as="' + o.type + '"' : name === 'reach' ? ' data-as="either"' : '') + (o.auto ? ' autocomplete="' + o.auto + '"' : '');
    return '<p class="field' + (o.half ? ' half' : '') + '"><label for="' + id + '">' + label + (o.need === 0 ? ' <i>(optional)</i>' : '') + '</label>' +
      (o.pick ? '<select' + a + '><option value="">Pick one</option>' + o.pick.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>' :
        o.long ? '<textarea rows="3"' + a + '></textarea>' : '<input type="' + (o.type || 'text') + '"' + a + '>') + '</p>';
  }
  /* An email has an @ and a dot after it. A phone number has ten digits. */
  var isMail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v.trim()); };
  var isTel = function (v) { var d = v.replace(/\D/g, ''); return !/[a-z]/i.test(v) && (d.length === 10 || (d.length === 11 && d[0] === '1')); };
  function wrong(x) {
    var v = x.value, as = x.dataset.as;
    if (!v.trim()) return x.required ? 'We need this one.' : '';
    if (as === 'email' && !isMail(v)) return 'That is not a whole email yet.';
    if (as === 'tel' && !isTel(v)) return 'A phone number has ten digits.';
    if (as === 'either' && !isMail(v) && !isTel(v)) return 'An email, or a phone number with ten digits.';
    return '';
  }
  /* done() gives the one sentence that takes the place of the form. */
  function sample(form, done, check) {
    form.noValidate = true;
    form.addEventListener('input', function (e) { var f = e.target.closest('.field'), m = f && f.querySelector('.miss'); if (m) m.remove(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelectorAll('.miss').forEach(function (x) { x.remove(); });
      var bad = [].filter.call(form.elements, function (x) { return x.name && wrong(x); }), no = check && check();
      bad.forEach(function (x) { x.closest('.field').insertAdjacentHTML('beforeend', '<span class="miss">' + wrong(x) + '</span>'); });
      if (bad.length) return bad[0].focus();
      if (no) { form.querySelector('[type=submit]').insertAdjacentHTML('beforebegin', '<p class="miss">' + no + '</p>'); return; }
      var p = document.createElement('p'); p.className = 'done'; p.tabIndex = -1; p.setAttribute('role', 'status'); p.textContent = done();
      (form.closest('.ask-box') || form).replaceWith(p); p.focus({ preventScroll: true }); p.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    });
  }
  D.ui = { row: row, born: born, wire: wire, place: place, people: people, run: run, field: field, sample: sample, again: again, calm: calm, MONTHS: MONTHS };

  /* ---------- parts every page shares ---------- */
  function corners() {
    return '<header class="corners"><a href="tryouts.html">Tryouts</a><button type="button" class="menu-b" aria-expanded="false" aria-controls="care">Menu</button></header>' +
      '<div class="care-bg" hidden></div><nav class="care" id="care" hidden aria-label="Pages"><button type="button" class="care-x">Close</button><a class="care-logo" href="./">' + logo('#012c54') + '</a><ul>' +
      D.pages.map(function (p) { return '<li><a href="' + p[0] + '">' + p[1] + '</a></li>'; }).join('') +
      '</ul><p class="call">' + C.president + ', president <a href="tel:' + C.phone.replace(/\D/g, '') + '">' + C.phone + '</a></p></nav>';
  }
  function footer() {
    return '<footer class="foot"><a class="foot-logo" href="./">' + logo('#fff') + '</a><div class="reach"><a href="mailto:' + C.email + '">' + C.email + '</a><a href="tel:' + C.phone.replace(/\D/g, '') + '">' + C.phone + '</a><span>' + C.po + '</span><a class="fb" href="' + C.facebook + '" rel="noopener">Facebook</a></div>' +
      '<p class="fine">Sample site built for Willoughby Starzz by Main Line Web Design. Not the club’s official site.</p></footer>';
  }

  /* ---------- home ---------- */
  function home() {
    return '<main>' +
      '<section class="shirt" id="shirt" aria-label="Where the Starzz played">' +
        '<div class="side back">' + yokeBack() + '<div class="on">' +
          '<p class="neck">Girls fastpitch. ' + C.town + '.<br>Since ' + C.since + '. Sizes ' + C.ages + '.</p>' +
          '<h1>' + logo('#fff') + '</h1>' +
          '<div class="lists"><div><h2 class="yr"><span>Where we played <b>2026</b></span><small>Tap a stop</small></h2><ul class="stops">' + D.stops.map(row).join('') + '</ul><a class="more" href="trophy-case.html">See all six seasons</a></div>' +
          '<div><div class="slot"></div><h2 class="yr"><span>Next up <b>2027</b></span><small>You coming?</small></h2><ul class="stops">' + D.next.map(row).join('') + '</ul></div></div>' +
        '</div></div>' +
        '<div class="side front" hidden>' + yokeFront() + '<div class="on">' + '<div class="chest">' + logo('#fff') + '</div>' +
          '<div class="screen"><img data-src="img/whole-club-2025.webp" width="1500" height="1000" alt="The whole club together on the infield in navy Starzz shirts"><i></i></div>' +
          '<p>That’s us, August 2025. Same shirt, every size.</p></div></div>' +
        '<div class="hem"><a class="ink" href="#find">Find her team</a><button class="turn" type="button">Turn it<br>around</button></div>' +
      '</section>' +
      '<section class="rainbow"><img src="img/rainbow-12u.webp" width="1386" height="868" alt="12u Mason standing under a full rainbow at a lit field"><p class="cap">June 2026</p><div class="say">' +
        '<h2>12u Mason wins 13-1 and gets a double rainbow.</h2>' +
        '<p>We have 12 teams this year, 8u to Over 18. We train through the winter, play in the fall, and play six to eight tournaments in the summer.</p></div></section>' +
      '<section class="find" id="find"><h2>Find her team</h2>' + born() + '<div class="tag" id="tag" aria-live="polite"></div></section>' +
      '<section class="cold"><h2>Winter training starts January 9, 2027</h2><div class="arm">' + arm() + '</div><div class="cold-in"><p>Ten Saturday mornings in Eastlake for girls 7 to 9. Starzz coaches and players run it. $150 for all ten, and we stop at 12 girls.</p><a class="ink inv" href="winter-training.html">Save her a spot</a></div></section>' +
      '<section class="series"><figure><img src="' + D.photos.series.src + '" width="1316" height="924" loading="lazy" alt="' + D.photos.series.alt + '"><figcaption>11u Yorko, July 2026</figcaption></figure><div><h2>11u Yorko went 3-0 against 12u teams.</h2><p>World Series pool play, against Virginia, Rhode Island and New Jersey.</p><a href="trophy-case.html">See the trophy case</a></div></section>' +
      '<section class="host"><h2>Two weekends in June 2027, everybody comes to Willoughby.</h2><ul>' + D.events.map(function (e) {
        var a = +e.days.split(' ')[0]; return '<li><a href="tournaments.html#slip"><span class="days"><i>' + a + '</i><i>' + (a + 1) + '</i><i>' + (a + 2) + '</i></span><span class="nm">' + e.name + '</span></a></li>'; }).join('') +
        '</ul><p>More than 50 teams between the two. Four games at least, rings for first and second, and nobody pays at the gate or to park.</p><a class="ink" href="tournaments.html">Enter your team</a></section>' +
      '<section class="kept"><div class="trio">' + D.life[D.life.length - 1][1].map(function (n) { return pass(n, 2025, 'a'); }).join('') + '</div><div><h2>34 girls stayed seven years or more.</h2><p>We call them Starzz for Life. The first one was Ashley Long in 2012.</p><a class="ink inv" href="starzz-for-life.html">Read all 34 names</a></div></section>' +
      '<section class="last"><img src="img/whole-club-2025.webp" width="1500" height="1000" loading="lazy" alt="' + D.photos.club.alt + '"><div><h2>There is a shirt here in her size.</h2><p>Tryouts are in July and August. If she is looking now, start with her birthday or call Jamie Eck.</p><p class="two"><a class="ink" href="tryouts.html">Tryouts</a><a class="tel" href="tel:' + C.phone.replace(/\D/g, '') + '">' + C.phone + '</a></p></div></section>' +
      '<section class="backers"><a href="sponsors.html"><span>Our 2026 sponsors</span>' + D.mvp.map(function (n) { return '<b>' + n + '</b>'; }).join(' ') + '</a></section>' +
      '</main>';
  }

  /* The long sleeve of the winter shirt, lying across the page, ten Saturdays printed on it. */
  function arm() {
    var s = '', last = '';
    D.winter.dates.forEach(function (d) {
      if (d[0] !== last) { s += '<tspan class="mo" dx="' + (last ? 6.5 : 0) + '">' + d[0].slice(0, 3) + '</tspan>'; last = d[0]; }
      s += '<tspan dx="4.4">' + d[1] + '</tspan>';
    });
    return '<svg viewBox="0 0 375 96" role="img" aria-label="The ten Saturdays: January 9, 16, 23, 30, February 6, 13, 20, 27, March 6 and 13"><path class="cl" d="M-400 -6L325 13V83L-400 102Z"/><path class="rib" d="M325 15L368 18V78L325 81Z"/><path class="ribs" d="M329 20.2L365 21.8M329 25.4L365 26.5M329 30.5L365 31.3M329 35.7L365 36M329 40.9L365 40.8M329 46L365 45.5M329 51.2L365 50.3M329 56.4L365 55M329 61.5L365 59.8M329 66.7L365 64.5M329 71.8L365 69.3M329 76.5L365 74"/><path class="st" d="M320 13V83"/><path class="st" d="M-400 94L320 76.5"/><text x="15" y="56">' + s + '</text></svg>';
  }
  /* A backstage pass on a lanyard. Names: https://willoughbystarzz.com/starzz-for-life/ */
  function pass(name, year, tag) {
    var n = name.split(' '), f = n.shift(), l = n.join(' ');
    return '<' + (tag || 'div') + ' class="pass"' + (tag === 'button' ? ' type="button"' : tag === 'a' ? ' href="starzz-for-life.html"' : '') + '><span class="strap"></span><span class="card"><span class="hole"></span>' + logo('#012c54') + '<span class="sfl">Starzz for Life</span><span class="name"><span>' + f + '</span><span class="sur' + (l.length > 8 ? ' long' : '') + '">' + l + '</span></span><span class="out-yr">' + year + '</span></span></' + (tag || 'div') + '>';
  }
  D.draw.pass = pass; D.draw.arm = arm;

  /* ---------- put it on the page ---------- */
  document.body.insertAdjacentHTML('beforeend', corners() + (document.body.dataset.page === 'home' ? home() : D.view()) + footer());

  var care = document.getElementById('care'), bg = document.querySelector('.care-bg'), mb = document.querySelector('.menu-b'), page = document.querySelector('main');
  function menu(open) { care.hidden = bg.hidden = !open; page.inert = open; mb.setAttribute('aria-expanded', open); (open ? care.querySelector('.care-x') : mb).focus({ preventScroll: true }); }
  mb.onclick = function (e) { if (!again(e, mb)) menu(true); };
  care.querySelector('.care-x').onclick = function (e) { if (!again(e, this)) menu(false); }; // Close sits where Menu was: the second half of a double tap does not count
  bg.onclick = function (e) { if (!again(e, bg)) menu(false); }; // the cloth behind the menu takes the tap, the page under it never does
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !care.hidden) menu(false); });

  /* Tryouts and Menu come back when a thumb scrolls up. Not when the page moves by itself after a tap. */
  var head = document.querySelector('.corners'), lastY = scrollY, hand = true;
  ['touchmove', 'wheel', 'keydown'].forEach(function (n) { addEventListener(n, function () { hand = true; }, { passive: true }); });
  addEventListener('click', function () { hand = false; }, true);
  addEventListener('scroll', function () {
    var y = scrollY, d = y - lastY;
    if (y < 3) { head.classList.remove('held'); lastY = y; return; }
    if (Math.abs(d) < 10) return;
    lastY = y;
    if (d > 0 || !hand) head.classList.remove('held'); else if (y > 260) head.classList.add('held');
  }, { passive: true });

  // a link to a part of a page: the page is written by this script, so go there now, again once it is filled in, and once more when the letters have come
  var there = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), landed;
  function land() { if (there) { there.scrollIntoView({ behavior: 'instant' }); landed = scrollY; } }
  land();
  if (there && document.fonts) document.fonts.ready.then(function () { if (Math.abs(scrollY - landed) < 3) land(); });

  if (document.body.dataset.page !== 'home') { D.start(); land(); return; }

  /* The touch: tap a stop, the photo from that day is pulled across the cloth like a screen print. */
  var hem = document.querySelector('.hem'), shirt = document.getElementById('shirt');
  function hemH() { return getComputedStyle(hem).position === 'sticky' ? hem.offsetHeight : 0; } // on a phone on its side the hem scrolls away
  function ready(box) { var i = box.querySelector('img[data-src]'); if (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); } }
  /* The red bar runs once the picture is there. On a slow phone it waits 0.4 seconds at most. */
  function pull(box) {
    var s = box.querySelector('.screen'), i, ran; if (!s) return; ready(box); i = s.querySelector('img');
    function run() { if (ran) return; ran = 1; s.classList.remove('wait', 'go'); void s.offsetWidth; s.classList.add('go'); }
    s.classList.remove('go'); s.classList.add('wait'); setTimeout(run, 400);
    if (i.decode) i.decode().then(run, run); else run();
  }
  /* On a computer the photo goes in the right half of the shirt, beside the list. On a phone it opens under its own line. */
  var wide = matchMedia('(min-width: 900px)'), slot = shirt.querySelector('.slot');
  function shut() {
    shirt.querySelectorAll('button.line[aria-expanded="true"]').forEach(function (o) {
      var p = document.getElementById(o.getAttribute('aria-controls'));
      o.setAttribute('aria-expanded', 'false'); p.hidden = true; o.parentNode.appendChild(p);
    });
    shirt.querySelectorAll('.stop').forEach(function (s) { s.style.marginTop = ''; });
  }
  /* The hem never slices a line of type. The air between the stops is set so the hem lands either right after a stop
     or right under the big line of the next one. Runs before the first paint and when the phone is turned. */
  var fitW = 0;
  function fit() {
    if (innerWidth === fitW) return; fitW = innerWidth;
    var list = shirt.querySelector('.stops'), b = list.querySelector('.line'), h, room, best = 9;
    if (!b.offsetHeight) { fitW = 0; return; }
    h = b.offsetHeight; room = innerHeight - hemH() - (list.getBoundingClientRect().top - shirt.getBoundingClientRect().top);
    [28, -2].forEach(function (peek) {
      var n = Math.floor((room - peek) / (h + 1)), gap = (room - peek) / n - h;
      if (n > 2 && n + (peek > 0) <= D.stops.length && gap < best) best = gap;
    });
    shirt.style.setProperty('--gap', (best === 9 ? 4 : best).toFixed(2) + 'px');
  }
  addEventListener('resize', fit);
  /* Computer: when the photo ends just above the hem, "Next up" waits under it instead of being cut in half. */
  function clear() {
    slot.style.minHeight = '';
    if (!wide.matches || !slot.firstChild) return;
    var top = slot.getBoundingClientRect().top - shirt.getBoundingClientRect().top, line = innerHeight - hemH(), end = top + slot.offsetHeight;
    if (end < line && end + 100 > line) slot.style.minHeight = line - top + 'px';
  }
  /* After a tap the hem never lies across a line: the first row it would cut moves down until its top is at the hem's edge, and the rest follow. */
  function settle(b, p, by) {
    var edge = innerHeight - hemH(), side = p.parentNode === slot, rows = [].slice.call((side ? slot.parentNode : b.closest('.stops')).querySelectorAll('.line')), i, box, li;
    for (i = side ? 0 : rows.indexOf(b) + 1; i < rows.length; i++) {
      box = rows[i].getBoundingClientRect(); li = rows[i].parentNode;
      if (box.top - by < edge && box.bottom - by > edge) { li.style.marginTop = parseFloat(getComputedStyle(li).marginTop) + edge - (box.top - by) + 'px'; return; }
    }
  }
  wide.addEventListener('change', function () { shut(); clear(); });
  shirt.addEventListener('click', function (e) {
    var b = e.target.closest('button.line'); if (!b || again(e, b)) return;
    var open = b.getAttribute('aria-expanded') !== 'true', was = b.getBoundingClientRect().top, p = document.getElementById(b.getAttribute('aria-controls')), over, room;
    shut(); slot.style.minHeight = '';
    if (open) {
      b.setAttribute('aria-expanded', 'true');
      if (wide.matches && p.querySelector('.screen')) slot.appendChild(p);
      p.hidden = false; pull(p); clear();
    }
    scrollBy({ top: b.getBoundingClientRect().top - was, behavior: 'instant' }); // the line stays under the thumb
    if (!open) return;
    over = p.getBoundingClientRect().bottom - (innerHeight - hemH());
    room = Math.min(b.getBoundingClientRect().top, p.getBoundingClientRect().top) - 6;
    over = over > 0 || room < 0 ? Math.min(over, room) : 0;
    settle(b, p, over);
    if (over) scrollBy({ top: over, behavior: calm ? 'auto' : 'smooth' });
  });

  /* Turn it around. */
  var back = shirt.querySelector('.back'), front = shirt.querySelector('.front'), turn = shirt.querySelector('.turn');
  turn.onclick = function (e) {
    if (again(e, turn)) return;
    var toFront = front.hidden, a = toFront ? back : front, b = toFront ? front : back;
    turn.innerHTML = toFront ? 'Turn it<br>back' : 'Turn it<br>around';
    ready(front);
    function swap() { a.hidden = true; b.hidden = false; a.classList.remove('out'); if (shirt.getBoundingClientRect().top < 0) scrollTo(0, 0); if (!calm) { b.classList.add('come'); setTimeout(function () { b.classList.remove('come'); }, 260); } }
    if (calm) return swap();
    a.classList.add('out'); setTimeout(swap, 130);
  };

  fit();
  var tag = document.getElementById('tag');
  wire(document.getElementById('find'), function (r, m, y) {
    if (!r) { tag.innerHTML = '<div class="sz"><small>Size</small><b>?</b></div><div class="who"><p>Pick her month and year. The label gives you her size and the manager to write to.</p></div>' + run(0); return; }
    tag.innerHTML = '<div class="sz"><small>Size</small><b' + (r.size.length > 4 ? ' class="wide"' : '') + '>' + r.size + '</b></div><div class="who"><p>' + r.say + '</p>' + people(r) + '</div>' + run(r.age) +
      '<p class="go-on">' + (r.key ? '<a class="ink" href="tryouts.html?m=' + m + '&y=' + y + '#ask">Ask about ' + (r.teams.length ? r.key : 'a spot') + '</a>' : r.age === 6 && y === 2019 ? '<a class="ink" href="winter-training.html">Winter training</a>' : '') +
      (r.teams.length ? '<span class="sees">' + r.teams.map(function (x) { return '<a class="see" href="team-' + x.id + '.html">See ' + x.name + '</a>'; }).join('') + '</span>' : '') + '</p>';
  });

  // fetch the hidden photos once the page is quiet, so the first tap is instant
  addEventListener('load', function () { setTimeout(function () { shirt.querySelectorAll('.print, .front').forEach(ready); }, 600); });
})();
