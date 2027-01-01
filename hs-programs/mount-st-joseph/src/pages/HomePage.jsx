// The home page: a list of blocks. Hero.jsx, Signature.jsx and LeagueBlock.jsx belong to this program alone,
// the rest come from blocks.jsx.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import LeagueBlock from "../home/LeagueBlock";
import { Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, RosterStrip, BannerWall, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair>
        <Upcoming limit={5} />
        <SeasonNumbers />
      </Pair>
      <Signature className="deep" />
      <RosterStrip />
      <BannerWall className="field" />
      <LeagueBlock />
      <OnThisDate className="band" />
      <Pair>
        <AlumniStrip limit={5} />
        <PressList limit={5} />
      </Pair>
      <PhotoWall title="Gaels after the Mount" className="deep" />
      <TeamRoomLinks className="field" />
    </>
  );
}
