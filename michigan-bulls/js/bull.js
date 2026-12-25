/* The bull. Drawn front on, one half mirrored. Colors come from the club's own roundel. */
(function () {
  const half = `
  <path class="b-ear" d="M40 58C58 54 88 66 103 86 88 98 60 94 42 80Z"/>
  <path class="b-earin" d="M55 67C68 67 82 75 91 85 78 89 64 86 55 79Z"/>`;
  const face = `
  <path class="b-skull" d="M0 -8C24 -12 46 0 53 20 58 38 52 56 46 74 41 90 39 102 40 114 46 124 48 134 46 146 43 168 24 180 0 180Z"/>
  <path class="b-plane" d="M0 40C9 52 17 78 19 112L0 108Z"/>
  <path class="b-cheek" d="M53 22C57 40 51 56 46 74 41 90 39 102 40 114L30 108C31 92 36 78 42 64 47 50 51 38 53 22Z"/>
  <path class="b-muz" d="M0 108C22 106 40 116 45 132 48 156 30 178 0 178Z"/>
  <path class="b-lip" d="M0 163C14 163 28 160 38 150 34 168 18 177 0 177Z"/>
  <path class="b-nos" d="M12 137C17 124 33 123 35 136 33 147 18 150 12 137Z"/>
  <path class="b-eyew" d="M15 72C21 62 33 59 43 62 39 73 26 79 15 72Z"/>
  <circle class="b-iris" cx="29" cy="67.5" r="5"/>
  <path class="b-brow" d="M7 64C16 50 34 45 51 50L47 60C34 56 22 60 13 73Z"/>`;
  const front = `
  <path class="b-lock" d="M0 -17C10 -22 22 -20 27 -12 35 -12 41 -4 38 5 32 2 28 6 28 13 22 8 16 13 16 23 11 19 7 24 7 36 4 31 2 32 0 38Z"/>`;
  window.BULL = {
    ears: () => half + `<g transform="scale(-1 1)">${half}</g>`,
    head: () => face + `<g transform="scale(-1 1)">${face}</g>` + front + `<g transform="scale(-1 1)">${front}</g>`,
    ring: () => `<path class="b-ringb" d="M-8 147C-26 156 -24 190 0 190 24 190 26 156 8 147"/><path class="b-ring" d="M-8 147C-26 156 -24 190 0 190 24 190 26 156 8 147"/><path class="b-ringh" d="M-17 163C-17 176 -10 183 -2 185"/>`
  };
})();
