/* Which image files exist in img/. Nothing is switched on until the files are really there,
   so the site never requests a missing picture. Paths are relative to the site root. */
window.BDC_MEDIA = {
  logo: 'img/logo.png',   /* the club's logo, transparent, with a thin white edge so it reads on black */
  logoW: 720, logoH: 462,
  badge30: null,       /* e.g. 'img/badge30.png' */
  hero: { src: 'img/photos/trophy-kids.webp', w: 1158, h: 868, alt: 'Eight BullDawgs girls in uniform with a trophy' },
  flyers: {},          /* tournament id -> { src, w, h } */
  series: [],          /* season schedule graphics: { src, w, h, alt } */
  teams: {},           /* team id -> { src, w, h, alt, pos } team photos only */
  coaches: {},         /* coach id -> { src, w, h, pos } */
  gallery: [           /* { src, w, h, alt, cap } */
    { src: 'img/photos/trophy-kids.webp', w: 1158, h: 868, alt: 'Eight BullDawgs girls in uniform with a trophy', cap: 'With the hardware' },
    { src: 'img/photos/girls-team.webp', w: 851, h: 796, alt: 'Eleven BullDawgs girls in white uniforms', cap: 'BullDawgs girls' }
  ]
};
