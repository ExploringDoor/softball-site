// The home page: a list of blocks. The order, the grounds and the words are yours.
// Hero.jsx and Signature.jsx belong to this program alone, the rest come from blocks.jsx.
// The kit shows every block once so you can see them all. A finished site keeps eight to
// twelve: leave out what the program has no story for, and give the page a rhythm of
// grounds. No two sites should end up with the same list. BannerWall, CountUps and Ticker
// all talk in big numbers, so never put two of them next to each other.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import {
  NextTicket, ResultStrip, Ticker, CountUps, BannerWall, TitlePhoto, Feature, Pair, Upcoming, SeasonNumbers, StatLeaders,
  Chase, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks,
} from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ResultStrip />
      <NextTicket />
      <TitlePhoto className="paper" />
      <Signature />
      <Pair>
        <Upcoming skipNext />
        <SeasonNumbers />
      </Pair>
      <BannerWall className="field" />
      <RosterStrip className="paper" />
      <StatLeaders className="paper" />
      <OnThisDate className="band" />
      <Chase />
      <CoachBlock className="field" />
      <Feature />
      <CountUps />
      <PhotoWall />
      <Ticker />
      <AlumniStrip className="paper" />
      <PressList />
      <TeamRoomLinks />
    </>
  );
}
