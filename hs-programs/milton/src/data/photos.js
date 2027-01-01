// PHOTOS. Written by _work/build_data.py from the files that are in public/photos.
// The only pictures the site may use so far: the athletic department's logo, the school building
// and three alumni from Wikimedia Commons. No team, coach, title or gym photo could be taken
// from a source the rules allow (see research/REPORT.md, section 12).
export const gallery = [];

// Home page photo wall: none. Three pictures of alumni overseas are not "this is Eagles basketball".
export const wall = [];

// Cropped photo beside a page heading: none.
export const heads = {};

// One whole photo for an inner page, keyed by page id.
export const figures = {
  "history": {
    "src": "/photos/milton-high-school.jpg",
    "w": 1400,
    "h": 653,
    "alt": "The front of Milton High School, a brick building with white columns behind a wide lawn",
    "caption": "Milton High School, July 2013",
    "pos": "50% 40%",
    "from": "commons",
    "author": "Thomson200",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://commons.wikimedia.org/wiki/File:Milton_High_School_(Milton_GA).JPG"
  }
};

export const creditLines = {
  school: "The M logo is the Milton High School athletic department's own mark, as shown on the school athletics site.",
  college: "",
};
export const moreCredits = [];
