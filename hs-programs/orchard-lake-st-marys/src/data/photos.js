// PHOTOS. Every file in public/photos was opened at full size before it was listed here.
// Sources: the school's own pages (the team photo the school captions "2024 Basketball Team", the two gyms, one action picture) and
// Wikimedia Commons (Trey McKenney, Kalin Lucas, the Prep Building). The school publishes no
// galleries, no coach or player portraits and no team photo for 2026-27.

// Single photos, grouped by season on the Photos page. The sets are in albums.js.
export const gallery = [];

// Home page photo wall: whole photos in rows of even height.
export const wall = [
  { src: "/photos/dombrowski-fieldhouse.jpg", w: 1600, h: 462, alt: "A wide view of the fieldhouse floor with banners along the walls", caption: "Dombrowski Fieldhouse, home court since 1973" },
  { src: "/photos/rakoczy-gym-inside.jpg", w: 485, h: 360, alt: "Through a red arched doorway: a wooden gym floor, tall arched windows and a basket", caption: "Inside the Old Gym, home until 1973" },
  { src: "/photos/home-floor-action.jpg", w: 1200, h: 990, alt: "A St. Mary's player in a white uniform holds the ball away from a defender in gray and orange", caption: "An Eaglet with the ball, from the school's athletics page" },
];

// Photo BESIDE the heading of an inner page (cropped), keyed by page id.
export const heads = {
  schedule: { src: "/photos/home-floor-action.jpg", alt: "A St. Mary's player in a white uniform holds the ball away from a defender", pos: "60% 4%" },
};

// One WHOLE photo for an inner page, keyed by page id. Never cropped.
export const figures = {
  championships: { src: "/photos/2024-team.jpg", w: 1200, h: 644, alt: "Sixteen players in red Eaglets uniforms, with coaches and staff beside them, under the League Champs wall of the school gym", caption: "The League Champs wall of the gym, behind the team in a photo the school captions \"2024 Basketball Team\". The league years listed below are read from this wall" },
  history: { src: "/photos/rakoczy-gym.jpg", w: 1600, h: 461, alt: "An ivy covered red brick building with a round tower", caption: "Rakoczy Gymnasium, the Old Gym, built in the 1880s. Picture and lettering from the school's athletics site" },
};

// CREDITS. Commons pictures are listed one by one from each photo's own author, license and url.
export const creditLines = {
  school: "The team photo, the pictures of Dombrowski Fieldhouse and Rakoczy Gymnasium and the action picture are from St. Mary's Preparatory's own pages, where no photographer is named.",
  college: "",
};
// Commons photos with no place of their own for a credit. The home page feature carries its own.
export const moreCredits = [];
