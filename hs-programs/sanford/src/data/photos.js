// PHOTOS. The school keeps its own pictures on a host that does not allow automated reading, and the best
// of them carry a professional photographer's name, so no picture of a Sanford team or game is here until
// the school says yes. What is here: pictures of Sanford players after Sanford, each from that player's own
// official college roster page. The sets are in albums.js, the faces in alumni.js.
export const gallery = [];

// Home page photo wall.
export const wall = [
  { src: "/photos/khallid-hart-marist-drive.jpg", w: 1200, h: 800, alt: "Khallid Hart of Marist dribbles past a Manhattan defender", caption: "Head coach Khallid Hart, class of 2012, as a Marist guard, 2013 to 2017" },
  { src: "/photos/trevor-cooney-syracuse-shot.jpg", w: 700, h: 434, alt: "Trevor Cooney of Syracuse shoots a jump shot", caption: "Trevor Cooney, class of 2011, at Syracuse" },
  { src: "/photos/eric-ayala-maryland-1.jpg", w: 1200, h: 675, alt: "Eric Ayala of Maryland brings the ball up the floor", caption: "Eric Ayala at Maryland" },
  { src: "/photos/sean-forrest-kings-1.jpg", w: 1200, h: 675, alt: "Sean Forrest of King's College dribbles between two Wilkes players", caption: "Sean Forrest, class of 2023, at King's College" },
];

// Photo beside the heading of an inner page (cropped). The coach page has none: every picture of Coach Hart shows
// him as a college player, so the page opens with his name and the pictures stand lower down under "Khallid Hart at Marist".
export const heads = {
  nextlevel: { src: "/photos/eric-ayala-maryland-1.jpg", alt: "Eric Ayala of Maryland brings the ball up the floor", pos: "40% 18%" },
  alumni: { src: "/photos/trevor-cooney-syracuse-shot.jpg", alt: "Trevor Cooney of Syracuse shoots a jump shot", pos: "50% 18%" },
};

export const figures = {};

export const creditLines = {
  school: "The pine tree is Sanford School's own mark, taken from the site of its student newspaper. Pictures of Sanford teams and games will come from the school once it approves them.",
  college: "College pictures are from each player's official roster page at his college: Marist, Syracuse, Maryland, Villanova, Delaware, St. John's, Florida Gulf Coast, Delaware State, King's College, Northwestern State and Winthrop.",
};
export const moreCredits = [];
