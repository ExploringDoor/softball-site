/* SAMPLE DATA ONLY. Everything in this file is made up to show how the tools can look. None of it is a fact about All Net Shooting Lab. */
/* Loaded only by book.html, pass.html, sample.html and team-rentals.html. Every invented person has the last name
   Sample. The lab has published no start times, no booking platform, no door system and no member screens.
   Taken bays are fixed tables, never random, so a page looks the same on every visit and book.html and
   sample.html agree. Real facts live in js/data.js and js/data-tools.js, never here. */
window.LABSAMPLE = {

  /* The four fixed sample sentences. Print them with KIT.sample('book') and so on, word for word. */
  lines: {
    book: "Sample booking screen. The hours, the five bays and the session lengths are the lab's own. The start times and which bays are taken are made up to show how it can look. Nothing is booked or sent.",
    pass: "This pass is a sample. The lab has not shown its own door screen, so the code is a drawing.",
    sample: "Sample. Every name, number, booking and door line on this page is made up to show what the site can hold. The lab has not said which Dr Dish machine it will install or shown its screens.",
    form: "Sample form. Nothing you type here is sent or saved."
  },

  /* The example pass when nothing is held in this tab: Bay 03, school day, 4:00 PM to 4:45 PM, Shooting, 2 a week.
     school45 row 4 is '11010', so bay 3 is open at 4:00 PM. */
  defaultPass: { m: 's2', d: 'school', t: 960, b: 3, u: 0 },

  /* Which bays are taken, one five character string per start time (1 = taken, bay 01 first). Start times run
     back to back from opening: KIT.starts(kind, minutes). school = a school day, free = a no school day AND a
     weekend (the same planned hours). 45 = the 45 minute plans, 60 = Unlimited.
     school45: 12 starts, 1:00 PM to 9:15 PM, 26 of 60 taken, full at 4:45 PM (row 5).
     school60:  9 starts, 1:00 PM to 9:00 PM, 18 of 45 taken, full at 5:00 PM (row 4).
     free45:   20 starts, 7:00 AM to 9:15 PM, 34 of 100 taken, full at 10:00 AM (row 4).
     free60:   15 starts, 7:00 AM to 9:00 PM, 25 of 75 taken, full at 10:00 AM (row 3).
     Each table has exactly one full start, and every other start has at least two open bays. */
  taken: {
    school45: ['00100', '01000', '10010', '01101', '11010', '11111', '11010', '01101', '10100', '01010', '00100', '00000'],
    school60: ['00100', '10000', '01010', '11010', '11111', '01101', '10100', '00010', '00000'],
    free45: ['00000', '00100', '01001', '10110', '11111', '11010', '01101', '00100', '10000', '01010',
      '00101', '10010', '01100', '10001', '01010', '00100', '10000', '00010', '00000', '00000'],
    free60: ['00000', '01000', '10110', '11111', '01101', '00100', '10000', '01010', '00101', '10010',
      '01100', '00100', '10000', '00010', '00000']
  },

  /* The 26 made up members on the sample school day board: one per taken cell of school45, in reading order
     (row by row, bay 01 to 05 in each row). KIT.person(row, bay) finds the one in a cell.
     n full name, age in years, plan s1 (1 a week) or s2 (2 a week). Both are 45 minute plans. */
  people: [
    { n: 'Quinn Sample', age: 17, plan: 's1' },    /* row 0, 1:00 PM, bay 3 */
    { n: 'Logan Sample', age: 16, plan: 's2' },    /* row 1, 1:45 PM, bay 2 */
    { n: 'Hailey Sample', age: 15, plan: 's1' },   /* row 2, 2:30 PM, bay 1 */
    { n: 'Mateo Sample', age: 16, plan: 's2' },    /* row 2, 2:30 PM, bay 4 */
    { n: 'Jordan Sample', age: 14, plan: 's2' },   /* row 3, 3:15 PM, bay 2 */
    { n: 'Ella Sample', age: 12, plan: 's1' },     /* row 3, 3:15 PM, bay 3 */
    { n: 'Theo Sample', age: 11, plan: 's2' },     /* row 3, 3:15 PM, bay 5 */
    { n: 'Mason Sample', age: 14, plan: 's1' },    /* row 4, 4:00 PM, bay 1 */
    { n: 'Avery Sample', age: 13, plan: 's2' },    /* row 4, 4:00 PM, bay 2 */
    { n: 'Nora Sample', age: 12, plan: 's2' },     /* row 4, 4:00 PM, bay 4 */
    { n: 'Caleb Sample', age: 15, plan: 's2' },    /* row 5, 4:45 PM, bay 1 */
    { n: 'Maya Sample', age: 10, plan: 's1' },     /* row 5, 4:45 PM, bay 2 */
    { n: 'Eli Sample', age: 13, plan: 's2' },      /* row 5, 4:45 PM, bay 3 */
    { n: 'Sofia Sample', age: 16, plan: 's1' },    /* row 5, 4:45 PM, bay 4 */
    { n: 'Owen Sample', age: 9, plan: 's1' },      /* row 5, 4:45 PM, bay 5 */
    { n: 'Harper Sample', age: 14, plan: 's2' },   /* row 6, 5:30 PM, bay 1 */
    { n: 'Isaac Sample', age: 17, plan: 's2' },    /* row 6, 5:30 PM, bay 2 */
    { n: 'Lucy Sample', age: 11, plan: 's1' },     /* row 6, 5:30 PM, bay 4 */
    { n: 'Gavin Sample', age: 15, plan: 's2' },    /* row 7, 6:15 PM, bay 2 */
    { n: 'Zoe Sample', age: 13, plan: 's1' },      /* row 7, 6:15 PM, bay 3 */
    { n: 'Wyatt Sample', age: 16, plan: 's2' },    /* row 7, 6:15 PM, bay 5 */
    { n: 'Addison Sample', age: 12, plan: 's2' },  /* row 8, 7:00 PM, bay 1 */
    { n: 'Ethan Sample', age: 17, plan: 's1' },    /* row 8, 7:00 PM, bay 3 */
    { n: 'Lila Sample', age: 14, plan: 's2' },     /* row 9, 7:45 PM, bay 2 */
    { n: 'Carter Sample', age: 16, plan: 's1' },   /* row 9, 7:45 PM, bay 4 */
    { n: 'Paige Sample', age: 17, plan: 's2' }     /* row 10, 8:30 PM, bay 3 */
  ],

  /* The made up member on the Member face of sample.html. Shots by spot follow KIT.SPOTS court order:
     threes and twos left corner, left wing, top of the key, right wing, right corner. threesOf and twosOf are
     the shots taken at each spot. Totals are never typed: 76 of 200 threes, 87 of 150 twos, 39 of 50 free throws,
     202 of 400 in all (.505). run is the best run of makes in a row. face is a suggested portrait from
     img/members (300 by 400); any face shown carries KIT.LABELS.face. */
  member: {
    name: 'Riley Sample', age: 13, plan: 's2', mins: 45,
    threes: [15, 17, 18, 14, 12], threesOf: 40,
    twos: [17, 19, 20, 16, 15], twosOf: 30,
    ft: 39, ftOf: 50,
    run: 9,
    face: 'img/members/face-07.jpg'
  },

  /* The sample door log for the school day board, in time order. row is the school45 row (0 based: 4 is the
     4:00 PM start, 5 is 4:45 PM), bay is 1 to 5, before is how many minutes before the start the door opened.
     Every one points at a taken cell. One scan is refused: at is minutes after midnight (1001 = 4:41 PM). */
  door: [
    { row: 4, bay: 1, before: 8 },     /* 3:52 PM, Mason Sample */
    { row: 4, bay: 2, before: 3 },     /* 3:57 PM, Avery Sample */
    { row: 4, bay: 4, before: 1 },     /* 3:59 PM, Nora Sample */
    { row: 5, bay: 3, before: 7 },     /* 4:38 PM, Eli Sample */
    { refused: true, at: 1001 },       /* 4:41 PM, code not accepted */
    { row: 5, bay: 5, before: 2 }      /* 4:43 PM, Owen Sample */
  ]
};
