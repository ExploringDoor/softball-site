// Team Room: the way into the tools for players, coaches and families, plus a
// short note on how the staff edits the site. Every tool here is a sample demo.
import { site, flags } from "../data/site";
import { PageHead, Section, Sample } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function TeamRoomPage() {
  const tools = [
    ["playbook", "Team Playbook", "Players sign in with their own code to study plays, game plans and scouting.", "Open the demo"],
    ["stats", site.statsName, "How student managers keep stats at the scorer's table, and everything the coaches get from them.", "See how it works"],
    ["alerts", "Game alerts", "Schedule changes and final scores by text or email.", "Try the sign up"],
    ["camps", "Clinic sign up", "Pick a session, fill in the player, get a confirmation.", "Try the sign up"],
    ["store", "Team store", "Order windows for team gear with one order sheet for the coach.", "Browse"],
  ].filter(([id]) => pageOn(id));
  return (
    <>
      <PageHead id="teamroom" kicker={site.name} title="Team Room" sub="The working side of a program site: the tools the team uses every week." />
      <Section>
        <div className="lines">
          {tools.map(([id, title, text, go]) => <a className="line" href={"/" + id} key={id}><div><b>{title}</b><span>{text}</span></div><em>{go}</em></a>)}
        </div>
        <p className="sample-line"><Sample /> Each tool on this sample site is a demo. Nothing you type is sent or saved.</p>
      </Section>
      {flags.editNote && (
        <Section band>
          <div className="cols">
            <div>
              <div className="kicker">For the coaching staff</div>
              <h2 className="h2" style={{ margin: "8px 0 14px" }}>Edit this site from your phone</h2>
              <p className="lede">A program site only stays alive if the staff can change it without calling anyone. On a live site a coach signs in and the pages themselves become editable.</p>
            </div>
            <ol className="steps">
              <li><b>Sign in</b><span>A coach password turns on editing for that phone only.</span></li>
              <li><b>Tap what you want to change</b><span>Any headline, paragraph, score, roster row or photo. Type the new words or pick a new picture.</span></li>
              <li><b>Publish</b><span>The change is live for everyone in a few seconds. Nothing to install.</span></li>
            </ol>
          </div>
        </Section>
      )}
    </>
  );
}
