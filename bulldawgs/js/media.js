/* Which image files exist in img/. Nothing is switched on until the files are really there,
   so the site never requests a missing picture. Paths are relative to the site root. */
window.BDC_MEDIA = {
  logo: null,          /* e.g. 'img/logo.png' (transparent) */
  logoW: 243, logoH: 288,
  badge30: null,       /* e.g. 'img/badge30.png' */
  hero: { src: 'img/photos/sample-game.webp', w: 1400, h: 933, alt: 'Sample photo: girls game in sky blue', pos: '60% 40%' },          /* e.g. { src: 'img/photos/hero.webp', w: 1600, h: 1067, alt: '...', pos: '50% 30%' } */
  flyers: {},          /* tournament id -> { src, w, h } */
  series: [],          /* season schedule graphics: { src, w, h, alt } */
  teams: {},           /* team id -> { src, w, h, alt, pos } team photos only */
  coaches: {},         /* coach id -> { src, w, h, pos } */
  gallery: [
    { src: 'img/photos/sample-game.webp', w: 1400, h: 933, alt: 'Sample photo: high school girls game', cap: 'Sample photo. High school girls game.' },
    { src: 'img/photos/sample-tournament.webp', w: 1400, h: 933, alt: 'Sample photo: boys tournament game', cap: 'Sample photo. Tournament Series weekend.' },
    { src: 'img/photos/sample-team.webp', w: 1400, h: 933, alt: 'Sample photo: team picture', cap: 'Sample photo. Team picture day.' },
    { src: 'img/photos/sample-drill.webp', w: 1400, h: 933, alt: 'Sample photo: youngest group at practice', cap: 'Sample photo. K to 3rd practice.' }
  ]          /* { src, w, h, alt, cap } */
};
