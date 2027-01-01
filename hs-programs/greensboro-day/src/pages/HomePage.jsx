// The home page: a list of blocks. Hero.jsx, Signature.jsx and Own.jsx belong to this program alone,
// the rest come from blocks.jsx.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import { StateBanners, InvitationalBlock } from "../home/Own";
import { Pair, Upcoming, SeasonNumbers, OnThisDate, AlumniStrip, PressList, PhotoWall, RosterStrip, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Signature />
      <Pair className="deep">
        <Upcoming limit={5} />
        <SeasonNumbers />
      </Pair>
      <StateBanners className="field" />
      <RosterStrip />
      <InvitationalBlock className="deep" />
      <OnThisDate className="band" />
      <PhotoWall title="Bengals after Greensboro Day" />
      <Pair className="deep">
        <AlumniStrip limit={5} />
        <PressList limit={5} />
      </Pair>
      <TeamRoomLinks className="field" />
    </>
  );
}
