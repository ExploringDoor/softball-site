// The home page: the first screen, this season, the five titles, the team, one alumnus, the coach,
// the two gyms, the press. Hero.jsx, Signature.jsx and ScoringBoard.jsx belong to this program alone,
// the rest come from blocks.jsx.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import ScoringBoard from "../home/ScoringBoard";
import { Ticker, Feature, Pair, Upcoming, SeasonNumbers, OnThisDate, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair>
        <Upcoming skipNext title="After that" />
        <SeasonNumbers />
      </Pair>
      <ScoringBoard className="paper" />
      <Signature className="field" />
      <RosterStrip />
      <Feature className="paper" />
      <OnThisDate className="band" />
      <CoachBlock />
      <PhotoWall className="paper" title="Two home courts since 1909" />
      <Ticker />
      <PressList />
      <TeamRoomLinks className="paper" />
    </>
  );
}
