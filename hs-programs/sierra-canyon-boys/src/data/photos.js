// PHOTOS. Every file came through tools/photos.py and was looked at full size. The school's own pictures,
// official college roster headshots and free licensed Wikimedia Commons pictures only.
const TEAM = { src: "/photos/2026-27-team.jpg", w: 1600, h: 1067, alt: "The 2026-27 Sierra Canyon boys basketball team and staff in two rows at center court, under the championship banners in the gym.", caption: "The 2026-27 Trailblazers in the gym, under the 2019, 2020 and 2026 CIF Champions banners", pos: "50% 45%" };

export const gallery = [
  { ...TEAM, season: "2026-27" },
];

// The home page photo wall needs a mix of pictures. With two team pictures it stays off.
export const wall = [];

export const heads = {};

export const figures = {
  roster: { ...TEAM, caption: "The 2026-27 varsity and staff. Photo from the school's team page" },
};

export const creditLines = {
  school: "Team and championship photos are Sierra Canyon School's own, from its team page and its news posts.",
  college: "College headshots are official 2026-27 roster photos from each college's athletics site.",
};
export const moreCredits = [];
