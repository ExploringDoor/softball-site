// Team Room: the way into the tools for players, coaches and families, plus a
// short note on how the staff edits the site. Every tool here is a sample demo.
import { site, flags } from "../data/site";
import { PageHead, Section, SampleLine, More } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function TeamRoomPage() {
  const tools = [
    ["playbook", "Team Playbook", "Players sign in with their own code to study plays, game plans and scouting."],
    ["stats", site.statsName, "How student managers keep stats at the scorer's table, and everything the coaches get from them."],
    ["alerts", "Game Alerts", "Schedule changes and final scores by text or email."],
    ["camps", "Camp Sign Ups", "Pick a session, fill in the camper, get a confirmation."],
    ["store", "Team Store", "Order windows for team gear with one order sheet for the coach."],
  ].filter(([id]) => pageOn(id));
  return (
    <>
      <PageHead id="teamroom" kicker={site.name} title="Team Room" sub="The tools the team, the staff and the families use every week." />
      <Section>
        <div className="lines">
          {tools.map(([id, title, text]) => <a className="line" href={`/${id}`} key={id}><h2 className="h2">{title}</h2><p>{text}</p></a>)}
        </div>
        <SampleLine>Each tool on this sample site is a demo. Nothing you type is sent or saved.</SampleLine>
      </Section>
      {flags.editNote && (
        <Section className="band">
          <div className="cols">
            <div>
              <h2 className="h2">Edit this site from your phone</h2>
              <p className="lede" style={{ marginTop: 14 }}>A program site only stays alive if the staff can change it without calling anyone. On a live site a coach signs in and the pages themselves become editable.</p>
            </div>
            <ol className="steps">
              <li><b>Sign in</b><span>A coach password turns on editing for that phone only.</span></li>
              <li><b>Tap what you want to change</b><span>Any headline, paragraph, score, roster row or photo. Type the new words or pick a new picture.</span></li>
              <li><b>Publish</b><span>The change is live for everyone in a few seconds. Nothing to install.</span></li>
            </ol>
          </div>
        </Section>
      )}
      <More items={[["Roster", "/roster"], ["Schedule", "/schedule"], ["Support the program", "/support"], ["Contact", "/contact"]]} />
    </>
  );
}
