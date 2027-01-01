// The home page: the first screen, the two state titles, then this season, the people and the history.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { Ticker, CountUps, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Pair>
        <Upcoming title="Coming up" />
        <SeasonNumbers />
      </Pair>
      <Signature className="paper" />
      <RosterStrip className="deep" />
      <CoachBlock className="field" />
      <OnThisDate className="band" />
      <AlumniStrip className="paper" title="Wildcats at the next level" />
      <CountUps className="deep" />
      <PhotoWall className="paper" title="From the school and the district" />
      <PressList />
      <TeamRoomLinks className="field" />
    </>
  );
}
