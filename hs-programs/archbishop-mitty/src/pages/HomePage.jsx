// The home page. Hero, CoachHome, Signature, HomeFloor and MonarchsNow belong to this program alone, the rest come from blocks.jsx.
import Hero from "../home/Hero";
import CoachHome from "../home/CoachHome";
import Signature from "../home/Signature";
import HomeFloor from "../home/HomeFloor";
import MonarchsNow from "../home/MonarchsNow";
import { stateFinalsLine } from "../data/titles";
import { NextTicket, Pair, Upcoming, SeasonNumbers, RosterStrip, BannerWall, OnThisDate, PhotoWall, PressList, TeamRoomLinks } from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket />
      <CoachHome className="band" />
      <Pair>
        <Upcoming skipNext />
        <SeasonNumbers />
      </Pair>
      <BannerWall className="deep" note={stateFinalsLine} />
      <RosterStrip />
      <HomeFloor className="deep" />
      <OnThisDate className="" />
      <Signature className="field" />
      <Pair>
        <MonarchsNow />
        <PressList limit={4} />
      </Pair>
      <PhotoWall title="Title nights and team days" className="deep" />
      <TeamRoomLinks />
    </>
  );
}
