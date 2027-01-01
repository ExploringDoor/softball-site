// COACHES. Facts from research/data.json (headCoach, coaches, staff).
//
// THE COACH'S WINS. Printed by Cal-Hi Sports on February 28, 2026: "second on the state's all-time coaching wins list with
// 872 since her first season in 1993 (with one year off coaching in college)". That number, its day and its source stand in
// headCoach.printed and are the big number on the site. lib/program.js adds the wins after that day, 2025-26 from
// lastSeason.js and this season from schedule.js, and the pages say in words that it is this site's own count.
// Wins only: two sources print different losses, so no losses stand anywhere. careerBase stays null on purpose: it would
// put a total nobody prints (874 through 2025-26) in big type and start a milestone bar.

export const headCoach = {
  name: "Sue Phillips",
  title: "Head Coach",
  classOf: 1986,
  since: "1992-93",
  photo: "/photos/coaches/sue-phillips-portrait.jpg",
  photoPos: "50% 20%",
  photoNote: "",
  photoShort: "",
  wide: null,
  careerBase: null,
  printed: {
    wins: 872, through: "2026-02-27", by: "Cal-Hi Sports", on: "2026-02-28",
    url: "https://www.calhisports.com/2026/02/28/ccs-teams-wrap-up-norcal-top-seeds/",
    place: "second on the state's all time list for high school women's coaches",
  },
  homeLine: "Mitty class of 1986. Women's Basketball Hall of Fame, class of 2024, and the first women's basketball coach to win the Naismith national high school coach of the year award twice.",
  bio: [
    "Sue Phillips played volleyball, basketball and softball at Mitty, class of 1986, and was an All-Big Ten softball player at Northwestern. She has coached the Monarchs since the 1992-93 season, with one year away to coach in college.",
  ],
  // The first banner, as the Central Coast Section's history page tells it.
  asPlayer: {
    date: "1985-03-02",
    title: "The first section title, with the ball in her hands",
    text: [
      "On March 2, 1985 Mitty led Wilcox 42-40 late in the Central Coast Section final, with no section title in its history. Sue Phillips, then a junior, made two free throws with 21 seconds left, stole the ball and went the length of the court for the basket that settled it.",
      "Mitty won 46-40. She led all scorers with 13 points.",
    ],
    source: "Central Coast Section girls basketball history",
  },
  milestones: [
    { n: 600, date: "2016-01-23", text: "67-36 over Valley Christian." },
    { n: 800, date: "2024-01-04", text: "79-8 at Presentation. She was the first high school women's coach in Northern California to get there and the fourth in the state." },
  ],
  honors: [
    "Women's Basketball Hall of Fame, class of 2024",
    "Naismith national high school coach of the year, 2018 and 2024",
    "Women's Basketball Coaches Association national high school coach of the year, 2018",
    "Finalist for the Naismith national high school coach of the year award, 2026",
    "Gatorade Coaching Excellence Award, 2019",
    "Head coach, McDonald's All-American Game, 2019",
    "Student Sports Magazine national coach of the year, 1999",
    "Cal-Hi Sports state coach of the year, 1999",
    "San Jose Sports Hall of Fame, 2022",
    "Wooden Legacy Award, 2021, the first one given",
    "Central Coast Section honor coach, 2021",
    "Mitty Athletic Hall of Fame, 1998 as an athlete, 2017 as a coach",
  ],
  usa: [
    { year: "2013", text: "Gold with the U16 team, FIBA Americas Championship" },
    { year: "2014", text: "Gold with the U17 team, FIBA World Cup" },
    { year: "2021", text: "Gold with the U16 team, FIBA Americas Championship" },
    { year: "2022", text: "Gold with the U17 team, FIBA World Cup in Debrecen, Hungary" },
    { year: "2023, 2024", text: "Head coach of the USA team at the Nike Hoop Summit" },
    { year: "2013, 2014", text: "USA Basketball Developmental Coach of the Year" },
  ],
  // Titles and years only: her milestone wins and her honors have lists of their own on the page.
  timeline: [
    { date: "1986", text: "Graduates from Mitty. Her senior team went into the section playoffs 24-0." },
    { date: "1993", text: "A section title in her first season as head coach, 58-51 over Notre Dame of Salinas. It is the first of nine in a row for the program." },
    { date: "1995", text: "The first state championship in program history, 64-56 over Newbury Park." },
    { date: "1999", text: "31-0 and a second state championship." },
    { date: "2000-01", text: "A year of coaching in college. Matt Haniger, class of 1985, runs the team." },
    { date: "2003", text: "The first WCAL season ends 32-3 with league, section and NorCal titles." },
    { date: "2007 and 2008", text: "State champions two years in a row." },
    { date: "2012 and 2015", text: "The fifth and sixth state championships." },
    { date: "2026", text: "Mitty's 34th section title, her 27th as head coach." },
  ],
  photos: [
    { src: "/photos/coaches/sue-phillips.jpg", w: 1200, h: 1200, alt: "Sue Phillips sits on a basketball at center court, chin in hand, on the AM logo of the Mitty gym", caption: "On the floor at Mitty. The school used this picture in 2021" },
    { src: "/photos/coaches/sue-phillips-hall-of-fame.jpg", w: 500, h: 340, alt: "Sue Phillips speaks at a podium on a stage with flowers in front of it", caption: "At the podium in Knoxville for her induction into the Women's Basketball Hall of Fame, April 27, 2024" },
    { src: "/photos/coaches/sue-phillips-hof-graphic.jpg", w: 1024, h: 1024, alt: "School graphic with three pictures of Sue Phillips and the words Women's Basketball Hall of Fame class of 2024", caption: "The school's graphic for the Hall of Fame announcement, December 2023" },
    { src: "/photos/coaches/sue-phillips-800.jpg", w: 500, h: 500, alt: "School graphic with two pictures of Sue Phillips on the sideline and the words 800 wins", caption: "The school's graphic for win 800, January 2024" },
    { src: "/photos/coaches/sue-phillips-naismith-2026.jpg", w: 1080, h: 1080, alt: "School graphic of Sue Phillips drawing a play on a whiteboard for a player in number 13", caption: "The school's graphic when she was a finalist for the 2026 Naismith award, March 2026" },
  ],
};

