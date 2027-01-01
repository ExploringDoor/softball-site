// The home page: a list of blocks. Hero.jsx, StateBanners.jsx and Signature.jsx are this program's own,
// the rest come from blocks.jsx.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import StateBanners from "../home/StateBanners";
import { headCoach } from "../data/coaches";
import { Ticker, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, RosterStrip, TeamRoomLinks } from "../home/blocks";
import { titleCounts, coachRecord, plural, lastName } from "../lib/derive";

// The slow line of titles, counted from titles.js, with the head coach's wins from the schedule.
const line = () => {
  const c = coachRecord();
  return [
    ...titleCounts().map((t) => plural(t.n, t.one, t.plural)),
    c && `${c.w.toLocaleString()} wins for Coach ${lastName(headCoach.name)}`,
    "LeBron James Arena",
  ].filter(Boolean).map((s) => s.toUpperCase());
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair>
        <Upcoming limit={5} />
        <SeasonNumbers posts={1} />
      </Pair>
      <StateBanners className="deep" />
      <RosterStrip />
      <Ticker items={line()} />
      <Signature className="field" />
      <OnThisDate className="paper" />
      <AlumniStrip className="deep" />
      <PhotoWall title="In LeBron James Arena" />
      <PressList className="band" />
      <TeamRoomLinks />
    </>
  );
}
