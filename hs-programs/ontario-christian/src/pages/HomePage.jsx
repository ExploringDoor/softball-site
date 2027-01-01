// The home page: a list of blocks. Hero.jsx and Signature.jsx belong to this program alone,
// the rest come from blocks.jsx.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { Pair, Upcoming, SeasonNumbers, StatLeaders, Chase, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, BannerWall, TeamRoomLinks } from "../home/blocks";
import { milestones } from "../lib/milestones";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Chase title="In reach this season" className="paper" items={milestones()} />
      <Pair>
        <Upcoming limit={4} />
        <SeasonNumbers />
      </Pair>
      <RosterStrip className="paper" />
      <StatLeaders />
      <Signature className="field" />
      <BannerWall title="Titles by level" />
      <CoachBlock className="paper" />
      <OnThisDate className="band" />
      <PhotoWall title="From the Knights Center" />
      <AlumniStrip className="paper" />
      <PressList />
      <TeamRoomLinks className="field" />
    </>
  );
}
