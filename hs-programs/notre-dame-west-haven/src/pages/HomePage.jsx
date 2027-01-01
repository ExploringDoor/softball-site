// The home page: the blocks this program has a story for, in its own order.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import {
  NextTicket, Ticker, BannerWall, TitlePhoto, Feature, Pair, Upcoming, SeasonNumbers,
  OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks,
} from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket className="field" />
      <Pair>
        <Upcoming skipNext />
        <SeasonNumbers posts={1} />
      </Pair>
      <BannerWall className="paper" title="The banners" />
      <TitlePhoto year={2025} level="state" />
      <Signature className="paper" />
      <RosterStrip className="field" />
      <CoachBlock />
      <Feature className="paper" />
      <OnThisDate className="band" />
      <AlumniStrip />
      <Ticker />
      <PhotoWall title="Green Knights basketball in pictures" />
      <PressList className="paper" />
      <TeamRoomLinks />
    </>
  );
}
