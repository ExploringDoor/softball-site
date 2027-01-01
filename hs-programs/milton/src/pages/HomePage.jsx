// The home page: the first screen, the next game, this season, the titles as a ledger, the team,
// one story section, the coach, a date, the alumni and the rest.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import TitleLedger from "../home/TitleLedger";
import { NextTicket, Ticker, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, CoachBlock, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket className="field" />
      <Pair>
        <Upcoming skipNext />
        <SeasonNumbers />
      </Pair>
      <TitleLedger className="paper" />
      <RosterStrip />
      <Signature className="band" />
      <CoachBlock className="paper" />
      <OnThisDate className="field" />
      <AlumniStrip limit={5} />
      <PressList className="paper" />
      <TeamRoomLinks className="band" />
      <Ticker />
    </>
  );
}