export const staff = [
  { name: "Tami Monson", role: "Assistant Coach", note: "" },
  { name: "Joe Guerra", role: "Assistant Coach", note: "On the staff of the 2007 and 2008 state champions" },
  { name: "Kristin Iwanaga", role: "Assistant Coach", note: "Mitty class of 2001. A player on the 1999 state champions, then at UC Berkeley. In the school's Athletic Hall of Fame since 2013, and its assistant athletic director" },
];
export const staffNote = "Assistant coaches as MaxPreps listed them on January 1, 2027.";
export const staffPhotos = [];

// Every head coach a source names. No source prints a coach's record at Mitty except the one season below.
export const coachHistory = [
  { name: "Helen Gengras", years: "From 1984-85 or before, to 1988-89", note: "Section champions in 1985, 1987, 1988 and 1989. In the school's Hall of Honor since 2001" },
  { name: "Helen Gengras and Rob Karr", years: "1989-90 and 1990-91", note: "Section champions both years. The section's list of champions names them together" },
  { name: "Matt Haniger", years: "2000-01", w: 27, l: 3, source: "the Central Coast Section's list of champions", note: "Mitty class of 1985. Section champions in the one season in charge" },
  { name: "Sue Phillips", years: "1992-93 to 1999-00, and 2001-02 to today", note: "Six state championships, 18 NorCal titles, 27 section titles", current: true },
];
export const coachHistoryNote = "No source names a head coach before 1984-85, for 1985-86 or for 1991-92.";
