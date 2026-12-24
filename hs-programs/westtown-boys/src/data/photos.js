// PHOTOS. Every file was looked at before it was listed.
// Team photos are the school's own: from posts on westtown.edu (no watermark,
// no photographer credit) and from Westtown Athletics on Instagram. The team's
// own Instagram feed is game day graphics, which are not used. Alumni portraits
// are in public/photos/alumni and are credited below.

export const gallery = [
  { src: "/photos/media-day-2026-group.jpg", alt: "Seven Westtown players in white home uniforms at media day", w: 891, h: 661, season: "2026-27", pos: "50% 20%", whole: true, caption: "Media day, December 2026" },
  { src: "/photos/media-day-2026-two.jpg", alt: "Two Westtown players at media day, one dribbling", w: 471, h: 545, season: "2026-27", pos: "50% 20%", whole: true, caption: "Media day, December 2026" },
  { src: "/photos/media-day-2026-pair.jpg", alt: "Two Westtown players pose in low light at media day", w: 440, h: 555, season: "2026-27", pos: "50% 20%", whole: true, caption: "Media day, December 2026" },
  { src: "/photos/fsl-2026-champions.jpg", alt: "The 2025-26 team and coaches behind the Friends Schools League champions sign at La Salle University", w: 1600, h: 1067, season: "2025-26", pos: "50% 40%", whole: true, caption: "Friends Schools League champions, Feb. 13, 2026" },
  { src: "/photos/fsl-2026-both-teams.jpg", alt: "The Westtown boys and girls teams together with their league champion plaques at La Salle University", w: 1400, h: 933, season: "2025-26", pos: "50% 40%", whole: true, caption: "Both Westtown teams won the league on the same night, Feb. 13, 2026" },
  { src: "/photos/2024-11-free-throw-home.jpg", alt: "A Westtown player at the foul line on Coach Downey Court with the W on the wall behind him", w: 736, h: 1100, season: "2024-25", pos: "50% 20%", whole: true, caption: "Coach Downey Court, November 2024" },
  { src: "/photos/2025-01-free-throw.jpg", alt: "A Westtown player at the foul line in the home whites", w: 669, h: 1000, season: "2024-25", pos: "50% 15%", whole: true, caption: "January 2025" },
  { src: "/photos/2025-02-free-throw.jpg", alt: "A Westtown player lines up a free throw", w: 667, h: 1000, season: "2024-25", pos: "50% 15%", whole: true, caption: "February 2025" },
  { src: "/photos/champions-2022-b.jpg", alt: "The 2021-22 team, coaches and young fans with a championship plaque", w: 388, h: 191, season: "2021-22", pos: "50% 30%", whole: true, caption: "2022 champions, from the school's championships post" },
  { src: "/photos/champions-2022-a.jpg", alt: "The 2021-22 team with medals and a championship plaque", w: 375, h: 191, season: "2021-22", pos: "50% 30%", whole: true, caption: "2022 champions, from the school's championships post" },
];

// The home page photo wall is switched off: the team photos are shown whole.
export const wall = [];

// No photo is cropped behind a page heading: every team photo here is a whole
// team shot. Pages show the moose watermark instead.
export const heads = {};

// A photo shown WHOLE inside a page, under the heading.
export const figures = {
  homeTitle: { src: "/photos/fsl-2026-both-teams.jpg", alt: "The Westtown boys and girls teams together with their league champion plaques at La Salle University", w: 1400, h: 933, caption: "Feb. 13, 2026: the boys and the girls both win the Friends Schools League at La Salle" },
  lastseason: { src: "/photos/fsl-2026-champions.jpg", alt: "The 2025-26 team and coaches behind the Friends Schools League champions sign", w: 1600, h: 1067, caption: "Friends Schools League champions, La Salle University, Feb. 13, 2026" },
  "season-2021-22": { src: "/photos/champions-2022-b.jpg", alt: "The 2021-22 team, coaches and young fans with a championship plaque", w: 388, h: 191, caption: "League and state champions, 2022 (from the school's championships post)" },
};

// Championship photos for the Championships page, newest first. Each one is
// paired with a title only as far as the school's own post proves it.
export const titleShots = [
  { src: "/photos/fsl-2026-champions.jpg", alt: "The 2025-26 team and coaches behind the Friends Schools League champions sign at La Salle University", w: 1600, h: 1067,
    kicker: "2026 Friends Schools League Champions", big: "64-54", text: "over Academy of the New Church, La Salle University, Feb. 13, 2026. League title No. 11.", season: "2025-26" },
  { src: "/photos/fsl-2026-both-teams.jpg", alt: "The Westtown boys and girls teams together with their league champion plaques", w: 1400, h: 933,
    kicker: "Feb. 13, 2026", big: "2 for 2", text: "The boys and the girls won the league on the same night for only the second time in school history.", season: "2025-26" },
  { src: "/photos/champions-2022-b.jpg", alt: "The 2021-22 team, coaches and young fans with a championship plaque", w: 388, h: 191,
    kicker: "2022 League and State Champions", big: "46-41", text: "over Perkiomen School in the state final at La Salle, March 5, 2022, two weeks after a 60-52 win over Academy of the New Church for the league title. The school posted this picture with its 2022 championships story; the post does not say which of the two title nights it is from.", season: "2021-22" },
  { src: "/photos/champions-2022-a.jpg", alt: "The 2021-22 team with medals and a championship plaque", w: 375, h: 191,
    kicker: "2022", big: "29-7", text: "The 2021-22 team with medals and a plaque, from the same school post. An eighth straight league title season.", season: "2021-22" },
];

export const photoCredit = "Team photos are from Westtown School's website and from Westtown Athletics on Instagram, @westtown_athletics. The team's own Instagram is @westtown_boysbasketball.";

// Credits for alumni portraits. text is shown, url opens the source page.
export const photoCredits = [
  { text: "Mo Bamba: photo by TonyTheTiger, CC BY-SA 4.0, Wikimedia Commons (2017 McDonald's All-American Game, cropped)", url: "https://commons.wikimedia.org/wiki/File:20170329_MCDAAG_Mohamed_Bamba_watches_rebound.jpg" },
  { text: "Cam Reddish: photo by Keenan Hairston, CC BY-SA 2.0, Wikimedia Commons (cropped)", url: "https://commons.wikimedia.org/wiki/File:Cam_Reddish_photo_by_Keenan_Hairston_(cropped).jpg" },
  { text: "Georgios Papagiannis: photo by Zafer, CC BY-SA 4.0, Wikimedia Commons (cropped)", url: "https://commons.wikimedia.org/wiki/File:Georgios_Papagiannis_9_Fenerbah%C3%A7e_Basketball_20230926_(4).jpg" },
  { text: "Daniel Ochefu: photo by Rikster2, CC BY-SA 4.0, Wikimedia Commons (cropped)", url: "https://commons.wikimedia.org/wiki/File:Daniel_Ochefu.jpg" },
  { text: "Quin Berger and Franck Kepnang: official roster headshots from the University of Miami and the University of Kentucky athletics sites", url: "" },
  { text: "Players with no free or official photo on file show their initials. No picture on this site is a stand in for a real person.", url: "" },
];
