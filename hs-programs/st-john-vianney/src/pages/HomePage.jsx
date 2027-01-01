// The home page: the first screen, this season, the one story section, the people, the rest.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import {
  Ticker, CountUps, Feature, Pair, Upcoming, SeasonNumbers, StatLeaders,
  Chase, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks,
} from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair className="deep">
        <Upcoming skipNext />
        <SeasonNumbers />
      </Pair>
      <RosterStrip />
      <StatLeaders />
      <Signature />
      <Feature className="deep" />
      <CoachBlock />
      <Chase />
      <AlumniStrip className="deep" />
      <OnThisDate className="field" />
      <PhotoWall title="In the gym" />
      <Ticker />
      <CountUps />
      <PressList />
      <TeamRoomLinks className="deep" />
    </>
  );
}
