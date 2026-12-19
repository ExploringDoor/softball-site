/* All Net Shooting Lab: real facts the new tools read. Nothing in this file is invented.
   Each value names its source: a line of SOURCES.md (line numbers as of the December 18, 2026 kit build),
   a page that already shows it, or js/data.js. Prices, plans, session minutes and the 1,200 figure stay in
   js/data.js (window.LAB) and are not repeated here. Made up data lives only in js/data-sample.js. */
window.LABX = {

  /* Planned shooting hours, in minutes after midnight. SOURCES.md line 33: "school year weekdays 1:00 PM to
     10:00 PM, non-school days 7:00 AM to 10:00 PM, weekends 7:00 AM to 10:00 PM". Also hours-and-safety.html
     lines 45 to 47. The lab names no school calendar, so the tools never guess which kind of day it is. */
  hours: {
    school: { name: 'School day', long: 'School year weekday', open: 780, close: 1320 },
    free: { name: 'No school day', long: 'Non-school day', open: 420, close: 1320 },
    weekend: { name: 'Weekend', long: 'Weekend', open: 420, close: 1320 }
  },

  /* hours-and-safety.html line 49, word for word. SOURCES.md line 33: "Mornings may be adjusted." */
  hoursNote: 'These are planned hours. Morning hours may be adjusted for clinics, trainings, demand or the occasional outside rental.',

  /* SOURCES.md line 30: "one half is five height adjustable hoops, each reservable". */
  bays: 5,

  /* SOURCES.md line 34: "15 and under with an adult". */
  adultAge: 15,

  /* SOURCES.md line 34. The five lines of hours-and-safety.html lines 67 to 71, word for word (four of them
     have no full stop on the page; KIT.rule(key) adds one). ruleKeys names them in the same order. */
  rules: [
    'The gym is camera monitored 24/7',
    'Access is member only. No walk ins.',
    'Every member completes orientation and signs a liability waiver',
    'Athletes 15 and under must be accompanied by an adult',
    'Members are expected to respect the facility and the people around them'
  ],
  ruleKeys: ['cameras', 'members', 'waiver', 'adult', 'respect'],

  /* SOURCES.md line 28: "QR code sent to the phone unlocks the door", "No front desk". js/data.js zones.door.text
     says the same two sentences in the other order. */
  door: 'After you book, a QR code is sent to your phone and it unlocks the door. There is no front desk.',

  /* 1,200 is the lab's own figure: "up to 1,200 high-quality shots in just one hour" (SOURCES.md line 24, and
     LAB.shotsPerHour). 900 and 600 are NOT lab figures: they are slower paces a visitor can pick, and every
     page that offers them says so. */
  paces: [1200, 900, 600],

  /* Jared Stohl's college three point record at the University of Portland. Season lines and career totals:
     Sports Reference (SOURCES.md line 77), the same numbers as the table on coach-jared.html lines 60 to 65.
     led: he led the NCAA in three point percentage in 2009-10 (University of Portland bio, SOURCES.md line 76).
     g games, m threes made, a threes attempted. Percentages are never typed: pages work them out with KIT.pct3. */
  jared: {
    seasons: [
      { y: '2007-08', g: 30, m: 58, a: 141 },
      { y: '2008-09', g: 32, m: 89, a: 195 },
      { y: '2009-10', g: 32, m: 98, a: 205, led: true },
      { y: '2010-11', g: 32, m: 91, a: 213 }
    ],
    career: { g: 126, m: 336, a: 754 },
    src: 'https://www.sports-reference.com/cbb/players/jared-stohl-1.html',
    bio: 'https://portlandpilots.com/sports/mens-basketball/roster/jared-stohl/1381'
  },

  /* What the lab has NOT published yet. k is a key, t is the row as printed, show lists the pages that print the
     row (faq = questions.html, money = reps.html, book = book.html, tour = tour.html). Read them with
     KIT.notPosted('faq') and so on. Sources: SOURCES.md lines 83 to 92 ("Could not confirm") and the research
     map, lab-plan/research-maps.json [0].gaps_or_warnings, items 0 to 9, which list each one as NOT SAID. */
  notPosted: [
    { k: 'open', t: 'Opening date', show: ['faq', 'tour'] },                                            /* SOURCES.md line 85; map item 0 */
    { k: 'addr', t: 'Street address, phone and email', show: ['faq', 'tour'] },                         /* SOURCES.md lines 32 and 86; map item 1 */
    { k: 'fee', t: 'Sign up fee and contract length', show: ['faq', 'money'] },                         /* map item 3 */
    { k: 'cancel', t: 'Cancel, pause and no show rules', show: ['faq', 'money', 'book'] },              /* map item 3 */
    { k: 'disc', t: 'Size of the member training discount', show: ['faq', 'money', 'tour'] },           /* SOURCES.md line 90; map item 7 */
    { k: 'ahead', t: 'How far ahead booking opens', show: ['book', 'tour'] },                           /* map item 2 */
    { k: 'gap', t: 'The gap between sessions', show: ['book', 'tour'] },                                /* map item 2 */
    { k: 'system', t: 'The booking platform and the door system', show: ['book', 'tour'] },             /* SOURCES.md line 28 names neither; map item 2 */
    { k: 'cap', t: 'The member cap number', show: ['tour'] },                                           /* SOURCES.md line 35 gives no number; map item 6 */
    { k: 'clinic', t: 'Clinic and Biddy Ball dates and prices', show: ['faq', 'tour'] },                /* SOURCES.md line 90; map item 8 */
    { k: 'rent', t: 'Team rental hours and prices', show: ['faq', 'tour'] },                            /* SOURCES.md line 45; map item 8 */
    { k: 'machine', t: 'Which Dr Dish machine and which stats it keeps', show: ['tour'] }               /* SOURCES.md line 30 names no model; map item 9 */
  ]
};
