// PHOTOS. The school's own pictures and Wikimedia Commons only. See research/photos-saved.json for where each came from.
// Pictures that carry an outside photographer's name inside the file were left out.

// Single photos, grouped by season on the Photos page.
export const gallery = [
  { src: "/photos/2022-armstrong-dunk.jpg", w: 1200, h: 800, season: "2021-22", alt: "A Prep player in white hangs at the rim on a dunk with the whole gym watching", caption: "Mark Armstrong (2) dunks against Hudson Catholic in the county final, February 26, 2022, the night he became the career scoring leader", who: ["Mark Armstrong"], pos: "45% 25%" },
  { src: "/photos/2020-action.jpg", w: 1400, h: 933, season: "2019-20", alt: "Players in white lean in around a coach who kneels in the middle of a timeout huddle", caption: "A timeout in January 2020. Mark Armstrong (2) stands at right as a sophomore, with Mike Farrell (10) and Gavin O'Farrell (34)", who: ["Mark Armstrong", "Mike Farrell", "Gavin O'Farrell"], pos: "50% 30%" },
  { src: "/photos/2019-team.jpg", w: 750, h: 399, season: "2018-19", alt: "A game in the Barn with the maroon title boards along the wall behind the basket", caption: "A home game in the Barn in 2018-19, with the title boards on the far wall" },
  { src: "/photos/2016-action.jpg", w: 1200, h: 749, alt: "Teammates in maroon warm ups slap hands with a starter in white number 4", caption: "Introductions at the Barn. The school ran this picture at the top of its basketball page in 2018", pos: "50% 30%" },
  { src: "/photos/marauder-country.jpg", w: 1600, h: 255, alt: "A long maroon banner on the gym wall reads Welcome to Marauder Country", caption: "Welcome to Marauder Country: the wall of the Barn" },
  { src: "/photos/barn-pano.jpg", w: 600, h: 316, alt: "A wide view across the floor of Memorial Gymnasium with maroon walls", caption: "Memorial Gymnasium, the Barn" },
  { src: "/photos/grand-street.jpg", w: 1200, h: 900, alt: "The school building at the corner of Grand and Warren Streets on a clear day", caption: "The school at Grand and Warren Streets, 2011", from: "commons", author: "Hudconja", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", url: "https://commons.wikimedia.org/wiki/File:St_Peters_Prep-Grand_Street,_JC.jpg" },
];

// Home page photo wall: whole photos in rows of even height.
export const wall = [
  { src: "/photos/2022-armstrong-dunk.jpg", w: 1200, h: 800, alt: "A Prep player in white hangs at the rim on a dunk with the whole gym watching", caption: "Mark Armstrong, February 26, 2022", who: ["Mark Armstrong"] },
  { src: "/photos/2024-county-champs.jpg", w: 720, h: 480, alt: "Players and coaches crowd around the county trophy on the floor after the 2024 final", caption: "County champions, 2024" },
  { src: "/photos/2024-action-2.jpg", w: 1400, h: 934, alt: "A Prep guard in white drives past a defender", caption: "Richie Rosa, 2023-24", who: ["Richie Rosa"] },
  { src: "/photos/2020-action.jpg", w: 1400, h: 933, alt: "Players in white lean in around a coach who kneels in the middle of a timeout huddle", caption: "Timeout, January 2020" },
];

// Photo BESIDE the heading of an inner page (cropped).
export const heads = {
  schedule: { src: "/photos/2024-action-2.jpg", alt: "A Prep guard in white drives past a defender", pos: "50% 30%" },
  records: { src: "/photos/2022-armstrong-dunk.jpg", alt: "A Prep player in white hangs at the rim on a dunk", pos: "45% 20%" },
  history: { src: "/photos/2019-team.jpg", alt: "A game in the Barn with the title boards along the wall", pos: "50% 40%" },
  thousand: { src: "/photos/2024-action-4.jpg", alt: "A Prep player in black rises to the rim in front of packed bleachers", pos: "45% 30%" },
  nextlevel: { src: "/photos/2024-sectional-final.jpg", alt: "A Prep guard brings the ball up the floor", pos: "10% 30%" },
};

// One WHOLE photo for an inner page.
export const figures = {
  championships: { src: "/photos/2024-county-champs.jpg", w: 720, h: 480, alt: "Players and coaches crowd around the county trophy on the floor after the 2024 final", caption: "Hudson County champions, February 17, 2024" },
};

// CREDITS.
export const creditLines = {
  college: "",
  school: "Team, game and gym pictures are from Saint Peter's Prep's own website and its earlier versions. They are shown here as a sample and belong to the school.",
};

// The Commons faces on the alumni pages carry their own credit from alumni.js.
export const moreCredits = [];
