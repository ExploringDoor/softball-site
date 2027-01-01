// The home page: the first screen, then this season, the titles, the team, the coach and
// the program's story, with the grounds taking turns.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import CoachMark from "../home/CoachMark";
import {
  NextTicket, BannerWall, Feature, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks,
} from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket className="field" />
      <SeasonNumbers />
      <BannerWall className="deep" kicker="Three in a row" />
      <RosterStrip />
      <CoachBlock className="field" />
      <CoachMark />
      <Signature className="paper" brief />
      <Feature className="deep" />
      <OnThisDate />
      <AlumniStrip title="Rams at the next level" />
      <PhotoWall />
      <PressList />
      <TeamRoomLinks className="field" />
    </>
  );
}
