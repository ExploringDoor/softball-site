// PHOTOS. Sets are in albums.js and the title picture is in titles.js. This file holds the home
// page wall, the pictures beside page headings and the credit lines.

export const gallery = [];

// Home page wall: four whole photos.
export const wall = [
  { src: "/photos/gym-2000-a.jpg", w: 1152, h: 864, alt: "Birkenheuer Gymnasium from the baseline, with SALESIANUM painted along the end line", caption: "Birkenheuer Gymnasium in fall 2000, home since 1957" },
  { src: "/photos/bob-carpenter-center.jpg", w: 1200, h: 675, alt: "The inside of the Bob Carpenter Center at the University of Delaware", caption: "The Bob Carpenter Center, site of the 2014 and 2023 state finals", from: "commons", author: "Michael Greiner", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", url: "https://commons.wikimedia.org/wiki/File:Bob_Carpenter_Center,_University_of_Delaware.jpg" },
  { src: "/photos/palestra-2016.jpg", w: 1200, h: 800, alt: "The inside of the Palestra in Philadelphia, empty", caption: "The Palestra: 1937, and again in 2025", from: "commons", author: "Peetlesnumber1", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", url: "https://commons.wikimedia.org/wiki/File:Palestra_2016.jpg" },
  { src: "/photos/gym-2000-b.jpg", w: 1152, h: 864, alt: "Birkenheuer Gymnasium from the stands, with Founded 1903 painted on the sideline", caption: "Founded 1903, painted along the sideline when the gym reopened in 2000" },
];

// A cropped picture beside the heading of an inner page.
export const heads = {
  schedule: { src: "/photos/gym-2000-a.jpg", alt: "Birkenheuer Gymnasium from the baseline", pos: "50% 62%" },
  nextlevel: { src: "/photos/alumni/baffone-delaware-1.jpg", alt: "Brandon Baffone Jr. dribbles for Delaware", pos: "40% 22%" },
  history: { src: "/photos/palestra-1927.jpg", alt: "The inside of the Palestra in 1927", pos: "50% 60%", from: "commons", author: "University of Pennsylvania", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Palestra1927.jpg" },
};

// One whole picture for an inner page.
export const figures = {
  championships: { src: "/photos/2014-state-champions.jpg", w: 1440, h: 758, alt: "The 2014 Salesianum team with the state championship trophy on the floor of the Bob Carpenter Center", caption: "State champions for the first time, March 8, 2014" },
};

export const creditLines = {
  school: "The 2014 state champions picture and the two gym pictures are the school's own, from its website of those years. No current team or player pictures are shown yet: they would come from the school.",
  college: "College pictures are from each player's page on his college's athletics site.",
};
export const moreCredits = [];
