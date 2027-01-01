// PHOTO SETS: pictures that belong together. Every file was opened at full size before it was listed.
// The school publishes no game galleries, so the sets are its one team photo, the two gyms and the one alumnus
// with pictures on Wikimedia Commons.
const TONY = { from: "commons", author: "TonyTheTiger", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };

export const sets = [
  {
    // Not tied to one season: the school captions it "2024 Basketball Team" and prints nothing more. The jersey
    // numbers fit both the 2023-24 and the 2024-25 rosters in part, so the site claims no more than the caption.
    id: "team-photo", title: "Under the League Champs wall", season: "",
    sub: "The team photo on the school's athletics site, with the school's own caption",
    photos: [
      { src: "/photos/2024-team.jpg", w: 1200, h: 644, alt: "Sixteen players in red Eaglets uniforms, with coaches and staff beside them, under the League Champs wall of the school gym", caption: "The school's caption: 2024 Basketball Team. Behind the team, the League Champs wall of the gym" },
    ],
  },
  {
    id: "fieldhouse", title: "Dombrowski Fieldhouse", season: "",
    sub: "Home court since February 27, 1973. Pictures from the school's own pages",
    photos: [
      { src: "/photos/dombrowski-fieldhouse.jpg", w: 1600, h: 462, alt: "A wide view of the fieldhouse floor with banners along the walls", caption: "Dombrowski Fieldhouse: 1,000 seats, banners on every wall. Picture and lettering from the school's athletics site" },
      { src: "/photos/home-floor-action.jpg", w: 1200, h: 990, alt: "A St. Mary's player in a white uniform holds the ball away from a defender in gray and orange", caption: "An Eaglet with the ball. From the school's athletics page, which gives no date or name", pos: "60% 30%" },
    ],
  },
  {
    id: "old-gym", title: "Rakoczy Gymnasium, the Old Gym", season: "",
    sub: "Built in the 1880s for the cadets of the Michigan Military Academy. Home of Eaglet basketball until 1973",
    photos: [
      { src: "/photos/rakoczy-gym.jpg", w: 1600, h: 461, alt: "An ivy covered red brick building with a round tower", caption: "Rakoczy Gymnasium, named in 1996 for Rev. John J. Rakoczy, Prep '44. Picture and lettering from the school's athletics site" },
      { src: "/photos/rakoczy-gym-inside.jpg", w: 485, h: 360, alt: "Through a red arched doorway: a wooden gym floor, tall arched windows and a basket", caption: "Inside the Old Gym. Photo from the school's athletics site" },
    ],
  },
  {
    id: "mckenney-michigan", title: "Trey McKenney at Michigan", season: "",
    sub: "At Northwestern, February 11, 2026. Photos by TonyTheTiger on Wikimedia Commons, CC0",
    photos: [
      { src: "/photos/alumni/trey-mckenney-michigan-2.jpg", w: 900, h: 1200, alt: "Trey McKenney, in Michigan's navy uniform, dribbles low along the sideline", caption: "Trey McKenney (St. Mary's 2025) for Michigan at Northwestern, Feb. 11, 2026", who: ["Trey McKenney"], pos: "50% 15%", ...TONY, url: "https://commons.wikimedia.org/wiki/File:20260211_Trey_McKenney_02.jpg" },
      { src: "/photos/alumni/trey-mckenney-michigan-4.jpg", w: 900, h: 1200, alt: "Trey McKenney pushes the ball up the floor", caption: "Trey McKenney for Michigan at Northwestern, Feb. 11, 2026", who: ["Trey McKenney"], pos: "50% 15%", ...TONY, url: "https://commons.wikimedia.org/wiki/File:20260211_Trey_McKenney_04.jpg" },
      { src: "/photos/alumni/trey-mckenney-michigan-6.jpg", w: 763, h: 1000, alt: "Trey McKenney holds the ball in both hands and looks at the basket", caption: "Trey McKenney for Michigan at Northwestern, Feb. 11, 2026", who: ["Trey McKenney"], pos: "50% 12%", ...TONY, url: "https://commons.wikimedia.org/wiki/File:20260211_Trey_McKenney_06.jpg" },
    ],
  },
];
