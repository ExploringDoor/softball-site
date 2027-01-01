// The home page: a list of blocks. Hero.jsx and Signature.jsx belong to this program alone, the rest
// come from blocks.jsx. The grounds alternate between the light page and the school navy.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { Ticker, BannerWall, Pair, Upcoming, SeasonNumbers, StatLeaders, OnThisDate, AlumniStrip, PressList, PhotoWall, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair>
        <Upcoming limit={5} />
        <SeasonNumbers posts={1} />
      </Pair>
      <BannerWall className="field" />
      <Signature className="paper" />
      <RosterStrip className="band" />
      <StatLeaders className="paper" />
      <OnThisDate className="field" />
      <Pair>
        <AlumniStrip limit={4} />
        <PressList limit={4} />
      </Pair>
      <PhotoWall title="Valkyries on and off the floor" className="deep" />
      <Ticker />
      <TeamRoomLinks />
    </>
  );
}
