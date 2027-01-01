// PHOTOS. Files are in public/photos, each saved through tools/photos.py and opened at full size.
// The school site has no basketball gallery and no picture of the 2026-27 team: what exists is the
// pictures on its news posts. Left out on purpose: the 2022 title pictures (no credit on the post, and
// nothing shows the school took them), the 2023 and 2024 title pictures (the posts credit the Courier
// Journal), the 2025 title picture and the 800th win picture (small children in them), and the signing
// day pictures (no caption says who is who).

const GYM = { src: "/photos/2026-signing-day-gym.jpg", w: 1200, h: 900, alt: "The Sacred Heart gym with state championship banners on the walls, set up with tables and balloons for signing day", caption: "The Sacred Heart gym and its banners on fall signing day, November 2026. Tootie Jordan signed with West Georgia that week." };

export const gallery = [
  { ...GYM, season: "2026-27", pos: "50% 40%" },
  { src: "/photos/coach-2021-national-award.jpg", w: 750, h: 307, season: "2020-21", alt: "School graphic: Donna Bender Moir, SHA 1979, 2019-20 National Girls Basketball Coach of the Year", caption: "The school's graphic for the national coach of the year award, January 2021." },
];

// Home page photo wall: whole photos in rows of even height.
export const wall = [
  { src: "/photos/johnson-2022-portrait.jpg", w: 960, h: 1200, alt: "ZaKiyah Johnson in her No. 11 Valkyrie jersey with a ball at the Sacred Heart stone sign", caption: "ZaKiyah Johnson, class of 2025, as a freshman" },
  { src: "/photos/berger-2022-indiana.jpg", w: 855, h: 1200, alt: "Grace Berger dribbles upcourt in her white Indiana No. 34 uniform", caption: "Grace Berger, class of 2018, at Indiana" },
  GYM,
];

// No cropped photo beside any page heading: the few real photos are shown whole.
export const heads = {};

// One whole photo for an inner page.
export const figures = {
  history: GYM,
};

export const creditLines = {
  school: "The school's own graphics, the gym picture and the portrait of ZaKiyah Johnson are from news posts on the Sacred Heart Academy site. None of those posts prints a photo credit.",
  college: "",
};
// Commons pictures used outside a gallery: the face of Grace Berger beside her name.
export const moreCredits = [];
