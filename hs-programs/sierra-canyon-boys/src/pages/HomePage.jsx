// The home page: the first screen, the next game, this season, the five state finals, the head coach,
// the team, the banners, a date, the alumni and the press.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import CoachCount from "../home/CoachCount";
import RunLine from "../home/RunLine";
import { NextTicket, Ticker, BannerWall, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket />
      <Pair className="paper">
        <Upcoming skipNext limit={5} />
        <SeasonNumbers />
      </Pair>
      <RunLine />
      <Signature className="field" />
      <CoachCount />
      <RosterStrip className="paper" />
      <BannerWall className="band" title="Every banner" />
      <OnThisDate className="deep" />
      <Pair className="paper">
        <AlumniStrip limit={5} />
        <PressList limit={5} />
      </Pair>
      <Ticker />
      <TeamRoomLinks className="field" />
    </>
  );
}
