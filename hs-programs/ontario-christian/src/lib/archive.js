// The two big lists (every printed game, every printed roster line) are not part of the
// first download. A page that needs one asks for it here, once, and every later page
// gets the same copy straight away.
import { useEffect, useState } from "react";

let games = null, people = null;
const loadGames = () => import("../data/archive/games.js").then((m) => (games = m.archive));
const loadPeople = () => import("../data/archive/rosters.js").then((m) => (people = m.people));

// null while it loads, then { "2019-20": [game, ...] }. need: false skips the download.
export function useGames(need = true) {
  const [a, setA] = useState(games);
  useEffect(() => { let on = true; if (need && !a) loadGames().then((x) => on && setA(x)); return () => { on = false; }; }, [need, a]);
  return a;
}
// null while it loads, then { "2019-20": [player, ...] }.
export function usePeople() {
  const [a, setA] = useState(people);
  useEffect(() => { let on = true; if (!a) loadPeople().then((x) => on && setA(x)); return () => { on = false; }; }, [a]);
  return a;
}
