// The home page: a list of blocks. Hero.jsx and Signature.jsx belong to this program alone,
// the rest come from blocks.jsx.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { Pair, Upcoming, SeasonNumbers, BannerWall, RosterStrip, AlumniStrip, CoachBlock, Feature, OnThisDate, PhotoWall, PressList, CountUps, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pair>
        <Upcoming limit={5} skipNext />
        <SeasonNumbers />
      </Pair>
      <Signature className="field" />
      <BannerWall title="Three state championships" kicker="Ten state finals" />
      <RosterStrip className="band" />
      <AlumniStrip title="Sals at the next level" />
      <CoachBlock className="field" />
      <Feature />
      <OnThisDate className="band" />
      <PhotoWall title="Where the Sals play" />
      <PressList />
      <CountUps className="band" />
      <TeamRoomLinks className="field" />
    </>
  );
}
