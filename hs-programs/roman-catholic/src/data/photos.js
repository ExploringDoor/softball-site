// PHOTOS: Roman Catholic. Two sources, both the program's own: the team's
// Instagram (@romanbball) and the school's website. Each file was looked at
// before it was listed. Whole team photos are marked whole and never cropped.

export const gallery = [
  { src: "/photos/team-christmas-eve-2026.jpg", alt: "The 2026-27 Cahillites and recent alumni lined up at center court of the 1890 gym on Christmas Eve", w: 720, h: 960, season: "2026-27", pos: "50% 50%", whole: true, caption: "Christmas Eve practice, 2026" },
  { src: "/photos/team-under-banners-2026.jpg", alt: "The team under the championship banners and pointed arch windows of the Roman gym", w: 720, h: 570, season: "2026-27", pos: "50% 50%", whole: true, caption: "Under the banners" },
  { src: "/photos/gym-1890.jpg", alt: "The empty 1890 gym: polished floor, pointed arch windows and purple banners listing Roman Catholic championships", w: 1500, h: 1000, season: "2026-27", pos: "40% 30%", caption: "The gym at Broad and Vine" },
  { src: "/photos/banner-1904-1926.jpg", alt: "A purple banner in the Roman gym headed Roman Catholic Championships, listing titles from 1904 to 1926", w: 400, h: 426, season: "2026-27", pos: "50% 30%", whole: true, caption: "The first banner, 1904 to 1926" },
  { src: "/photos/huddle-2025-26.jpg", alt: "Roman players and coaches gathered around a play board during a timeout", w: 1500, h: 1000, season: "2025-26", pos: "50% 10%", whole: true, caption: "Timeout" },
  { src: "/photos/layup-2025-26.jpg", alt: "A Roman player in the white home uniform goes up for a layup in front of a full crowd", w: 1500, h: 1000, season: "2025-26", pos: "58% 20%", caption: "League play, 2025-26" },
  { src: "/photos/team-alumni-2025.jpg", alt: "The 2024-25 Cahillites in practice gear with two alumni in the Roman gym", w: 1200, h: 900, season: "2024-25", pos: "50% 40%", whole: true, caption: "Alumni back in the gym, March 2025" },
  { src: "/photos/team-dinner-2025.jpg", alt: "Players and coaches standing together behind a long table at a team dinner", w: 1200, h: 814, season: "2024-25", pos: "50% 40%", whole: true, caption: "Team dinner, 2025" },
];

// Home page photo wall: two photos that crop safely (one player in full, and the empty gym).
export const wall = [
  { src: "/photos/layup-wall-2025-26.jpg", alt: "A Roman player goes up for a layup in front of a full crowd", pos: "50% 22%", caption: "Game night" },
  { src: "/photos/gym-1890.jpg", alt: "Purple championship banners above the pointed arch windows of the 1890 gym", pos: "20% 20%", caption: "Broad and Vine" },
];

// Photo behind the heading of an inner page. Only the gym photo is used: it has
// nobody in it, so nothing can be cropped badly.
export const heads = {
  championships: { src: "/photos/gym-1890.jpg", pos: "20% 22%" },
  history: { src: "/photos/gym-1890.jpg", pos: "60% 25%" },
  playoffs: { src: "/photos/gym-1890.jpg", pos: "90% 25%" },
};

export const photoCredit = "Team photos are from the team's Instagram, @romanbball, and from the school's website. College headshots are from each college's official roster page. Portraits of pros are freely licensed photos from Wikimedia Commons, credited below.";

// Championship photos for the Championships page and the home banner block.
// Only the banners qualify so far: no title team photo from the program's own
// accounts or the school's site was clean enough to use.
export const champPhotos = [
  { src: "/photos/banner-1904-1926.jpg", w: 400, h: 426, alt: "A purple banner headed Roman Catholic Championships with a line for each title from 1904 to 1926", caption: "The first banner in the gym. It starts with the 1904 basketball title and marks each line CIL, PCL or CITY." },
  { src: "/photos/gym-1890.jpg", w: 1500, h: 1000, alt: "The 1890 gym with championship banners hanging between the pointed arch windows", caption: "The banners run the length of the gym at Broad and Vine, one line for every title." },
  { src: "/photos/team-under-banners-2026.jpg", w: 720, h: 570, alt: "The 2026-27 team standing under the two newest championship banners", caption: "The 2026-27 Cahillites under the two newest banners, Christmas Eve 2026." },
];

// Credits for every Wikimedia Commons photo on the site: person, author, license, file page.
export const photoCredits = [
 {
  "person": "Jalen Duren",
  "author": "Pikraken",
  "license": "CC BY 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Jalen_Duren_Free_Throw_01252026_(cropped)_2.jpg",
  "file": "/photos/people/jalen-duren.jpg"
 },
 {
  "person": "Lamar Stevens",
  "author": "User:Zafer",
  "license": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Lamar_Stevens_11_KK_Partizan_Euroleague_20261015_(4)_(cropped).JPG",
  "file": "/photos/people/lamar-stevens.jpg"
 },
 {
  "person": "Seth Lundy",
  "author": "Tim Weight",
  "license": "CC BY-SA 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Seth_Lundy.jpg",
  "file": "/photos/people/seth-lundy.jpg"
 },
 {
  "person": "Brad Wanamaker",
  "author": "Sakhalinio",
  "license": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Brad_Wanamaker_11_-_FB_Dogus_20171219_(cropped).jpg",
  "file": "/photos/people/brad-wanamaker.jpg"
 },
 {
  "person": "Tony Carr",
  "author": "Alexander Jonesi",
  "license": "CC BY-SA 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Tony_Carr.jpg",
  "file": "/photos/people/tony-carr.jpg"
 },
 {
  "person": "Maalik Wayns",
  "author": "Cristina Ruiz (unniks.com)",
  "license": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Wayns_Penya_-_unniks.jpg",
  "file": "/photos/people/maalik-wayns.jpg"
 },
 {
  "person": "Marc Jackson",
  "author": "Marc Jackson",
  "license": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Marc_Jackson.jpg",
  "file": "/photos/people/marc-jackson.jpg"
 },
 {
  "person": "Mike Bantom",
  "author": "Bertolinephotos",
  "license": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Mike_Bantom.jpg",
  "file": "/photos/people/mike-bantom.jpg"
 },
 {
  "person": "Marvin Harrison",
  "author": "All-Pro Reels",
  "license": "CC BY-SA 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Marvin_Harrison_2022.jpg",
  "file": "/photos/people/marvin-harrison.jpg"
 }
];
