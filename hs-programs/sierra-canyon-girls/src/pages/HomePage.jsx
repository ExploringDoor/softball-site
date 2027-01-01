// The home page: a list of blocks. Hero.jsx and Signature.jsx belong to this program alone,
// the rest come from blocks.jsx. The page is the school's cream, the fields are its navy.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { Ticker, BannerWall, TitlePhoto, Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair>
        <Upcoming limit={5} />
        <SeasonNumbers />
      </Pair>
      <Ticker />
      <RosterStrip />
      <TitlePhoto kicker="Last season" className="field" />
      <BannerWall />
      <Signature className="field" />
      <CoachBlock />
      <OnThisDate className="band" />
      <AlumniStrip />
      <PhotoWall title="From the program's pictures" className="field" />
      <PressList />
      <TeamRoomLinks className="band" />
    </>
  );
}
