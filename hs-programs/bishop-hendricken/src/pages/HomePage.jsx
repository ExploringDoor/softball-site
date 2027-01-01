// The home page: a list of blocks in this program's own order.
// First screen: the name on Bottle Green, 21 state championships, the last result and the next
// game as lines of type. Then the banners, the season, the coaching tree and the people.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { Rafters, Coach, Milestones } from "../home/own-blocks";
import { NextTicket, ResultStrip, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PhotoWall, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ResultStrip />
      <NextTicket />
      <Rafters className="deep" />
      <Pair>
        <Upcoming skipNext limit={5} />
        <SeasonNumbers />
      </Pair>
      <Signature className="field" />
      <RosterStrip title="2026-27 Hawks" />
      <OnThisDate className="band" />
      <Milestones />
      <Coach className="paper-warm" />
      <AlumniStrip title="Hawks at the next level" />
      <PhotoWall title="Where Hawks have gone" className="deep" />
      <TeamRoomLinks />
    </>
  );
}
