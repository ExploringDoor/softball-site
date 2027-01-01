// The home page: a list of blocks. Hero.jsx and Signature.jsx belong to this program alone,
// the rest come from blocks.jsx. The numbers under CountUps and Chase are counted, not typed.
import Hero from "../home/Hero";
import Signature from "../home/Signature";
import Returning from "../home/Returning";
import { NextTicket, CountUps, Pair, Upcoming, SeasonNumbers, Chase, OnThisDate, AlumniStrip, PressList, PhotoWall, CoachBlock, RosterStrip, TeamRoomLinks } from "../home/blocks";
import { headCoach } from "../data/coaches";
import { pros } from "../data/alumni";
import { thousand } from "../data/records";
import { titleCounts, coachRecord, nextMilestone, lastName, plural } from "../lib/derive";
import { sinceFull, asOf } from "../lib/program";

export default function HomePage() {
  const total = sinceFull(), c = coachRecord(), counts = titleCounts(), on = asOf();
  const step = (n) => Math.ceil((n + 1) / 100) * 100;
  const bars = [
    { now: total.all.w, goal: step(total.all.w), label: `Wins since ${total.from}`, note: `${plural(step(total.all.w) - total.all.w, "win")} from ${step(total.all.w)}, as of ${on}. Every one is on the games page`, href: "/games" },
    c && { now: c.w, goal: nextMilestone(c.w), label: `Coach ${lastName(headCoach.name)} career wins`, note: `${plural(nextMilestone(c.w) - c.w, "win")} from ${nextMilestone(c.w)}, as of ${on}, in his fourth season`, href: "/coach" },
  ].filter(Boolean);
  const numbers = [
    ...counts.slice(0, 2).map((k) => ({ n: k.n, label: k.n === 1 ? k.one : k.plural })),
    { n: total.all.w, label: `Wins since ${total.from}, as of ${on}` },
    { n: pros.length, label: "Warriors who turned pro" },
    { n: thousand.length, label: "1,000 point scorers on record" },
  ];
  return (
    <>
      <Hero />
      <NextTicket />
      <Pair>
        <Upcoming skipNext limit={4} />
        <SeasonNumbers posts={1} />
      </Pair>
      <Signature className="paper" />
      <CoachBlock className="field" kicker={`Career wins, as of ${on}`} />
      <RosterStrip />
      <Returning />
      <Chase className="paper" title="Counting up" items={bars} />
      <OnThisDate className="band" />
      <AlumniStrip className="paper" />
      <CountUps className="field" items={numbers} />
      <PhotoWall title="Warriors after Sanford" />
      <PressList />
      <TeamRoomLinks className="paper" />
    </>
  );
}
