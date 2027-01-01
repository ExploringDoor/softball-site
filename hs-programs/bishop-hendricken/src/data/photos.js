// PHOTOS. Few pictures of this program can be used: the school's own site answers scripts with a
// bot check, so its galleries were never opened. What is here: free licensed Wikimedia Commons
// pictures (one from the 2005 state final, the rest of alumni as pros and coaches), official college
// roster headshots, and the head coach's portrait from his own camp site. Every file is described
// once in pictures.js, and research/photos-saved.json lists each one with its source.
import { pics } from "./pictures.js";

export const gallery = [];

// Home page photo wall.
export const wall = [pics.mazzullaBench, pics.baronZvezda4, pics.ledo3, pics.ryanCenter];

// Photo beside the heading of an inner page, by page id.
export const heads = {};

// One whole photo for an inner page, by page id.
export const figures = {
  championships: pics.ryanCenter,
  nextlevel: pics.mazzullaHuddle,
};

export const creditLines = {
  school: "The athletics mark and the head coach's portrait are shown as they appear on Coach Gomes' camp site, besthoopspremierbasketball.com.",
  college: "College headshots are official roster photos from each college's athletics site.",
};
export const moreCredits = [];
