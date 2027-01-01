// The home page: the first screen, then the next game, the boards, this season, and the people.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import {
  NextTicket, BannerWall, Feature, Pair, Upcoming, SeasonNumbers, StatLeaders,
  OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks,
} from "../home/blocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextTicket />
      <Pair>
        <Upcoming skipNext limit={5} />
        <SeasonNumbers />
      </Pair>
      <BannerWall className="field" kicker="The boards in the Barn" title="Every title year, as the school lists them" />
      <Signature />
      <StatLeaders title="Leaders through five games" />
      <RosterStrip className="deep" />
      <Feature />
      <OnThisDate className="band" />
      <CoachBlock />
      <PhotoWall className="deep" title="Marauders in pictures" />
      <AlumniStrip />
      <PressList className="field" />
      <TeamRoomLinks />
    </>
  );
}
