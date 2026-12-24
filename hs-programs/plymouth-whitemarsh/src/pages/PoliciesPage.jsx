// Policies: plain words about what this sample site does and does not do.
import { site, credit } from "../data/site";
import { PageHead, Section } from "../shared/ui";

export default function PoliciesPage() {
  const items = [
    ["This is a sample site", "It was built by " + credit.by + " to show " + site.school + " what a program website could look like. It is not the school's official site and nobody at the school has approved it."],
    ["Nothing you type is sent", "The contact form, the camp sign up, the team store, the alerts sign up and the playbook sign in are demonstrations. They do not send, store or charge anything."],
    ["No tracking", "This sample uses no analytics and sets no cookies. Fonts load from Google Fonts."],
    ["Where the facts come from", "Schedules, records, rosters and history come from published sources: the school, the league, the state association and local coverage. Anything made up to show a feature is marked Sample on the page."],
    ["Players", "Player listings show only what is already published for the varsity team: name, number, class, position and height."],
    ["Corrections", "On a live version of this site, the contact form reaches the person who can fix a mistake the same day."],
  ];
  return (
    <>
      <PageHead id="policies" kicker="The fine print" title="Policies" />
      <Section narrow>
        <div className="rows">
          {items.map(([t, d]) => <div className="row" key={t} style={{ alignItems: "flex-start" }}><div className="row-main"><div className="row-title">{t}</div><div className="row-meta" style={{ fontSize: 16, color: "var(--ink-soft)", marginTop: 6 }}>{d}</div></div></div>)}
        </div>
      </Section>
    </>
  );
}
