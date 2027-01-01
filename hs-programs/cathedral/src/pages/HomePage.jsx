// The home page: the first screen, this season, the team, one story section, the banners,
// the coach, the alumni and the rest.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import {
  NextTicket, Ticker, BannerWall, Pair, Upcoming, SeasonNumbers, StatLeaders,
  Chase, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks,
} from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket className="field" />
      <Pair>
        <Upcoming skipNext />
        <SeasonNumbers />
      </Pair>
      <RosterStrip className="paper tinted" />
      <StatLeaders className="band" />
      <BannerWall title="48 championship banners" kicker="Three state titles, 20 City titles" />
      <Signature className="field" />
      <CoachBlock />
      <Chase className="paper tinted" />
      <OnThisDate className="band" />
      <AlumniStrip />
      <PhotoWall className="paper tinted" title="Cathedral basketball in pictures" />
      <PressList />
      <TeamRoomLinks className="band" />
      <Ticker />
    </>
  );
}
