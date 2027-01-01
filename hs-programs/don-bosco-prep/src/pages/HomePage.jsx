// The home page: a list of blocks. Hero, Signature and Rafters belong to this program alone,
// the rest come from blocks.jsx. The page stands on paper; maroon fields and dark bands give
// it its rhythm.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import Rafters from "../home/Rafters";
import { NextTicket, Ticker, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket />
      <Signature className="band" />
      <Rafters />
      <Pair className="deep">
        <Upcoming skipNext />
        <SeasonNumbers />
      </Pair>
      <RosterStrip />
      <CoachBlock className="field" />
      <AlumniStrip limit={5} />
      <OnThisDate className="band" />
      <PhotoWall title="Ironmen basketball in pictures" row={420} />
      <Ticker />
      <PressList limit={4} />
      <TeamRoomLinks className="deep" />
    </>
  );
}
