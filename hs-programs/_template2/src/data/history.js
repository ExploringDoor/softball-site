// PROGRAM HISTORY: the timeline on the History page.
// Eras run oldest first: { years: "1961 to 1979", title, text: [paragraphs], points: [{ year, text }], photo }.
// year is any text: 1969, "2001 to 2004", "March 21, 1987".
// photo is optional: one photo object, the same keys as in photos.js. An old team picture belongs here.
// Facts only, each from a source. Leave eras [] and the page falls back to the
// numbers it can work out from seasons.js and titles.js.
// PLACEHOLDER text for a made up program. Replace all of it.

export const historyIntro = "Placeholder introduction. One or two sentences about where the program started and what it has become.";

export const eras = [
  { years: "1961 to 1979", title: "The first teams", text: [
      "Placeholder paragraph about the early years: the first season, the first gym, the first winning teams.",
    ], points: [
      { year: 1961, text: "First varsity season." },
      { year: 1968, text: "First conference title." },
      { year: 1969, text: "First district championship." },
  ]},
  { years: "1979 to 1998", title: "The first state title", text: [
      "Placeholder paragraph about the second era and the 1987 team.",
    ], points: [
      { year: 1987, text: "State champions, 22-3." },
      { year: 1988, text: "A second straight district title." },
      { year: 1992, text: "108 points in a game, still the record." },
    ], photo: { src: "/photos/placeholder-team.svg", w: 1800, h: 900, alt: "The 1986-87 team in two rows", caption: "The 1986-87 state champions" } },
  { years: "1998 to 2014", title: "A new gym, a new century", text: [
      "Placeholder paragraph about the third era.",
    ], points: [
      { year: 2002, text: "Conference and district champions." },
      { year: 2011, text: "State finalists." },
  ]},
  { years: "2014 to today", title: "The current run", text: [
      "Placeholder paragraph about the current coach and the 2019 title.",
    ], points: [
      { year: 2019, text: "State champions for the second time." },
      { year: 2026, text: "Conference and district champions." },
  ]},
];
