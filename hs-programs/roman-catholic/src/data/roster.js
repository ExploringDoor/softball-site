// VARSITY ROSTER for 2026-27.
// The school has not published a 2026-27 roster and the MaxPreps roster page
// still shows last season's team. These seven players are the ones named in
// game coverage this season (City of Basketball Love, Dec. 8, 2026). No number,
// position or height is shown because none has been published for this season.
// Each player has his own page at /player/<slug>.
//   box: points printed in published box scores, one row per game (real numbers only)
//   note: one or two true lines about the player, each from a source in research/REPORT.md

const CE = { date: "2026-12-08", opp: "Conwell-Egan", site: "A", us: 64, them: 56, tag: "Catholic League" };

export const roster = [
  { slug: "tre-scipio", num: "", name: "Tre Scipio", pos: "", ht: "", cls: "Sr.", box: [{ ...CE, pts: 21 }],
    note: ["Scored 21 points in the league opener at Conwell-Egan, with two threes in a first quarter that ended 19-9.", "A senior in his first varsity season after playing on the junior varsity last year."] },
  { slug: "brad-wanamaker-iii", num: "", name: "Brad Wanamaker III", pos: "", ht: "", cls: "Jr.", box: [{ ...CE, pts: 8 }],
    note: ["The son of head coach Brad Wanamaker, class of 2007, and the one returning player with significant varsity minutes.", "A sophomore guard on the 2025-26 varsity."] },
  { slug: "aiden-dominick", num: "", name: "Aiden Dominick", pos: "", ht: "", cls: "", box: [{ ...CE, pts: 12 }],
    note: ["Scored 12 points at Conwell-Egan and helped handle the ball late to close out the win."] },
  { slug: "izaiah-rawlings", num: "", name: "Izaiah Rawlings", pos: "", ht: "", cls: "", box: [{ ...CE, pts: 10 }],
    note: ["Scored 10 points in the league opener at Conwell-Egan."] },
  { slug: "chris-cook", num: "", name: "Chris Cook", pos: "", ht: "", cls: "Sr.", box: [{ ...CE, pts: 8 }],
    note: ["Scored eight points at Conwell-Egan, including a key layup in the fourth quarter.", "On the 2025-26 varsity roster as a junior."] },
  { slug: "shayne-jackson", num: "", name: "Shayne Jackson", pos: "", ht: "", cls: "So.", box: [],
    note: ["On the 2025-26 varsity as a freshman. Missed the league opener at Conwell-Egan.", "The son of Marc Jackson, class of 1993, and the younger brother of Shareef and Sammy Jackson, who are both playing Division I basketball."] },
  { slug: "sabir-lynn", num: "", name: "Sabir Lynn", pos: "", ht: "", cls: "Sr.", box: [],
    note: ["A transfer from Chichester who was on the 2025-26 roster as a junior. Did not play in the league opener at Conwell-Egan."] },
];

// Where the box score numbers come from, shown under every stats table.
export const statsSource = { label: "City of Basketball Love box score", through: "2026-12-08", url: "https://www.cityofbasketballlove.com/news_article/show/1371461" };

export const rosterSource = "Seven players named in game coverage so far this season. Class years follow from last season's published roster. The full 2026-27 roster, with numbers, positions and heights, posts here as soon as the program publishes it.";
